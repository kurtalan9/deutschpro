import type { Lesson } from '../schema'

export default {
  id: 'g-konjunktiv2', level: 'A2', title: 'Konjunktiv II: hätte, wäre, könnte', titleDe: 'Konjunktiv II',
  summary: 'Kibar rica, dilek, öneri ve gerçek olmayan durumlar için kullanılır. Türkçedeki "-ebilir misin?", "olsaydı", "yapardım" gibi.',
  sections: [
    {
      heading: 'Biçimler',
      body: [
        'Präteritum ile farkı noktalardadır: hatte (vardı) / **hätte** (olsaydı), konnte (yapabildi) / **könnte** (yapabilirdi). İstisna **sollen**: iki biçim de aynıdır, **sollte**.',
        'Diğer fiillerde kolay yol: **würde + mastar**: ich würde kaufen.',
      ],
      table: {
        head: ['', 'haben', 'sein', 'werden', 'können', 'sollen'],
        rows: [
          ['ich / er', 'hätte', 'wäre', 'würde', 'könnte', 'sollte'], ['du', 'hättest', 'wärst', 'würdest', 'könntest', 'solltest'],
          ['wir / sie / Sie', 'hätten', 'wären', 'würden', 'könnten', 'sollten'], ['ihr', 'hättet', 'wärt', 'würdet', 'könntet', 'solltet'],
        ],
      },
    },
    {
      heading: 'Kullanım',
      body: ['**könntest du …?** kibar rica; **du solltest …** tavsiye; **ich hätte / wäre gern …** dilek; **an deiner Stelle würde ich …** "senin yerinde olsam".'],
      examples: [
        { de: 'Könnten Sie mir bitte helfen?', tr: 'Bana yardım edebilir misiniz lütfen?' },
        { de: 'Du solltest mehr schlafen.', tr: 'Daha çok uyumalısın.' },
        { de: 'Ich wäre jetzt gern am Meer.', tr: 'Şimdi deniz kenarında olmak isterdim.' },
        { de: 'An deiner Stelle würde ich zum Arzt gehen.', tr: 'Senin yerinde olsam doktora giderdim.' },
      ],
    },
    {
      heading: 'Gerçek olmayan koşul',
      body: ['Koşul gerçek değilse **iki cümle de** Konjunktiv II olur. Yan cümlede fiil yine sondadır.'],
      examples: [{ de: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.', tr: 'Daha çok vaktim olsaydı daha çok okurdum.' }],
    },
  ],
  quiz: [
    { q: '___ du mir bitte helfen? (kibar rica)', options: ['Könntest', 'Konntest', 'Könntet'], answer: 0, why: 'Kibar rica Konjunktiv II ister: könntest. "konntest" geçmiş zamandır.' },
    { q: 'Ich ___ jetzt gern am Meer.', options: ['hätte', 'würde', 'wäre'], answer: 2, why: '"olmak" anlamı var, başka fiil yok: sein > wäre.' },
    { q: 'An deiner Stelle ___ ich mehr lernen.', options: ['hätte', 'würde', 'wäre'], answer: 1, why: 'Cümlede başka bir mastar (lernen) var: würde + mastar.' },
    { q: 'Wenn ich mehr Zeit ___, würde ich mehr lesen.', options: ['hätte', 'hatte', 'wäre'], answer: 0, why: '"Zeit haben" ve gerçek olmayan koşul: hätte. "hatte" geçmiş zamandır.' },
    { q: 'Du bist krank. Du ___ zum Arzt gehen.', options: ['sollte', 'solltet', 'solltest'], answer: 2, why: 'Tavsiye sollen fiilinin Konjunktiv II biçimiyle verilir; "du" ile solltest.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=QU7uP_MPxIk', title: 'A2 Genel Almanca Dersleri | 25.Bölüm | Konjunktiv 2: Wünsche | hätte-wäre-würde', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
