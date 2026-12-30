/** Seans kuyruğu: yanlış yanıtlanan madde birkaç soru sonra yeniden gelir, doğru yanıtlanmadan seans bitmez. */

const REINSERT_GAP = 3

export interface QueueState<T> { pending: readonly T[]; missed: readonly T[]; answered: number; total: number }

export const createQueue = <T>(items: readonly T[]): QueueState<T> =>
  ({ pending: [...items], missed: [], answered: 0, total: items.length })

export function answerCurrent<T>(state: QueueState<T>, correct: boolean): QueueState<T> {
  const [current, ...rest] = state.pending
  if (current === undefined) return state
  if (correct) return { ...state, pending: rest, answered: state.answered + 1 }
  const at = Math.min(REINSERT_GAP, rest.length)
  return {
    ...state,
    pending: [...rest.slice(0, at), current, ...rest.slice(at)],
    missed: state.missed.includes(current) ? state.missed : [...state.missed, current],
  }
}

export const isFinished = <T>(state: QueueState<T>) => state.pending.length === 0

/** Havuzları sırayla karıştırır: aynı türden sorular olabildiğince art arda gelmez. */
export function interleave<T>(pools: readonly (readonly T[])[], limit: number): T[] {
  const longest = Math.max(0, ...pools.map((pool) => pool.length))
  const mixed = Array.from({ length: longest }, (_, i) => pools.flatMap((pool) => pool.slice(i, i + 1))).flat()
  return mixed.slice(0, limit)
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  return items.map((item) => ({ item, key: random() })).sort((a, b) => a.key - b.key).map(({ item }) => item)
}
