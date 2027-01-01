/** Kural tabanlı öğrenme koçu. Yapay zekâ ve internet kullanmaz; yalnızca ilerleme özetini ve ders içeriğini okur. */
import { EXTRA_PENDING, explainReply, planReply, teachReply, toolReply, weekReport } from './coach-extra'
import { detectStatusIntent, type Intent, parseWordQuestion, quizKindOf } from './coach-intent'
import { type CoachLink, type CoachReply, type CoachSection, type CoachSnapshot, type CoachTools, type LessonFact, type ReadingFact, reply, type UnitFact } from './coach-reply'
import { fold } from './dictionary'
import type { WeakKind } from './stats'

export type * from './coach-reply'

const MAX_ITEMS = 5
const MAX_WORDS = 3
/** Ders kelimesi bulunduğunda geniş sözlükten eklenen en çok madde */
const MAX_EXTRA = 2
const MIN_ANSWERS_TO_JUDGE = 5
const KIND_NAME: Record<WeakKind, string> = { vocab: 'kelime', article: 'artikel', grammar: 'gramer' }

const capped = (items: CoachSection['items']): CoachSection['items'] =>
  items.length > MAX_ITEMS ? [...items.slice(0, MAX_ITEMS), { label: `ve ${items.length - MAX_ITEMS} tane daha` }] : items

const lessonItem = (l: ReadingFact) => ({ label: l.title, to: `/gramer/${l.id}` })
const readingItem = (r: ReadingFact) => ({ label: r.title, to: `/okuma/${r.id}` })
const unitName = (u: UnitFact) => `${u.level} ünite ${u.no}: ${u.title}`
const currentUnit = (s: CoachSnapshot) => s.units.find((u) => u.state !== 'done')
const continueLink = (u: UnitFact): CoachLink => ({ label: u.seen > 0 ? 'Üniteye devam et' : 'Üniteye başla', to: `/unite/${u.id}/kartlar` })
const cardsLink: CoachLink = { label: 'Kartları tekrar et', to: '/seans/kartlar' }
const weakLink: CoachLink = { label: 'Zayıf noktaları çalış', to: '/seans/zayif' }
const hasStarted = (s: CoachSnapshot) => s.units.some((u) => u.state !== 'new')

const STOP_WORDS = new Set(('ne zaman nasil nedir neden niye nicin nerede hangi kac kim mi mu demek bana bir bu su ve ile icin gibi '
  + 'anlat acikla goster ogret kullanilir kullanirim kullaniriz kullanilmaz kural kurali kurallari konu konusu ders dersi gramer cumle cumlede hakkinda bilgi ver lutfen almanca almancada cok var').split(' '))
const wordsIn = (text: string) => fold(text).match(/[\p{L}\d]+/gu) ?? []
const MIN_PREFIX = 4
const extendsWord = (long: string, short: string) => short.length >= MIN_PREFIX && long.startsWith(short)

/** Sorudaki kelimelere en uygun gramer dersi */
export function findLesson(question: string, lessons: readonly LessonFact[]): LessonFact | null {
  const asked = wordsIn(question).filter((w) => w.length > 1 && !STOP_WORDS.has(w))
  const scored = lessons.map((lesson) => {
    const titles = wordsIn(`${lesson.title} ${lesson.titleDe}`).filter((w) => !STOP_WORDS.has(w))
    const known = [...titles, ...wordsIn(lesson.keywords).filter((w) => !STOP_WORDS.has(w))]
    // "dativi" -> "dativ" her yerde; kısaltılmış yazım ("olumsuz" -> "olumsuzluk") yalnız başlıkta geçerli.
    const isClose = (w: string) => known.some((k) => extendsWord(w, k)) || titles.some((t) => extendsWord(t, w))
    const score = asked.reduce((sum, w) => sum + (known.includes(w) ? 3 : isClose(w) ? 2 : 0), 0)
    return { lesson, score }
  })
  const top = scored.reduce<{ lesson: LessonFact; score: number } | null>((x, y) => (y.score > (x?.score ?? 0) ? y : x), null)
  return top?.lesson ?? null
}

function today(s: CoachSnapshot): CoachReply {
  const unit = currentUnit(s)
  const skipped = s.lessons.find((l) => l.isSkipped)
  const remaining = s.dailyGoal - s.todayAnswers
  const steps = [
    ...(s.dueCount > 0 ? [{ label: `${s.dueCount} kartı tekrar et`, to: cardsLink.to }] : []),
    ...(skipped ? [{ label: `Atladığın dersi çalış: ${skipped.title}`, to: `/gramer/${skipped.id}` }] : []),
    ...(unit ? [{ label: `${unitName(unit)} (${unit.seen}/${unit.total} kart)`, to: continueLink(unit).to }] : []),
    ...(s.weak.length > 0 ? [{ label: `${s.weak.length} zayıf noktanı çalış`, to: weakLink.to }] : []),
  ]
  const text = [
    remaining > 0 ? `Günlük hedefine ${remaining} yanıt kaldı.` : 'Bugünkü hedefini zaten tamamladın.',
    steps.length > 0 ? 'Bugün için önerim, bu sırayla:' : 'Bütün üniteler bitti ve bekleyen kartın yok. Bir metni yeniden okuyabilir ya da gölgeleme yapabilirsin.',
  ]
  const first = steps[0]
  return reply('today', text, first ? [{ label: 'İlk adıma başla', to: first.to }] : [{ label: 'Okumaya git', to: '/okuma' }], [{ title: 'Plan', items: steps }])
}

function missingSections(s: CoachSnapshot): CoachSection[] {
  const open = s.units.filter((u) => u.state === 'started')
  const untouched = s.units.filter((u) => u.state === 'new')
  return [
    { title: 'Atladığın gramer dersleri', items: capped(s.lessons.filter((l) => l.isSkipped).map(lessonItem)) },
    { title: 'Atladığın okumalar', items: capped(s.readings.filter((r) => r.isSkipped).map(readingItem)) },
    { title: 'Yarım kalan üniteler', items: capped(open.map((u) => ({ label: `${unitName(u)} (${u.total - u.seen} kart kaldı)`, to: `/unite/${u.id}` }))) },
    { title: 'Henüz başlamadıkların', items: capped(untouched.map((u) => ({ label: unitName(u), to: `/unite/${u.id}` }))) },
  ]
}

function missing(s: CoachSnapshot): CoachReply {
  const unit = currentUnit(s)
  const left = s.units.filter((u) => u.state !== 'done').length
  const skipped = s.lessons.filter((l) => l.isSkipped).length + s.readings.filter((r) => r.isSkipped).length
  const text = [
    left > 0 ? `${s.units.length} ünitenin ${left} tanesi daha bitmedi.` : 'Bütün üniteleri bitirdin.',
    skipped > 0 ? `Bitirdiğin ünitelerde ${skipped} ders ya da okuma atlanmış. Önce bunları kapat.` : 'Bitirdiğin ünitelerde atladığın ders ya da okuma yok.',
    ...(s.dueCount > 0 ? [`Ayrıca ${s.dueCount} kart tekrar bekliyor.`] : []),
  ]
  return reply('missing', text, [...(s.dueCount > 0 ? [cardsLink] : []), ...(unit ? [continueLink(unit)] : [])], missingSections(s))
}

function doneSections(s: CoachSnapshot): CoachSection[] {
  return [
    { title: 'Bitirdiğin üniteler', items: capped(s.units.filter((u) => u.state === 'done').map((u) => ({ label: unitName(u), to: `/unite/${u.id}` }))) },
    { title: 'Bitirdiğin dersler', items: capped(s.lessons.filter((l) => l.isDone).map(lessonItem)) },
    { title: 'Okuduğun metinler', items: capped(s.readings.filter((r) => r.isDone).map(readingItem)) },
  ]
}

function done(s: CoachSnapshot): CoachReply {
  const unit = currentUnit(s)
  const next = unit ? [continueLink(unit)] : []
  const count = (list: readonly ReadingFact[]) => list.filter((x) => x.isDone).length
  const finished = s.units.filter((u) => u.state === 'done').length
  if (!hasStarted(s) && count(s.lessons) + count(s.readings) + s.cardCount === 0) return reply('done', ['Henüz kayıtlı bir çalışman yok. İlk üniteyle başlayalım.'], next)
  return reply('done', [
    `${finished} ünite, ${count(s.lessons)} gramer dersi ve ${count(s.readings)} okuma bitirdin. Bugün ${s.todayAnswers} yanıt verdin.`,
    `Havuzunda ${s.cardCount} kart var; ${s.matureCount} tanesi kalıcı belleğe yerleşti.`,
    ...(unit && unit.seen > 0 ? [`Şu an ${unitName(unit)} içindesin: ${unit.seen}/${unit.total} kart.`] : []),
  ], next, doneSections(s))
}

const overview = (s: CoachSnapshot): CoachReply => reply('overview', [
  `Tahminî hazır oluşun A1 için %${s.readiness.A1}, A2 için %${s.readiness.A2}. Bu resmî bir sınav sonucu değildir.`,
  ...done(s).text, ...missing(s).text.slice(0, 2),
], missing(s).links, [...doneSections(s), ...missingSections(s).slice(0, 3)])

function weak(s: CoachSnapshot): CoachReply {
  const rated = (['vocab', 'article', 'grammar'] as const).flatMap((kind) => {
    const { right, wrong } = s.accuracy[kind]
    return right + wrong >= MIN_ANSWERS_TO_JUDGE ? [{ kind, wrong, percent: Math.round((right / (right + wrong)) * 100) }] : []
  }).sort((x, y) => x.percent - y.percent)
  const worst = rated[0]
  const text = [
    worst && worst.wrong > 0
      ? `Son 30 günde en çok ${KIND_NAME[worst.kind]} sorularında zorlandın: doğru oranın %${worst.percent}.`
      : 'Son 30 günde öne çıkan bir zayıf alan görünmüyor. Daha çok soru yanıtladıkça burası netleşir.',
    ...(s.leechCount > 0 ? [`${s.leechCount} kartı tekrar tekrar unutuyorsun. Onları ayrı çalış.`] : []),
  ]
  const links = [
    ...(s.weak.length > 0 ? [weakLink] : []),
    ...(worst?.kind === 'article' && worst.wrong > 0 ? [{ label: 'Artikel antrenörü', to: '/artikel' }] : []),
    ...(s.leechCount > 0 ? [{ label: 'Zorlananları çalış', to: '/seans/leech' }] : []),
  ]
  return reply('weak', text, links, [
    { title: 'Doğru yanıt oranın', items: rated.map((r) => ({ label: `${KIND_NAME[r.kind]}: %${r.percent}` })) },
    { title: 'En çok hata yaptıkların', items: s.weak.slice(0, MAX_ITEMS).map((w) => ({ label: `${w.label} (${KIND_NAME[w.kind]}, ${w.wrong} hata)` })) },
  ])
}

function practice(s: CoachSnapshot): CoachReply {
  const unit = currentUnit(s)
  if (!hasStarted(s)) return reply('practice', ['Soru sorabilmem için önce birkaç kart görmen gerekiyor.'], unit ? [continueLink(unit)] : [])
  return { ...reply('practice', ['Gördüğün kelimelerden 5 soru soruyorum. Bilmiyorsan "bilmiyorum", çıkmak için "bitir" yaz.'], [
    { label: '10 dakikalık karma seans', to: '/seans/karma?dk=10' }, ...(s.weak.length > 0 ? [weakLink] : []), { label: 'Artikel antrenörü', to: '/artikel' },
  ]), quiz: 'vocab' }
}

const streakReply = (s: CoachSnapshot): CoachReply => reply('streak', [
  s.streakDays > 0 ? `${s.streakDays} gündür aralıksız çalışıyorsun.` : 'Şu an süren bir serin yok. Bugün bir soru yanıtlarsan başlar.',
  s.todayAnswers >= s.dailyGoal ? 'Bugünkü hedefini tamamladın.' : `Bugün ${s.todayAnswers}/${s.dailyGoal} yanıt verdin.`,
])

const HELP = ['İlerlemene bakıp neyi bitirdiğini, neyi atladığını ve nerede zorlandığını söyler, burada sana soru sorarım. Kelime, gramer, fiil çekimi, sayı ve saat de sorabilirsin.']
const EXAMPLES: CoachSection = { title: 'Şunları yazabilirsin', items: ['Bana soru sor', 'Artikel sor', 'Perfekt sor', 'Haftalık raporum', '60 günde A1 bitirmek istiyorum', 'Hatalarımı açıkla', 'Yeni kelime öğret',
  'gehen çekimi', 'Termin ile örnek cümle', 'randevu almancası ne?', 'Dativ ne zaman kullanılır?', 'Saat 14:30 almanca'].map((label) => ({ label })) }
const LIMITS = 'Hazır kurallarla çalışıyorum; serbest sohbet edemem ve yazdığın cümleyi düzeltemem.'

function lessonReply(lesson: LessonFact): CoachReply {
  return { ...reply('lesson', [`${lesson.title}. ${lesson.summary}`, lesson.isDone ? 'Bu dersin sınavını bitirmiştin; tekrar bakabilirsin.' : 'Bu dersin sınavını henüz bitirmedin.'],
    [{ label: 'Dersi aç', to: `/gramer/${lesson.id}` }, { label: 'Mini sınav', to: `/gramer/${lesson.id}/sinav` }]), lessonId: lesson.id }
}

/** Türkçe ilgi eki: "evin" -> "ev", "kadının" -> "kadın", "arabanın" -> "araba". Önce kelimenin kendisi denenir. */
function termCandidates(term: string): string[] {
  const plain = term.replace(/['’]\p{L}+$/u, '')
  return [...new Set([plain, plain.replace(/(?<=\p{L}{2})[iıuü]n$/u, ''), plain.replace(/(?<=\p{L}{2})n[iıuü]n$/u, '')])]
}

function wordReply(term: string, s: CoachSnapshot, tools: CoachTools): CoachReply | null {
  for (const candidate of termCandidates(term)) {
    const { exact, note } = tools.findWords(candidate)
    const extra = tools.findExtra(candidate)
    if (exact.length === 0 && extra.length === 0 && !note) continue
    const lesson = findLesson(candidate, s.lessons)
    return {
      ...reply('word', note ? [`${candidate}: ${note}`] : [], lesson ? [{ label: `Ders: ${lesson.title}`, to: `/gramer/${lesson.id}` }] : []),
      words: exact.slice(0, MAX_WORDS), extra: extra.slice(0, exact.length > 0 ? MAX_EXTRA : MAX_WORDS),
    }
  }
  return null
}

function unknownWord(term: string, tools: CoachTools): CoachReply {
  const similar = tools.findWords(term).similar.slice(0, MAX_WORDS)
  const pending = tools.isExtraReady ? [] : [EXTRA_PENDING]
  return {
    ...reply('unknown', [similar.length > 0 ? `"${term}" için tam karşılık bulamadım. Yakın olanlar:` : tools.isExtraReady ? `"${term}" bu uygulamanın sözlüğünde yok.` : `"${term}" ders kelimeleri arasında yok.`, ...pending], [{ label: 'Sözlükte ara', to: `/sozluk?q=${encodeURIComponent(term)}` }]),
    words: similar,
  }
}

const STATUS: Partial<Record<Intent, (s: CoachSnapshot) => CoachReply>> = {
  today, missing, done, overview, weak, practice, streak: streakReply,
  greeting: (s) => ({ ...today(s), intent: 'greeting', text: ['Merhaba!', ...today(s).text] }),
  thanks: () => reply('thanks', ['Rica ederim. Viel Erfolg!']),
  help: () => reply('help', [...HELP, LIMITS], [], [EXAMPLES]),
  week: weekReport, explain: explainReply,
}

const MAX_BARE_WORDS = 3
export function askCoach(input: string, snapshot: CoachSnapshot, tools: CoachTools): CoachReply {
  const question = input.trim()
  const special = toolReply(question, tools)
  // "Dativ örnek ver": cümlelerde geçmeyen terim bir gramer konusu olabilir.
  const topic = special?.intent === 'example' && !special.sentences ? findLesson(question, snapshot.lessons) : null
  if (topic) return lessonReply(topic)
  if (special) return special
  const term = parseWordQuestion(question)
  if (term) {
    const lesson = findLesson(term, snapshot.lessons)
    return wordReply(term, snapshot, tools) ?? (lesson ? lessonReply(lesson) : unknownWord(term, tools))
  }
  const intent = detectStatusIntent(question)
  if (intent === 'plan') return planReply(question, snapshot) ?? today(snapshot)
  if (intent === 'teach') return teachReply(tools)
  const quiz = quizKindOf(question)
  if (intent === 'practice' && quiz && hasStarted(snapshot)) return { ...practice(snapshot), quiz }
  const answer = intent && STATUS[intent]
  if (answer) return answer(snapshot)
  const bare = question.replace(/[?!.]+$/, '').trim()
  const word = bare && bare.split(/\s+/).length <= MAX_BARE_WORDS ? wordReply(bare, snapshot, tools) : null
  if (word) return word
  const lesson = findLesson(question, snapshot.lessons)
  return lesson ? lessonReply(lesson) : reply('unknown', ['Bunu anlayamadım.', ...HELP, LIMITS])
}
