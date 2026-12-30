import { type ReactNode, useState } from 'react'
import { Link } from 'react-router'
import { useTheme } from '../../app/theme'
import { FocusLayout } from '../../components/ui'
import { answerCurrent, createQueue, isFinished } from '../../domain/queue'
import { ArticleExercise, MeaningExercise, QuestionExercise } from './ChoiceExercises'
import { SatzExerciseView } from './SatzExercise'
import type { Exercise } from './types'
import { SentenceExercise, WriteExercise } from './WriteExercise'

interface Props {
  exercises: readonly Exercise[]
  exit: string
  /** Son soru doğru yanıtlanınca çağrılır. done verilmezse özet ekranı gösterilir. */
  onFinish?: () => void
  done?: ReactNode
}

function View(props: { exercise: Exercise; isRetry: boolean; onNext: (correct: boolean) => void }) {
  const { exercise, ...rest } = props
  switch (exercise.type) {
    case 'write': return <WriteExercise exercise={exercise} {...rest} />
    case 'sentence': return <SentenceExercise exercise={exercise} {...rest} />
    case 'meaning':
    case 'listen': return <MeaningExercise exercise={exercise} {...rest} />
    case 'article': return <ArticleExercise exercise={exercise} {...rest} />
    case 'satz': return <SatzExerciseView exercise={exercise} {...rest} />
    case 'choice': return <QuestionExercise exercise={exercise} {...rest} />
  }
}

export function SessionRunner({ exercises, exit, onFinish, done }: Props) {
  useTheme()
  const [queue, setQueue] = useState(() => createQueue(exercises))
  const [turn, setTurn] = useState(0)
  const current = queue.pending[0]

  const next = (correct: boolean) => {
    const state = answerCurrent(queue, correct)
    setQueue(state)
    setTurn(turn + 1)
    window.scrollTo(0, 0)
    if (isFinished(state)) onFinish?.()
  }
  return (
    <FocusLayout exit={exit} value={queue.total === 0 ? 1 : queue.answered / queue.total} label={`${queue.answered}/${queue.total}`}>
      {current
        ? <View key={turn} exercise={current} isRetry={queue.missed.includes(current)} onNext={next} />
        : (done ?? <Summary total={queue.total} missed={queue.missed.length} exit={exit} />)}
    </FocusLayout>
  )
}

function Summary({ total, missed, exit }: { total: number; missed: number; exit: string }) {
  return (
    <div className="grid flex-1 content-center gap-4 pb-16">
      <h1 className="text-5xl">Seans bitti</h1>
      <p className="text-xl">{total} sorunun {total - missed} tanesini ilk denemede bildin.</p>
      {missed > 0 && <p className="text-muted">Kaçırdığın {missed} soruyu seans içinde yeniden doğru yanıtladın. Zayıf Nokta Radarı bunları izliyor.</p>}
      <Link className="btn btn-main justify-self-start" to={exit}>Bitir</Link>
    </div>
  )
}
