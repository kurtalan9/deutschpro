import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useTheme } from '../../app/theme'
import { AudioWarning, FocusLayout, Loading, NotFound, Speak, Word, wordFacts } from '../../components/ui'
import { answerFor } from '../../domain/vocab'
import { unitById } from '../../content'
import type { Unit, VocabItem } from '../../content/schema'
import { useProgress } from '../../data/hooks'
import { saveProgress } from '../../data/repo'
import { cardSeen, checkPassed, emptyProgress, nextStep, type UnitProgress } from '../../domain/progress'
import { blockCheck } from '../session/build'
import { NextBar } from '../session/parts'
import { SessionRunner } from '../session/SessionRunner'

function CardView({ item, isFirst, onNext }: { item: VocabItem; isFirst: boolean; onNext: () => void }) {
  return (
    <div className="flex flex-1 flex-col">
      <article className="grid gap-5 pb-4">
        {isFirst && <AudioWarning />}
        <div className="flex items-start justify-between gap-2">
          <h1 className="text-6xl break-words"><Word item={item} /></h1>
          <Speak text={answerFor(item)} />
        </div>
        <p className="text-2xl">{item.tr}</p>
        {wordFacts(item) && <p lang="de" className="text-muted">{wordFacts(item)}</p>}
        {item.example && (
          <div className="panel flex items-center gap-2">
            <p className="flex-1"><span lang="de" className="block text-xl font-semibold">{item.example.de}</span><span className="text-muted">{item.example.tr}</span></p>
            <Speak text={item.example.de} />
          </div>
        )}
        <p className="text-sm text-muted">Yüksek sesle bir kez söyle. Beş kartta bir kısa kontrol gelir.</p>
      </article>
      <NextBar label="Sıradaki" onNext={onNext} />
    </div>
  )
}

function BlockCheck({ unit, from, to, hasFailed, onPassed }: { unit: Unit; from: number; to: number; hasFailed: boolean; onPassed: () => void }) {
  const exercises = useMemo(() => blockCheck(unit, from, to), [unit, from, to])
  return (
    <SessionRunner
      exercises={exercises} exit={`/unite/${unit.id}`} onFinish={onPassed}
      done={hasFailed ? <button type="button" className="btn btn-main mt-4" onClick={onPassed}>Yeniden kaydet</button> : <Loading />}
    />
  )
}

export function LearnPage() {
  useTheme()
  const { id = '' } = useParams()
  const unit = unitById(id)
  const all = useProgress()
  const [hasFailed, setFailed] = useState(false)
  if (!unit) return <NotFound back="/mufredat" />
  if (!all) return <Loading />
  const total = unit.vocab.length
  const progress = all.get(id) ?? emptyProgress(id)
  const step = nextStep(progress, total)
  const exit = `/unite/${id}`

  const save = async (next: UnitProgress) => {
    try {
      await saveProgress(next, unit)
      setFailed(false)
    } catch (error) {
      console.error('İlerleme kaydedilemedi', error)
      setFailed(true)
    }
  }
  const alert = hasFailed && <p role="alert" className="fixed inset-x-4 top-20 z-20 rounded-lg bg-slip-bg p-3 text-slip">İlerleme kaydedilemedi. Yeniden dene; sürerse uygulamayı kapatıp aç.</p>
  if (step.type === 'check') {
    return <>{alert}<BlockCheck key={step.from} unit={unit} from={step.from} to={step.to} hasFailed={hasFailed} onPassed={() => void save(checkPassed(progress, total, new Date()))} /></>
  }
  const item = step.type === 'card' ? unit.vocab[step.index] : undefined
  if (item) {
    return (
      <FocusLayout exit={exit} value={progress.index / total} label={`${progress.index + 1}/${total}`}>
        {alert}
        <CardView key={item.id} item={item} isFirst={progress.index === 0} onNext={() => void save(cardSeen(progress, total))} />
      </FocusLayout>
    )
  }
  return (
    <FocusLayout exit={exit} value={1} label={`${total}/${total}`}>
      <div className="grid flex-1 content-center gap-4 pb-16">
        <h1 className="text-5xl">Tamamlandı</h1>
        <p className="text-xl">{unit.title} ünitesinin {total} kartını bitirdin. Hepsi tekrar havuzuna eklendi.</p>
        <p className="text-muted">Yeni kartlar günlük sınırına göre parça parça gelir. Şimdi dersi ve cümle kurmayı çalışabilirsin.</p>
        <Link className="btn btn-main justify-self-start" to={exit}>Üniteye dön</Link>
      </div>
    </FocusLayout>
  )
}
