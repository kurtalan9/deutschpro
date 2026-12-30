import { Link } from 'react-router'
import { Loading, Page, PageHeader, Word } from '../../components/ui'
import { itemById, lessonById, readingById } from '../../content'
import { SATZ_RULES, type SatzRuleId } from '../../domain/satzbau'
import type { WeakSpot } from '../../domain/stats'
import { seenItems } from '../session/build'
import { useStudy } from './useStudy'

const KIND_LABEL = { vocab: 'kelime', article: 'artikel', grammar: 'kural' } as const

function SpotName({ spot }: { spot: WeakSpot }) {
  if (spot.kind !== 'grammar') {
    const item = itemById(spot.key)
    return item ? <Word item={item} className="font-semibold" /> : null
  }
  const [type, id = ''] = spot.key.split(':')
  const name = type === 'rule' ? SATZ_RULES[id as SatzRuleId]?.title : type === 'lesson' ? lessonById(id)?.title : readingById(id)?.titleTr
  return <span className="font-semibold">{name ?? id}</span>
}

export function ReviewPage() {
  const study = useStudy()
  if (!study) return <Loading />
  const { due, dueOld, dueNew, leeches, weak, cards, progress } = study
  const hasSeen = seenItems(progress).length > 0
  return (
    <>
      <PageHeader title="Tekrar" />
      <Page>
        <section className="grid gap-3">
          <h2 className="text-5xl">{due.length > 0 ? `${due.length} kart bekliyor` : cards.length === 0 ? 'Havuz henüz boş' : 'Bugünlük tekrar bitti'}</h2>
          <p className="text-muted">
            {due.length > 0 ? `${dueOld} tekrar, ${dueNew} yeni kart.` : cards.length === 0 ? 'Bir üniteyi tamamladığında ya da okumadan kelime eklediğinde kartlar burada sıralanır.' : `Havuzunda ${cards.length} kart var. Vadesi gelince burada görünür.`}
          </p>
          {due.length > 0
            ? <Link to="/seans/kartlar" className="btn btn-main justify-self-start">Tekrara başla</Link>
            : cards.length === 0 && <Link to="/mufredat" className="btn btn-main justify-self-start">Müfredata git</Link>}
        </section>

        <section className="panel grid gap-3">
          <h2 className="text-3xl">Günlük Karma Seans</h2>
          <p className="text-muted">{hasSeen ? 'Kart tekrarı, artikel, yazma, cümle kurma ve dinleme karışık gelir.' : 'Karma seans için önce bir ünitede birkaç kart gör.'}</p>
          {hasSeen && <div className="grid max-w-md grid-cols-3 gap-2">{[10, 15, 20].map((m) => <Link key={m} to={`/seans/karma?dk=${m}`} className="btn btn-soft">{m} dakika</Link>)}</div>}
        </section>

        <div className="grid gap-8 wide:grid-cols-2">
          <section className="grid content-start gap-3">
            <h2 className="text-3xl">Zayıf Nokta Radarı</h2>
            {weak.length === 0
              ? <p className="text-muted">Son 30 günde öne çıkan bir hata yok.</p>
              : (
                <>
                  <ul>
                    {weak.slice(0, 8).map((spot) => (
                      <li key={`${spot.kind}:${spot.key}`} className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-1.5">
                        <span><SpotName spot={spot} /> <span className="text-sm text-muted">{KIND_LABEL[spot.kind]}</span></span>
                        <span className="text-sm whitespace-nowrap text-slip tabular-nums">{spot.wrong} hata</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/seans/zayif" className="btn btn-main justify-self-start">Bunları çalış</Link>
                </>
              )}
          </section>
          <section className="grid content-start gap-3">
            <h2 className="text-3xl">Artikel antrenörü</h2>
            <p className="text-muted">Kaydırarak hızlı der, die, das refleksi.</p>
            <Link to="/artikel" className="btn btn-soft justify-self-start">Antrenörü aç</Link>
            <h2 className="mt-5 text-3xl">Zorlanan kelimeler</h2>
            {leeches.length === 0
              ? <p className="text-muted">Altı kez unutulan kartlar "leech" olarak burada toplanır. Şu an yok.</p>
              : (
                <>
                  <ul>{leeches.slice(0, 8).map((c) => {
                    const item = itemById(c.itemId)
                    return <li key={c.id} className="flex justify-between border-b border-line py-2">{item ? <Word item={item} className="font-semibold" /> : <span lang="de">{c.sentence?.de}</span>}<span className="text-sm text-slip">{c.fsrs.lapses} kez unutuldu</span></li>
                  })}</ul>
                  <Link to="/seans/leech" className="btn btn-soft justify-self-start">Zorlananları çalış</Link>
                </>
              )}
          </section>
        </div>
      </Page>
    </>
  )
}
