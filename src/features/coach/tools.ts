/** Koç'un içerik araçları: ders kelimeleri, geniş sözlük, çekim ve örnek cümleler */
import { findWords, ITEMS, lookupWord, READINGS, UNITS } from '../../content'
import { satzText } from '../../content/clips'
import type { CoachTools, Sentence } from '../../domain/coach'
import { conjugationTable, type ExtraData, type ExtraWord, type Table, searchExtra } from '../../domain/extra-words'

const MAX_SENTENCES = 4
const NEW_WORDS = 3
/** Günlük kullanımda hep dönüşlü olan geniş sözlük fiilleri */
const REFLEXIVE = new Set(['freuen', 'beeilen', 'bedanken', 'schämen', 'weigern', 'sehnen', 'erkälten', 'verlieben', 'verspäten'])

const SENTENCES: readonly Sentence[] = [
  ...ITEMS.flatMap((i) => (i.example ? [{ de: i.example.de, tr: i.example.tr }] : [])),
  ...UNITS.flatMap((u) => u.satz.map((s) => ({ de: satzText(s), tr: s.tr }))),
  ...READINGS.flatMap((r) => r.lines.map((l) => ({ de: l.de, tr: l.tr }))),
]

/** Kelimenin kendisi ya da çekimli biçimi geçen cümleler */
function findSentences(term: string): Sentence[] {
  const { items, exactCount } = findWords(term)
  const ids = new Set(items.slice(0, exactCount).map((i) => i.id))
  const word = term.toLocaleLowerCase('de-DE').replace(/^(der|die|das|sich) /, '')
  const has = (token: string) => token.toLocaleLowerCase('de-DE') === word || (ids.size > 0 && ids.has(lookupWord(token)?.item?.id ?? ''))
  return SENTENCES.filter((s) => (s.de.match(/\p{L}+/gu) ?? []).some(has)).slice(0, MAX_SENTENCES)
}

const exactExtra = (data: ExtraData | null, term: string) => (data ? searchExtra(data, term).filter((h) => h.isExact).map((h) => h.item) : [])

function conjugate(data: ExtraData | null, term: string): Table | null {
  const { items, exactCount } = findWords(term)
  const taught = items.slice(0, exactCount).find((i) => i.kind === 'verb')
  const infinitive = taught ? taught.de.replace(/^sich /, '') : exactExtra(data, term).find((w) => w.kind === 'verb')?.de ?? term
  const forms = data?.verbs.get(infinitive)
  if (!forms) return null
  // hängen gibi iki çekimli fiilde dersteki Partizip II geçerlidir; Präteritum'u bilinmediği için yazılmaz.
  const known = taught?.kind === 'verb' ? { ...forms, aux: taught.aux === 'sein' ? 'ist' : 'hat', participle: taught.participle, past: taught.participle === forms.participle ? forms.past : '' } : forms
  const isReflexive = taught ? taught.de.startsWith('sich ') : term.startsWith('sich ') || REFLEXIVE.has(infinitive)
  return conjugationTable(infinitive, known, isReflexive)
}

/** Önce çok sık kullanılanlardan, destede olmayan rastgele kelimeler */
function newWords(data: ExtraData | null, deck: ReadonlySet<string>): ExtraWord[] {
  const fresh = (data?.words ?? []).filter((w) => w.isOwn && !deck.has(w.id))
  const best = Math.min(...fresh.map((w) => w.band))
  return fresh.filter((w) => w.band === best).map((word) => ({ word, key: Math.random() })).sort((x, y) => x.key - y.key).slice(0, NEW_WORDS).map((x) => x.word)
}

export const coachTools = (data: ExtraData | null, deck: ReadonlySet<string>): CoachTools => ({
  isExtraReady: data !== null,
  findWords: (term) => {
    const { items, exactCount, note } = findWords(term)
    return { exact: items.slice(0, exactCount), similar: items.slice(exactCount), note }
  },
  findExtra: (term) => exactExtra(data, term),
  conjugate: (term) => conjugate(data, term),
  findSentences,
  newWords: () => newWords(data, deck),
})
