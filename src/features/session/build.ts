import { ITEMS, itemById, LESSONS, lessonById, READINGS, readingById, UNITS } from '../../content'
import type { NounItem, Unit, VocabItem } from '../../content/schema'
import type { CardRow } from '../../data/db'
import type { UnitProgress } from '../../domain/progress'
import { interleave, shuffle } from '../../domain/queue'
import type { SatzExercise } from '../../domain/satzbau'
import type { WeakSpot } from '../../domain/stats'
import { pickDistractors } from '../../domain/vocab'
import type { Exercise } from './types'

const CHOICES_PER_QUESTION = 4
const EXERCISES_PER_MINUTE = 3

export const write = (item: VocabItem, mode: 'word' | 'cloze' = 'word', cardRef?: string): Exercise =>
  ({ type: 'write', id: `write:${item.id}:${mode}`, item, mode: item.example ? mode : 'word', ...(cardRef ? { cardRef } : {}) })

const quizOf = (type: 'meaning' | 'listen') => (item: VocabItem, pool: readonly VocabItem[]): Exercise => ({
  type, id: `${type}:${item.id}`, item, options: shuffle([item, ...pickDistractors(item, pool, CHOICES_PER_QUESTION - 1)]),
})
export const meaning = quizOf('meaning')
export const listen = quizOf('listen')
export const article = (item: NounItem): Exercise => ({ type: 'article', id: `article:${item.id}`, item })
export const satz = (exercise: SatzExercise): Exercise => ({ type: 'satz', id: `satz:${exercise.id}`, satz: exercise })
export const lessonQuiz = (lessonId: string): Exercise[] =>
  (lessonById(lessonId)?.quiz ?? []).map((choice, i) => ({ type: 'choice', id: `${lessonId}:${i}`, choice, attemptKey: `lesson:${lessonId}` }))

/** Kart bloğu kontrolü: uzun kalıplar seçmeli, kelimeler yazmalı sorulur. */
export const blockCheck = (unit: Unit, from: number, to: number): Exercise[] =>
  shuffle(unit.vocab.slice(from, to).map((item) => (item.kind === 'phrase' ? meaning(item, unit.vocab) : write(item))))

export function cardExercise(card: CardRow): Exercise | null {
  if (card.mode === 'sentence') {
    return card.sentence ? { type: 'sentence', id: card.id, sentence: card.sentence, cardRef: card.id } : null
  }
  const item = itemById(card.itemId)
  return item ? write(item, card.mode, card.id) : null
}
export const cardExercises = (cards: readonly CardRow[]) => cards.map(cardExercise).filter((x): x is Exercise => x !== null)

/** Vadesinden bağımsız çalışma: FSRS planı bozulmasın diye not verilmez. */
export const practiceExercises = (cards: readonly CardRow[]): Exercise[] =>
  cardExercises(cards).map((x) => {
    if (x.type === 'write') return { type: 'write', id: x.id, item: x.item, mode: x.mode }
    return x.type === 'sentence' ? { type: 'sentence', id: x.id, sentence: x.sentence } : x
  })

const itemOrder = new Map(ITEMS.map((item, i) => [item.id, i]))
/** Yeni kartların sırası: eklenme zamanı, sonra önce kelime kartları, sonra ünitedeki sıra */
export const compareNewCards = (a: CardRow, b: CardRow): number =>
  a.addedAt.localeCompare(b.addedAt)
  || Number(a.mode === 'cloze') - Number(b.mode === 'cloze')
  || (itemOrder.get(a.itemId) ?? 0) - (itemOrder.get(b.itemId) ?? 0)

export function readingQuiz(readingId: string, withText = false): Exercise[] {
  const reading = readingById(readingId)
  if (!reading) return []
  const context = withText ? { context: reading.lines.map((l) => l.de).join(' ') } : {}
  return reading.questions.map((choice, i) => ({ type: 'choice', id: `${readingId}:${i}`, choice, attemptKey: `reading:${readingId}`, ...context }))
}

/** Kullanıcının kartını gördüğü kelimeler */
export const seenItems = (progress: ReadonlyMap<string, UnitProgress>): VocabItem[] =>
  UNITS.flatMap((u) => {
    const p = progress.get(u.id)
    return p ? u.vocab.slice(0, p.completedAt ? undefined : p.index) : []
  })
export const isNoun = (item: VocabItem): item is NounItem => item.kind === 'noun' && !item.pluralOnly
const startedUnits = (progress: ReadonlyMap<string, UnitProgress>) => UNITS.filter((u) => (progress.get(u.id)?.index ?? 0) > 0)

export function mixedSession(minutes: number, due: readonly CardRow[], progress: ReadonlyMap<string, UnitProgress>, done: ReadonlySet<string>, canListen: boolean): Exercise[] {
  const seen = seenItems(progress)
  const units = startedUnits(progress)
  const quizzes = LESSONS.filter((l) => done.has(l.id)).flatMap((l) => lessonQuiz(l.id))
  const readingQuestions = READINGS.filter((r) => done.has(r.id)).flatMap((r) => readingQuiz(r.id, true))
  return interleave([
    cardExercises(due),
    shuffle(seen.filter(isNoun)).map(article),
    shuffle(seen).map((i) => write(i, 'cloze')),
    shuffle(units.flatMap((u) => u.satz)).map(satz),
    canListen ? shuffle(seen).map((i) => listen(i, seen.length > CHOICES_PER_QUESTION ? seen : ITEMS)) : [],
    shuffle([...quizzes, ...readingQuestions]),
  ], minutes * EXERCISES_PER_MINUTE)
    .filter((x, i, all) => all.findIndex((y) => y.id === x.id) === i)
}

export function weakSession(spots: readonly WeakSpot[], progress: ReadonlyMap<string, UnitProgress>): Exercise[] {
  const sentences = startedUnits(progress).flatMap((u) => u.satz)
  const pools = spots.map((spot): Exercise[] => {
    const item = itemById(spot.key)
    if (spot.kind === 'article') return item && isNoun(item) ? [article(item)] : []
    if (spot.kind === 'vocab') return item ? [write(item), write(item, 'cloze')] : []
    const [type, id = ''] = spot.key.split(':')
    if (type === 'lesson') return shuffle(lessonQuiz(id)).slice(0, 3)
    if (type === 'reading') return readingQuiz(id, true)
    if (type === 'rule') return shuffle(sentences.filter((s) => s.rules.some((r) => r.id === id))).slice(0, 3).map(satz)
    return []
  })
  return interleave(pools, 30).filter((x, i, all) => all.findIndex((y) => y.id === x.id) === i)
}
