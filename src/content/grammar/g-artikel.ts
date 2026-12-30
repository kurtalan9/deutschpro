import type { Lesson } from '../schema'

export default {
  id: 'g-artikel', level: 'A1', title: 'Artikel: der, die, das', titleDe: 'Artikel und Genus',
  summary: 'Her Almanca ismin bir cinsiyeti vardır ve bunu artikel gösterir. Türkçede karşılığı olmadığı için ismi baştan artikeliyle birlikte öğren.',
  sections: [
    {
      heading: 'Üç cinsiyet, tek çoğul',
      body: [
        'Eril isimler {m:der}, dişil isimler {f:die}, nötr isimler {n:das} alır. Bu dil bilgisel bir cinsiyettir; eşyanın gerçek cinsiyetiyle ilgisi yoktur.',
        'Çoğulda cinsiyet farkı kaybolur: Nominativ çoğulda bütün isimler **die** alır.',
      ],
      table: {
        head: ['', 'eril', 'dişil', 'nötr', 'çoğul'],
        rows: [
          ['belirli', '{m:der} Tisch', '{f:die} Lampe', '{n:das} Buch', 'die Tische'],
          ['belirsiz', '{m:ein} Tisch', '{f:eine} Lampe', '{n:ein} Buch', 'Tische'],
          ['olumsuz', '{m:kein} Tisch', '{f:keine} Lampe', '{n:kein} Buch', 'keine Tische'],
        ],
      },
    },
    {
      heading: 'der mi, ein mi?',
      body: [
        '**ein / eine**: bir şeyden ilk kez söz ederken. **der / die / das**: hangisi olduğu belliyken.',
        'Çoğulda "ein" yoktur: Das sind Bücher. (Bunlar kitap.)',
      ],
      examples: [
        { de: 'Das ist ein Buch. Das Buch ist neu.', tr: 'Bu bir kitap. Kitap yeni.' },
        { de: 'Da ist eine Frau. Die Frau heißt Eva.', tr: 'Orada bir kadın var. Kadının adı Eva.' },
      ],
    },
    {
      heading: 'Son ekten artikel tahmini',
      body: [
        'Bazı son ekler artikeli güvenle gösterir. Listede olmayan kelimelerde tahmin etme, artikeliyle ezberle.',
        'Birleşik kelimede artikeli **son kelime** belirler: das Haus + die Tür = die Haustür.',
      ],
      table: {
        head: ['artikel', 'son ekler', 'örnek'],
        rows: [
          ['{f:die}', '-ung, -heit, -keit, -schaft, -tion, -tät', '{f:die} Wohnung, {f:die} Freiheit'],
          ['{n:das}', '-chen, -lein, çoğu -ment ve -um', '{n:das} Mädchen, {n:das} Dokument'],
          ['{m:der}', '-ling, -ismus, meslek/kişi bildiren -er', '{m:der} Frühling, {m:der} Lehrer'],
        ],
      },
    },
  ],
  quiz: [
    { q: '___ Wohnung ist groß.', options: ['Der', 'Die', 'Das'], answer: 1, why: '-ung ile biten isimler dişildir: die Wohnung.' },
    { q: '___ Mädchen heißt Lena.', options: ['Der', 'Die', 'Das'], answer: 2, why: '-chen küçültme ekidir ve ismi nötr yapar. Gerçek cinsiyet önemli değildir.' },
    { q: 'Das ist ___ Tisch. (der Tisch)', options: ['ein', 'eine', 'einen'], answer: 0, why: 'Eril isim Nominativde "ein" alır.' },
    { q: 'die Haustür: neden "die"?', options: ['"Haus" dişil olduğu için', '"Tür" dişil olduğu için', 'Bütün birleşik isimler "die" aldığı için'], answer: 1, why: 'Birleşik isimde artikeli son kelime belirler: die Tür.' },
    { q: '"das Buch" çoğul olunca hangi artikeli alır?', options: ['das', 'der', 'die'], answer: 2, why: 'Nominativ çoğulda bütün isimler "die" alır: die Bücher.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=xuGd4VhB4cc', title: '18. Ders | Almanca A1 Dersleri | Artikel (der/die/das)', channel: 'Hadi Almanca' },
} satisfies Lesson as Lesson
