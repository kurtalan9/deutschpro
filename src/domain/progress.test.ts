import { describe, expect, test } from 'vitest'
import { cardSeen, checkPassed, emptyProgress, nextStep, progressPercent, type UnitProgress } from './progress'

const NOW = new Date('2026-01-01T10:00:00Z')
const TOTAL = 12

function run(progress: UnitProgress, steps: number): UnitProgress {
  let p = progress
  for (let i = 0; i < steps; i++) {
    p = nextStep(p, TOTAL).type === 'card' ? cardSeen(p, TOTAL) : checkPassed(p, TOTAL, NOW)
  }
  return p
}

describe('ünite ilerlemesi', () => {
  test('her 5 kartta bir kontrol gelir', () => {
    expect(nextStep(run(emptyProgress('u'), 5), TOTAL)).toEqual({ type: 'check', from: 0, to: 5 })
  })
  test('sayfa yenilense de kaldığı yerden sürer', () => {
    const saved = JSON.parse(JSON.stringify(run(emptyProgress('u'), 8))) as UnitProgress
    expect(nextStep(saved, TOTAL)).toEqual({ type: 'card', index: 7 })
  })
  test('indeks hiçbir adımda geri gitmez ve toplamı aşmaz', () => {
    let p = emptyProgress('u')
    for (let i = 0; i < 40; i++) {
      const next = run(p, 1)
      expect(next.index).toBeGreaterThanOrEqual(p.index)
      expect(next.index).toBeLessThanOrEqual(TOTAL)
      p = next
    }
  })
  test('son kontrol geçilince tamamlanır ve kilitlenir', () => {
    const beforeLast = run(emptyProgress('u'), 14)
    expect(nextStep(beforeLast, TOTAL)).toEqual({ type: 'check', from: 10, to: 12 })
    expect(beforeLast.completedAt).toBeNull()
    const done = run(beforeLast, 1)
    expect(done.completedAt).toBe(NOW.toISOString())
    expect(run(done, 5)).toEqual(done)
    expect(progressPercent(done, TOTAL)).toBe(100)
  })
  test('tamamlanan ünite içerik büyüse de tamamlanmış kalır', () => {
    expect(nextStep(run(emptyProgress('u'), 15), 20)).toEqual({ type: 'done' })
  })
  test('tamamlanmadan yüzde 100 olmaz', () => {
    expect(progressPercent(run(emptyProgress('u'), 14), TOTAL)).toBeLessThan(100)
  })
})
