import { Check, Plus } from 'lucide-react'
import { useState } from 'react'

/** Desteye ekleme düğmesi; başarısız olursa bunu söyler. */
export function AddButton({ name, isInDeck, onAdd }: { name: string; isInDeck: boolean; onAdd: () => Promise<unknown> }) {
  const [hasFailed, setFailed] = useState(false)
  const add = async () => {
    try {
      await onAdd()
      setFailed(false)
    } catch (error) {
      console.error('Kart eklenemedi', error)
      setFailed(true)
    }
  }
  if (isInDeck) return <span className="inline-flex min-h-11 items-center gap-1 text-sm text-accent-text"><Check aria-hidden size={18} />Destende</span>
  return (
    <span className="grid justify-items-end">
      <button type="button" className="btn btn-line min-h-11 px-4" aria-label={`Desteye ekle: ${name}`} onClick={() => void add()}><Plus aria-hidden size={18} />Desteye ekle</button>
      {hasFailed && <span role="alert" className="text-sm text-slip">Kart eklenemedi. Yeniden dene.</span>}
    </span>
  )
}
