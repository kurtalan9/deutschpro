/** Seri, günlük hedef, zayıf nokta ve CEFR hazır oluş hesapları. */

export const dayKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const previousDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1, 12)

/** Bugün henüz çalışılmadıysa seri dünden sayılır; gün bitmeden sıfırlanmaz. */
export function streak(days: ReadonlySet<string>, today: Date): number {
  let cursor = days.has(dayKey(today)) ? today : previousDay(today)
  let count = 0
  while (days.has(dayKey(cursor))) {
    count++
    cursor = previousDay(cursor)
  }
  return count
}

export type WeakKind = 'vocab' | 'article' | 'grammar'
export interface Attempt { kind: WeakKind; key: string; ok: boolean; at: string }
export interface WeakSpot { kind: WeakKind; key: string; wrong: number; right: number; score: number }

const WINDOW_DAYS = 30
const MS_PER_DAY = 86_400_000
const RIGHT_WEIGHT = 0.5

/** Son 30 günde en çok hata yapılanlar. Sonradan gelen doğru yanıtlar puanı düşürür. */
export function weakSpots(attempts: readonly Attempt[], now: Date, limit = 20): WeakSpot[] {
  const since = now.getTime() - WINDOW_DAYS * MS_PER_DAY
  const groups = new Map<string, WeakSpot>()
  for (const a of attempts) {
    if (Date.parse(a.at) < since) continue
    const id = `${a.kind}:${a.key}`
    const old = groups.get(id) ?? { kind: a.kind, key: a.key, wrong: 0, right: 0, score: 0 }
    const wrong = old.wrong + (a.ok ? 0 : 1)
    const right = old.right + (a.ok ? 1 : 0)
    groups.set(id, { ...old, wrong, right, score: wrong - right * RIGHT_WEIGHT })
  }
  return [...groups.values()].filter((s) => s.wrong > 0 && s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit)
}

export type Accuracy = Readonly<Record<WeakKind, { right: number; wrong: number }>>
/** Son 30 günün doğru ve hatalı yanıt sayıları */
export function accuracyByKind(attempts: readonly Attempt[], now: Date): Accuracy {
  const recent = attempts.filter((a) => Date.parse(a.at) >= now.getTime() - WINDOW_DAYS * MS_PER_DAY)
  const count = (kind: WeakKind) => {
    const own = recent.filter((a) => a.kind === kind)
    const right = own.filter((a) => a.ok).length
    return { right, wrong: own.length - right }
  }
  return { vocab: count('vocab'), article: count('article'), grammar: count('grammar') }
}

export interface ReadinessInput { units: number; retention: number; grammar: number; reading: number }
const WEIGHTS = { units: 0.4, retention: 0.3, grammar: 0.2, reading: 0.1 } as const

/** Girdiler 0-1 arası oran, sonuç yüzde. */
export function readiness(input: ReadinessInput): number {
  const clamp = (x: number) => Math.min(1, Math.max(0, x))
  const sum = clamp(input.units) * WEIGHTS.units + clamp(input.retention) * WEIGHTS.retention
    + clamp(input.grammar) * WEIGHTS.grammar + clamp(input.reading) * WEIGHTS.reading
  return Math.round(sum * 100)
}

export interface WeekSummary { activeDays: number; answers: number; correct: number; newCards: number }
const DAYS_PER_WEEK = 7
/** Bugün dahil 7 günün toplamı. weeksAgo: 1 ise ondan önceki 7 gün. */
export function weekSummary(days: readonly { day: string; answers: number; correct: number; newCards: number }[], now: Date, weeksAgo = 0): WeekSummary {
  const keys = new Set(Array.from({ length: DAYS_PER_WEEK }, (_, i) =>
    dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i - weeksAgo * DAYS_PER_WEEK, 12))))
  return days.filter((d) => keys.has(d.day) && d.answers > 0).reduce<WeekSummary>((sum, d) => ({
    activeDays: sum.activeDays + 1, answers: sum.answers + d.answers, correct: sum.correct + d.correct, newCards: sum.newCards + d.newCards,
  }), { activeDays: 0, answers: 0, correct: 0, newCards: 0 })
}
