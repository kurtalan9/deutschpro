import type { Reading } from '../schema'

export default {
  id: 'r-a2-08', level: 'A2', unit: 'a2-08', kind: 'text',
  title: 'Jonas und sein Knie', titleTr: 'Jonas ve dizi',
  lines: [
    { de: 'Jonas ist sehr sportlich und spielt Fußball in einer Mannschaft.', tr: 'Jonas çok sportif biri ve bir takımda futbol oynuyor.' },
    { de: 'Am Montag hatte er beim Training einen Unfall und hat sich am Knie verletzt.', tr: 'Pazartesi günü antrenmanda kaza geçirdi ve dizinden yaralandı.' },
    { de: 'Er hatte starke Schmerzen und konnte nicht mehr laufen.', tr: 'Şiddetli ağrısı vardı ve artık yürüyemiyordu.' },
    { de: 'Seine Mutter hat ihn sofort ins Krankenhaus gebracht.', tr: 'Annesi onu hemen hastaneye götürdü.' },
    { de: 'Eine Ärztin hat das Knie untersucht.', tr: 'Bir kadın doktor dizini muayene etti.' },
    { de: 'Sie hat gesagt: "Zum Glück ist es nicht schlimm. Aber Sie sollten zwei Wochen keinen Sport machen."', tr: '"Neyse ki ciddi değil. Ama iki hafta spor yapmamalısınız," dedi.' },
    { de: 'Jonas hat ein Rezept für Tabletten bekommen und muss sich jetzt ausruhen.', tr: 'Jonas\'a hap reçetesi yazıldı ve şimdi dinlenmesi gerekiyor.' },
    { de: 'Er findet das langweilig und würde lieber trainieren.', tr: 'Bunu sıkıcı buluyor ve antrenman yapmayı tercih ederdi.' },
    { de: 'Sein Freund Leon hat eine Idee: "Wir könnten am Samstag zusammen das Spiel im Fernsehen sehen!"', tr: 'Arkadaşı Leon\'un bir fikri var: "Cumartesi günü maçı birlikte televizyonda izleyebiliriz!"' },
  ],
  gloss: { mehr: 'daha çok; nicht mehr: artık değil', gesagt: 'söyledi (sagen)', Glück: 'şans; zum Glück: neyse ki', bekommen: 'aldı (bekommen, Perfekt)', lieber: 'daha çok, tercihen', sehen: 'görmek, izlemek' },
  questions: [
    { q: 'Was ist am Montag passiert?', options: ['Jonas hatte Grippe.', 'Jonas hat sich beim Training verletzt.', 'Jonas hat ein Spiel verloren.'], answer: 1, why: 'Metinde "hat sich am Knie verletzt" deniyor; kaza antrenmanda (beim Training) olmuş.' },
    { q: 'Was sagt die Ärztin?', options: ['Jonas sollte zwei Wochen keinen Sport machen.', 'Jonas sollte viel laufen.', 'Jonas muss im Krankenhaus bleiben.'], answer: 0, why: 'Doktor "Sie sollten zwei Wochen keinen Sport machen" diyor.' },
    { q: 'Was möchte Leon am Samstag machen?', options: ['Fußball spielen', 'ins Schwimmbad gehen', 'das Spiel im Fernsehen sehen'], answer: 2, why: 'Leon maçı birlikte televizyonda izlemeyi öneriyor: "das Spiel im Fernsehen sehen".' },
  ],
} satisfies Reading as Reading
