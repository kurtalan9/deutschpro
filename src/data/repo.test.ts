import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, test } from 'vitest'
import unit from '../content/a1/unit01'
import { parseBackup, serializeBackup } from '../domain/backup'
import { cardSeen, checkPassed, emptyProgress, nextStep } from '../domain/progress'
import { AppDb, exportAll, importAll } from './db'
import { addItemToDeck, addSentenceToDeck, gradeCard, recordAttempt, saveProgress } from './repo'

const NOW = new Date('2026-01-05T10:00:00Z')
let db: AppDb
beforeEach(() => { db = new AppDb(`test-${Math.random()}`) })

async function finishUnit() {
  let p = emptyProgress(unit.id)
  while (nextStep(p, unit.vocab.length).type !== 'done') {
    p = nextStep(p, unit.vocab.length).type === 'card' ? cardSeen(p, unit.vocab.length) : checkPassed(p, unit.vocab.length, NOW)
    await saveProgress(p, unit, NOW, db)
  }
  return p
}

describe('kalıcı ilerleme', () => {
  test('kaldığı indeks veritabanından aynen okunur ve havuz boş kalır', async () => {
    await saveProgress({ ...emptyProgress(unit.id), index: 3 }, unit, NOW, db)
    expect(nextStep((await db.progress.get(unit.id))!, unit.vocab.length)).toEqual({ type: 'card', index: 3 })
    expect(await db.cards.count()).toBe(0)
  })
  test('ünite bitince kartlar havuza bir kez eklenir, ilerleme kilitlenir', async () => {
    const done = await finishUnit()
    const expected = unit.vocab.length + unit.vocab.filter((i) => i.example).length
    expect(await db.cards.count()).toBe(expected)
    await saveProgress(emptyProgress(unit.id), unit, NOW, db)
    await saveProgress(done, unit, NOW, db)
    expect(await db.cards.count()).toBe(expected)
    expect((await db.progress.get(unit.id))?.completedAt).toBe(NOW.toISOString())
  })
  test('çift dokunuş aynı kartı iki kez eklemez', async () => {
    const results = await Promise.all([1, 2].map(() => addItemToDeck(unit.vocab[0]!, 'okuma', NOW, db)))
    expect([...results].sort()).toEqual([false, true])
  })
  test('yedek, veritabanı üzerinden gidip gelince aynı kalır', async () => {
    await finishUnit()
    await gradeCard('n-name:word', 'good', NOW, db)
    await recordAttempt('article', 'n-name', false, NOW, db)
    await addSentenceToDeck({ de: 'Hallo!', tr: 'Merhaba!' }, 's-1', 'okuma', NOW, db)
    const before = await exportAll(db)
    expect(before.days).toEqual([expect.objectContaining({ answers: 1, correct: 0, newCards: 1 })])
    const parsed = parseBackup(serializeBackup(before, NOW))
    if (!parsed.ok) throw new Error(parsed.error)
    const other = new AppDb(`test-${Math.random()}`)
    await importAll(parsed.data, other)
    expect(await exportAll(other)).toEqual(before)
  })
})
