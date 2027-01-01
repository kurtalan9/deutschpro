import { Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import { type Settings, setSetting } from '../../data/repo'
import { downloadPacks, missingPacks } from '../../services/recordings'

type DownloadState = { remaining: number | null; isRunning: boolean; hasFailed: boolean }

/** Ses kaynağı seçimi ve kayıtların çevrimdışı kullanım için indirilmesi */
export function VoiceSource({ settings }: { settings: Settings }) {
  const [state, setState] = useState<DownloadState>({ remaining: null, isRunning: false, hasFailed: false })
  const { remaining, isRunning, hasFailed } = state
  useEffect(() => {
    let isActive = true
    missingPacks().then((packs) => isActive && setState((s) => ({ ...s, remaining: packs.length })))
      .catch((error: unknown) => console.error('Ses durumu okunamadı', error))
    return () => { isActive = false }
  }, [])
  const download = async () => {
    setState({ remaining, isRunning: true, hasFailed: false })
    try {
      await downloadPacks((left) => setState({ remaining: left, isRunning: true, hasFailed: false }))
      setState({ remaining: 0, isRunning: false, hasFailed: false })
    } catch (error) {
      console.error('Sesler indirilemedi', error)
      setState((s) => ({ ...s, isRunning: false, hasFailed: true }))
    }
  }
  return (
    <section className="grid gap-2 py-2">
      <h3 className="text-2xl">Okuma sesi</h3>
      <label className="flex min-h-14 items-center justify-between gap-4 border-b border-line">
        <span>Cümle ve diyaloglar</span>
        <select className="min-h-11 rounded-lg bg-raised px-3" value={settings.voiceSource === 'device' ? 'device' : 'app'} onChange={(e) => void setSetting('voiceSource', e.target.value)}>
          <option value="app">Uygulamanın sesi</option>
          <option value="device">Cihazın sesi</option>
        </select>
      </label>
      <p className="text-sm text-muted">Siri'nin "Ses 1" ve "Ses 2" seslerini Apple web uygulamalarına açmıyor; listede bu yüzden görünmez. Onların yerine uygulamanın kendi doğal kadın ve erkek sesi var. Tek kelimeleri cihazın sesi okur.</p>
      {settings.voiceSource !== 'device' && remaining !== null && (remaining === 0
        ? <p role="status" className="text-sm text-accent-text">Bütün sesler indirildi, internetsiz çalışır.</p>
        : (
          <div className="grid justify-items-start gap-2">
            <p role="status" className="text-sm text-muted">{isRunning ? `İndiriliyor: ${remaining} paket kaldı.` : 'Sesler bir bölümü ilk açtığında iner ve cihazda kalır. Hepsini şimdi indirirsen her yerde internetsiz dinlersin (yaklaşık 14 MB).'}</p>
            <button type="button" className="btn btn-line min-h-11 px-4" disabled={isRunning} onClick={() => void download()}><Download aria-hidden size={18} />Bütün sesleri indir</button>
          </div>
        ))}
      {hasFailed && <p role="alert" className="text-sm text-slip">İndirme yarıda kaldı. İnternetini kontrol edip yeniden dene; inenler durur.</p>}
    </section>
  )
}
