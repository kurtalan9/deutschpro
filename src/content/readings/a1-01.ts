import type { Reading } from '../schema'

export default {
  id: 'r-a1-01', level: 'A1', unit: 'a1-01', kind: 'dialog',
  title: 'Im Deutschkurs', titleTr: 'Almanca kursunda',
  lines: [
    { who: 'Lena', de: 'Hallo! Ich bin Lena. Wie heißt du?', tr: 'Merhaba! Ben Lena. Senin adın ne?' },
    { who: 'Deniz', de: 'Hallo Lena! Ich heiße Deniz.', tr: 'Merhaba Lena! Benim adım Deniz.' },
    { who: 'Lena', de: 'Freut mich! Woher kommst du?', tr: 'Memnun oldum! Nerelisin?' },
    { who: 'Deniz', de: 'Ich komme aus der Türkei, aus Izmir. Und du?', tr: 'Türkiye\'den, İzmir\'den geliyorum. Ya sen?' },
    { who: 'Lena', de: 'Ich komme aus Hamburg. Wohnst du auch hier in Köln?', tr: 'Ben Hamburgluyum. Sen de burada, Köln\'de mi oturuyorsun?' },
    { who: 'Deniz', de: 'Ja, ich wohne in Köln. Die Stadt ist schön und die Leute sind nett.', tr: 'Evet, Köln\'de oturuyorum. Şehir güzel ve insanlar nazik.' },
    { who: 'Lena', de: 'Du sprichst sehr gut Deutsch!', tr: 'Çok iyi Almanca konuşuyorsun!' },
    { who: 'Deniz', de: 'Danke! Ich lerne jetzt Deutsch. Wer ist das?', tr: 'Teşekkürler! Şu an Almanca öğreniyorum. Bu kim?' },
    { who: 'Lena', de: 'Das ist Tom. Er ist mein Freund.', tr: 'Bu Tom. O benim arkadaşım.' },
  ],
  gloss: { Türkei: 'Türkiye (die Türkei)', schön: 'güzel', freut: 'sevindirir (Freut mich: Memnun oldum)', danke: 'teşekkürler' },
  questions: [
    { q: 'Woher kommt Deniz?', options: ['aus Hamburg', 'aus der Türkei', 'aus Köln'], answer: 1, why: 'Deniz "Ich komme aus der Türkei" diyor.' },
    { q: 'Wo wohnt Deniz jetzt?', options: ['in Köln', 'in Izmir', 'in Hamburg'], answer: 0, why: '"Ich wohne in Köln." İzmir geldiği şehir, Köln oturduğu şehir.' },
    { q: 'Wer ist Tom?', options: ['der Freund von Lena', 'der Freund von Deniz', 'Herr Koch'], answer: 0, why: 'Lena, Tom için "mein Freund" diyor.' },
  ],
} satisfies Reading as Reading
