import { Link } from 'react-router'
import { RichText, Speak } from '../../components/ui'
import { lessonById } from '../../content'
import type { CoachReply } from '../../domain/coach'
import { ExtraCard } from '../dictionary/ExtraCard'
import { WordCard } from '../dictionary/WordCard'
import { DataTable, LessonSections } from '../grammar/LessonSections'

const FROM_COACH = { from: '/koc' }

function LessonInline({ id }: { id: string }) {
  const lesson = lessonById(id)
  if (!lesson) return null
  return (
    <details>
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">Konuyu burada oku</summary>
      <div className="grid gap-6 pt-2"><LessonSections lesson={lesson} /></div>
    </details>
  )
}

export function Reply({ reply, deck }: { reply: CoachReply; deck: ReadonlySet<string> }) {
  return (
    <div className="grid min-w-0 gap-3 rounded-xl bg-surface p-4">
      {reply.text.map((line) => <p key={line}><RichText text={line} /></p>)}
      {reply.words?.map((item) => <WordCard key={item.id} item={item} isInDeck={deck.has(item.id)} />)}
      {reply.extra?.map((word) => <ExtraCard key={word.id} word={word} isInDeck={deck.has(word.id)} />)}
      {reply.table && <DataTable table={reply.table} />}
      {reply.sentences && (
        <ul>
          {reply.sentences.map(({ de, tr }) => (
            <li key={de} className="flex items-center gap-1 border-b border-line py-2 last:border-0">
              <span className="min-w-0 flex-1"><span lang="de" className="block font-semibold">{de}</span><span className="text-sm text-muted">{tr}</span></span>
              <Speak text={de} />
            </li>
          ))}
        </ul>
      )}
      {reply.lessonId && <LessonInline id={reply.lessonId} />}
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
