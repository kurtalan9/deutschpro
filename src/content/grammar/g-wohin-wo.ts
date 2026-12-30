import type { Lesson } from '../schema'

export default {
  id: 'g-wohin-wo', level: 'A1', title: 'Nereye, nerede: nach, in, zu, an', titleDe: 'Wohin? Wo?',
  summary: 'Türkçede "-e" ve "-de" yeter; Almancada edatı gidilen yerin türü belirler. Her yeri "nereye" ve "nerede" çifti olarak öğren.',
  sections: [
    {
      heading: 'Yer türüne göre çiftler',
      body: ['**wohin** (nereye) hareketi, **wo** (nerede) bulunmayı sorar.'],
      table: {
        head: ['yer', 'wohin? (nereye)', 'wo? (nerede)'],
        rows: [
          ['şehir, artikelsiz ülke', '**nach** Köln, **nach** Deutschland', '**in** Köln, **in** Deutschland'],
          ['artikelli ülke', '**in die** Türkei, **in die** Schweiz', '**in der** Türkei, **in der** Schweiz'],
          ['ev', '**nach** Hause', '**zu** Hause'],
          ['bina, kapalı yer', '**ins** Kino, **in die** Schule', '**im** Kino, **in der** Schule'],
          ['kişi, meslek sahibi', '**zum** Arzt, **zu** Eva', '**beim** Arzt, **bei** Eva'],
          ['su kenarı', '**ans** Meer, **an den** See', '**am** Meer, **am** See'],
        ],
      },
    },
    {
      heading: 'Sık yapılan hatalar',
      body: [
        '"Türkiye" Almancada artikellidir: {f:die} Türkei. Bu yüzden "nach Türkei" değil, **in die Türkei**.',
        '**nach Hause** eve (hareket), **zu Hause** evde (bulunma). İkisi karışırsa anlam değişir.',
        '**zu** bir hedefe yönelmeyi bildirir: **zum** Bahnhof (gara), **zur** Post (postaneye). Kişilere hep **zu** ile gidilir.',
      ],
      examples: [
        { de: 'Im Sommer fliegen wir in die Türkei.', tr: 'Yazın Türkiye\'ye uçuyoruz.' },
        { de: 'Ich gehe jetzt nach Hause.', tr: 'Şimdi eve gidiyorum.' },
        { de: 'Heute bin ich zu Hause.', tr: 'Bugün evdeyim.' },
        { de: 'Wie komme ich zum Bahnhof?', tr: 'Gara nasıl giderim?' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich fahre morgen ___ Berlin. (Berlin\'e)', options: ['in', 'nach', 'zu'], answer: 1, why: 'Şehirlere giderken "nach" kullanılır.' },
    { q: 'Wir fliegen ___ Türkei.', options: ['nach', 'zur', 'in die'], answer: 2, why: '"die Türkei" artikellidir; gidilen yer: in die Türkei.' },
    { q: 'Ich bin heute ___. (evde)', options: ['zu Hause', 'nach Hause', 'zum Haus'], answer: 0, why: 'Bulunma "zu Hause", eve doğru hareket "nach Hause".' },
    { q: 'Er ist krank. Er geht ___ Arzt.', options: ['nach', 'zum', 'beim'], answer: 1, why: 'Kişilere "zu" ile gidilir: zu dem = zum. "beim Arzt" doktorda demektir.' },
    { q: 'Wo ist Lena? – ___ Schule.', options: ['In die', 'Nach', 'In der'], answer: 2, why: '"wo" bulunulan yeri sorar: in + Dativ = in der Schule.' },
    { q: 'Wohin fahrt ihr? – ___ Meer.', options: ['Ans', 'Am', 'Nach'], answer: 0, why: 'Su kenarına gitmek an + Akkusativ: an das = ans. "am Meer" deniz kenarında demektir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=QxAcDNJibpM', title: 'Almanca \'\' zu,nach,in\'\' Präpositionen\'( Konu Anlatımı )', channel: 'Meraklı Akademi' },
} satisfies Lesson as Lesson
