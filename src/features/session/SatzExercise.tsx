import { useMemo, useState } from 'react'
import { Speak } from '../../components/ui'
import { neutralCase } from '../../content'
import { recordAttempt } from '../../data/repo'
import { shuffle } from '../../domain/queue'
import { checkSatz, type SatzResult, sentenceText } from '../../domain/satzbau'
import { Feedback, NextBar, Prompt } from './parts'
import type { ExerciseProps } from './types'

function shuffledBlocks(words: readonly string[]) {
  const blocks = words.map((text, id) => ({ id, text: id === 0 ? neutralCase(text) : text }))
  const mixed = shuffle(blocks)
  return mixed.every((b, i) => b.id === i) ? [...mixed.slice(1), ...mixed.slice(0, 1)] : mixed
}

function OrderColumn({ title, words, marks, tone }: { title: string; words: readonly string[]; marks: readonly boolean[]; tone: 'slip' | 'ok' }) {
  return (
    <div>
      <h3 className="mb-1 text-lg text-muted">{title}</h3>
      <ol className="grid gap-1" lang="de">
        {words.map((word, i) => (
          <li key={word} className={`flex min-h-9 items-center gap-2 rounded-md px-2 py-1 ${marks[i] ? 'bg-raised' : tone === 'ok' ? 'bg-accent font-semibold text-on-accent' : 'border border-slip text-slip'}`}>
            <span className="text-sm tabular-nums opacity-80">{i + 1}</span>{word}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function SatzExerciseView({ exercise, onNext }: ExerciseProps<'satz'>) {
  const { satz } = exercise
  const blocks = useMemo(() => shuffledBlocks(satz.words), [satz])
  const [order, setOrder] = useState<number[]>([])
  const [result, setResult] = useState<SatzResult | null>(null)
  const textOf = (id: number) => blocks.find((b) => b.id === id)?.text ?? ''

  const check = () => {
    const next = checkSatz(order.map(textOf), satz)
    setResult(next)
    void recordAttempt('grammar', `rule:${next.ruleId}`, next.correct)
  }
  const sentence = sentenceText(result?.target ?? satz.words, satz.end)

  return (
    <div className="flex flex-1 flex-col">
      <Prompt task="Blokları sıraya diz"><span className="text-3xl">{satz.tr}</span></Prompt>
      {!result && (
        <>
          <ol aria-label="Kurduğun cümle" className="flex min-h-28 flex-wrap content-start gap-2 rounded-xl border-2 border-dashed border-line p-3">
            {order.map((id) => (
              <li key={id}><button type="button" lang="de" className="btn btn-main min-h-11 px-3" onClick={() => setOrder(order.filter((x) => x !== id))}>{textOf(id)}</button></li>
            ))}
            <li aria-hidden className="self-center text-2xl text-muted">{satz.end}</li>
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            {blocks.map((block) => (
              <button key={block.id} type="button" lang="de" disabled={order.includes(block.id)} className="btn btn-soft min-h-11 px-3 disabled:opacity-20" onClick={() => setOrder([...order, block.id])}>{block.text}</button>
            ))}
          </div>
          <div className="action-bar mt-auto"><button type="button" className="btn btn-main w-full" disabled={order.length !== blocks.length} onClick={check}>Kontrol et</button></div>
        </>
      )}
      {result && (
        <>
          {!result.correct && (
            <div className="grid grid-cols-2 gap-3">
              <OrderColumn title="Senin sıran" words={order.map(textOf)} marks={result.marks} tone="slip" />
              <OrderColumn title="Doğru sıra" words={result.target} marks={result.marks} tone="ok" />
            </div>
          )}
          <Feedback tone={result.correct ? 'ok' : 'slip'} title={result.correct ? 'Doğru' : result.title}>
            <div className="flex items-center gap-1"><p lang="de" className="text-xl font-semibold">{sentence}</p><Speak text={sentence} /></div>
            <p>{result.correct ? `${result.title}: ` : ''}{result.explanation}</p>
          </Feedback>
          <NextBar onNext={() => onNext(result.correct)} />
        </>
      )}
    </div>
  )
}
