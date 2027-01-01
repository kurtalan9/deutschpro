import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanForSpeech } from '../domain/speech-text'
import { AudioService, audio, pickVoice } from './audio'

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
describe('kayıtlı ses', () => {
  const played: { src: string; rate: number }[] = []
  let current: { onended?: () => void } | null = null
  const setup = (play: () => Promise<void>) => {
    played.length = 0
    vi.stubGlobal('URL', { createObjectURL: () => 'blob:ses', revokeObjectURL: () => undefined })
    vi.stubGlobal('Audio', class {
      src = ''; playbackRate = 1; onended?: () => void
      constructor() { current = this }
      play() { played.push({ src: this.src, rate: this.playbackRate }); return play() }
      pause() {}
    })
    const service = new AudioService()
    const prepare = vi.fn()
    service.attachRecordings({ find: (text) => (text === 'Guten Tag!' ? new Blob(['x']) : null), prepare })
    return { service, prepare }
  }
  afterEach(() => vi.unstubAllGlobals())

  test('kayıt varsa onu çalar ve bitişi bir kez bildirir', () => {
    const { service } = setup(() => Promise.resolve())
    const onEnd = vi.fn()
    expect(service.speak('Guten Tag!', 0.75, onEnd)).toBe(true)
    expect(played).toEqual([{ src: 'blob:ses', rate: 0.75 }])
    current?.onended?.()
    current?.onended?.()
    expect(onEnd).toHaveBeenCalledTimes(1)
  })
  test('kayıt henüz inmediyse hazırlatır ve cihaz sesine düşer', () => {
    const { service, prepare } = setup(() => Promise.resolve())
    expect(service.speak('Tisch')).toBe(false)
    expect(prepare).toHaveBeenCalledWith('Tisch', undefined)
  })
  test('cihaz sesi seçiliyse kayıt kullanılmaz', () => {
    const { service } = setup(() => Promise.resolve())
    service.setSource('device')
    service.speak('Guten Tag!')
    expect(played).toEqual([])
    expect(service.status()).toBe('unsupported')
  })
  test('çalma reddedilirse beklemede kalmaz', async () => {
    const { service } = setup(() => Promise.reject(new Error('NotAllowed')))
    const onEnd = vi.fn()
    service.speak('Guten Tag!', 1, onEnd)
    await Promise.resolve(); await Promise.resolve()
    expect(onEnd).toHaveBeenCalledTimes(1)
  })
})
