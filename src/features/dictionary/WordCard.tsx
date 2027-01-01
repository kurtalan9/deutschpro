import { Link } from 'react-router'
import { Speak, Word, wordFacts } from '../../components/ui'
import { answerFor } from '../../domain/vocab'
import { unitOfItem } from '../../content'
import type { VocabItem } from '../../content/schema'
import { addItemToDeck } from '../../data/repo'
import { AddButton } from './AddButton'

const SOURCE = 'sozluk'

/** Sözlük maddesinin tamamı: anlam, biçimler, örnek, ünite ve desteye ekleme */
export function WordCard({ item, isInDeck }: { item: VocabItem; isInDeck: boolean }) {
  const unit = unitOfItem(item.id)
  const facts = wordFacts(item)
  return (
    <article className="grid gap-2 border-b border-line py-3 last:border-0">
      <div className="flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl break-words"><Word item={item} /></h3>
          <p>{item.tr}</p>
        </div>
        <Speak text={answerFor(item)} />
      </div>
      {facts && <p lang="de" className="text-sm text-muted">{facts}</p>}
      {item.example && <p lang="de">{item.example.de}<span lang="tr" className="block text-sm text-muted">{item.example.tr}</span></p>}
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        {unit && <Link to={`/unite/${unit.id}`} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4">{unit.level} ünite {unit.no}: {unit.title}</Link>}
        <AddButton name={item.de} isInDeck={isInDeck} onAdd={() => addItemToDeck(item, SOURCE)} />
      </div>
    </article>
  )
}
