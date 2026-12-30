import { ExternalLink } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { NotFound, Page, PageHeader, RichText, Speak } from '../../components/ui'
import { lessonById } from '../../content'
import type { Lesson } from '../../content/schema'
import { markDone } from '../../data/repo'
import { lessonQuiz } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'

function Table({ table }: { table: NonNullable<Lesson['sections'][number]['table']> }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-surface">
      <table className="w-full border-collapse text-left">
        <thead><tr>{table.head.map((h, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: başlıklar boş veya eş olabilir, sıra sabit
          <th key={i} scope="col" className="border-b-2 border-line px-3 py-2 text-sm text-muted"><RichText text={h} /></th>))}</tr></thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')} className="border-b border-line last:border-0">
              {/* biome-ignore lint/suspicious/noArrayIndexKey: hücreler eş olabilir, sıra sabit */}
              {row.map((cell, i) => <td key={i} className="px-3 py-2.5"><RichText text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Video({ video }: { video: Lesson['video'] }) {
  const isVideo = video.type === 'video'
  const href = isVideo ? video.url : `https://www.youtube.com/results?search_query=${encodeURIComponent(video.query)}`
  return (
    <section className="panel grid gap-2">
      <h2 className="text-2xl">Videoyla pekiştir</h2>
      <p className="text-muted">{isVideo ? `${video.title} (${video.channel})` : 'Bu konu için YouTube araması açılır; uygun gördüğün anlatımı seç.'}</p>
      <a className="btn btn-line justify-self-start" href={href} target="_blank" rel="noreferrer"><ExternalLink aria-hidden size={18} />{isVideo ? "YouTube'da aç" : "YouTube'da ara"}</a>
      <p className="text-sm text-muted">İnternet bağlantısı gerekir.</p>
    </section>
  )
}

export function LessonQuizPage() {
  const { id = '' } = useParams()
  const exercises = useMemo(() => lessonQuiz(id), [id])
  if (exercises.length === 0) return <NotFound back="/gramer" />
  return <SessionRunner exercises={exercises} exit={`/gramer/${id}`} onFinish={() => void markDone(id)} />
}

export function LessonPage() {
  const { id = '' } = useParams()
  const lesson = lessonById(id)
  if (!lesson) return <NotFound back="/gramer" />
  return (
    <>
      <PageHeader title={lesson.title} back="/gramer" />
      <Page>
        <div className="grid gap-8 wide:grid-cols-[minmax(0,1fr)_18rem]">
          <article className="grid content-start gap-8">
            <p className="max-w-prose text-xl"><RichText text={lesson.summary} /></p>
            {lesson.sections.map((section) => (
              <section key={section.heading} className="grid gap-3">
                <h2 className="text-3xl"><RichText text={section.heading} /></h2>
                {section.body.map((p) => <p key={p} className="max-w-prose"><RichText text={p} /></p>)}
                {section.table && <Table table={section.table} />}
                {section.examples && (
                  <ul className="grid gap-1">
                    {section.examples.map((ex) => (
                      <li key={ex.de} className="flex items-center gap-1 border-l-4 border-accent pl-3">
                        <span className="flex-1"><span lang="de" className="block font-semibold"><RichText text={ex.de} /></span><span className="text-muted">{ex.tr}</span></span>
                        <Speak text={ex.de.replace(/\{[mfn]:([^}]+)\}/g, '$1').replace(/\*\*/g, '')} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
          <aside className="grid content-start gap-4 wide:sticky wide:top-20">
            <Link to={`/gramer/${id}/sinav`} className="btn btn-main">Mini sınav ({lesson.quiz.length} soru)</Link>
            <Video video={lesson.video} />
          </aside>
        </div>
      </Page>
    </>
  )
}
