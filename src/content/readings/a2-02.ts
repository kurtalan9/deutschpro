import type { Reading } from '../schema'

export default {
  id: 'r-a2-02', level: 'A2', unit: 'a2-02', kind: 'dialog',
  title: 'Der Streit', titleTr: 'Kavga',
  lines: [
    { who: 'Mia', de: 'Du siehst traurig aus. Was ist passiert?', tr: 'Üzgün görünüyorsun. Ne oldu?' },
    { who: 'Selin', de: 'Ich habe mich gestern mit Jonas gestritten.', tr: 'Dün Jonas\'la kavga ettim.' },
    { who: 'Mia', de: 'Mit Jonas? Ihr versteht euch doch so gut!', tr: 'Jonas\'la mı? Siz çok iyi anlaşıyorsunuz ama!' },
    { who: 'Selin', de: 'Ja, eigentlich schon. Aber er hat meinen Geburtstag vergessen.', tr: 'Evet, aslında öyle. Ama doğum günümü unuttu.' },
    { who: 'Mia', de: 'Oh! Bist du noch sauer auf ihn?', tr: 'Ah! Ona hâlâ kızgın mısın?' },
    { who: 'Selin', de: 'Ein bisschen. Ich habe mich sehr geärgert und laut geschimpft.', tr: 'Biraz. Çok sinirlendim ve yüksek sesle söylendim.' },
    { who: 'Mia', de: 'Und was hat er gesagt?', tr: 'Peki o ne dedi?' },
    { who: 'Selin', de: 'Zuerst nichts. Aber heute Morgen hat er mir Blumen gebracht.', tr: 'Önce hiçbir şey. Ama bu sabah bana çiçek getirdi.' },
    { who: 'Mia', de: 'Das ist doch romantisch! Rede noch einmal mit ihm.', tr: 'Ama bu romantik! Onunla bir kez daha konuş.' },
    { who: 'Selin', de: 'Du hast recht. Wir treffen uns heute Abend im Café.', tr: 'Haklısın. Bu akşam kafede buluşuyoruz.' },
    { who: 'Mia', de: 'Schön! Ich hoffe, dass ihr bald wieder lacht.', tr: 'Güzel! Umarım yakında yine gülersiniz.' },
  ],
  gloss: { so: 'bu kadar', bisschen: '(ein bisschen) biraz', einmal: '(noch einmal) bir kez daha', treffen: 'buluşuyoruz (sich treffen)', café: 'kafe (das Café)', bald: 'yakında', lacht: 'gülüyorsunuz (lachen)', aus: 'aussehen fiilinin ön eki (sieht aus: görünüyor)', siehst: 'aussehen: görünüyorsun', versteht: 'anlaşıyorsunuz (sich verstehen)', doch: 'ama, oysa (vurgu)', geburtstag: 'doğum günü (der Geburtstag)', oh: 'ah, ya', schon: '(burada) öyle, evet', recht: 'haklı (recht haben: haklı olmak)', nichts: 'hiçbir şey', gesagt: 'dedi (sagen)', gebracht: 'getirdi (bringen)', wieder: 'yine, tekrar', morgen: 'sabah (heute Morgen: bu sabah)' },
  questions: [
    { q: 'Warum ist Selin sauer?', options: ['Jonas hat gelogen.', 'Jonas hat ihren Geburtstag vergessen.', 'Jonas ist nicht gekommen.'], answer: 1, why: 'Selin "er hat meinen Geburtstag vergessen" diyor.' },
    { q: 'Was hat Jonas heute Morgen gemacht?', options: ['Er hat Blumen gebracht.', 'Er hat geschimpft.', 'Er hat Mia angerufen.'], answer: 0, why: '"Heute Morgen hat er mir Blumen gebracht." Söylenen kişi Selin\'di.' },
    { q: 'Was macht Selin heute Abend?', options: ['Sie bleibt zu Hause.', 'Sie geht mit Mia ins Kino.', 'Sie trifft Jonas im Café.'], answer: 2, why: '"Wir treffen uns heute Abend im Café." Burada "wir", Selin ve Jonas\'tır.' },
  ],
} satisfies Reading as Reading
