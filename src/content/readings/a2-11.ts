import type { Reading } from '../schema'

export default {
  id: 'r-a2-11', level: 'A2', unit: 'a2-11', kind: 'dialog',
  title: 'Früher ohne Internet', titleTr: 'Eskiden internetsiz',
  lines: [
    { who: 'Mia', de: 'Opa, hattest du ein Tablet, als du klein warst?', tr: 'Dede, sen küçükken tabletin var mıydı?' },
    { who: 'Opa', de: 'Nein! Als ich klein war, gab es kein Internet. Wir hatten nur ein Radio.', tr: 'Hayır! Ben küçükken internet yoktu. Yalnızca bir radyomuz vardı.' },
    { who: 'Mia', de: 'Und wie hast du dich informiert?', tr: 'Peki nasıl bilgi ediniyordun?' },
    { who: 'Opa', de: 'Mein Vater hat jeden Morgen die Zeitung gelesen. Und wir haben viel diskutiert.', tr: 'Babam her sabah gazete okurdu. Bir de çok tartışırdık.' },
    { who: 'Mia', de: 'War das nicht langweilig?', tr: 'Sıkıcı değil miydi?' },
    { who: 'Opa', de: 'Gar nicht! Als ich zehn war, haben wir den ersten Fernseher bekommen. Das war spannend!', tr: 'Hiç değil! On yaşımdayken ilk televizyonumuzu aldık. Çok heyecanlıydı!' },
    { who: 'Mia', de: 'Heute lese ich alles online. Hier ist ein Artikel, der sehr interessant ist.', tr: 'Bugün ben her şeyi internette okuyorum. Bak, çok ilginç bir yazı var.' },
    { who: 'Opa', de: 'Zeig mal! Hm, ich glaube, das ist eine Lüge. Wer hat das geschrieben?', tr: 'Göster bakayım! Hm, bence bu bir yalan. Bunu kim yazmış?' },
    { who: 'Mia', de: 'Das steht nicht auf der Webseite.', tr: 'Sitede yazmıyor.' },
    { who: 'Opa', de: 'Siehst du? Nicht alles, was im Internet steht, ist wahr.', tr: 'Gördün mü? İnternette yazan her şey doğru değildir.' },
    { who: 'Mia', de: 'Du hast recht. Ich suche eine Seite, die besser ist.', tr: 'Haklısın. Daha iyi bir sayfa arıyorum.' },
  ],
  gloss: { gab: 'es gab: vardı (geben)', Radio: 'radyo (das Radio)', jeden: 'her (Akkusativ)', gar: 'gar nicht: hiç değil', ersten: 'ilk, birinci', bekommen: 'aldı (bekommen, Perfekt)', alles: 'her şey', hm: 'hım (düşünürken)', glaube: 'inanıyorum, sanıyorum (glauben)', siehst: 'görüyorsun (sehen)', recht: 'recht haben: haklı olmak', Seite: 'sayfa (die Seite)' },
  questions: [
    { q: 'Was hatte die Familie, als Opa klein war?', options: ['ein Tablet', 'ein Radio', 'einen Laptop'], answer: 1, why: 'Dede "Wir hatten nur ein Radio" diyor.' },
    { q: 'Wann hat die Familie den ersten Fernseher bekommen?', options: ['als Opa zehn war', 'als Mia klein war', 'als Opa zwanzig war'], answer: 0, why: '"Als ich zehn war, haben wir den ersten Fernseher bekommen."' },
    { q: 'Was denkt Opa über den Artikel?', options: ['Er ist spannend.', 'Er ist zu lang.', 'Er ist nicht wahr.'], answer: 2, why: 'Dede "ich glaube, das ist eine Lüge" diyor; yani yazının doğru olmadığını düşünüyor.' },
  ],
} satisfies Reading as Reading
