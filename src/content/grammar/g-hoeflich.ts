import type { Lesson } from '../schema'

export default {
  id: 'g-hoeflich', level: 'A1', title: 'Kibar istek: möchte, hätte gern, würde gern', titleDe: 'Höfliche Wünsche',
  summary: 'Kafede, mağazada ya da randevu alırken "ich will" kaba kaçar. Bu üç kalıbı şimdilik kurallarını çözmeden, hazır kalıp olarak öğren.',
  sections: [
    {
      heading: 'Üç kalıp',
      body: [
        '**hätte gern** yanına yalnızca **isim** alır, **würde gern** ise bir **fiil** ister. **möchte** ikisiyle de olur.',
        'İstenen şey eril ise **einen** olur: Ich hätte gern **einen** Kaffee.',
      ],
      table: {
        head: ['kalıp', 'ardından', 'örnek'],
        rows: [
          ['ich möchte', 'isim ya da mastar', 'Ich möchte einen Tee. / Ich möchte zahlen.'],
          ['ich hätte gern', 'isim', 'Ich hätte gern ein Wasser.'],
          ['ich würde gern', 'mastar (sonda)', 'Ich würde gern einen Termin machen.'],
        ],
      },
      examples: [
        { de: 'Was möchten Sie trinken?', tr: 'Ne içmek istersiniz?' },
        { de: 'Ich hätte gern zwei Brötchen, bitte.', tr: 'İki küçük ekmek rica ediyorum.' },
        { de: 'Wir würden gern am Fenster sitzen.', tr: 'Pencere kenarında oturmak isteriz.' },
      ],
    },
    {
      heading: 'Çekim',
      body: [
        '**er/sie/es** biçimi **ich** biçimiyle aynıdır; -t almaz: er möchte.',
        'Bu bir geçmiş zaman değildir. "İsterdim" gibi duyulsa da şimdiki isteği kibarca söyler.',
      ],
      table: {
        head: ['', 'möchte', 'hätte', 'würde'],
        rows: [
          ['ich', 'möchte', 'hätte', 'würde'], ['du', 'möchtest', 'hättest', 'würdest'], ['er / sie / es', 'möchte', 'hätte', 'würde'],
          ['wir', 'möchten', 'hätten', 'würden'], ['ihr', 'möchtet', 'hättet', 'würdet'], ['sie / Sie', 'möchten', 'hätten', 'würden'],
        ],
      },
    },
  ],
  quiz: [
    { q: 'Kafede kibarca sipariş veriyorsun. Hangisi uygun?', options: ['Ich will einen Kaffee.', 'Ich hätte gern einen Kaffee.', 'Kaffee! Schnell!'], answer: 1, why: '"ich hätte gern" kibar sipariş kalıbıdır; "ich will" kaba duyulur.' },
    { q: 'Ich würde gern Deutsch ___.', options: ['lerne', 'gelernt', 'lernen'], answer: 2, why: '"würde gern" ile fiil mastar halinde sona gelir.' },
    { q: 'Er ___ einen Tee.', options: ['möchte', 'möchtet', 'möchtest'], answer: 0, why: 'er/sie/es biçimi -t almaz: er möchte.' },
    { q: 'Ich hätte gern ___ Apfelsaft. (der Apfelsaft)', options: ['ein', 'einen', 'eine'], answer: 1, why: 'İstenen şey nesnedir (Akkusativ); erilde einen.' },
    { q: 'Ich ___ gern ins Kino gehen.', options: ['hätte', 'habe', 'würde'], answer: 2, why: 'Cümlede ikinci fiil (gehen) var; bu yüzden würde gern gerekir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=cjMQtic99fM', title: 'Möchten mi, Wollen mi, Hätte gern mi? | Almanca’da Dilek Kalıpları', channel: 'Hallo Klasse Almanca' },
} satisfies Lesson as Lesson
