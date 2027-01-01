import { Volume2 } from 'lucide-react'
import { useGermanVoices, withChosenVoice } from '../../data/hooks'
import { type Settings, setSetting } from '../../data/repo'
import { audio } from '../../services/audio'
import { type Gender, voiceGender } from '../../services/voices'

const ROWS = [
  { gender: 'f', key: 'voiceFemale', label: 'Kadın sesi', sample: 'Hallo, ich heiße Lena.' },
  { gender: 'm', key: 'voiceMale', label: 'Erkek sesi', sample: 'Hallo, ich heiße Tom.' },
] as const

/** Diyaloglardaki kadın ve erkek sesi: dinle, beğenmezsen cihazdaki başka sesi seç. */
export function DialogVoices({ settings }: { settings: Settings }) {
  const voices = useGermanVoices()
  if (voices.length === 0 || settings.voiceSource !== 'device') return null
  const isMissing = (gender: Gender) => voices.every((v) => voiceGender(v.name) !== gender)
  return (
    <section className="grid gap-1 py-2">
      <h3 className="text-2xl">Cihazdaki diyalog sesleri</h3>
      {ROWS.map(({ gender, key, label, sample }) => (
        <div key={key} className="flex min-h-14 items-center gap-2 border-b border-line">
          <label className="flex min-w-0 flex-1 items-center justify-between gap-4">
            <span>{label}</span>
            <select className="min-h-11 max-w-48 min-w-0 rounded-lg bg-raised px-3" value={voices.some((v) => v.voiceURI === settings[key]) ? settings[key] : ''} onChange={(e) => void setSetting(key, e.target.value)}>
              <option value="">Otomatik</option>
              {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
            </select>
          </label>
          <button type="button" className="icon-btn text-accent-text" aria-label={`${label}ni dene`} onClick={() => audio.speak(sample, settings.speechRate, undefined, withChosenVoice({ gender, variant: 0 }, settings))}><Volume2 aria-hidden /></button>
        </div>
      ))}
      {isMissing('m') && !settings.voiceMale && <p className="text-sm text-muted">Cihazında tanınan bir Almanca erkek ses yok; eldeki ses kalınlaştırılarak okunur. Daha doğal erkek sesi için "Uygulamanın sesi"ni seç.</p>}
    </section>
  )
}
