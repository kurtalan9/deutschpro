import { expect, test } from 'vitest'
import { hintFor } from './articles'

test('en uzun son eki seçer ve istisnayı bildirir', () => {
  expect(hintFor('Freundschaft', 'die')).toMatchObject({ follows: true, hint: { suffix: 'schaft' } })
  expect(hintFor('Zimmer', 'das')).toMatchObject({ follows: false, hint: { suffix: 'er' } })
  expect(hintFor('Mädchen', 'das')).toMatchObject({ follows: true })
  expect(hintFor('Tisch', 'der')).toBeNull()
  expect(hintFor('Ei', 'das')).toBeNull()
})
