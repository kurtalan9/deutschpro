import type { Lesson } from '../schema'

export default {
  id: 'g-perfekt', level: 'A1', title: 'Geçmiş zaman: Perfekt', titleDe: 'Das Perfekt',
  summary: 'Konuşurken geçmişi çoğunlukla Perfekt ile anlatırız. İki parçalıdır: çekimli haben ya da sein 2. sırada, Partizip II en sonda.',
  sections: [
    {
      heading: 'Yapı',
      body: ['Türkçede tek kelime olan "aldım", Almancada iki parçadır: ich **habe** … **gekauft**. İkisini de söylemeyi unutma.'],
      table: {
        head: ['1', '2: haben / sein', 'orta', 'son: Partizip II'],
        rows: [['Ich', '**habe**', 'gestern Brot', '**gekauft**.'], ['Gestern', '**sind**', 'wir nach Köln', '**gefahren**.'], ['Was', '**hast**', 'du heute', '**gemacht**?']],
      },
    },
    {
      heading: 'Partizip II',
      body: [
        'Düzenli: **ge- + kök + -t**. Düzensiz: **ge- + kök + -en**, kökün ünlüsü değişebilir; bunları ezberle.',
        '-ieren ile biten fiiller ge- almaz: telefonieren > **telefoniert**.',
      ],
      table: {
        head: ['düzenli', '', 'düzensiz', ''],
        rows: [['machen', 'gemacht', 'essen', 'gegessen'], ['kaufen', 'gekauft', 'trinken', 'getrunken'], ['lernen', 'gelernt', 'sehen', 'gesehen'], ['arbeiten', 'gearbeitet', 'schreiben', 'geschrieben']],
      },
    },
    {
      heading: 'haben mi, sein mi?',
      body: ['Fiillerin çoğu **haben** alır.', 'Bir yerden bir yere gitmeyi anlatan fiiller **sein** alır: gehen, fahren, kommen, fliegen.'],
      examples: [
        { de: 'Ich habe heute viel gearbeitet.', tr: 'Bugün çok çalıştım.' },
        { de: 'Er ist nach Hause gegangen.', tr: 'Eve gitti.' },
        { de: 'Wann bist du gekommen?', tr: 'Ne zaman geldin?' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich habe gestern Brot ___.', options: ['kaufen', 'gekauft', 'gekaufen'], answer: 1, why: 'kaufen düzenlidir: ge- + kauf + -t.' },
    { q: 'Er ___ nach Köln gefahren.', options: ['hat', 'habt', 'ist'], answer: 2, why: '"nach Köln fahren" yer değiştirmedir; sein ile kurulur.' },
    { q: 'Hangisi doğru?', options: ['Wir haben heute viel gelernt.', 'Wir haben gelernt heute viel.', 'Wir heute haben viel gelernt.'], answer: 0, why: 'haben 2. sırada, Partizip II en sondadır.' },
    { q: 'Was hast du ___? (trinken)', options: ['getrinkt', 'getrunken', 'trinken'], answer: 1, why: 'trinken düzensizdir: getrunken.' },
    { q: 'Ich habe mit Lena ___. (telefonieren)', options: ['getelefoniert', 'telefonieren', 'telefoniert'], answer: 2, why: '-ieren ile biten fiiller ge- almaz.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=K6uzkE2oVHU', title: '40. Ders | [A1] | Almanca Perfekt Geçmiş Zaman Konu Anlatımı', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
