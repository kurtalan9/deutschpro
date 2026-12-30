/** FSRS-6 zamanlayıcısı üzerinde ince katman. ts-fsrs v6 API'si kullanılır. */
import { DefaultScheduler, type DefaultSchedulerCard, type DefaultSchedulerRevlog, Rating } from 'ts-fsrs'

export type Grade = 'again' | 'hard' | 'good' | 'easy'
export const GRADES: readonly Grade[] = ['again', 'hard', 'good', 'easy']
const RATING = { again: Rating.Again, hard: Rating.Hard, good: Rating.Good, easy: Rating.Easy } as const

export const LEECH_LAPSES = 6
export const DEFAULT_RETENTION = 0.9
const MS_PER_MINUTE = 60_000

export type FsrsCard = DefaultSchedulerCard<'FSRS-6'>
export type FsrsLog = DefaultSchedulerRevlog<'FSRS-6'>

export async function createSrs(desiredRetention = DEFAULT_RETENTION) {
  const scheduler = await DefaultScheduler({
    version: 'FSRS-6', desiredRetention, enableShortTerm: true,
    learningSteps: ['1m', '10m'], relearningSteps: ['10m'], enableFuzz: false,
  })
  return {
    newCard: (now: Date): FsrsCard => scheduler.newCard({ now }),
    review: (card: FsrsCard, grade: Grade, now: Date): { card: FsrsCard; revlog: FsrsLog } =>
      scheduler.review({ card, grade: RATING[grade], now }),
    /** Dört düğmenin altında gösterilecek bir sonraki tekrar zamanları */
    intervals: (card: FsrsCard, now: Date): Record<Grade, string> => {
      const label = (grade: Grade) =>
        formatInterval(scheduler.review({ card, grade: RATING[grade], now }).card.dueAt.getTime() - now.getTime())
      return { again: label('again'), hard: label('hard'), good: label('good'), easy: label('easy') }
    },
  }
}
export type Srs = Awaited<ReturnType<typeof createSrs>>

export function formatInterval(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / MS_PER_MINUTE))
  if (minutes < 60) return `${minutes} dk`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours} sa`
  const days = Math.round(hours / 24)
  if (days < 31) return `${days} gün`
  const months = Math.round(days / 30.4)
  return months < 12 ? `${months} ay` : `${(days / 365).toFixed(1).replace('.', ',')} yıl`
}

export const isNew = (card: FsrsCard) => card.scheduleStatus === 'new'
export const isLeech = (card: FsrsCard) => card.lapses >= LEECH_LAPSES
/** Kalıcı sayılan kart: tekrar aşamasında ve en az üç haftalık kararlılıkta */
export const isMature = (card: FsrsCard) => card.scheduleStatus === 'review' && card.stability >= 21

export interface StudyCard { fsrs: FsrsCard }

/** Vadesi gelenler önce, yeni kartlar günlük sınıra kadar ve compareNew sırasıyla sonra gelir. */
export function selectDue<T extends StudyCard>(
  cards: readonly T[], now: Date, newLimit: number, compareNew: (a: T, b: T) => number = () => 0,
): T[] {
  const due = cards
    .filter((c) => !isNew(c.fsrs) && c.fsrs.dueAt.getTime() <= now.getTime())
    .sort((a, b) => a.fsrs.dueAt.getTime() - b.fsrs.dueAt.getTime())
  const fresh = cards.filter((c) => isNew(c.fsrs)).sort(compareNew).slice(0, Math.max(0, newLimit))
  return [...due, ...fresh]
}

export function gradeFromTyping(verdict: 'exact' | 'near' | 'wrong'): Grade {
  if (verdict === 'exact') return 'good'
  return verdict === 'near' ? 'hard' : 'again'
}
