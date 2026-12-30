import { Share } from 'lucide-react'
import { setSetting } from '../../data/repo'

export function InstallGuide({ canDismiss = true }: { canDismiss?: boolean }) {
  return (
    <section className="grid gap-3 rounded-xl border-2 border-accent p-4">
      <h2 className="text-2xl">Önce Ana Ekrana ekle</h2>
      <ol className="grid list-decimal gap-1 pl-5">
        <li>Safari'de <Share aria-hidden size={18} className="inline align-text-bottom" /> <strong>Paylaş</strong> düğmesine dokun.</li>
        <li><strong>Ana Ekrana Ekle</strong> seçeneğini seç.</li>
        <li>Uygulamayı artık ana ekrandaki simgeden aç.</li>
      </ol>
      <p className="text-sm text-muted">Safari, 7 gün açılmayan sitelerin verisini siler; ana ekrandaki uygulamada bu kural yok. İkisinin verisi ayrıdır: burada ilerlediysen önce Profil'den yedek indir, sonra simgeden açıp geri yükle.</p>
      {canDismiss && <button type="button" className="btn btn-soft justify-self-start" onClick={() => void setSetting('installGuideSeen', true)}>Anladım</button>}
    </section>
  )
}
