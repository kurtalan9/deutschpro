import type { Choice, NounItem, VocabItem } from '../../content/schema'
import type { SatzExercise } from '../../domain/satzbau'

/** Seansta dönen soru türleri. cardRef varsa ilk yanıt FSRS'e işlenir. */
export type Exercise =
  | { type: 'write'; id: string; item: VocabItem; mode: 'word' | 'cloze'; cardRef?: string }
  | { type: 'sentence'; id: string; sentence: { de: string; tr: string }; cardRef?: string }
  | { type: 'meaning' | 'listen'; id: string; item: VocabItem; options: VocabItem[] }
  | { type: 'article'; id: string; item: NounItem }
  | { type: 'satz'; id: string; satz: SatzExercise }
  | { type: 'choice'; id: string; choice: Choice; attemptKey: string; context?: string }

export interface ExerciseProps<T extends Exercise['type']> {
  exercise: Extract<Exercise, { type: T }>
  /** Bu seansta daha önce kaçırıldıysa FSRS'e ikinci kez not verilmez. */
  isRetry: boolean
  onNext: (correct: boolean) => void
}
