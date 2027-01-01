/** Koç sorularının kural tabanlı çözümlenmesi. Kalıplar fold() ile sadeleştirilmiş metinde aranır. */
import { fold } from './dictionary'

export type Intent = 'today' | 'missing' | 'done' | 'overview' | 'weak' | 'practice' | 'streak' | 'greeting' | 'thanks' | 'help' | 'word' | 'lesson' | 'unknown'

const MISSING = /eksi[kg]|yapmad|kalan|ne kald|bitirmed|tamamlamad|atlad|calismad|ogrenmed/
const DONE = /yaptig|yaptim|yaptik|bitirdi|tamamladi|ogrendi|calisti[gm]/

/** Sıra önemlidir: özel kalıp genelden önce gelir. */
const PATTERNS: readonly (readonly [Intent, (text: string) => boolean])[] = [
  ['help', (t) => /^yardim( et| et bana| lazim| eder misin)?$|neler? (sorabil|yapabil|bil)|nasil kullan\w* (seni|koc)/.test(t)],
  ['weak', (t) => /zayif|hata|yanlis|zorlan|unut|karistir/.test(t)],
  ['overview', (t) => (MISSING.test(t) && DONE.test(t)) || /durum|ilerle[dm]|seviyem|ozet|hazir mi|nasil gidiyor/.test(t)],
  ['missing', (t) => MISSING.test(t)],
  ['done', (t) => DONE.test(t)],
  ['practice', (t) => /soru sor|test et|sinav yap|quiz|alistirma|pratik/.test(t)],
  ['streak', (t) => /\bseri(m|si)?\b|kac gun|gunluk hedef/.test(t)],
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
