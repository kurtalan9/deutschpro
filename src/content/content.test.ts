import { describe, expect, test } from 'vitest'
import { hintFor } from '../domain/articles'
import { findWords, ITEMS, LESSONS, lookupWord, READINGS, UNITS } from './index'
import { LESSON_KEYWORDS } from './lesson-keywords'
import { lessonSchema, readingSchema, unitSchema } from './schema'
import { SPEAKER_GENDER, speakersOf } from './speakers'

/** Özel adlar sözlükte aranmaz. Yeni bir ad gerekiyorsa buraya ekle. */
const PROPER = new Set(('Lena Deniz Tom Eva Peter Anna Ali Ayşe Mehmet Elif Can Paul Maria Lukas Mia Jonas Emma Felix Sofia Leon Selin Emre Zeynep Murat Karin Julia Max Nina '
  + 'Koch Wagner Müller Schmidt Yılmaz Weber Becker Fischer Hoffmann Demir Kaya Meyer '
  + 'Hamburg Köln Berlin München Wien Bremen Bonn Frankfurt Stuttgart Dresden Leipzig Zürich Izmir Istanbul Ankara Antalya Deutschland Österreich Europa').split(' '))
const tokens = (text: string) => text.match(/[\p{L}\d]+(?:[-'][\p{L}\d]+)*/gu) ?? []
const duplicates = (list: readonly string[]) => [...new Set(list.filter((x, i) => list.indexOf(x) !== i))]
const sorted = (list: readonly string[]) => list.map((x) => x.toLowerCase()).sort()

describe.each(UNITS.map((u) => [u.id, u] as const))('ünite %s', (_, unit) => {
  test('şemaya uyar', () => { expect(unitSchema.safeParse(unit).error?.issues ?? []).toEqual([]) })
  test('alternatif cümleler aynı bloklardan oluşur', () => {
    const bad = unit.satz.filter((s) => (s.alt ?? []).some((alt) => sorted(alt).join('|') !== sorted(s.words).join('|')))
    expect(bad.map((s) => s.tr)).toEqual([])
  })
  test('gramer bağlantıları var', () => {
    expect(unit.grammar.filter((id) => !LESSONS.some((l) => l.id === id))).toEqual([])
  })
})

describe('bütün içerik', () => {
  test('kimlikler benzersiz', () => {
    expect(duplicates(ITEMS.map((i) => i.id))).toEqual([])
    expect(duplicates([...READINGS, ...LESSONS].map((x) => x.id))).toEqual([])
  })
  test('güçlü son ek kuralları ihlal edilmez', () => {
    const bad = ITEMS.flatMap((i) => {
      if (i.kind !== 'noun' || i.pluralOnly) return []
      const match = hintFor(i.de, i.article)
      return match && !match.follows && match.hint.strength === 'güçlü' ? [`${i.article} ${i.de}`] : []
    })
    expect(bad.filter((x) => !['der Kuchen', 'der Sprung'].includes(x))).toEqual([])
  })
  test('sözlük her maddeyi kendi adıyla bulur', () => {
    const bad = ITEMS.filter((i) => { const { items, exactCount } = findWords(i.de); return !items.slice(0, exactCount).some((x) => x.id === i.id) })
    expect(bad.map((i) => i.de)).toEqual([])
  })
  test('sözlük çekimli biçimi ve küçük kelimeyi tanır', () => {
    expect(findWords('fährst').items[0]?.de).toBe('fahren')
    expect(findWords('dem').note).toContain('Dativ')
  })
  test('Koç anahtar kelimeleri var olan derslere bağlı', () => {
    expect(Object.keys(LESSON_KEYWORDS).filter((id) => !LESSONS.some((l) => l.id === id))).toEqual([])
  })
  test('gramer dersleri şemaya uyar', () => {
    expect(LESSONS.flatMap((l) => lessonSchema.safeParse(l).error?.issues.map((i) => `${l.id}: ${i.path.join('.')} ${i.message}`) ?? [])).toEqual([])
  })
})

describe.each(READINGS.map((r) => [r.id, r] as const))('okuma %s', (_, reading) => {
  test('şemaya uyar ve ünitesi var', () => {
    expect(readingSchema.safeParse(reading).error?.issues ?? []).toEqual([])
    expect(UNITS.some((u) => u.id === reading.unit)).toBe(true)
  })
  test('her konuşmacının sesi tanımlı', () => {
    const names = reading.lines.flatMap((l) => (l.who ? [l.who] : []))
    expect(names.filter((name) => !SPEAKER_GENDER[name])).toEqual([])
    expect(speakersOf(reading).size).toBe(new Set(names).size)
  })
  test('dokunulan her kelimenin karşılığı var', () => {
    const missing = reading.lines.flatMap((l) => tokens(l.de)
      .filter((t) => !/^\d/.test(t) && !PROPER.has(t) && !lookupWord(t, reading.gloss, l.de)))
    expect([...new Set(missing)]).toEqual([])
  })
})
