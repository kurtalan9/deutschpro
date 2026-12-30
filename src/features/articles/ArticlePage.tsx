import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useTheme } from '../../app/theme'
import { ARTICLE_TEXT, Loading, Page, PageHeader } from '../../components/ui'
import { NOUNS } from '../../content'
import { useProgress } from '../../data/hooks'
import { PLURAL_PATTERNS, SUFFIX_HINTS } from '../../domain/articles'
import { shuffle } from '../../domain/queue'
import { article, isNoun, seenItems } from '../session/build'
import { SessionRunner } from '../session/SessionRunner'

const ROUND = 20
const MIN_SEEN = 8

export function ArticlePage() {
  useTheme()
  const progress = useProgress()
  const [round, setRound] = useState(0)
  const seen = useMemo(() => (progress ? seenItems(progress).filter(isNoun) : []), [progress])
  // biome-ignore lint/correctness/useExhaustiveDependencies: liste yalnızca tur başlarken kurulur
  const exercises = useMemo(() => shuffle(seen.length >= MIN_SEEN ? seen : NOUNS.slice(0, 40)).slice(0, ROUND).map(article), [round])
  if (!progress) return <Loading />
  if (round > 0) return <SessionRunner key={round} exercises={exercises} exit="/tekrar" />
  return (
    <>
      <PageHeader title="Artikel antrenörü" back="/tekrar" />
      <Page>
        <section className="grid gap-3">
          <p className="font-sign text-6xl font-semibold"><span className="text-der">der</span> <span className="text-die">die</span> <span className="text-das">das</span></p>
          <p className="max-w-prose text-muted">{ROUND} isim. Sola kaydır: der, aşağı: das, sağa: die. {seen.length >= MIN_SEEN ? 'Gördüğün ünitelerden sorulur.' : 'Henüz az kelime gördüğün için ilk ünitelerden sorulur.'}</p>
          <button type="button" className="btn btn-main justify-self-start" onClick={() => setRound(1)}>Başla</button>
        </section>
        <div className="grid gap-8 wide:grid-cols-2">
          <section>
            <h2 className="mb-2 text-3xl">Son ek ipuçları</h2>
            <ul>
              {SUFFIX_HINTS.map((h) => (
                <li key={h.suffix} className="grid grid-cols-[5.5rem_3rem_minmax(0,1fr)] items-baseline gap-2 border-b border-line py-2">
                  <span lang="de" className="font-semibold">-{h.suffix}</span>
                  <span className={`font-semibold ${ARTICLE_TEXT[h.article]}`}>{h.article}</span>
                  <span className="text-sm"><span lang="de">{h.example}</span><span className="block text-muted">{h.strength}{h.exception && `; istisna: ${h.exception}`}</span></span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="mb-2 text-3xl">Çoğul kalıpları</h2>
            <p className="mb-2 text-muted">Çoğulda artikel hep "die" olur. Kalıplar eğilimdir; çoğulu kelimeyle birlikte öğren.</p>
            <ul>
              {PLURAL_PATTERNS.map((p) => (
                <li key={p.pattern} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-2 border-b border-line py-2">
                  <span className="font-semibold">{p.pattern}</span><span className="text-sm"><span lang="de">{p.examples}</span><span className="block text-muted">{p.note}</span></span>
                </li>
              ))}
            </ul>
            <Link to="/gramer/g-artikel" className="btn btn-line mt-4">Artikel dersini aç</Link>
          </section>
        </div>
      </Page>
    </>
  )
}
