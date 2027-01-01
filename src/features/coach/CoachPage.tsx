import { SendHorizontal } from 'lucide-react'
import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { originOf } from '../../app/origin'
import { useTheme } from '../../app/theme'
import { Loading, PageHeader } from '../../components/ui'
import { coachWords } from '../../content'
import { askCoach, type CoachReply } from '../../domain/coach'
import { WordCard } from '../dictionary/WordCard'
import { type Study, useStudy } from '../review/useStudy'
import { UmlautBar } from '../session/parts'
import { coachSnapshot } from './snapshot'

const SUGGESTIONS = ['Bugün ne çalışayım?', 'Eksiklerim neler?', 'Neler yaptım?', 'Nerede zorlanıyorum?', 'Neler yapabilirsin?'] as const
const FROM_COACH = { from: '/koc' }
const MAX_MESSAGES = 40
const MAX_LENGTH = 200

interface Message { id: number; question: string | null; reply: CoachReply }
/** Uygulama açık kaldıkça konuşma korunur: öneriye gidip dönünce silinmez. Cihaza kaydedilmez. */
let session: readonly Message[] = []

function Reply({ reply, deck }: { reply: CoachReply; deck: ReadonlySet<string> }) {
  return (
    <div className="grid gap-3 rounded-xl bg-surface p-4">
      {reply.text.map((line) => <p key={line}>{line}</p>)}
      {reply.words?.map((item) => <WordCard key={item.id} item={item} isInDeck={deck.has(item.id)} />)}
      {reply.sections.map((section) => (
        <section key={section.title}>
          <h3 className="text-xl">{section.title}</h3>
          <ul>
            {section.items.map(({ label, to }) => (
              <li key={label} className="border-b border-line last:border-0">
                {to ? <Link to={to} state={FROM_COACH} className="flex min-h-11 items-center py-1 underline decoration-line underline-offset-4">{label}</Link> : <span className="flex min-h-11 items-center py-1">{label}</span>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {reply.links.length > 0 && <div className="flex flex-wrap gap-2">{reply.links.map(({ label, to }, i) => <Link key={to} to={to} state={FROM_COACH} className={`btn min-h-11 px-4 ${i === 0 ? 'btn-main' : 'btn-soft'}`}>{label}</Link>)}</div>}
    </div>
  )
}

function Conversation({ study }: { study: Study }) {
  const snapshot = useMemo(() => coachSnapshot(study), [study])
  const deck = useMemo(() => new Set(study.cards.map((c) => c.itemId)), [study.cards])
  const [messages, setMessages] = useState<readonly Message[]>(() =>
    (session.length > 0 ? session : [{ id: 0, question: null, reply: askCoach('merhaba', snapshot, coachWords) }]))
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const last = useRef<HTMLLIElement>(null)
  const lastId = messages.at(-1)?.id ?? 0
  useEffect(() => { session = messages }, [messages])
  // Yeni yanıtın başı görünsün; uzun yanıtta sona atlanmaz.
  useEffect(() => { if (lastId > 0) last.current?.scrollIntoView({ block: 'start' }) }, [lastId])

  const ask = (question: string) => {
    const clean = question.trim()
    if (clean === '') return
    const reply = askCoach(clean, snapshot, coachWords)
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
          {SUGGESTIONS.map((s) => <button key={s} type="button" className="btn btn-line min-h-11 shrink-0 px-3 text-sm" onClick={() => ask(s)}>{s}</button>)}
        </div>
        <UmlautBar input={input} onChange={setText} />
        <form onSubmit={submit} className="flex gap-2">
          <input ref={input} className="field min-w-0 flex-1 text-lg" aria-label="Koç'a sor" placeholder="Ör. randevu almancası ne?" value={text} onChange={(e) => setText(e.target.value)} maxLength={MAX_LENGTH} autoComplete="off" enterKeyHint="send" />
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
