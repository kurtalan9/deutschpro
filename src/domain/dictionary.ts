/** İki yönlü sözlük araması: Almanca biçim ya da Türkçe karşılık. */
import type { VocabItem } from '../content/schema'

/** Harf işaretlerini atar: "schön" ve "schon", "güzel" ve "guzel" aynı aranır. */
export const fold = (text: string): string =>
  text.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim()

const searchable = (text: string): string => fold(text.replace(/[.,;:!?"“”„…]+/g, ' '))

interface Entry { item: VocabItem; de: string; forms: readonly string[]; senses: readonly string[]; trWords: readonly string[] }
export type Dictionary = readonly Entry[]
export interface DictionaryHit { item: VocabItem; isExact: boolean }

const LAST_EXACT_RANK = 2
const MIN_SUBSTRING = 3

function formsOf(item: VocabItem): string[] {
  if (item.kind === 'noun') return item.plural ? [item.plural] : []
  return item.kind === 'verb' ? [item.participle, item.present] : []
}

export const buildDictionary = (items: readonly VocabItem[]): Dictionary =>
  items.map((item) => ({
    item,
    de: searchable(item.de.replace(/^sich /, '')),
    forms: formsOf(item).map(fold),
    senses: item.tr.replace(/\(.*?\)/g, '').split(/[;,/]/).map(searchable).filter(Boolean),
    trWords: fold(item.tr).match(/[\p{L}\d]+/gu) ?? [],
  }))

/** Küçük sayı daha iyi eşleşmedir; eşleşme yoksa null. */
function rank(entry: Entry, query: string): number | null {
  if (entry.de === query) return 0
  if (entry.senses.includes(query)) return 1
  if (entry.forms.includes(query)) return LAST_EXACT_RANK
  if (entry.de.startsWith(query)) return 3
  if (entry.senses.some((s) => s.startsWith(query))) return 4
  if (entry.trWords.some((w) => w.startsWith(query))) return 5
  const isInside = query.length >= MIN_SUBSTRING && [entry.de, ...entry.senses].some((s) => s.includes(query))
  return isInside ? 6 : null
}

export function searchDictionary(dictionary: Dictionary, text: string): DictionaryHit[] {
  const full = searchable(text)
  // "das Haus" maddeyi bulsun; "Das ist gut" gibi kalıplarda ise baştaki kelime korunur.
  const hits = find(dictionary, full)
  const bare = full.replace(/^(der|die|das|sich) (?=.)/, '')
  return hits.length > 0 || bare === full ? hits : find(dictionary, bare)
}

function find(dictionary: Dictionary, query: string): DictionaryHit[] {
  if (query === '') return []
  return dictionary
    .flatMap((entry) => {
      const value = rank(entry, query)
      return value === null ? [] : [{ entry, value }]
    })
    .sort((x, y) => x.value - y.value || x.entry.de.length - y.entry.de.length || x.entry.de.localeCompare(y.entry.de))
    .map(({ entry, value }) => ({ item: entry.item, isExact: value <= LAST_EXACT_RANK }))
}
