import { AudioLines, BookOpenText, Check, ChevronRight, Layers, ListOrdered, type LucideIcon, NotebookPen, PencilLine } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Loading, NotFound, Page, PageHeader, Speak, Word, wordFacts } from '../../components/ui'
import { answerFor } from '../../domain/vocab'
import { lessonById, READINGS, unitById } from '../../content'
import { useDone, useProgress } from '../../data/hooks'

function Task({ to, icon: Icon, title, note, isDone = false, isDisabled = false }: { to: string; icon: LucideIcon; title: string; note: string; isDone?: boolean; isDisabled?: boolean }) {
  const body = (
    <>
      <Icon aria-hidden className="text-accent-text" />
      <span className="min-w-0 flex-1"><span className="block font-semibold">{title}</span><span className="block text-sm text-muted">{note}</span></span>
      {isDone ? <Check aria-label="Tamamlandı" className="text-accent-text" /> : <ChevronRight aria-hidden className="text-muted" />}
    </>
  )
  const style = 'flex min-h-16 items-center gap-4 border-b border-line py-2'
  return <li>{isDisabled ? <div className={`${style} opacity-50`}>{body}</div> : <Link to={to} className={style}>{body}</Link>}</li>
}

export function UnitPage() {
  const { id = '' } = useParams()
  const unit = unitById(id)
  const progress = useProgress()
  const done = useDone()
  if (!unit) return <NotFound back="/mufredat" />
  if (!progress || !done) return <Loading />
  const mine = progress.get(id)
  const index = mine?.index ?? 0
  const isDone = Boolean(mine?.completedAt)
  const reading = READINGS.find((r) => r.unit === id)
  const learned = unit.vocab.slice(0, isDone ? undefined : index)

  return (
    <>
      <PageHeader title={`${unit.level} · ${unit.no}`} back={`/mufredat?seviye=${unit.level}`} />
      <Page>
        <section className="grid gap-3">
          <h2 className="text-5xl">{unit.title}</h2>
          <p lang="de" className="font-sign text-2xl text-accent-text">{unit.subtitle}</p>
          <p className="max-w-prose text-muted">{unit.goal}</p>
          {isDone
            ? <p className="flex items-center gap-2 text-lg font-semibold text-accent-text"><Check aria-hidden /> Tamamlandı. Kartlar tekrar havuzunda.</p>
            : <Link to={`/unite/${id}/kartlar`} className="btn btn-main justify-self-start">{index === 0 ? 'Kartlara başla' : `Kaldığın yerden sürdür (${index}/${unit.vocab.length})`}</Link>}
        </section>
        <div className="grid gap-8 wide:grid-cols-2">
          <ul>
            {!isDone && <Task to={`/unite/${id}/kartlar`} icon={Layers} title="Kelime ve kalıp kartları" note={`${index}/${unit.vocab.length} kart görüldü`} />}
            {unit.grammar.map((g) => {
              const lesson = lessonById(g)
              return lesson && <Task key={g} to={`/gramer/${g}`} icon={NotebookPen} title={lesson.title} note="Gramer dersi" isDone={done.has(g)} />
            })}
            <Task to={`/unite/${id}/cumle`} icon={ListOrdered} title="Cümle kurma" note={`${unit.satz.length} cümle, kural açıklamalı`} isDone={done.has(`satz:${id}`)} />
            <Task to={`/unite/${id}/yazma`} icon={PencilLine} title="Yazma ve boşluk doldurma" note={learned.length < 3 ? 'Önce en az 3 kart gör' : 'Gördüğün kelimelerden 12 soru'} isDisabled={learned.length < 3} />
            {reading && <Task to={`/okuma/${reading.id}`} icon={BookOpenText} title={reading.title} note={reading.kind === 'dialog' ? 'Diyalog' : 'Okuma parçası'} isDone={done.has(reading.id)} />}
            <Task to={`/golgeleme/${id}`} icon={AudioLines} title="Gölgeleme" note="Dinle, birlikte söyle, tek başına söyle" />
          </ul>
          <section>
            <h3 className="mb-2 text-2xl">Gördüğün kelimeler</h3>
            {learned.length === 0 && <p className="text-muted">Kartları gördükçe burada listelenir.</p>}
            <ul>
              {learned.map((item) => (
                <li key={item.id} className="flex min-h-14 items-center gap-2 border-b border-line py-1.5">
                  <span className="min-w-0 flex-1"><Word item={item} className="font-semibold" /><span className="block text-sm text-muted">{[item.tr, wordFacts(item)].filter(Boolean).join(' · ')}</span></span>
                  <Speak text={answerFor(item)} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Page>
    </>
  )
}
