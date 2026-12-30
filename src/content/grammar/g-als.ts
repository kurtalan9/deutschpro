import type { Lesson } from '../schema'

export default {
  id: 'g-als', level: 'A2+', title: 'als: geçmişte -diğinde', titleDe: 'Temporale Nebensätze mit als',
  summary: 'Geçmişte bir kez olan olay ya da tek bir dönem "als" ile anlatılır. Türkçede ikisi de "-diğinde" olduğu için "wenn" ile karışır.',
  sections: [
    {
      heading: 'als mı, wenn mi?',
      body: ['Geçmiş **ve** bir kez (ya da çocukluk gibi tek dönem): **als**. Geçmişte tekrar tekrar: **(immer) wenn**. Şimdi ve gelecek: her zaman **wenn**.'],
      table: {
        head: ['', 'bir kez / tek dönem', 'tekrar tekrar'],
        rows: [['geçmiş', '**als**', '(immer) **wenn**'], ['şimdi, gelecek', '**wenn**', '(immer) **wenn**']],
      },
      examples: [
        { de: 'Als ich klein war, hatten wir einen Hund.', tr: 'Ben küçükken bir köpeğimiz vardı.' },
        { de: 'Immer wenn ich krank war, kochte Oma Suppe.', tr: 'Ne zaman hastalansam büyükannem çorba pişirirdi.' },
      ],
    },
    {
      heading: 'Sıra',
      body: [
        '"als" yan cümle kurar: fiil sonda. Yan cümle başta ise ana cümle fiille başlar.',
        'Karşılaştırmadaki "als" ayrı bir kullanımdır: älter **als** ich (benden büyük).',
      ],
      examples: [{ de: 'Als ich nach Hause kam, war niemand da.', tr: 'Eve geldiğimde kimse yoktu.' }],
    },
  ],
  quiz: [
    { q: '___ ich ein Kind war, wohnten wir in Izmir.', options: ['Wenn', 'Als', 'Wann'], answer: 1, why: 'Çocukluk geçmişte tek bir dönemdir: als.' },
    { q: '___ ich morgen Zeit habe, rufe ich dich an.', options: ['Als', 'Wann', 'Wenn'], answer: 2, why: 'Gelecekten söz ediliyor; "als" yalnızca geçmiş içindir.' },
    { q: 'Immer ___ er kam, brachte er Blumen mit.', options: ['wenn', 'als', 'wann'], answer: 0, why: '"immer" olayın tekrarlandığını gösterir: wenn.' },
    { q: 'Als ich nach Hause kam, ___.', options: ['meine Frau schlief', 'meine Frau schlafen', 'schlief meine Frau'], answer: 2, why: 'Yan cümle 1. sıradadır; ana cümle fiille başlar.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=ROv_5CSKCXw', title: 'Almanca WENN ve ALS Farkı | Kolay Cümlelerle Konu Anlatımı A2', channel: 'Almanca öğretiyoruz I Senin Almanca Yolculuğun' },
} satisfies Lesson as Lesson
