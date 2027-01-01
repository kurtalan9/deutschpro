/** Diyaloglardaki kişilerin ses cinsiyeti. Yeni bir kişi eklenince buraya da yazılır (test denetler). */
import type { Gender, Speaker } from '../services/voices'
import type { Reading } from './schema'

export const SPEAKER_GENDER: Readonly<Record<string, Gender>> = {
  Anna: 'f', Elif: 'f', Eva: 'f', Lena: 'f', Mia: 'f', Nina: 'f', Selin: 'f', Sofia: 'f', Zeynep: 'f',
  'Frau Becker': 'f', 'Frau Kaya': 'f', 'Frau Weber': 'f',
  Can: 'm', Deniz: 'm', Emre: 'm', Murat: 'm', Tom: 'm', Opa: 'm', Kellner: 'm',
  'Herr Becker': 'm', 'Herr Demir': 'm', 'Herr Weber': 'm',
}

/** Kişi -> ses. Aynı cinsiyetten ikinci kişi farklı ton alır. Düz metinde boştur. */
export function speakersOf(reading: Reading): ReadonlyMap<string, Speaker> {
  const names = [...new Set(reading.lines.flatMap((l) => (l.who ? [l.who] : [])))]
  return new Map(names.flatMap((name, i) => {
    const gender = SPEAKER_GENDER[name]
    if (!gender) return []
    return [[name, { gender, variant: names.slice(0, i).filter((x) => SPEAKER_GENDER[x] === gender).length }] as const]
  }))
}
