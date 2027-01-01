/** B2'ye uzanan geniş sözlük: kartı ve dersi olmayan kelimeler ile fiil çekimleri. */
import type { Article } from './articles'
import { type Dictionary, type DictionaryHit, entryOf, searchDictionary } from './dictionary'

/** band: 0 çok sık, 1 sık, 2 seyrek. isOwn: karşılık Vikisözlük'ten değil, elle yazıldı. plural null ise çoğulu yok. */
export interface ExtraWord {
  id: string; kind: 'noun' | 'verb' | 'adj' | 'word'; de: string; tr: string; band: number; isOwn: boolean
  article?: Article; plural?: string | null; verb?: Conjugation
}
/** Yalnız üçüncü tekil kullanılan fiilde ich, du ve ihr boştur. */
export interface Conjugation { ich: string; du: string; er: string; ihr: string; past: string; aux: string; participle: string }
export interface ExtraData { words: readonly ExtraWord[]; verbs: ReadonlyMap<string, Conjugation>; index: Dictionary<ExtraWord> }
export interface Table { head: readonly string[]; rows: readonly (readonly string[])[] }

type WordRow = [string, 'n' | 'v' | 'a' | 'w', string, number, number, Article?, string?]
type VerbRow = [string, string, string, string, string, string, string]
const KINDS = { n: 'noun', v: 'verb', a: 'adj', w: 'word' } as const

const toConjugation = ([ich, du, er, ihr, past, aux, participle]: VerbRow): Conjugation => ({ ich, du, er, ihr, past, aux, participle })

function toWord([de, kind, tr, band, own, article, plural]: WordRow, verbs: ReadonlyMap<string, Conjugation>): ExtraWord {
  const verb = kind === 'v' ? verbs.get(de) : undefined
  return {
    // Kimlik kalıcıdır: desteye eklenen kart buna bağlanır.
    id: ['x', kind, article, de].filter(Boolean).join('-'), kind: KINDS[kind], de, tr, band, isOwn: own === 1,
    ...(article ? { article, plural: plural || null } : {}), ...(verb ? { verb } : {}),
  }
}
const formsOf = ({ plural, verb }: ExtraWord): string[] =>
  [...(plural ?? '').split(' / '), ...(verb ? [verb.er, verb.participle, verb.past, verb.du, ...verb.ich.split(' / ')] : [])].filter(Boolean)

export function parseExtra(json: string): ExtraData {
  const raw = JSON.parse(json) as { words: WordRow[]; verbs: Record<string, VerbRow> }
  const verbs = new Map(Object.entries(raw.verbs).map(([infinitive, row]) => [infinitive, toConjugation(row)]))
  const words = raw.words.map((row) => toWord(row, verbs))
  return { words, verbs, index: words.map((item) => entryOf(item, formsOf(item), item.band)) }
}
export const searchExtra = (data: ExtraData, query: string): DictionaryHit<ExtraWord>[] => searchDictionary(data.index, query)

/** "zunehmen" ve "nimmt zu" -> "nehmen zu" */
function pluralForm(infinitive: string, er: string): string {
  if (infinitive === 'sein') return 'sind'
  const prefix = er.split(' ')[1]
  return prefix && infinitive.startsWith(prefix) ? `${infinitive.slice(prefix.length).trim()} ${prefix}` : infinitive
}
/** Zamir çekimli fiilden hemen sonra gelir: "melde mich an" */
const withPronoun = (forms: string, pronoun: string) => forms.split(' / ').map((f) => f.replace(/^\S+/, (verb) => `${verb} ${pronoun}`)).join(' / ')
const PRONOUNS = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich', 'sich'] as const

export function conjugationTable(infinitive: string, v: Conjugation, isReflexive = false): Table {
  const plural = v.ich ? pluralForm(infinitive, v.er) : ''
  const plain: [string, string][] = [
    ['ich', v.ich], ['du', v.du], ['er/sie/es', v.er], ['wir', plural], ['ihr', v.ihr], ['sie/Sie', plural],
    ['Präteritum (er)', v.past],
  ]
  const present = isReflexive ? plain.map(([person, form], i) => [person, form && withPronoun(form, PRONOUNS[i] ?? 'sich')]) : plain
  const rows = [...present, ['Perfekt (er)', `${v.aux} ${isReflexive ? 'sich ' : ''}${v.participle}`]]
  return { head: ['Kişi', isReflexive ? `sich ${infinitive}` : infinitive], rows: rows.filter((r) => r[1]) }
}
