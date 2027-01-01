/** Koç yanıtının biçimi ve okuduğu ilerleme özeti */
import type { VocabItem } from '../content/schema'
import type { Intent } from './coach-intent'
import type { QuizKind } from './coach-quiz'
import type { ExtraWord, Table } from './extra-words'
import type { Accuracy, WeakKind, WeekSummary } from './stats'

export interface UnitFact { id: string; title: string; level: string; no: number; seen: number; total: number; state: 'done' | 'started' | 'new' }
/** isSkipped: ilgili ünite bitti ama bu çalışılmadı */
export interface ReadingFact { id: string; title: string; isDone: boolean; isSkipped: boolean }
export interface LessonFact extends ReadingFact { titleDe: string; summary: string; keywords: string }
/** tip: hatanın nedeni ya da akılda tutma yolu */
export interface WeakFact { kind: WeakKind; label: string; wrong: number; tip?: string; to?: string }
export interface CoachSnapshot {
  units: readonly UnitFact[]; lessons: readonly LessonFact[]; readings: readonly ReadingFact[]
  dueCount: number; leechCount: number; cardCount: number; matureCount: number
  weak: readonly WeakFact[]
  accuracy: Accuracy
  streakDays: number; todayAnswers: number; dailyGoal: number; newPerDay: number
  week: WeekSummary; previousWeek: WeekSummary; now: Date
  readiness: { A1: number; A2: number }
}
export interface Sentence { de: string; tr: string }
export interface CoachTools {
  /** Geniş sözlük yüklendi mi; yüklenmediyse "yok" denmez */
  isExtraReady: boolean
  findWords: (term: string) => { exact: readonly VocabItem[]; similar: readonly VocabItem[]; note: string | null }
  /** Geniş sözlükte tam eşleşenler */
  findExtra: (term: string) => readonly ExtraWord[]
  conjugate: (term: string) => Table | null
  findSentences: (term: string) => readonly Sentence[]
  /** Destede olmayan yeni kelimeler */
  newWords: () => readonly ExtraWord[]
}
export interface CoachLink { label: string; to: string }
export interface CoachSection { title: string; items: readonly { label: string; to?: string }[] }
export interface CoachReply {
  intent: Intent; text: readonly string[]; sections: readonly CoachSection[]; links: readonly CoachLink[]
  words?: readonly VocabItem[]; extra?: readonly ExtraWord[]; table?: Table; sentences?: readonly Sentence[]
  /** Konu anlatımı yanıtın içinde gösterilir */
  lessonId?: string
  /** Sohbet içinde başlatılacak sınav */
  quiz?: QuizKind
}

export const reply = (intent: Intent, text: readonly string[], links: readonly CoachLink[] = [], sections: readonly CoachSection[] = []): CoachReply =>
  ({ intent, text, links, sections: sections.filter((s) => s.items.length > 0) })
