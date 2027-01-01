import { ARTICLE_TEXT, Speak } from '../../components/ui'
import { addSentenceToDeck } from '../../data/repo'
import { type ExtraWord, conjugationTable } from '../../domain/extra-words'
import { DataTable } from '../grammar/LessonSections'
import { AddButton } from './AddButton'

const FREQUENCY = ['çok sık kullanılır', 'sık kullanılır', 'daha seyrek kullanılır'] as const
const SOURCE = 'sozluk'

function factsOf({ kind, plural, verb }: ExtraWord): string {
  if (kind === 'noun') return plural ? `çoğulu: die ${plural}` : 'çoğulu yok'
  return verb ? `er/sie/es ${verb.er} · Perfekt: ${verb.aux} ${verb.participle}` : ''
}
/** Geniş sözlük maddesi. Dersi olmadığı için desteye söyleme kartı olarak eklenir. */
export function ExtraCard({ word, isInDeck }: { word: ExtraWord; isInDeck: boolean }) {
  const spoken = word.article ? `${word.article} ${word.de}` : word.de
  const facts = factsOf(word)
  return (
    <article className="grid gap-2 border-b border-line py-3 last:border-0">
      <div className="flex items-start gap-1">
        <div className="min-w-0 flex-1">
          <h3 lang="de" className="text-2xl break-words">{word.article && <span className={ARTICLE_TEXT[word.article]}>{word.article} </span>}{word.de}</h3>
          <p>{word.tr}</p>
        </div>
        <Speak text={spoken} />
      </div>
      {facts && <p lang="de" className="text-sm text-muted">{facts}</p>}
      {word.verb && (
        <details>
          <summary className="flex min-h-11 cursor-pointer items-center text-sm underline underline-offset-4">Çekimini göster</summary>
          <DataTable table={conjugationTable(word.de, word.verb)} />
        </details>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <span className="text-sm text-muted">Ders dışı · {FREQUENCY[word.band]}{word.isOwn ? '' : ' · Vikisözlük'}</span>
        <AddButton name={word.de} isInDeck={isInDeck} onAdd={() => addSentenceToDeck({ de: word.plural ? `${spoken}, die ${word.plural}` : spoken, tr: word.tr }, word.id, SOURCE)} />
      </div>
    </article>
  )
}
