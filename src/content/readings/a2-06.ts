import type { Reading } from '../schema'

export default {
  id: 'r-a2-06', level: 'A2', unit: 'a2-06', kind: 'dialog',
  title: 'Ich komme später', titleTr: 'Daha geç geleceğim',
  lines: [
    { who: 'Nina', de: 'Hallo Can, wo bist du? Der Film beginnt in einer halben Stunde!', tr: 'Merhaba Can, neredesin? Film yarım saat sonra başlıyor!' },
    { who: 'Can', de: 'Es tut mir leid, ich komme später, weil ich im Stau stehe.', tr: 'Üzgünüm, daha geç geleceğim çünkü trafikte sıkıştım.' },
    { who: 'Nina', de: 'Du fährst mit dem Auto? Du wolltest doch die Bahn nehmen!', tr: 'Arabayla mı geliyorsun? Trene binmek istiyordun ya!' },
    { who: 'Can', de: 'Ja, aber ich habe sie verpasst. Deshalb habe ich den Wagen genommen.', tr: 'Evet ama onu kaçırdım. Bu yüzden arabayı aldım.' },
    { who: 'Nina', de: 'Und warum gibt es so viel Verkehr?', tr: 'Peki neden bu kadar trafik var?' },
    { who: 'Can', de: 'Im Radio sagen sie, dass an der Kreuzung ein Unfall war.', tr: 'Radyoda kavşakta bir kaza olduğunu söylüyorlar.' },
    { who: 'Nina', de: 'Oh nein! Hat sich jemand verletzt?', tr: 'Olamaz! Yaralanan var mı?' },
    { who: 'Can', de: 'Zum Glück nicht. Aber die Straße ist zu, und es gibt eine Umleitung.', tr: 'Neyse ki yok. Ama yol kapalı ve servis yolu var.' },
    { who: 'Nina', de: 'Fahr vorsichtig! Wir können auch den Film um neun sehen.', tr: 'Dikkatli sür! Dokuzdaki filmi de izleyebiliriz.' },
    { who: 'Can', de: 'Gute Idee! Dann muss ich mich nicht beeilen.', tr: 'İyi fikir! O zaman acele etmem gerekmez.' },
  ],
  gloss: { warum: 'neden', so: 'bu kadar', sagen: 'söylemek, demek', an: '-de (yer)', sehen: 'görmek, izlemek', tut: '(es tut mir leid) üzgünüm', leid: '(es tut mir leid) üzgünüm', halben: 'yarım', bahn: 'tren (die Bahn)', doch: 'ya, hani (vurgu)', wolltest: 'istiyordun (wollen, geçmiş)', genommen: 'aldı (nehmen)', radio: 'radyo (das Radio)', oh: 'ah', glück: 'şans (zum Glück: neyse ki)', zu: 'kapalı', stehe: 'duruyorum (im Stau stehen: trafikte sıkışmak)', gibt: '(es gibt) var', dann: 'o zaman', fahr: 'sür (fahren, emir)', fährst: 'gidiyorsun (fahren)' },
  questions: [
    { q: 'Warum kommt Can später?', options: ['Er steht im Stau.', 'Er arbeitet noch.', 'Sein Wagen ist kaputt.'], answer: 0, why: '"Ich komme später, weil ich im Stau stehe." Nedeni weil cümlesinde.' },
    { q: 'Warum fährt Can mit dem Auto?', options: ['Die Bahn ist zu teuer.', 'Er hat die Bahn verpasst.', 'Er fährt nicht gern Bahn.'], answer: 1, why: '"Ich habe sie verpasst. Deshalb habe ich den Wagen genommen." Buradaki "sie", die Bahn\'dır.' },
    { q: 'Was schlägt Nina vor?', options: ['Sie geht allein ins Kino.', 'Sie holt Can ab.', 'Sie sehen den Film um neun.'], answer: 2, why: 'Nina "Wir können auch den Film um neun sehen" diyor.' },
  ],
} satisfies Reading as Reading
