import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState, useSyncExternalStore } from 'react'
import type { UnitProgress } from '../domain/progress'
import { dayKey } from '../domain/stats'
import { audio } from '../services/audio'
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
export const useAudioStatus = () => useSyncExternalStore(audio.subscribe, audio.status)
