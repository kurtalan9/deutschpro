import { expect, test } from 'vitest'
import { audio, cleanForSpeech, pickVoice } from './audio'

const voice = (lang: string, localService: boolean, name = lang) => ({ lang, localService, name })

test('< ve > karakterlerini temizler', () => {
  expect(cleanForSpeech('<Guten  Tag>')).toBe('Guten Tag')
})
test('çevrimdışı de-DE sesini tercih eder', () => {
  const local = voice('de_DE', true, 'Anna')
  expect(pickVoice([voice('en-US', true), voice('de-DE', false), voice('de-AT', true), local])).toBe(local)
  expect(pickVoice([voice('en-US', true), voice('de-AT', true)])?.lang).toBe('de-AT')
  expect(pickVoice([voice('tr-TR', true)])).toBeNull()
})
test('ses desteği yoksa çökmez ve bitişi bildirir', () => {
  let ended = false
  expect(audio.speak('Hallo', 1, () => { ended = true })).toBe(false)
  expect(ended).toBe(true)
  expect(audio.status()).toBe('unsupported')
})
