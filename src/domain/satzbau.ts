/** Cümle kurma: sıralamayı denetler ve yanlış sıralamaya en uygun kuralı seçer. */

export const SATZ_RULES = {
  v2: { title: 'Fiil ikinci sırada (V2)', text: 'Düz cümlede çekimli fiil her zaman 2. öğedir. Başa zaman ya da yer gelirse özne fiilin arkasına geçer.' },
  yesNo: { title: 'Evet/hayır sorusu', text: 'Soru kelimesi yoksa cümle çekimli fiille başlar, özne hemen arkasından gelir.' },
  wQuestion: { title: 'Soru kelimeli soru', text: 'Soru kelimesi 1. sırada, çekimli fiil 2. sırada, özne 3. sıradadır.' },
  imperative: { title: 'Emir kipi', text: 'Emir cümlesi fiille başlar. "Sie" biçiminde "Sie" fiilden hemen sonra gelir.' },
  separable: { title: 'Ayrılabilen fiil', text: 'Ayrılabilen fiilin çekimli kısmı düz cümlede 2. sırada, evet/hayır sorusunda ve emirde 1. sırada durur; ön eki cümlenin en sonuna gider.' },
  modal: { title: 'Modal fiil ve cümle çerçevesi', text: 'Modal fiil çekimlenir; düz cümlede 2. sıraya, evet/hayır sorusunda 1. sıraya gelir. Asıl fiil mastar halinde en sona gider (Satzklammer).' },
  perfekt: { title: 'Perfekt ve cümle çerçevesi', text: '"haben/sein" çekimlenir; düz cümlede 2. sırada, evet/hayır sorusunda 1. sırada durur. Partizip II cümlenin en sonuna gider (Satzklammer).' },
  passiv: { title: 'Edilgen cümle (Passiv)', text: '"werden" 2. sırada çekimlenir, Partizip II cümlenin en sonuna gider. İşi yapan söylenmez.' },
  subordinate: { title: 'Yan cümlede fiil sonda', text: '"weil, dass, wenn, ob, als" gibi bağlaçlardan sonra çekimli fiil yan cümlenin en sonuna gider.' },
  afterSubordinate: { title: 'Yan cümle başta', text: 'Yan cümle başa gelince tamamı 1. öğe sayılır; ana cümle doğrudan çekimli fiille başlar.' },
  tekamolo: { title: 'TeKaMoLo sırası', text: 'Bilgiler genellikle şu sırayla dizilir: zaman (Te), neden (Ka), tarz (Mo), yer (Lo).' },
  nicht: { title: '"nicht" nerede durur?', text: '"nicht", olumsuzladığı öğenin önünde durur; tüm cümleyi olumsuzluyorsa sona yakındır, ama ayrılan ön ek, mastar ve Partizip II ondan sonra gelir.' },
  dativAkkusativ: { title: 'Dativ, Akkusativ sırası', text: 'İki isim yan yana gelirse önce kişi (Dativ), sonra nesne (Akkusativ) söylenir.' },
  connector: { title: 'Bağlaç ve kelime sırası', text: '"und, aber, oder, denn" sıraya sayılmaz, arkasından normal cümle gelir. "deshalb, dann, trotzdem" ise 1. öğedir ve fiil hemen arkasından gelir.' },
  relative: { title: 'İlgi cümlesi', text: 'İlgi cümlesi anlattığı ismin hemen arkasına gelir ve çekimli fiili en sondadır.' },
} as const

export type SatzRuleId = keyof typeof SATZ_RULES
export interface SatzRuleRef { id: SatzRuleId; /** Kuralın anlattığı öğenin 0 tabanlı sırası */ at: number }
export interface SatzExercise {
  id: string
  tr: string
  words: readonly string[]
  end: '.' | '?' | '!'
  rules: readonly SatzRuleRef[]
  alt?: readonly (readonly string[])[]
}
export interface SatzResult {
  correct: boolean
  target: readonly string[]
  /** Kullanıcının sırasındaki her öğenin yeri doğru mu? */
  marks: boolean[]
  ruleId: SatzRuleId
  title: string
  explanation: string
}

/** Bloklarda baş harf ipucu verilmediği için karşılaştırma harf büyüklüğüne bakmaz. */
const fold = (word: string | undefined) => word?.toLocaleLowerCase('de-DE')
const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && a.every((w, i) => fold(w) === fold(b[i]))
const matches = (a: readonly string[], b: readonly string[]) => a.filter((w, i) => fold(w) === fold(b[i])).length

/** Kuralın odağındaki kelime yanlış yerdeyse o kuralı, yoksa ilk kuralı seçer. */
export function selectRule(order: readonly string[], exercise: SatzExercise): SatzRuleRef {
  const misplaced = exercise.rules.find((rule) => fold(order[rule.at]) !== fold(exercise.words[rule.at]))
  return misplaced ?? exercise.rules[0]!
}

function placeText(index: number, length: number): string {
  if (index === length - 1) return 'en sonda'
  return `${index + 1}. sırada`
}

export function checkSatz(order: readonly string[], exercise: SatzExercise): SatzResult {
  const targets = [exercise.words, ...(exercise.alt ?? [])]
  const exact = targets.find((target) => same(order, target))
  const target = exact ?? targets.reduce((x, y) => (matches(order, y) > matches(order, x) ? y : x))
  const rule = exact ? exercise.rules[0]! : selectRule(order, exercise)
  const { title, text } = SATZ_RULES[rule.id]
  const marks = order.map((word, i) => fold(word) === fold(target[i]))
  if (exact) return { correct: true, target, marks, ruleId: rule.id, title, explanation: text }

  const focus = exercise.words[rule.at]!
  const userAt = order.findIndex((w) => fold(w) === fold(focus))
  const rightAt = target.findIndex((w) => fold(w) === fold(focus))
  const concrete = userAt >= 0 && userAt !== rightAt
    ? ` Bu cümlede "${focus}" ${placeText(rightAt, target.length)} olmalı; sen ${placeText(userAt, order.length)} kullandın.`
    : ''
  return { correct: false, target, marks, ruleId: rule.id, title, explanation: text + concrete }
}

export const sentenceText = (words: readonly string[], end: string) =>
  words.join(' ').replace(/ ,/g, ',') + end
