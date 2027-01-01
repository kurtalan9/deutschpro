/** Diyalogdaki kişiye uygun Almanca sesi seçer. Tarayıcı sesin cinsiyetini bildirmez; adından anlaşılır. */
export type Gender = 'f' | 'm'
export interface Speaker {
  gender: Gender
  /** Aynı diyalogda aynı cinsiyetten kaçıncı kişi (0 tabanlı) */
  variant: number
  /** Ayarlar'da seçilen ses; boşsa otomatik */
  voiceURI?: string
}
type Voice = Pick<SpeechSynthesisVoice, 'lang' | 'localService' | 'name' | 'voiceURI'>

const NAMES: Record<Gender, readonly string[]> = {
  f: ['anna', 'helena', 'petra', 'katja', 'hedda', 'vicki', 'marlene', 'amala', 'seraphina', 'flo', 'grandma', 'sandy', 'shelley', 'female', 'weiblich'],
  m: ['martin', 'markus', 'viktor', 'yannick', 'stefan', 'conrad', 'killian', 'florian', 'hans', 'eddy', 'grandpa', 'reed', 'rocko', 'male', 'männlich'],
}
/** iOS'un robotik tınlayan sesleri; aynı cinsiyette doğal ses varsa kullanılmaz. */
const SYNTHETIC = ['eddy', 'flo', 'grandma', 'grandpa', 'reed', 'rocko', 'sandy', 'shelley']

/** İkinci konuşmacı aynı cinsiyetteyse ton biraz kaydırılır. */
const NATURAL_PITCH: Record<Gender, readonly [number, number]> = { f: [1, 1.25], m: [1, 0.8] }
/** Cihazda o cinsiyette ses yoksa eldeki ses kalınlaştırılır ya da inceltilir. */
const SHIFTED_PITCH: Record<Gender, readonly [number, number]> = { f: [1.45, 1.7], m: [0.6, 0.45] }

const wordsOf = (name: string) => name.toLowerCase().match(/\p{L}+/gu) ?? []
const code = (v: Voice) => v.lang.replace('_', '-').toLowerCase()

export function voiceGender(name: string): Gender | null {
  const words = wordsOf(name)
  if (words.some((w) => NAMES.f.includes(w))) return 'f'
  return words.some((w) => NAMES.m.includes(w)) ? 'm' : null
}
export const germanOnly = <T extends Voice>(voices: readonly T[]): T[] => voices.filter((v) => code(v).startsWith('de'))

const score = (v: Voice) => (wordsOf(v.name).some((w) => SYNTHETIC.includes(w)) ? 0 : 2) + (code(v) === 'de-de' ? 1 : 0)
const best = <T extends Voice>(voices: readonly T[]): T | null =>
  voices.length === 0 ? null : voices.reduce((x, y) => (score(y) > score(x) ? y : x))

export function chooseVoice<T extends Voice>(voices: readonly T[], speaker: Speaker): { voice: T | null; pitch: number } {
  const { gender, voiceURI } = speaker
  const variant = speaker.variant % 2 === 0 ? 0 : 1
  const german = germanOnly(voices)
  const chosen = voiceURI ? german.find((v) => v.voiceURI === voiceURI) : undefined
  if (chosen) return { voice: chosen, pitch: NATURAL_PITCH[gender][variant] }

  const local = german.filter((v) => v.localService)
  const usable = local.length > 0 ? local : german
  const matching = best(usable.filter((v) => voiceGender(v.name) === gender))
  if (matching) return { voice: matching, pitch: NATURAL_PITCH[gender][variant] }

  const voice = best(usable)
  // Adı cinsiyet belirtmeyen ses (ör. Android varsayılanı) çoğunlukla kadın sesidir.
  const isFemaleLike = voice === null || voiceGender(voice.name) !== 'm'
  const pitches = gender === 'f' && isFemaleLike ? NATURAL_PITCH.f : SHIFTED_PITCH[gender]
  return { voice, pitch: pitches[variant] }
}
