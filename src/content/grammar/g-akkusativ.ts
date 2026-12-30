import type { Lesson } from '../schema'

export default {
  id: 'g-akkusativ', level: 'A1', title: 'Akkusativ: nesne hali', titleDe: 'Der Akkusativ',
  summary: 'Fiilin doğrudan nesnesi Akkusativ olur. İyi haber: yalnızca eril artikel değişir (der > den, ein > einen).',
  sections: [
    {
      heading: 'Yalnız eril değişir',
      body: [
        '"Kimi? neyi? ne?" sorusunun yanıtı olan nesne Akkusativdir.',
        'Türkçedeki -i ekini arama: "Elma yiyorum" cümlesinde ek yoktur ama Almancada yine Akkusativdir: Ich esse **einen** Apfel.',
      ],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['Nominativ', '{m:der} / {m:ein}', '{f:die} / {f:eine}', '{n:das} / {n:ein}', 'die / –'],
          ['Akkusativ', '{m:den} / {m:einen}', '{f:die} / {f:eine}', '{n:das} / {n:ein}', 'die / –'],
          ['Akkusativ, olumsuz', '{m:keinen}', '{f:keine}', '{n:kein}', 'keine'],
        ],
      },
    },
    {
      heading: 'Ne zaman?',
      body: [
        'Sık fiiller: **haben, brauchen, kaufen, sehen, suchen, essen, trinken, möchten**. Kalıp: **es gibt** (var).',
        '**für, ohne, durch, gegen, um** edatlarından sonra da Akkusativ gelir.',
        '**sein** fiilinden sonra Akkusativ gelmez: Das ist **ein** Tisch.',
      ],
      examples: [
        { de: 'Ich habe einen Bruder und eine Schwester.', tr: 'Bir erkek, bir kız kardeşim var.' },
        { de: 'Gibt es hier einen Supermarkt?', tr: 'Burada market var mı?' },
        { de: 'Der Kaffee ist für den Lehrer.', tr: 'Kahve öğretmen için.' },
      ],
    },
    {
      heading: 'Zamirler: beni, seni, onu',
      body: ['Eşya da artikeline göre zamir alır: {m:der} Schlüssel > Ich suche **ihn**.'],
      table: {
        head: ['Nominativ', 'Akkusativ', 'anlam'],
        rows: [['ich', 'mich', 'beni'], ['du', 'dich', 'seni'], ['er / sie / es', 'ihn / sie / es', 'onu'], ['wir', 'uns', 'bizi'], ['ihr', 'euch', 'sizi (samimi)'], ['sie / Sie', 'sie / Sie', 'onları / sizi (resmî)']],
      },
    },
  ],
  quiz: [
    { q: 'Ich kaufe ___ Tisch. (der Tisch)', options: ['der', 'den', 'das'], answer: 1, why: 'Eril nesne Akkusativde "den" alır.' },
    { q: 'Er hat ___ Schwester.', options: ['ein', 'einen', 'eine'], answer: 2, why: 'Dişil artikel Akkusativde değişmez: eine Schwester.' },
    { q: 'Das ist ___ Apfel. (der Apfel)', options: ['ein', 'einen', 'eine'], answer: 0, why: '"sein" fiilinden sonra Nominativ gelir: ein Apfel.' },
    { q: 'Kennst du Tom? – Ja, ich kenne ___.', options: ['er', 'sie', 'ihn'], answer: 2, why: '"kennen" Akkusativ alır; er > ihn.' },
    { q: 'Hier gibt es ___ Supermarkt. (der Supermarkt)', options: ['kein', 'keinen', 'keine'], answer: 1, why: '"es gibt" her zaman Akkusativ alır; erilde keinen.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=aoIUfv5gkC8', title: '32. Ders | [A1] | Almanca Akkusativ Nedir? - İsmin -i Hali', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
