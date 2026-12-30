import type { Reading } from '../schema'

export default {
  id: 'r-a1-04', level: 'A1', unit: 'a1-04', kind: 'text',
  title: 'Mein Tag', titleTr: 'Benim günüm',
  lines: [
    { de: 'Ich heiße Murat und ich wohne in Bremen.', tr: 'Adım Murat ve Bremen\'de oturuyorum.' },
    { de: 'Von Montag bis Freitag stehe ich um sechs Uhr auf.', tr: 'Pazartesiden cumaya kadar saat altıda kalkarım.' },
    { de: 'Zuerst dusche ich, dann frühstücke ich mit meiner Frau.', tr: 'Önce duş alırım, sonra karımla kahvaltı ederim.' },
    { de: 'Meine Arbeit fängt um acht an und hört um vier auf.', tr: 'İşim sekizde başlar, dörtte biter.' },
    { de: 'Am Mittag mache ich eine Pause und lese die Zeitung.', tr: 'Öğleyin mola verir ve gazete okurum.' },
    { de: 'Am Nachmittag hole ich meine Tochter ab.', tr: 'Öğleden sonra kızımı alırım.' },
    { de: 'Am Abend rufe ich oft meine Eltern an.', tr: 'Akşamları sık sık annemle babamı ararım.' },
    { de: 'Manchmal sehen wir zusammen fern, aber ich bin meistens müde.', tr: 'Bazen birlikte televizyon izleriz ama çoğunlukla yorgun olurum.' },
    { de: 'Um zehn gehe ich ins Bett und schlafe schnell ein.', tr: 'Onda yatarım ve çabuk uykuya dalarım.' },
    { de: 'Am Sonntag arbeite ich nie. Da schlafe ich lange!', tr: 'Pazar günleri asla çalışmam. O gün uzun uzun uyurum!' },
  ],
  gloss: {
    auf: 'stehe ... auf: kalkıyorum; hört ... auf: bitiyor', an: 'fängt ... an: başlıyor; rufe ... an: arıyorum', ab: 'hole ... ab: gidip alıyorum',
    ein: 'schlafe ... ein: uykuya dalıyorum', fern: 'sehen ... fern: televizyon izliyoruz', sehen: 'sehen ... fern: televizyon izliyoruz', hört: 'hört ... auf: bitiyor',
    Frau: 'karı, eş', von: '-den, -dan (von ... bis: -den -e kadar)', Bett: 'yatak (ins Bett gehen: yatmak)', schnell: 'hızlı, çabuk', da: 'o zaman', lange: 'uzun süre',
  },
  questions: [
    { q: 'Wann hört die Arbeit von Murat auf?', options: ['um sechs', 'um acht', 'um vier'], answer: 2, why: '"Meine Arbeit fängt um acht an und hört um vier auf." "Fängt an" başlar, "hört auf" biter demektir.' },
    { q: 'Was macht Murat am Mittag?', options: ['Er liest die Zeitung.', 'Er ruft seine Eltern an.', 'Er holt seine Tochter ab.'], answer: 0, why: 'Öğleyin mola verip gazete okuyor; kızını öğleden sonra alıyor, annesiyle babasını akşam arıyor.' },
    { q: 'Wann arbeitet Murat nie?', options: ['am Freitag', 'am Montag', 'am Sonntag'], answer: 2, why: '"Am Sonntag arbeite ich nie."' },
  ],
} satisfies Reading as Reading
