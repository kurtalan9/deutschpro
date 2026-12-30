import type { Lesson } from '../schema'

export default {
  id: 'g-dativ', level: 'A1', title: 'Dativ: -e hali', titleDe: 'Der Dativ',
  summary: 'Dativ çoğu zaman "kime?" sorusunun yanıtıdır. Ayrıca bazı edatlar ve fiiller her zaman Dativ ister.',
  sections: [
    {
      heading: 'Artikeller',
      body: [
        'Dişil isim Dativde **der** alır; bunu eril "der" ile karıştırma.',
        'Çoğulda artikel **den** olur ve isim de **-n** alır: die Kinder > mit den Kinder**n**. Çoğulu -n ya da -s ile bitenlere eklenmez: den Autos.',
      ],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['Nominativ', '{m:der} Mann', '{f:die} Frau', '{n:das} Kind', 'die Kinder'],
          ['Dativ', '{m:dem} Mann', '{f:der} Frau', '{n:dem} Kind', 'den Kindern'],
          ['ein / mein', '{m:einem} / {m:meinem}', '{f:einer} / {f:meiner}', '{n:einem} / {n:meinem}', '– / meinen'],
        ],
      },
    },
    {
      heading: 'Ne zaman?',
      body: [
        'Edatlar: **aus, bei, mit, nach, seit, von, zu** her zaman Dativ alır. Kaynaşma: zu dem = **zum**, zu der = **zur**, bei dem = **beim**, von dem = **vom**.',
        'Fiiller: **helfen, danken, gefallen, gehören, schmecken, antworten**.',
        '**geben, zeigen, schenken**: kime = Dativ, neyi = Akkusativ. Ich gebe **dem Kind** einen Apfel.',
      ],
      examples: [
        { de: 'Ich fahre mit dem Bus zur Arbeit.', tr: 'İşe otobüsle gidiyorum.' },
        { de: 'Kannst du mir helfen?', tr: 'Bana yardım edebilir misin?' },
        { de: 'Das Buch gehört meiner Schwester.', tr: 'Kitap kız kardeşime ait.' },
      ],
    },
    {
      heading: 'Zamirler: bana, sana, ona',
      body: ['Kalıp olarak öğren: Wie geht es **dir**? – **Mir** geht es gut.', '"Beğenmek" ters kurulur: Das Kleid gefällt **mir**. (Elbise hoşuma gidiyor.)'],
      table: {
        head: ['Nominativ', 'Dativ', 'anlam'],
        rows: [['ich', 'mir', 'bana'], ['du', 'dir', 'sana'], ['er / es', 'ihm', 'ona'], ['sie', 'ihr', 'ona (kadın)'], ['wir', 'uns', 'bize'], ['ihr', 'euch', 'size (samimi)'], ['sie / Sie', 'ihnen / Ihnen', 'onlara / size (resmî)']],
      },
    },
  ],
  quiz: [
    { q: 'Ich helfe ___ Mann.', options: ['der', 'dem', 'den'], answer: 1, why: '"helfen" Dativ alır; der Mann > dem Mann.' },
    { q: 'Ich spiele mit ___ Kindern.', options: ['den', 'die', 'dem'], answer: 0, why: '"mit" Dativ alır; Dativ çoğulda "den" gelir ve isim -n alır.' },
    { q: 'Das ist Eva. Das Kleid gefällt ___.', options: ['sie', 'ihm', 'ihr'], answer: 2, why: '"gefallen" Dativ alır; sie (kadın) > ihr.' },
    { q: 'Wie geht es ___? (sana)', options: ['dich', 'dir', 'du'], answer: 1, why: 'Bu kalıpta kişi Dativdir: dir.' },
    { q: 'Sie wohnt bei ___ Mutter. (ihre Mutter)', options: ['ihre', 'ihrem', 'ihrer'], answer: 2, why: '"bei" Dativ alır; dişil isimde -er eki gelir: bei ihrer Mutter.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=0v9FefGFG4w', title: '33. Ders | [A1] | Almanca Dativ Nedir? - İsmin -e Hali Konu Anlatımı', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
