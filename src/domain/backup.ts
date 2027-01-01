/** Yedek biçimi: dışa aktarma ve Zod ile doğrulanan içe aktarma. */
import { z } from 'zod'

export const BACKUP_VERSION = 1
export const BACKUP_REMINDER_DAYS = 7
const MS_PER_DAY = 86_400_000

const isoDate = z.iso.datetime()
const asDate = isoDate.transform((s) => new Date(s))

const cardId = z.union([z.string(), z.number()])
const fsrsState = z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
const fsrsRating = z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])

const fsrsCard = z.looseObject({
  cardId, stability: z.number(), difficulty: z.number(), state: fsrsState,
  scheduleStatus: z.enum(['new', 'learning', 'review']),
  dueAt: asDate, lastReviewAt: asDate.nullable(),
  reps: z.number(), lapses: z.number(), scheduledDays: z.number(), learningStep: z.number(),
})
const fsrsLog = z.looseObject({
  cardId, rating: fsrsRating, state: fsrsState, scheduleStatus: z.enum(['new', 'learning', 'review']),
  dueAt: asDate, lastReviewAt: asDate.nullable(), reviewTime: asDate,
  stability: z.number(), difficulty: z.number(), scheduledDays: z.number(), learningStep: z.number(),
})

const isBetween = (min: number, max: number) => (v: unknown) => typeof v === 'number' && v >= min && v <= max
const isDateOrEmpty = (v: unknown) => v === '' || isoDate.safeParse(v).success
const isShortText = (v: unknown) => typeof v === 'string' && v.length <= 300
const SETTING_CHECKS: Readonly<Record<string, (value: unknown) => boolean>> = {
  theme: (v) => v === 'dark' || v === 'light',
  retention: isBetween(0.7, 0.97), dailyGoal: isBetween(1, 1000), newPerDay: isBetween(0, 1000), speechRate: isBetween(0.5, 2),
  lastBackupAt: isDateOrEmpty, firstUseAt: isDateOrEmpty, installGuideSeen: (v) => typeof v === 'boolean',
  voiceSource: (v) => v === 'app' || v === 'device', voiceFemale: isShortText, voiceMale: isShortText,
}

const dataSchema = z.object({
  cards: z.array(z.object({
    id: z.string().min(1), itemId: z.string().min(1), mode: z.enum(['word', 'cloze', 'sentence']),
    source: z.string(), addedAt: isoDate, modelVersion: z.literal('FSRS-6'), fsrs: fsrsCard,
    sentence: z.object({ de: z.string(), tr: z.string() }).optional(),
  })),
  revlogs: z.array(z.object({ id: z.number().optional(), cardRef: z.string(), log: fsrsLog })),
  progress: z.array(z.object({
    unitId: z.string(), index: z.number().int().min(0), checked: z.number().int().min(0), completedAt: isoDate.nullable(),
  })),
  attempts: z.array(z.object({
    id: z.number().optional(), kind: z.enum(['vocab', 'article', 'grammar']), key: z.string(), ok: z.boolean(), at: isoDate,
  })),
  days: z.array(z.object({ day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), answers: z.number(), correct: z.number(), newCards: z.number() })),
  done: z.array(z.object({ id: z.string(), at: isoDate })),
  settings: z.array(z.object({ key: z.string(), value: z.union([z.string(), z.number(), z.boolean()]) })
    .refine((s) => SETTING_CHECKS[s.key]?.(s.value) ?? false, 'Geçersiz ayar')),
})
const backupSchema = z.object({
  app: z.literal('deutschpro'), version: z.literal(BACKUP_VERSION), exportedAt: isoDate, data: dataSchema,
})

export type BackupData = z.output<typeof dataSchema>
export type ParseResult = { ok: true; data: BackupData; exportedAt: string } | { ok: false; error: string }

export const serializeBackup = (data: BackupData, now: Date): string =>
  JSON.stringify({ app: 'deutschpro', version: BACKUP_VERSION, exportedAt: now.toISOString(), data })

export function parseBackup(text: string): ParseResult {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    return { ok: false, error: 'Dosya okunamadı: geçerli bir JSON değil.' }
  }
  const result = backupSchema.safeParse(json)
  if (result.success) return { ok: true, data: result.data.data, exportedAt: result.data.exportedAt }
  const issue = result.error.issues[0]
  const where = issue?.path.join('.') || 'kök'
  if (where === 'app') return { ok: false, error: 'Bu dosya bir DeutschPro yedeği değil.' }
  if (where === 'version') return { ok: false, error: 'Bu yedek, uygulamanın desteklemediği bir sürümden.' }
  return { ok: false, error: `Yedek bozuk görünüyor (alan: ${where}). Verilerine dokunulmadı.` }
}

export function needsBackupReminder(lastBackupAt: string | null, firstUseAt: string | null, now: Date): boolean {
  const reference = lastBackupAt ?? firstUseAt
  return reference !== null && now.getTime() - Date.parse(reference) > BACKUP_REMINDER_DAYS * MS_PER_DAY
}
