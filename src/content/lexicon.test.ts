import { expect, test } from 'vitest'
import { n, v, w } from './build'
import { buildLexicon, lookup } from './lexicon'

const items = [
  v('aufstehen', 'steht auf', 'ist aufgestanden', 'kalkmak', 'Ich muss [aufstehen].', '…'),
  v('stehen', 'steht', 'hat gestanden', 'ayakta durmak', 'Er [steht].', '…'),
  v('fahren', 'fährt', 'ist gefahren', 'gitmek (araçla)', 'Er [fährt].', '…'),
  v('anrufen', 'ruft an', 'hat angerufen', 'aramak', 'Ich will [anrufen].', '…'),
  n('der', 'Morgen', 'Morgen', 'sabah', 'Der [Morgen].', '…'),
  w('morgen', 'yarın', 'Bis [morgen].', '…'),
]
const lexicon = buildLexicon(items, { auf: 'üstünde' })
const de = (word: string, sentence?: string) => lookup(lexicon, word, {}, sentence)?.item?.de

test('ayrılabilen fiili ancak ön eki parçanın sonundaysa seçer', () => {
  expect(de('stehe', 'Ich stehe um sieben auf.')).toBe('aufstehen')
  expect(de('steht', 'Die Lampe steht auf dem Tisch.')).toBe('stehen')
  expect(de('rufe', 'Ich rufe dich an, dann komme ich.')).toBe('anrufen')
  expect(de('aufgestanden')).toBe('aufstehen')
})
test('düzensiz ve harf duyarlı biçimleri bulur', () => {
  expect(de('fährst')).toBe('fahren')
  expect(de('morgen')).toBe('morgen')
  expect(de('Morgen')).toBe('Morgen')
  expect(de('Quatsch')).toBeUndefined()
})
