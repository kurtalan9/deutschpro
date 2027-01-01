import { expect, test } from 'vitest'
import { a, n, v, w } from '../content/build'
import { askCoach, type CoachSnapshot, type CoachTools, findLesson } from './coach'
import { buildDictionary, searchDictionary } from './dictionary'

const dictionary = buildDictionary([
  n('das', 'Haus', 'Häuser', 'ev', 'Das [Haus] ist alt.', '…'),
  n('der', 'Termin', 'Termine', 'randevu', 'Der [Termin] ist heute.', '…'),
  v('vergessen', 'vergisst', 'hat vergessen', 'unutmak', 'Ich [vergesse] das.', '…'),
  a('groß', 'büyük', 'Es ist [groß].', '…'),
  n('die', 'Frau', 'Frauen', 'kadın', 'Die [Frau] ist nett.', '…'),
  n('das', 'Auto', 'Autos', 'araba', 'Das [Auto] ist neu.', '…'),
  v('helfen', 'hilft', 'hat geholfen', 'yardım etmek', 'Ich [helfe] dir.', '…'),
  w('weil', 'çünkü', '…, [weil] ich müde bin.', '…'),
])
const tools: CoachTools = {
  findWords: (term) => {
    const hits = searchDictionary(dictionary, term)
    return { exact: hits.filter((h) => h.isExact).map((h) => h.item), similar: hits.filter((h) => !h.isExact).map((h) => h.item), note: term === 'mein' ? 'benim' : null }
  },
}
const snapshot: CoachSnapshot = {
  units: [
    { id: 'a1-01', title: 'Tanışma', level: 'A1', no: 1, seen: 50, total: 50, state: 'done' },
    { id: 'a1-02', title: 'Aile', level: 'A1', no: 2, seen: 10, total: 50, state: 'started' },
    { id: 'a1-03', title: 'Yemek', level: 'A1', no: 3, seen: 0, total: 50, state: 'new' },
  ],
  lessons: [
    { id: 'g-dativ', title: 'Dativ: -e hali', titleDe: 'Der Dativ', summary: 'Kime sorusunun yanıtı.', keywords: 'senin', isDone: false, isSkipped: true },
    { id: 'g-perfekt', title: 'Geçmiş zaman: Perfekt', titleDe: 'Das Perfekt', summary: 'Geçmiş anlatılır.', keywords: '', isDone: true, isSkipped: false },
    { id: 'g-weil-dass', title: 'Yan cümle: weil ve dass', titleDe: 'Nebensätze', summary: 'Yan cümle kurar.', keywords: 'çünkü', isDone: false, isSkipped: false },
  ],
  readings: [{ id: 'r-a1-01', title: 'Kursta', isDone: false, isSkipped: true }],
  dueCount: 12, leechCount: 0, cardCount: 80, matureCount: 5,
  weak: [{ kind: 'article', label: 'das Haus', wrong: 4 }],
  accuracy: { vocab: { right: 9, wrong: 1 }, article: { right: 5, wrong: 5 }, grammar: { right: 0, wrong: 0 } },
  streakDays: 3, todayAnswers: 10, dailyGoal: 30, readiness: { A1: 20, A2: 0 },
}
const ask = (text: string, change: Partial<CoachSnapshot> = {}) => askCoach(text, { ...snapshot, ...change }, tools)
const all = (text: string, change?: Partial<CoachSnapshot>) => JSON.stringify(ask(text, change))

test.each([
  ['Eksiklerim neler?', 'missing'], ['yapmadığım şeyler', 'missing'], ['Neler yaptım?', 'done'], ['bugün ne yaptım', 'done'],
  ['yaptığım ve yapmadığım şeyleri göster', 'overview'], ['Durumum nasıl?', 'overview'], ['Sınava hazır mıyım?', 'overview'],
  ['En çok nerede hata yapıyorum?', 'weak'], ['yaptığım hatalar', 'weak'], ['Bugün ne çalışayım?', 'today'], ['ne yapmalıyım', 'today'],
  ['Bana soru sor', 'practice'], ['serim kaç gün', 'streak'], ['Merhaba', 'greeting'], ['teşekkürler', 'thanks'], ['neler yapabilirsin', 'help'],
  ['Haus ne demek?', 'word'], ['ev almancası ne', 'word'], ['evin almancası', 'word'], ["Haus'un artikeli ne?", 'word'], ['Almancada randevu nasıl denir', 'word'],
  ['unutmak almancada ne demek', 'word'], ['Termin', 'word'], ['mein ne demek', 'word'],
  ['Dativ nedir?', 'lesson'], ['geçmiş zamanı anlat', 'lesson'], ['dativi ne zaman kullanırım', 'lesson'],
  ['Termin artikel ne', 'word'], ['Termin hangi artikel', 'word'], ['Termin der mi die mi', 'word'], ['Haus der mi die mi das mı?', 'word'],
  ['ev ne demek almanca', 'word'], ['ev almanca ne', 'word'], ['almancada ev ne', 'word'], ['yardım etmek', 'word'],
  ['eksiğim ne', 'missing'], ['hangi derslerde eksiğim var', 'missing'], ['ne kadar ilerledim', 'overview'], ['yardım', 'help'], ['yardım eder misin?', 'help'],
  ['nerede kaldım', 'today'], ['kaç kartım var', 'today'], ['tekrar edecek ne var', 'today'], ['ne tekrar etmeliyim', 'today'],
  ['seni seviyorum nasıl denir', 'unknown'], ['asdf qwer', 'unknown'], ['', 'unknown'],
])('"%s" -> %s', (text, intent) => { expect(ask(text).intent).toBe(intent) })

test('kelime yanıtı maddeyi ve ilgili dersi verir', () => {
  expect(ask('groß ne demek').words?.[0]?.de).toBe('groß')
  const reply = ask('weil ne demek')
  expect(reply.words?.map((x) => x.de)).toEqual(['weil'])
  expect(reply.links.map((l) => l.to)).toContain('/gramer/g-weil-dass')
})
test('ilgi eki kelimenin kendi n harfini yemez', () => {
  expect(ask('kadının almancası').words?.[0]?.de).toBe('Frau')
  expect(ask('arabanın almancası').words?.[0]?.de).toBe('Auto')
})
test('genel kelime "cümle" asıl konuyu gölgelemez', () => {
  const lesson = { titleDe: '', summary: '', isDone: false, isSkipped: false }
  const lessons = [{ ...lesson, id: 'g-v2', title: 'Soru', keywords: 'cümle sırası' }, { ...lesson, id: 'g-nicht', title: 'Olumsuzluk', keywords: 'olumsuz' }]
  expect(findLesson('olumsuz cümle nasıl kurulur', lessons)?.id).toBe('g-nicht')
})
test('eksikler atlanan dersi, okumayı ve kalan üniteyi gösterir', () => {
  const reply = all('eksiklerim')
  expect(reply).toContain('/gramer/g-dativ')
  expect(reply).toContain('/okuma/r-a1-01')
  expect(reply).toContain('/unite/a1-02')
  expect(reply).not.toContain('g-perfekt')
})
test('yapılanlar bitmemiş üniteyi bitmiş saymaz', () => {
  const reply = all('neler yaptım')
  expect(reply).toContain('Tanışma')
  expect(reply).toContain('/gramer/g-perfekt')
  expect(reply).not.toContain('Yemek')
})
test('en zayıf alanı doğruluk oranından bulur, verisiz alanı yorumlamaz', () => {
  const reply = all('nerede zorlanıyorum')
  expect(reply).toContain('artikel')
  expect(reply).toContain('%50')
  expect(reply).not.toContain('NaN')
})
test('hiç veri yokken yönlendirir', () => {
  const empty: Partial<CoachSnapshot> = {
    units: snapshot.units.map((u) => ({ ...u, seen: 0, state: 'new' as const })), lessons: [], readings: [], dueCount: 0, cardCount: 0, matureCount: 0, weak: [],
    accuracy: { vocab: { right: 0, wrong: 0 }, article: { right: 0, wrong: 0 }, grammar: { right: 0, wrong: 0 } }, streakDays: 0, todayAnswers: 0,
  }
  expect(ask('bugün ne çalışayım', empty).links[0]?.to).toBe('/unite/a1-01/kartlar')
  expect(all('hatalarım', empty)).not.toContain('NaN')
  expect(all('neler yaptım', empty)).toContain('Henüz')
})
test('ders bulucu soru kelimelerine takılmaz', () => {
  expect(findLesson('ne zaman nasıl', snapshot.lessons)).toBeNull()
  expect(findLesson('perfekti anlat', snapshot.lessons)?.id).toBe('g-perfekt')
})
