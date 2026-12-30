import type { Lesson } from '../schema'

export default {
  id: 'g-relativ', level: 'A2+', title: 'İlgi cümlesi: der Mann, der …', titleDe: 'Relativsätze',
  summary: 'Türkçede "orada duran adam" deriz; açıklama isimden önce gelir. Almancada isimden sonra gelir: der Mann, der dort steht. Şimdilik okurken tanıman yeter.',
  sections: [
    {
      heading: 'Nasıl kurulur?',
      body: [
        'İsim + virgül + ilgi zamiri + … + **fiil sonda**.',
        'Zamirin **cinsiyetini** önündeki isim, **halini** ilgi cümlesindeki görevi belirler.',
      ],
      examples: [
        { de: 'Der Mann, der dort steht, ist mein Lehrer.', tr: 'Orada duran adam benim öğretmenim. (der: özne)' },
        { de: 'Der Mann, den ich kenne, heißt Tom.', tr: 'Tanıdığım adamın adı Tom. (den: nesne)' },
        { de: 'Die Frau, der ich helfe, ist alt.', tr: 'Yardım ettiğim kadın yaşlı. (der: Dativ)' },
      ],
    },
    {
      heading: 'İlgi zamirleri',
      body: ['Neredeyse belirli artikelle aynıdır; bu tabloda fark yalnızca Dativ çoğuldadır: **denen**.'],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [['Nominativ', '{m:der}', '{f:die}', '{n:das}', 'die'], ['Akkusativ', '{m:den}', '{f:die}', '{n:das}', 'die'], ['Dativ', '{m:dem}', '{f:der}', '{n:dem}', 'denen']],
      },
    },
  ],
  quiz: [
    { q: 'Der Mann, ___ dort steht, ist mein Lehrer.', options: ['den', 'der', 'dem'], answer: 1, why: 'İsim eril ve ilgi cümlesinde özne ("duran" o): der.' },
    { q: 'Der Film, ___ ich gestern gesehen habe, war gut.', options: ['den', 'der', 'das'], answer: 0, why: 'Film eril ve "sehen" fiilinin nesnesi: Akkusativ, den.' },
    { q: 'Das ist das Buch, ___.', options: ['das lese ich', 'ich das lese', 'das ich lese'], answer: 2, why: 'Önce ilgi zamiri gelir, fiil sona gider.' },
    { q: '"der Mann, dem ich helfe" ne demek?', options: ['bana yardım eden adam', 'yardım ettiğim adam', 'yardım isteyen adam'], answer: 1, why: 'Özne "ich"; "dem" Dativdir, yani yardım edilen kişi adamdır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=8eYrkcNu500', title: 'Almanca Relativsätze Kolay Anlatım | der, die, das, was ve wo', channel: 'Almanca öğretiyoruz I Senin Almanca Yolculuğun' },
} satisfies Lesson as Lesson
