/** Ünite içi sıralı ilerleme. Kartlar sırayla görülür, her blok sonunda sınanır, asla başa sarmaz. */

export const CHECK_BLOCK = 5

export interface UnitProgress {
  unitId: string
  /** Görülen kart sayısı = sıradaki kartın indeksi */
  index: number
  /** Kontrolü geçilmiş kart sayısı */
  checked: number
  completedAt: string | null
}
export type UnitStep =
  | { type: 'card'; index: number }
  | { type: 'check'; from: number; to: number }
  | { type: 'done' }

export const emptyProgress = (unitId: string): UnitProgress => ({ unitId, index: 0, checked: 0, completedAt: null })

export function nextStep(progress: UnitProgress, total: number): UnitStep {
  if (progress.completedAt) return { type: 'done' }
  const index = Math.min(progress.index, total)
  const waiting = index - progress.checked
  if (waiting > 0 && (waiting >= CHECK_BLOCK || index === total)) {
    return { type: 'check', from: progress.checked, to: index }
  }
  return index < total ? { type: 'card', index } : { type: 'done' }
}

export function cardSeen(progress: UnitProgress, total: number): UnitProgress {
  if (nextStep(progress, total).type !== 'card') return progress
  return { ...progress, index: progress.index + 1 }
}

export function checkPassed(progress: UnitProgress, total: number, now: Date): UnitProgress {
  const step = nextStep(progress, total)
  if (step.type !== 'check') return progress
  return { ...progress, checked: step.to, completedAt: step.to >= total ? now.toISOString() : null }
}

export function progressPercent(progress: UnitProgress | undefined, total: number): number {
  if (!progress || total === 0) return 0
  if (progress.completedAt) return 100
  return Math.min(99, Math.floor(((progress.index + progress.checked) / (2 * total)) * 100))
}
