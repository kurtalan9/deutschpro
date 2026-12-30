import type { Reading } from '../schema'

export default {
  id: 'r-a2-03', level: 'A2', unit: 'a2-03', kind: 'text',
  title: 'Die neue Wohnung', titleTr: 'Yeni daire',
  lines: [
    { de: 'Liebe Anna, wir sind endlich in die neue Wohnung eingezogen!', tr: 'Sevgili Anna, sonunda yeni daireye taşındık!' },
    { de: 'Der Umzug war am Samstag, und unsere Freunde haben uns geholfen.', tr: 'Taşınma cumartesi günüydü ve arkadaşlarımız bize yardım etti.' },
    { de: 'Die Wohnung liegt im zweiten Stock und ist sehr hell.', tr: 'Daire ikinci katta ve çok aydınlık.' },
    { de: 'Das Sofa haben wir im Wohnzimmer an die Wand gestellt.', tr: 'Kanepeyi oturma odasında duvarın önüne koyduk.' },
    { de: 'Vor dem Sofa liegt der bunte Teppich von deiner Mutter.', tr: 'Kanepenin önünde annenin rengârenk halısı duruyor.' },
    { de: 'Den großen Spiegel habe ich ins Bad gehängt, aber er hängt leider zu hoch.', tr: 'Büyük aynayı banyoya astım ama maalesef çok yüksekte asılı.' },
    { de: 'Zehn Kartons stehen noch im Keller, denn ich hatte keine Zeit zum Auspacken.', tr: 'On koli hâlâ bodrumda, çünkü boşaltmaya vaktim olmadı.' },
    { de: 'Die Vermieterin ist freundlich, nur die Heizung funktioniert noch nicht.', tr: 'Ev sahibemiz güler yüzlü, yalnızca kalorifer henüz çalışmıyor.' },
    { de: 'Nebenan wohnt eine nette Nachbarin mit zwei Kindern.', tr: 'Yan tarafta iki çocuklu, cana yakın bir komşu oturuyor.' },
    { de: 'Komm uns bald besuchen! Viele Grüße, Elif', tr: 'Yakında bizi ziyarete gel! Çok selamlar, Elif' },
  ],
  gloss: { hängt: 'asılı duruyor (hängen)', an: '-e doğru, dayalı (an die Wand: duvara)', bald: 'yakında', besuchen: 'ziyaret etmek', viele: 'çok', liebe: 'sevgili (mektup hitabı)', stock: 'kat (der Stock)', zweiten: 'ikinci', geholfen: 'yardım etti (helfen)', eingezogen: 'taşındı (einziehen)', gestellt: 'koydu (stellen)', denn: 'çünkü', hoch: 'yüksek', auspacken: 'boşaltma (zum Auspacken: boşaltmak için)', grüße: 'selamlar (der Gruß)', komm: 'gel (kommen, emir)', vor: 'önünde', liegt: 'bulunuyor, duruyor (liegen)', hell: 'aydınlık' },
  questions: [
    { q: 'Wo stehen die Kartons?', options: ['im Keller', 'im Bad', 'im Wohnzimmer'], answer: 0, why: '"Zehn Kartons stehen noch im Keller."' },
    { q: 'Was ist das Problem mit dem Spiegel?', options: ['Er ist kaputt.', 'Er ist zu klein.', 'Er hängt zu hoch.'], answer: 2, why: 'Elif aynayı banyoya asmış ama "er hängt leider zu hoch" diyor.' },
    { q: 'Was funktioniert noch nicht?', options: ['die Lampe', 'die Heizung', 'die Waschmaschine'], answer: 1, why: '"Nur die Heizung funktioniert noch nicht." Henüz çalışmayan şey kalorifer.' },
  ],
} satisfies Reading as Reading
