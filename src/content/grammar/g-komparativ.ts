import type { Lesson } from '../schema'

export default {
  id: 'g-komparativ', level: 'A2', title: 'Karşılaştırma: -er, am -sten', titleDe: 'Komparativ und Superlativ',
  summary: 'Türkçede "daha" ve "en" ayrı kelimedir; Almancada sıfata ek gelir: schnell, schneller, am schnellsten.',
  sections: [
    {
      heading: 'Biçimler',
      body: [
        '"daha" için "mehr" kullanma: "mehr schnell" yanlış, **schneller** doğrudur.',
        'Kısa sıfatların bir kısmında ünlü değişir: alt > **älter**, groß > **größer**, jung > **jünger**.',
        '-t, -d, -s, -ß, -z ile bitenlerde "en" biçimine çoğunlukla -e- girer: am ält**e**sten. İstisna: am größten.',
      ],
      table: {
        head: ['sıfat', 'daha …', 'en …'],
        rows: [
          ['schnell', 'schneller', 'am schnellsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['teuer', 'teurer', 'am teuersten'],
          ['**gut**', '**besser**', '**am besten**'], ['**viel**', '**mehr**', '**am meisten**'], ['**gern**', '**lieber**', '**am liebsten**'], ['**hoch**', '**höher**', '**am höchsten**'],
        ],
      },
    },
    {
      heading: 'Cümlede: als, so … wie',
      body: [
        'Fark varsa **-er als**: "-den daha" için "von" değil **als** kullanılır.',
        'Eşitlik varsa **so … wie**. Eşit değilse: **nicht so … wie**.',
      ],
      examples: [
        { de: 'Der Zug ist schneller als der Bus.', tr: 'Tren otobüsten daha hızlı.' },
        { de: 'Lena ist so groß wie ich.', tr: 'Lena benim kadar uzun.' },
        { de: 'Ich trinke lieber Tee als Kaffee.', tr: 'Çayı kahveye tercih ederim.' },
        { de: 'Im Sommer ist es hier am schönsten.', tr: 'Burası en çok yazın güzel olur.' },
      ],
    },
  ],
  quiz: [
    { q: 'Das Auto ist ___ als das Fahrrad.', options: ['mehr schnell', 'schneller', 'am schnellsten'], answer: 1, why: '"daha" sıfata -er ekleyerek söylenir: schneller.' },
    { q: 'Tom ist älter ___ Paul.', options: ['von', 'wie', 'als'], answer: 2, why: 'Fark bildiren karşılaştırmada (älter) "als" kullanılır.' },
    { q: 'Lena ist so groß ___ ich.', options: ['wie', 'als', 'von'], answer: 0, why: 'Eşitlik "so … wie" ile söylenir.' },
    { q: 'Ich trinke ___ Tee als Kaffee.', options: ['gerner', 'lieber', 'am liebsten'], answer: 1, why: 'gern düzensizdir: gern, lieber, am liebsten. "als" yanında "daha" biçimi gerekir.' },
    { q: 'Von allen Handys ist dieses am ___.', options: ['gutesten', 'besser', 'besten'], answer: 2, why: 'gut düzensizdir: gut, besser, am besten.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=xmyGCLaRkeE', title: 'A2 Genel Almanca Dersleri | 26.Bölüm | Komparativ Superlativ Sıfatların Derecelendirilmesi', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
