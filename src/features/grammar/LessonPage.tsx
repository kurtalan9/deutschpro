import { ExternalLink } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { NotFound, Page, PageHeader, RichText } from '../../components/ui'
import { lessonById } from '../../content'
import type { Lesson } from '../../content/schema'
import { markDone } from '../../data/repo'
import { lessonQuiz } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'
import { LessonSections } from './LessonSections'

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
            <LessonSections lesson={lesson} />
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
