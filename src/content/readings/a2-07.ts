import type { Reading } from '../schema'

export default {
  id: 'r-a2-07', level: 'A2', unit: 'a2-07', kind: 'dialog',
  title: 'Eine Woche am Meer', titleTr: 'Deniz kenarında bir hafta',
  lines: [
    { who: 'Lena', de: 'Tom, die Ferien beginnen bald. Wollen wir verreisen?', tr: 'Tom, tatil yakında başlıyor. Seyahate çıkalım mı?' },
    { who: 'Tom', de: 'Gern! Wenn das Wetter schön ist, möchte ich ans Meer fahren.', tr: 'Seve seve! Hava güzel olursa denize gitmek istiyorum.' },
    { who: 'Lena', de: 'Ich kenne eine kleine Insel. Der Strand ist fantastisch und es gibt nicht so viele Touristen.', tr: 'Küçük bir ada biliyorum. Plajı harika ve çok fazla turist yok.' },
    { who: 'Tom', de: 'Und wo übernachten wir? Hotels sind im Sommer sehr teuer.', tr: 'Peki nerede kalacağız? Oteller yazın çok pahalı.' },
    { who: 'Lena', de: 'Wenn das Hotel zu teuer ist, können wir auf dem Campingplatz schlafen. Ich habe ein Zelt.', tr: 'Otel çok pahalıysa kamp alanında uyuyabiliriz. Bir çadırım var.' },
    { who: 'Tom', de: 'Im Zelt? Und wenn es regnet?', tr: 'Çadırda mı? Ya yağmur yağarsa?' },
    { who: 'Lena', de: 'In der Nähe gibt es auch eine Jugendherberge. Studenten bekommen dort eine Ermäßigung.', tr: 'Yakınlarda bir gençlik hosteli de var. Öğrenciler orada indirim alıyor.' },
    { who: 'Tom', de: 'Das ist besser. Dann buchen wir zwei Betten in der Jugendherberge.', tr: 'Bu daha iyi. O zaman gençlik hostelinde iki yatak ayırtalım.' },
    { who: 'Lena', de: 'Gut, ich reserviere heute. Und du kaufst die Karten für das Schiff.', tr: 'Tamam, ben bugün yer ayırtırım. Sen de gemi biletlerini alırsın.' },
    { who: 'Tom', de: 'Mache ich. Und ich packe die Kamera ein!', tr: 'Alırım. Kamerayı da çantaya koyarım!' },
  ],
  gloss: { bald: 'yakında', wenn: '-se, -sa; -dığında', gibt: 'es gibt: var', so: 'o kadar', viele: 'çok, birçok', bekommen: 'almak, elde etmek', Karten: 'biletler (die Karte)' },
  questions: [
    { q: 'Wohin möchte Tom fahren?', options: ['in die Berge', 'ans Meer', 'in die Hauptstadt'], answer: 1, why: 'Tom, hava güzel olursa "ans Meer" gitmek istediğini söylüyor.' },
    { q: 'Wo übernachten Lena und Tom?', options: ['im Hotel', 'im Zelt', 'in der Jugendherberge'], answer: 2, why: 'Tom sonunda "Dann buchen wir zwei Betten in der Jugendherberge" diyor.' },
    { q: 'Was macht Tom?', options: ['Er kauft die Karten für das Schiff.', 'Er reserviert die Betten.', 'Er kauft ein Zelt.'], answer: 0, why: 'Lena yer ayırtıyor, Tom\'a ise "du kaufst die Karten für das Schiff" diyor; Tom da kabul ediyor.' },
  ],
} satisfies Reading as Reading
