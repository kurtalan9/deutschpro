import type { Reading } from '../schema'

export default {
  id: 'r-a1-03', level: 'A1', unit: 'a1-03', kind: 'dialog',
  title: 'Ein Foto von meiner Familie', titleTr: 'Ailemden bir fotoğraf',
  lines: [
    { who: 'Anna', de: 'Ist das deine Familie, Selin?', tr: 'Bu senin ailen mi Selin?' },
    { who: 'Selin', de: 'Ja! Das sind meine Eltern. Sie leben in Izmir.', tr: 'Evet! Bunlar annemle babam. İzmir\'de yaşıyorlar.' },
    { who: 'Anna', de: 'Deine Mutter ist noch jung! Und wer ist der Mann hier?', tr: 'Annen daha genç! Peki buradaki adam kim?' },
    { who: 'Selin', de: 'Das ist mein Bruder Emre. Er ist sehr groß.', tr: 'Bu, erkek kardeşim Emre. Boyu çok uzun.' },
    { who: 'Anna', de: 'Ist er verheiratet?', tr: 'Evli mi?' },
    { who: 'Selin', de: 'Ja, seine Frau heißt Elif. Sie haben zwei Kinder: eine Tochter und einen Sohn.', tr: 'Evet, karısının adı Elif. İki çocukları var: bir kız, bir oğlan.' },
    { who: 'Anna', de: 'Und wie alt sind die Kinder?', tr: 'Peki çocuklar kaç yaşında?' },
    { who: 'Selin', de: 'Das Mädchen ist sieben und der Junge ist drei.', tr: 'Kız yedi, oğlan üç yaşında.' },
    { who: 'Anna', de: 'Ist das dein Hund?', tr: 'Bu senin köpeğin mi?' },
    { who: 'Selin', de: 'Nein, ich habe keinen Hund. Das ist der Hund von meinem Bruder.', tr: 'Hayır, benim köpeğim yok. Bu, erkek kardeşimin köpeği.' },
  ],
  gloss: { Sie: 'onlar (cümle başında)', noch: 'daha, hâlâ', Mann: 'adam', Frau: 'karı, eş', von: '-in, -ın (aitlik)' },
  questions: [
    { q: 'Wo leben die Eltern von Selin?', options: ['in Izmir', 'in Köln', 'in Ankara'], answer: 0, why: 'Selin, annesiyle babası için "Sie leben in Izmir" diyor.' },
    { q: 'Wie alt ist der Sohn von Emre?', options: ['zwei', 'drei', 'sieben'], answer: 1, why: '"Der Junge ist drei." Yedi yaşında olan kızı; "zwei" ise çocuk sayısı.' },
    { q: 'Hat Selin einen Hund?', options: ['Ja, sie hat einen Hund.', 'Nein, der Hund ist von Emre.', 'Nein, der Hund ist von Anna.'], answer: 1, why: 'Selin "ich habe keinen Hund" diyor; köpek erkek kardeşi Emre\'nin.' },
  ],
} satisfies Reading as Reading
