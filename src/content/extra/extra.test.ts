import { expect, test } from 'vitest'
import { z } from 'zod'
import { conjugationTable, searchExtra } from '../../domain/extra-words'
import { ITEMS } from '..'
import raw from './words.json?raw'
import { loadExtra } from '.'

const text = z.string().trim().min(1)
const head = [text, text.max(150), z.number().int().min(0).max(2), z.union([z.literal(0), z.literal(1)])] as const
const schema = z.object({
  words: z.array(z.union([
    z.tuple([head[0], z.literal('n'), head[1], head[2], head[3], z.enum(['der', 'die', 'das']), z.string()]),
    z.tuple([head[0], z.enum(['v', 'a', 'w']), head[1], head[2], head[3]]),
  ])).min(7000),
  verbs: z.record(text, z.tuple([z.string(), z.string(), text, z.string(), text, z.string().regex(/^(ist|hat)(\/(ist|hat))?$/), text])),
})

test('geniş sözlük şemaya uyar; kimlikler tekil ve her fiilin çekimi var', async () => {
  expect(schema.safeParse(JSON.parse(raw)).error?.issues.slice(0, 3)).toBeUndefined()
  const { words } = await loadExtra()
  expect(new Set(words.map((w) => w.id)).size).toBe(words.length)
  expect(words.filter((w) => w.kind === 'verb' && !w.verb).map((w) => w.de)).toEqual([])
  expect(words.filter((w) => w.kind === 'noun' && !/^[A-ZÄÖÜ]/.test(w.de))).toEqual([])
})
test('dersteki kelimeler tekrarlanmaz', async () => {
  const taught = new Set(ITEMS.map((i) => (i.kind === 'noun' ? `${i.article} ${i.de}` : i.de.replace(/^sich /, ''))))
  const { words } = await loadExtra()
  expect(words.filter((w) => taught.has(w.article ? `${w.article} ${w.de}` : w.de)).map((w) => w.id)).toEqual([])
})
/** Dersteki iki ayrı maddenin iki ayrı çekimi var (hing/hängte). */
const TWO_FORMS = new Set(['hängen'])
test('çekimler dersteki fiil bilgisiyle çelişmez', async () => {
  const { verbs } = await loadExtra()
  const clashes = ITEMS.flatMap((i) => {
    if (i.kind !== 'verb') return []
    const v = verbs.get(i.de.replace(/^sich /, ''))
    const isSame = v && v.er === i.present.replace(/ sich\b/, '') && v.participle === i.participle && v.aux.includes(i.aux === 'sein' ? 'ist' : 'hat')
    return isSame || TWO_FORMS.has(i.de) ? [] : [`${i.de}: ${i.present}/${i.participle} ≠ ${v?.er}/${v?.participle}/${v?.aux}`]
  })
  expect(clashes).toEqual([])
})
test.each([
  ['zunehmen', 'artmak'], ['Steuer', 'vergi'], ['Gleichberechtigung', 'eşit'], ['umweltfreundlich', 'çevre'], ['obwohl', ''], ['gelöscht', 'sil'],
])('B1-B2 kelimesi bulunur: %s', async (word, meaning) => {
  const hits = searchExtra(await loadExtra(), word).filter((h) => h.isExact)
  expect(hits.length === 0 ? ITEMS.some((i) => i.de === word) : hits.some((h) => h.item.tr.includes(meaning))).toBe(true)
})
test('çekim tablosunda -sch fiilleri bozulmaz', async () => {
  const { verbs } = await loadExtra()
  const rows = (v: string) => conjugationTable(v, verbs.get(v)!).rows.slice(0, 6).map((r) => r[1])
  expect(rows('tauschen')).toEqual(['tausche', 'tauschst', 'tauscht', 'tauschen', 'tauscht', 'tauschen'])
  expect(rows('waschen')).toEqual(['wasche', 'wäschst', 'wäscht', 'waschen', 'wascht', 'waschen'])
  expect(rows('haben')).toEqual(['habe', 'hast', 'hat', 'haben', 'habt', 'haben'])
})
