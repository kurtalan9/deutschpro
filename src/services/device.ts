import { getSettings, setSetting } from '../data/repo'

export const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

/** iPadOS kendini Mac olarak tanıtır; dokunma noktası sayısı ayırır. */
export const isIos = () =>
  /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)

export async function prepareStorage(): Promise<void> {
  const settings = await getSettings()
  if (!settings.firstUseAt) await setSetting('firstUseAt', new Date().toISOString())
  if (!(await isStoragePersistent())) await navigator.storage?.persist?.()
}
export const isStoragePersistent = async (): Promise<boolean> => (await navigator.storage?.persisted?.()) ?? false

/** iPhone'da paylaşım sayfasını, diğerlerinde dosya indirmeyi kullanır. Vazgeçilirse false döner. */
export async function saveFile(name: string, content: string): Promise<boolean> {
  const file = new File([content], name, { type: 'application/json' })
  if (isIos() && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return true
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return false
      // Paylaşım reddedildiyse normal indirmeye geç.
    }
  }
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return true
}
