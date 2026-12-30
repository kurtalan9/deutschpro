import type { Lesson } from '../schema'

export default {
  id: 'g-modalverben', level: 'A1', title: 'Modal fiiller', titleDe: 'Modalverben',
  summary: 'Türkçede -ebil, -meli ve "istemek" ile söylediklerimizi Almancada modal fiil söyler. Modal fiil 2. sırada, asıl fiil mastar olarak sondadır.',
  sections: [
    {
      heading: 'Çekim',
      body: ['**ich** ve **er/sie/es** biçimleri aynıdır ve ek almaz: ich kann, er kann ("er kannt" yoktur).', '"sollen" dışında tekilde ünlü de değişir.'],
      table: {
        head: ['', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
        rows: [
          ['ich', 'kann', 'muss', 'will', 'darf', 'soll'], ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst'],
          ['er / sie / es', 'kann', 'muss', 'will', 'darf', 'soll'], ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
          ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt'], ['sie / Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
        ],
      },
    },
    {
      heading: 'Cümle kıskacı',
      body: ['Asıl fiil **mastar** halinde en sona gider. Araya "zu" girmez.'],
      table: {
        head: ['1', '2: modal', 'orta', 'son: mastar'],
        rows: [['Ich', '**muss**', 'heute lange', '**arbeiten**.'], ['Morgen', '**kann**', 'ich nicht', '**kommen**.'], ['', '**Willst**', 'du Tee', '**trinken**?']],
      },
    },
    {
      heading: 'Anlam ve tuzaklar',
      body: [
        '**können** yapabilmek; **müssen** zorunda olmak; **wollen** istemek; **dürfen** izinli olmak; **sollen** başkasının isteği ya da tavsiyesi.',
        '**nicht müssen** "zorunda değil" demektir, yasak değildir. Yasak **nicht dürfen** ile söylenir.',
      ],
      examples: [
        { de: 'Hier darf man nicht parken.', tr: 'Burada park etmek yasak.' },
        { de: 'Du musst nicht warten.', tr: 'Beklemek zorunda değilsin.' },
        { de: 'Der Arzt sagt, ich soll viel trinken.', tr: 'Doktor çok sıvı almamı söylüyor.' },
      ],
    },
  ],
  quiz: [
    { q: 'Er ___ gut schwimmen.', options: ['kannt', 'kann', 'können'], answer: 1, why: 'Modal fiilde er/sie/es biçimi ek almaz: er kann.' },
    { q: 'Ich muss heute ___.', options: ['arbeite', 'zu arbeiten', 'arbeiten'], answer: 2, why: 'Asıl fiil "zu" olmadan, mastar halinde sona gelir.' },
    { q: 'Rauchen ist hier verboten. Man ___ hier nicht rauchen.', options: ['darf', 'muss', 'will'], answer: 0, why: 'Yasak "nicht dürfen" ile söylenir.' },
    { q: '"Du musst nicht kommen." ne demek?', options: ['Gelmen yasak.', 'Gelmek zorunda değilsin.', 'Gelemezsin.'], answer: 1, why: '"nicht müssen" zorunluluğun olmadığını söyler, yasak bildirmez.' },
    { q: '___ ihr Deutsch sprechen?', options: ['Können', 'Kannst', 'Könnt'], answer: 2, why: '"ihr" ile: ihr könnt.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=WbehBarT7Cg', title: 'ALMANCA MODALVERBEN (dürfen, können, mögen, müssen, sollen, wollen)', channel: 'Ideal Deutsch Lernen' },
} satisfies Lesson as Lesson
