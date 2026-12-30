import Dexie, { type EntityTable } from 'dexie'
import type { BackupData } from '../domain/backup'
import type { UnitProgress } from '../domain/progress'
import type { FsrsCard, FsrsLog } from '../domain/srs'
import type { Attempt } from '../domain/stats'

export type CardMode = 'word' | 'cloze' | 'sentence'
export interface CardRow {
  id: string
  itemId: string
  mode: CardMode
  source: string
  addedAt: string
  modelVersion: 'FSRS-6'
  fsrs: FsrsCard
  /** Okumadan eklenen cümle kartı */
  sentence?: { de: string; tr: string }
}
export interface LogRow { id?: number; cardRef: string; log: FsrsLog }
export type AttemptRow = Attempt & { id?: number }
export interface DayRow { day: string; answers: number; correct: number; newCards: number }
export interface DoneRow { id: string; at: string }
export interface SettingRow { key: string; value: string | number | boolean }

export class AppDb extends Dexie {
  cards!: EntityTable<CardRow, 'id'>
  revlogs!: EntityTable<LogRow, 'id'>
  progress!: EntityTable<UnitProgress, 'unitId'>
  attempts!: EntityTable<AttemptRow, 'id'>
  days!: EntityTable<DayRow, 'day'>
  done!: EntityTable<DoneRow, 'id'>
  settings!: EntityTable<SettingRow, 'key'>

  constructor(name = 'deutschpro') {
    super(name)
    this.version(1).stores({
      cards: 'id, itemId, source', revlogs: '++id, cardRef', progress: 'unitId',
      attempts: '++id, at', days: 'day', done: 'id', settings: 'key',
    })
  }
}
export const db = new AppDb()

export async function exportAll(database: AppDb = db): Promise<BackupData> {
  return database.transaction('r', database.tables, async () => ({
    cards: await database.cards.toArray(), revlogs: await database.revlogs.toArray(),
    progress: await database.progress.toArray(), attempts: await database.attempts.toArray(),
    days: await database.days.toArray(), done: await database.done.toArray(), settings: await database.settings.toArray(),
  }))
}

/** Tek işlemde değiştirir: bir adım bile başarısız olursa eski veri aynen kalır. */
export async function importAll(data: BackupData, database: AppDb = db): Promise<void> {
  await database.transaction('rw', database.tables, async () => {
    for (const table of database.tables) await table.clear()
    await database.cards.bulkAdd(data.cards)
    await database.revlogs.bulkAdd(data.revlogs)
    await database.progress.bulkAdd(data.progress)
    await database.attempts.bulkAdd(data.attempts)
    await database.days.bulkAdd(data.days)
    await database.done.bulkAdd(data.done)
    await database.settings.bulkAdd(data.settings)
  })
}
