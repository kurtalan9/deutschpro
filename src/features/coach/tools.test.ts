import { beforeAll, expect, test } from 'vitest'
import { loadExtra } from '../../content/extra'
import type { CoachTools } from '../../domain/coach'
import type { ExtraData } from '../../domain/extra-words'
import { coachTools } from './tools'

let data: ExtraData
let tools: CoachTools
beforeAll(async () => {
  data = await loadExtra()
  tools = coachTools(data, new Set())
})
const cell = (term: string, person: string) => tools.conjugate(term)?.rows.find((r) => r[0] === person)?.[1]

test('ders fiili, çekimli biçim, Türkçe karşılık ve geniş sözlük fiili çekilir', () => {
  expect(cell('gehen', 'du')).toBe('gehst')
  expect(cell('fährst', 'ich')).toBe('fahre')
  expect(cell('zunehmen', 'wir')).toBe('nehmen zu')
  expect(cell('aufstehen', 'Perfekt (er)')).toBe('ist aufgestanden')
  expect(tools.conjugate('sich ärgern')?.head[1]).toBe('sich ärgern')
  expect(cell('sich erinnern', 'ich')).toBe('erinnere mich')
  expect(cell('sich erinnern', 'Perfekt (er)')).toBe('hat sich erinnert')
  expect(cell('sich freuen', 'du')).toBe('freust dich')
  expect(cell('freuen', 'du')).toBe('freust dich')
  expect(tools.conjugate('Tisch')).toBeNull()
})
test('örnek cümle çekimli biçimi de bulur ve uydurmaz', () => {
  expect(tools.findSentences('gehen').length).toBeGreaterThan(0)
  expect(tools.findSentences('xyzq')).toEqual([])
})
test('yeni kelimeler destede olmayanlardan gelir', () => {
  const first = tools.newWords()
  expect(first).toHaveLength(3)
  const rest = coachTools(data, new Set(data.words.map((w) => w.id))).newWords()
  expect(rest).toEqual([])
})
test('geniş sözlük yüklenmeden de Koç çalışır', () => {
  const early = coachTools(null, new Set())
  expect(early.findExtra('Steuer')).toEqual([])
  expect(early.newWords()).toEqual([])
  expect(early.conjugate('gehen')).toBeNull()
})
