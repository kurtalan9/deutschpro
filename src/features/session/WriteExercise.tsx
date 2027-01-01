import { type FormEvent, useRef, useState } from 'react'
import { Speak, Word, wordFacts } from '../../components/ui'
import { ITEMS } from '../../content'
import { recordAttempt } from '../../data/repo'
import { type Grade, gradeFromTyping } from '../../domain/srs'
import { analyzeTyping } from '../../domain/typing'
import { answerFor, articleOutcome, checkWord, hint, type WordResult } from '../../domain/vocab'
import { DiffView, Feedback, GradeBar, IssueList, NextBar, Prompt, SelfCheckBar, UmlautBar } from './parts'
import type { ExerciseProps } from './types'

const TITLES = { exact: 'Doğru', near: 'Çok yakın', wrong: 'Henüz değil' } as const

export function WriteExercise({ exercise, isRetry, onNext }: ExerciseProps<'write'>) {
  const { item, mode, cardRef } = exercise
  const [value, setValue] = useState('')
  const [result, setResult] = useState<WordResult | null>(null)
  const [isRevealed, setRevealed] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const example = mode === 'cloze' ? item.example : undefined

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (result || value.trim() === '') return
    const next = example ? analyzeTyping(value, example.gap) : checkWord(value, item, ITEMS)
    setResult(next)
    void recordAttempt('vocab', item.id, next.verdict === 'exact')
    const isArticleRight = item.kind === 'noun' && !example ? articleOutcome(value, next) : null
    if (isArticleRight !== null) void recordAttempt('article', item.id, isArticleRight)
  }
  const reveal = () => {
    setRevealed(true)
    void recordAttempt('vocab', item.id, false)
  }

  const isAnswered = result !== null || isRevealed
  const isExact = result?.verdict === 'exact'
  const suggested: Grade = result ? gradeFromTyping(result.verdict) : 'again'

  return (
    <div className="flex flex-1 flex-col">
      {example ? (
        <Prompt task={`Boşluğu doldur: ${example.tr}`}>
          <span lang="de">{example.de.replace(example.gap, '_____')}</span>
        </Prompt>
      ) : (
        <Prompt task={item.kind === 'noun' ? 'Almancasını artikeliyle yaz' : 'Almancasını yaz'}>{item.tr}</Prompt>
      )}
      {!isAnswered && (
        <form onSubmit={submit} className="grid gap-3">
          <UmlautBar input={input} onChange={setValue} />
          <input
            // biome-ignore lint/a11y/noAutofocus: her soruda tek yazı alanı var
            ref={input} autoFocus value={value} onChange={(e) => setValue(e.target.value)} aria-label="Yanıtın" lang="de"
            className="field" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} enterKeyHint="done"
          />
          <p className="text-sm text-muted">İpucu: {example ? `${example.gap.length} harf` : hint(item)}</p>
          <button type="submit" className="btn btn-main" disabled={value.trim() === ''}>Kontrol et</button>
          <button type="button" className="btn btn-line" onClick={reveal}>Hatırlamıyorum, göster</button>
        </form>
      )}
      {isAnswered && (
        <Feedback tone={isExact ? 'ok' : 'slip'} title={result ? TITLES[result.verdict] : 'Yeniden soracağım'}>
          {result && !isExact && !result.synonym && <DiffView diff={result.diff} />}
          {result && <IssueList issues={result.issues} />}
          <div className="flex items-center gap-2">
            <Word item={item} className="font-sign text-3xl font-semibold" />
            <Speak text={answerFor(item)} />
          </div>
          <p className="text-muted">{[item.tr, wordFacts(item)].filter(Boolean).join(' · ')}</p>
          {item.example && <p lang="de">{item.example.de} <span lang="tr" className="block text-muted">{item.example.tr}</span></p>}
        </Feedback>
      )}
      {isAnswered && (cardRef && !isRetry
        ? <GradeBar cardRef={cardRef} suggested={suggested} onGraded={(grade) => onNext(isExact && grade !== 'again')} />
        : <NextBar onNext={() => onNext(isExact)} />)}
    </div>
  )
}

export function SentenceExercise({ exercise, isRetry, onNext }: ExerciseProps<'sentence'>) {
  const [isShown, setShown] = useState(false)
  const { sentence, cardRef } = exercise
  const isExtraWord = exercise.id.startsWith('x-')
  return (
    <div className="flex flex-1 flex-col">
      <Prompt task={`${isExtraWord ? 'Bunu' : 'Bu cümleyi'} Almanca söyle, sonra karşılaştır`}>{sentence.tr}</Prompt>
      {isShown ? (
        <>
          <div className="panel flex items-center justify-between gap-2"><p lang="de" className="text-xl font-semibold">{sentence.de}</p><Speak text={sentence.de} /></div>
          {isRetry || !cardRef
            ? <SelfCheckBar onAnswer={onNext} />
            : <GradeBar cardRef={cardRef} suggested="good" onGraded={(grade) => onNext(grade !== 'again')} />}
        </>
      ) : <NextBar label="Söyledim, göster" onNext={() => setShown(true)} />}
    </div>
  )
}
