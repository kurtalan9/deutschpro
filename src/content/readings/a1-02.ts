import type { Reading } from '../schema'

export default {
  id: 'r-a1-02', level: 'A1', unit: 'a1-02', kind: 'dialog',
  title: 'Hast du am Samstag Zeit?', titleTr: 'Cumartesi vaktin var mı?',
  lines: [
    { who: 'Eva', de: 'Hallo Tom! Hast du heute Zeit?', tr: 'Merhaba Tom! Bugün vaktin var mı?' },
    { who: 'Tom', de: 'Nein, heute habe ich keine Zeit. Mein Kurs beginnt um sechs.', tr: 'Hayır, bugün vaktim yok. Kursum altıda başlıyor.' },
    { who: 'Eva', de: 'Und wie lange dauert der Kurs?', tr: 'Peki kurs ne kadar sürüyor?' },
    { who: 'Tom', de: 'Zwei Stunden. Um acht ist es schon spät.', tr: 'İki saat. Sekizde vakit geç oluyor.' },
    { who: 'Eva', de: 'Hast du am Samstag Zeit? Der Film beginnt um halb neun.', tr: 'Cumartesi vaktin var mı? Film sekiz buçukta başlıyor.' },
    { who: 'Tom', de: 'Am Samstag? Ja, das ist gut!', tr: 'Cumartesi mi? Evet, olur!' },
    { who: 'Eva', de: 'Wie ist deine Nummer?', tr: 'Numaran kaç?' },
    { who: 'Tom', de: 'Meine Nummer ist null eins sieben zwei, fünf fünf drei.', tr: 'Numaram sıfır bir yedi iki, beş beş üç.' },
    { who: 'Eva', de: 'Danke! Bis Samstag!', tr: 'Teşekkürler! Cumartesi görüşürüz!' },
  ],
  gloss: { Film: 'film (der Film)', lange: 'uzun süre', schon: 'artık, çoktan', bis: '-e kadar; (vedada) görüşürüz', danke: 'teşekkürler' },
  questions: [
    { q: 'Wann beginnt der Kurs von Tom?', options: ['um sechs', 'um acht', 'um halb neun'], answer: 0, why: '"Mein Kurs beginnt um sechs."' },
    { q: '"Halb neun" saat kaçtır?', options: ['9:30', '8:30', '9:00'], answer: 1, why: 'Almancada "halb neun", dokuza yarım saat var demektir: 8:30.' },
    { q: 'Wann haben Eva und Tom Zeit?', options: ['heute', 'morgen', 'am Samstag'], answer: 2, why: 'Tom "Am Samstag? Ja, das ist gut!" diyor.' },
  ],
} satisfies Reading as Reading
