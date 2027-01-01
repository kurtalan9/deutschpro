/** Geniş sözlük ayrı bir parçadır: açılışı yavaşlatmadan, ilk gerektiğinde yüklenir ve çevrimdışı da bulunur. */
import { type ExtraData, parseExtra } from '../../domain/extra-words'

let loaded: ExtraData | null = null
let loading: Promise<ExtraData> | null = null

export const extraSnapshot = (): ExtraData | null => loaded
export function loadExtra(): Promise<ExtraData> {
  loading ??= import('./words.json?raw').then((module) => {
    loaded = parseExtra(module.default)
    return loaded
  }).catch((error: unknown) => {
    loading = null
    throw error
  })
  return loading
}
