import { useEffect, useState } from 'react'
import { AudioWarning, Loading, Page, PageHeader, ProgressBar, Speak } from '../../components/ui'
import type { Level } from '../../content/schema'
import { type Settings, setSetting } from '../../data/repo'
import { streak } from '../../domain/stats'
import { isIos, isStandalone, isStoragePersistent } from '../../services/device'
import { type Study, useStudy } from '../review/useStudy'
import { BackupPanel } from './BackupPanel'
import { READINGS } from '../../content'
import { speakersOf } from '../../content/speakers'
import { DialogVoices } from './DialogVoices'
import { VoiceSource } from './VoiceSource'
import { InstallGuide } from './InstallGuide'
import { levelSummary } from './useReadiness'

/** İlk diyaloğun iki kişisi: kayıtlı kadın ve erkek sesi */
const SAMPLES = READINGS.slice(0, 1).flatMap((r) => r.lines.slice(0, 2).map((l) => ({ text: l.de, speaker: speakersOf(r).get(l.who ?? '') })))

function Readiness({ level, study }: { level: Level; study: Study }) {
  const s = levelSummary(level, study)
  const rows = [['Üniteler', s.units], ['Kalıcı kelimeler', s.retention], ['Gramer', s.grammar], ['Okuma', s.reading]] as const
  return (
    <section className="panel grid gap-3">
      <h2 className="flex items-baseline justify-between text-3xl">{level}<span className="text-5xl text-accent-text tabular-nums">%{s.total}</span></h2>
      <dl className="grid gap-2">
        {rows.map(([name, value]) => (
          <div key={name} className="grid grid-cols-[8.5rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-sm">
            <dt>{name}</dt><dd className="flex"><ProgressBar value={value} label={`${level} ${name}`} /></dd><dd className="text-right tabular-nums">%{Math.round(value * 100)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Pick<K extends keyof Settings>({ name, label, options, settings }: { name: K; label: string; options: readonly (readonly [Settings[K], string])[]; settings: Settings }) {
  return (
    <label className="flex min-h-14 items-center justify-between gap-4 border-b border-line">
      <span>{label}</span>
      <select className="min-h-11 rounded-lg bg-raised px-3" value={String(settings[name])} onChange={(e) => {
        const chosen = options.find(([value]) => String(value) === e.target.value)
        if (chosen) void setSetting(name, chosen[0])
      }}>
        {options.map(([value, text]) => <option key={String(value)} value={String(value)}>{text}</option>)}
      </select>
    </label>
  )
}

export function SettingsPage() {
  const study = useStudy()
  const [isPersistent, setPersistent] = useState<boolean | null>(null)
  useEffect(() => { void isStoragePersistent().then(setPersistent) }, [])
  if (!study) return <Loading />
  const { settings, days, now, cards } = study
  const activeDays = new Set(days.filter((d) => d.answers > 0).map((d) => d.day))
  const answers = days.reduce((sum, d) => sum + d.answers, 0)
  const correct = days.reduce((sum, d) => sum + d.correct, 0)
  return (
    <>
      <PageHeader title="Profil ve ayarlar" />
      <Page>
        <dl className="grid grid-cols-3 gap-3">
          {[[streak(activeDays, now), 'günlük seri'], [cards.length, 'kart havuzda'], [answers === 0 ? '-' : `%${Math.round((correct / answers) * 100)}`, 'doğru yanıt']].map(([value, name]) => (
            <div key={name} className="flex flex-col-reverse"><dt className="text-sm text-muted">{name}</dt><dd className="font-sign text-5xl font-semibold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        <section className="grid gap-3">
          <h2 className="text-3xl">Sınava hazır oluş</h2>
          <div className="grid gap-4 wide:grid-cols-2"><Readiness level="A1" study={study} /><Readiness level="A2" study={study} /></div>
          <p className="text-sm text-muted">Uygulama içi çalışmana dayalı bir tahmindir; resmî bir sınav sonucu değildir.</p>
        </section>
        <div className="grid gap-8 wide:grid-cols-2">
          <section>
            <h2 className="mb-2 text-3xl">Ayarlar</h2>
            <Pick name="theme" label="Tema" settings={settings} options={[['dark', 'Koyu'], ['light', 'Açık']]} />
            <Pick name="dailyGoal" label="Günlük hedef" settings={settings} options={[[15, '15 yanıt'], [30, '30 yanıt'], [50, '50 yanıt'], [80, '80 yanıt']]} />
            <Pick name="newPerDay" label="Günde yeni kart" settings={settings} options={[[5, '5'], [10, '10'], [15, '15'], [25, '25'], [40, '40']]} />
            <Pick name="retention" label="Hedef hatırlama" settings={settings} options={[[0.85, '%85 (az tekrar)'], [0.9, '%90 (önerilen)'], [0.95, '%95 (çok tekrar)']]} />
            <Pick name="speechRate" label="Ses hızı" settings={settings} options={[[0.75, 'Yavaş 0,75x'], [1, 'Normal 1x']]} />
            <p className="flex items-center justify-between py-2">Sesi dene (kadın, erkek) <span className="flex">{SAMPLES.map(({ text, speaker }) => <Speak key={text} text={text} speaker={speaker} />)}</span></p>
            <VoiceSource settings={settings} />
            <DialogVoices settings={settings} />
            <AudioWarning />
          </section>
          <div className="grid content-start gap-8">
            <BackupPanel lastBackupAt={settings.lastBackupAt} />
            {isPersistent !== null && <p className="text-sm text-muted">{isPersistent ? 'Tarayıcı bu uygulamanın verisini kalıcı olarak işaretledi.' : 'Tarayıcı kalıcı depolama izni vermedi. Cihazda yer azalırsa veri silinebilir, düzenli yedek al.'}</p>}
            {isIos() && !isStandalone() && <InstallGuide canDismiss={false} />}
          </div>
        </div>
      </Page>
    </>
  )
}
