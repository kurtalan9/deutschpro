import { expect, test } from 'vitest'
import { READINGS, UNITS } from '../../content'
import type { CardRow } from '../../data/db'
import { createSrs, selectDue } from '../../domain/srs'
import { compareNewCards, practiceExercises, weakSession } from './build'

const NOW = new Date('2026-01-01T08:00:00Z')
const srs = await createSrs()
const card = (itemId: string, mode: CardRow['mode'], addedAt = NOW): CardRow => ({
  id: `${itemId}:${mode}`, itemId, mode, source: 'x', addedAt: addedAt.toISOString(), modelVersion: 'FSRS-6', fsrs: srs.newCard(NOW),
  ...(mode === 'sentence' ? { sentence: { de: 'Hallo.', tr: 'Merhaba.' } } : {}),
})

test('yeni kartlar ünite sırasıyla ve önce kelime kartı olarak gelir', () => {
  const [first, second] = UNITS[0]!.vocab
  const later = UNITS[1]!.vocab[0]!
  const rows = [
    card(later.id, 'word', new Date(NOW.getTime() + 1000)), card(second!.id, 'cloze'), card(second!.id, 'word'), card(first!.id, 'word'),
  ]
  expect(selectDue(rows, NOW, 10, compareNewCards).map((c) => c.id)).toEqual([
    `${first!.id}:word`, `${second!.id}:word`, `${second!.id}:cloze`, `${later.id}:word`,
  ])
})
test('okuma hatası zayıf nokta seansında metniyle yeniden sorulur', () => {
  const reading = READINGS[0]!
  const session = weakSession([{ kind: 'grammar', key: `reading:${reading.id}`, wrong: 1, total: 1 } as never], new Map())
  expect(session).toHaveLength(reading.questions.length)
  expect(session[0]).toHaveProperty('context')
})
test('zorlanan cümle kartı not vermeden çalışılır', () => {
  const [exercise] = practiceExercises([card('r-l1', 'sentence')])
  expect(exercise?.type).toBe('sentence')
  expect(exercise).not.toHaveProperty('cardRef')
})
