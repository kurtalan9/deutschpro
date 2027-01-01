/** İçeriğin tek giriş noktası. Yeni dosyalar otomatik toplanır. */
import type { CoachTools } from '../domain/coach'
import { buildDictionary, searchDictionary } from '../domain/dictionary'
import { FUNCTION_WORDS } from './function-words'
import { buildLexicon, type LexEntry, lookup } from './lexicon'
import type { Lesson, Level, NounItem, Reading, Unit, VocabItem } from './schema'

const load = <T>(modules: Record<string, T>): T[] => Object.values(modules)

export const UNITS: readonly Unit[] = load(
  import.meta.glob<Unit>(['./a1/*.ts', './a2/*.ts'], { eager: true, import: 'default' }),
).sort((x, y) => x.id.localeCompare(y.id))

export const READINGS: readonly Reading[] = load(
  import.meta.glob<Reading>('./readings/*.ts', { eager: true, import: 'default' }),
).sort((x, y) => x.id.localeCompare(y.id))

const lessonOrder = UNITS.flatMap((u) => u.grammar)
const orderOf = (id: string) => (lessonOrder.includes(id) ? lessonOrder.indexOf(id) : lessonOrder.length)
export const LESSONS: readonly Lesson[] = load(
  import.meta.glob<Lesson>('./grammar/*.ts', { eager: true, import: 'default' }),
).sort((x, y) => orderOf(x.id) - orderOf(y.id) || x.id.localeCompare(y.id))

export const ITEMS: readonly VocabItem[] = UNITS.flatMap((u) => u.vocab)
export const NOUNS: readonly NounItem[] = ITEMS.filter((i): i is NounItem => i.kind === 'noun' && !i.pluralOnly)

const units = new Map(UNITS.map((u) => [u.id, u]))
const items = new Map(ITEMS.map((i) => [i.id, i]))
const itemUnits = new Map(UNITS.flatMap((u) => u.vocab.map((i) => [i.id, u] as const)))
const lessons = new Map(LESSONS.map((l) => [l.id, l]))
const readings = new Map(READINGS.map((r) => [r.id, r]))
export const unitById = (id: string) => units.get(id)
export const itemById = (id: string) => items.get(id)
export const unitOfItem = (itemId: string) => itemUnits.get(itemId)
export const lessonById = (id: string) => lessons.get(id)
export const readingById = (id: string) => readings.get(id)
export const unitsOf = (level: Level) => UNITS.filter((u) => u.level === level)

const lexicon = buildLexicon(ITEMS, FUNCTION_WORDS)
export const lookupWord = (word: string, gloss?: Readonly<Record<string, string>>, sentence?: string): LexEntry | null =>
  lookup(lexicon, word, gloss, sentence)

const dictionary = buildDictionary(ITEMS)
/** Sözlük araması. Çekimli biçim ("fährst") maddesine bağlanır; kart olmayan küçük kelimelerin anlamı note ile gelir. */
export function findWords(query: string): { items: readonly VocabItem[]; exactCount: number; note: string | null } {
  const hits = searchDictionary(dictionary, query)
  const entry = lookupWord(query.trim())
  const exact = hits.filter((h) => h.isExact).map((h) => h.item)
  const inflected = entry?.item && !exact.some((i) => i.id === entry.item?.id) ? [entry.item] : []
  const rest = hits.filter((h) => !h.isExact && h.item.id !== entry?.item?.id).map((h) => h.item)
  return { items: [...exact, ...inflected, ...rest], exactCount: exact.length + inflected.length, note: entry && !entry.item ? entry.tr : null }
}
export const coachWords: CoachTools = {
  findWords: (term) => {
    const { items, exactCount, note } = findWords(term)
    return { exact: items.slice(0, exactCount), similar: items.slice(exactCount), note }
  },
}

/** Cümle kurma bloklarında baş harf ipucu vermesin: isim ve özel ad değilse ilk bloğu küçült. */
export function neutralCase(token: string): string {
  const first = token.split(' ')[0] ?? token
  if (first === 'Sie' || first.startsWith('Ihr')) return token
  const small = first.toLocaleLowerCase('de-DE')
  const entry = lookup(lexicon, small)
  const isCommon = entry !== null && (entry.item === null || entry.item.kind !== 'noun') && entry.item?.de !== first
  return isCommon || entry?.item?.de === small ? small + token.slice(first.length) : token
}
