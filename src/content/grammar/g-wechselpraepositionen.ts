import type { Lesson } from '../schema'

export default {
  id: 'g-wechselpraepositionen', level: 'A2', title: 'İki halli yer edatları', titleDe: 'Wechselpräpositionen',
  summary: 'Dokuz yer edatı iki hal alabilir. Bir yere doğru hareket varsa (wohin?) Akkusativ, bulunma varsa (wo?) Dativ gelir.',
  sections: [
    {
      heading: 'Dokuz edat',
      body: ['Türkçedeki "-e" ve "-de" farkının aynısıdır: masa**ya** = auf **den** Tisch, masa**da** = auf **dem** Tisch.'],
      table: {
        head: ['edat', 'anlam', 'edat', 'anlam'],
        rows: [['in', 'içinde', 'vor', 'önünde'], ['an', 'bitişiğinde, kenarında', 'hinter', 'arkasında'], ['auf', 'üstünde (değiyor)', 'neben', 'yanında'], ['über', 'üzerinde (değmiyor)', 'zwischen', 'arasında'], ['unter', 'altında', '', '']],
      },
    },
    {
      heading: 'wohin? / wo?',
      body: ['Kaynaşma: in das = **ins**, in dem = **im**, an das = **ans**, an dem = **am**.'],
      table: {
        head: ['', 'wohin? Akkusativ', 'wo? Dativ'],
        rows: [
          ['eril', 'auf {m:den} Tisch', 'auf {m:dem} Tisch'], ['dişil', 'in {f:die} Tasche', 'in {f:der} Tasche'],
          ['nötr', 'unter {n:das} Bett', 'unter {n:dem} Bett'], ['çoğul', 'neben die Bücher', 'neben den Büchern'],
        ],
      },
    },
    {
      heading: 'Koymak ve durmak',
      body: [
        '**stellen / legen** (koymak) hareket bildirir: Akkusativ. **stehen / liegen** (durmak) bulunma bildirir: Dativ.',
        'Dikkat: Hareket tek başına yetmez, yön gerekir. Parkın **içinde** koşuyorsan yeni bir yere girmiyorsun: Ich laufe **im** Park.',
      ],
      examples: [
        { de: 'Ich lege das Buch auf den Tisch.', tr: 'Kitabı masaya koyuyorum.' },
        { de: 'Das Buch liegt auf dem Tisch.', tr: 'Kitap masada duruyor.' },
        { de: 'Er stellt die Lampe neben das Sofa.', tr: 'Lambayı kanepenin yanına koyuyor.' },
        { de: 'Das Bild hängt an der Wand.', tr: 'Resim duvarda asılı.' },
      ],
    },
  ],
  quiz: [
    { q: 'Das Buch liegt auf ___ Tisch.', options: ['der', 'dem', 'den'], answer: 1, why: '"liegen" bulunma bildirir (wo?): Dativ, dem Tisch.' },
    { q: 'Ich lege das Buch auf ___ Tisch.', options: ['den', 'dem', 'der'], answer: 0, why: '"legen" bir yere koymaktır (wohin?): Akkusativ, den Tisch.' },
    { q: 'Die Katze schläft unter ___ Bett. (das Bett)', options: ['das', 'den', 'dem'], answer: 2, why: 'Kedi orada bulunuyor (wo?): unter dem Bett.' },
    { q: 'Er stellt die Flasche neben ___ Lampe. (die Lampe)', options: ['der', 'die', 'dem'], answer: 1, why: '"stellen" yön bildirir (wohin?): Akkusativ, die Lampe.' },
    { q: 'Ich jogge ___ Park. (parkın içinde)', options: ['im', 'in den', 'ins'], answer: 0, why: 'Hareket var ama hep aynı yerin içinde (wo?): in dem = im Park.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=aK8X-l8mrM8', title: '🇩🇪Wechselpräpositionen Konu Anlatımı - Almanca Edatlar Bölüm 10', channel: 'İrem Ezgi Odabaşı' },
} satisfies Lesson as Lesson
