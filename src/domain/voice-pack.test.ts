import { expect, test } from 'vitest'
import { parsePack } from './voice-pack'

function pack(index: string, body: number[]) {
  const head = new TextEncoder().encode(index)
  const bytes = new Uint8Array(4 + head.length + body.length)
  new DataView(bytes.buffer).setUint32(0, head.length, true)
  bytes.set(head, 4)
  bytes.set(body, 4 + head.length)
  return bytes.buffer
}
test('paketten anahtara ait parçayı verir', () => {
  const find = parsePack(pack('{"f0|Schön.":[0,2],"m0|Ja.":[2,1]}', [7, 8, 9]))
  expect([...(find('f0|Schön.') ?? [])]).toEqual([7, 8])
  expect([...(find('m0|Ja.') ?? [])]).toEqual([9])
  expect(find('m0|Nein.')).toBeNull()
})
test('bozuk paket hata verir', () => {
  expect(() => parsePack(new ArrayBuffer(2))).toThrow()
  expect(() => parsePack(pack('{"a":[0,5]}', [1]))).toThrow()
  expect(() => parsePack(new TextEncoder().encode('<!doctype html><html></html>').buffer as ArrayBuffer)).toThrow()
})
