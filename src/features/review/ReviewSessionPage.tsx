import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Loading, NotFound } from '../../components/ui'
import { audio } from '../../services/audio'
import { cardExercises, mixedSession, practiceExercises, weakSession } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'
import type { Exercise } from '../session/types'
import { type Study, useStudy } from './useStudy'

const MAX_CARDS = 40

function plan(kind: string, minutes: number, study: Study): Exercise[] {
  switch (kind) {
    case 'kartlar': return cardExercises(study.due.slice(0, MAX_CARDS))
    // Dinleme sorusu tek kelime okur; bunu yalnız cihazın Almanca sesi yapar.
    case 'karma': return mixedSession(minutes, study.due, study.progress, study.done, audio.deviceStatus() === 'ready')
    case 'zayif': return weakSession(study.weak, study.progress)
    case 'leech': return practiceExercises(study.leeches.slice(0, MAX_CARDS))
    default: return []
  }
}

function Runner({ kind, minutes, study }: { kind: string; minutes: number; study: Study }) {
  // Veri seans sırasında değişir; soru listesi yalnızca başta kurulur.
  const [exercises] = useState(() => plan(kind, minutes, study))
  if (exercises.length === 0) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-md content-center gap-4 p-6">
        <h1 className="text-4xl">Şu an sorulacak bir şey yok</h1>
        <p className="text-muted">Bir ünitede yeni kartlar görünce burası dolacak.</p>
        <Link to="/tekrar" className="btn btn-main justify-self-start">Tekrara dön</Link>
      </main>
    )
  }
  return <SessionRunner exercises={exercises} exit="/tekrar" />
}

export function ReviewSessionPage() {
  const { kind = '' } = useParams()
  const [params] = useSearchParams()
  const study = useStudy()
  if (!['kartlar', 'karma', 'zayif', 'leech'].includes(kind)) return <NotFound back="/tekrar" />
  if (!study) return <Loading />
  const minutes = Math.min(20, Math.max(10, Number(params.get('dk')) || 10))
  return <Runner kind={kind} minutes={minutes} study={study} />
}
