import { BookA, Flame, MessageCircleQuestion } from 'lucide-react'
import { Link } from 'react-router'
import { Loading, Page, PageHeader, ProgressBar } from '../../components/ui'
import { UNITS } from '../../content'
import type { Unit } from '../../content/schema'
import { needsBackupReminder } from '../../domain/backup'
import { streak } from '../../domain/stats'
import { isIos, isStandalone } from '../../services/device'
import { type Study, useStudy } from '../review/useStudy'
import { seenItems } from '../session/build'
import { InstallGuide } from '../settings/InstallGuide'
import { levelSummary } from '../settings/useReadiness'

const REVIEW_FIRST_AT = 10

function NextUp({ study, unit }: { study: Study; unit: Unit | undefined }) {
  const progress = unit ? study.progress.get(unit.id) : undefined
  const isReviewFirst = study.due.length >= REVIEW_FIRST_AT || !unit
  const reviewLink = <Link to="/seans/kartlar" className={`btn ${isReviewFirst ? 'btn-main' : 'btn-soft'}`}>{study.due.length} kartı tekrar et</Link>
  return (
    <section className="grid gap-4 border-l-8 border-accent pl-5">
      <p className="text-muted">{unit ? `${unit.level}, ünite ${unit.no}` : 'Bütün üniteler tamamlandı'}</p>
      <h2 className="text-6xl">{unit?.title ?? 'Tekrar zamanı'}</h2>
      {unit && <p lang="de" className="font-sign text-2xl text-accent-text">{unit.subtitle}</p>}
      <div className="flex flex-wrap gap-2">
        {unit && <Link to={`/unite/${unit.id}/kartlar`} className={`btn ${isReviewFirst ? 'btn-soft order-2' : 'btn-main'}`}>{progress?.index ? `Sürdür (${progress.index}/${unit.vocab.length})` : 'Üniteye başla'}</Link>}
        {study.due.length > 0 && reviewLink}
      </div>
    </section>
  )
}

export function HomePage() {
  const study = useStudy()
  if (!study) return <Loading />
  const { settings, days, today, now, progress, weak } = study
  const days_ = new Set(days.filter((d) => d.answers > 0).map((d) => d.day))
  const count = streak(days_, now)
  const unit = UNITS.find((u) => !progress.get(u.id)?.completedAt)
  const hasSeen = seenItems(progress).length > 0
  const showInstall = isIos() && !isStandalone() && !settings.installGuideSeen
  const showBackup = hasSeen && needsBackupReminder(settings.lastBackupAt || null, settings.firstUseAt || null, now)
  return (
    <>
      <PageHeader title="DeutschPro" aside={<span className="flex items-center gap-1 font-semibold tabular-nums"><Flame aria-hidden size={20} className="text-accent-text" />{count} gün</span>} />
      <Page>
        {showInstall && <InstallGuide />}
        {showBackup && <p className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slip-bg p-4">Bir haftadan uzun süredir yedek almadın.<Link to="/ayarlar" className="btn btn-line min-h-11">Yedek al</Link></p>}
        <NextUp study={study} unit={unit} />
        <nav aria-label="Yardımcılar" className="grid grid-cols-2 gap-2">
          <Link to="/sozluk" className="btn btn-soft"><BookA aria-hidden size={20} />Sözlük</Link>
          <Link to="/koc" className="btn btn-soft"><MessageCircleQuestion aria-hidden size={20} />Koç'a sor</Link>
        </nav>
        <section className="grid gap-2">
          <h2 className="flex items-baseline justify-between text-2xl">Bugünkü hedef<span className="tabular-nums">{today.answers}/{settings.dailyGoal}</span></h2>
          <ProgressBar value={today.answers / settings.dailyGoal} label="Bugünkü hedef" />
          <p className="text-sm text-muted">{today.answers >= settings.dailyGoal ? 'Bugünkü hedefini tamamladın.' : 'Yanıtladığın her soru sayılır.'}</p>
        </section>
        <div className="grid gap-8 wide:grid-cols-2">
          <section className="panel grid content-start gap-3">
            <h2 className="text-3xl">Günlük Karma Seans</h2>
            {hasSeen
              ? <div className="grid grid-cols-3 gap-2">{[10, 15, 20].map((m) => <Link key={m} to={`/seans/karma?dk=${m}`} className="btn btn-soft px-2">{m} dk</Link>)}</div>
              : <p className="text-muted">İlk birkaç kartı gördükten sonra açılır.</p>}
            {weak.length > 0 && <Link to="/seans/zayif" className="btn btn-line">{weak.length} zayıf noktayı çalış</Link>}
          </section>
          <section className="grid content-start gap-3">
            <h2 className="text-3xl">İlerleme</h2>
            {(['A1', 'A2'] as const).map((level) => {
              const s = levelSummary(level, study)
              return (
                <Link key={level} to={`/mufredat?seviye=${level}`} className="grid min-h-12 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3">
                  <span className="font-sign text-2xl font-semibold">{level}</span><ProgressBar value={s.units} label={`${level} ilerlemesi`} /><span className="text-sm text-muted tabular-nums">%{Math.round(s.units * 100)} · {s.done}/{s.unitCount} ünite</span>
                </Link>
              )
            })}
          </section>
        </div>
      </Page>
    </>
  )
}
