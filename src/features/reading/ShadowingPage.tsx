import { Volume2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { useTheme } from '../../app/theme'
import { AudioWarning, FocusLayout, NotFound } from '../../components/ui'
import { readingById, unitById } from '../../content'
import { satzText } from '../../content/clips'
import { speakersOf } from '../../content/speakers'
import { useAudioStatus, useSettings, withChosenVoice } from '../../data/hooks'
import { audio } from '../../services/audio'

const STEPS = [
  { title: 'Dinle', text: 'Metne bakarak dinle. Vurguyu ve ritmi yakala.' },
  { title: 'Birlikte söyle', text: 'Yeniden çal ve sesin hemen arkasından, onunla birlikte söyle.' },
  { title: 'Tek başına söyle', text: 'Türkçesine bakarak Almancasını söyle, sonra çalıp karşılaştır.' },
] as const
const RATES = [0.75, 1] as const

export function ShadowingPage() {
  useTheme()
  const { id = '' } = useParams()
  const unit = unitById(id)
  const reading = readingById(id)
  const status = useAudioStatus()
  const settings = useSettings()
  const [index, setIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [rate, setRate] = useState<number>(0.75)
  const [isPlaying, setPlaying] = useState(false)
  const isMissing = !unit && !reading
  const first = reading?.lines[0]?.de ?? (unit?.satz[0] ? satzText(unit.satz[0]) : '')
  useEffect(() => audio.prepare(first), [first])
  if (isMissing) return <NotFound back="/okuma" />

  const sentences: readonly { who?: string | undefined; de: string; tr: string }[] = reading?.lines ?? unit?.satz.map((s) => ({ de: satzText(s), tr: s.tr })) ?? []
  const current = sentences[index]
  const speaker = reading && current?.who ? speakersOf(reading).get(current.who) : undefined
  const exit = reading ? `/okuma/${id}` : `/unite/${id}`
  const info = STEPS[step] ?? STEPS[0]
  const play = () => {
    if (!current) return
    // speak() önceki sesin bitişini bildirir; durum ondan sonra kurulmalı.
    setPlaying(audio.speak(current.de, rate, () => setPlaying(false), withChosenVoice(speaker, settings)))
  }
  const next = () => {
    audio.stop()
    const isLastStep = step === STEPS.length - 1
    setStep(isLastStep ? 0 : step + 1)
    if (isLastStep) setIndex(index + 1)
  }
  return (
    <FocusLayout exit={exit} value={(index + step / STEPS.length) / sentences.length} label={`${Math.min(index + 1, sentences.length)}/${sentences.length}`}>
      {current ? (
        <div className="flex flex-1 flex-col gap-5">
          <AudioWarning />
          <ol className="grid grid-cols-3 gap-2">
            {STEPS.map((s, i) => <li key={s.title} aria-current={i === step ? 'step' : undefined} className={`border-t-4 pt-2 text-sm ${i <= step ? 'border-accent font-semibold' : 'border-line text-muted'}`}>{s.title}</li>)}
          </ol>
          <p className="text-muted">{info.text}</p>
          {current.who && <p className="-mb-4 text-sm font-semibold text-accent-text">{current.who}</p>}
          <p lang="de" className={`font-sign text-4xl leading-tight font-semibold text-balance ${step === 2 && !isPlaying ? 'invisible' : ''}`}>{current.de}</p>
          <p className="text-xl">{current.tr}</p>
          <fieldset className="flex gap-2">
            <legend className="sr-only">Hız</legend>
            {RATES.map((r) => <button key={r} type="button" aria-pressed={rate === r} onClick={() => setRate(r)} className={`btn min-h-11 ${rate === r ? 'btn-main' : 'btn-soft'}`}>{r === 1 ? 'Normal 1x' : 'Yavaş 0,75x'}</button>)}
          </fieldset>
          <div className="action-bar mt-auto grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-soft" onClick={play} disabled={status === 'unsupported'}><Volume2 aria-hidden />{isPlaying ? 'Çalıyor' : 'Çal'}</button>
            <button type="button" className="btn btn-main" onClick={next}>{step === 2 ? 'Sonraki cümle' : 'Sonraki adım'}</button>
          </div>
        </div>
      ) : (
        <div className="grid flex-1 content-center gap-4 pb-16">
          <h1 className="text-5xl">Gölgeleme bitti</h1>
          <p className="text-xl">{sentences.length} cümleyi üç adımda çalıştın.</p>
          <a href={`#${exit}`} className="btn btn-main justify-self-start">Bitir</a>
        </div>
      )}
    </FocusLayout>
  )
}
