// Artikel ve çoğulları yereldeki Goethe listeleriyle karşılaştırır. Listeler telifli olduğundan repoda yoktur.
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const SOURCES = ['scripts/.local/a1w.txt', 'scripts/.local/a2w.txt']
if (!SOURCES.every(existsSync)) {
  console.log('Yerel Goethe listeleri yok; karşılaştırma atlandı.')
  process.exit(0)
}
const raw = SOURCES.map((f) => readFileSync(f, 'utf8')).join('\n')
const entries = new Map()
for (const m of raw.matchAll(/(?:^|\s{2,})(der|die|das)\s+([A-ZÄÖÜ][\p{L}]+)(?:,\s*([^\s]+))?/gmu)) {
  const old = entries.get(m[2]) ?? { articles: new Set(), plurals: new Set() }
  old.articles.add(m[1])
  if (m[3]) old.plurals.add(m[3])
  entries.set(m[2], old)
}
const umlaut = (s) => s.replace(/(au|a|o|u)(?!.*(?:au|a|o|u))/, (x) => ({ au: 'äu', a: 'ä', o: 'ö', u: 'ü' })[x])
const buildPlural = (word, mark) => {
  const hasUmlaut = (/[¨"]/.test(mark) || mark.includes('\u0308'))
  const ending = mark.replace(/[^a-z]/g, '')
  return (hasUmlaut ? umlaut(word) : word) + ending
}
let nouns = 0
let matched = 0
const problems = []
for (const dir of ['a1', 'a2']) {
  for (const file of readdirSync(`src/content/${dir}`)) {
    const text = readFileSync(`src/content/${dir}/${file}`, 'utf8')
    for (const m of text.matchAll(/\bn\('(der|die|das)', '([^']+)', (?:'([^']+)'|null)/g)) {
      nouns++
      const entry = entries.get(m[2])
      if (!entry) continue
      matched++
      if (!entry.articles.has(m[1])) problems.push(`${file} ARTİKEL ${m[1]} ${m[2]} | liste: ${[...entry.articles]}`)
      const plurals = [...entry.plurals].filter((x) => (/^[-¨"]/.test(x) || x.startsWith('\u0308'))).map((x) => buildPlural(m[2], x))
      if (m[3] && plurals.length > 0 && !plurals.includes(m[3])) problems.push(`${file} ÇOĞUL ${m[2]} > ${m[3]} | liste: ${plurals} (${[...entry.plurals]})`)
    }
  }
}
console.log(`${nouns} isim, ${matched} tanesi listede bulundu, ${problems.length} fark`)
console.log(problems.join('\n'))
