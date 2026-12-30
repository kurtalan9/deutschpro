import type { Reading } from '../schema'

export default {
  id: 'r-a1-08', level: 'A1', unit: 'a1-08', kind: 'dialog',
  title: 'Wo ist das Museum?', titleTr: 'Müze nerede?',
  lines: [
    { who: 'Elif', de: 'Entschuldigung, wo ist das Museum?', tr: 'Affedersiniz, müze nerede?' },
    { who: 'Frau Weber', de: 'Das Museum ist im Zentrum. Gehen Sie zu Fuß?', tr: 'Müze merkezde. Yürüyerek mi gidiyorsunuz?' },
    { who: 'Elif', de: 'Ist das weit von hier?', tr: 'Buradan uzak mı?' },
    { who: 'Frau Weber', de: 'Ja, zu Fuß dauert es eine Stunde. Nehmen Sie die Straßenbahn, das geht schnell.', tr: 'Evet, yürüyerek bir saat sürer. Tramvaya binin, o hızlı olur.' },
    { who: 'Elif', de: 'Gut. Und wo ist die Haltestelle?', tr: 'Tamam. Peki durak nerede?' },
    { who: 'Frau Weber', de: 'Gehen Sie geradeaus und an der Ampel rechts. Dort ist die Haltestelle.', tr: 'Düz gidin, trafik ışığında sağa dönün. Durak orada.' },
    { who: 'Elif', de: 'Wo muss ich aussteigen?', tr: 'Nerede inmem gerekiyor?' },
    { who: 'Frau Weber', de: 'Am Park. Das Museum ist gegenüber.', tr: 'Parkta. Müze karşıda.' },
    { who: 'Elif', de: 'Vielen Dank! Sie sind sehr nett.', tr: 'Çok teşekkürler! Çok naziksiniz.' },
    { who: 'Frau Weber', de: 'Bitte! Viel Spaß im Museum!', tr: 'Rica ederim! Müzede iyi eğlenceler!' },
  ],
  gloss: { an: 'burada: -de, -da (an der Ampel: trafik ışığında)', Entschuldigung: 'affedersiniz; özür', geht: 'burada: olur (das geht schnell: hızlı olur)', Fuß: 'ayak (zu Fuß: yürüyerek)', von: '-den, -dan', vielen: 'çok (Vielen Dank: Çok teşekkürler)', Dank: 'teşekkür (der Dank)', bitte: 'burada: rica ederim', viel: 'çok', Spaß: 'eğlence, keyif (der Spaß)' },
  questions: [
    { q: 'Wie kommt Elif schnell zum Museum?', options: ['zu Fuß', 'mit der Straßenbahn', 'mit dem Taxi'], answer: 1, why: 'Bayan Weber "Nehmen Sie die Straßenbahn" diyor; yürüyerek bir saat sürüyor.' },
    { q: 'Wo ist die Haltestelle?', options: ['an der Ampel links', 'im Zentrum', 'geradeaus und an der Ampel rechts'], answer: 2, why: '"Gehen Sie geradeaus und an der Ampel rechts. Dort ist die Haltestelle."' },
    { q: 'Wo muss Elif aussteigen?', options: ['am Park', 'am Bahnhof', 'an der Kirche'], answer: 0, why: 'Bayan Weber "Am Park" diyor; müze parkın karşısında.' },
  ],
} satisfies Reading as Reading
