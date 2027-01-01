/** Önceden seslendirilmiş metinlerin listesi. Paketleri scripts/audio üretir, uygulama aynı listeden hangi pakette olduğunu bulur. */
import { cleanForSpeech } from '../domain/speech-text'
import type { Gender, Speaker } from '../services/voices'
import { LESSONS, READINGS, UNITS } from './index'
import { speakersOf } from './speakers'

export interface Clip { pack: string; key: string; text: string; gender: Gender; variant: 0 | 1 }
export const GRAMMAR_PACK = 'gramer'

/** Gramer örneğindeki renk ve vurgu işaretlerini atar. */
export const plainExample = (text: string) => text.replace(/\{[mfn]:([^}]+)\}/g, '$1').replace(/\*\*/g, '')
export const satzText = (s: { words: readonly string[]; end: string }) => s.words.join(' ') + s.end

const keyOf = (text: string, gender: Gender, variant: number) => `${gender}${variant % 2}|${text}`
function clip(pack: string, raw: string, gender: Gender, variant = 0): Clip {
  const text = cleanForSpeech(raw)
  return { pack, text, gender, variant: variant % 2 === 0 ? 0 : 1, key: keyOf(text, gender, variant) }
}
/** Cümlelerde iki ses dönüşümlü kullanılır: kulak ikisine de alışsın. */
const alternate = (i: number): Gender => (i % 2 === 0 ? 'f' : 'm')

const all: Clip[] = [
  ...READINGS.flatMap((r) => {
    const speakers = speakersOf(r)
    return r.lines.map((l) => {
      const speaker = l.who ? speakers.get(l.who) : undefined
      return clip(r.id, l.de, speaker?.gender ?? 'f', speaker?.variant)
    })
  }),
  ...UNITS.flatMap((u) => [
    // Tek kelimeler kaydedilmez: sentez kısa kelimede güvenilir değil, telefonun sesi daha doğru okur.
    ...u.vocab.flatMap((i, n) => (i.kind === 'phrase' ? [clip(u.id, i.de, alternate(n))] : [])),
    ...u.vocab.flatMap((i, n) => (i.example ? [clip(u.id, i.example.de, alternate(n))] : [])),
    ...u.satz.map((s, n) => clip(u.id, satzText(s), alternate(n))),
  ]),
  ...LESSONS.flatMap((l) => l.sections.flatMap((s) => (s.examples ?? []).map((e, n) => clip(GRAMMAR_PACK, plainExample(e.de), alternate(n))))),
]
const unique = new Map(all.map((c) => [`${c.pack}/${c.key}`, c]))
export const CLIPS: readonly Clip[] = [...unique.values()]
export const PACKS: readonly string[] = [...new Set(CLIPS.map((c) => c.pack))]

const byKey = new Map([...CLIPS].reverse().map((c) => [c.key, c]))
const byText = new Map([...CLIPS].reverse().map((c) => [c.text, c]))
export function clipFor(raw: string, speaker?: Speaker): Clip | null {
  const text = cleanForSpeech(raw)
  return (speaker ? byKey.get(keyOf(text, speaker.gender, speaker.variant)) : byText.get(text)) ?? null
}
