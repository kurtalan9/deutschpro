# DeutschPro

Türkçe konuşanlar için sıfırdan Almanca A1-A2. Sunucusuz, reklamsız, çevrimdışı çalışan bir web uygulaması (PWA). İlerleme yalnızca cihazda saklanır.

- 24 ünite: kelime kartları, cümle kurma, yazma, okuma, gölgeleme
- FSRS-6 ile aralıklı tekrar, zorlanan kart listesi, zayıf nokta seansı
- Artikel antrenörü (der, die, das) ve gramer dersleri
- Harf harf yazım analizi, Türkçe kural açıklamaları
- İki yönlü sözlük (Almanca ve Türkçe): ders kelimeleri ile sıklığa göre seçilmiş, yaklaşık B2'ye uzanan 7.700 ek madde ve fiil çekimleri
- Koç: ilerlemeni, atladıklarını ve zayıf noktalarını anlatan, sohbet içinde sınav yapan, haftalık rapor ve bitiş planı çıkaran, hataları açıklayan, kelime, gramer, çekim, sayı ve saat sorularını yanıtlayan kural tabanlı sohbet (yapay zekâ ve internet kullanmaz)
- Cümle ve diyaloglarda uygulamanın kendi doğal kadın ve erkek sesi; tek kelimelerde cihazın sesi
- JSON yedek alma ve geri yükleme

## Geliştirme

Node.js 24 veya üstü gerekir.

```bash
npm install
npm run dev        # http://localhost:5173/deutschpro/
npm run typecheck
npm test
npm run e2e        # bilgisayardaki Chrome ile uçtan uca test
npm run build
```

Yeni ünite eklemek için `scripts/CONTENT_GUIDE.md` dosyasına bak. Kararların gerekçeleri `RESEARCH.md` içindedir.

## GitHub Pages'te yayınlama

1. GitHub'da `deutschpro` adında boş ve **Public** bir depo aç (README ekleme). Ücretsiz hesapta Pages yalnızca herkese açık depolarda çalışır.
2. Proje klasöründe:

   ```bash
   git init -b main
   git add .
   git commit -m "feat: DeutschPro ilk sürüm"
   git remote add origin https://github.com/kurtalan9/deutschpro.git
   git push -u origin main
   ```

3. Depoda **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** yap.
4. **Actions** sekmesindeki ilk çalışma, Pages kapalıyken başladıysa hata verir. **Re-run all jobs** ile yeniden başlat.
5. Adres: `https://kurtalan9.github.io/deutschpro/`

Sonraki her `git push` siteyi günceller. Depo adını değiştirirsen `vite.config.ts` içindeki `base` değerini de değiştir.

## iPhone'a kurma

1. Adresi **Safari** ile aç.
2. **Paylaş → Ana Ekrana Ekle** seç.
3. Uygulamayı ana ekrandaki simgeden aç ve ders çalışmaya oradan başla.

Safari sekmesi ile ana ekrandaki uygulamanın verisi ayrıdır. Safari'de ilerlediysen Profil'den yedek indir, sonra ana ekrandaki uygulamada geri yükle.

Cümle ve diyaloglar uygulamanın kendi kayıtlarıyla okunur. Bir bölümün sesi ilk açılışta iner ve cihazda kalır; Profil → **Bütün sesleri indir** hepsini (yaklaşık 14 MB) internetsiz kullanıma hazırlar. Tek kelimeleri cihazın sesi okur: **Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Almanca**. Apple, Siri'nin "Ses 1" ve "Ses 2" seslerini web uygulamalarına açmaz. Menü adları iOS sürümüne göre değişebilir. Telefon sessizdeyse ses duyulmayabilir.

## Android tablete kurma

Chrome'da adresi aç, menüden **Uygulamayı yükle** (veya **Ana ekrana ekle**) seç. Ses yoksa sistem ayarlarındaki **Metin okuma** bölümünden Almanca ses verisini indir.

## Android APK

Aynı `dist/` çıktısı kullanılır. Üç yol:

**PWABuilder (en kolay).** Site yayındayken <https://www.pwabuilder.com> adresine site adresini gir, **Package for stores → Android** seç ve paketi indir. İçindeki imza anahtarını sakla; güncellemeler aynı anahtarı ister.

**Bubblewrap (komut satırı).**

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://kurtalan9.github.io/deutschpro/manifest.webmanifest
bubblewrap build
```

Bu iki yol siteyi tam ekran açan bir kabuk üretir. Adres çubuğunun gizlenmesi için `assetlinks.json` dosyası alan adının **kökünde** olmalı: `https://kurtalan9.github.io/.well-known/assetlinks.json`. Bunun için `kurtalan9.github.io` adlı ayrı bir depo gerekir; depoya boş bir `.nojekyll` dosyası da ekle.

**Capacitor (tamamen gömülü, site gerekmez).** Android Studio gerekir.

```bash
npm install @capacitor/core @capacitor/android
npm install -D @capacitor/cli
npx cap init DeutschPro com.kurtalan9.deutschpro --web-dir dist
npx vite build --base ./
npx cap add android
npx cap sync
npx cap open android
```

Capacitor uygulaması ayrı bir depolama alanı kullanır; ilerlemeyi yedek dosyasıyla taşı. Android WebView'da `speechSynthesis` desteklenmez, bu yüzden ses için yerel bir metin okuma eklentisi bağlamak gerekir (`src/services/audio.ts`). Ses istiyorsan PWABuilder veya Bubblewrap daha uygundur.

## Yedek

Profil ekranından JSON yedeği indir ve düzenli olarak sakla. Geri yükleme, cihazdaki ilerlemenin yerine geçer; bozuk dosya mevcut veriye dokunmaz.

## Kaynaklar ve lisanslar

- **Geniş sözlük** (`src/content/extra/words.json`): [Almanca](https://de.wiktionary.org) ve [Türkçe](https://tr.wiktionary.org) Vikisözlük'ten [kaikki.org](https://kaikki.org) dökümüyle derlendi; sıralama [FrequencyWords](https://github.com/hermitdave/FrequencyWords) sıklığına göre. Kısaltılıp düzenlendi. Bu dosya [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) lisanslıdır. `scripts/dictionary/supplement.txt` içindeki karşılıklar elle yazıldı.
- **Sesler** (`public/sesler/`): [Piper](https://github.com/OHF-Voice/piper1-gpl) ile üretildi; kadın sesi Kerstin, erkek sesi Thorsten veri kümesinden (ikisi de CC0).
- Yeniden üretmek için: `scripts/export-content.mjs`, `scripts/dictionary/` ve `scripts/audio/synthesize.py`. Okuma ya da örnek cümle değişirse sesleri yeniden üret (`src/content/voice-manifest.json` ve `scripts/audio/skip.json` ile); eski metnin kaydı yoksa cihazın sesi okur.

## Bilinmesi gerekenler

- İçerik yapay zekâ ile yazıldı ve otomatik testlerle denetlendi; bir öğretmen tarafından onaylanmadı. Şüphelendiğin maddeyi [DWDS](https://www.dwds.de) veya [Duden](https://www.duden.de) ile doğrula.
- "Hazır oluş" yüzdesi bir tahmindir, resmî sınav sonucu değildir.
- YouTube videoları için internet gerekir.
