// Betiklerin kullandığı içerik: node scripts/export-content.mjs <sesler.json> <kelimeler.json>
import { writeFileSync } from 'node:fs'
import { createServer } from 'vite'

const [clipsFile, wordsFile] = process.argv.slice(2)
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { CLIPS } = await server.ssrLoadModule('/src/content/clips.ts')
const { ITEMS } = await server.ssrLoadModule('/src/content/index.ts')
writeFileSync(clipsFile, JSON.stringify(CLIPS))
writeFileSync(wordsFile, JSON.stringify(ITEMS.filter((i) => i.kind !== 'phrase').map((i) => ({ kind: i.kind, de: i.de.replace(/^sich /, ''), article: i.article ?? null }))))
console.log(`${CLIPS.length} metin, ${ITEMS.length} madde`)
await server.close()
