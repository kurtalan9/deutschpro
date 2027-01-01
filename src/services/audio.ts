/** iOS Safari ile uyumlu ses katmanı. speak() yalnızca dokunma olayından ve öncesinde await olmadan çağrılmalıdır. */

import { chooseVoice, germanOnly, type Speaker } from './voices'

export type AudioStatus = 'ready' | 'no-german-voice' | 'unsupported'
const LANG = 'de-DE'
const START_TIMEOUT_MS = 4000
const MS_PER_CHAR = 140

export const cleanForSpeech = (text: string) => text.replace(/[<>]/g, ' ').replace(/\s+/g, ' ').trim()

type Voice = Pick<SpeechSynthesisVoice, 'lang' | 'localService' | 'name'>
/** Önce çevrimdışı de-DE, sonra herhangi bir de-DE, sonra diğer Almanca sesler */
export function pickVoice<T extends Voice>(voices: readonly T[]): T | null {
  const code = (v: T) => v.lang.replace('_', '-').toLowerCase()
  const score = (v: T) => (code(v) === 'de-de' ? 2 : 0) + (v.localService ? 1 : 0)
  const german = voices.filter((v) => code(v).startsWith('de'))
  return german.length === 0 ? null : german.reduce((x, y) => (score(y) > score(x) ? y : x))
}

class AudioService {
  private voice: SpeechSynthesisVoice | null = null
  private german: readonly SpeechSynthesisVoice[] = []
  private voicesLoaded = false
  /** Safari çöp toplamasın diye etkin utterance burada tutulur. */
  private active: SpeechSynthesisUtterance | null = null
  private finish: (() => void) | null = null
  private listeners = new Set<() => void>()

  private get synth(): SpeechSynthesis | null {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
      ? window.speechSynthesis : null
  }

  init(): void {
    const synth = this.synth
    if (!synth) return
    this.loadVoices()
    synth.addEventListener?.('voiceschanged', () => this.loadVoices())
  }

  private loadVoices(): void {
    const voices = this.synth?.getVoices() ?? []
    if (voices.length === 0) return
    this.voicesLoaded = true
    this.voice = pickVoice(voices)
    this.german = germanOnly(voices)
    for (const notify of this.listeners) notify()
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  /** Ses listesi hiç gelmediyse "yok" denmez; tarayıcı de-DE için kendi sesini seçebilir. */
  status = (): AudioStatus => {
    if (!this.synth) return 'unsupported'
    return this.voicesLoaded && !this.voice ? 'no-german-voice' : 'ready'
  }

  germanVoices = (): readonly SpeechSynthesisVoice[] => this.german

  /** speaker verilirse diyalogdaki kişiye uygun ses seçilir. */
  speak(text: string, rate = 1, onEnd?: () => void, speaker?: Speaker): boolean {
    const synth = this.synth
    const clean = cleanForSpeech(text)
    if (!synth || clean === '') {
      onEnd?.()
      return false
    }
    this.finish?.()
    if (synth.speaking || synth.pending) synth.cancel()
    if (synth.paused) synth.resume()
    if (!this.voice) this.loadVoices()

    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = LANG
    utterance.rate = rate
    const styled = speaker ? chooseVoice(this.german, speaker) : null
    const voice = styled?.voice ?? this.voice
    if (voice) utterance.voice = voice
    if (styled) utterance.pitch = styled.pitch

    let isFinished = false
    const done = () => {
      if (isFinished) return
      isFinished = true
      clearTimeout(timer)
      if (this.active === utterance) {
        this.active = null
        this.finish = null
      }
      onEnd?.()
    }
    const timer = setTimeout(() => {
      synth.cancel()
      done()
    }, START_TIMEOUT_MS + (clean.length * MS_PER_CHAR) / rate)
    utterance.onend = done
    utterance.onerror = done
    this.active = utterance
    this.finish = done
    synth.speak(utterance)
    return true
  }

  stop(): void {
    this.finish?.()
    this.synth?.cancel()
  }
}
export const audio = new AudioService()
