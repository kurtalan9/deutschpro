import type { Reading } from '../schema'

export default {
  id: 'r-a1-09', level: 'A1', unit: 'a1-09', kind: 'text',
  title: 'Selin ist krank', titleTr: 'Selin hasta',
  lines: [
    { de: 'Selin ist heute nicht im Kurs. Sie ist krank.', tr: 'Selin bugün kursta değil. Hasta.' },
    { de: 'Sie hat Fieber und Husten. Auch ihr Hals tut weh.', tr: 'Ateşi ve öksürüğü var. Boğazı da ağrıyor.' },
    { de: 'Um zehn Uhr hat sie einen Termin in der Praxis.', tr: 'Saat onda muayenehanede randevusu var.' },
    { de: 'Die Ärztin fragt: „Was fehlt Ihnen? Seit wann haben Sie Fieber?“', tr: 'Doktor soruyor: "Neyiniz var? Ne zamandan beri ateşiniz var?"' },
    { de: '„Seit gestern“, sagt Selin. „Und ich bin sehr müde.“', tr: '"Dünden beri" diyor Selin. "Ve çok yorgunum."' },
    { de: '„Das ist eine Grippe“, sagt die Ärztin. „Nehmen Sie morgens und abends eine Tablette.“', tr: '"Bu grip" diyor doktor. "Sabah ve akşam birer tablet alın."' },
    { de: '„Trinken Sie viel Tee und bleiben Sie diese Woche im Bett!“', tr: '"Çok çay için ve bu hafta yatakta kalın!"' },
    { de: 'Selin geht mit dem Rezept zur Apotheke.', tr: 'Selin reçeteyle eczaneye gidiyor.' },
    { de: 'Am Abend kommt ihre Freundin Mia. Sie bringt Suppe und sagt: „Gute Besserung!“', tr: 'Akşam arkadaşı Mia geliyor. Çorba getiriyor ve "Geçmiş olsun!" diyor.' },
    { de: 'Am Freitag geht es Selin schon besser.', tr: 'Cuma günü Selin artık daha iyi.' },
  ],
  gloss: { weh: 'tut weh: ağrıyor', sagt: 'diyor, söylüyor (sagen)', morgens: 'sabahları', abends: 'akşamları', diese: 'bu', fehlt: 'burada: Was fehlt Ihnen? = Neyiniz var?', seit: '-den beri', Besserung: 'iyileşme (Gute Besserung: Geçmiş olsun)', geht: 'burada: es geht ... = ... (iyi/kötü) durumda' },
  questions: [
    { q: 'Seit wann hat Selin Fieber?', options: ['seit Freitag', 'seit gestern', 'seit heute'], answer: 1, why: 'Selin doktora "Seit gestern" diyor.' },
    { q: 'Was sagt die Ärztin?', options: ['Bleiben Sie im Bett!', 'Gehen Sie zum Kurs!', 'Gehen Sie ins Krankenhaus!'], answer: 0, why: '"Bleiben Sie diese Woche im Bett!" Selin\'in bu hafta yatakta kalması gerekiyor.' },
    { q: 'Was bringt Mia?', options: ['Tabletten', 'Tee', 'Suppe'], answer: 2, why: '"Sie bringt Suppe." Tabletleri Selin eczaneden kendisi alıyor.' },
  ],
} satisfies Reading as Reading
