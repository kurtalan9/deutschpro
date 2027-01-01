/** iOS Safari ile uyumlu ses katmanı. speak() yalnızca dokunma olayından ve öncesinde await olmadan çağrılmalıdır. */

import { cleanForSpeech } from '../domain/speech-text'
import { chooseVoice, germanOnly, type Speaker } from './voices'

export type AudioStatus = 'ready' | 'no-german-voice' | 'unsupported'
const LANG = 'de-DE'
const START_TIMEOUT_MS = 4000
const MS_PER_CHAR = 140


type Voice = Pick<SpeechSynthesisVoice, 'lang' | 'localService' | 'name'>
/** Önce çevrimdışı de-DE, sonra herhangi bir de-DE, sonra diğer Almanca sesler */
export function pickVoice<T extends Voice>(voices: readonly T[]): T | null {
  const code = (v: T) => v.lang.replace('_', '-').toLowerCase()
  const score = (v: T) => (code(v) === 'de-de' ? 2 : 0) + (v.localService ? 1 : 0)
  const german = voices.filter((v) => code(v).startsWith('de'))
  return german.length === 0 ? null : german.reduce((x, y) => (score(y) > score(x) ? y : x))
}

/** Uygulamanın kendi kayıtları; bulunamayan metinde null döner. */
export interface Recordings {
  find: (text: string, speaker?: Speaker) => Blob | null
  prepare: (text: string, speaker?: Speaker) => void
}
export type VoiceSource = 'app' | 'device'

export class AudioService {
  private recordings: Recordings | null = null
  private source: VoiceSource = 'app'
  private player: HTMLAudioElement | null = null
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
  deviceStatus = (): AudioStatus => {
    if (!this.synth) return 'unsupported'
    return this.voicesLoaded && !this.voice ? 'no-german-voice' : 'ready'
  }

  /** Kayıtlar varken cihazda Almanca ses olmasa da cümleler okunur. */
  status = (): AudioStatus => (this.source === 'app' && this.recordings && typeof Audio !== 'undefined' ? 'ready' : this.deviceStatus())

  germanVoices = (): readonly SpeechSynthesisVoice[] => this.german

  attachRecordings(recordings: Recordings): void {
    this.recordings = recordings
  }
  setSource(source: VoiceSource): void {
    if (this.source === source) return
    this.source = source
    for (const notify of this.listeners) notify()
  }
  /** Kaydı önceden indirir ki dokununca hazır olsun. */
  prepare(text: string, speaker?: Speaker): void {
    if (this.source === 'app') this.recordings?.prepare(text, speaker)
  }

  /** Önce uygulamadaki doğal kayıt, yoksa cihazın sesi. speaker verilirse diyalogdaki kişiye uygun ses seçilir. */
  speak(text: string, rate = 1, onEnd?: () => void, speaker?: Speaker): boolean {
    const clean = cleanForSpeech(text)
    this.stop()
    const recording = this.source === 'app' ? this.recordings?.find(clean, speaker) : null
    if (recording) return this.play(recording, rate, onEnd, () => this.synthesize(clean, rate, onEnd, speaker), clean.length)
    this.prepare(clean, speaker)
    return this.synthesize(clean, rate, onEnd, speaker)
  }

  /** Bitişi bir kez bildirir; ses hiç bitmezse süre dolunca durdurur. */
  private begin(onEnd: (() => void) | undefined, limitMs: number, halt: () => void) {
    let isFinished = false
    const release = () => {
      isFinished = true
      clearTimeout(timer)
      if (this.finish === done) this.finish = null
    }
    const done = () => {
      if (isFinished) return
      release()
      onEnd?.()
    }
    const timer = setTimeout(() => {
      halt()
      done()
    }, limitMs)
    this.finish = done
    return { done, release, isFinished: () => isFinished }
  }

  private play(blob: Blob, rate: number, onEnd: (() => void) | undefined, fallback: () => void, length: number): boolean {
    this.player ??= new Audio()
    const player = this.player
    const url = URL.createObjectURL(blob)
    const session = this.begin(() => {
      URL.revokeObjectURL(url)
      onEnd?.()
    }, START_TIMEOUT_MS + (length * MS_PER_CHAR) / rate, () => player.pause())
    const fail = () => {
      if (session.isFinished()) return
      session.release()
      URL.revokeObjectURL(url)
      fallback()
    }
    player.onended = session.done
    player.onerror = fail
    player.src = url
    player.playbackRate = rate
    player.play().catch(fail)
    return true
  }

  private synthesize(text: string, rate: number, onEnd?: () => void, speaker?: Speaker): boolean {
    const synth = this.synth
    if (!synth || text === '') {
      onEnd?.()
      return false
    }
    if (synth.paused) synth.resume()
    if (!this.voice) this.loadVoices()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = LANG
    utterance.rate = rate
    const styled = speaker ? chooseVoice(this.german, speaker) : null
    const voice = styled?.voice ?? this.voice
    if (voice) utterance.voice = voice
    if (styled) utterance.pitch = styled.pitch

    const { done } = this.begin(onEnd, START_TIMEOUT_MS + (text.length * MS_PER_CHAR) / rate, () => synth.cancel())
    const end = () => {
      if (this.active === utterance) this.active = null
      done()
    }
    utterance.onend = end
    utterance.onerror = end
    this.active = utterance
    synth.speak(utterance)
    return true
  }

  stop(): void {
    this.finish?.()
    this.player?.pause()
    const synth = this.synth
    if (synth?.speaking || synth?.pending) synth.cancel()
    this.active = null
  }
}
export const audio = new AudioService()
