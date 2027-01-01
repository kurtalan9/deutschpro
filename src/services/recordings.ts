/** Uygulamayla gelen doğal ses kayıtları. Paketler istenince iner ve cihazda kalır; sonra internetsiz çalışır. */
import { clipFor, PACKS } from '../content/clips'
import manifest from '../content/voice-manifest.json'
import { parsePack } from '../domain/voice-pack'
import type { Speaker } from './voices'

const CACHE_NAME = 'sesler'
const HASHES: Readonly<Record<string, string>> = manifest
const pathOf = (pack: string) => `${import.meta.env.BASE_URL}sesler/v1/${pack}.bin`
/** Özet adreste durur: paket yeniden üretilince yeni adres olur ve yenisi iner. */
const urlOf = (pack: string) => `${pathOf(pack)}?h=${HASHES[pack] ?? ''}`

type Finder = ReturnType<typeof parsePack>
const loaded = new Map<string, Finder>()
const loading = new Map<string, Promise<void>>()

const openCache = async () => (typeof caches === 'undefined' ? null : caches.open(CACHE_NAME))

/** Paketin eski sürümü ancak yenisi indikten sonra silinir; internetsizken ses kaybolmaz. */
async function dropOld(cache: Cache | null, pack: string): Promise<void> {
  const entries = await cache?.keys(pathOf(pack), { ignoreSearch: true }) ?? []
  await Promise.all(entries.filter((r) => !r.url.endsWith(urlOf(pack))).map((r) => cache?.delete(r)))
}

async function fetchPack(pack: string): Promise<ArrayBuffer> {
  const cache = await openCache()
  const stored = await cache?.match(urlOf(pack))
  if (stored) return stored.arrayBuffer()
  const response = await fetch(urlOf(pack)).catch(async (error: unknown) => {
    const old = await cache?.match(pathOf(pack), { ignoreSearch: true })
    if (old) return old
    throw error
  })
  if (!response.ok) throw new Error(`Ses paketi alınamadı: ${response.status}`)
  const buffer = await response.arrayBuffer()
  parsePack(buffer)
  // Yer yoksa kayıt yine bu oturumda çalınır.
  await cache?.put(urlOf(pack), new Response(buffer.slice(0))).catch((error: unknown) => console.warn('Ses saklanamadı', error))
  await dropOld(cache, pack)
  return buffer
}

function load(pack: string): Promise<void> {
  if (loaded.has(pack)) return Promise.resolve()
  const running = loading.get(pack)
  if (running) return running
  const task = fetchPack(pack).then((buffer) => { loaded.set(pack, parsePack(buffer)) }).finally(() => loading.delete(pack))
  loading.set(pack, task)
  return task
}

export const recordings = {
  /** Kayıt hazırsa MP3 verisini hemen verir; dokunma izni kaybolmasın diye beklemez. */
  find(text: string, speaker?: Speaker): Blob | null {
    const clip = clipFor(text, speaker)
    const bytes = clip && loaded.get(clip.pack)?.(clip.key)
    return bytes ? new Blob([bytes], { type: 'audio/mpeg' }) : null
  },
  /** İnternet yoksa sessizce geçer: telefonun sesi devreye girer. */
  prepare(text: string, speaker?: Speaker): void {
    const clip = clipFor(text, speaker)
    if (clip) load(clip.pack).catch(() => undefined)
  },
}

export async function missingPacks(): Promise<string[]> {
  const cache = await openCache()
  if (!cache) return [...PACKS]
  const stored = await Promise.all(PACKS.map((pack) => cache.match(urlOf(pack))))
  return PACKS.filter((_, i) => !stored[i])
}
/** Bütün paketleri sırayla indirir; yarıda kalırsa inenler durur. */
export async function downloadPacks(onProgress: (remaining: number) => void): Promise<void> {
  const missing = await missingPacks()
  for (const [i, pack] of missing.entries()) {
    await fetchPack(pack)
    onProgress(missing.length - i - 1)
  }
}
