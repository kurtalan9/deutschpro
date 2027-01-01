import type { Unit, VocabItem } from '../content/schema'
import type { UnitProgress } from '../domain/progress'
import { createSrs, DEFAULT_RETENTION, type Grade, isNew, type Srs } from '../domain/srs'
import { dayKey, type WeakKind } from '../domain/stats'
import { type AppDb, type CardMode, type CardRow, db } from './db'

export const DEFAULT_SETTINGS = {
  theme: 'dark' as string, retention: DEFAULT_RETENTION as number, dailyGoal: 30 as number, newPerDay: 15 as number,
  speechRate: 1 as number, lastBackupAt: '' as string, firstUseAt: '' as string, installGuideSeen: false as boolean,
  /** Diyalog sesleri (voiceURI). Boşsa cihazdaki seslerden otomatik seçilir. */
  voiceSource: 'app' as string, voiceFemale: '' as string, voiceMale: '' as string,
}
export type Settings = typeof DEFAULT_SETTINGS

export async function getSettings(database: AppDb = db): Promise<Settings> {
  const rows = await database.settings.toArray()
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) }
}
export const setSetting = <K extends keyof Settings>(key: K, value: Settings[K], database: AppDb = db) =>
  database.settings.put({ key, value })

const cache = new Map<number, Promise<Srs>>()
export function srsFor(retention: number): Promise<Srs> {
  const cached = cache.get(retention)
  if (cached) return cached
  const created = createSrs(retention)
  cache.set(retention, created)
  return created
}

const modesFor = (item: VocabItem): CardMode[] => (item.example ? ['word', 'cloze'] : ['word'])

function makeCard(srs: Srs, itemId: string, mode: CardMode, source: string, now: Date): CardRow {
  return { id: `${itemId}:${mode}`, itemId, mode, source, addedAt: now.toISOString(), modelVersion: 'FSRS-6', fsrs: srs.newCard(now) }
}

function addMissing(rows: CardRow[], database: AppDb): Promise<number> {
  return database.transaction('rw', database.cards, async () => {
    const existing = await database.cards.bulkGet(rows.map((r) => r.id))
    const missing = rows.filter((_, i) => !existing[i])
    await database.cards.bulkAdd(missing)
    return missing.length
  })
}

/** İlerlemeyi kaydeder. Ünite bu adımda tamamlandıysa kartları aynı işlemde FSRS havuzuna eklenir. */
export async function saveProgress(progress: UnitProgress, unit: Unit, now = new Date(), database: AppDb = db): Promise<void> {
  const srs = await srsFor(DEFAULT_RETENTION)
  const cards = unit.vocab.flatMap((item) => modesFor(item).map((mode) => makeCard(srs, item.id, mode, unit.id, now)))
  await database.transaction('rw', database.progress, database.cards, async () => {
    const old = await database.progress.get(progress.unitId)
    if (old?.completedAt) return
    await database.progress.put(progress)
    if (progress.completedAt) await addMissing(cards, database)
  })
}

export async function addItemToDeck(item: VocabItem, source: string, now = new Date(), database: AppDb = db): Promise<boolean> {
  const srs = await srsFor(DEFAULT_RETENTION)
  return (await addMissing(modesFor(item).map((mode) => makeCard(srs, item.id, mode, source, now)), database)) > 0
}

export async function addSentenceToDeck(sentence: { de: string; tr: string }, id: string, source: string, now = new Date(), database: AppDb = db) {
  const srs = await srsFor(DEFAULT_RETENTION)
  return (await addMissing([{ ...makeCard(srs, id, 'sentence', source, now), sentence }], database)) > 0
}

async function bumpDay(database: AppDb, now: Date, change: { answers?: number; correct?: number; newCards?: number }) {
  const day = dayKey(now)
  const old = (await database.days.get(day)) ?? { day, answers: 0, correct: 0, newCards: 0 }
  await database.days.put({
    day, answers: old.answers + (change.answers ?? 0), correct: old.correct + (change.correct ?? 0),
    newCards: old.newCards + (change.newCards ?? 0),
  })
}

export async function gradeCard(cardId: string, grade: Grade, now = new Date(), database: AppDb = db): Promise<void> {
  const { retention } = await getSettings(database)
  const srs = await srsFor(retention)
  await database.transaction('rw', database.cards, database.revlogs, database.days, async () => {
    const row = await database.cards.get(cardId)
    if (!row) return
    const { card, revlog } = srs.review(row.fsrs, grade, now)
    await database.cards.put({ ...row, fsrs: card })
    await database.revlogs.add({ cardRef: cardId, log: revlog })
    if (isNew(row.fsrs)) await bumpDay(database, now, { newCards: 1 })
  })
}

export async function recordAttempt(kind: WeakKind, key: string, ok: boolean, now = new Date(), database: AppDb = db): Promise<void> {
  await database.transaction('rw', database.attempts, database.days, async () => {
    await database.attempts.add({ kind, key, ok, at: now.toISOString() })
    await bumpDay(database, now, { answers: 1, correct: ok ? 1 : 0 })
  })
}

export const markDone = (id: string, now = new Date(), database: AppDb = db) => database.done.put({ id, at: now.toISOString() })
