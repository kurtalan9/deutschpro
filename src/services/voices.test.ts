import { expect, test } from 'vitest'
import { chooseVoice, voiceGender } from './voices'

const voice = (name: string, lang = 'de-DE', localService = true) => ({ name, lang, localService, voiceURI: `uri:${name}` })
const anna = voice('Anna')
const martin = voice('Martin')

test('ses adından cinsiyeti tanır', () => {
  expect(voiceGender('Microsoft Stefan - German (Germany)')).toBe('m')
  expect(voiceGender('Flo (Almanca (Almanya))')).toBe('f')
  expect(voiceGender('German Germany')).toBeNull()
})
test('uygun cinsiyette ses varsa onu doğal tonda kullanır', () => {
  expect(chooseVoice([anna, martin], { gender: 'm', variant: 0 })).toEqual({ voice: martin, pitch: 1 })
  expect(chooseVoice([martin, anna], { gender: 'f', variant: 0 })).toEqual({ voice: anna, pitch: 1 })
})
test('doğal sesi sentetik sese yeğler', () => {
  expect(chooseVoice([voice('Eddy'), martin], { gender: 'm', variant: 0 }).voice).toBe(martin)
})
test('erkek ses yoksa tek sesi kalınlaştırır', () => {
  const result = chooseVoice([anna], { gender: 'm', variant: 0 })
  expect(result.voice).toBe(anna)
  expect(result.pitch).toBeLessThan(0.8)
  expect(chooseVoice([voice('German Germany')], { gender: 'f', variant: 0 }).pitch).toBe(1)
})
test('aynı cinsiyetten ikinci konuşmacının tonu farklıdır', () => {
  expect(chooseVoice([anna], { gender: 'f', variant: 1 }).pitch).not.toBe(chooseVoice([anna], { gender: 'f', variant: 0 }).pitch)
})
test('çevrimdışı ses varken internet isteyen sesi seçmez', () => {
  expect(chooseVoice([anna, voice('Conrad', 'de-DE', false)], { gender: 'm', variant: 0 }).voice).toBe(anna)
})
test('kullanıcının seçtiği ses önceliklidir, cihazda yoksa otomatiğe döner', () => {
  const odd = voice('Ses 2')
  expect(chooseVoice([anna, martin, odd], { gender: 'm', variant: 0, voiceURI: 'uri:Ses 2' })).toEqual({ voice: odd, pitch: 1 })
  expect(chooseVoice([anna, martin], { gender: 'm', variant: 0, voiceURI: 'uri:yok' }).voice).toBe(martin)
})
test('Almanca ses hiç yoksa ses seçmez', () => {
  expect(chooseVoice([voice('Yelda', 'tr-TR')], { gender: 'm', variant: 0 }).voice).toBeNull()
})
