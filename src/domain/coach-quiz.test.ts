import { expect, test } from 'vitest'
import { n, p, v } from '../content/build'
import { answerQuiz, questionOf, type QuizState, startQuiz } from './coach-quiz'

const zeitung = n('die', 'Zeitung', 'Zeitungen', 'gazete', 'Die [Zeitung].', '…')
const tisch = n('der', 'Tisch', 'Tische', 'masa', 'Der [Tisch].', '…')
const gehen = v('gehen', 'geht', 'ist gegangen', 'gitmek', 'Ich [gehe].', '…')
const items = [zeitung, tisch, gehen, p('Hallo!', 'Merhaba!')]
const start = (kind: 'vocab' | 'article' | 'perfekt', pool = items) => startQuiz(kind, pool, () => 0) as QuizState

test('türe uygun madde yoksa başlamaz', () => {
  expect(startQuiz('perfekt', [tisch])).toBeNull()
  expect(start('article').queue.every((i) => i.kind === 'noun')).toBe(true)
  expect(start('perfekt').queue).toEqual([gehen])
})
test('soru yanıtı ele vermez', () => {
  const state = start('article', [zeitung])
  expect(questionOf(state)).toContain('Zeitung')
  expect(questionOf(state)).not.toMatch(/\b(die|der|das) Zeitung/)
  expect(questionOf(start('vocab', [tisch]))).not.toContain('Tisch')
})
test('artikel hatası kuralıyla açıklanır ve soru kuyruğa döner', () => {
  const first = answerQuiz(start('article', [zeitung, tisch]), 'das', items)
  const wrongItem = first.attempt?.key === zeitung.id ? 'die Zeitung' : 'der Tisch'
  expect(first.attempt).toMatchObject({ kind: 'article', ok: false })
  expect(first.lines.join(' ')).toContain(wrongItem)
  expect(first.state?.queue).toHaveLength(2)
  const rule = answerQuiz(start('article', [zeitung]), 'der', items)
  expect(rule.lines.join(' ')).toContain('-ung')
})
test('artikel dışında bir yanıt hata sayılmaz', () => {
  const state = start('article', [tisch])
  const result = answerQuiz(state, 'masa', items)
  expect(result.attempt).toBeUndefined()
  expect(result.state).toEqual(state)
})
test('yazma hatasında harf açıklanır; doğruda biter ve özet verir', () => {
  const wrong = answerQuiz(start('vocab', [tisch]), 'der Tish', items)
  expect(wrong.attempt).toMatchObject({ kind: 'vocab', ok: false })
  expect(wrong.lines.join(' ')).toMatch(/c/)
  const right = answerQuiz(wrong.state as QuizState, 'der Tisch', items)
  expect(right.attempt?.ok).toBe(true)
  expect(right.state).toBeNull()
  expect(right.lines.join(' ')).toContain('0/1')
})
test('Perfekt yardımcı fiiliyle istenir', () => {
  expect(answerQuiz(start('perfekt'), 'ist gegangen', items).attempt?.ok).toBe(true)
  const wrong = answerQuiz(start('perfekt'), 'hat gegangen', items)
  expect(wrong.attempt?.ok).toBe(false)
  expect(wrong.lines.join(' ')).toContain('ist gegangen')
})
test('bilmiyorum yanıtı gösterir ve yeniden sorar; bitir kapatır', () => {
  const shown = answerQuiz(start('vocab', [tisch]), 'bilmiyorum', items)
  expect(shown.lines.join(' ')).toContain('der Tisch')
  expect(shown.state?.queue).toEqual([tisch])
  expect(answerQuiz(start('vocab'), 'bitir', items).state).toBeNull()
})
test.each(['vazgeç', 'sınavdan çık', 'tamam yeter', 'çıkmak istiyorum'])('"%s" sınavı kapatır, hata yazmaz', (text) => {
  const step = answerQuiz(start('vocab', [tisch]), text, items)
  expect([step.state, step.attempt]).toEqual([null, undefined])
})
test.each(['gehen çekimi', 'bugün ne çalışayım', 'ev ne demek'])('sınav sırasında "%s" yanlış yanıt sayılmaz', (text) => {
  const state = start('vocab', [tisch])
  const step = answerQuiz(state, text, items)
  expect([step.state, step.attempt]).toEqual([state, undefined])
})
