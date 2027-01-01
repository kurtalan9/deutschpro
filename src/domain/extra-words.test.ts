import { expect, test } from 'vitest'
import { conjugationTable, type Conjugation, parseExtra, searchExtra } from './extra-words'

const data = parseExtra(JSON.stringify({
  words: [
    ['Bewerbung', 'n', 'başvuru', 1, 1, 'die', 'Bewerbungen'], ['Obst', 'n', 'meyve', 0, 0, 'das', ''],
    ['Steuer', 'n', 'direksiyon', 1, 0, 'das', 'Steuer'], ['Steuer', 'n', 'vergi', 1, 0, 'die', 'Steuern'],
    ['zunehmen', 'v', 'artmak; kilo almak', 1, 1], ['trotzdem', 'w', 'yine de', 0, 1], ['Kür', 'n', 'başvuru', 2, 0, 'die', 'Küren'],
  ],
  verbs: { zunehmen: ['nehme zu', 'nimmst zu', 'nimmt zu', 'nehmt zu', 'nahm zu', 'hat', 'zugenommen'] },
}))
const de = (query: string) => searchExtra(data, query).map((h) => h.item.de)

test('maddeyi artikel, çoğul ve kalıcı kimlikle okur', () => {
  expect(data.words[0]).toEqual({ id: 'x-n-die-Bewerbung', kind: 'noun', de: 'Bewerbung', tr: 'başvuru', band: 1, isOwn: true, article: 'die', plural: 'Bewerbungen' })
  expect(data.words[1]?.plural).toBeNull()
  expect(new Set(data.words.map((w) => w.id)).size).toBe(data.words.length)
})
test('iki yönlü arar, sık kullanılanı öne alır', () => {
  expect(de('başvuru')).toEqual(['Bewerbung', 'Kür'])
  expect(de('die Bewerbung')).toEqual(['Bewerbung'])
  expect(de('bewerbungen')).toEqual(['Bewerbung'])
})
test('çekimli fiilden mastarı bulur', () => {
  for (const form of ['zugenommen', 'nimmt zu', 'nahm zu', 'nimmst zu']) expect(searchExtra(data, form)[0]).toMatchObject({ isExact: true, item: { de: 'zunehmen' } })
})
test('ayrılabilen fiilin çekim tablosu', () => {
  const table = conjugationTable('zunehmen', data.verbs.get('zunehmen') as Conjugation)
  expect(table.rows).toEqual([
    ['ich', 'nehme zu'], ['du', 'nimmst zu'], ['er/sie/es', 'nimmt zu'], ['wir', 'nehmen zu'], ['ihr', 'nehmt zu'], ['sie/Sie', 'nehmen zu'],
    ['Präteritum (er)', 'nahm zu'], ['Perfekt (er)', 'hat zugenommen'],
  ])
})
test('dönüşlü fiilde zamir doğru yere girer', () => {
  const rows = conjugationTable('anmelden', { ich: 'melde an', du: 'meldest an', er: 'meldet an', ihr: 'meldet an', past: 'meldete an', aux: 'hat', participle: 'angemeldet' }, true)
  expect(rows.head[1]).toBe('sich anmelden')
  expect(rows.rows.map((r) => r[1])).toEqual(['melde mich an', 'meldest dich an', 'meldet sich an', 'melden uns an', 'meldet euch an', 'melden sich an', 'meldete sich an', 'hat sich angemeldet'])
})
test('düzensiz ve yalnız üçüncü tekil kullanılan fiiller', () => {
  const sein = conjugationTable('sein', { ich: 'bin', du: 'bist', er: 'ist', ihr: 'seid', past: 'war', aux: 'ist', participle: 'gewesen' })
  expect(sein.rows[3]).toEqual(['wir', 'sind'])
  const regnen = conjugationTable('regnen', { ich: '', du: '', er: 'regnet', ihr: '', past: 'regnete', aux: 'hat', participle: 'geregnet' })
  expect(regnen.rows.map((r) => r[0])).toEqual(['er/sie/es', 'Präteritum (er)', 'Perfekt (er)'])
  const walk = conjugationTable('spazieren gehen', { ich: 'gehe spazieren', du: 'gehst spazieren', er: 'geht spazieren', ihr: 'geht spazieren', past: 'ging spazieren', aux: 'ist', participle: 'spazieren gegangen' })
  expect(walk.rows[3]).toEqual(['wir', 'gehen spazieren'])
})
