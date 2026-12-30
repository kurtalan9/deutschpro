import type { Lesson } from '../schema'

export default {
  id: 'g-w-fragen', level: 'A1', title: 'Soru sormak ve V2 kuralı', titleDe: 'W-Fragen, Ja/Nein-Fragen, Verbposition',
  summary: 'Almanca cümlenin iskeleti çekimli fiildir. Düz cümlede ve soru kelimeli soruda 2. sırada, evet/hayır sorusunda 1. sıradadır.',
  sections: [
    {
      heading: 'Fiil ikinci sırada',
      body: ['Sıra kelimeyle değil **öğeyle** sayılır: "am Montag" iki kelime ama tek öğedir.', 'Başa özne dışında bir şey gelirse özne fiilin arkasına geçer.'],
      table: {
        head: ['1', '2: fiil', '3', 'devamı'],
        rows: [['Ich', '**lerne**', 'heute', 'Deutsch.'], ['Heute', '**lerne**', 'ich', 'Deutsch.'], ['Was', '**lernst**', 'du', 'heute?'], ['', '**Lernst**', 'du', 'heute Deutsch?']],
      },
    },
    {
      heading: 'Soru kelimeleri',
      body: ['Almancada "mı/mi" eki yoktur. Evet/hayır sorusunu yalnızca kelime sırası yapar.'],
      table: { head: ['kelime', 'anlam', 'örnek'], rows: [['wer', 'kim', 'Wer ist das?'], ['was', 'ne', 'Was machst du?'], ['wo', 'nerede', 'Wo wohnst du?'], ['woher', 'nereden', 'Woher kommst du?'], ['wohin', 'nereye', 'Wohin fährst du?'], ['wann', 'ne zaman', 'Wann beginnt der Kurs?'], ['wie', 'nasıl', 'Wie heißt du?']] },
    },
  ],
  quiz: [
    { q: 'Hangisi doğru?', options: ['Heute ich lerne Deutsch.', 'Heute lerne ich Deutsch.', 'Heute Deutsch ich lerne.'], answer: 1, why: '"Heute" 1. öğe; fiil 2. sırada kalmalı, özne arkasına geçer.' },
    { q: '___ kommst du? Aus Izmir.', options: ['Wo', 'Wohin', 'Woher'], answer: 2, why: 'Köken sorusu "nereden": woher.' },
    { q: 'Evet/hayır sorusu hangisi?', options: ['Du hast Zeit.', 'Hast du Zeit?', 'Wann hast du Zeit?'], answer: 1, why: 'Evet/hayır sorusu çekimli fiille başlar.' },
    { q: '___ wohnst du? In Köln.', options: ['Wo', 'Woher', 'Wer'], answer: 0, why: 'Bulunulan yer "nerede": wo.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=-4kXI-QLdY0', title: 'Almanca W Fragen Ja Nein Fragen konu anlatımı', channel: 'D.E.K. AKADEMİ (Dil, Eğitim ve Kültür Akademisi)' },
} satisfies Lesson as Lesson
