import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { extraSnapshot, loadExtra } from '../content/extra'
import type { ExtraData } from '../domain/extra-words'
import type { UnitProgress } from '../domain/progress'
import { dayKey } from '../domain/stats'
import { audio } from '../services/audio'
import type { Speaker } from '../services/voices'
import { type CardRow, db } from './db'
import { getSettings, type Settings } from './repo'

export const useSettings = (): Settings | undefined => useLiveQuery(() => getSettings())
export const useProgress = (): ReadonlyMap<string, UnitProgress> | undefined =>
  useLiveQuery(async () => new Map((await db.progress.toArray()).map((p) => [p.unitId, p])))
export const useCards = (): CardRow[] | undefined => useLiveQuery(() => db.cards.toArray())
export const useDays = () => useLiveQuery(() => db.days.toArray())
export const useDone = (): ReadonlySet<string> | undefined =>
  useLiveQuery(async () => new Set((await db.done.toArray()).map((d) => d.id)))
export const useAttempts = () => useLiveQuery(() => db.attempts.toArray())

/** Vadesi gelen kartlar ekrandayken de görünsün diye dakikada bir ilerleyen saat */
export function useNow(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(timer)
  }, [])
  return now
}
export function useToday() {
  const days = useDays()
  const now = useNow()
  const today = days?.find((d) => d.day === dayKey(now))
  return { days, now, today: today ?? { day: dayKey(now), answers: 0, correct: 0, newCards: 0 } }
}
export const useGermanVoices = () => useSyncExternalStore(audio.subscribe, audio.germanVoices)
/** Konuşmacıya Ayarlar'da seçilen sesi ekler. */
export const withChosenVoice = (speaker: Speaker | undefined, settings: Settings | undefined): Speaker | undefined =>
  speaker && { ...speaker, voiceURI: (speaker.gender === 'f' ? settings?.voiceFemale : settings?.voiceMale) ?? '' }
export const useDeviceAudioStatus = () => useSyncExternalStore(audio.subscribe, audio.deviceStatus)
export const useAudioStatus = () => useSyncExternalStore(audio.subscribe, audio.status)

/** Geniş sözlük; yüklenene kadar null. hasFailed: yüklenemedi, ders sözlüğü yine çalışır. */
export function useExtraWords(): { data: ExtraData | null; hasFailed: boolean } {
  const [state, setState] = useState(() => ({ data: extraSnapshot(), hasFailed: false }))
  useEffect(() => {
    let isActive = true
    loadExtra().then((data) => isActive && setState({ data, hasFailed: false }))
      .catch((error: unknown) => {
        console.error('Geniş sözlük yüklenemedi', error)
        if (isActive) setState({ data: null, hasFailed: true })
      })
    return () => { isActive = false }
  }, [])
  return state
}
