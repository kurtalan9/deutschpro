import { expect, test } from 'vitest'
import { a, n, v, w } from '../content/build'
import { askCoach, type CoachSnapshot, type CoachTools, findLesson } from './coach'
import { buildDictionary, searchDictionary } from './dictionary'
import { parseExtra, searchExtra } from './extra-words'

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
const extra = parseExtra(JSON.stringify({ words: [['Bewerbung', 'n', 'başvuru', 1, 1, 'die', 'Bewerbungen'], ['Heim', 'n', 'ev, yurt', 1, 0, 'das', 'Heime']], verbs: {} }))
const tools: CoachTools = {
  isExtraReady: true,
  findWords: (term) => {
    const hits = searchDictionary(dictionary, term)
    return { exact: hits.filter((h) => h.isExact).map((h) => h.item), similar: hits.filter((h) => !h.isExact).map((h) => h.item), note: term === 'mein' ? 'benim' : null }
  },
  findExtra: (term) => searchExtra(extra, term).filter((h) => h.isExact).map((h) => h.item),
  conjugate: (term) => (term === 'gehen' ? { head: ['Kişi', 'gehen'], rows: [['ich', 'gehe']] } : null),
  findSentences: (term) => (term === 'Termin' ? [{ de: 'Der Termin ist heute.', tr: 'Randevu bugün.' }] : []),
  newWords: () => extra.words,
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
  week: { activeDays: 4, answers: 100, correct: 80, newCards: 12 }, previousWeek: { activeDays: 2, answers: 60, correct: 30, newCards: 5 },
  newPerDay: 15, now: new Date(2027, 0, 1, 12), streakDays: 3, todayAnswers: 10, dailyGoal: 30, readiness: { A1: 20, A2: 0 },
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
  ['Günde 20 dakika ne çalışayım?', 'today'], ['Bu hafta ne çalışayım?', 'today'], ['bu hafta kaç kart tekrar edeceğim', 'today'], ['bu haftaki hedefim ne', 'streak'],
  ['2 hafta içinde A1 bitirmek istiyorum', 'plan'], ['bir yılda A2 bitirmek istiyorum', 'plan'], ['günde 30 soru çözdüm mü', 'unknown'], ['bu hafta nasıl geçti', 'week'],
  ['Dativ örnek ver', 'lesson'], ['bana örnek ver', 'unknown'],
  ['Haftalık raporum', 'week'], ['bu hafta ne yaptım', 'week'], ['60 günde A1 bitirmek istiyorum', 'plan'], ['A2 ne zaman biter', 'plan'], ['kaç günde bitiririm', 'plan'],
  ['günde 20 kart yaparsam', 'plan'], ['iki ayda A1 tamamlamak istiyorum', 'plan'], ['bugün için plan yap', 'today'], ['Hatalarımı açıkla', 'explain'], ['neden hata yapıyorum', 'explain'],
  ['Yeni kelime öğret', 'teach'], ['artikel sor', 'practice'], ['Perfekt sor', 'practice'], ['gehen çekimi', 'conjugate'], ['gehen fiilini çekimle', 'conjugate'], ['gehen nasıl çekilir?', 'conjugate'],
  ['Termin ile örnek cümle', 'example'], ['Termin cümle içinde kullan', 'example'], ['347 almanca', 'number'], ['saat 14:30 nasıl okunur?', 'number'], ['12.500', 'number'],
  ['başvuru almancası ne', 'word'], ['die Bewerbung', 'word'], ['seni seviyorum nasıl denir', 'unknown'], ['asdf qwer', 'unknown'], ['', 'unknown'],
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

test('geniş sözlük: ders kelimesi yoksa oradan, varsa yanında gelir', () => {
  expect(ask('başvuru almancası ne').extra?.map((x) => x.de)).toEqual(['Bewerbung'])
  const home = ask('ev ne demek')
  expect([home.words?.[0]?.de, home.extra?.[0]?.de]).toEqual(['Haus', 'Heim'])
})
test('haftalık rapor önceki haftayla karşılaştırır', () => {
  expect(all('haftalık rapor')).toContain('40 yanıt fazla')
  expect(all('haftalık rapor')).toContain('%80 doğru')
  const empty = { activeDays: 0, answers: 0, correct: 0, newCards: 0 }
  expect(all('haftalık rapor', { week: empty })).toContain('kayıtlı yanıtın yok')
})
test('plan kalan kartı süreye böler', () => {
  expect(all('30 günde A1 bitirmek istiyorum')).toContain('Günde 3 yeni kartla 30 günde, yaklaşık 31 Ocak 2027')
  expect(all('A1 ne zaman biter')).toContain('Günde 15 yeni kartla 6 günde')
  expect(all('günde 45 kart')).toContain('2 günde')
  expect(all('1 günde bitirmek istiyorum')).toContain('tempo ağır')
  expect(all('3 ayda B2 bitirmek istiyorum')).toContain('yalnız sözlük var')
  expect(all('A2 ne zaman biter')).toContain('hepsini bitirdin')
})
test('hata açıklaması nedeni yazar', () => {
  expect(all('hatalarımı açıkla', { weak: [{ kind: 'article', label: 'das Haus', wrong: 4, tip: 'ezberle' }] })).toContain('das Haus (4 hata): ezberle')
})
test('sınav türü sorudan anlaşılır; hiç başlanmadıysa sınav açılmaz', () => {
  expect([ask('bana soru sor').quiz, ask('artikel sor').quiz, ask('perfekt sor').quiz]).toEqual(['vocab', 'article', 'perfekt'])
  expect(ask('artikel sor', { units: snapshot.units.map((u) => ({ ...u, state: 'new' as const })) }).quiz).toBeUndefined()
})
test('sayı ve saat', () => {
  expect(ask('347 almanca').text).toEqual(['347: dreihundertsiebenundvierzig'])
  expect(ask('saat 14:30 almanca').text[1]).toContain('halb drei')
  expect(ask('saat 5').text).toEqual(['5:00: fünf Uhr'])
  expect(ask('3,5').text).toEqual(['3,5: drei Komma fünf'])
  expect(ask('347,').text).toEqual(['347: dreihundertsiebenundvierzig'])
  expect(ask('saat 25:00').text[0]).toContain('okuyamıyorum')
})
test('gramer yanıtı konuyu sohbette gösterir', () => { expect(ask('Dativ nedir?').lessonId).toBe('g-dativ') })
test('geniş sözlük hazır değilken "yok" demek yerine bunu söyler', () => {
  const early: CoachTools = { ...tools, isExtraReady: false, conjugate: () => null, findExtra: () => [] }
  expect(askCoach('gehen çekimi', snapshot, early).text.join(' ')).toContain('yüklenmedi')
  expect(askCoach('asdf ne demek', snapshot, early).text.join(' ')).toContain('yüklenmedi')
})
