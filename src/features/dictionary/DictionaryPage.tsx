import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { AudioWarning, Loading, Page, PageHeader } from '../../components/ui'
import type { VocabItem } from '../../content/schema'
import { useCards, useExtraWords } from '../../data/hooks'
import { originOf } from '../../app/origin'
import { UmlautBar } from '../session/parts'
import { ExtraCard } from './ExtraCard'
import { allResults, findResults } from './results'
import { WordCard } from './WordCard'

const PAGE_SIZE = 30
const KINDS: readonly { label: string; kinds: readonly VocabItem['kind'][] }[] = [
  { label: 'Hepsi', kinds: ['noun', 'verb', 'adj', 'word', 'phrase'] },
  { label: 'İsim', kinds: ['noun'] },
  { label: 'Fiil', kinds: ['verb'] },
  { label: 'Sıfat', kinds: ['adj'] },
  { label: 'Diğer', kinds: ['word', 'phrase'] },
]

export function DictionaryPage() {
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const [kind, setKind] = useState(0)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const input = useRef<HTMLInputElement>(null)
  const cards = useCards()
  const deferred = useDeferredValue(query).trim()
  const { data, hasFailed } = useExtraWords()
  const everything = useMemo(() => allResults(data), [data])
  const found = useMemo(() => (deferred ? findResults(deferred, data) : { results: everything, note: null }), [deferred, data, everything])
  const results = useMemo(() => found.results.filter((r) => KINDS[kind]?.kinds.includes(r.item.kind)), [found, kind])
  const deck = useMemo(() => new Set(cards?.map((c) => c.itemId)), [cards])
  if (!cards) return <Loading />

  const change = (value: string) => {
    setQuery(value)
    setLimit(PAGE_SIZE)
    setParams(value.trim() ? { q: value } : {}, { replace: true, state: location.state, preventScrollReset: true })
  }
  const chooseKind = (index: number) => {
    setKind(index)
    setLimit(PAGE_SIZE)
  }
  return (
    <>
      <PageHeader title="Sözlük" back={originOf(location.state)} />
      <Page>
        <search className="grid gap-3">
          <UmlautBar input={input} onChange={change} />
          <input ref={input} type="search" className="field" aria-label="Almanca veya Türkçe kelime ara" placeholder="Almanca veya Türkçe yaz" value={query} onChange={(e) => change(e.target.value)} autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="search" />
          <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Kelime türü</legend>
            {KINDS.map(({ label }, i) => <button key={label} type="button" aria-pressed={kind === i} onClick={() => chooseKind(i)} className={`btn min-h-11 px-3 ${kind === i ? 'btn-main' : 'btn-soft'}`}>{label}</button>)}
          </fieldset>
        </search>
        <AudioWarning />
        <section>
          <p role="status" className="text-sm text-muted">{results.length.toLocaleString('tr-TR')} kelime{data || hasFailed ? '' : ' · geniş sözlük yükleniyor…'}</p>
          {hasFailed && <p role="alert" className="text-sm text-slip">Geniş sözlük yüklenemedi; şimdilik yalnız ders kelimeleri aranıyor. Sayfayı yeniden açıp dene.</p>}
          {found.note && <p className="border-b border-line py-3 text-lg"><strong lang="de">{deferred}</strong>: {found.note}</p>}
          {results.slice(0, limit).map((r) => (r.isTaught
            ? <WordCard key={r.item.id} item={r.item} isInDeck={deck.has(r.item.id)} />
            : <ExtraCard key={r.item.id} word={r.item} isInDeck={deck.has(r.item.id)} />))}
          {results.length > limit && <button type="button" className="btn btn-soft mt-4 w-full" onClick={() => setLimit(limit + PAGE_SIZE)}>Daha fazla göster</button>}
          {results.length === 0 && found.results.length > 0 && (
            <div className="grid justify-items-start gap-3 py-4">
              <p>Bu türde sonuç yok, ama diğer türlerde {found.results.length} sonuç var.</p>
              <button type="button" className="btn btn-line" onClick={() => chooseKind(0)}>Hepsini göster</button>
            </div>
          )}
          {found.results.length === 0 && !found.note && (
            <div className="grid justify-items-start gap-3 py-4">
              <p>Bu kelime uygulamanın sözlüğünde yok.</p>
              <a className="btn btn-line" target="_blank" rel="noreferrer" href={`https://translate.google.com/?sl=auto&tl=tr&text=${encodeURIComponent(deferred)}`}>Google Çeviri'de ara (internet gerekir)</a>
            </div>
          )}
        </section>
        <p className="text-sm text-muted">Ders kelimeleri A1-A2'dir. "Ders dışı" kelimeler kullanım sıklığına göre seçildi ve yaklaşık B2'ye uzanır; resmî bir düzey listesi değildir. "Vikisözlük" yazanların anlamı <a className="underline" href="https://de.wiktionary.org" target="_blank" rel="noreferrer">Almanca</a> ve Türkçe Vikisözlük'ten alındı (<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>).</p>
      </Page>
    </>
  )
}
