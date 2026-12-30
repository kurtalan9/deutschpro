import type { Lesson } from '../schema'

export default {
  id: 'g-passiv', level: 'A2+', title: 'Edilgen çatı', titleDe: 'Das Passiv',
  summary: 'İşi kimin yaptığı önemli değilse kullanılır. Türkçede -il/-in eki, Almancada werden + Partizip II. Tabela ve haberlerde tanıman yeter.',
  sections: [
    {
      heading: 'werden + Partizip II',
      body: [
        '**werden** çekilir ve 2. sırada durur, Partizip II sona gelir. Etken cümlenin nesnesi özne olur.',
        '"werden" tek başına "olmak, dönüşmek" demektir; sonda Partizip II görürsen edilgendir.',
      ],
      table: {
        head: ['', 'örnek', 'anlam'],
        rows: [
          ['etken', 'Man **baut** das Haus.', 'Evi yapıyorlar.'],
          ['edilgen, şimdi', 'Das Haus **wird gebaut**.', 'Ev yapılıyor.'],
          ['edilgen, geçmiş', 'Das Haus **wurde gebaut**.', 'Ev yapıldı.'],
        ],
      },
    },
    {
      heading: 'Kim tarafından?',
      body: [
        'Yapan kişi söylenecekse **von + Dativ** ile eklenir.',
        'Günlük dilde edilgen yerine çoğu zaman **man** kullanılır: Hier spricht **man** Deutsch.',
      ],
      examples: [
        { de: 'Hier wird Deutsch gesprochen.', tr: 'Burada Almanca konuşulur.' },
        { de: 'Die Briefe werden heute geschrieben.', tr: 'Mektuplar bugün yazılıyor.' },
        { de: 'Das Bild wurde von meiner Tochter gemalt.', tr: 'Resim kızım tarafından yapıldı.' },
      ],
    },
  ],
  quiz: [
    { q: 'Das Haus ___ gerade gebaut. (yapılıyor)', options: ['wird', 'hat', 'werden'], answer: 0, why: 'Edilgen "werden" ile kurulur; tekil özne: wird.' },
    { q: 'Die Autos ___ in Köln gebaut. (yapılıyor)', options: ['wird', 'haben', 'werden'], answer: 2, why: 'Özne çoğul: die Autos werden gebaut.' },
    { q: 'Hier wird Deutsch ___.', options: ['spricht', 'gesprochen', 'sprechen'], answer: 1, why: 'Edilgende sonda Partizip II durur: gesprochen.' },
    { q: '"Das Auto wurde repariert." ne demek?', options: ['Araba tamir edildi.', 'Araba tamir ediliyor.', 'Araba tamir edilecek.'], answer: 0, why: '"wurde" geçmiş zamandır: tamir edildi.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=VWRlKBHU_4w', title: 'A2 Genel Almanca Dersleri | 5.Bölüm | Passiv Präsens Konu Anlatımı', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
