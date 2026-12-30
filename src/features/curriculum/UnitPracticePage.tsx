import { useMemo } from 'react'
import { useParams } from 'react-router'
import { Loading, NotFound } from '../../components/ui'
import { unitById } from '../../content'
import type { Unit } from '../../content/schema'
import { useProgress } from '../../data/hooks'
import { markDone } from '../../data/repo'
import { shuffle } from '../../domain/queue'
import { satz, write } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'

const WRITE_COUNT = 12

function Practice({ unit, practice, seen }: { unit: Unit; practice: 'cumle' | 'yazma'; seen: number }) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: soru listesi seans boyunca sabit kalmalı
  const exercises = useMemo(() => practice === 'cumle'
    ? unit.satz.map(satz)
    : shuffle(unit.vocab.slice(0, seen).filter((i) => i.kind !== 'phrase')).slice(0, WRITE_COUNT).map((item, i) => write(item, i % 2 === 0 ? 'cloze' : 'word')), [unit, practice])
  return <SessionRunner exercises={exercises} exit={`/unite/${unit.id}`} onFinish={() => { if (practice === 'cumle') void markDone(`satz:${unit.id}`) }} />
}

export function UnitPracticePage() {
  const { id = '', practice } = useParams()
  const unit = unitById(id)
  const progress = useProgress()
  if (!unit || (practice !== 'cumle' && practice !== 'yazma')) return <NotFound back="/mufredat" />
  if (!progress) return <Loading />
  const mine = progress.get(id)
  return <Practice unit={unit} practice={practice} seen={mine?.completedAt ? unit.vocab.length : (mine?.index ?? 0)} />
}
