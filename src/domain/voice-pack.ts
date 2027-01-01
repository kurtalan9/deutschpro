/** Ses paketi: 4 bayt dizin uzunluğu, JSON dizin {anahtar: [başlangıç, uzunluk]}, ardından MP3 parçaları. */
const LENGTH_BYTES = 4

export function parsePack(buffer: ArrayBuffer): (key: string) => Uint8Array<ArrayBuffer> | null {
  if (buffer.byteLength < LENGTH_BYTES) throw new Error('Ses paketi boş')
  const start = LENGTH_BYTES + new DataView(buffer).getUint32(0, true)
  if (start > buffer.byteLength) throw new Error('Ses paketi eksik')
  const index = new Map(Object.entries(JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, LENGTH_BYTES, start - LENGTH_BYTES))) as Record<string, [number, number]>))
  for (const [from, size] of index.values()) if (start + from + size > buffer.byteLength) throw new Error('Ses paketi eksik')
  return (key) => {
    const entry = index.get(key)
    return entry ? new Uint8Array(buffer, start + entry[0], entry[1]) : null
  }
}
