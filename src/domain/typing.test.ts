import { describe, expect, test } from 'vitest'
import { analyzeTyping } from './typing'

const kinds = (input: string, expected: string) => analyzeTyping(input, expected).issues.map((i) => i.kind)
const messages = (input: string, expected: string) => analyzeTyping(input, expected).issues.map((i) => i.message).join('\n')

describe('analyzeTyping', () => {
  test('doğru yanıtı, sondaki noktalama ve fazla boşlukla da kabul eder', () => {
    expect(analyzeTyping('  der  Tisch ', 'der Tisch').verdict).toBe('exact')
    expect(analyzeTyping('Ich komme aus Ankara', 'Ich komme aus Ankara.').verdict).toBe('exact')
  })
  test('eksik harfi konumuyla söyler', () => {
    expect(messages('dr', 'der')).toContain("'d_r' -> 'e' eksik")
  })
  test('fazla harfi söyler', () => {
    expect(kinds('Tissch', 'Tisch')).toEqual(['extra'])
    expect(messages('Tissch', 'Tisch')).toContain("'s' fazla")
  })
  test('yer değiştiren harfleri tek hata sayar', () => {
    expect(kinds('Tsich', 'Tisch')).toEqual(['swap'])
  })
  test('yanlış harfi söyler', () => {
    expect(messages('Tosch', 'Tisch')).toContain("'o' yerine 'i'")
  })
  test('büyük harf kuralını açıklar', () => {
    expect(kinds('tisch', 'Tisch')).toEqual(['case'])
    expect(messages('tisch', 'Tisch')).toContain("'tisch' yerine 'Tisch'")
    expect(kinds('Gehen', 'gehen')).toEqual(['case'])
    expect(messages('Gehen', 'gehen')).toContain('Küçük harf')
  })
  test('Umlaut hatasını ayrı tanır', () => {
    expect(messages('schon', 'schön')).toContain("'o' yerine 'ö'")
    expect(kinds('schoen', 'schön')).toEqual(['umlaut'])
    expect(kinds('schön', 'schon')).toEqual(['umlaut'])
  })
  test('ß hatasını ayrı tanır', () => {
    expect(kinds('Strasse', 'Straße')).toEqual(['eszett'])
  })
  test('yanlış ve eksik artikeli ayırır', () => {
    expect(kinds('die Tisch', 'der Tisch')).toEqual(['article'])
    expect(analyzeTyping('die Tisch', 'der Tisch').verdict).toBe('wrong')
    expect(kinds('Tisch', 'der Tisch')).toEqual(['articleMissing'])
    expect(kinds('das tisch', 'der Tisch')).toEqual(['article', 'case'])
  })
  test('bambaşka kelimede harf listesi yerine doğrusunu gösterir', () => {
    const result = analyzeTyping('Lampe', 'Fenster')
    expect(result.verdict).toBe('wrong')
    expect(result.issues.map((i) => i.kind)).toEqual(['different'])
    expect(analyzeTyping('', 'Tisch').issues[0]?.message).toContain('Boş')
  })
  test('birden çok kabul edilen yanıttan en yakınını seçer', () => {
    expect(analyzeTyping('Grüß Gott', ['Guten Tag', 'Grüß Gott']).verdict).toBe('exact')
    expect(analyzeTyping('Grüs Gott', ['Guten Tag', 'Grüß Gott']).expected).toBe('Grüß Gott')
  })
  test('diff parçaları kullanıcının yazdığını geri kurar', () => {
    const { diff } = analyzeTyping('Tischh', 'Tisch')
    expect(diff.filter((d) => d.type !== 'missing').map((d) => d.text).join('')).toBe('Tischh')
  })
})
