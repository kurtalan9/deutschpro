import { Languages, Plus, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { AudioWarning, NotFound, Page, PageHeader, Speak, Word, wordFacts } from '../../components/ui'
import { answerFor } from '../../domain/vocab'
import { lookupWord, readingById } from '../../content'
import type { LexEntry } from '../../content/lexicon'
import type { Reading } from '../../content/schema'
import { speakersOf } from '../../content/speakers'
import { addItemToDeck, addSentenceToDeck, markDone } from '../../data/repo'
import { readingQuiz } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'

interface Selection { entry: LexEntry | null; word: string; line: number }

/** Kelime ve ona bitişik noktalama birlikte kalır; nokta tek başına alt satıra düşmez. */
function Line({ text, onPick, active }: { text: string; onPick: (word: string) => void; active: string | null }) {
  return text.split(/(\s+)/).map((chunk, i) => {
    const [, before = '', word, after = ''] = /^([^\p{L}\d]*)([\p{L}\d]+(?:[-'][\p{L}\d]+)*)(.*)$/u.exec(chunk) ?? []
    if (!word) return chunk
    return (
      // biome-ignore lint/suspicious/noArrayIndexKey: metin sabit, aynı kelime birden çok geçebilir
      <span key={i} className="whitespace-nowrap">
        {before}
        <button type="button" onClick={() => onPick(word)} className={`rounded px-0.5 py-0.5 select-text ${active === word ? 'bg-accent text-on-accent' : 'underline decoration-line decoration-dotted underline-offset-4'}`}>{word}</button>
        {after}
      </span>
    )
  })
}

function WordPanel({ selection, reading, onClose }: { selection: Selection; reading: Reading; onClose: () => void }) {
  const [message, setMessage] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  const { entry, word, line } = selection
  const item = entry?.item ?? null
  const sentence = reading.lines[line]
  const add = async (action: () => Promise<boolean>, name: string) => {
    try {
      setMessage((await action()) ? `${name} desteye eklendi.` : `${name} zaten destende.`)
    } catch (error) {
      console.error('Kart eklenemedi', error)
      setMessage(`${name} eklenemedi. Yeniden dene.`)
    }
  }
  return (
    <aside aria-label="Kelime bilgisi" className="fixed inset-x-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-10 grid max-h-[55dvh] gap-3 overflow-y-auto rounded-t-2xl border-t border-line bg-raised p-4 wide:sticky wide:self-start wide:inset-auto wide:top-20 wide:max-h-none wide:rounded-xl wide:border-0">
      <div className="flex items-start gap-1">
        <h2 ref={heading} tabIndex={-1} className="flex-1 pt-1 text-3xl break-words outline-none">{item ? <Word item={item} /> : <span lang="de">{word}</span>}</h2>
        <Speak text={item ? answerFor(item) : word} />
        <button type="button" className="icon-btn" aria-label="Kapat" onClick={onClose}><X aria-hidden /></button>
      </div>
      <p className="text-lg">{entry?.tr ?? 'Özel ad veya sayı; sözlükte karşılığı yok.'}</p>
      {item && wordFacts(item) && <p lang="de" className="text-muted">{wordFacts(item)}</p>}
      {item?.example && <p lang="de">{item.example.de}<span lang="tr" className="block text-muted">{item.example.tr}</span></p>}
      <div className="flex flex-wrap gap-2">
        {item && <button type="button" className="btn btn-main min-h-11 px-4" onClick={() => void add(() => addItemToDeck(item, reading.id), 'Kelime')}><Plus aria-hidden size={18} />Kelimeyi ekle</button>}
        {sentence && <button type="button" className="btn btn-line min-h-11 px-4" onClick={() => void add(() => addSentenceToDeck({ de: sentence.de, tr: sentence.tr }, `${reading.id}-l${line + 1}`, reading.id), 'Cümle')}><Plus aria-hidden size={18} />Cümleyi ekle</button>}
      </div>
      <p role="status" className="text-sm text-accent-text empty:hidden">{message}</p>
    </aside>
  )
}

export function ReadingQuizPage() {
  const { id = '' } = useParams()
  const exercises = useMemo(() => readingQuiz(id), [id])
  if (exercises.length === 0) return <NotFound back="/okuma" />
  return <SessionRunner exercises={exercises} exit={`/okuma/${id}`} onFinish={() => void markDone(id)} />
}

export function ReadingPage() {
  const { id = '' } = useParams()
  const reading = readingById(id)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set())
  if (!reading) return <NotFound back="/okuma" />
  const speakers = speakersOf(reading)
  const toggle = (i: number) => setOpen(new Set(open.has(i) ? [...open].filter((x) => x !== i) : [...open, i]))
  return (
    <>
      <PageHeader title={reading.titleTr} back="/okuma" />
      <Page>
        <div className="grid gap-8 wide:grid-cols-[minmax(0,1fr)_20rem]">
          <article className={selection ? 'pb-72 wide:pb-0' : ''}>
            <h2 lang="de" className="mb-4 text-4xl">{reading.title}</h2>
            <AudioWarning />
            <ol className="grid gap-1">
              {reading.lines.map((line, i) => (
                <li key={line.de} className="border-b border-line py-2">
                  {line.who && <p className="text-sm font-semibold text-accent-text">{line.who}</p>}
                  <div className="flex items-start gap-1">
                    <p lang="de" className="flex-1 text-xl leading-loose">
                      <Line text={line.de} active={selection?.line === i ? selection.word : null} onPick={(word) => setSelection({ word, line: i, entry: lookupWord(word, reading.gloss, line.de) })} />
                    </p>
                    <Speak text={line.de} speaker={line.who ? speakers.get(line.who) : undefined} />
                    <button type="button" className="icon-btn text-muted" aria-label="Türkçesini göster" aria-expanded={open.has(i)} onClick={() => toggle(i)}><Languages aria-hidden /></button>
                  </div>
                  {open.has(i) && <p className="text-muted">{line.tr}</p>}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link to={`/okuma/${id}/sorular`} className="btn btn-main">Soruları yanıtla ({reading.questions.length})</Link>
              <Link to={`/golgeleme/${reading.id}`} className="btn btn-soft">Gölgeleme yap</Link>
            </div>
          </article>
          {selection
            ? <WordPanel key={`${selection.line}:${selection.word}`} selection={selection} reading={reading} onClose={() => setSelection(null)} />
            : <aside className="panel hidden content-start gap-2 self-start text-muted wide:grid"><h2 className="text-2xl text-text">Kelimeye dokun</h2><p>Anlamı, artikeli, çoğulu ve örneği burada açılır.</p></aside>}
        </div>
      </Page>
    </>
  )
}
