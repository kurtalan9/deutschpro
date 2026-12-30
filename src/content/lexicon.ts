/** Metindeki çekimli kelimeyi sözlük maddesine bağlar. Kural tabanlıdır; düzensizler metnin gloss alanına yazılır. */
import type { VerbItem, VocabItem } from './schema'

export interface LexEntry { word: string; tr: string; item: VocabItem | null }
interface Separable { particle: string; item: VerbItem }
export interface Lexicon {
  forms: ReadonlyMap<string, VocabItem>
  /** Ayrılan fiilin yalın biçimi: "stehe" -> aufstehen (yalnız cümle parçasında "auf" ayrı duruyorsa) */
  separable: ReadonlyMap<string, readonly Separable[]>
  functionWords: Readonly<Record<string, string>>
}

const PREFIXES = ['zurück', 'zusammen', 'statt', 'teil', 'fern', 'kennen', 'vorbei', 'weg', 'weiter', 'nach', 'auf', 'aus', 'ein', 'mit', 'vor', 'zu', 'an', 'ab', 'um', 'los', 'her', 'hin', 'bei', 'fest']
const lower = (s: string) => s.toLocaleLowerCase('de-DE')

/** "steht auf" -> { finite: "steht", particle: "auf" } */
function splitPresent(verb: VerbItem) {
  const [finite = '', particle] = verb.present.replace(/^sich | sich\b/g, '').trim().split(' ')
  return { finite, particle: particle && verb.de.replace(/^sich /, '').startsWith(particle) ? particle : null }
}

/** Yalnız ayrılmış cümlede görülen biçimler */
function detachedForms(verb: VerbItem): string[] {
  const { finite, particle } = splitPresent(verb)
  if (!particle) return []
  const base = verb.de.replace(/^sich /, '').slice(particle.length).replace(/e?n$/, '')
  const thirdStem = finite.replace(/e?t$/, '')
  return [...['e', 'st', 'est', 't', 'et', 'en', 'n', '', 'te', 'ten'].map((end) => base + end), finite, `${thirdStem}st`]
}

function verbForms(verb: VerbItem): string[] {
  const infinitive = verb.de.replace(/^sich /, '')
  const stem = infinitive.replace(/e?n$/, '')
  const { finite: shown, particle } = splitPresent(verb)
  const finite = (particle ?? '') + shown
  const thirdStem = finite.replace(/e?t$/, '')
  const endings = ['e', 'st', 'est', 't', 'et', 'en', 'n', '']
  const regular = endings.map((end) => stem + end)
  const irregular = [finite, `${thirdStem}st`, `${thirdStem}t`, thirdStem]
  const past = verb.participle.startsWith('ge') && verb.participle.endsWith('t') ? ['te', 'ten', 'ete', 'eten'].map((end) => stem + end) : []
  const prefix = PREFIXES.find((x) => infinitive.startsWith(x) && infinitive.length > x.length + 3)
  const zuForm = prefix ? [`${prefix}zu${infinitive.slice(prefix.length)}`] : []
  return [infinitive, verb.participle, ...regular, ...irregular, ...past, ...zuForm]
}

function formsOf(item: VocabItem): string[] {
  switch (item.kind) {
    case 'noun': {
      const plural = item.plural ? [item.plural, `${item.plural}n`] : []
      return [item.de, `${item.de}s`, `${item.de}es`, ...plural]
    }
    case 'verb': return verbForms(item)
    case 'adj': {
      const stem = item.de.replace(/e$/, '')
      const short = stem.replace(/e([lr])$/, '$1')
      return [item.de, ...['e', 'en', 'er', 'es', 'em', 'ere', 'eren', 'erer', 'eres', 'ste', 'sten', 'este', 'esten'].flatMap((end) => [stem + end, short + end])]
    }
    case 'word': return item.de.includes(' ') ? [item.de] : [item.de]
    case 'phrase': return []
  }
}

export function buildLexicon(items: readonly VocabItem[], functionWords: Readonly<Record<string, string>>): Lexicon {
  const forms = new Map<string, VocabItem>()
  const put = (form: string, item: VocabItem) => {
    if (form.length > 1 && !forms.has(form)) forms.set(form, item)
  }
  // Önce sözlük biçimleri, sonra türetilenler: "Morgen" isminin "morgen" zarfını ezmemesi için harf duyarlı tutulur.
  for (const item of items) if (item.kind !== 'phrase') put(item.de.replace(/^sich /, ''), item)
  for (const item of items) for (const form of formsOf(item)) put(form, item)
  const separable = new Map<string, Separable[]>()
  for (const item of items) {
    if (item.kind !== 'verb') continue
    const { particle } = splitPresent(item)
    if (!particle) continue
    for (const form of new Set(detachedForms(item))) separable.set(form, [...(separable.get(form) ?? []), { particle, item }])
  }
  return { forms, separable, functionWords }
}

/** Ön ek, cümle parçasının sonunda duruyorsa fiile aittir: "Ich stehe um sieben auf." */
function findDetached(lexicon: Lexicon, small: string, sentence: string): VerbItem | null {
  const candidates = lexicon.separable.get(small)
  if (!candidates || sentence === '') return null
  const clauses = lower(sentence).split(/[.,;:!?]|\s(?:und|oder|aber|denn)\s/)
  const clause = clauses.find((c) => ` ${c} `.includes(` ${small} `))?.trim() ?? ''
  return candidates.find(({ particle }) => clause.endsWith(` ${particle}`))?.item ?? null
}

export function lookup(lexicon: Lexicon, raw: string, gloss: Readonly<Record<string, string>> = {}, sentence = ''): LexEntry | null {
  const word = raw.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')
  if (word === '') return null
  const small = lower(word)
  const glossed = gloss[word] ?? gloss[small]
  if (glossed) return { word, tr: glossed, item: null }
  const detached = findDetached(lexicon, small, sentence)
  if (detached) return { word, tr: detached.tr, item: detached }
  const functional = Object.hasOwn(lexicon.functionWords, small) ? lexicon.functionWords[small] : undefined
  if (functional && word !== 'Sie') return { word, tr: functional, item: null }
  const item = lexicon.forms.get(word) ?? lexicon.forms.get(small) ?? null
  return item ? { word, tr: item.tr, item } : null
}
