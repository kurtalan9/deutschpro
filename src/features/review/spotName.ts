import { lessonById, readingById } from '../../content'
import { SATZ_RULES, type SatzRuleId } from '../../domain/satzbau'

/** Gramer zayıf noktasının adı: cümle kuralı, ders ya da okuma */
export function grammarSpotName(key: string): string {
  const [type, id = ''] = key.split(':')
  const name = type === 'rule' ? SATZ_RULES[id as SatzRuleId]?.title : type === 'lesson' ? lessonById(id)?.title : readingById(id)?.titleTr
  return name ?? id
}
