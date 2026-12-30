import { Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Loading, Page, PageHeader } from '../../components/ui'
import { LESSONS } from '../../content'
import { useDone } from '../../data/hooks'

const GROUPS = [
  { level: 'A1', title: 'A1', note: '' },
  { level: 'A2', title: 'A2', note: '' },
  { level: 'A2+', title: 'A2+ tanıma', note: 'Metinlerde karşına çıkar. Hazır oluş yüzdesine sayılmaz.' },
] as const

export function GrammarPage() {
  const done = useDone()
  if (!done) return <Loading />
  return (
    <>
      <PageHeader title="Gramer dersleri" back="/mufredat" />
      <Page>
        {GROUPS.map((group) => (
          <section key={group.level}>
            <h2 className="text-3xl">{group.title}</h2>
            {group.note && <p className="text-muted">{group.note}</p>}
            <ul className="mt-2 grid wide:grid-cols-2 wide:gap-x-8">
              {LESSONS.filter((l) => l.level === group.level).map((lesson) => (
                <li key={lesson.id}>
                  <Link to={`/gramer/${lesson.id}`} className="flex min-h-16 items-center gap-3 border-b border-line py-2">
                    <span className="min-w-0 flex-1"><span className="block font-semibold">{lesson.title}</span><span lang="de" className="block text-sm text-muted">{lesson.titleDe}</span></span>
                    {done.has(lesson.id) ? <Check aria-label="Tamamlandı" className="text-accent-text" /> : <ChevronRight aria-hidden className="text-muted" />}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Page>
    </>
  )
}
