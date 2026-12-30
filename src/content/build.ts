/** İçeriği kısa ve okunur yazmak için kurucular. Örnek cümlede [köşeli parantez] Cloze boşluğudur. */
import type { Article } from '../domain/articles'
import type { SatzExercise, SatzRuleId } from '../domain/satzbau'
import type { NounItem, Unit, VerbItem, VocabItem } from './schema'

const slug = (s: string) => s.toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function example(de: string, tr: string) {
  const gap = /\[(.+?)\]/.exec(de)?.[1]
  if (!gap) throw new Error(`Örnekte [boşluk] yok: ${de}`)
  return { de: de.replace(/[[\]]/g, ''), tr, gap }
}

/** İsim. Çoğulu yoksa plural = null. Eş yazımlı kelimede idSuffix ver. */
export const n = (article: Article, de: string, plural: string | null, tr: string, ex: string, exTr: string, idSuffix = ''): NounItem =>
  ({ kind: 'noun', id: `n-${slug(de + idSuffix)}`, article, de, plural, pluralOnly: false, tr, example: example(ex, exTr) })

/** Yalnız çoğul kullanılan isim: die Eltern */
export const np = (de: string, tr: string, ex: string, exTr: string): NounItem =>
  ({ kind: 'noun', id: `n-${slug(de)}`, article: 'die', de, plural: de, pluralOnly: true, tr, example: example(ex, exTr) })

/** Fiil: v('fahren', 'fährt', 'ist gefahren', ...) */
export function v(de: string, present: string, perfekt: `${'ist' | 'hat'} ${string}`, tr: string, ex: string, exTr: string, idSuffix = ''): VerbItem {
  const [aux, ...participle] = perfekt.split(' ')
  return {
    kind: 'verb', id: `v-${slug(de + idSuffix)}`, de, present, aux: aux === 'ist' ? 'sein' : 'haben',
    participle: participle.join(' '), tr, example: example(ex, exTr),
  }
}

export const a = (de: string, tr: string, ex: string, exTr: string, idSuffix = ''): VocabItem =>
  ({ kind: 'adj', id: `a-${slug(de + idSuffix)}`, de, tr, example: example(ex, exTr) })

export const w = (de: string, tr: string, ex: string, exTr: string, idSuffix = ''): VocabItem =>
  ({ kind: 'word', id: `w-${slug(de + idSuffix)}`, de, tr, example: example(ex, exTr) })

export const p = (de: string, tr: string, idSuffix = ''): VocabItem => ({ kind: 'phrase', id: `p-${slug(de + idSuffix)}`, de, tr })

type RuleInput = readonly [SatzRuleId, number]
type SatzInput = Omit<SatzExercise, 'id'>

/** Cümle: s('Morgen / fahre / ich / nach Berlin .', 'Yarın...', [['v2', 1]], ['Ich / fahre / morgen / nach Berlin']) */
export function s(de: string, tr: string, rules: readonly RuleInput[], alt?: readonly string[]): SatzInput {
  const split = (line: string) => line.replace(/\s*[.?!]\s*$/, '').split('/').map((x) => x.trim())
  const end = /([.?!])\s*$/.exec(de)?.[1] as SatzExercise['end'] | undefined
  if (!end) throw new Error(`Cümle sonu işareti yok: ${de}`)
  return { tr, words: split(de), end, rules: rules.map(([id, at]) => ({ id, at })), ...(alt ? { alt: alt.map(split) } : {}) }
}

type UnitInput = Omit<Unit, 'id' | 'satz' | 'level' | 'no'> & { satz: SatzInput[] }

export function unit(id: `${'a1' | 'a2'}-${string}`, input: UnitInput): Unit {
  const satz = input.satz.map((x, i) => ({
    ...x, id: `${id}-s${i + 1}`, words: [...x.words], rules: [...x.rules], alt: x.alt?.map((line) => [...line]),
  }))
  return { ...input, id, level: id.startsWith('a1') ? 'A1' : 'A2', no: Number(id.slice(3)), satz }
}
