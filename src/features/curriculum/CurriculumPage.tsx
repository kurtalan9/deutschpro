import { Check } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import { Loading, Page, PageHeader } from '../../components/ui'
import { unitsOf } from '../../content'
import type { Level, Unit } from '../../content/schema'
import { useProgress } from '../../data/hooks'
import { progressPercent, type UnitProgress } from '../../domain/progress'

function Station({ unit, progress, isNext, isLast }: { unit: Unit; progress: UnitProgress | undefined; isNext: boolean; isLast: boolean }) {
  const percent = progressPercent(progress, unit.vocab.length)
  const isDone = Boolean(progress?.completedAt)
  return (
    <li className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3">
      {!isLast && <span aria-hidden className={`absolute top-6 bottom-[-1.5rem] left-[1.1875rem] w-1.5 ${isDone ? 'bg-accent' : 'bg-line'}`} />}
      <span aria-hidden className={`relative z-1 mt-3 grid size-11 place-items-center rounded-full border-4 font-sign text-lg font-semibold ${isDone ? 'border-accent bg-accent text-on-accent' : isNext ? 'border-accent bg-bg' : 'border-line bg-bg text-muted'}`}>
        {isDone ? <Check size={22} strokeWidth={3} /> : unit.no}
      </span>
      <Link to={`/unite/${unit.id}`} className={`grid gap-0.5 rounded-xl px-3 py-3 ${isNext ? 'bg-surface' : ''}`}>
        <h3 className="text-2xl">{unit.title}</h3>
        <span lang="de" className="text-muted">{unit.subtitle}</span>
        <span className="text-sm text-muted">
          {isDone ? <strong className="text-accent-text">Tamamlandı</strong> : percent > 0 ? `%${percent} · ${progress?.index ?? 0}/${unit.vocab.length} kart` : `${unit.vocab.length} kart`}
        </span>
      </Link>
    </li>
  )
}

export function CurriculumPage() {
  const progress = useProgress()
  const [params, setParams] = useSearchParams()
  const level: Level = params.get('seviye') === 'A2' ? 'A2' : 'A1'
  const units = unitsOf(level)
  if (!progress) return <Loading />
  const next = units.find((u) => !progress.get(u.id)?.completedAt)
  return (
    <>
      <PageHeader title="Müfredat" aside={<Link to="/gramer" className="btn btn-soft min-h-11">Gramer dersleri</Link>} />
      <Page>
        <fieldset className="grid max-w-xs grid-cols-2 gap-2">
          <legend className="sr-only">Seviye</legend>
          {(['A1', 'A2'] as const).map((l) => (
            <button key={l} type="button" aria-pressed={l === level} onClick={() => setParams({ seviye: l }, { replace: true })} className={`btn font-sign text-2xl ${l === level ? 'btn-main' : 'btn-soft'}`}>{l}</button>
          ))}
        </fieldset>
        <ol className="grid gap-3 wide:max-w-2xl">
          {units.map((unit, i) => <Station key={unit.id} unit={unit} progress={progress.get(unit.id)} isNext={unit === next} isLast={i === units.length - 1} />)}
        </ol>
      </Page>
    </>
  )
}
