import type { Lesson } from '../schema'

export default {
  id: 'g-trennbar', level: 'A1', title: 'Ayrılabilen fiiller', titleDe: 'Trennbare Verben',
  summary: 'Bazı fiillerin başında ayrılan bir ön ek vardır. Düz cümlede fiil 2. sırada kalır, ön ek cümlenin en sonuna gider.',
  sections: [
    {
      heading: 'Ön ek sona gider',
      body: [
        'auf|stehen: Ich **stehe** um 7 Uhr **auf**. Araya ne girerse girsin ön ek en sondadır.',
        'Ön ek anlamı değiştirir: **kommen** gelmek, **an**kommen varmak, **mit**kommen birlikte gelmek.',
      ],
      table: {
        head: ['mastar', 'anlam', 'cümle'],
        rows: [
          ['**auf**stehen', 'kalkmak', 'Ich **stehe** früh **auf**.'], ['**ein**kaufen', 'alışveriş yapmak', 'Wir **kaufen** heute **ein**.'],
          ['**an**rufen', 'telefonla aramak', 'Er **ruft** seine Mutter **an**.'], ['**fern**sehen', 'televizyon izlemek', '**Siehst** du oft **fern**?'],
          ['**an**fangen', 'başlamak', 'Der Kurs **fängt** um 9 Uhr **an**.'],
        ],
      },
    },
    {
      heading: 'Ne zaman ayrılmaz?',
      body: [
        'Fiil mastar olarak sonda duruyorsa bitişik kalır: Ich möchte heute **einkaufen**.',
        'Vurgusuz ön ekler hiç ayrılmaz: **be-, emp-, ent-, er-, ge-, ver-, zer-**. Ich **verstehe** dich.',
        'İpucu: ayrılan ön ekte vurgu ön ektedir (**AUF**stehen), ayrılmayanda köktedir (ver**STE**hen).',
      ],
      examples: [
        { de: 'Ich muss morgen früh aufstehen.', tr: 'Yarın erken kalkmam lazım.' },
        { de: 'Wann kommt der Zug an?', tr: 'Tren ne zaman varıyor?' },
        { de: 'Ich bezahle die Rechnung.', tr: 'Hesabı ödüyorum.' },
      ],
    },
  ],
  quiz: [
    { q: 'Ich ___ um 7 Uhr ___. (aufstehen)', options: ['aufstehe / –', 'stehe / auf', 'auf / stehe'], answer: 1, why: 'Çekimli fiil 2. sırada, ön ek en sonda: Ich stehe um 7 Uhr auf.' },
    { q: '"Annemi arıyorum." Hangisi doğru?', options: ['Ich rufe meine Mutter an.', 'Ich anrufe meine Mutter.', 'Ich rufe an meine Mutter.'], answer: 0, why: 'Ön ek "an" nesneden sonra, cümlenin en sonuna gelir.' },
    { q: 'Ich möchte heute ___.', options: ['kaufe ein', 'ein kaufen', 'einkaufen'], answer: 2, why: '"möchte" çekimlidir; ikinci fiil mastar olarak sonda ve bitişik kalır.' },
    { q: 'Hangi fiil ayrılmaz?', options: ['ankommen', 'verstehen', 'mitkommen'], answer: 1, why: '"ver-" vurgusuz bir ön ektir ve hiç ayrılmaz: ich verstehe.' },
    { q: '___ du heute Abend ___? (mitkommen)', options: ['Kommst / mit', 'Mitkommst / –', 'Mit / kommst'], answer: 0, why: 'Evet/hayır sorusunda çekimli fiil başa, ön ek sona gelir.' },
  ],
  video: { type: 'video', url: 'https://www.youtube.com/watch?v=4sL0WKvKPYU', title: '39. Ders | [A1] | Almanca Ayrılabilen Fiiller / Trennbare Verben', channel: 'BeGi BeGi Almanca' },
} satisfies Lesson as Lesson
