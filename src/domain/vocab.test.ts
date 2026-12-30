import { expect, test } from 'vitest'
import { n, v } from '../content/build'
import { articleOutcome, checkWord, pickDistractors } from './vocab'

const start = v('beginnen', 'beginnt', 'hat begonnen', 'başlamak', '[Beginnen] wir?', '…')
const start2 = v('anfangen', 'fängt an', 'hat angefangen', 'başlamak', 'Wir [anfangen].', '…')
const table = n('der', 'Tisch', 'Tische', 'masa', 'Der [Tisch].', '…')

test('eş anlamlı kelimeyi düz yanlış saymaz, arananı söyler', () => {
  const result = checkWord('anfangen', start, [start, start2, table])
  expect(result.verdict).toBe('near')
  expect(result.issues[0]?.message).toContain('beginnen')
  expect(checkWord('Tisch', start, [start, start2, table]).verdict).toBe('wrong')
})
test('isim artikeliyle beklenir', () => {
  expect(checkWord('der Tisch', table, []).verdict).toBe('exact')
  expect(checkWord('Tisch', table, []).issues[0]?.kind).toBe('articleMissing')
})
test('çeldiriciler aynı anlamı taşımaz', () => {
  expect(pickDistractors(start, [start, start2, table], 3).map((x) => x.id)).toEqual([table.id])
})

test('artikel yalnız anlaşılabildiği yanıtta değerlendirilir', () => {
  const item = n('der', 'Tisch', 'Tische', 'masa', 'Der [Tisch] ist neu.', 'Masa yeni.')
  const outcome = (input: string) => articleOutcome(input, checkWord(input, item, [item]))
  expect(outcome('der Tisch')).toBe(true)
  expect(outcome('der Tich')).toBe(true)
  expect(outcome('die Tisch')).toBe(false)
  expect(outcome('Tisch')).toBe(false)
  expect(outcome('die Lampe')).toBeNull()
  expect(outcome('xyz')).toBeNull()
  expect(outcome('ein Tisch')).toBeNull()
})
