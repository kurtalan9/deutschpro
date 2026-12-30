import type { Lesson } from '../schema'

export default {
  id: 'g-deshalb-trotzdem', level: 'A2', title: 'deshalb ve trotzdem', titleDe: 'Konnektoren: deshalb und trotzdem',
  summary: '"deshalb" (bu yüzden) beklenen sonucu, "trotzdem" (buna rağmen) beklenmeyen sonucu bağlar. İkisi de yer kaplar: hemen ardından fiil gelir.',
  sections: [
    {
      heading: 'Bağlaç + fiil + özne',
      body: ['Türkçede "bu yüzden ben …" denir; Almancada **deshalb** 1. sıradadır, fiil 2. sırada kalır, özne arkaya geçer.'],
      table: {
        head: ['1. cümle', 'bağlaç', 'fiil', 'özne', 'devamı'],
        rows: [
          ['Es regnet,', 'deshalb', '**bleibe**', 'ich', 'zu Hause.'],
          ['Es regnet,', 'trotzdem', '**gehe**', 'ich', 'spazieren.'],
        ],
      },
      examples: [
        { de: 'Ich habe morgen eine Prüfung, deshalb lerne ich heute.', tr: 'Yarın sınavım var, bu yüzden bugün çalışıyorum.' },
        { de: 'Er ist krank, trotzdem arbeitet er.', tr: 'Hasta, buna rağmen çalışıyor.' },
      ],
    },
    {
      heading: 'deshalb ile weil farkı',
      body: [
        '**weil** nedeni, **deshalb** sonucu söyler. Aynı düşüncede cümlelerin yeri değişir.',
        '"weil" ile fiil sona gider, "deshalb" ile 2. sırada kalır.',
        '**deswegen** ve **darum** da "deshalb" ile aynı anlamda ve aynı sırayla kullanılır.',
      ],
      examples: [
        { de: 'Ich lerne viel, weil ich eine Prüfung habe.', tr: 'Çok çalışıyorum, çünkü sınavım var.' },
        { de: 'Ich habe eine Prüfung, deshalb lerne ich viel.', tr: 'Sınavım var, bu yüzden çok çalışıyorum.' },
      ],
    },
  ],
  quiz: [
    { q: 'Es ist kalt, ___ ziehe ich eine Jacke an.', options: ['trotzdem', 'deshalb', 'weil'], answer: 1, why: 'Beklenen sonuç: deshalb. "weil" olsaydı fiil sona giderdi.' },
    { q: 'Das Auto ist sehr teuer, ___ kauft er es. (buna rağmen)', options: ['trotzdem', 'deshalb', 'denn'], answer: 0, why: 'Pahalıyken alması beklenmez: trotzdem.' },
    { q: 'Ich bin müde, deshalb ___.', options: ['ich gehe ins Bett', 'ich ins Bett gehe', 'gehe ich ins Bett'], answer: 2, why: '"deshalb" 1. sırada; fiil hemen ardından gelir.' },
    { q: '"Ich lerne viel, weil ich eine Prüfung habe." cümlesiyle aynı anlamda olan?', options: ['Ich habe eine Prüfung, deshalb lerne ich viel.', 'Ich lerne viel, deshalb habe ich eine Prüfung.', 'Ich habe eine Prüfung, trotzdem lerne ich viel.'], answer: 0, why: 'Neden sınav, sonuç çok çalışmak; "deshalb" sonucun önünde durur.' },
    { q: 'Es regnet, trotzdem ___.', options: ['wir spielen Fußball', 'spielen wir Fußball', 'wir Fußball spielen'], answer: 1, why: '"trotzdem" de yer kaplar; ardından fiil, sonra özne gelir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=881OtwBEDMs', title: 'A2 Genel Almanca Dersleri | 29.Bölüm | Deshalb Deswegen Konu Anlatımı', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
