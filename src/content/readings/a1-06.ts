import type { Reading } from '../schema'

export default {
  id: 'r-a1-06', level: 'A1', unit: 'a1-06', kind: 'text',
  title: 'Eine Jacke für Leon', titleTr: 'Leon için bir ceket',
  lines: [
    { de: 'Heute ist Samstag und Karin will mit ihrem Sohn Leon einkaufen.', tr: 'Bugün cumartesi ve Karin, oğlu Leon ile alışveriş yapmak istiyor.' },
    { de: 'Leon braucht eine Jacke und Schuhe.', tr: 'Leon\'un bir cekete ve ayakkabıya ihtiyacı var.' },
    { de: 'Im Geschäft sucht Leon zuerst eine Jacke.', tr: 'Mağazada Leon önce bir ceket arıyor.' },
    { de: 'Er findet eine Jacke in Blau und darf sie anprobieren.', tr: 'Mavi bir ceket buluyor ve onu deneyebiliyor.' },
    { de: 'Die Farbe ist schön, aber die Jacke ist zu klein.', tr: 'Renk güzel ama ceket fazla küçük.' },
    { de: 'Der Verkäufer ist nett und bringt die Jacke in Größe 152.', tr: 'Satıcı nazik ve ceketin 152 bedenini getiriyor.' },
    { de: 'Die Jacke gefällt Leon sehr gut und sie kostet nur dreißig Euro.', tr: 'Ceket Leon\'un çok hoşuna gidiyor ve yalnızca otuz avro.' },
    { de: 'Die Schuhe sind auch schön, aber sie kosten neunzig Euro.', tr: 'Ayakkabılar da güzel ama doksan avro.' },
    { de: 'Das ist zu teuer. Karin kauft nur die Jacke.', tr: 'Bu fazla pahalı. Karin yalnızca ceketi alıyor.' },
    { de: 'An der Kasse kann sie mit Karte bezahlen.', tr: 'Kasada kartla ödeyebiliyor.' },
  ],
  gloss: { an: '-de, -da (an der Kasse: kasada)', Karte: 'kart (die Karte)', sie: 'o; onu (dişil); onlar', zu: 'fazla, aşırı', dreißig: 'otuz', neunzig: 'doksan', Blau: 'mavi (renk adı)' },
  questions: [
    { q: 'Was braucht Leon?', options: ['eine Hose und ein Hemd', 'eine Jacke und Schuhe', 'eine Tasche'], answer: 1, why: '"Leon braucht eine Jacke und Schuhe."' },
    { q: 'Was bringt der Verkäufer?', options: ['die Jacke in Größe 152', 'die Jacke in Rot', 'die Schuhe'], answer: 0, why: 'İlk ceket fazla küçük olduğu için satıcı 152 bedeni getiriyor.' },
    { q: 'Warum kauft Karin die Schuhe nicht?', options: ['Sie sind zu klein.', 'Die Farbe ist nicht schön.', 'Sie sind zu teuer.'], answer: 2, why: 'Ayakkabılar doksan avro; metin "Das ist zu teuer" diyor. Fazla küçük olan ilk ceketti.' },
  ],
} satisfies Reading as Reading
