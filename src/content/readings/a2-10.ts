import type { Reading } from '../schema'

export default {
  id: 'r-a2-10', level: 'A2', unit: 'a2-10', kind: 'text',
  title: 'Was kommt nach der Schule?', titleTr: 'Okuldan sonra ne var?',
  lines: [
    { de: 'Selin ist 18 Jahre alt und macht in diesem Jahr das Abitur.', tr: 'Selin 18 yaşında ve bu yıl liseyi bitirme sınavına giriyor.' },
    { de: 'Ihre Noten in Biologie und Chemie sind sehr gut, aber Mathematik findet sie schwierig.', tr: 'Biyoloji ve kimya notları çok iyi ama matematiği zor buluyor.' },
    { de: 'Sie weiß noch nicht genau, was sie nach der Schule machen möchte.', tr: 'Okuldan sonra ne yapmak istediğini henüz tam olarak bilmiyor.' },
    { de: 'Ihr Vater fragt oft, ob sie studieren will.', tr: 'Babası sık sık üniversite okumak isteyip istemediğini soruyor.' },
    { de: 'Selin träumt von einem Studium in Wien, aber das Leben dort ist teuer.', tr: 'Selin Viyana\'da üniversite okumayı hayal ediyor ama orada hayat pahalı.' },
    { de: 'Gestern hat sie im Sekretariat gefragt, wie man ein Stipendium bekommt.', tr: 'Dün sekreterlikte nasıl burs alındığını sordu.' },
    { de: 'Ihr Bruder Emre hat eine Ausbildung gemacht und verdient schon Geld.', tr: 'Erkek kardeşi Emre meslek eğitimi aldı ve şimdiden para kazanıyor.' },
    { de: 'Er sagt: "Du musst selbst wissen, was dein Ziel ist."', tr: '"Hedefinin ne olduğunu senin bilmen gerekir," diyor.' },
    { de: 'Jetzt übt Selin jeden Tag in der Bibliothek, weil sie die Prüfung unbedingt bestehen will.', tr: 'Selin şimdi her gün kütüphanede çalışıyor çünkü sınavı mutlaka geçmek istiyor.' },
    { de: 'Hoffentlich schafft sie es!', tr: 'Umarım başarır!' },
  ],
  gloss: { diesem: 'bu (Dativ)', bekommt: 'alır, elde eder (bekommen)', Ausbildung: 'meslek eğitimi (die Ausbildung)', sagt: 'diyor, söylüyor (sagen)', wissen: 'bilmek', jeden: 'her (Akkusativ)' },
  questions: [
    { q: 'Welches Fach ist für Selin schwierig?', options: ['Biologie', 'Chemie', 'Mathematik'], answer: 2, why: '"Mathematik findet sie schwierig." Biyoloji ve kimya notları ise çok iyi.' },
    { q: 'Was wollte Selin im Sekretariat wissen?', options: ['wie man ein Stipendium bekommt', 'wann die Prüfung beginnt', 'wo die Bibliothek ist'], answer: 0, why: 'Metinde "hat sie im Sekretariat gefragt, wie man ein Stipendium bekommt" yazıyor.' },
    { q: 'Was hat Emre gemacht?', options: ['Er hat in Wien studiert.', 'Er hat eine Ausbildung gemacht.', 'Er hat das Abitur nicht bestanden.'], answer: 1, why: '"Ihr Bruder Emre hat eine Ausbildung gemacht": Emre meslek eğitimi almış.' },
  ],
} satisfies Reading as Reading
