import type { Lesson } from '../schema'

export default {
  id: 'g-indirekte-fragen', level: 'A2', title: 'Dolaylı sorular', titleDe: 'Indirekte Fragen',
  summary: 'Bir soruyu başka bir cümlenin içine koyunca yan cümle olur: soru kelimesi başta, fiil sonda. Tanımadığın birine soru sormanın kibar yoludur.',
  sections: [
    {
      heading: 'Soru kelimesiyle',
      body: [
        'Soru kelimesi bağlaç görevi görür; çekimli fiil en sona gider.',
        'Soru işaretini baştaki cümle belirler: Weißt du, … **?** ama Ich weiß nicht, … **.**',
      ],
      table: {
        head: ['doğrudan', 'dolaylı'],
        rows: [
          ['Wo **ist** der Bahnhof?', 'Können Sie mir sagen, wo der Bahnhof **ist**?'],
          ['Wann **kommt** der Bus?', 'Wissen Sie, wann der Bus **kommt**?'],
          ['Wie viel **kostet** das?', 'Ich möchte wissen, wie viel das **kostet**.'],
          ['Wann **fängt** der Kurs **an**?', 'Weißt du, wann der Kurs **anfängt**?'],
        ],
      },
      examples: [
        { de: 'Ich weiß nicht, warum er nicht kommt.', tr: 'Neden gelmediğini bilmiyorum.' },
        { de: 'Können Sie mir sagen, wo die Toilette ist?', tr: 'Tuvaletin nerede olduğunu söyleyebilir misiniz?' },
      ],
    },
    {
      heading: 'A2+ ek: evet/hayır sorusu ve ob',
      body: [
        '**A2+ ek, tanıma düzeyi:** Soru kelimesi yoksa bağlaç **ob** olur. Türkçedeki "-ip -mediği" karşılığıdır.',
        '"ob" yerine "wenn" kullanma: wenn koşul ya da zaman bildirir.',
      ],
      examples: [
        { de: 'Ich weiß nicht, ob er heute kommt.', tr: 'Bugün gelip gelmeyeceğini bilmiyorum.' },
        { de: 'Wissen Sie, ob der Zug pünktlich ist?', tr: 'Trenin dakik olup olmadığını biliyor musunuz?' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich weiß nicht, wo ___.', options: ['wohnt er', 'er wohnt', 'er wohnen'], answer: 1, why: 'Dolaylı soruda çekimli fiil sona gider: wo er wohnt.' },
    { q: 'Können Sie mir sagen, wann ___?', options: ['fährt der Zug ab', 'der Zug fährt ab', 'der Zug abfährt'], answer: 2, why: 'Fiil sonda ve bitişiktir: abfährt.' },
    { q: 'Weißt du, ___ er heißt?', options: ['wie', 'dass', 'was'], answer: 0, why: 'Doğrudan soru "Wie heißt er?" olduğu için dolaylısında da "wie" kalır.' },
    { q: '"Wo ist die Toilette?" sorusunun dolaylı biçimi?', options: ['Wissen Sie, wo ist die Toilette?', 'Wissen Sie, wo die Toilette ist?', 'Wissen Sie, die Toilette wo ist?'], answer: 1, why: 'Soru kelimesi başta, fiil sondadır.' },
    { q: 'A2+ ek: Ich weiß nicht, ___ er heute kommt. (gelip gelmeyeceğini)', options: ['wenn', 'dass', 'ob'], answer: 2, why: 'Soru kelimesi olmayan evet/hayır sorusu "ob" ile aktarılır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=lTnq84won98', title: 'A2 Genel Almanca Dersleri | 30.Bölüm | Indirekte Fragen mit Fragepronomen', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
