import { expect, test } from 'vitest'
import { spellNumber, spellTime } from './german-number'

test.each([
  [0, 'null'], [1, 'eins'], [16, 'sechzehn'], [17, 'siebzehn'], [21, 'einundzwanzig'], [30, 'dreißig'], [66, 'sechsundsechzig'], [100, 'einhundert'],
  [101, 'einhunderteins'], [347, 'dreihundertsiebenundvierzig'], [1000, 'eintausend'], [2027, 'zweitausendsiebenundzwanzig'],
  [21_000, 'einundzwanzigtausend'], [101_000, 'einhunderteintausend'],
])('%i -> %s', (n, text) => { expect(spellNumber(n)).toBe(text) })
test('aralık dışı', () => { expect(spellNumber(1_000_000)).toBeNull(); expect(spellNumber(1.5)).toBeNull() })
test.each([
  [14, 30, 'vierzehn Uhr dreißig', 'halb drei'], [1, 0, 'ein Uhr', 'ein Uhr'], [12, 45, 'zwölf Uhr fünfundvierzig', 'Viertel vor eins'],
  [7, 15, 'sieben Uhr fünfzehn', 'Viertel nach sieben'], [0, 5, 'null Uhr fünf', null], [13, 0, 'dreizehn Uhr', 'ein Uhr'],
])('%i:%i', (h, m, official, spoken) => { expect(spellTime(h, m)).toEqual({ official, spoken }) })
test('geçersiz saat', () => { expect(spellTime(25, 0)).toBeNull() })
