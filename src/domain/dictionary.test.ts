import { expect, test } from 'vitest'
import { a, n, v, w } from '../content/build'
import { buildDictionary, fold, searchDictionary } from './dictionary'

const items = [
  n('das', 'Haus', 'Häuser', 'ev', 'Das [Haus] ist alt.', '…'),
  n('das', 'Hausaufgabe', null, 'ev ödevi', 'Die [Hausaufgabe] ist da.', '…'),
  n('der', 'Abend', 'Abende', 'akşam', 'Am [Abend] lese ich.', '…'),
  v('gehen', 'geht', 'ist gegangen', 'gitmek (yürüyerek)', 'Ich [gehe].', '…'),
  v('sich freuen', 'freut sich', 'hat gefreut', 'sevinmek', 'Ich [freue] mich.', '…'),
  a('schön', 'güzel; hoş', 'Es ist [schön].', '…'),
  w('heiß', 'sıcak', 'Es ist [heiß].', '…'),
]
const dictionary = buildDictionary(items)
const find = (query: string) => searchDictionary(dictionary, query).map((hit) => hit.item.de)

test('fold Türkçe ve Almanca özel harfleri sadeleştirir', () => {
  expect(fold(' IŞIK  İyi Größe ')).toBe('isik iyi grosse')
})
test('tam karşılık, kısmi eşleşmeden önce gelir', () => {
  expect(find('ev')).toEqual(['Haus', 'Hausaufgabe'])
  expect(find('haus')).toEqual(['Haus', 'Hausaufgabe'])
})
test('özel harf yazılmadan ve artikelle de bulur', () => {
  expect(find('schon')).toEqual(['schön'])
  expect(find('heiss')).toEqual(['heiß'])
  expect(find('guzel')).toEqual(['schön'])
  expect(find('das Haus')[0]).toBe('Haus')
  expect(find('sich freuen')).toEqual(['sich freuen'])
})
test('çoğul ve Partizip biçiminden maddeye ulaşır', () => {
  expect(find('Häuser')).toEqual(['Haus'])
  expect(find('gegangen')).toEqual(['gehen'])
  expect(find('gitmek')).toEqual(['gehen'])
})
test('boş arama ve eşleşmeyen arama boş döner', () => {
  expect(find('  ')).toEqual([])
  expect(find('xyz')).toEqual([])
})
test('tam eşleşmeyi işaretler', () => {
  expect(searchDictionary(dictionary, 'ev').map((h) => h.isExact)).toEqual([true, false])
})
