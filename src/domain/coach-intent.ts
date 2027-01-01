/** Koç sorularının kural tabanlı çözümlenmesi. Kalıplar fold() ile sadeleştirilmiş metinde aranır. */
import type { QuizKind } from './coach-quiz'
import { fold } from './dictionary'

export type Intent = 'today' | 'missing' | 'done' | 'overview' | 'weak' | 'practice' | 'streak' | 'greeting' | 'thanks' | 'help' | 'word' | 'lesson' | 'unknown'
  | 'week' | 'plan' | 'explain' | 'teach' | 'conjugate' | 'example' | 'number'

const MISSING = /eksi[kg]|yapmad|kalan|ne kald|bitirmed|tamamlamad|atlad|calismad|ogrenmed/
const DONE = /yaptig|yaptim|yaptik|bitirdi|tamamladi|ogrendi|calisti[gm]/

const COUNT_WORDS: Readonly<Record<string, number>> = { bir: 1, iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10 }
const SPAN = /(?<!\p{L}|\d)(\d{1,3}|bir|iki|uc|dort|bes|alti|yedi|sekiz|dokuz|on) (gun|hafta|ay|yil)(?:(?:da|de|lik)\b| (?:icinde|icerisinde|sonra)\b)/u
const PER_DAY = /gunde (\d{1,3}) (?:tane )?(?:yeni )?(?:kart|kelime)/
const DAYS_IN = { gun: 1, hafta: 7, ay: 30, yil: 365 } as const
const isPlan = (t: string) => /ne zaman (bit|tamamla)|kac (gun|hafta|ay)(da|de)\b|calisma plani/.test(t) || PER_DAY.test(t) || (SPAN.test(t) && /bit|tamamla|plan|ogren|hedef/.test(t))

/** Sıra önemlidir: özel kalıp genelden önce gelir. */
const PATTERNS: readonly (readonly [Intent, (text: string) => boolean])[] = [
  ['help', (t) => /^yardim( et| et bana| lazim| eder misin)?$|neler? (sorabil|yapabil|bil)|nasil kullan\w* (seni|koc)/.test(t)],
  ['plan', (t) => isPlan(t)],
  ['week', (t) => /haftalik|\brapor/.test(t) || (/\b(bu|son|gecen) hafta/.test(t) && /yapti[mk]|calisti[mk]|nasil|gecti|ozet/.test(t))],
  ['teach', (t) => /kelime (ogret|oner)|gunun kelime/.test(t)],
  ['explain', (t) => /(hata|yanlis)\w* (acikla|anlat|neden|niye)|(neden|niye) (hata|yanlis)/.test(t)],
  ['weak', (t) => /zayif|hata|yanlis|zorlan|unut|karistir/.test(t)],
  ['overview', (t) => (MISSING.test(t) && DONE.test(t)) || /durum|ilerle[dm]|seviyem|ozet|hazir mi|nasil gidiyor/.test(t)],
  ['missing', (t) => MISSING.test(t)],
  ['done', (t) => DONE.test(t)],
  ['practice', (t) => /\b(soru|kelime|artikel|fiil|perfekt) sor|test et|sinav yap|quiz|alistirma|pratik/.test(t)],
  ['streak', (t) => /\bseri(m|si)?\b|kac gun|gunluk hedef|hedefim/.test(t)],
  ['today', (t) => /bugun|nerede kaldim|kac kart|tekrar (ed|et)|ne (calis|yapmal|yapay)|nereden (basla|devam)|siradaki|onerin|plan yap/.test(t)],
  ['thanks', (t) => /tesekkur|sag ?ol|\bdanke\b/.test(t)],
  ['greeting', (t) => /^(merhaba|selam|hallo|hi|hey|guten|gunaydin)\b/.test(t)],
]
export const detectStatusIntent = (question: string): Intent | null => PATTERNS.find(([, matches]) => matches(fold(question.replace(/[?!.,]/g, ' '))))?.[0] ?? null

const NE = '(?: ne(?:dir)?)?'
const TAIL = new RegExp(`^(?:(?:kelimesi(?:nin)? )?(?:almanca(?:da|si)? |turkce(?:si)? )?(?:ne demek(?:tir)?(?: almanca(?:da)?)?|nedir|ne anlama gel\\w*|nasil (?:denir|soylenir|yazilir|derim|deriz))|almanca(?:da)? ne(?:dir)?|(?:hangi )?artikel ne(?:dir)?|hangi artikel(?:i|le)?|artikeli hangisi|der mi die mi(?: das mi)?|(?:kelimesinin )?(?:anlami|almancasi|turkcesi|artikeli|cogulu|perfekti)${NE})$`)
const MAX_TAIL_WORDS = 6
const IN_GERMAN = /^(almanca|almancada|turkce|turkcede)$/

/** "ev almancası ne" -> "ev". Kelime sorusu değilse null. Terim özgün yazımıyla döner. */
export function parseWordQuestion(question: string): string | null {
  const words = question.replace(/["“”„?!.,]/g, ' ').trim().split(/\s+/)
  for (let size = Math.min(MAX_TAIL_WORDS, words.length - 1); size > 0; size--) {
    if (!TAIL.test(fold(words.slice(-size).join(' ')))) continue
    const term = words.slice(0, -size)
    const start = term.length > 1 && IN_GERMAN.test(fold(term[0] ?? '')) ? 1 : 0
    return term.slice(start).join(' ')
  }
  // "Almancada ev ne"
  const isFramed = words.length > 2 && IN_GERMAN.test(fold(words[0] ?? '')) && fold(words.at(-1) ?? '') === 'ne'
  if (isFramed) return words.slice(1, -1).join(' ')
  return null
}

export interface PlanQuestion { level: 'A1' | 'A2' | null; days: number | null; perDay: number | null; isBeyond: boolean }
/** "2 ayda A1'i bitirmek istiyorum", "günde 20 kart" */
export function parsePlan(question: string): PlanQuestion | null {
  const text = fold(question.replace(/['’]/g, ' ').replace(/[?!.,]/g, ' '))
  if (!isPlan(text)) return null
  const span = SPAN.exec(text)
  const amount = span ? (COUNT_WORDS[span[1] ?? ''] ?? Number(span[1])) * DAYS_IN[span[2] as keyof typeof DAYS_IN] : 0
  const perDay = Number(PER_DAY.exec(text)?.[1] ?? 0)
  const level = /\ba1\b/.test(text) ? 'A1' : /\ba2\b/.test(text) ? 'A2' : null
  return { level, days: amount || null, perDay: perDay || null, isBeyond: /\bb[12]\b/.test(text) }
}

export function quizKindOf(question: string): QuizKind | null {
  const text = fold(question)
  if (/artikel/.test(text)) return 'article'
  return /perfekt|fiil/.test(text) ? 'perfekt' : null
}

/** Soru kalıbı sonda ya da başta yakalanırsa kalan terimi özgün yazımıyla verir. */
function termAround(question: string, tail: RegExp): string | null {
  const words = question.replace(/["“”„?!.,]/g, ' ').trim().split(/\s+/)
  for (let size = Math.min(MAX_TAIL_WORDS, words.length - 1); size > 0; size--) {
    if (tail.test(fold(words.slice(-size).join(' ')))) return words.slice(0, -size).join(' ')
  }
  return null
}
const CONJUGATION = /^(?:fiil(?:i|ini|inin) )?(?:cekim(?:i|ini)?|cekimle|cek|nasil cekilir|prateritum(?:u)?)(?: ne(?:dir)?| goster| yap| ver| nasil)?$/
export const parseConjugation = (question: string): string | null => termAround(question, CONJUGATION)?.replace(/^almanca /i, '').replace(/['’]\p{L}+$/u, '') ?? null

const SENTENCE = /^(?:(?:kelimesi )?(?:ile|icin|kelimesiyle) )?(?:bir )?(?:(?:ornek cumle|cumle icinde)(?: kullan\w*| ver| goster| yaz| kur)?|cumle (?:kur|ver|yaz|goster)|ornek(?: ver)?)$/
export function parseSentenceQuestion(question: string): string | null {
  const term = termAround(question, SENTENCE)?.replace(/^(bana|bir|lütfen)(?= |$)/i, '').trim()
  return term || null
}

const NUMBER = /^(?:saat )?(\d{1,7})(?:[:.](\d{2})|,(\d{1,4}))?(?: (?:almanca(?:si|da)?|nasil (?:okunur|denir|soylenir|yazilir)|ne(?:dir)?|sayisi))*$/
/** "347 almanca", "saat 14:30 nasıl okunur" */
export function parseNumber(question: string): { value: number; minute?: number; decimals?: string } | null {
  const match = NUMBER.exec(fold(question.trim().replace(/[?!]/g, '').replace(/,(?!\d)/g, '').replace(/\.$/, '').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2')))
  if (!match) return null
  const value = Number(match[1])
  if (match[2] !== undefined) return { value, minute: Number(match[2]) }
  if (match[3] !== undefined) return { value, decimals: match[3] }
  return /^saat /i.test(question.trim()) ? { value, minute: 0 } : { value }
}

/** Sınav sırasında yazılan, yanıt değil Koç'a yönelik istek mi? Selam ve teşekkür Almanca yanıt da olabilir. */
export function isCoachRequest(text: string): boolean {
  const intent = detectStatusIntent(text)
  return (intent !== null && intent !== 'greeting' && intent !== 'thanks') || parseConjugation(text) !== null || parseWordQuestion(text) !== null
}
