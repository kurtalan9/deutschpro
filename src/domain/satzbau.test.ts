import { describe, expect, test } from 'vitest'
import { checkSatz, type SatzExercise, selectRule } from './satzbau'

const v2: SatzExercise = {
  id: 'x', tr: 'Yarın Berlin\'e gidiyorum.', words: ['Morgen', 'fahre', 'ich', 'nach Berlin'], end: '.',
  rules: [{ id: 'v2', at: 1 }], alt: [['Ich', 'fahre', 'morgen', 'nach Berlin']],
}
const perfekt: SatzExercise = {
  id: 'y', tr: 'Dün kitap okudum.', words: ['Gestern', 'habe', 'ich', 'ein Buch', 'gelesen'], end: '.',
  rules: [{ id: 'v2', at: 1 }, { id: 'perfekt', at: 4 }],
}
const weil: SatzExercise = {
  id: 'z', tr: '...', words: ['Ich', 'bleibe', 'zu Hause,', 'weil', 'ich', 'krank', 'bin'], end: '.',
  rules: [{ id: 'subordinate', at: 6 }],
}

describe('checkSatz', () => {
  test('doğru sırayı ve alternatifini kabul eder', () => {
    expect(checkSatz(v2.words, v2).correct).toBe(true)
    expect(checkSatz(['Ich', 'fahre', 'morgen', 'nach Berlin'], v2).correct).toBe(true)
  })
  test('V2 hatasında kuralı ve somut yeri açıklar', () => {
    const result = checkSatz(['Morgen', 'ich', 'fahre', 'nach Berlin'], v2)
    expect(result.correct).toBe(false)
    expect(result.ruleId).toBe('v2')
    expect(result.explanation).toContain('"fahre" 2. sırada olmalı; sen 3. sırada')
    expect(result.marks).toEqual([true, false, false, true])
    expect(result.target).toEqual(v2.words)
  })
  test('hangi öğe yanlış yerdeyse onun kuralını seçer', () => {
    expect(selectRule(['Gestern', 'habe', 'ich', 'gelesen', 'ein Buch'], perfekt).id).toBe('perfekt')
    expect(selectRule(['Gestern', 'ich', 'habe', 'ein Buch', 'gelesen'], perfekt).id).toBe('v2')
  })
  test('yan cümlede fiilin sona gitmesi gerektiğini söyler', () => {
    const result = checkSatz(['Ich', 'bleibe', 'zu Hause,', 'weil', 'ich', 'bin', 'krank'], weil)
    expect(result.ruleId).toBe('subordinate')
    expect(result.explanation).toContain('"bin" en sonda')
  })
})
