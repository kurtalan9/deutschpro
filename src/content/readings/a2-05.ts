import type { Reading } from '../schema'

export default {
  id: 'r-a2-05', level: 'A2', unit: 'a2-05', kind: 'text',
  title: 'Eine Beschwerde', titleTr: 'Bir şikâyet',
  lines: [
    { de: 'Sehr geehrte Damen und Herren,', tr: 'Sayın yetkililer,' },
    { de: 'vor zwei Wochen habe ich bei Ihnen eine Kaffeemaschine gekauft.', tr: 'iki hafta önce sizden bir kahve makinesi aldım.' },
    { de: 'Sie war teurer als andere Geräte, aber die Verkäuferin hat mich gut beraten.', tr: 'Diğer cihazlardan daha pahalıydı ama satıcı bana iyi bilgi verdi.' },
    { de: 'Leider funktioniert die Maschine seit gestern nicht mehr.', tr: 'Maalesef makine dünden beri çalışmıyor.' },
    { de: 'Meine alte Maschine war billiger und hat zehn Jahre funktioniert!', tr: 'Eski makinem daha ucuzdu ve on yıl çalıştı!' },
    { de: 'Mit der Qualität bin ich deshalb nicht zufrieden.', tr: 'Bu yüzden kaliteden memnun değilim.' },
    { de: 'Ich habe die Quittung noch, und das Gerät hat zwei Jahre Garantie.', tr: 'Fişim hâlâ duruyor ve cihazın iki yıl garantisi var.' },
    { de: 'Ich möchte die Maschine zurückgeben und mein Geld zurückbekommen.', tr: 'Makineyi iade etmek ve paramı geri almak istiyorum.' },
    { de: 'Bitte antworten Sie mir so schnell wie möglich.', tr: 'Lütfen bana mümkün olduğunca çabuk yanıt verin.' },
    { de: 'Mit freundlichen Grüßen, Murat Demir', tr: 'Saygılarımla, Murat Demir' },
  ],
  gloss: { seit: '-den beri', so: '(so ... wie) -diği kadar', geehrte: 'sayın', damen: 'hanımlar (die Dame)', herren: 'beyler (der Herr)', kaffeemaschine: 'kahve makinesi (die Kaffeemaschine)', zurückbekommen: 'geri almak', möglich: 'mümkün (so schnell wie möglich: mümkün olduğunca çabuk)', grüßen: 'selamlar (mit freundlichen Grüßen: saygılarımla)', freundlichen: 'nazik, içten', verkäuferin: 'satıcı (kadın)', vor: 'önce (vor zwei Wochen: iki hafta önce)', gekauft: 'satın aldı (kaufen)', als: '-den daha (karşılaştırma)', maschine: 'makine (die Maschine)', leider: 'maalesef', zufrieden: 'memnun', andere: 'başka, diğer', mehr: '(nicht mehr) artık değil' },
  questions: [
    { q: 'Was ist das Problem?', options: ['Die Maschine ist zu groß.', 'Die Maschine funktioniert nicht mehr.', 'Die Maschine ist nicht angekommen.'], answer: 1, why: '"Leider funktioniert die Maschine seit gestern nicht mehr."' },
    { q: 'Was möchte Murat?', options: ['sein Geld zurück', 'eine neue Maschine', 'einen Rabatt'], answer: 0, why: 'Makineyi iade edip parasını geri almak istiyor: "mein Geld zurückbekommen".' },
    { q: 'Wie war die alte Maschine?', options: ['teurer', 'schlechter', 'billiger'], answer: 2, why: '"Meine alte Maschine war billiger und hat zehn Jahre funktioniert!"' },
  ],
} satisfies Reading as Reading
