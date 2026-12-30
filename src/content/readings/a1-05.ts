import type { Reading } from '../schema'

export default {
  id: 'r-a1-05', level: 'A1', unit: 'a1-05', kind: 'dialog',
  title: 'Im Restaurant', titleTr: 'Restoranda',
  lines: [
    { who: 'Kellner', de: 'Guten Abend! Möchten Sie bestellen?', tr: 'İyi akşamlar! Sipariş vermek ister misiniz?' },
    { who: 'Frau Kaya', de: 'Ja, bitte. Ich hätte gern eine Suppe und den Fisch mit Kartoffeln.', tr: 'Evet, lütfen. Bir çorba ve patatesli balık rica ediyorum.' },
    { who: 'Herr Weber', de: 'Ich esse kein Fleisch und keinen Fisch. Was haben Sie ohne Fleisch?', tr: 'Ben et ve balık yemiyorum. Etsiz neyiniz var?' },
    { who: 'Kellner', de: 'Wir haben Reis mit Gemüse. Das ist sehr lecker!', tr: 'Sebzeli pilavımız var. Çok lezzetlidir!' },
    { who: 'Herr Weber', de: 'Gut, dann nehme ich den Reis. Und einen Salat, bitte.', tr: 'Tamam, o zaman pilavı alıyorum. Bir de salata lütfen.' },
    { who: 'Kellner', de: 'Und was möchten Sie trinken?', tr: 'Peki ne içmek istersiniz?' },
    { who: 'Frau Kaya', de: 'Ich nehme ein Glas Wasser.', tr: 'Ben bir bardak su alıyorum.' },
    { who: 'Herr Weber', de: 'Und ich möchte einen Apfelsaft.', tr: 'Ben de bir elma suyu istiyorum.' },
    { who: 'Kellner', de: 'Guten Appetit!', tr: 'Afiyet olsun!' },
    { who: 'Frau Kaya', de: 'Der Fisch schmeckt sehr gut! Und wie ist dein Reis?', tr: 'Balığın tadı çok güzel! Senin pilavın nasıl?' },
    { who: 'Herr Weber', de: 'Auch gut! Aber jetzt habe ich keinen Hunger mehr. Zahlen, bitte!', tr: 'O da güzel! Ama artık karnım tok. Hesap lütfen!' },
  ],
  gloss: {
    hätte: 'hätte gern: rica ediyorum, istiyorum (kibar)', Apfelsaft: 'elma suyu (der Apfelsaft)', Appetit: 'iştah (Guten Appetit: Afiyet olsun)',
    mehr: 'keinen ... mehr: artık ... yok', zahlen: 'ödemek (Zahlen, bitte: Hesap lütfen)', dann: 'o zaman, öyleyse',
  },
  questions: [
    { q: 'Was isst Frau Kaya?', options: ['Suppe und Fisch', 'Reis und Salat', 'Fleisch und Kartoffeln'], answer: 0, why: 'Frau Kaya "eine Suppe und den Fisch mit Kartoffeln" sipariş ediyor.' },
    { q: 'Was isst Herr Weber nicht?', options: ['Gemüse', 'Fleisch', 'Salat'], answer: 1, why: '"Ich esse kein Fleisch und keinen Fisch."' },
    { q: 'Was trinkt Herr Weber?', options: ['Wasser', 'Wein', 'Apfelsaft'], answer: 2, why: 'Herr Weber "ich möchte einen Apfelsaft" diyor. Suyu Frau Kaya alıyor.' },
  ],
} satisfies Reading as Reading
