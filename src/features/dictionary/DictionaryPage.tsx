import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'
import { AudioWarning, Loading, Page, PageHeader } from '../../components/ui'
import { findWords, ITEMS } from '../../content'
import type { VocabItem } from '../../content/schema'
import { useCards } from '../../data/hooks'
import { originOf } from '../../app/origin'
import { UmlautBar } from '../session/parts'
import { WordCard } from './WordCard'

const PAGE_SIZE = 30
const KINDS: readonly { label: string; kinds: readonly VocabItem['kind'][] }[] = [
  { label: 'Hepsi', kinds: ['noun', 'verb', 'adj', 'word', 'phrase'] },
  { label: 'İsim', kinds: ['noun'] },
  { label: 'Fiil', kinds: ['verb'] },
  { label: 'Sıfat', kinds: ['adj'] },
  { label: 'Diğer', kinds: ['word', 'phrase'] },
]
const ALPHABETICAL = [...ITEMS].sort((x, y) => x.de.replace(/^sich /, '').localeCompare(y.de.replace(/^sich /, ''), 'de'))

export function DictionaryPage() {
  const location = useLocation()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const [kind, setKind] = useState(0)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const input = useRef<HTMLInputElement>(null)
  const cards = useCards()
  const deferred = useDeferredValue(query).trim()
  const found = useMemo(() => (deferred ? findWords(deferred) : { items: ALPHABETICAL, note: null }), [deferred])
  const results = useMemo(() => found.items.filter((i) => KINDS[kind]?.kinds.includes(i.kind)), [found, kind])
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
          <p role="status" className="text-sm text-muted">{results.length} kelime</p>
          {found.note && <p className="border-b border-line py-3 text-lg"><strong lang="de">{deferred}</strong>: {found.note}</p>}
          {results.slice(0, limit).map((item) => <WordCard key={item.id} item={item} isInDeck={deck.has(item.id)} />)}
          {results.length > limit && <button type="button" className="btn btn-soft mt-4 w-full" onClick={() => setLimit(limit + PAGE_SIZE)}>Daha fazla göster</button>}
          {results.length === 0 && found.items.length > 0 && (
            <div className="grid justify-items-start gap-3 py-4">
              <p>Bu türde sonuç yok, ama diğer türlerde {found.items.length} sonuç var.</p>
              <button type="button" className="btn btn-line" onClick={() => chooseKind(0)}>Hepsini göster</button>
            </div>
          )}
          {found.items.length === 0 && !found.note && (
            <div className="grid justify-items-start gap-3 py-4">
              <p>Bu kelime uygulamanın A1-A2 sözlüğünde yok.</p>
              <a className="btn btn-line" target="_blank" rel="noreferrer" href={`https://translate.google.com/?sl=auto&tl=tr&text=${encodeURIComponent(deferred)}`}>Google Çeviri'de ara (internet gerekir)</a>
            </div>
          )}
        </section>
      </Page>
    </>
  )
}
