import { itemById, lessonById, LESSONS, READINGS, UNITS } from '../../content'
import { LESSON_KEYWORDS } from '../../content/lesson-keywords'
import type { CoachSnapshot, UnitFact, WeakFact } from '../../domain/coach'
import { isMature } from '../../domain/srs'
import { hintFor } from '../../domain/articles'
import { streak, weekSummary, type WeakSpot } from '../../domain/stats'
import { answerFor } from '../../domain/vocab'
import { grammarSpotName } from '../review/spotName'
import type { Study } from '../review/useStudy'
import { levelSummary } from '../settings/useReadiness'

/** Hatanın nedeni ya da akılda tutma yolu */
function weakFact({ kind, key, wrong }: WeakSpot): WeakFact {
  const item = kind === 'grammar' ? undefined : itemById(key)
  if (!item) return { kind, wrong, label: grammarSpotName(key), ...(lessonById(key) ? { tip: 'dersi yeniden oku', to: `/gramer/${key}` } : {}) }
  const to = `/sozluk?q=${encodeURIComponent(item.de)}`
  if (kind === 'article' && item.kind === 'noun') {
    const match = hintFor(item.de, item.article)
    const tip = match?.follows ? `-${match.hint.suffix} ile bitenler ${match.hint.strength === 'güçlü' ? '' : 'genellikle '}${match.hint.article} alır`
      : match ? `kural dışı: -${match.hint.suffix} ${match.hint.strength === 'güçlü' ? '' : 'genellikle '}${match.hint.article} ister, bu kelime ${item.article} alır` : 'kuralı yok, artikeliyle birlikte ezberle'
    return { kind, wrong, label: answerFor(item), tip, to }
  }
  return { kind, wrong, label: answerFor(item), tip: `${item.tr}${item.example ? `. ${item.example.de}` : ''}`, to }
}

/** Kayıtlı ilerlemeyi Koç'un okuyacağı düz özete çevirir. */
export function coachSnapshot(study: Study): CoachSnapshot {
  const { progress, done, cards, weak, settings, days, today, now } = study
  const units = UNITS.map((u): UnitFact => {
    const p = progress.get(u.id)
    const state = p?.completedAt ? 'done' : p && p.index > 0 ? 'started' : 'new'
    return { id: u.id, title: u.title, level: u.level, no: u.no, seen: Math.min(p?.index ?? 0, u.vocab.length), total: u.vocab.length, state }
  })
  const finished = new Set(units.filter((u) => u.state === 'done').map((u) => u.id))
  const dueLessons = new Set(UNITS.filter((u) => finished.has(u.id)).flatMap((u) => u.grammar))
  return {
    units,
    lessons: LESSONS.map((l) => ({
      id: l.id, title: l.title, titleDe: l.titleDe, summary: l.summary, keywords: LESSON_KEYWORDS[l.id] ?? '',
      isDone: done.has(l.id), isSkipped: dueLessons.has(l.id) && !done.has(l.id),
    })),
    readings: READINGS.map((r) => ({ id: r.id, title: r.titleTr, isDone: done.has(r.id), isSkipped: finished.has(r.unit) && !done.has(r.id) })),
    dueCount: study.due.length, leechCount: study.leeches.length, cardCount: cards.length, matureCount: cards.filter((c) => isMature(c.fsrs)).length,
    weak: weak.map(weakFact),
    week: weekSummary(days, now), previousWeek: weekSummary(days, now, 1), now, newPerDay: settings.newPerDay,
    accuracy: study.accuracy,
    streakDays: streak(new Set(days.filter((d) => d.answers > 0).map((d) => d.day)), now), todayAnswers: today.answers, dailyGoal: settings.dailyGoal,
    readiness: { A1: levelSummary('A1', study).total, A2: levelSummary('A2', study).total },
  }
}
