import type { Reading } from '../schema'

export default {
  id: 'r-a1-11', level: 'A1', unit: 'a1-11', kind: 'text',
  title: 'Mein Jahr in Dresden', titleTr: 'Dresden\'de bir yılım',
  lines: [
    { de: 'Ich heiße Felix und wohne in Dresden. In der Freizeit bin ich gern in der Natur.', tr: 'Adım Felix ve Dresden\'de oturuyorum. Boş zamanımda doğada olmayı severim.' },
    { de: 'Im Frühling fahre ich mit dem Fahrrad zum See. Dort gibt es viele Bäume und Blumen.', tr: 'İlkbaharda bisikletle göle giderim. Orada çok ağaç ve çiçek var.' },
    { de: 'Im Sommer ist es warm. Dann schwimme ich oder spiele Fußball.', tr: 'Yazın hava sıcaktır. O zaman yüzerim ya da futbol oynarım.' },
    { de: 'Im Juli waren wir am Meer. Das Wetter war schlecht, denn es hat viel geregnet.', tr: 'Temmuzda deniz kenarındaydık. Hava kötüydü, çünkü çok yağmur yağdı.' },
    { de: 'Aber wir haben Musik gehört und viel getanzt.', tr: 'Ama müzik dinledik ve çok dans ettik.' },
    { de: 'Im Herbst wandere ich mit meiner Freundin Nina im Wald. Sie macht gern Fotos.', tr: 'Sonbaharda kız arkadaşım Nina\'yla ormanda yürüyüş yaparım. O fotoğraf çekmeyi sever.' },
    { de: 'Im Oktober ist es oft kalt, aber der Wald ist sehr schön.', tr: 'Ekimde hava çoğu zaman soğuktur ama orman çok güzeldir.' },
    { de: 'Im Winter gehen wir ins Kino oder bleiben zu Hause.', tr: 'Kışın sinemaya gideriz ya da evde kalırız.' },
    { de: 'Und du? Was machst du gern?', tr: 'Ya sen? Sen ne yapmayı seversin?' },
  ],
  gloss: { gibt: 'es gibt: var', viele: 'çok, birçok', Hause: 'zu Hause: evde', Natur: 'doğa (die Natur)' },
  questions: [
    { q: 'Wie war das Wetter im Juli?', options: ['schön und warm', 'schlecht', 'sehr kalt'], answer: 1, why: '"Das Wetter war schlecht, denn es hat viel geregnet."' },
    { q: 'Was macht Nina gern?', options: ['Fotos machen', 'Fußball spielen', 'Musik machen'], answer: 0, why: 'Felix, Nina için "Sie macht gern Fotos" diyor. Futbolu oynayan Felix.' },
    { q: 'Wann wandert Felix im Wald?', options: ['im Frühling', 'im Winter', 'im Herbst'], answer: 2, why: '"Im Herbst wandere ich mit meiner Freundin Nina im Wald."' },
  ],
} satisfies Reading as Reading
