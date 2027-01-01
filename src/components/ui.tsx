import { ArrowLeft, BookA, MessageCircleQuestion, Volume2, X } from 'lucide-react'
import { type ReactNode, useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import type { VocabItem } from '../content/schema'
import { useAudioStatus, useDeviceAudioStatus, useSettings, withChosenVoice } from '../data/hooks'
import type { Article } from '../domain/articles'
import { audio } from '../services/audio'
import type { Speaker } from '../services/voices'

export const ARTICLE_TEXT: Record<Article, string> = { der: 'text-der', die: 'text-die', das: 'text-das' }

/** Sekme sayfalarının üst barından Sözlük ve Koç'a geçiş */
function QuickLinks() {
  const state = { from: useLocation().pathname }
  return (
    <>
      <Link to="/sozluk" state={state} aria-label="Sözlük" className="icon-btn"><BookA aria-hidden /></Link>
      <Link to="/koc" state={state} aria-label="Koç" className="icon-btn -mr-2"><MessageCircleQuestion aria-hidden /></Link>
    </>
  )
}

export function PageHeader({ title, back, aside }: { title: string; back?: string; aside?: ReactNode }) {
  const isHome = useLocation().pathname === '/'
  return (
    <header className="app-header">
      <div className="mx-auto flex min-h-14 max-w-5xl items-center gap-2 px-4 wide:px-8">
        {back && <Link to={back} aria-label="Geri" className="icon-btn -ml-3"><ArrowLeft aria-hidden /></Link>}
        <h1 className="min-w-0 flex-1 truncate text-2xl">{title}</h1>
        {aside}
        {!back && !isHome && <QuickLinks />}
      </div>
    </header>
  )
}

export const Page = ({ children }: { children: ReactNode }) =>
  <main className="mx-auto grid max-w-5xl gap-8 px-4 py-6 wide:px-8">{children}</main>

/** Sekmesiz, odaklı çalışma ekranı */
export function FocusLayout({ exit, value, label, children }: { exit: string; value: number; label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="app-header">
        <div className="mx-auto flex min-h-14 max-w-2xl items-center gap-3 px-4">
          <Link to={exit} aria-label="Seanstan çık" className="icon-btn -ml-3"><X aria-hidden /></Link>
          <ProgressBar value={value} label={label} />
          <span className="text-sm whitespace-nowrap text-muted tabular-nums">{label}</span>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pt-6">{children}</main>
    </div>
  )
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 flex-1 overflow-hidden rounded-full bg-raised">
      <div className="h-full origin-left bg-accent transition-transform duration-300" style={{ transform: `scaleX(${percent / 100})` }} />
    </div>
  )
}

/** isHidden: dinleme sorusunda etiket yanıtı ele vermesin. speaker: diyalogdaki kişinin sesi */
export function Speak({ text, isHidden = false, speaker }: { text: string; isHidden?: boolean; speaker?: Speaker | undefined }) {
  const settings = useSettings()
  const rate = settings?.speechRate ?? 1
  const status = useAudioStatus()
  const { gender, variant } = speaker ?? {}
  useEffect(() => {
    audio.prepare(text, gender && variant !== undefined ? { gender, variant } : undefined)
  }, [text, gender, variant])
  if (status === 'unsupported') return null
  return (
    <button type="button" className="icon-btn text-accent-text" aria-label={isHidden ? 'Dinle' : `Dinle: ${text}`} onClick={() => audio.speak(text, rate, undefined, withChosenVoice(speaker, settings))}>
      <Volume2 aria-hidden />
    </button>
  )
}

/** Tek kelimeleri cihaz okur; cihazda Almanca ses yoksa bu her zaman bildirilir. */
export function AudioWarning() {
  const status = useDeviceAudioStatus()
  if (status === 'ready') return null
  return (
    <p role="status" className="rounded-lg bg-slip-bg p-3 text-sm text-slip">
      {status === 'unsupported'
        ? 'Bu tarayıcı sesli okumayı desteklemiyor. Diğer bütün alıştırmalar çalışır.'
        : 'Cihazında Almanca ses bulunamadı. Cihaz ayarlarından Almanca (Deutsch) metin okuma sesini indir; o zamana kadar telaffuz yanlış olabilir.'}
    </p>
  )
}

/** İsim her zaman artikeliyle ve artikel renginde gösterilir. */
export function Word({ item, className = '' }: { item: VocabItem; className?: string }) {
  return (
    <span lang="de" className={className}>
      {item.kind === 'noun' && <span className={ARTICLE_TEXT[item.article]}>{item.article} </span>}
      {item.de}
    </span>
  )
}

export function wordFacts(item: VocabItem): string {
  if (item.kind === 'noun') {
    if (item.pluralOnly) return 'yalnızca çoğul kullanılır'
    return item.plural ? `çoğulu: die ${item.plural}` : 'çoğulu kullanılmaz'
  }
  if (item.kind === 'verb') {
    const isReflexive = item.de.startsWith('sich ')
    return `er/sie/es ${item.present} · Perfekt: ${item.aux === 'sein' ? 'ist' : 'hat'} ${isReflexive ? 'sich ' : ''}${item.participle}`
  }
  return ''
}

const MARKS = { m: 'text-der', f: 'text-die', n: 'text-das' } as const
/** Gramer metni: {m:der} {f:die} {n:das} ve **vurgu** */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\{[mfn]:[^}]+\}|\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    const gender = /^\{([mfn]):(.+)\}$/.exec(part)
    // biome-ignore lint/suspicious/noArrayIndexKey: parçalar sabit metinden türer, sırası değişmez
    if (gender) return <strong key={i} className={MARKS[gender[1] as keyof typeof MARKS]}>{gender[2]}</strong>
    // biome-ignore lint/suspicious/noArrayIndexKey: parçalar sabit metinden türer, sırası değişmez
    if (part.startsWith('**')) return <strong key={i} className="text-accent-text">{part.slice(2, -2)}</strong>
    return part
  })
}

export const Loading = () => <p role="status" className="p-6 text-muted">Yükleniyor…</p>
export function NotFound({ back }: { back: string }) {
  return (
    <main className="grid justify-items-start gap-4 p-6">
      <h1 className="text-3xl">Bu sayfa yok</h1>
      <Link className="btn btn-main" to={back}>Listeye dön</Link>
    </main>
  )
}
