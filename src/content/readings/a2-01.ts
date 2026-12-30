import type { Reading } from '../schema'

export default {
  id: 'r-a2-01', level: 'A2', unit: 'a2-01', kind: 'text',
  title: 'Mein Sommer auf dem Bauernhof', titleTr: 'Çiftlikteki yazım',
  lines: [
    { de: 'Als ich acht Jahre alt war, wohnten wir in Bremen.', tr: 'Ben sekiz yaşındayken Bremen\'de oturuyorduk.' },
    { de: 'Meine Großeltern hatten damals einen Bauernhof mit einem Pferd und vielen Katzen.', tr: 'Büyükannemle büyükbabamın o zamanlar bir atı ve birçok kedisi olan bir çiftliği vardı.' },
    { de: 'Im Sommer war ich immer bei ihnen und es war nie langweilig.', tr: 'Yazın hep onların yanındaydım ve hiç sıkıcı değildi.' },
    { de: 'An einem Tag war die kleine Katze plötzlich weg.', tr: 'Bir gün küçük kedi birden ortadan kayboldu.' },
    { de: 'Ich habe sie überall gesucht und sehr geweint.', tr: 'Onu her yerde aradım ve çok ağladım.' },
    { de: 'Niemand konnte sie finden, auch mein Opa nicht.', tr: 'Onu kimse bulamadı, dedem bile.' },
    { de: 'Am Abend hat meine Oma mich gerufen: Die Katze war in meinem Bett!', tr: 'Akşam ninem beni çağırdı: Kedi benim yatağımdaydı!' },
    { de: 'Dort hat sie den ganzen Tag geschlafen.', tr: 'Bütün gün orada uyumuş.' },
    { de: 'Mein Opa ist vor drei Jahren gestorben, aber ich habe diesen Sommer nicht vergessen.', tr: 'Dedem üç yıl önce öldü ama ben o yazı unutmadım.' },
    { de: 'Ich erinnere mich gern an meine Kindheit.', tr: 'Çocukluğumu hatırlamak hoşuma gidiyor.' },
  ],
  gloss: { an: '-de, -i (yer, zaman)', vielen: 'çok, birçok', ganzen: 'bütün (den ganzen Tag: bütün gün)', diesen: 'bu', großeltern: 'büyükanne ve büyükbaba (die Großeltern)', weg: 'yok olmuş, gitmiş', hatten: 'vardı (haben, geçmiş)', geschlafen: 'uyudu, uyumuş (schlafen)', gesucht: 'aradı (suchen)', als: '-iken, -dığında', vor: 'önce (vor drei Jahren: üç yıl önce)', opa: 'dede (der Opa)', oma: 'nine (die Oma)' },
  questions: [
    { q: 'Wo war die Person im Sommer?', options: ['auf dem Bauernhof', 'am Meer', 'im Zirkus'], answer: 0, why: 'Büyükanne ve büyükbabasının çiftliği vardı: "Im Sommer war ich immer bei ihnen."' },
    { q: 'Wo war die Katze?', options: ['beim Pferd', 'bei den Nachbarn', 'im Bett'], answer: 2, why: '"Die Katze war in meinem Bett!" Kedi bütün gün yatakta uyumuş.' },
    { q: 'Warum hat das Kind geweint?', options: ['Der Opa war krank.', 'Die Katze war weg.', 'Der Sommer war langweilig.'], answer: 1, why: 'Kedi kaybolunca onu aramış ve ağlamış: "Ich habe sie überall gesucht und sehr geweint."' },
  ],
} satisfies Reading as Reading
