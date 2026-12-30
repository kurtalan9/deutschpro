import { Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { Loading, Page, PageHeader } from '../../components/ui'
import { READINGS, unitById } from '../../content'
import { useDone } from '../../data/hooks'

export function ReadingListPage() {
  const done = useDone()
  if (!done) return <Loading />
  return (
    <>
      <PageHeader title="Okuma" />
      <Page>
        <p className="max-w-prose text-muted">Metinler ünitelerin kelimeleriyle yazıldı. Bilmediğin kelimeye dokun, anlamını gör, istersen destene ekle.</p>
        <div className="grid gap-8 wide:grid-cols-2">
          {(['A1', 'A2'] as const).map((level) => (
            <section key={level}>
              <h2 className="mb-1 text-3xl">{level}</h2>
              <ul>
                {READINGS.filter((r) => r.level === level).map((r) => (
                  <li key={r.id}>
                    <Link to={`/okuma/${r.id}`} className="flex min-h-16 items-center gap-3 border-b border-line py-2">
                      <span className="min-w-0 flex-1"><span lang="de" className="block font-sign text-xl font-semibold">{r.title}</span><span className="block text-sm text-muted">{r.kind === 'dialog' ? 'Diyalog' : 'Metin'} · {unitById(r.unit)?.title}</span></span>
                      {done.has(r.id) ? <Check aria-label="Okundu" className="text-accent-text" /> : <ChevronRight aria-hidden className="text-muted" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Page>
    </>
  )
}
