import type { Reading } from '../schema'

export default {
  id: 'r-a1-12', level: 'A1', unit: 'a1-12', kind: 'dialog',
  title: 'An der Rezeption', titleTr: 'Resepsiyonda',
  lines: [
    { who: 'Frau Becker', de: 'Guten Abend! Kann ich Ihnen helfen?', tr: 'İyi akşamlar! Size yardımcı olabilir miyim?' },
    { who: 'Herr Demir', de: 'Guten Abend! Haben Sie noch ein Zimmer frei?', tr: 'İyi akşamlar! Boş odanız var mı?' },
    { who: 'Frau Becker', de: 'Ja, wir haben noch ein Einzelzimmer. Wie lange bleiben Sie?', tr: 'Evet, bir tek kişilik odamız daha var. Ne kadar kalacaksınız?' },
    { who: 'Herr Demir', de: 'Zwei Nächte. Am Freitag fliege ich zurück nach Istanbul.', tr: 'İki gece. Cuma günü uçakla İstanbul\'a dönüyorum.' },
    { who: 'Frau Becker', de: 'Gut. Füllen Sie bitte das Formular aus und unterschreiben Sie hier.', tr: 'Tamam. Lütfen formu doldurun ve burayı imzalayın.' },
    { who: 'Herr Demir', de: 'Muss ich auch das Datum schreiben?', tr: 'Tarihi de yazmam gerekiyor mu?' },
    { who: 'Frau Becker', de: 'Ja, bitte. Und ich brauche Ihren Pass.', tr: 'Evet, lütfen. Bir de pasaportunuza ihtiyacım var.' },
    { who: 'Herr Demir', de: 'Der Pass ist im Koffer. Einen Moment, bitte!', tr: 'Pasaport bavulda. Bir dakika, lütfen!' },
    { who: 'Frau Becker', de: 'Danke. Legen Sie das Formular bitte auf den Tisch.', tr: 'Teşekkürler. Formu lütfen masanın üzerine koyun.' },
    { who: 'Herr Demir', de: 'Gibt es hier eine Bank?', tr: 'Burada banka var mı?' },
    { who: 'Frau Becker', de: 'Ja, neben dem Hotel. Sie öffnet morgen um neun Uhr.', tr: 'Evet, otelin yanında. Yarın saat dokuzda açılıyor.' },
    { who: 'Herr Demir', de: 'Sehr gut. Vielen Dank und gute Nacht!', tr: 'Çok iyi. Çok teşekkürler, iyi geceler!' },
  ],
  gloss: { legen: 'koymak (yatay)', gibt: 'gibt es ...?: ... var mı?', Moment: 'an (der Moment); Einen Moment: Bir dakika', vielen: 'çok (Vielen Dank: Çok teşekkürler)', Dank: 'teşekkür (der Dank)', bitte: 'lütfen' },
  questions: [
    { q: 'Wie lange bleibt Herr Demir?', options: ['zwei Nächte', 'eine Woche', 'neun Tage'], answer: 0, why: 'Bay Demir "Zwei Nächte" diyor ve cuma günü geri uçuyor.' },
    { q: 'Wo ist der Pass?', options: ['auf dem Tisch', 'im Koffer', 'im Zimmer'], answer: 1, why: '"Der Pass ist im Koffer." Masanın üzerine konacak olan form.' },
    { q: 'Was ist neben dem Hotel?', options: ['ein Bahnhof', 'eine Post', 'eine Bank'], answer: 2, why: 'Banka sorusuna Bayan Becker "Ja, neben dem Hotel" diye yanıt veriyor.' },
  ],
} satisfies Reading as Reading
