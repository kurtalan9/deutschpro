import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { parsePack } from '../domain/voice-pack'
import { CLIPS, PACKS } from './clips'
import manifest from './voice-manifest.json'

/** Tanınmadığı için bilerek kaydı bırakılmayan kısa cümlelerin payı küçük kalmalı. */
const MAX_MISSING_SHARE = 0.05
const read = (pack: string) => readFileSync(`public/sesler/v1/${pack}.bin`)

test('her paket var ve listedeki özet dosyayla aynı', () => {
  expect(Object.keys(manifest).sort()).toEqual([...PACKS].sort())
  const hashes = Object.fromEntries(PACKS.map((p) => [p, createHash('sha256').update(read(p)).digest('hex').slice(0, 10)]))
  expect(hashes).toEqual(manifest)
})
test('metinlerin neredeyse hepsinin kaydı var', () => {
  const find = new Map(PACKS.map((p) => [p, parsePack(new Uint8Array(read(p)).buffer)]))
  const missing = CLIPS.filter((c) => !find.get(c.pack)?.(c.key))
  expect(missing.length / CLIPS.length).toBeLessThan(MAX_MISSING_SHARE)
})
