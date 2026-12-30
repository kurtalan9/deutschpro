import type { Reading } from '../schema'

export default {
  id: 'r-a1-07', level: 'A1', unit: 'a1-07', kind: 'dialog',
  title: 'Ist die Wohnung noch frei?', titleTr: 'Daire hâlâ boş mu?',
  lines: [
    { who: 'Zeynep', de: 'Guten Tag, Herr Becker! Ist die Wohnung noch frei?', tr: 'İyi günler Bay Becker! Daire hâlâ boş mu?' },
    { who: 'Herr Becker', de: 'Ja, sie ist noch frei. Herzlich willkommen!', tr: 'Evet, hâlâ boş. Hoş geldiniz!' },
    { who: 'Zeynep', de: 'Danke! Wie viele Zimmer hat die Wohnung?', tr: 'Teşekkürler! Dairenin kaç odası var?' },
    { who: 'Herr Becker', de: 'Zwei Zimmer, eine Küche und ein Bad. Das Wohnzimmer ist groß und hell.', tr: 'İki oda, bir mutfak ve bir banyo. Oturma odası büyük ve aydınlık.' },
    { who: 'Zeynep', de: 'Und wo steht die Waschmaschine?', tr: 'Peki çamaşır makinesi nerede duruyor?' },
    { who: 'Herr Becker', de: 'Im Bad, neben der Dusche. In der Küche gibt es einen Herd und einen Kühlschrank.', tr: 'Banyoda, duşun yanında. Mutfakta bir ocak ve bir buzdolabı var.' },
    { who: 'Zeynep', de: 'Sehr schön! Gibt es auch einen Balkon?', tr: 'Çok güzel! Balkon da var mı?' },
    { who: 'Herr Becker', de: 'Nein, leider nicht. Aber Sie können im Garten sitzen.', tr: 'Hayır, maalesef yok. Ama bahçede oturabilirsiniz.' },
    { who: 'Zeynep', de: 'Und die Nachbarn? Sind sie laut?', tr: 'Ya komşular? Gürültücüler mi?' },
    { who: 'Herr Becker', de: 'Nein, das Haus ist sehr ruhig. Ich wohne auch hier, im ersten Stock.', tr: 'Hayır, bina çok sakin. Ben de burada, birinci katta oturuyorum.' },
    { who: 'Zeynep', de: 'Wie hoch ist die Miete?', tr: 'Kira ne kadar?' },
    { who: 'Herr Becker', de: 'Sechshundert Euro im Monat.', tr: 'Ayda altı yüz avro.' },
  ],
  gloss: {
    steht: 'duruyor (stehen)', gibt: 'es gibt: var', viele: 'çok, kaç (wie viele: kaç tane)', herzlich: 'içten (Herzlich willkommen: Hoş geldiniz)', willkommen: 'hoş geldiniz',
    danke: 'teşekkürler', hoch: 'yüksek', ersten: 'birinci', sechshundert: 'altı yüz',
  },
  questions: [
    { q: 'Wo steht die Waschmaschine?', options: ['in der Küche', 'im Bad', 'im Garten'], answer: 1, why: 'Herr Becker "Im Bad, neben der Dusche" diyor.' },
    { q: 'Was hat die Wohnung nicht?', options: ['eine Küche', 'ein Bad', 'einen Balkon'], answer: 2, why: 'Balkon sorusuna yanıt "Nein, leider nicht". Yalnızca bahçe var.' },
    { q: 'Wo wohnt Herr Becker?', options: ['im ersten Stock', 'im zweiten Stock', 'nicht im Haus'], answer: 0, why: '"Ich wohne auch hier, im ersten Stock."' },
  ],
} satisfies Reading as Reading
