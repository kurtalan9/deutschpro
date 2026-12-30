import type { Lesson } from '../schema'

export default {
  id: 'g-praepositionen', level: 'A1', title: 'Temel edatlar', titleDe: 'Präpositionen: Zeit, Ort, Art',
  summary: 'Türkçede ekle söylediğimizi (-de, -den, ile) Almancada ismin önündeki edat söyler. Edatlar bire bir çevrilmez; kalıbıyla öğren.',
  sections: [
    {
      heading: 'Zaman',
      body: ['Türkçedeki tek "-de/-da" ekinin karşılığı zamana göre değişir.', 'Yıl edatsız söylenir: Ich bin 1998 geboren ("in 1998" değil).'],
      table: {
        head: ['edat', 'ne ile', 'örnek'],
        rows: [
          ['um', 'saat', 'um 8 Uhr'], ['am', 'gün, tarih, gün bölümü', 'am Montag, am 3. Mai, am Abend'],
          ['im', 'ay, mevsim', 'im Juli, im Winter'], ['von … bis', 'başlangıç ve bitiş', 'von 9 bis 17 Uhr'],
          ['vor / nach', 'önce / sonra', 'vor dem Essen, nach der Arbeit'],
        ],
      },
      examples: [{ de: 'In der Nacht schlafe ich.', tr: 'Geceleyin uyurum. (İstisna: am değil, in der Nacht)' }],
    },
    {
      heading: 'Yer ve kişi',
      body: ['"-den" için iki edat vardır: bir yerin içinden ya da köken **aus**, bir kişiden ya da noktadan **von**.'],
      table: {
        head: ['edat', 'anlam', 'örnek'],
        rows: [
          ['aus + Dativ', '-den (köken, içinden)', 'Ich komme aus der Türkei.'], ['von + Dativ', '-den (kişi, nokta)', 'Die Karte ist von Eva.'],
          ['bei + Dativ', 'yanında, -in evinde, firmada', 'Ich bin bei meiner Tante.'], ['in + Dativ', '-in içinde, -de', 'Ich wohne in Köln.'],
        ],
      },
    },
    {
      heading: 'Nasıl, kiminle, kimin için?',
      body: ['**mit** Dativ alır; **ohne** ve **für** Akkusativ alır.', 'Taşıtla gitmek **mit** ile söylenir: mit dem Bus. Yürüyerek ise: **zu Fuß**.'],
      examples: [
        { de: 'Ich fahre mit dem Zug.', tr: 'Trenle gidiyorum.' },
        { de: 'Einen Tee ohne Zucker, bitte.', tr: 'Şekersiz bir çay lütfen.' },
        { de: 'Das Geschenk ist für meinen Vater.', tr: 'Hediye babam için.' },
      ],
    },
  ],
  quiz: [
    { q: 'Der Kurs beginnt ___ 9 Uhr.', options: ['am', 'um', 'im'], answer: 1, why: 'Saat ile "um" kullanılır.' },
    { q: '___ Montag habe ich frei.', options: ['Am', 'Im', 'Um'], answer: 0, why: 'Günler "am" alır.' },
    { q: '___ Sommer fahren wir ans Meer.', options: ['Am', 'Um', 'Im'], answer: 2, why: 'Mevsim ve aylar "im" alır.' },
    { q: 'Das Geschenk ist ___ meinen Bruder.', options: ['mit', 'für', 'von'], answer: 1, why: '"meinen" Akkusativdir; Akkusativ alan ve "için" diyen edat "für". "mit" ve "von" Dativ ister.' },
    { q: 'Ich arbeite ___ 8 ___ 16 Uhr.', options: ['von / bis', 'am / um', 'im / bis'], answer: 0, why: '"-den -e kadar" zaman aralığı von … bis ile söylenir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=pdbFERvxSDE', title: 'A1 Almanca Dersi | Zaman Edatları: 10 Dakikada Temporale Präpositionen!', channel: 'Kampus Almanca' },
} satisfies Lesson as Lesson
