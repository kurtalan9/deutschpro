import type { Lesson } from '../schema'

export default {
  id: 'g-wenn', level: 'A2', title: 'wenn: -ince, -se', titleDe: 'Nebensätze mit wenn',
  summary: '"wenn" hem koşul (-se, eğer) hem zaman (-ince, -diğinde) bildirir. Yan cümle kurduğu için fiil en sona gider.',
  sections: [
    {
      heading: 'İki anlam, tek yapı',
      body: ['Hangi anlamda olduğu bağlamdan anlaşılır.', 'Türkçedeki "eğer" gibi isteğe bağlı değildir; Almancada **wenn** söylenmek zorundadır.'],
      table: {
        head: ['anlam', 'wenn cümlesi', 'ana cümle'],
        rows: [
          ['koşul', 'Wenn ich Zeit **habe**,', '**komme** ich mit.'],
          ['tekrarlanan zaman', 'Wenn ich müde **bin**,', '**trinke** ich Kaffee.'],
          ['gelecekte bir an', 'Wenn du zu Hause **bist**,', '**ruf** mich an!'],
        ],
      },
    },
    {
      heading: 'Sıra ve karışan kelimeler',
      body: [
        '"wenn" cümlesi başta ise virgülden sonra hemen fiil gelir: iki fiil virgülün iki yanında buluşur. İstersen araya **dann** koyabilirsin.',
        '**wann** "ne zaman?" diye sorar, **wenn** cümle bağlar. Soru varsa wann.',
      ],
      examples: [
        { de: 'Wenn es regnet, dann bleiben wir zu Hause.', tr: 'Yağmur yağarsa evde kalırız.' },
        { de: 'Ich helfe dir, wenn du willst.', tr: 'İstersen sana yardım ederim.' },
        { de: 'Wann kommst du? – Wenn ich fertig bin.', tr: 'Ne zaman geliyorsun? – İşim bitince.' },
      ],
    },
  ],
  quiz: [
    { q: 'Wenn ___, komme ich mit.', options: ['ich habe Zeit', 'ich Zeit habe', 'habe ich Zeit'], answer: 1, why: '"wenn" yan cümle kurar; çekimli fiil sona gelir.' },
    { q: '___ beginnt der Film?', options: ['Wenn', 'Denn', 'Wann'], answer: 2, why: '"Ne zaman?" sorusu "wann" ile sorulur.' },
    { q: 'Wenn es regnet, ___.', options: ['bleiben wir zu Hause', 'wir bleiben zu Hause', 'wir zu Hause bleiben'], answer: 0, why: 'wenn cümlesi 1. sıradadır; ana cümle fiille başlar.' },
    { q: 'Ruf mich an, ___ du zu Hause bist!', options: ['wann', 'wenn', 'denn'], answer: 1, why: 'Soru yok, iki cümle bağlanıyor: wenn. "denn" sonrası fiil sona gitmez.' },
    { q: '"Wenn ich nach Hause komme, koche ich." ne demek?', options: ['Eve ne zaman gelip yemek yapacağım?', 'Eve geldim ve yemek yaptım.', 'Eve gelince yemek yaparım.'], answer: 2, why: '"wenn" burada zaman bildirir (-ince) ve fiiller şimdiki zamandadır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=sG2_MCSBqLY', title: 'A2 Almanca Dersi | Konditionalsatz | "Wenn" ile Koşul Cümleleri 🎯', channel: 'Kampus Almanca' },
} satisfies Lesson as Lesson
