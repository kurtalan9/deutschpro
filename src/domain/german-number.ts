/** Sayı ve saatin Almanca okunuşu */
const SMALL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn']
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig']
export const MAX_NUMBER = 999_999

const unit = (n: number) => (n === 1 ? 'ein' : SMALL[n] ?? '')
function belowHundred(n: number): string {
  if (n < 20) return SMALL[n] ?? ''
  const rest = n % 10
  return `${rest ? `${unit(rest)}und` : ''}${TENS[Math.floor(n / 10)]}`
}
const belowThousand = (n: number): string => (n < 100 ? belowHundred(n) : `${unit(Math.floor(n / 100))}hundert${n % 100 ? belowHundred(n % 100) : ''}`)

/** Aralık dışında null */
export function spellNumber(n: number): string | null {
  if (!Number.isInteger(n) || n < 0 || n > MAX_NUMBER) return null
  if (n < 1000) return belowThousand(n)
  const thousands = belowThousand(Math.floor(n / 1000)).replace(/eins$/, 'ein')
  return `${thousands}tausend${n % 1000 ? belowThousand(n % 1000) : ''}`
}

/** Virgülden sonrası rakam rakam okunur. */
export const spellDecimals = (digits: string): string => [...digits].map((d) => SMALL[Number(d)] ?? '').join(' ')

const hourName = (hour: number) => SMALL[hour % 12 || 12] ?? ''
function spoken(hour: number, minute: number): string | null {
  if (minute === 0) return hour % 12 === 1 ? 'ein Uhr' : `${hourName(hour)} Uhr`
  if (minute === 15) return `Viertel nach ${hourName(hour)}`
  if (minute === 30) return `halb ${hourName(hour + 1)}`
  return minute === 45 ? `Viertel vor ${hourName(hour + 1)}` : null
}
/** official: resmî okunuş. spoken: günlük dildeki karşılığı; yalnız tam, çeyrek ve buçukta verilir. */
export function spellTime(hour: number, minute: number): { official: string; spoken: string | null } | null {
  if (hour > 23 || minute > 59) return null
  const official = `${hour === 1 ? 'ein' : belowHundred(hour)} Uhr${minute ? ` ${belowHundred(minute)}` : ''}`
  return { official, spoken: spoken(hour, minute) }
}
