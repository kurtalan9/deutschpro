import type { Lesson } from '../schema'

export default {
  id: 'g-nicht-kein', level: 'A1', title: 'Olumsuzluk: nicht ve kein', titleDe: 'Negation: nicht und kein',
  summary: 'Türkçedeki -me/-ma, "değil" ve "yok" için Almancada iki kelime vardır: isim için çoğunlukla "kein", geri kalan her şey için "nicht".',
  sections: [
    {
      heading: 'Hangisi?',
      body: [
        '**kein**: olumlu cümlede "ein/eine" olan ya da artikelsiz isimler için. "ein" gibi ek alır.',
        '**nicht**: fiil, sıfat, yer ve zaman için; ayrıca "der/die/das", "mein/dein" ya da özel isim varsa.',
      ],
      table: {
        head: ['olumlu', 'olumsuz', 'neden'],
        rows: [
          ['Ich habe **ein** Auto.', 'Ich habe **kein** Auto.', '"ein" var'],
          ['Ich habe Zeit.', 'Ich habe **keine** Zeit.', 'artikelsiz isim'],
          ['Das ist mein Auto.', 'Das ist **nicht** mein Auto.', 'iyelik var'],
          ['Ich arbeite heute.', 'Ich arbeite heute **nicht**.', 'fiil'],
          ['Das ist teuer.', 'Das ist **nicht** teuer.', 'sıfat'],
        ],
      },
    },
    {
      heading: '"nicht" nereye gelir?',
      body: [
        'Bütün cümleyi olumsuz yapıyorsa **sona** gelir: Ich verstehe das **nicht**.',
        'Sıfattan, yer bildiren öğeden ve cümle sonundaki fiil parçasından **önce** gelir.',
      ],
      examples: [
        { de: 'Ich wohne nicht in Berlin.', tr: 'Berlin\'de oturmuyorum.' },
        { de: 'Er kann heute nicht kommen.', tr: 'Bugün gelemez.' },
        { de: 'Ich rufe dich nicht an.', tr: 'Seni aramıyorum.' },
      ],
    },
    {
      heading: 'Olumsuz soruya "evet": doch',
      body: ['Olumsuz soruya olumlu yanıt verirken "ja" değil **doch** denir.'],
      examples: [{ de: 'Hast du kein Auto? – Doch, ich habe ein Auto.', tr: 'Araban yok mu? – Var, arabam var.' }],
    },
  ],
  quiz: [
    { q: 'Ich habe ___ Auto.', options: ['nicht', 'kein', 'keine'], answer: 1, why: 'Olumlusu "ein Auto"; nötr isimde "kein" ek almaz.' },
    { q: 'Der Kaffee ist ___ heiß.', options: ['kein', 'keinen', 'nicht'], answer: 2, why: '"heiß" sıfattır; sıfat "nicht" ile olumsuz olur.' },
    { q: 'Das ist ___ mein Buch.', options: ['nicht', 'kein', 'keine'], answer: 0, why: '"mein" gibi bir iyelik kelimesi varsa "nicht" kullanılır.' },
    { q: '"Bugün çalışmıyorum." Hangisi doğru?', options: ['Ich nicht arbeite heute.', 'Ich arbeite heute kein.', 'Ich arbeite heute nicht.'], answer: 2, why: 'Fiil 2. sırada kalır; cümlenin tamamını olumsuz yapan "nicht" sona gelir.' },
    { q: 'Hast du keine Zeit? – ___, ich habe Zeit.', options: ['Ja', 'Doch', 'Nein'], answer: 1, why: 'Olumsuz soruya olumlu yanıt "doch" ile verilir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=cn1uI0zXysE', title: '16. DERS - Almanca A1 / Almanca OLUMSUZLUK Kein und Nicht / Kein ve Nicht Arasındaki Fark', channel: 'Eylülce Almanca ' },
} satisfies Lesson as Lesson
