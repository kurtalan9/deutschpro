import type { Lesson } from '../schema'

export default {
  id: 'g-sein-haben', level: 'A1', title: 'sein ve haben', titleDe: 'sein und haben',
  summary: 'En sık kullanılan iki fiil düzensizdir. "sein" olmak, "haben" sahip olmak demektir; ikisi de ezberlenir.',
  sections: [
    {
      heading: 'Çekim tablosu',
      body: ['Türkçede "-im, -sin, -dir" ekiyle söylediğimizi Almancada **sein** söyler: Ich bin müde. (Yorgunum.)'],
      table: {
        head: ['', 'sein', 'haben'],
        rows: [['ich', 'bin', 'habe'], ['du', 'bist', 'hast'], ['er / sie / es', 'ist', 'hat'], ['wir', 'sind', 'haben'], ['ihr', 'seid', 'habt'], ['sie / Sie', 'sind', 'haben']],
      },
    },
    {
      heading: 'Hangisi ne zaman?',
      body: ['**sein**: kimlik, meslek, köken, yaş ve sıfatlar. **haben**: "var" dediğimiz sahiplikler.', 'Yaş **sein** ile söylenir: Ich **bin** 20 Jahre alt.'],
      examples: [
        { de: 'Wir sind neu hier.', tr: 'Burada yeniyiz.' },
        { de: 'Hast du heute Zeit?', tr: 'Bugün vaktin var mı?' },
        { de: 'Ich habe zwei Kinder.', tr: 'İki çocuğum var.' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich ___ 25 Jahre alt.', options: ['habe', 'bin', 'ist'], answer: 1, why: 'Yaş "sein" ile söylenir: ich bin.' },
    { q: '___ du Zeit?', options: ['Bist', 'Habt', 'Hast'], answer: 2, why: '"Zeit haben" vakti olmak; du hast.' },
    { q: 'Ihr ___ sehr nett.', options: ['seid', 'sind', 'habt'], answer: 0, why: '"ihr" ile sein: ihr seid.' },
    { q: 'Lena ___ ein Kind. (Lena\'nın bir çocuğu var.)', options: ['ist', 'hat', 'habt'], answer: 1, why: 'Sahiplik: sie hat ein Kind.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=nG-8rDKOxfk', title: 'Sıfırdan Almanca A1 Ders 16:  "haben/sein"  Yardımcı Fiillerinin Çekimi ve Kullanımı', channel: 'Almanca Öğretmenim' },
} satisfies Lesson as Lesson
