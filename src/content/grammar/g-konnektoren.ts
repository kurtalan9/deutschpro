import type { Lesson } from '../schema'

export default {
  id: 'g-konnektoren', level: 'A1', title: 'Bağlaçlar: und, oder, aber, denn, dann', titleDe: 'Konnektoren',
  summary: 'und, oder, aber ve denn cümle sırasını hiç değiştirmez. "dann" ise bir zarftır ve yer kaplar: hemen ardından fiil gelir.',
  sections: [
    {
      heading: 'Sayılmayan bağlaçlar',
      body: [
        'Bu dört bağlaç **0. sırada** durur; ardından normal düz cümle gelir: özne + fiil.',
        '**aber** ve **denn** öncesinde virgül konur.',
      ],
      table: {
        head: ['bağlaç', 'anlam', '1', '2: fiil', 'devamı'],
        rows: [['und', 've', 'ich', '**trinke**', 'Tee.'], ['oder', 'ya da', 'wir', '**gehen**', 'ins Kino.'], ['aber', 'ama', 'ich', '**habe**', 'keine Zeit.'], ['denn', 'çünkü', 'ich', '**bin**', 'krank.']],
      },
      examples: [
        { de: 'Ich bin müde, aber ich lerne noch.', tr: 'Yorgunum ama hâlâ ders çalışıyorum.' },
        { de: 'Er bleibt zu Hause, denn er ist krank.', tr: 'Evde kalıyor, çünkü hasta.' },
      ],
    },
    {
      heading: 'dann: ardından fiil',
      body: [
        '**dann** (sonra) 1. sıradaki öğedir. Fiil 2. sırada kalsın diye özne fiilin arkasına geçer.',
        '**denn** ile **dann** bir harf farklıdır: denn = çünkü, dann = sonra.',
      ],
      examples: [
        { de: 'Zuerst esse ich, dann lerne ich.', tr: 'Önce yemek yerim, sonra ders çalışırım.' },
        { de: 'Wir kaufen ein. Dann kochen wir.', tr: 'Alışveriş yapıyoruz. Sonra yemek pişiriyoruz.' },
      ],
    },
  ],
  quiz: [
    { q: 'Das Auto ist schön, ___ es ist zu teuer. (ama)', options: ['aber', 'oder', 'dann'], answer: 0, why: 'İki düşünce karşıt: aber (ama).' },
    { q: 'Ich bleibe zu Hause, denn ___.', options: ['bin ich krank', 'ich krank bin', 'ich bin krank'], answer: 2, why: '"denn" sırayı değiştirmez: özne + fiil.' },
    { q: 'Zuerst esse ich, dann ___.', options: ['ich lerne', 'lerne ich', 'ich lernen'], answer: 1, why: '"dann" 1. sırayı doldurur; fiil hemen ardından gelir.' },
    { q: 'Möchtest du Tee ___ Kaffee? (biri)', options: ['denn', 'oder', 'aber'], answer: 1, why: 'Seçenek sunulurken "oder" kullanılır.' },
    { q: 'Sie lernt Deutsch, ___ sie arbeitet in Wien. (çünkü)', options: ['denn', 'dann', 'oder'], answer: 0, why: 'Neden bildiren "denn"dir; "dann" sonra demektir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=t1ZfVqBPFi8', title: 'A1 Almanca Bağlaçlar | und, oder, aber, denn, sondern Kullanımı', channel: 'Almanca öğretiyoruz I Senin Almanca Yolculuğun' },
} satisfies Lesson as Lesson
