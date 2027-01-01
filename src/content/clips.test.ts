import { expect, test } from 'vitest'
import { CLIPS, clipFor } from './clips'
import { READINGS, UNITS } from './index'
import { speakersOf } from './speakers'

test('her kalıp, örnek, cümle ve okuma satırı için kayıt tanımlı', () => {
  for (const unit of UNITS) for (const item of unit.vocab) if (item.example) expect(clipFor(item.example.de), item.example.de).not.toBeNull()
  for (const reading of READINGS) {
    const speakers = speakersOf(reading)
    for (const line of reading.lines) {
      const speaker = line.who ? speakers.get(line.who) : undefined
      const clip = clipFor(line.de, speaker)
      expect(clip?.pack).toBeDefined()
      if (speaker) expect(clip?.key.startsWith(`${speaker.gender}${speaker.variant}|`)).toBe(true)
    }
  }
})
test('paket içinde anahtarlar benzersiz', () => {
  const keys = CLIPS.map((c) => `${c.pack}/${c.key}`)
  expect(new Set(keys).size).toBe(keys.length)
})
test('tek kelime telefonun sesine bırakılır', () => { expect(clipFor('der Tisch')).toBeNull() })
test('bilinmeyen metnin kaydı yok', () => { expect(clipFor('Quatsch mit Soße')).toBeNull() })
