import { SendHorizontal } from 'lucide-react'
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { originOf } from '../../app/origin'
import { useTheme } from '../../app/theme'
import { Loading, PageHeader } from '../../components/ui'
import { ITEMS, UNITS } from '../../content'
import { useExtraWords } from '../../data/hooks'
import { recordAttempt } from '../../data/repo'
import { askCoach, type CoachReply } from '../../domain/coach'
import { answerQuiz, questionOf, type QuizState, type QuizStep, startQuiz } from '../../domain/coach-quiz'
import { reply as makeReply } from '../../domain/coach-reply'
import { type Study, useStudy } from '../review/useStudy'
import { UmlautBar } from '../session/parts'
import { Reply } from './Reply'
import { coachSnapshot } from './snapshot'
import { coachTools } from './tools'

const SUGGESTIONS = ['Bugün ne çalışayım?', 'Bana soru sor', 'Eksiklerim neler?', 'Hatalarımı açıkla', 'Haftalık raporum', 'Ne zaman biter?', 'Yeni kelime öğret', 'Artikel sor', 'Neler yaptım?', 'Neler yapabilirsin?'] as const
const QUIZ_ANSWERS = ['Bilmiyorum', 'Bitir'] as const
const ARTICLE_ANSWERS = ['der', 'die', 'das', ...QUIZ_ANSWERS] as const
const MAX_MESSAGES = 40
const MAX_LENGTH = 200

interface Message { id: number; question: string | null; reply: CoachReply }
/** Uygulama açık kaldıkça konuşma korunur: öneriye gidip dönünce silinmez. Cihaza kaydedilmez. */
let session: { messages: readonly Message[]; quiz: QuizState | null } = { messages: [], quiz: null }

async function saveAttempt({ attempt, articleOk }: QuizStep) {
  if (!attempt) return
  try {
    await recordAttempt(attempt.kind, attempt.key, attempt.ok)
    if (articleOk !== undefined) await recordAttempt('article', attempt.key, articleOk)
  } catch (error) {
    console.error('Yanıt kaydedilemedi', error)
  }
}
const seenItems = (study: Study) => UNITS.flatMap((u) => u.vocab.slice(0, study.progress.get(u.id)?.index ?? 0))

function Conversation({ study }: { study: Study }) {
  const snapshot = useMemo(() => coachSnapshot(study), [study])
  const deck = useMemo(() => new Set(study.cards.map((c) => c.itemId)), [study.cards])
  const { data } = useExtraWords()
  const tools = useMemo(() => coachTools(data, deck), [data, deck])
  const [messages, setMessages] = useState<readonly Message[]>(() =>
    (session.messages.length > 0 ? session.messages : [{ id: 0, question: null, reply: askCoach('merhaba', snapshot, tools) }]))
  const [quiz, setQuiz] = useState(session.quiz)
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const last = useRef<HTMLLIElement>(null)
  const lastId = messages.at(-1)?.id ?? 0
  useEffect(() => { session = { messages, quiz } }, [messages, quiz])
  // Yeni yanıtın başı görünsün; uzun yanıtta sona atlanmaz.
  useEffect(() => { if (lastId > 0) last.current?.scrollIntoView({ block: 'start' }) }, [lastId])

  const answerQuestion = (current: QuizState, text: string): CoachReply => {
    const step = answerQuiz(current, text, ITEMS)
    void saveAttempt(step)
    setQuiz(step.state)
    return makeReply('practice', step.state ? [...step.lines, questionOf(step.state)] : step.lines)
  }
  const openQuiz = (reply: CoachReply): CoachReply => {
    if (!reply.quiz) return reply
    const started = startQuiz(reply.quiz, seenItems(study))
    setQuiz(started)
    return started ? makeReply('practice', [...reply.text, questionOf(started)]) : makeReply('practice', ['Bu tür soru için henüz kelime görmedin. Önce sıradaki ünitenin kartlarına bak.'], reply.links)
  }
  const suggestions = !quiz ? SUGGESTIONS : quiz.kind === 'article' ? ARTICLE_ANSWERS : QUIZ_ANSWERS

  const ask = (question: string) => {
    const clean = question.trim()
    if (clean === '') return
    const reply = quiz ? answerQuestion(quiz, clean) : openQuiz(askCoach(clean, snapshot, tools))
    setMessages([...messages, { id: lastId + 1, question: clean, reply }].slice(-MAX_MESSAGES))
    setText('')
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    ask(text)
  }
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-4">
      <ol aria-live="polite" className="grid gap-4 pb-6">
        {messages.map((m) => (
          <li key={m.id} ref={m.id === lastId ? last : undefined} className="grid scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] gap-3">
            {m.question && <p className="max-w-[85%] justify-self-end rounded-xl bg-raised px-4 py-2 break-words">{m.question}</p>}
            <Reply reply={m.reply} deck={deck} />
          </li>
        ))}
      </ol>
      <div className="action-bar mt-auto grid gap-2">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4">
          {suggestions.map((s) => <button key={s} type="button" className="btn btn-line min-h-11 shrink-0 px-3 text-sm" onClick={() => ask(s)}>{s}</button>)}
        </div>
        <UmlautBar input={input} onChange={setText} />
        <form onSubmit={submit} className="flex gap-2">
          <input ref={input} className="field min-w-0 flex-1 text-lg" aria-label="Koç'a sor" placeholder={quiz ? 'Yanıtını yaz' : 'Ör. randevu almancası ne?'} value={text} onChange={(e) => setText(e.target.value)} maxLength={MAX_LENGTH} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="send" />
          <button type="submit" className="btn btn-main px-4" aria-label="Gönder" disabled={text.trim() === ''}><SendHorizontal aria-hidden /></button>
        </form>
      </div>
    </main>
  )
}

export function CoachPage() {
  useTheme()
  const { state } = useLocation()
  const study = useStudy()
  return (
    <div className="flex min-h-dvh flex-col">
      <PageHeader title="Koç" back={originOf(state)} />
      {study ? <Conversation study={study} /> : <Loading />}
    </div>
  )
}
