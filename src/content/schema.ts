/** İçerik şemaları. Doğrulama yalnızca testte çalışır; uygulamaya Zod yükü bindirmez. */
import { z } from 'zod'
import { SATZ_RULES } from '../domain/satzbau'

const text = z.string().trim().min(1)
export const exampleSchema = z.object({ de: text, tr: text, /** Cloze boşluğuna gelen kelime(ler) */ gap: text })
  .refine((e) => e.de.includes(e.gap), 'Boşluk cümlede geçmiyor')

const base = { id: z.string().regex(/^[a-z]+-[a-z0-9-]+$/), de: text, tr: text }
const noun = z.object({
  ...base, kind: z.literal('noun'), article: z.enum(['der', 'die', 'das']),
  plural: text.nullable(), pluralOnly: z.boolean(), example: exampleSchema,
}).refine((n) => /^[A-ZÄÖÜ]/.test(n.de), 'İsim büyük harfle başlamalı')
  .refine((n) => !n.pluralOnly || (n.article === 'die' && n.plural === n.de), 'Yalnız çoğul isim "die" almalı')
const verb = z.object({
  ...base, kind: z.literal('verb'), aux: z.enum(['haben', 'sein']), participle: text, present: text, example: exampleSchema,
}).refine((v) => /(n|sich)$/.test(v.de), 'Fiil mastar olmalı')
const other = z.object({ ...base, kind: z.enum(['adj', 'word']), example: exampleSchema })
const phrase = z.object({ ...base, kind: z.literal('phrase'), example: exampleSchema.optional() })
export const vocabSchema = z.union([noun, verb, other, phrase])

const ruleIds = Object.keys(SATZ_RULES) as [keyof typeof SATZ_RULES, ...(keyof typeof SATZ_RULES)[]]
export const satzSchema = z.object({
  id: text, tr: text, words: z.array(text).min(3).max(10), end: z.enum(['.', '?', '!']),
  rules: z.array(z.object({ id: z.enum(ruleIds), at: z.number().int().min(0) })).min(1),
  alt: z.array(z.array(text)).optional(),
}).refine((s) => s.rules.every((r) => r.at < s.words.length), 'Kural konumu cümle dışında')
  .refine((s) => (s.alt ?? []).every((a) => a.length === s.words.length), 'Alternatif öğe sayısı farklı')

export const unitSchema = z.object({
  id: z.string().regex(/^a[12]-\d{2}$/), level: z.enum(['A1', 'A2']), no: z.number().int().min(1),
  title: text, subtitle: text, goal: text, grammar: z.array(text).min(1),
  vocab: z.array(vocabSchema).min(20), satz: z.array(satzSchema).min(6),
})

const choice = z.object({ q: text, options: z.array(text).min(2).max(4), answer: z.number().int().min(0), why: text })
  .refine((c) => c.answer < c.options.length, 'Yanıt seçeneklerin dışında')
  .refine((c) => new Set(c.options).size === c.options.length, 'Aynı seçenek iki kez var')

export const readingSchema = z.object({
  id: text, level: z.enum(['A1', 'A2']), unit: text, title: text, titleTr: text, kind: z.enum(['dialog', 'text']),
  lines: z.array(z.object({ who: text.optional(), de: text, tr: text })).min(4),
  gloss: z.record(z.string(), text), questions: z.array(choice).min(2),
})

export const lessonSchema = z.object({
  id: z.string().regex(/^g-[a-z0-9-]+$/), level: z.enum(['A1', 'A2', 'A2+']), title: text, titleDe: text, summary: text,
  sections: z.array(z.object({
    heading: text, body: z.array(text).min(1),
    table: z.object({ head: z.array(z.string()), rows: z.array(z.array(z.string())).min(1) })
      .refine((t) => t.rows.every((r) => r.length === t.head.length), 'Tablo satırı eksik').optional(),
    examples: z.array(z.object({ de: text, tr: text })).optional(),
  })).min(2),
  quiz: z.array(choice).min(4),
  video: z.discriminatedUnion('type', [
    z.object({ type: z.literal('video'), url: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/), title: text, channel: text }),
    z.object({ type: z.literal('search'), query: text }),
  ]),
})

export type Level = 'A1' | 'A2'
export type VocabItem = z.infer<typeof vocabSchema>
export type NounItem = Extract<VocabItem, { kind: 'noun' }>
export type VerbItem = Extract<VocabItem, { kind: 'verb' }>
export type Unit = z.infer<typeof unitSchema>
export type Reading = z.infer<typeof readingSchema>
export type Lesson = z.infer<typeof lessonSchema>
export type Choice = z.infer<typeof choice>
