/** Seslendirilecek metni sadeleştirir. */
export const cleanForSpeech = (text: string) => text.replace(/[<>]/g, ' ').replace(/\s+/g, ' ').trim()
