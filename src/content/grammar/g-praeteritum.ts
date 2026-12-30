import type { Lesson } from '../schema'

export default {
  id: 'g-praeteritum', level: 'A2', title: 'Präteritum: war, hatte, konnte', titleDe: 'Das Präteritum',
  summary: 'Konuşma dilinde de "sein", "haben" ve modal fiillerin geçmişi çoğunlukla Präteritum ile söylenir. Tek kelimedir, Partizip gerekmez.',
  sections: [
    {
      heading: 'war ve hatte',
      body: ['**ich** ve **er/sie/es** biçimleri aynıdır: ich war, er war. Burada -t eki yoktur.'],
      table: {
        head: ['', 'sein', 'haben'],
        rows: [['ich', 'war', 'hatte'], ['du', 'warst', 'hattest'], ['er / sie / es', 'war', 'hatte'], ['wir', 'waren', 'hatten'], ['ihr', 'wart', 'hattet'], ['sie / Sie', 'waren', 'hatten']],
      },
    },
    {
      heading: 'Modal fiiller',
      body: [
        'Geçmişte **ü ve ö noktaları düşer**: müssen > musste, können > konnte. "könnte" geçmiş değildir, "-ebilirdi" ya da kibar rica demektir.',
        '"möchte"nin geçmişi yoktur; yerine **wollte** kullanılır.',
      ],
      table: {
        head: ['', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
        rows: [
          ['ich / er', 'konnte', 'musste', 'wollte', 'durfte', 'sollte'], ['du', 'konntest', 'musstest', 'wolltest', 'durftest', 'solltest'],
          ['wir / sie / Sie', 'konnten', 'mussten', 'wollten', 'durften', 'sollten'], ['ihr', 'konntet', 'musstet', 'wolltet', 'durftet', 'solltet'],
        ],
      },
      examples: [
        { de: 'Ich konnte gestern nicht kommen.', tr: 'Dün gelemedim.' },
        { de: 'Wir mussten lange warten.', tr: 'Uzun süre beklemek zorunda kaldık.' },
      ],
    },
    {
      heading: 'Metinlerde: kam, sagte',
      body: ['Hikâye ve haberlerde diğer fiiller de Präteritum ile görülür. Düzenli: **sag-te**. Düzensiz: **kam, ging, gab, sah**. Şimdilik tanıman yeter.'],
      examples: [
        { de: 'Sie kam spät nach Hause.', tr: 'Eve geç geldi.' },
        { de: 'Er sagte nichts.', tr: 'Hiçbir şey söylemedi.' },
      ],
    },
  ],
  quiz: [
    { q: 'Gestern ___ ich krank.', options: ['war', 'bin', 'hatte'], answer: 0, why: '"krank sein" ifadesinin geçmişi: ich war krank.' },
    { q: 'Wir ___ gestern keine Zeit.', options: ['waren', 'hattet', 'hatten'], answer: 2, why: '"Zeit haben" ifadesinin geçmişi; wir hatten.' },
    { q: 'Er ___ gestern nicht kommen. (gelemedi)', options: ['kann', 'konnte', 'konntet'], answer: 1, why: 'Geçmişte olan bir şey: konnte. er biçimi -t almaz.' },
    { q: 'Ich ___ gestern lange arbeiten. (zorundaydım)', options: ['muss', 'müsste', 'musste'], answer: 2, why: 'müssen > musste; geçmişte ü noktaları düşer.' },
    { q: 'Dün sinemaya gitmek istiyordum: Ich ___ gestern ins Kino gehen.', options: ['möchte', 'wollte', 'will'], answer: 1, why: '"möchte" geçmiş zaman olmaz; yerine "wollte" kullanılır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=YWK3WEL-RZM', title: 'A2 Genel Almanca Dersleri | 6.Bölüm | Präteritum Geçmiş Zaman Konu Anlatımı "haben" ve "sein"', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
