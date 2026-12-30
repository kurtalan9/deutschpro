import type { Reading } from '../schema'

export default {
  id: 'r-a2-09', level: 'A2', unit: 'a2-09', kind: 'dialog',
  title: 'Das Gespräch in der Firma', titleTr: 'Firmadaki görüşme',
  lines: [
    { who: 'Frau Weber', de: 'Guten Tag, Herr Demir. Danke für Ihre Bewerbung. Warum möchten Sie bei uns arbeiten?', tr: 'İyi günler Bay Demir. Başvurunuz için teşekkürler. Neden bizde çalışmak istiyorsunuz?' },
    { who: 'Herr Demir', de: 'Ihre Produkte gefallen mir und ich arbeite gern im Team.', tr: 'Ürünlerinizi beğeniyorum ve ekip içinde çalışmayı seviyorum.' },
    { who: 'Frau Weber', de: 'Haben Sie schon Erfahrung als Techniker?', tr: 'Teknisyen olarak deneyiminiz var mı?' },
    { who: 'Herr Demir', de: 'Ja, drei Jahre. Meine Firma ist jetzt leider geschlossen, deshalb suche ich eine neue Stelle.', tr: 'Evet, üç yıl. Firmam ne yazık ki kapandı, bu yüzden yeni bir iş arıyorum.' },
    { who: 'Frau Weber', de: 'Bei uns ist die Arbeit manchmal stressig. Ist das ein Problem für Sie?', tr: 'Bizde iş bazen stresli oluyor. Bu sizin için sorun mu?' },
    { who: 'Herr Demir', de: 'Nein. Meine alte Arbeit war auch stressig, trotzdem hat sie mir Spaß gemacht.', tr: 'Hayır. Eski işim de stresliydi, yine de severek yapıyordum.' },
    { who: 'Frau Weber', de: 'Sehr gut. Haben Sie noch eine Frage?', tr: 'Çok iyi. Başka bir sorunuz var mı?' },
    { who: 'Herr Demir', de: 'Ja, wie hoch ist das Gehalt?', tr: 'Evet, maaş ne kadar?' },
    { who: 'Frau Weber', de: 'Sie bekommen 3000 Euro im Monat. Der Vertrag ist zuerst für ein Jahr.', tr: 'Ayda 3000 avro alırsınız. Sözleşme ilk başta bir yıllık.' },
    { who: 'Herr Demir', de: 'Das klingt gut. Wann geben Sie mir Bescheid?', tr: 'Kulağa hoş geliyor. Bana ne zaman haber verirsiniz?' },
    { who: 'Frau Weber', de: 'Ich rufe Sie am Freitag an.', tr: 'Sizi cuma günü ararım.' },
  ],
  gloss: { warum: 'neden', geschlossen: 'kapalı', Problem: 'sorun (das Problem)', hoch: 'yüksek; wie hoch: ne kadar', bekommen: 'almak, elde etmek', klingt: 'kulağa ... geliyor (klingen)', geben: 'vermek', an: 'rufe ... an: ararım (anrufen)' },
  questions: [
    { q: 'Warum sucht Herr Demir eine neue Stelle?', options: ['Seine Firma ist geschlossen.', 'Er verdient zu wenig.', 'Die Arbeit war zu stressig.'], answer: 0, why: '"Meine Firma ist jetzt leider geschlossen, deshalb suche ich eine neue Stelle." Eski işi stresliydi ama onu seviyordu.' },
    { q: 'Was ist Herr Demir von Beruf?', options: ['Kaufmann', 'Techniker', 'Friseur'], answer: 1, why: '"Erfahrung als Techniker?" sorusuna "Ja, drei Jahre" diye cevap veriyor.' },
    { q: 'Was macht Frau Weber am Freitag?', options: ['Sie schreibt einen Vertrag.', 'Sie hat eine Besprechung.', 'Sie ruft Herrn Demir an.'], answer: 2, why: 'Son satırda "Ich rufe Sie am Freitag an" diyor.' },
  ],
} satisfies Reading as Reading
