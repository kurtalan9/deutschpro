import { Check, CircleAlert } from 'lucide-react'
import { type ReactNode, type RefObject, useEffect, useState } from 'react'
import type { CardRow } from '../../data/db'
import { db } from '../../data/db'
import { getSettings, gradeCard, srsFor } from '../../data/repo'
import { type Grade, GRADES } from '../../domain/srs'
import type { DiffPart, TypingIssue } from '../../domain/typing'

const SPECIAL = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'] as const

export function UmlautBar({ input, onChange }: { input: RefObject<HTMLInputElement | null>; onChange: (value: string) => void }) {
  const insert = (letter: string) => {
    const el = input.current
    if (!el) return
    const from = el.selectionStart ?? el.value.length
    const to = el.selectionEnd ?? from
    onChange(el.value.slice(0, from) + letter + el.value.slice(to))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(from + 1, from + 1)
    })
  }
  return (
    <fieldset className="grid grid-cols-7 gap-1.5">
      <legend className="sr-only">Almanca harfler</legend>
      {SPECIAL.map((letter) => (
        // Odak alanda kalsın ki iOS klavyeyi kapatmasın.
        <button key={letter} type="button" className="min-h-11 rounded-md bg-raised text-xl" onPointerDown={(e) => e.preventDefault()} onClick={() => insert(letter)}>{letter}</button>
      ))}
    </fieldset>
  )
}

export function Prompt({ task, children }: { task: string; children: ReactNode }) {
  return (
    <div className="mb-6 grid gap-2">
      <p className="text-muted">{task}</p>
      <div className="font-sign text-4xl leading-tight font-semibold text-balance">{children}</div>
    </div>
  )
}

export function Feedback({ tone, title, children }: { tone: 'ok' | 'slip'; title: string; children?: ReactNode }) {
  const isOk = tone === 'ok'
  return (
    <section id="feedback" className={`mt-5 grid gap-3 rounded-xl p-4 ${isOk ? 'bg-surface' : 'bg-slip-bg'}`}>
      <h2 className={`flex items-center gap-2 text-2xl ${isOk ? 'text-accent-text' : 'text-slip'}`}>
        {isOk ? <Check aria-hidden /> : <CircleAlert aria-hidden />}{title}
      </h2>
      {children}
    </section>
  )
}

export function DiffView({ diff }: { diff: readonly DiffPart[] }) {
  return (
    <p lang="de" className="text-2xl font-semibold break-words">
      {diff.map((part, i) => {
        // biome-ignore-start lint/suspicious/noArrayIndexKey: diff parçaları değişmeyen bir sonuçtan gelir
        if (part.type === 'ok') return <span key={i}>{part.text}</span>
        if (part.type === 'missing') return <span key={i} title="eksik" className="border-b-2 border-dashed border-slip text-slip">{part.text === ' ' ? '␣' : part.text}</span>
        if (part.type === 'extra') return <del key={i} title="fazla" className="text-slip">{part.text === ' ' ? '␣' : part.text}</del>
        return <span key={i} className="text-slip"><del className="opacity-70">{part.text}</del><ins className="font-bold no-underline">{part.expected}</ins></span>
        // biome-ignore-end lint/suspicious/noArrayIndexKey: diff parçaları değişmeyen bir sonuçtan gelir
      })}
    </p>
  )
}

export const IssueList = ({ issues }: { issues: readonly TypingIssue[] }) => (
  <ul className="grid gap-1">{issues.map((issue) => <li key={issue.message}>{issue.message}</li>)}</ul>
)

const DOUBLE_TAP_MS = 300
/** Çift dokunmanın ikinci vuruşu, aynı yere yeni gelen düğmeyi tetiklemesin. */
function useTapGuard() {
  const [shownAt] = useState(() => performance.now())
  return (action: () => void) => () => {
    if (performance.now() - shownAt >= DOUBLE_TAP_MS) action()
  }
}

/** aria-describedby: odak düğmeye geçince ekran okuyucu geri bildirimi de okur. */
export function NextBar({ label = 'Devam', onNext }: { label?: string; onNext: () => void }) {
  const guard = useTapGuard()
  // biome-ignore lint/a11y/noAutofocus: yanıttan sonra Enter ile devam edilebilsin
  return <div className="action-bar mt-auto"><button type="button" autoFocus aria-describedby="feedback" className="btn btn-main w-full" onClick={guard(onNext)}>{label}</button></div>
}

/** FSRS'e not vermeden kendini değerlendirme */
export function SelfCheckBar({ onAnswer }: { onAnswer: (correct: boolean) => void }) {
  const guard = useTapGuard()
  return (
    <div className="action-bar mt-auto grid grid-cols-2 gap-2">
      <button type="button" className="btn btn-soft" onClick={guard(() => onAnswer(false))}>Bilemedim</button>
      <button type="button" className="btn btn-main" onClick={guard(() => onAnswer(true))}>Bildim</button>
    </div>
  )
}

const GRADE_LABEL: Record<Grade, string> = { again: 'Tekrar', hard: 'Zor', good: 'İyi', easy: 'Kolay' }

export function GradeBar({ cardRef, suggested, onGraded }: { cardRef: string; suggested: Grade; onGraded: (grade: Grade) => void }) {
  const [intervals, setIntervals] = useState<Record<Grade, string> | null>(null)
  const [isSaving, setSaving] = useState(false)
  const [hasFailed, setFailed] = useState(false)
  const guard = useTapGuard()
  useEffect(() => {
    let isCurrent = true
    void (async () => {
      const [card, settings]: [CardRow | undefined, { retention: number }] = await Promise.all([db.cards.get(cardRef), getSettings()])
      const srs = await srsFor(settings.retention)
      if (isCurrent && card) setIntervals(srs.intervals(card.fsrs, new Date()))
    })()
    return () => { isCurrent = false }
  }, [cardRef])

  const choose = async (grade: Grade) => {
    if (isSaving) return
    setSaving(true)
    try {
      await gradeCard(cardRef, grade)
    } catch (error) {
      console.error('Not kaydedilemedi', error)
      setFailed(true)
      setSaving(false)
      return
    }
    onGraded(grade)
  }
  return (
    <fieldset className="action-bar mt-auto" disabled={isSaving}>
      <legend className="mb-2 text-sm text-muted">Ne kadar kolay hatırladın?</legend>
      {hasFailed && <p role="alert" className="mb-2 text-sm text-slip">Not kaydedilemedi. Yeniden dokun; sürerse uygulamayı kapatıp aç.</p>}
      <div className="grid grid-cols-4 gap-2">
        {GRADES.map((grade) => (
          // biome-ignore lint/a11y/noAutofocus: önerilen not Enter ile onaylanabilsin
          <button key={grade} type="button" autoFocus={grade === suggested} aria-describedby="feedback" onClick={guard(() => void choose(grade))} className={`btn flex-col gap-0 px-1 ${grade === suggested ? 'btn-main' : 'btn-soft'}`}>
            {GRADE_LABEL[grade]}
            <span className="text-xs font-normal tabular-nums">{intervals?.[grade] ?? '…'}</span>
          </button>
        ))}
      </div>
    </fieldset>
  )
}
