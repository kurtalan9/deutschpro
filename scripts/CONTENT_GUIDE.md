# İçerik yazım kılavuzu

Örnek dosyalar: `src/content/a1/unit01.ts`, `unit02.ts`, `src/content/readings/a1-01.ts`, `src/content/grammar/g-artikel.ts`. Kurucular: `src/content/build.ts`. Şema: `src/content/schema.ts`.

## Kelime
- Kaynak kapsam: yerelde `scripts/.local/a1w.txt` ve `a2w.txt` (Goethe listeleri, UTF-8 metin). Kelimeleri buradan seç, artikel ve çoğulu buradan kontrol et. **Örnek cümleleri kopyalama**, özgün yaz. PDF çıkarımında yer yer hata var (ör. "die Woche, -e" yanlış, doğrusu Wochen); kuşkuda standart Duden biçimini esas al.
- Ünite başına 52-56 madde: çoğu isim ve fiil; 5-7 kalıp (`p`), birkaç sıfat ve bağlaç/zarf.
- İsim: `n(artikel, tekil, tamÇoğul | null, tr, örnek, örnekTr)`. Yalnız çoğul: `np`.
- Fiil: `v(mastar, 3. tekil, 'hat|ist Partizip', tr, örnek, örnekTr)`. Ayrılabilen: `v('aufstehen', 'steht auf', 'ist aufgestanden', ...)`. Dönüşlü: `v('sich freuen', 'freut sich', 'hat gefreut', ...)`.
- Örnek cümlede hedef kelimeyi [köşeli parantezle] işaretle; işaretlenen metin tek ve kesintisiz olmalı. Ayrılabilen fiilde modal ya da Perfekt cümlesi kur ki fiil bitişik kalsın. Boşluk, Türkçe çeviriye bakarak tek anlamla doldurulabilmeli.
- Örnek kısa (en çok 8 kelime) ve o ünitenin gramer düzeyinde olmalı.
- Türkçe anlam kısa; iki anlam varsa ";" ile ayır. Türkçe karakterler tam ve doğru olmalı.

## Cümle kurma
8 cümle. `s('blok / blok / blok .', 'Türkçe', [[kural, konum]], [alternatifler])`. `konum`, kuralın anlattığı bloğun 0 tabanlı sırası. Kural kimlikleri: `src/domain/satzbau.ts` içindeki SATZ_RULES. Doğal olan **bütün** diğer sıralamaları alternatif olarak yaz (aynı bloklar). Aynı blok bir cümlede iki kez geçmesin. Virgül önceki bloğa yapışık: `zu Hause,`.

## Okuma
Ünite başına bir metin (`r-<ünite>`), 8-12 satır, diyalog ile düz metin dönüşümlü. En çok o üniteye kadar öğretilen kelime ve gramer. Testin "karşılığı yok" dediği kelimeleri `gloss` alanına, metindeki biçimiyle yaz. Metindeki anlamı sözlükten farklıysa yine gloss ekle. 3 soru; `why` metindeki kanıtı Türkçe açıklasın.

## Gramer dersi
2-4 bölüm, en az bir tablo, örnekler, 4-6 quiz sorusu. Artikel renkleri: `{m:der}`, `{f:die}`, `{n:das}` (yalnız gerçek cinsiyet için, çoğul "die" için değil). Vurgu: `**metin**`. Yanlış seçenekler gerçekten yanlış olmalı, tek doğru yanıt kalmalı.

## Kural
Emin olmadığın dil bilgisini yazma. Başkasının dosyasını değiştirme.
Kendi dosyalarını denetle: `npx vitest run src/content -t "a1-05"` (kendi kimliklerin). Paralel çalışan başkaları olduğu için genel testlerdeki başka dosyalara ait hataları yok say.
