import { describe, expect, test } from 'vitest'
import { type Attempt, dayKey, readiness, streak, weakSpots } from './stats'

const today = new Date(2026, 2, 2, 9)

describe('istatistikler', () => {
  test('seri ay sınırını geçer, bugün boşsa kırılmaz', () => {
    expect(streak(new Set(['2026-02-27', '2026-02-28', '2026-03-01']), today)).toBe(3)
    expect(streak(new Set(['2026-02-28', '2026-03-01', '2026-03-02']), today)).toBe(3)
    expect(streak(new Set(['2026-02-28']), today)).toBe(0)
    expect(dayKey(today)).toBe('2026-03-02')
  })
  test('zayıf noktaları hataya göre sıralar, düzelenleri ve eskileri çıkarır', () => {
    const at = today.toISOString()
    const make = (key: string, ok: boolean, when = at): Attempt => ({ kind: 'vocab', key, ok, at: when })
    const spots = weakSpots([
      make('a', false), make('b', false), make('b', false), make('c', false), make('c', true), make('c', true),
      make('old', false, '2025-01-01T00:00:00Z'),
    ], today)
    expect(spots.map((s) => s.key)).toEqual(['b', 'a'])
  })
  test('hazır oluş 0 ile 100 arasında kalır', () => {
    expect(readiness({ units: 0, retention: 0, grammar: 0, reading: 0 })).toBe(0)
    expect(readiness({ units: 2, retention: 1, grammar: 1, reading: 1 })).toBe(100)
  })
})
