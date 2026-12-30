/** Kelime sorularının istem ve kabul edilen yanıt kuralları. */
import type { VocabItem } from '../content/schema'
import { analyzeTyping, normalizeAnswer, type TypingResult } from './typing'

export const answerFor = (item: VocabItem): string => (item.kind === 'noun' ? `${item.article} ${item.de}` : item.de)

const senses = (item: VocabItem) => item.tr.split(/[;,/]/).map((x) => x.replace(/\(.*?\)/g, '').trim().toLocaleLowerCase('tr-TR')).filter(Boolean)
export const sharesMeaning = (x: VocabItem, y: VocabItem) => senses(x).some((s) => senses(y).includes(s))

/** Harf sayısı ve ilk harf: eş anlamlılar arasında aranan kelimeyi belirginleştirir. */
export function hint(item: VocabItem): string {
  const word = item.de.replace(/^sich /, '')
  return item.de.startsWith('sich ') ? `sich ${word[0]}… (${word.length} harf)` : `${word[0]}… (${word.length} harf)`
}

export type WordResult = TypingResult & { synonym?: VocabItem }

export function checkWord(input: string, item: VocabItem, all: readonly VocabItem[]): WordResult {
  const result = analyzeTyping(input, answerFor(item))
  if (result.verdict !== 'wrong') return result
  const typed = normalizeAnswer(input).toLocaleLowerCase('de-DE')
  const synonym = all.find((x) => x.id !== item.id && sharesMeaning(x, item)
    && [x.de, answerFor(x)].some((form) => form.toLocaleLowerCase('de-DE') === typed))
  if (!synonym) return result
  const message = `'${answerFor(synonym)}' de bu anlama gelir. Bu kartta aranan kelime: '${answerFor(item)}'`
  return { ...result, verdict: 'near', issues: [{ kind: 'different', message }], synonym }
}

/** Artikel bu yanıttan anlaşılabiliyorsa doğru mu? Başka kelime ya da artikelsiz deneme değerlendirilmez (null). */
export function articleOutcome(input: string, result: WordResult): boolean | null {
  if (result.issues.some((i) => i.kind === 'article' || i.kind === 'articleMissing')) return false
  if (result.synonym || result.issues.some((i) => i.kind === 'different')) return null
  return /^(der|die|das)\s/i.test(normalizeAnswer(input)) ? true : null
}

export function pickDistractors(item: VocabItem, pool: readonly VocabItem[], count: number, random: () => number = Math.random): VocabItem[] {
  const usable = pool.filter((x) => x.id !== item.id && x.tr !== item.tr && !sharesMeaning(x, item))
  const ranked = usable.map((x) => ({ x, key: (x.kind === item.kind ? 0 : 1) + random() * 0.9 })).sort((p, q) => p.key - q.key)
  return ranked.slice(0, count).map(({ x }) => x)
}
