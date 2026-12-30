import type { Reading } from '../schema'

export default {
  id: 'r-a1-10', level: 'A1', unit: 'a1-10', kind: 'dialog',
  title: 'Wie war dein Tag?', titleTr: 'Günün nasıldı?',
  lines: [
    { who: 'Zeynep', de: 'Hallo Murat! Wie war dein Tag im Büro?', tr: 'Merhaba Murat! Ofiste günün nasıldı?' },
    { who: 'Murat', de: 'Lang! Ich habe zehn Stunden gearbeitet.', tr: 'Uzun! On saat çalıştım.' },
    { who: 'Zeynep', de: 'Zehn Stunden? Warum?', tr: 'On saat mi? Neden?' },
    { who: 'Murat', de: 'Ein Kollege ist krank. Ich habe viele E-Mails geschrieben.', tr: 'Bir iş arkadaşım hasta. Çok e-posta yazdım.' },
    { who: 'Zeynep', de: 'Hast du auch eine Pause gemacht?', tr: 'Mola da verdin mi?' },
    { who: 'Murat', de: 'Ja, zwanzig Minuten. Und wie war dein Deutschkurs?', tr: 'Evet, yirmi dakika. Peki senin Almanca kursun nasıldı?' },
    { who: 'Zeynep', de: 'Gut! Wir haben einen Text gelesen und viele Wörter gelernt.', tr: 'İyiydi! Bir metin okuduk ve çok kelime öğrendik.' },
    { who: 'Murat', de: 'Hast du alles verstanden?', tr: 'Her şeyi anladın mı?' },
    { who: 'Zeynep', de: 'Nein, aber der Lehrer hat die Wörter erklärt.', tr: 'Hayır ama öğretmen kelimeleri açıkladı.' },
    { who: 'Murat', de: 'Und hast du die Hausaufgaben schon gemacht?', tr: 'Peki ev ödevlerini yaptın mı?' },
    { who: 'Zeynep', de: 'Noch nicht. Am Freitag habe ich eine Prüfung. Hilfst du mir?', tr: 'Henüz değil. Cuma günü sınavım var. Bana yardım eder misin?' },
    { who: 'Murat', de: 'Ja, gern! Wir lernen morgen zusammen.', tr: 'Evet, seve seve! Yarın birlikte çalışırız.' },
  ],
  gloss: { Deutschkurs: 'Almanca kursu (der Deutschkurs)', warum: 'neden', viele: 'çok, birçok', alles: 'her şey(i)' },
  questions: [
    { q: 'Warum hat Murat lange gearbeitet?', options: ['Ein Kollege ist krank.', 'Er hat eine Prüfung.', 'Er hat keine Pause gemacht.'], answer: 0, why: 'Zeynep nedenini sorunca Murat "Ein Kollege ist krank" diyor.' },
    { q: 'Wer hat die Wörter erklärt?', options: ['Murat', 'der Lehrer', 'ein Kollege'], answer: 1, why: '"Der Lehrer hat die Wörter erklärt."' },
    { q: 'Wann hat Zeynep eine Prüfung?', options: ['heute', 'morgen', 'am Freitag'], answer: 2, why: '"Am Freitag habe ich eine Prüfung." Yarın Murat\'la birlikte çalışacaklar.' },
  ],
} satisfies Reading as Reading
