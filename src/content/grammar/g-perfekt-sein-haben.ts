import type { Lesson } from '../schema'

export default {
  id: 'g-perfekt-sein-haben', level: 'A2', title: 'Perfekt: haben mi, sein mi?', titleDe: 'Perfekt mit haben oder sein',
  summary: 'Fiillerin çoğu "haben" alır. "sein" için iki soru sor: Yer değişti mi? Durum değişti mi? Bir de ön ekli fiillerde ge- nereye gelir?',
  sections: [
    {
      heading: 'sein alan fiiller',
      body: [
        'Yanında Akkusativ nesne varsa fiil genellikle **haben** alır.',
        'Hareketsiz fiiller **haben** alır: schlafen (uyumak), sitzen (oturmak). Buna karşılık einschlafen (uykuya dalmak) durum değişimidir: **sein**.',
      ],
      table: {
        head: ['neden', 'fiiller', 'örnek'],
        rows: [
          ['yer değişimi', 'gehen, fahren, kommen, fliegen', 'Ich **bin** nach Bonn gefahren.'],
          ['durum değişimi', 'aufstehen, einschlafen, werden', 'Er **ist** früh aufgestanden.'],
          ['ezberle', 'sein, bleiben, passieren', 'Was **ist** passiert?'],
        ],
      },
      examples: [
        { de: 'Ich habe gut geschlafen.', tr: 'İyi uyudum.' },
        { de: 'Wir sind zu Hause geblieben.', tr: 'Evde kaldık.' },
      ],
    },
    {
      heading: 'ge- nereye gelir?',
      body: [
        'Ayrılabilen fiilde **-ge-** ön ek ile kökün **arasına** girer.',
        'be-, emp-, ent-, er-, ge-, ver-, zer- ile başlayan ve -ieren ile biten fiillere **ge- eklenmez**.',
      ],
      table: {
        head: ['tür', 'mastar', 'Partizip II'],
        rows: [
          ['ayrılabilen', 'einkaufen', 'ein**ge**kauft'], ['ayrılabilen', 'anrufen', 'an**ge**rufen'], ['ayrılabilen', 'aufstehen', 'auf**ge**standen'],
          ['ayrılmayan', 'besuchen', 'besucht'], ['ayrılmayan', 'verstehen', 'verstanden'], ['-ieren', 'studieren', 'studiert'],
        ],
      },
    },
  ],
  quiz: [
    { q: 'Ich ___ um 7 Uhr aufgestanden.', options: ['habe', 'bin', 'hatte'], answer: 1, why: 'aufstehen durum değişimi bildirir: sein ile.' },
    { q: 'Wir ___ zu Hause geblieben.', options: ['sind', 'haben', 'hatten'], answer: 0, why: '"bleiben" hareket bildirmez ama sein alır; ezberle.' },
    { q: 'Er ___ acht Stunden geschlafen.', options: ['ist', 'war', 'hat'], answer: 2, why: '"schlafen" sürüp giden bir durumdur, değişim değildir: haben.' },
    { q: 'einkaufen: Partizip II?', options: ['geeinkauft', 'eingekauft', 'einkauft'], answer: 1, why: 'Ayrılabilen fiilde -ge- araya girer: ein-ge-kauft.' },
    { q: 'Ich habe meine Oma ___. (besuchen)', options: ['gebesucht', 'begesucht', 'besucht'], answer: 2, why: '"be-" ile başlayan fiiller ge- almaz: besucht.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=7rSlnRv7ZA8', title: 'Almanca Geçmiş Zaman Perfekt Haben ve Sein konusu ders anlatımı', channel: 'CELLULAR INFRASTRUCTURE' },
} satisfies Lesson as Lesson
