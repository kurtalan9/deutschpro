import { LESSONS, READINGS, unitsOf } from '../../content'
import type { Level } from '../../content/schema'
import { progressPercent } from '../../domain/progress'
import { isMature } from '../../domain/srs'
import { readiness } from '../../domain/stats'
import type { Study } from '../review/useStudy'

export interface LevelSummary { units: number; retention: number; grammar: number; reading: number; total: number; done: number; unitCount: number }

const ratio = (part: number, whole: number) => (whole === 0 ? 0 : part / whole)

export function levelSummary(level: Level, { progress, cards, done }: Study): LevelSummary {
  const units = unitsOf(level)
  const itemIds = new Set(units.flatMap((u) => u.vocab.map((i) => i.id)))
  const mature = new Set(cards.filter((c) => itemIds.has(c.itemId) && isMature(c.fsrs)).map((c) => c.itemId))
  const lessons = LESSONS.filter((l) => l.level === level)
  const readings = READINGS.filter((r) => r.level === level)
  const parts = {
    units: ratio(units.reduce((sum, u) => sum + progressPercent(progress.get(u.id), u.vocab.length), 0), units.length * 100),
    retention: ratio(mature.size, itemIds.size),
    grammar: ratio(lessons.filter((l) => done.has(l.id)).length, lessons.length),
    reading: ratio(readings.filter((r) => done.has(r.id)).length, readings.length),
  }
  return { ...parts, total: readiness(parts), done: units.filter((u) => progress.get(u.id)?.completedAt).length, unitCount: units.length }
}
