import type { Lesson } from '../schema'

export default {
  id: 'g-pronomen-praesens', level: 'A1', title: 'Şahıs zamirleri ve şimdiki zaman', titleDe: 'Personalpronomen und Präsens',
  summary: 'Almancada fiil, Türkçedeki gibi şahsa göre ek alır. Ama özne zamiri söylenmek zorundadır.',
  sections: [
    {
      heading: 'Kim? Şahıs zamirleri',
      body: [
        '"ich" cümle ortasında küçük, resmî "Sie" (siz) her zaman büyük yazılır.',
        'Türkçede "geliyorum" yeter; Almancada **ich** komme demek gerekir.',
      ],
      table: {
        head: ['tekil', '', 'çoğul', ''],
        rows: [['ich', 'ben', 'wir', 'biz'], ['du', 'sen', 'ihr', 'siz (samimi)'], ['er / sie / es', 'o', 'sie', 'onlar'], ['Sie', 'siz (resmî)', 'Sie', 'siz (resmî)']],
      },
    },
    {
      heading: 'Düzenli çekim',
      body: ['Mastardan **-en** ekini at, şahıs ekini getir.', 'Kök -t veya -d ile bitiyorsa araya -e- girer: du arbeit**e**st, er arbeit**e**t.'],
      table: {
        head: ['', 'kommen', 'wohnen', 'arbeiten'],
        rows: [
          ['ich', 'komm**e**', 'wohn**e**', 'arbeit**e**'], ['du', 'komm**st**', 'wohn**st**', 'arbeit**est**'],
          ['er / sie / es', 'komm**t**', 'wohn**t**', 'arbeit**et**'], ['wir', 'komm**en**', 'wohn**en**', 'arbeit**en**'],
          ['ihr', 'komm**t**', 'wohn**t**', 'arbeit**et**'], ['sie / Sie', 'komm**en**', 'wohn**en**', 'arbeit**en**'],
        ],
      },
    },
    {
      heading: 'Kökü değişen fiiller',
      body: ['Bazı fiillerde yalnızca **du** ve **er/sie/es** biçimlerinde ünlü değişir: e > i, e > ie, a > ä.'],
      examples: [
        { de: 'Ich spreche Türkisch, du sprichst Deutsch.', tr: 'Ben Türkçe konuşuyorum, sen Almanca konuşuyorsun.' },
        { de: 'Ich fahre nach Köln, er fährt nach Bonn.', tr: 'Ben Köln\'e gidiyorum, o Bonn\'a gidiyor.' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich ___ aus Ankara.', options: ['kommt', 'komme', 'kommst'], answer: 1, why: '"ich" ile fiil -e alır: ich komme.' },
    { q: '___ wohnst in Köln.', options: ['Er', 'Du', 'Wir'], answer: 1, why: '-st eki "du" içindir.' },
    { q: 'Er ___ Deutsch.', options: ['sprecht', 'spreche', 'spricht'], answer: 2, why: 'sprechen fiilinde du/er biçiminde e > i olur: er spricht.' },
    { q: 'Eva ___ in Berlin. (arbeiten)', options: ['arbeitt', 'arbeitet', 'arbeiten'], answer: 1, why: 'Kök -t ile bittiği için araya -e- girer: sie arbeitet.' },
    { q: 'Resmî "siz" nasıl yazılır?', options: ['sie', 'ihr', 'Sie'], answer: 2, why: 'Resmî hitap her zaman büyük harfledir: Sie.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=ZC7HRUx0O8E', title: '5. Ders | Almanca A1 Dersleri | Kişi Zamirleri (ich, du,) ve Fiil Çekimleri (komme, kommst)', channel: 'Hadi Almanca' },
} satisfies Lesson as Lesson
