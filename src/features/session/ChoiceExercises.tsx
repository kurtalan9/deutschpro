import { useEffect, useRef, useState } from 'react'
import { ARTICLE_TEXT, RichText, Speak, Word, wordFacts } from '../../components/ui'
import { answerFor } from '../../domain/vocab'
import { recordAttempt } from '../../data/repo'
import { type Article, hintFor } from '../../domain/articles'
import { Feedback, NextBar, Prompt } from './parts'
import type { ExerciseProps } from './types'

function Options({ options, picked, answer, onPick, lang }: { options: readonly string[]; picked: number | null; answer: number; onPick: (i: number) => void; lang: string }) {
  return (
    <div className="grid gap-2">
      {options.map((option, i) => {
        const isAnswer = picked !== null && i === answer
        const isSlip = picked === i && i !== answer
        return (
          <button
            key={option} type="button" lang={lang} disabled={picked !== null} onClick={() => onPick(i)}
            className={`min-h-14 rounded-lg border-2 px-4 py-2 text-left text-lg disabled:opacity-100 ${isAnswer ? 'border-accent-text bg-raised font-semibold' : isSlip ? 'border-slip bg-slip-bg text-slip' : 'border-line bg-surface'}`}
          >
            {option}{isAnswer && <span className="sr-only"> (doğru)</span>}{isSlip && <span className="sr-only"> (senin seçimin, yanlış)</span>}
          </button>
        )
      })}
    </div>
  )
}

export function MeaningExercise({ exercise, onNext }: ExerciseProps<'meaning' | 'listen'>) {
  const { item, options, type } = exercise
  const [picked, setPicked] = useState<number | null>(null)
  const answer = options.findIndex((o) => o.id === item.id)
  const isCorrect = picked === answer
  const pick = (i: number) => {
    setPicked(i)
    void recordAttempt('vocab', item.id, i === answer)
  }
  const wrongItem = picked !== null && !isCorrect ? options[picked] : undefined
  return (
    <div className="flex flex-1 flex-col">
      <Prompt task={type === 'listen' ? 'Dinle ve anlamını seç' : 'Ne demek?'}>
        <span className="flex items-center gap-2">
          {type === 'listen' && picked === null ? 'Hoparlöre dokun' : <Word item={item} />}
          <Speak text={answerFor(item)} isHidden={type === 'listen' && picked === null} />
        </span>
      </Prompt>
      <Options lang="tr" options={options.map((o) => o.tr)} picked={picked} answer={answer} onPick={pick} />
      {picked !== null && (
        <>
          <Feedback tone={isCorrect ? 'ok' : 'slip'} title={isCorrect ? 'Doğru' : 'Karıştırdın'}>
            <p>{answerLine(answerFor(item), item.tr)}</p>
            {wrongItem && <p>Seçtiğin anlamın Almancası: <span lang="de">{answerFor(wrongItem)}</span></p>}
          </Feedback>
          <NextBar onNext={() => onNext(isCorrect)} />
        </>
      )}
    </div>
  )
}
const answerLine = (de: string, tr: string) => `${de} = ${tr}`

export function QuestionExercise({ exercise, onNext }: ExerciseProps<'choice'>) {
  const { choice, attemptKey, context } = exercise
  const [picked, setPicked] = useState<number | null>(null)
  const isCorrect = picked === choice.answer
  const pick = (i: number) => {
    setPicked(i)
    void recordAttempt('grammar', attemptKey, i === choice.answer)
  }
  return (
    <div className="flex flex-1 flex-col">
      {context && <p lang="de" className="panel mb-5 max-h-56 overflow-y-auto">{context}</p>}
      <Prompt task="Doğru seçeneği bul"><span className="text-3xl">{choice.q}</span></Prompt>
      <Options lang="de" options={choice.options} picked={picked} answer={choice.answer} onPick={pick} />
      {picked !== null && (
        <>
          <Feedback tone={isCorrect ? 'ok' : 'slip'} title={isCorrect ? 'Doğru' : `Doğrusu: ${choice.options[choice.answer]}`}><p><RichText text={choice.why} /></p></Feedback>
          <NextBar onNext={() => onNext(isCorrect)} />
        </>
      )}
    </div>
  )
}

/** Düğme sırası kaydırma yönüyle aynı: sola der, aşağı das, sağa die */
const ARTICLES: readonly { article: Article; arrow: string }[] = [
  { article: 'der', arrow: '←' }, { article: 'das', arrow: '↓' }, { article: 'die', arrow: '→' },
]
const SWIPE_MIN = 60
const QUICK_NEXT_MS = 650

function swipeTarget(dx: number, dy: number): Article | null {
  if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) return dx < 0 ? 'der' : 'die'
  return dy >= SWIPE_MIN ? 'das' : null
}

export function ArticleExercise({ exercise, onNext }: ExerciseProps<'article'>) {
  const { item } = exercise
  const [picked, setPicked] = useState<Article | null>(null)
  const [drag, setDrag] = useState({ x: 0, y: 0 })
  const start = useRef<{ x: number; y: number } | null>(null)
  const next = useRef(onNext)
  next.current = onNext
  const isCorrect = picked === item.article

  useEffect(() => {
    if (!isCorrect) return
    const timer = setTimeout(() => next.current(true), QUICK_NEXT_MS)
    return () => clearTimeout(timer)
  }, [isCorrect])

  const pick = (article: Article) => {
    if (picked) return
    setPicked(article)
    void recordAttempt('article', item.id, article === item.article)
  }
  const release = () => {
    const target = start.current ? swipeTarget(drag.x, drag.y) : null
    start.current = null
    setDrag({ x: 0, y: 0 })
    if (target) pick(target)
  }
  const match = hintFor(item.de, item.article)
  const aiming = swipeTarget(drag.x, drag.y)
  const shown = picked ? item.article : aiming

  return (
    <div className="flex flex-1 flex-col">
      <p className="mb-4 text-muted">Artikeli seç: karta kaydır ya da düğmeye dokun</p>
      <div
        className="grid min-h-52 touch-none place-content-center justify-items-center gap-2 rounded-xl border-2 border-line bg-surface p-6 text-center select-none"
        style={{ transform: `translate(${drag.x}px, ${Math.max(0, drag.y)}px)` }}
        onPointerDown={(e) => {
          if (picked) return
          start.current = { x: e.clientX, y: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => { if (start.current) setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y }) }}
        onPointerUp={release} onPointerCancel={() => { start.current = null; setDrag({ x: 0, y: 0 }) }}
      >
        <p lang="de" className="font-sign text-5xl font-semibold break-words">
          <span className={shown ? ARTICLE_TEXT[shown] : 'text-muted'}>{shown ?? '___'}</span> {item.de}
        </p>
        <p className="text-muted">{item.tr}</p>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {ARTICLES.map(({ article, arrow }) => (
          <button key={article} type="button" disabled={picked !== null} onClick={() => pick(article)} className={`btn btn-soft min-h-16 flex-col gap-0 text-2xl ${ARTICLE_TEXT[article]}`}>
            {article}<span aria-hidden className="text-sm">{arrow}</span>
          </button>
        ))}
      </div>
      {picked && !isCorrect && (
        <>
          <Feedback tone="slip" title={`'${picked}' değil, '${item.article}'`}>
            <p>{wordFacts(item)}</p>
            <p>
              {match
                ? match.follows
                  ? `Son ek ipucu: -${match.hint.suffix} ${match.hint.strength === 'güçlü' ? 'hep' : 'genellikle'} ${match.hint.article} alır. Örnek: ${match.hint.example}.`
                  : `Dikkat, istisna: -${match.hint.suffix} genellikle ${match.hint.article} alır ama bu kelime ${item.article}.`
                : 'Bu kelimede güvenilir bir son ek yok; artikeliyle birlikte ezberle.'}
            </p>
            <div className="flex items-center gap-1"><span lang="de">{item.example.de}</span><Speak text={item.example.de} /></div>
          </Feedback>
          <NextBar onNext={() => onNext(false)} />
        </>
      )}
    </div>
  )
}
