import type { Reading } from '../schema'

export default {
  id: 'r-a2-12', level: 'A2', unit: 'a2-12', kind: 'text',
  title: 'Ein Fest ohne Müll', titleTr: 'Çöpsüz bir şenlik',
  lines: [
    { de: 'Jedes Jahr im Mai findet in unserer Straße ein großes Fest statt.', tr: 'Her yıl mayısta sokağımızda büyük bir şenlik yapılıyor.' },
    { de: 'Alle Nachbarn werden eingeladen und jeder bringt etwas zu essen mit.', tr: 'Bütün komşular davet edilir ve herkes yiyecek bir şey getirir.' },
    { de: 'Es wird gesungen und getanzt.', tr: 'Şarkı söylenir ve dans edilir.' },
    { de: 'Letztes Jahr war die Straße nach dem Fest sehr schmutzig.', tr: 'Geçen yıl şenlikten sonra sokak çok kirliydi.' },
    { de: 'Überall lagen Flaschen und Teller aus Plastik.', tr: 'Her yerde şişeler ve plastik tabaklar vardı.' },
    { de: 'Das ist schlecht für die Umwelt, deshalb machen wir es jetzt anders.', tr: 'Bu, çevre için kötü; bu yüzden artık farklı yapıyoruz.' },
    { de: 'Es werden nur noch Teller und Gläser benutzt, die man waschen kann.', tr: 'Artık yalnızca yıkanabilen tabak ve bardaklar kullanılıyor.' },
    { de: 'Der Müll wird getrennt und die Kinder sammeln die Flaschen.', tr: 'Çöpler ayrıştırılıyor ve çocuklar şişeleri topluyor.' },
    { de: 'Auch das Wetter war dieses Jahr schön: Es war sonnig und trocken.', tr: 'Bu yıl hava da güzeldi: Güneşli ve kuruydu.' },
    { de: 'Am Abend war die Straße sauber und alle waren zufrieden.', tr: 'Akşam sokak temizdi ve herkes memnundu.' },
  ],
  gloss: { jedes: 'her (nötr)', statt: 'findet ... statt: yapılıyor (stattfinden)', alle: 'bütün; herkes', werden: 'edilgen yardımcı fiil: -ilir, -iliyor', eingeladen: 'davet edilmiş (einladen)', jeder: 'herkes, her biri', etwas: 'bir şey', letztes: 'geçen, son', lagen: 'duruyordu (liegen, geçmiş)', Plastik: 'plastik (das Plastik)', anders: 'farklı, başka türlü', benutzt: 'kullanılıyor (benutzen)', waschen: 'yıkamak', dieses: 'bu (nötr)', zufrieden: 'memnun' },
  questions: [
    { q: 'Wann findet das Fest statt?', options: ['im Mai', 'an Silvester', 'zu Ostern'], answer: 0, why: 'İlk cümlede "Jedes Jahr im Mai" deniyor.' },
    { q: 'Was war letztes Jahr das Problem?', options: ['Es hat geregnet.', 'Die Straße war schmutzig.', 'Es gab kein Essen.'], answer: 1, why: '"Letztes Jahr war die Straße nach dem Fest sehr schmutzig."' },
    { q: 'Was machen die Kinder?', options: ['Sie waschen die Teller.', 'Sie basteln Plakate.', 'Sie sammeln die Flaschen.'], answer: 2, why: 'Metinde "die Kinder sammeln die Flaschen" yazıyor.' },
  ],
} satisfies Reading as Reading
