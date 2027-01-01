/** Sözlük ve Koç her sekmeden açılır; geri düğmesi gelinen sekmeye döner. */
export function originOf(state: unknown): string {
  const from = typeof state === 'object' && state !== null && 'from' in state ? state.from : null
  return typeof from === 'string' && from.startsWith('/') ? from : '/'
}
