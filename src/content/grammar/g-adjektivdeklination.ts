import type { Lesson } from '../schema'

export default {
  id: 'g-adjektivdeklination', level: 'A2', title: 'Sıfat çekimi', titleDe: 'Adjektivdeklination',
  summary: 'İsimden önce gelen sıfat ek alır. Mantığı şudur: ismin cinsiyetini artikel göstermiyorsa sıfat gösterir.',
  sections: [
    {
      heading: 'Önce şunu sor: isimden önce mi?',
      body: ['Fiilden sonra tek başına duran sıfat **ek almaz**: Das Auto ist **neu**. İsimden önce ise ek alır: das **neue** Auto.'],
      examples: [
        { de: 'Der Mantel ist teuer.', tr: 'Palto pahalı.' },
        { de: 'Das ist ein teurer Mantel.', tr: 'Bu pahalı bir palto. (teuer ek alınca -e- düşer)' },
      ],
    },
    {
      heading: 'der / die / das sonrası',
      body: ['Artikel cinsiyeti zaten gösterir; sıfata yalnızca **-e** ya da **-en** kalır.'],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['Nominativ', '{m:der} neu**e** Tisch', '{f:die} neu**e** Lampe', '{n:das} neu**e** Buch', 'die neu**en** Bücher'],
          ['Akkusativ', '{m:den} neu**en** Tisch', '{f:die} neu**e** Lampe', '{n:das} neu**e** Buch', 'die neu**en** Bücher'],
        ],
      },
    },
    {
      heading: 'ein / kein / mein sonrası',
      body: [
        '"ein" eril mi nötr mü belli etmez; bunu sıfat söyler: **-er** (der), **-es** (das).',
        'Çoğulda artikel yoksa sıfat Nominativ ve Akkusativde **-e** alır: neu**e** Bücher. Dativde **-en** alır: mit neu**en** Büchern.',
        '**Dativ**: artikelden sonra sıfat her zaman **-en** alır: mit dem neu**en** Auto, mit einer neu**en** Tasche.',
      ],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['Nominativ', '{m:ein} neu**er** Tisch', '{f:eine} neu**e** Lampe', '{n:ein} neu**es** Buch', 'meine neu**en** Bücher'],
          ['Akkusativ', '{m:einen} neu**en** Tisch', '{f:eine} neu**e** Lampe', '{n:ein} neu**es** Buch', 'meine neu**en** Bücher'],
        ],
      },
    },
  ],
  quiz: [
    { q: 'Das ist ein ___ Mann.', options: ['netten', 'nette', 'netter'], answer: 2, why: '"ein" cinsiyeti göstermez; eril Nominativde sıfat -er alır.' },
    { q: 'Ich kaufe einen ___ Mantel.', options: ['neuen', 'neuer', 'neue'], answer: 0, why: 'Eril Akkusativde sıfat her zaman -en alır.' },
    { q: 'Das ___ Auto ist schön.', options: ['rotes', 'rote', 'roten'], answer: 1, why: '"das" cinsiyeti gösteriyor; sıfata -e yeter.' },
    { q: 'Er hat ein ___ Haus.', options: ['großes', 'großen', 'große'], answer: 0, why: '"das Haus" nötrdür; "ein" sonrası sıfat -es alır.' },
    { q: 'Das Zimmer ist ___.', options: ['kleines', 'kleine', 'klein'], answer: 2, why: 'Sıfat fiilden sonra tek başına duruyor; ek almaz.' },
    { q: 'Ich wohne bei meiner ___ Schwester.', options: ['kleiner', 'kleinen', 'kleine'], answer: 1, why: '"bei" Dativ ister; Dativde artikelden sonra sıfat -en alır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=w307NYPAikM', title: 'A2 Almanca Dersi | Adjektivdeklination | Sıfat Çekimi 😱', channel: 'Kampus Almanca' },
} satisfies Lesson as Lesson
