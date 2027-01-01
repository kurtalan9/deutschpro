import { useMemo } from 'react'
import { useAttempts, useCards, useDone, useProgress, useSettings, useToday } from '../../data/hooks'
import { isLeech, isNew, selectDue } from '../../domain/srs'
import { accuracyByKind, weakSpots } from '../../domain/stats'
import { compareNewCards } from '../session/build'

/** Tekrar ekranlarının ortak verisi */
export function useStudy() {
  const cards = useCards()
  const settings = useSettings()
  const progress = useProgress()
  const done = useDone()
  const attempts = useAttempts()
  const { days, now, today } = useToday()
  return useMemo(() => {
    if (!cards || !settings || !progress || !done || !attempts || !days) return null
    const due = selectDue(cards, now, settings.newPerDay - today.newCards, compareNewCards)
    return {
      cards, settings, progress, done, days, today, now, due,
      dueOld: due.filter((c) => !isNew(c.fsrs)).length, dueNew: due.filter((c) => isNew(c.fsrs)).length,
      leeches: cards.filter((c) => isLeech(c.fsrs)), weak: weakSpots(attempts, now), accuracy: accuracyByKind(attempts, now),
    }
  }, [cards, settings, progress, done, attempts, days, now, today])
}
export type Study = NonNullable<ReturnType<typeof useStudy>>
