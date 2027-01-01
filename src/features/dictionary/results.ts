/** Ders sözlüğü ile geniş sözlüğün tek listede birleşmesi */
import { findWords, ITEMS } from '../../content'
import type { VocabItem } from '../../content/schema'
import { type ExtraData, type ExtraWord, searchExtra } from '../../domain/extra-words'

export type Result = { isTaught: true; item: VocabItem } | { isTaught: false; item: ExtraWord }
const taught = (item: VocabItem): Result => ({ isTaught: true, item })
const extra = (item: ExtraWord): Result => ({ isTaught: false, item })

const collator = new Intl.Collator('de')
const nameOf = ({ item }: Result) => item.de.replace(/^sich /, '')
export const allResults = (data: ExtraData | null): Result[] =>
  [...ITEMS.map(taught), ...(data?.words ?? []).map(extra)].sort((x, y) => collator.compare(nameOf(x), nameOf(y)))

/** Tam eşleşmeler önce, her grupta ders kelimesi önce gelir. */
export function findResults(query: string, data: ExtraData | null): { results: Result[]; note: string | null } {
  const { items, exactCount, note } = findWords(query)
  const hits = data ? searchExtra(data, query) : []
  const pick = (isExact: boolean) => hits.filter((h) => h.isExact === isExact).map((h) => extra(h.item))
  return { results: [...items.slice(0, exactCount).map(taught), ...pick(true), ...items.slice(exactCount).map(taught), ...pick(false)], note }
}
