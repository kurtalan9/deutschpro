import { describe, expect, test } from 'vitest'
import { type BackupData, needsBackupReminder, parseBackup, serializeBackup } from './backup'
import { createSrs, type FsrsCard, formatInterval, isLeech, isNew, selectDue } from './srs'

const T0 = new Date('2026-01-01T08:00:00Z')
const DAY = 86_400_000

async function sample(): Promise<BackupData> {
  const srs = await createSrs()
  const first = srs.review(srs.newCard(T0), 'good', T0)
  return {
    cards: [{ id: 'a:word', itemId: 'a', mode: 'word', source: 'a1-01', addedAt: T0.toISOString(), modelVersion: 'FSRS-6', fsrs: first.card }],
    revlogs: [{ id: 1, cardRef: 'a:word', log: first.revlog }],
    progress: [{ unitId: 'a1-01', index: 7, checked: 5, completedAt: null }],
    attempts: [{ id: 1, kind: 'article', key: 'a', ok: false, at: T0.toISOString() }],
    days: [{ day: '2026-01-01', answers: 3, correct: 2, newCards: 1 }],
    done: [{ id: 'g-artikel', at: T0.toISOString() }],
    settings: [{ key: 'theme', value: 'dark' }],
  }
}

describe('FSRS', () => {
  test('öğrenme adımları uygulanır, sonra aralık büyür', async () => {
    const srs = await createSrs()
    let card = srs.newCard(T0)
    let now = T0
    const gaps: number[] = []
    for (let i = 0; i < 4; i++) {
      card = srs.review(card, 'good', now).card
      gaps.push(card.dueAt.getTime() - now.getTime())
      now = card.dueAt
    }
    expect(gaps[0]).toBeLessThan(DAY)
    expect(gaps[1]).toBeGreaterThanOrEqual(DAY)
    expect(gaps[3]).toBeGreaterThan(gaps[2]!)
  })
  test('girdi kartını değiştirmez ve dört düğme sırası mantıklıdır', async () => {
    const srs = await createSrs()
    const card = srs.newCard(T0)
    const copy = structuredClone(card)
    srs.review(card, 'again', T0)
    expect(card).toEqual(copy)
    const due = (['again', 'hard', 'good', 'easy'] as const).map((g) => srs.review(card, g, T0).card.dueAt.getTime())
    expect(due).toEqual([...due].sort((a, b) => a - b))
  })
  test('yüksek hatırlama hedefi aralığı kısaltır', async () => {
    const dueAfter = async (retention: number) => {
      const srs = await createSrs(retention)
      return srs.review(srs.newCard(T0), 'easy', T0).card.dueAt.getTime()
    }
    expect(await dueAfter(0.95)).toBeLessThan(await dueAfter(0.8))
  })
  test('leech eşiği ve yeni kart sınırı', async () => {
    const srs = await createSrs()
    const fresh = srs.newCard(T0)
    expect(isLeech({ ...fresh, lapses: 6 })).toBe(true)
    expect(isLeech({ ...fresh, lapses: 5 })).toBe(false)
    const learned = srs.review(fresh, 'good', T0).card
    const later = new Date(T0.getTime() + DAY)
    const cards: { fsrs: FsrsCard }[] = [{ fsrs: fresh }, { fsrs: fresh }, { fsrs: learned }]
    const picked = selectDue(cards, later, 1)
    expect(picked).toHaveLength(2)
    expect(isNew(picked[0]!.fsrs)).toBe(false)
  })
  test('aralık etiketi', () => {
    expect([formatInterval(60_000), formatInterval(2 * DAY), formatInterval(90 * DAY)]).toEqual(['1 dk', '2 gün', '3 ay'])
  })
})

describe('yedek', () => {
  test.each([['retention', 5], ['retention', 'x'], ['theme', 'mavi'], ['bilinmeyen', 1]])('geçersiz ayarı reddeder: %s = %s', async (key, value) => {
    const data = { ...(await sample()), settings: [{ key, value }] }
    expect(parseBackup(serializeBackup(data, T0)).ok).toBe(false)
  })
  test('dışa ve içe aktarma veriyi birebir korur, tarihler Date kalır', async () => {
    const data = await sample()
    const parsed = parseBackup(serializeBackup(data, T0))
    expect(parsed).toEqual({ ok: true, data, exportedAt: T0.toISOString() })
  })
  test('geri yüklenen kart aynı şekilde planlanır', async () => {
    const data = await sample()
    const parsed = parseBackup(serializeBackup(data, T0))
    if (!parsed.ok) throw new Error(parsed.error)
    const srs = await createSrs()
    const later = new Date(T0.getTime() + DAY)
    expect(srs.review(parsed.data.cards[0]!.fsrs, 'good', later).card).toEqual(srs.review(data.cards[0]!.fsrs, 'good', later).card)
  })
  test('bozuk, yabancı ve eksik dosyayı reddeder', async () => {
    expect(parseBackup('{')).toMatchObject({ ok: false })
    expect(parseBackup('{"app":"baska"}')).toMatchObject({ ok: false, error: expect.stringContaining('DeutschPro') })
    const text = serializeBackup(await sample(), T0).replace('"index":7', '"index":"yedi"')
    expect(parseBackup(text)).toMatchObject({ ok: false, error: expect.stringContaining('progress') })
  })
  test('hatırlatma 7 günden sonra çıkar', () => {
    const at = (days: number) => new Date(T0.getTime() + days * DAY)
    expect(needsBackupReminder(null, null, at(30))).toBe(false)
    expect(needsBackupReminder(null, T0.toISOString(), at(8))).toBe(true)
    expect(needsBackupReminder(at(5).toISOString(), T0.toISOString(), at(8))).toBe(false)
  })
})
