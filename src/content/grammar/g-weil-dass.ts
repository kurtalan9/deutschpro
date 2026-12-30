import type { Lesson } from '../schema'

export default {
  id: 'g-weil-dass', level: 'A2', title: 'Yan cümle: weil ve dass', titleDe: 'Nebensätze mit weil und dass',
  summary: '"weil" (çünkü, -diği için) ve "dass" (-diğini, ki) yan cümle kurar. Yan cümlede çekimli fiil en sona gider; Türkçede de fiil sonda olduğu için bu sıra sana yabancı gelmez.',
  sections: [
    {
      heading: 'Fiil en sonda',
      body: ['Yan cümleden önce mutlaka virgül konur. "weil" ile başlayan cümle, "Neden?" sorusuna tek başına yanıt da olabilir.'],
      table: {
        head: ['ana cümle', 'bağlaç', 'özne', 'orta', 'son: fiil'],
        rows: [
          ['Ich bleibe zu Hause,', 'weil', 'ich', 'krank', '**bin**.'],
          ['Ich lerne Deutsch,', 'weil', 'ich', 'in Köln arbeiten', '**will**.'],
          ['Er sagt,', 'dass', 'er', 'um 7 Uhr', '**aufsteht**.'],
          ['Ich glaube,', 'dass', 'sie', 'schon gegessen', '**hat**.'],
        ],
      },
    },
    {
      heading: 'Dikkat edilecekler',
      body: [
        'İki fiil varsa en sona **çekimli** olan gelir: arbeiten **will**, gegessen **hat**.',
        'Ayrılabilen fiil yan cümlede bitişir: Ich stehe auf > weil ich **aufstehe**.',
        'Yan cümle başta ise bütünüyle 1. öğe sayılır; ana cümle **fiille** başlar.',
        '**denn** de "çünkü" demektir ama sırayı değiştirmez: denn ich **bin** krank.',
      ],
      examples: [
        { de: 'Weil es regnet, bleiben wir zu Hause.', tr: 'Yağmur yağdığı için evde kalıyoruz.' },
        { de: 'Ich weiß, dass du viel arbeitest.', tr: 'Çok çalıştığını biliyorum.' },
        { de: 'Es ist schön, dass du da bist.', tr: 'Burada olman güzel.' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich komme nicht, weil ___.', options: ['ich krank bin', 'ich bin krank', 'bin ich krank'], answer: 0, why: '"weil" yan cümle kurar; çekimli fiil en sona gelir.' },
    { q: 'Ich glaube, ___ er heute kommt.', options: ['weil', 'das', 'dass'], answer: 2, why: '"-diğini sanıyorum" yapısı "dass" ile kurulur; bağlaç iki s ile yazılır.' },
    { q: 'Sie lernt Deutsch, weil sie in Wien ___.', options: ['will arbeiten', 'arbeiten will', 'arbeiten wollen'], answer: 1, why: 'Yan cümlede en sonda çekimli fiil durur: arbeiten will.' },
    { q: 'Weil es regnet, ___.', options: ['ich bleibe zu Hause', 'ich zu Hause bleibe', 'bleibe ich zu Hause'], answer: 2, why: 'Yan cümle 1. sırayı doldurur; ana cümle fiille başlar.' },
    { q: 'Er sagt, dass er um 7 Uhr ___. (aufstehen)', options: ['aufsteht', 'steht auf', 'auf steht'], answer: 0, why: 'Ayrılabilen fiil yan cümlenin sonunda bitişik yazılır.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=Q-XTYCcnQN8', title: 'A2 Genel Almanca Dersleri | 24.Bölüm | Weil Cümleleri Türkçe Konu Anlatımı', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
