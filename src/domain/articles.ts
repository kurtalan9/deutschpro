/** Artikel antrenörü için son ek ipuçları. "Kesin" olmayanlar açıkça "genellikle" diye işaretlenir. */
export type Article = 'der' | 'die' | 'das'

export interface SuffixHint { suffix: string; article: Article; strength: 'güçlü' | 'genellikle'; example: string; exception?: string }

export const SUFFIX_HINTS: readonly SuffixHint[] = [
  { suffix: 'schaft', article: 'die', strength: 'güçlü', example: 'die Freundschaft' },
  { suffix: 'ismus', article: 'der', strength: 'güçlü', example: 'der Tourismus' },
  { suffix: 'ling', article: 'der', strength: 'güçlü', example: 'der Frühling' },
  { suffix: 'chen', article: 'das', strength: 'güçlü', example: 'das Mädchen', exception: 'der Kuchen (-chen burada küçültme eki değil)' },
  { suffix: 'lein', article: 'das', strength: 'güçlü', example: 'das Büchlein' },
  { suffix: 'heit', article: 'die', strength: 'güçlü', example: 'die Krankheit' },
  { suffix: 'keit', article: 'die', strength: 'güçlü', example: 'die Möglichkeit' },
  { suffix: 'tion', article: 'die', strength: 'güçlü', example: 'die Information' },
  { suffix: 'ment', article: 'das', strength: 'genellikle', example: 'das Instrument', exception: 'der Moment' },
  { suffix: 'ung', article: 'die', strength: 'güçlü', example: 'die Wohnung', exception: 'der Sprung (kısa kök kelime)' },
  { suffix: 'tät', article: 'die', strength: 'güçlü', example: 'die Universität' },
  { suffix: 'ei', article: 'die', strength: 'genellikle', example: 'die Bäckerei', exception: 'das Ei' },
  { suffix: 'um', article: 'das', strength: 'genellikle', example: 'das Museum', exception: 'der Raum, der Baum' },
  { suffix: 'in', article: 'die', strength: 'genellikle', example: 'die Lehrerin', exception: 'der Termin, das Benzin' },
  { suffix: 'er', article: 'der', strength: 'genellikle', example: 'der Lehrer', exception: 'das Zimmer, die Butter' },
  { suffix: 'e', article: 'die', strength: 'genellikle', example: 'die Lampe', exception: 'der Name, das Ende' },
]

export interface HintMatch { hint: SuffixHint; follows: boolean }

/** En uzun eşleşen son eki bulur ve kelimenin kurala uyup uymadığını söyler. */
export function hintFor(noun: string, article: Article): HintMatch | null {
  const word = noun.toLowerCase()
  const hint = [...SUFFIX_HINTS].sort((a, b) => b.suffix.length - a.suffix.length)
    .find((h) => word.endsWith(h.suffix) && word.length > h.suffix.length + 1)
  return hint ? { hint, follows: hint.article === article } : null
}

export const PLURAL_PATTERNS = [
  { pattern: '-e / ¨-e', examples: 'der Tisch, die Tische · der Stuhl, die Stühle', note: 'Çok sayıda der ismi' },
  { pattern: '-(e)n', examples: 'die Lampe, die Lampen · die Frau, die Frauen', note: 'die isimlerinin çoğu' },
  { pattern: '¨-er / -er', examples: 'das Kind, die Kinder · das Haus, die Häuser', note: 'Kısa das isimlerinin çoğu' },
  { pattern: '-s', examples: 'das Auto, die Autos · das Hotel, die Hotels', note: 'Yabancı kökenli isimler' },
  { pattern: '- / ¨', examples: 'der Lehrer, die Lehrer · der Apfel, die Äpfel', note: '-er, -el, -en ile biten der/das isimleri' },
] as const
