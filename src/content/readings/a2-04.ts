import type { Reading } from '../schema'

export default {
  id: 'r-a2-04', level: 'A2', unit: 'a2-04', kind: 'dialog',
  title: 'Ein Abend im Restaurant', titleTr: 'Restoranda bir akşam',
  lines: [
    { who: 'Kellner', de: 'Guten Abend! Haben Sie einen Tisch reserviert?', tr: 'İyi akşamlar! Masa ayırtmış mıydınız?' },
    { who: 'Emre', de: 'Ja, einen Tisch für zwei Personen. Mein Name ist Kaya.', tr: 'Evet, iki kişilik bir masa. Adım Kaya.' },
    { who: 'Kellner', de: 'Hier am Fenster, bitte. Möchten Sie schon etwas trinken?', tr: 'Buyurun, burada pencere kenarında. Şimdiden bir şey içmek ister misiniz?' },
    { who: 'Emre', de: 'Zwei Gläser Wasser, bitte. Was können Sie heute empfehlen?', tr: 'İki bardak su, lütfen. Bugün ne tavsiye edersiniz?' },
    { who: 'Kellner', de: 'Wir haben eine frische Suppe mit grünen Bohnen. Sie ist vegetarisch.', tr: 'Yeşil fasulyeli taze bir çorbamız var. Etsizdir.' },
    { who: 'Sofia', de: 'Ist die Suppe scharf? Ich esse nicht gern scharfe Gerichte.', tr: 'Çorba acı mı? Acı yemekleri sevmem.' },
    { who: 'Kellner', de: 'Nein, sie ist gar nicht scharf.', tr: 'Hayır, hiç acı değil.' },
    { who: 'Sofia', de: 'Gut, dann probiere ich die Suppe.', tr: 'Peki, o zaman çorbayı deneyeyim.' },
    { who: 'Emre', de: 'Und ich nehme den gebratenen Fisch mit Kartoffeln.', tr: 'Ben de patatesli kızarmış balık alayım.' },
    { who: 'Kellner', de: 'Sehr gern. Möchten Sie auch einen Nachtisch?', tr: 'Memnuniyetle. Tatlı da ister misiniz?' },
    { who: 'Sofia', de: 'Ja, wir teilen uns ein großes Stück Torte!', tr: 'Evet, büyük bir dilim pastayı paylaşacağız!' },
  ],
  gloss: { personen: 'kişiler (die Person)', empfehlen: 'tavsiye etmek', gar: '(gar nicht) hiç', gebratenen: 'kızarmış (braten)', stück: 'dilim, parça (das Stück)', gläser: 'bardaklar (das Glas)', grünen: 'yeşil', dann: 'o zaman', schon: 'şimdiden', nehme: 'alıyorum (nehmen)', etwas: 'bir şey', kartoffeln: 'patates (die Kartoffel)' },
  questions: [
    { q: 'Wo sitzen Emre und Sofia?', options: ['an der Tür', 'am Fenster', 'im Garten'], answer: 1, why: 'Garson "Hier am Fenster, bitte" diyor.' },
    { q: 'Warum fragt Sofia nach der Suppe?', options: ['Sie mag keine scharfen Gerichte.', 'Sie mag keine Bohnen.', 'Sie isst kein Gemüse.'], answer: 0, why: 'Sofia "Ich esse nicht gern scharfe Gerichte" diyor.' },
    { q: 'Was essen Emre und Sofia zusammen?', options: ['den Fisch', 'die Suppe', 'die Torte'], answer: 2, why: '"Wir teilen uns ein großes Stück Torte!" Pastayı paylaşıyorlar.' },
  ],
} satisfies Reading as Reading
