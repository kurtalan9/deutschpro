import { Check, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Speak, speakText, Word, wordFacts } from '../../components/ui'
import { unitOfItem } from '../../content'
import type { VocabItem } from '../../content/schema'
import { addItemToDeck } from '../../data/repo'

const SOURCE = 'sozluk'

/** Sözlük maddesinin tamamı: anlam, biçimler, örnek, ünite ve desteye ekleme */
export function WordCard({ item, isInDeck }: { item: VocabItem; isInDeck: boolean }) {
  const [hasFailed, setFailed] = useState(false)
  const unit = unitOfItem(item.id)
  const facts = wordFacts(item)
  const add = async () => {
    try {
      await addItemToDeck(item, SOURCE)
      setFailed(false)
    } catch (error) {
      console.error('Kart eklenemedi', error)
      setFailed(true)
    }
  }
  return (
    <article className="grid gap-2 border-b border-line py-3 last:border-0">
      <div className="flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl break-words"><Word item={item} /></h3>
          <p>{item.tr}</p>
        </div>
        <Speak text={speakText(item)} />
      </div>
      {facts && <p lang="de" className="text-sm text-muted">{facts}</p>}
      {item.example && <p lang="de">{item.example.de}<span lang="tr" className="block text-sm text-muted">{item.example.tr}</span></p>}
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        {unit && <Link to={`/unite/${unit.id}`} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4">{unit.level} ünite {unit.no}: {unit.title}</Link>}
        {isInDeck
          ? <span className="inline-flex min-h-11 items-center gap-1 text-sm text-accent-text"><Check aria-hidden size={18} />Destende</span>
          : <button type="button" className="btn btn-line min-h-11 px-4" aria-label={`Desteye ekle: ${item.de}`} onClick={() => void add()}><Plus aria-hidden size={18} />Desteye ekle</button>}
      </div>
      {hasFailed && <p role="alert" className="text-sm text-slip">Kart eklenemedi. Yeniden dene.</p>}
    </article>
  )
}
