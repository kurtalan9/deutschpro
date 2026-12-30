/** Yazma analizörü: kullanıcının yazdığını beklenenle harf harf karşılaştırır ve hatayı Türkçe açıklar. */

export type IssueKind =
  | 'missing' | 'extra' | 'wrong' | 'swap' | 'umlaut' | 'eszett' | 'case' | 'article' | 'articleMissing' | 'different'

export interface TypingIssue { kind: IssueKind; message: string }
export interface DiffPart { type: 'ok' | 'missing' | 'extra' | 'changed'; text: string; expected?: string }
export interface TypingResult {
  verdict: 'exact' | 'near' | 'wrong'
  expected: string
  issues: TypingIssue[]
  diff: DiffPart[]
}

type Op =
  | { t: 'ok' | 'case' | 'umlaut' | 'wrong' | 'digraph' | 'swap'; a: string; b: string }
  | { t: 'extra'; a: string; b: '' }
  | { t: 'missing'; a: ''; b: string }

const ARTICLES = ['der', 'die', 'das'] as const
const UMLAUT_BASE: Record<string, string> = { ä: 'a', ö: 'o', ü: 'u', ß: 's' }
const DIGRAPHS: Record<string, string> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' }
const NEAR_LIMIT = 0.34
const DIFFERENT_LIMIT = 0.6

export function normalizeAnswer(text: string): string {
  return text.normalize('NFC').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim().replace(/\s*[.!?…]+$/, '')
}

const lower = (s: string) => s.toLocaleLowerCase('de-DE')

function substitution(a: string, b: string): { cost: number; t: 'ok' | 'case' | 'umlaut' | 'wrong' } {
  if (a === b) return { cost: 0, t: 'ok' }
  const la = lower(a)
  const lb = lower(b)
  if (la === lb) return { cost: 0.3, t: 'case' }
  if (UMLAUT_BASE[lb] === la || UMLAUT_BASE[la] === lb) return { cost: 0.4, t: 'umlaut' }
  return { cost: 1, t: 'wrong' }
}

/** Yer değiştirme ve "ae/oe/ue/ss" yazımlarını da tanıyan ağırlıklı düzenleme uzaklığı. */
function align(input: string, expected: string): { cost: number; ops: Op[] } {
  const a = [...input]
  const b = [...expected]
  const cost: number[][] = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(Infinity))
  const back: (Op | null)[][] = Array.from({ length: a.length + 1 }, () => Array<Op | null>(b.length + 1).fill(null))
  const at = (i: number, j: number) => cost[i]?.[j] ?? Infinity
  cost[0]![0] = 0

  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= b.length; j++) {
      const relax = (value: number, op: Op) => {
        if (value < at(i, j)) {
          cost[i]![j] = value
          back[i]![j] = op
        }
      }
      const ca = a[i - 1] ?? ''
      const cb = b[j - 1] ?? ''
      if (i > 0 && j > 0) {
        const s = substitution(ca, cb)
        relax(at(i - 1, j - 1) + s.cost, { t: s.t, a: ca, b: cb })
      }
      if (i > 1 && j > 0 && DIGRAPHS[lower(cb)] === lower(a[i - 2]! + ca)) {
        relax(at(i - 2, j - 1) + 0.4, { t: 'digraph', a: a[i - 2]! + ca, b: cb })
      }
      if (i > 1 && j > 1 && ca !== cb && lower(ca) === lower(b[j - 2]!) && lower(a[i - 2]!) === lower(cb)) {
        relax(at(i - 2, j - 2) + 1, { t: 'swap', a: a[i - 2]! + ca, b: b[j - 2]! + cb })
      }
      if (i > 0) relax(at(i - 1, j) + 1, { t: 'extra', a: ca, b: '' })
      if (j > 0) relax(at(i, j - 1) + 1, { t: 'missing', a: '', b: cb })
    }
  }

  const ops: Op[] = []
  let i = a.length
  let j = b.length
  while (i > 0 || j > 0) {
    const op = back[i]![j]!
    ops.unshift(op)
    i -= [...op.a].length
    j -= [...op.b].length
  }
  return { cost: at(a.length, b.length), ops }
}

function wordAround(ops: Op[], index: number, side: 'a' | 'b'): string {
  let from = index
  let to = index
  while (from > 0 && ops[from - 1]!.b !== ' ') from--
  while (to < ops.length - 1 && ops[to + 1]!.b !== ' ') to++
  return ops.slice(from, to + 1).map((op) => op[side]).join('')
}

/** Eksik harfi alt çizgiyle gösterir: "dr" + "der" -> "d_r" */
function wordWithGap(ops: Op[], index: number): string {
  let from = index
  let to = index
  while (from > 0 && ops[from - 1]!.b !== ' ') from--
  while (to < ops.length - 1 && ops[to + 1]!.b !== ' ') to++
  return ops.slice(from, to + 1).map((op) => (op.t === 'missing' ? '_' : op.a)).join('')
}

function caseMessage(ops: Op[], index: number): string {
  const op = ops[index]!
  const typed = wordAround(ops, index, 'a')
  const right = wordAround(ops, index, 'b')
  if (op.b === lower(op.b)) return `Küçük harf kuralı: '${typed}' yerine '${right}'. Bu harf küçük yazılır.`
  const reason = index === 0 && ops.some((o) => o.b === ' ')
    ? 'Cümle ve kalıplar büyük harfle başlar.'
    : 'Almancada isimler büyük harfle başlar.'
  return `Büyük harf kuralı: '${typed}' yerine '${right}'. ${reason}`
}

function issueFor(ops: Op[], index: number): TypingIssue | null {
  const op = ops[index]!
  switch (op.t) {
    case 'ok': return null
    case 'case': return { kind: 'case', message: caseMessage(ops, index) }
    case 'umlaut': {
      const isEszett = lower(op.a) === 'ß' || lower(op.b) === 'ß'
      return isEszett
        ? { kind: 'eszett', message: `ß uyarısı: '${op.a}' yerine '${op.b}' (${wordAround(ops, index, 'b')})` }
        : { kind: 'umlaut', message: `Umlaut uyarısı: '${op.a}' yerine '${op.b}' (${wordAround(ops, index, 'b')})` }
    }
    case 'digraph':
      return lower(op.b) === 'ß'
        ? { kind: 'eszett', message: `ß uyarısı: '${op.a}' yerine '${op.b}' (${wordAround(ops, index, 'b')})` }
        : { kind: 'umlaut', message: `Umlaut uyarısı: '${op.a}' yerine '${op.b}' yaz (${wordAround(ops, index, 'b')})` }
    case 'swap': return { kind: 'swap', message: `Harf sırası: '${op.a}' değil '${op.b}' (${wordAround(ops, index, 'b')})` }
    case 'wrong': return { kind: 'wrong', message: `Yanlış harf: '${op.a}' yerine '${op.b}' (${wordAround(ops, index, 'b')})` }
    case 'extra':
      return op.a === ' '
        ? { kind: 'extra', message: 'Fazla boşluk: bu kelime bitişik yazılır.' }
        : { kind: 'extra', message: `Fazla harf: '${wordAround(ops, index, 'a')}' içindeki '${op.a}' fazla` }
    case 'missing':
      return op.b === ' '
        ? { kind: 'missing', message: 'Eksik boşluk: burada iki ayrı kelime var.' }
        : { kind: 'missing', message: `Eksik harf: '${wordWithGap(ops, index)}' -> '${op.b}' eksik` }
  }
}

function toPart(op: Op): DiffPart {
  if (op.t === 'ok') return { type: 'ok', text: op.a }
  if (op.t === 'missing') return { type: 'missing', text: op.b }
  if (op.t === 'extra') return { type: 'extra', text: op.a }
  return { type: 'changed', text: op.a, expected: op.b }
}

/** Yan yana doğru harfleri tek parçada toplar. */
function toDiff(ops: Op[]): DiffPart[] {
  const parts: DiffPart[] = []
  for (const part of ops.map(toPart)) {
    const last = parts.at(-1)
    if (part.type === 'ok' && last?.type === 'ok') parts[parts.length - 1] = { type: 'ok', text: last.text + part.text }
    else parts.push(part)
  }
  return parts
}

function splitArticle(text: string): { article: string | null; rest: string } {
  const [first = '', ...rest] = text.split(' ')
  const isArticle = rest.length > 0 && (ARTICLES as readonly string[]).includes(lower(first))
  return isArticle ? { article: lower(first), rest: rest.join(' ') } : { article: null, rest: text }
}

/** Yalnızca "artikel + isim" sorularında artikel ayrıca değerlendirilir. */
function articleIssue(input: string, expected: string): { issue: TypingIssue; input: string; expected: string } | null {
  const want = splitArticle(expected)
  if (!want.article || want.rest.includes(' ')) return null
  const got = splitArticle(input)
  if (!got.article) {
    if (input.includes(' ')) return null
    return {
      issue: { kind: 'articleMissing', message: `Artikel eksik: '${want.article} ${want.rest}'. İsmi hep artikeliyle öğren.` },
      input: got.rest, expected: want.rest,
    }
  }
  if (got.article === want.article) return null
  return {
    issue: { kind: 'article', message: `Artikel hatası: '${got.article}' değil '${want.article} ${want.rest}'` },
    input: got.rest, expected: want.rest,
  }
}

function analyzeOne(rawInput: string, rawExpected: string): TypingResult & { cost: number } {
  const input = normalizeAnswer(rawInput)
  const expected = normalizeAnswer(rawExpected)
  if (input === expected) {
    return { verdict: 'exact', expected: rawExpected, issues: [], diff: [{ type: 'ok', text: input }], cost: 0 }
  }
  const article = articleIssue(input, expected)
  const { cost, ops } = align(article?.input ?? input, article?.expected ?? expected)
  const length = Math.max([...(article?.expected ?? expected)].length, 1)
  const ratio = cost / length
  const full = align(input, expected)
  const base = { expected: rawExpected, diff: toDiff(full.ops), cost: full.cost }

  if (ratio > DIFFERENT_LIMIT) {
    const message = input === ''
      ? `Boş bıraktın. Doğrusu: '${rawExpected}'`
      : `Bu farklı bir yazım: '${input}'. Doğrusu: '${rawExpected}'`
    return { ...base, verdict: 'wrong', issues: [{ kind: 'different', message }] }
  }
  const letterIssues = ops.map((_, i) => issueFor(ops, i)).filter((x): x is TypingIssue => x !== null)
  const unique = letterIssues.filter((x, i, all) => all.findIndex((y) => y.message === x.message) === i)
  const issues = article ? [article.issue, ...unique] : unique
  const isNear = article?.issue.kind !== 'article' && (ratio <= NEAR_LIMIT || cost <= 1)
  return { ...base, verdict: isNear ? 'near' : 'wrong', issues }
}

/** Kabul edilen yazımlar içinden kullanıcınınkine en yakın olanla karşılaştırır. */
export function analyzeTyping(input: string, accepted: string | readonly string[]): TypingResult {
  const list = typeof accepted === 'string' ? [accepted] : accepted
  const results = list.map((expected) => analyzeOne(input, expected))
  const best = results.reduce((x, y) => (y.cost < x.cost ? y : x))
  return { verdict: best.verdict, expected: best.expected, issues: best.issues, diff: best.diff }
}
