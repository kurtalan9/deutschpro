import type { Lesson } from '../schema'

export default {
  id: 'g-reflexiv', level: 'A2', title: 'Dönüşlü fiiller: sich', titleDe: 'Reflexive Verben',
  summary: 'Türkçede dönüşlülük çoğu zaman fiilin içindeki bir ektir (yıka-n-mak). Almancada ayrı bir zamirdir ve kişiye göre değişir: ich wasche mich.',
  sections: [
    {
      heading: 'Dönüşlü zamirler',
      body: ['**sich** yalnızca er/sie/es, sie ve Sie içindir. "ich freue sich" sık yapılan bir hatadır; doğrusu **ich freue mich**.'],
      table: {
        head: ['', 'zamir', 'sich freuen'],
        rows: [['ich', 'mich', 'ich freue mich'], ['du', 'dich', 'du freust dich'], ['er / sie / es', 'sich', 'er freut sich'], ['wir', 'uns', 'wir freuen uns'], ['ihr', 'euch', 'ihr freut euch'], ['sie / Sie', 'sich', 'Sie freuen sich']],
      },
    },
    {
      heading: 'Yeri ve kullanımı',
      body: [
        'Zamir çekimli fiilin hemen ardına gelir. Özne zamiri fiilden sonraysa önce özne, sonra dönüşlü zamir gelir: Heute fühle **ich mich** gut.',
        'Perfekt her zaman **haben** iledir: Ich **habe** mich beeilt.',
        'Türkçesi dönüşlü görünmeyen fiilleri "sich" ile öğren: **sich erinnern** (hatırlamak), **sich setzen** (oturmak), **sich beeilen** (acele etmek).',
      ],
      examples: [
        { de: 'Ich interessiere mich für Musik.', tr: 'Müziğe ilgi duyuyorum.' },
        { de: 'Wir treffen uns um acht Uhr.', tr: 'Saat sekizde buluşuyoruz.' },
        { de: 'Setzen Sie sich, bitte!', tr: 'Oturun lütfen!' },
      ],
    },
    {
      heading: 'mir ve dir ne zaman?',
      body: ['Cümlede ayrıca bir Akkusativ nesne varsa zamir Dativ olur. Fark yalnızca **ich** ve **du** biçimlerinde görülür.'],
      examples: [
        { de: 'Ich wasche mich.', tr: 'Yıkanıyorum.' },
        { de: 'Ich wasche mir die Hände.', tr: 'Ellerimi yıkıyorum.' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich freue ___ auf das Wochenende.', options: ['sich', 'mich', 'mir'], answer: 1, why: '"ich" ile dönüşlü zamir "mich"tir.' },
    { q: 'Interessieren Sie ___ für Sport?', options: ['Ihnen', 'Ihr', 'sich'], answer: 2, why: 'Resmî Sie ile de "sich" kullanılır ve küçük yazılır.' },
    { q: 'Hangisi doğru?', options: ['Heute fühle ich mich gut.', 'Heute ich fühle mich gut.', 'Heute fühle mich ich gut.'], answer: 0, why: 'Fiil 2. sırada; ardından özne zamiri, sonra dönüşlü zamir gelir.' },
    { q: 'Ich wasche ___ die Hände.', options: ['mich', 'sich', 'mir'], answer: 2, why: '"die Hände" Akkusativ nesnedir; zamir Dativ olur: mir.' },
    { q: 'Er ___ sich beeilt.', options: ['ist', 'hat', 'war'], answer: 1, why: 'Dönüşlü fiillerin Perfekt biçimi haben ile kurulur.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=WvEnWZTAkBU', title: 'Almanca A2 Ders 23: Dönüşlü Fiiller (Reflexive Verben)', channel: 'Umay Dil Akademisi' },
} satisfies Lesson as Lesson
