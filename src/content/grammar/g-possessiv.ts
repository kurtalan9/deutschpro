import type { Lesson } from '../schema'

export default {
  id: 'g-possessiv', level: 'A1', title: 'İyelik: mein, dein, sein, ihr', titleDe: 'Possessivartikel',
  summary: 'Türkçede iyelik isme ek olarak gelir (araba-m); Almancada ismin önüne ayrı bir kelime gelir: mein Auto. Bu kelime "ein" gibi ek alır.',
  sections: [
    {
      heading: 'Kimin?',
      body: [
        'Türkçedeki "onun" tektir; Almancada sahip erkekse **sein**, kadınsa **ihr** denir.',
        'Resmî "sizin" her zaman büyük harfle yazılır: **Ihr**.',
      ],
      table: {
        head: ['sahip', 'iyelik', 'anlam'],
        rows: [
          ['ich', 'mein', 'benim'], ['du', 'dein', 'senin'], ['er / es', 'sein', 'onun (erkek / nötr)'], ['sie', 'ihr', 'onun (kadın)'],
          ['wir', 'unser', 'bizim'], ['ihr', 'euer', 'sizin (samimi)'], ['sie', 'ihr', 'onların'], ['Sie', 'Ihr', 'sizin (resmî)'],
        ],
      },
    },
    {
      heading: 'Eki sahip değil, isim belirler',
      body: [
        'Kelimenin kendisini **sahip**, sonundaki eki **arkasındaki isim** belirler. Dişil ve çoğul isimde **-e** gelir.',
        '"euer" ek alınca ortadaki -e- düşer: euer Sohn, **eure** Tochter.',
        'Eril isim nesne olunca **-en** gelir: Ich suche **meinen** Schlüssel. (bkz. Akkusativ)',
      ],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['benim', '{m:mein} Vater', '{f:meine} Mutter', '{n:mein} Kind', 'meine Eltern'],
          ['onun (erkek)', '{m:sein} Vater', '{f:seine} Mutter', '{n:sein} Kind', 'seine Eltern'],
          ['onun (kadın)', '{m:ihr} Vater', '{f:ihre} Mutter', '{n:ihr} Kind', 'ihre Eltern'],
        ],
      },
      examples: [
        { de: 'Das ist Eva. Ihr Bruder wohnt in Bonn.', tr: 'Bu Eva. Erkek kardeşi Bonn\'da yaşıyor.' },
        { de: 'Das ist Tom. Seine Schwester ist Ärztin.', tr: 'Bu Tom. Kız kardeşi doktor.' },
      ],
    },
  ],
  quiz: [
    { q: 'Das ist Anna. ___ Bruder heißt Tom. (Anna\'nın)', options: ['Sein', 'Ihr', 'Ihre'], answer: 1, why: 'Sahip kadın: ihr. "Bruder" eril olduğu için ek gelmez.' },
    { q: 'Das ist Tom. ___ Tasche ist neu. (Tom\'un)', options: ['Sein', 'Ihre', 'Seine'], answer: 2, why: 'Sahip erkek: sein. "die Tasche" dişil olduğu için -e eklenir: seine.' },
    { q: 'Wo ist ___ Auto? (senin)', options: ['dein', 'deine', 'sein'], answer: 0, why: '"das Auto" nötrdür, ek gelmez: dein Auto.' },
    { q: 'Herr Kaya, ist das ___ Haus?', options: ['ihr', 'Ihr', 'euer'], answer: 1, why: 'Resmî "sizin" büyük harfle yazılır: Ihr Haus.' },
    { q: 'Kinder, wo sind ___ Schuhe? (sizin)', options: ['euer', 'Ihre', 'eure'], answer: 2, why: 'Çocuklara samimi "sizin" denir; çoğulda -e gelir ve ortadaki -e- düşer: eure.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=chCJOwrT5X8', title: '35. Ders | [A1] | Almanca "mein/dein" Possessivartikel im Nominativ/Akkusativ/Dativ', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
