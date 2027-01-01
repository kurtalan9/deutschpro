/** Koç sohbetindeki kısa sınav. Yanlış yanıtlanan soru kuyruğa döner; madde bilinmeden sınav bitmez. */
import type { VocabItem } from '../content/schema'
import { hintFor } from './articles'
import { isCoachRequest } from './coach-intent'
import { fold } from './dictionary'
import type { WeakKind } from './stats'
import { analyzeTyping } from './typing'
import { answerFor, articleOutcome, checkWord, hint } from './vocab'

export type QuizKind = 'vocab' | 'article' | 'perfekt'
export interface QuizState { kind: QuizKind; queue: readonly VocabItem[]; total: number; missed: readonly string[] }
export interface QuizStep {
  state: QuizState | null
  lines: readonly string[]
  attempt?: { kind: WeakKind; key: string; ok: boolean }
  /** Yazılan yanıttan artikelin bilinip bilinmediği de anlaşılıyorsa */
  articleOk?: boolean
}

const QUIZ_SIZE = 5
const STOP = /^(tamam )?(sinav(i|dan) )?(bitir|dur|cik|cikmak istiyorum|yeter|iptal|kapat|vazgec(tim)?)$/
const REVEAL = /^(bilmiyorum|bilmem|hatirlamiyorum|goster|cevap|pas|gec)$/

const fits: Record<QuizKind, (item: VocabItem) => boolean> = {
  vocab: () => true,
  article: (i) => i.kind === 'noun' && !i.pluralOnly,
  perfekt: (i) => i.kind === 'verb',
}
const perfektOf = (item: VocabItem) => (item.kind === 'verb' ? `${item.aux === 'sein' ? 'ist' : 'hat'} ${item.participle}` : '')

function shuffle<T>(list: readonly T[], random: () => number): T[] {
  return list.map((value) => ({ value, key: random() })).sort((x, y) => x.key - y.key).map((x) => x.value)
}
/** Uygun madde yoksa null */
export function startQuiz(kind: QuizKind, items: readonly VocabItem[], random: () => number = Math.random): QuizState | null {
  const queue = shuffle(items.filter(fits[kind]), random).slice(0, QUIZ_SIZE)
  return queue.length > 0 ? { kind, queue, total: queue.length, missed: [] } : null
}

export function questionOf({ kind, queue }: QuizState): string {
  const item = queue[0]
  if (!item) return ''
  if (kind === 'article') return `"${item.de}" (${item.tr}) hangi artikeli alır: der, die, das?`
  if (kind === 'perfekt') return `"${item.de}" (${item.tr}) fiilinin Perfekt hâli? Örnek biçim: hat gemacht`
  return `"${item.tr}" Almanca nasıl yazılır?${item.kind === 'noun' ? ' Artikeliyle yaz.' : ''} İpucu: ${item.kind === 'phrase' ? `${item.de[0]}…` : hint(item)}`
}

function articleTip(item: VocabItem): string {
  if (item.kind !== 'noun') return ''
  const match = hintFor(item.de, item.article)
  if (!match?.follows) return 'Bunun için güvenilir bir son ek kuralı yok; artikeliyle birlikte ezberle.'
  const often = match.hint.strength === 'güçlü' ? '' : ' genellikle'
  return `-${match.hint.suffix} ile biten isimler${often} ${match.hint.article} alır.`
}

const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`)
/** Doğru yanıt açıklamada zaten geçiyorsa yinelenmez. */
function wrongLines(result: { issues: readonly { message: string }[] }, expected: string): string[] {
  const messages = result.issues.map((i) => i.message)
  return messages.some((m) => m.includes(expected)) ? messages : [...messages, `Doğrusu: ${sentence(expected)}`]
}

interface Judged { isRight: boolean; lines: readonly string[]; articleOk?: boolean }
function judge(kind: QuizKind, item: VocabItem, input: string, all: readonly VocabItem[]): Judged | null {
  if (kind === 'article') {
    const chosen = /^(der|die|das)\b/.exec(input.trim().toLowerCase())?.[1]
    if (!chosen || item.kind !== 'noun') return null
    return chosen === item.article ? { isRight: true, lines: [`Doğru: ${answerFor(item)}.`] } : { isRight: false, lines: [`Doğrusu: ${answerFor(item)}.`, articleTip(item)] }
  }
  if (kind === 'perfekt') {
    const expected = perfektOf(item)
    const result = analyzeTyping(input, item.de.startsWith('sich ') ? [expected, expected.replace(' ', ' sich ')] : expected)
    return { isRight: result.verdict === 'exact', lines: result.verdict === 'exact' ? [`Doğru: ${sentence(expected)}`] : wrongLines(result, expected) }
  }
  const result = checkWord(input, item, all)
  const articleOk = item.kind === 'noun' ? articleOutcome(input, result) : null
  return {
    isRight: result.verdict === 'exact',
    lines: result.verdict === 'exact' ? [`Doğru: ${sentence(answerFor(item))}`] : wrongLines(result, answerFor(item)),
    ...(articleOk === null ? {} : { articleOk }),
  }
}

const summary = (state: QuizState) => `Sınav bitti: ${state.total - state.missed.length}/${state.total} soruyu ilk denemede bildin.`

export function answerQuiz(state: QuizState, input: string, all: readonly VocabItem[]): QuizStep {
  const [item, ...rest] = state.queue
  const command = fold(input.replace(/[.!?]/g, ''))
  if (!item || STOP.test(command)) return { state: null, lines: ['Sınavı kapattım. Yanıtların kaydedildi.'] }
  const isReveal = REVEAL.test(command)
  const judged = isReveal ? { isRight: false, lines: [`Yanıt: ${sentence(state.kind === 'perfekt' ? perfektOf(item) : answerFor(item))} Birazdan yeniden soracağım.`] } : judge(state.kind, item, input, all)
  if (!judged) return { state, lines: ['der, die ya da das yaz. Çıkmak için "bitir" yazabilirsin.'] }
  if (!isReveal && !judged.isRight && isCoachRequest(input)) return { state, lines: ['Şu an sınavdayız; bunu yanıt saymadım. Önce soruyu yanıtla ya da "bitir" yaz, sonra sor.'] }
  const attempt = { kind: state.kind === 'article' ? 'article' as const : 'vocab' as const, key: item.id, ok: judged.isRight }
  const missed = judged.isRight || state.missed.includes(item.id) ? state.missed : [...state.missed, item.id]
  const next = { ...state, missed, queue: judged.isRight ? rest : [...rest, item] }
  const isOver = next.queue.length === 0
  return {
    state: isOver ? null : next, attempt, lines: isOver ? [...judged.lines, summary(next)] : judged.lines,
    ...('articleOk' in judged && judged.articleOk !== undefined ? { articleOk: judged.articleOk } : {}),
  }
}
