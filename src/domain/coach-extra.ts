/** Koç'un rapor, plan, hata açıklaması ve dil araçları */
import { parseConjugation, parseNumber, parsePlan, parseSentenceQuestion } from './coach-intent'
import { type CoachReply, type CoachSnapshot, type CoachTools, reply } from './coach-reply'
import { spellDecimals, spellNumber, spellTime } from './german-number'

const MAX_TIPS = 5
export const EXTRA_PENDING = 'Geniş sözlük henüz yüklenmedi. Birkaç saniye sonra yeniden dene; düzelmezse uygulamayı kapatıp aç.'
const MS_PER_DAY = 86_400_000
const WEEK = 7
const percent = (correct: number, answers: number) => Math.round((correct / answers) * 100)

export function weekReport(s: CoachSnapshot): CoachReply {
  const { week, previousWeek: before } = s
  if (week.answers === 0) return reply('week', ['Son 7 günde kayıtlı yanıtın yok. Bugün kısa bir tekrarla başlayabilirsin.'], [{ label: 'Kartları tekrar et', to: '/seans/kartlar' }])
  const change = week.answers - before.answers
  const compared = before.answers === 0 ? 'Önceki 7 günde kaydın olmadığı için karşılaştırma yok.'
    : change === 0 ? 'Önceki 7 günle aynı sayıda yanıt verdin.'
      : `Önceki 7 güne göre ${Math.abs(change)} yanıt ${change > 0 ? 'fazla' : 'az'}.`
  return reply('week', [
    `Son 7 günün ${week.activeDays} gününde çalıştın.`, compared,
    week.activeDays < WEEK - 2 ? 'Kısa ama her gün çalışmak, arada uzun çalışmaktan daha kalıcıdır.' : 'Düzenin çok iyi, böyle devam et.',
  ], [], [{ title: 'Haftanın özeti', items: [
    { label: `${week.answers} yanıt, %${percent(week.correct, week.answers)} doğru` },
    ...(before.answers > 0 ? [{ label: `Önceki hafta doğru oranı: %${percent(before.correct, before.answers)}` }] : []),
    { label: `${week.newCards} yeni kart tekrar havuzunda ilk kez çalışıldı` },
  ] }])
}

const dateText = (date: Date) => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)

/** Kalan ünite kartını hedef süreye ya da günlük tempoya böler. */
export function planReply(question: string, s: CoachSnapshot): CoachReply | null {
  const asked = parsePlan(question)
  if (!asked) return null
  const units = s.units.filter((u) => u.state !== 'done' && (!asked.level || u.level === asked.level))
  const left = units.reduce((sum, u) => sum + u.total - u.seen, 0)
  const scope = asked.level ?? 'A1 ve A2'
  const beyond = asked.isBeyond ? ['Uygulamanın dersleri A2 düzeyinde biter; B1 ve B2 için burada yalnız sözlük var. Plan A2 sonuna kadardır.'] : []
  const first = units[0]
  if (!first || left === 0) return reply('plan', [...beyond, `${scope} ünitelerinin hepsini bitirdin. Artık tekrar ve okuma ile pekiştir.`], [{ label: 'Kartları tekrar et', to: '/seans/kartlar' }])
  const days = asked.days ?? Math.ceil(left / (asked.perDay ?? Math.max(1, s.newPerDay)))
  const perDay = Math.ceil(left / days)
  const isHeavy = perDay > 40
  return reply('plan', [
    ...beyond, `${scope} için ${units.length} ünitede ${left} yeni kart kaldı.`,
    `Günde ${perDay} yeni kartla ${days} günde, yaklaşık ${dateText(new Date(s.now.getTime() + days * MS_PER_DAY))} tarihinde bitirirsin.`,
    isHeavy ? 'Bu tempo ağır: yeni kartlar tekrar yükünü de artırır. Süreyi uzatmanı öneririm.' : 'Buna her günün tekrar kartlarını da ekle.',
    'Başka bir süre için "60 günde bitirmek istiyorum" ya da "günde 20 kart" yazabilirsin.',
  ], [{ label: 'Sıradaki üniteyi aç', to: `/unite/${first.id}` }])
}

export function explainReply(s: CoachSnapshot): CoachReply {
  const spots = s.weak.slice(0, MAX_TIPS)
  if (spots.length === 0) return reply('explain', ['Açıklanacak tekrarlayan bir hatan yok. Soru yanıtladıkça burada görünür.'])
  return reply('explain', ['En sık yaptığın hatalar ve nedenleri:'], [{ label: 'Zayıf noktaları çalış', to: '/seans/zayif' }],
    [{ title: 'Hatalar', items: spots.map((w) => ({ label: `${w.label} (${w.wrong} hata)${w.tip ? `: ${w.tip}` : ''}`, ...(w.to ? { to: w.to } : {}) })) }])
}

export function teachReply(tools: CoachTools): CoachReply {
  const extra = tools.newWords()
  if (extra.length === 0) return reply('teach', [tools.isExtraReady ? 'Geniş sözlükte önerecek yeni kelime kalmadı.' : EXTRA_PENDING])
  return { ...reply('teach', ['Destende olmayan kelimeler. Beğendiğini desteye ekle, tekrar günü gelince sorulur.']), extra }
}

/** Çekim, örnek cümle ve sayı soruları; hiçbiri değilse null */
export function toolReply(question: string, tools: CoachTools): CoachReply | null {
  const number = parseNumber(question)
  if (number) {
    const time = number.minute === undefined ? null : spellTime(number.value, number.minute)
    if (time) return reply('number', [`${number.value}:${String(number.minute).padStart(2, '0')}: ${time.official}`, ...(time.spoken && time.spoken !== time.official ? [`Günlük konuşmada: ${time.spoken}`] : [])])
    const text = number.minute === undefined ? spellNumber(number.value) : null
    if (text && number.decimals) return reply('number', [`${number.value},${number.decimals}: ${text} Komma ${spellDecimals(number.decimals)}`])
    return reply('number', [text ? `${number.value}: ${text}` : 'Bunu okuyamıyorum. 0 ile 999.999 arası bir sayı ya da 14:30 gibi bir saat yaz.'])
  }
  const verb = parseConjugation(question)
  if (verb) {
    const table = tools.conjugate(verb)
    if (!table && !tools.isExtraReady) return reply('conjugate', [EXTRA_PENDING])
    return table ? { ...reply('conjugate', [`${table.head[1]} fiilinin çekimi:`]), table } : reply('conjugate', [`"${verb}" için çekim bulamadım. Fiili mastar hâliyle yaz, ör. "gehen çekimi".`])
  }
  const term = parseSentenceQuestion(question)
  if (!term) return null
  const sentences = tools.findSentences(term)
  return sentences.length > 0
    ? { ...reply('example', [`"${term}" geçen cümleler:`]), sentences }
    : reply('example', [`Uygulamada "${term}" geçen bir cümle yok. Kendim cümle uydurmuyorum.`], [{ label: 'Sözlükte ara', to: `/sozluk?q=${encodeURIComponent(term)}` }])
}
