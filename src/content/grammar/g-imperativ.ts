import type { Lesson } from '../schema'

export default {
  id: 'g-imperativ', level: 'A1', title: 'Emir ve rica', titleDe: 'Der Imperativ',
  summary: 'Emir kipinin üç biçimi vardır: du, ihr ve Sie. Fiil hep başta durur; "bitte" ekleyince rica olur.',
  sections: [
    {
      heading: 'Üç biçim',
      body: [
        '**du**: zamir ve -st düşer: du kommst > **Komm!**',
        '**ihr**: yalnızca zamir düşer: ihr kommt > **Kommt!**',
        '**Sie**: zamir **kalır** ve fiilin arkasına geçer: **Kommen Sie!**',
      ],
      table: {
        head: ['mastar', 'du', 'ihr', 'Sie'],
        rows: [
          ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'], ['fahren', 'Fahr!', 'Fahrt!', 'Fahren Sie!'],
          ['warten', 'Warte!', 'Wartet!', 'Warten Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!'],
        ],
      },
    },
    {
      heading: 'Dikkat edilecekler',
      body: [
        'e > i / ie değişimi kalır: **Sprich! Lies! Nimm!** Ama a > ä değişimi olmaz: **Fahr!** ("Fähr!" değil).',
        'Kök -t veya -d ile bitiyorsa du biçimi -e alır: **Warte! Arbeite!**',
        'Ayrılan ön ek sona gider: **Ruf** mich **an**!',
      ],
      examples: [
        { de: 'Sprechen Sie bitte langsam!', tr: 'Lütfen yavaş konuşun!' },
        { de: 'Mach bitte das Fenster zu!', tr: 'Lütfen pencereyi kapat!' },
        { de: 'Seid nicht so laut!', tr: 'Bu kadar gürültü yapmayın!' },
      ],
    },
  ],
  quiz: [
    { q: 'Arkadaşına "Gel!" diyorsun:', options: ['Kommst!', 'Komm!', 'Kommen!'], answer: 1, why: 'du biçiminde zamir ve -st düşer: Komm!' },
    { q: '___ bitte langsam! (sprechen, du)', options: ['Sprich', 'Sprech', 'Sprichst'], answer: 0, why: 'e > i değişimi emirde kalır: Sprich!' },
    { q: '___ bitte Platz! (nehmen, Sie)', options: ['Nehmt', 'Nimm Sie', 'Nehmen Sie'], answer: 2, why: 'Resmî emirde "Sie" söylenir ve fiilin arkasında durur.' },
    { q: 'Kinder, ___ bitte leise! (sein)', options: ['sei', 'seid', 'sind'], answer: 1, why: 'Birden çok kişiye samimi hitap "ihr" biçimidir: seid.' },
    { q: '___ nicht so schnell! (fahren, du)', options: ['Fahr', 'Fähr', 'Fährst'], answer: 0, why: 'a > ä değişimi emir kipinde olmaz: Fahr!' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=AKaMrHyEfoc', title: '51. Ders | [A1] | Almanca Imperativ - Emir Cümleleri', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
