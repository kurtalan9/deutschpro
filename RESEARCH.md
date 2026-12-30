# RESEARCH.md: DeutschPro araştırma bulguları ve kararlar

Tarih: 2026-12-30.

Kanıt etiketleri:
- **[B]** Birincil kaynağın kendisi okundu veya kod çalıştırıldı.
- **[Ö]** Yalnızca özet ya da arama sonucu üzerinden doğrulandı, tam metin okunmadı.
- **[Z]** Zayıf veya tek kaynaklı bilgi; yine de ucuz bir önlem alınıyor.

## 0. Şartnameyi etkileyen bulgular

1. **`ts-fsrs` 6 yeni bir API kullanıyor.** `DefaultScheduler()` asenkron. Eski `fsrs()` ve `createEmptyCard()` yeni kodda kullanılmamalı. Paket Node >= 24 istiyor. [B]
2. **FSRS-7 varsayılan ayarda öğrenme adımlarını uygulamıyor.** Şartname bu adımları istediği için FSRS-6 seçildi (bkz. 1.2). [B]
3. **7 günlük silme kuralı ana ekrana eklenen PWA'yı kapsamıyor.** Safari sekmesinde ise geçerli. Yedekleme yine gerekli (bkz. 3.1). [B]
4. **`als`, Relativsätze, Passiv ve bağlaç olarak `ob`, incelenen Goethe A2 gramer envanterinde yok.** Derslerde kalacaklar, ama "A2+ / tanıma düzeyi" etiketi alacaklar (bkz. 2.3). [B]
5. **Goethe listeleri telifli referans belgeleri.** Örnek cümleleri kopyalanmayacak; cümleler özgün yazılacak.

## 1. Öğrenme yöntemleri

### 1.1 Bulgu ve uygulama kararı

**Aralıklı tekrar** [Ö]
- Kim & Webb (2022), 48 deney, N = 3.411: yığılmış çalışmaya karşı g = 0,58 (hemen), g = 0,80 (gecikmeli test).
- Karar: her öğrenilen kart FSRS havuzuna girer.

**Active recall / retrieval practice** [Ö]
- Rowland (2014): testin yeniden okumaya üstünlüğü g ≈ 0,50; hatırlama testleri tanıma testlerinden daha güçlü. Adesope ve ark. (2017): g ≈ 0,70. Değerler ikincil kaynaktan alındı.
- Karar: cevap kullanıcı denemeden gösterilmez. Çoktan seçmeli yalnızca ilk temas için kullanılır, sonra yazmaya geçilir.

**Interleaving** [Ö]
- Nakata & Suzuki (2019), 115 öğrenci: gramer alıştırmasını karıştırmak uzun süreli kalıcılığı destekliyor. Pan ve ark. (2019) İspanyolca fiil çekiminde benzer sonuç buldu. Kelime ve telaffuzda kanıt tutarsız.
- Karar: yeni konu önce blok halinde öğretilir; karıştırma tekrar ve "Günlük Karma Seans" içinde yapılır.

**Düzeltici geri bildirim** [Ö]
- Li (2010): orta büyüklükte ve kalıcı etki. Örtük geri bildirimin etkisi açık olandan daha iyi korunuyor; yani "uzun açıklama her zaman daha iyi" denemez.
- Karar: tek cümlelik, hataya özgü Türkçe açıklama verilir, ardından madde aynı seansta yeniden sorulur.

**Dual coding / artikel renkleri** [Ö]
- Küçük çaplı çalışmalar renk kodunu destekliyor; renk ve resim birlikte daha iyi sonuç vermiş. Meta-analiz bulunamadı.
- Karar: `der` mavi, `die` mercan, `das` yeşil. Renk hiçbir yerde tek ipucu olmaz, artikel metni hep yazılır (renk körlüğü).

**Anlaşılabilir girdi (i+1)** [Ö]
- Krashen'in modeli kuramsal olarak tartışmalı. Webb ve ark. (2023), 24 çalışma, N = 2.771: anlam odaklı girdiden rastlantısal kelime kazanımı var, ancak çalışmalar arasında çok değişken.
- Karar: okuma, SRS'in yerine geçmez, onu besler. Metinlerde o üniteye kadar öğretilmemiş kelime oranı testle sınırlandırılır (hedef en fazla %5; bu eşik ürün kararıdır).

**Pushed output** [Ö]
- Swain: üretim, öğrencinin kendi eksiğini fark etmesini sağlar. "Fark etme" etkisini sınayan çalışmaların sonuçları karışık. Webb (2005) üretici kelime görevlerini destekliyor.
- Karar: her ünitede yazma ve cümle kurma bulunur.

**Shadowing** [Ö]
- 44 çalışmalık sistematik derleme (Oxford yüksek lisans tezi, 2024): anlaşılırlık, akıcılık ve prozodide genel olarak olumlu; tek tek seslerde belirsiz; yöntem sorunları var.
- Karar: dinle, birlikte söyle, tek başına söyle akışı. Uygulama telaffuz puanı vermez.

**Lexical chunks** [Ö]
- Boers ve ark. (2006), 32 öğrenci: kalıp kullanımı ile algılanan sözlü yeterlik ilişkili. Küçük örneklem.
- Karar: her ünitede kalıp kartları (`Ich hätte gern …`) bulunur.

**Desirable difficulties** [Ö]
- Suzuki, Nakata & DeKeyser (2019): uygun zorluk; dil yapısına, öğrenciye ve alıştırma koşuluna bağlı.
- Karar: destek kademeli azalır: tanıma, harf ipuçlu yazma, ipuçsuz yazma, cümle üretme.

### 1.2 FSRS kararı [B]

`ts-fsrs@6.0.1` geçici bir klasörde çalıştırıldı. Ayarlar: hedef hatırlama 0,90; öğrenme adımları `1m`, `10m`; fuzz kapalı. Her seferinde "İyi" seçildiğinde aralıklar:

- FSRS-6: 10 dk, 2 gün, 11 gün, 46 gün.
- FSRS-7: 4,8 gün, 26 gün, 92 gün, 293 gün. Öğrenme adımı uygulanmadı; sebep `allowModelOverride: true` varsayılanı.

Kararlar:
- **FSRS-6** kullanılır: `DefaultScheduler({ version: 'FSRS-6', ... })`. Yeni başlayan için ilk aralıklar daha temkinli ve öğrenme adımları çalışıyor.
- Tüm `revlog` kayıtları saklanır. Resmî kılavuza göre FSRS-7'ye geçiş, geçmişin yeniden oynatılmasını gerektiriyor.
- Kart kaydında `modelVersion` tutulur.
- JSON'a yazıp okuduktan sonra `dueAt` ve `lastReviewAt` tekrar `Date` yapılmalı. Bu yapıldığında planlama birebir aynı çıktı.
- Leech etiketi kütüphaneden beklenmez, uygulama katmanında yazılır: `lapses >= 6` (ürün kararı, ayarlanabilir).
- Kütüphanenin paket maliyeti yaklaşık 17 KB gzip.

## 2. Goethe A1 ve A2 kapsamı

### 2.1 Kelime sayıları [B]
- **A1 (Start Deutsch 1):** yaklaşık 650 giriş; hepsi pasif, yaklaşık yarısı aktif bilinmeli. 13 kelime grubu ve alfabetik liste.
- **A2 (Goethe-Zertifikat A2):** yaklaşık 1.300 sözlük birimi, en azından pasif düzeyde.
- "A1'e ek yaklaşık 650 kelime" bir çıkarma işlemidir, resmî bir sayı değildir. İki listenin örtüşmesi sayılmadı; içerik fazında betikle sayılacak.

### 2.2 Konular [B]
- **A1:** Person, Wohnen, Umwelt, Reisen/Verkehr, Essen/Trinken, Einkaufen, Dienstleistungen, Erziehung/Lernen, Arbeit/Beruf, Freizeit.
- **A2 (gençlik sınavı envanteri):** bunlara ek olarak ilişkiler, vücut/sağlık, iletişim araçları, kutlamalar.

### 2.3 Gramer [B]
Kaynaklar: Start Deutsch 1 Prüfungsziele ve Fit in Deutsch 2 Prüfungsziele (2013). Yetişkin A2 sınavının 2015 tarihli gramer envanterine ulaşılamadı; A2 kısmı bu sınırla okunmalı.

- **A1 envanterinde var:** Präsens, seçilmiş fiillerde Perfekt, `war/hatte`, Modalverben, trennbare Verben, Imperativ, Nominativ/Akkusativ/Dativ, `nicht/kein`, V2, Satzklammer, `und/oder/aber/denn/dann`. `möchte`, `würde`, `hätte gern` kalıp olarak öğretilir.
- **A2 envanterinde var:** tüm fiillerde Perfekt; `hatte/war/konnte/kam/sagte`; `weil`, `dass`, `wenn`, soru kelimeli dolaylı soru; `deshalb`; Akkusativ Reflexivpronomen; sıfat çekimi; seçilmiş Komparativ/Superlativ; `könntest/hätte/möchte`; yer edatlarında Akkusativ/Dativ.
- **A2 envanterinde görülmeyen, şartnamede istenen:** `als` yan cümlesi, `ob`, Relativsätze, Passiv. Karar: "A2+" etiketli kısa tanıma dersleri. CEFR hazır oluş yüzdesine dahil edilmezler.

### 2.4 İçerik doğruluğu
- Goethe PDF'lerinden çıkarılan madde listesi yalnızca yerelde tutulur ve repoya girmez. Bir betik, bizim artikel ve çoğul bilgimizi bu listeyle karşılaştırıp farkları raporlar.
- Zod şeması biçimi denetler, doğruluğu kanıtlamaz. Bu yüzden iki kontrol birlikte kullanılır. Türkçe çeviriler ve özgün cümleler için ayrıca gözden geçirme gerekir.

## 3. iOS Safari ve PWA

### 3.1 Depolama [B]
- Safari sekmesinde, 7 gün etkileşim olmazsa IndexedDB dahil betikle yazılan depolama silinir.
- Ana ekrana eklenen web uygulamasının kendi alan adı bu kuraldan muaftır. Verisi Safari'den ayrı tutulur; **Safari'de başlanan ilerleme, ana ekrandaki uygulamaya taşınmaz.**
- Depolama baskısı veya kota aşımı durumunda silinme riski sürer. `navigator.storage.persist()` riski azaltır; WebKit izni sezgisel verir ve ana ekran uygulaması olmak bu ölçütlerden biridir.

Kararlar:
- İlk açılışta, ilerleme oluşmadan önce "Ana Ekrana Ekle" rehberi gösterilir. Safari'de ilerleme varsa önce yedek alma önerilir.
- `persist()` çağrılır, sonucu Ayarlar'da gösterilir.
- JSON dışa/içe aktarma, Zod doğrulaması ve son yedek 7 günden eskiyse hatırlatma eklenir.
- Kalıcı veri yalnızca IndexedDB'de (Dexie) durur.

### 3.2 Yerleşim
- WebKit 313800: `viewport-fit=cover` ve `black-translucent` ile açılan ana ekran uygulamasında altta yaklaşık 62 px kullanılamayan şerit bildirilmiş. Kayıtta iOS 27.3 için de yorum var. [B: hata kaydı okundu, cihazda denenmedi]
- Karar: `apple-mobile-web-app-status-bar-style` değeri `black` olur; `black-translucent` kullanılmaz. Düz üst bar kuralıyla da uyumlu.
- Ana layout `min-height: calc(100dvh + env(safe-area-inset-bottom))` ile başlar. Gereksiz kaydırma yaratırsa `100dvh` değerine inilir. Karar gerçek iPhone'da verilir.
- Bu ayar ikon eklenirken sabitleniyor olabilir; değişirse uygulama ana ekrandan silinip yeniden eklenir. Silmeden önce yedek alınmalı.
- Giriş alanları en az 16 px olur; aksi halde iOS odaklanınca sayfayı yakınlaştırır.

### 3.3 Ses
- `speak()` dokunma olayının içinde, araya `await` girmeden çağrılmalı. [Ö]
- `getVoices()` başta boş dönebilir. iOS 18 sonrası Safari'nin yüklü seslerin bir bölümünü listelemediğine dair Apple forum kayıtları var. [Ö]
- `cancel()` ile hemen ardından gelen `speak()` çakışabiliyor. Referansı tutulmayan utterance çöp toplayıcıya gidince `onend` gelmeyebiliyor. [Ö]
- `<` ve `>` kilitlenmesi: yalnızca ikincil bir kaynakta bulundu (iOS/iPadOS/macOS 26, `<metin>` biçimi). WebKit kaydı bulunamadı. [Z]

Kararlar (`AudioService`):
- Sesler uygulama açılışında önden yüklenir ve `voiceschanged` dinlenir. Dokunma anında ses listesi **beklenmez**: hazırsa Almanca ses atanır, değilse `lang = 'de-DE'` ile hemen konuşulur. Böylece dokunma izni kaybolmaz.
- Ses seçimi: `de-DE` ve `localService`, sonra `de-DE`, sonra `de-*`.
- `<` ve `>` temizlenir, boş metin konuşulmaz.
- Etkin utterance referansı saklanır. `onend` gelmezse zaman aşımı arayüzü kurtarır. Konuşma sürmüyorsa `cancel()` çağrılmaz.
- API veya Almanca ses yoksa Türkçe uyarı gösterilir, uygulama çalışmaya devam eder.

## 4. Teknoloji sürümleri (npm, 2026-12-30) [B]

- Vite 8.4.6, React 19.3.1, TypeScript 7.1.2, Tailwind 4.3.5, vite-plugin-pwa 2.0.0, ts-fsrs 6.0.1, Dexie 4.4.7, Zod 4.6.7, Vitest 5.1.2, React Router 8.5.5, lucide-react 1.97.0.
- Yerelde Node 24.16.0 var ve yeterli. GitHub Actions'ta da **Node 24** kullanılmalı.
- `typescript-eslint` 8.79, TypeScript 7'yi desteklemiyor (`<6.1.0`). Lint için Biome 2 kullanılır.
- `gh` CLI kurulu değil; teslimat komutları `git` ve GitHub web arayüzü ile verilecek.
- GitHub Pages iş akışı: `checkout`, `configure-pages`, `upload-pages-artifact`, `deploy-pages`.

**APK notu:** TWA (PWABuilder/Bubblewrap) doğrulama dosyası alan adının kökünde aranır: `https://kurtalan9.github.io/.well-known/assetlinks.json`. Bu proje `/deutschpro/` altında olduğundan dosya için ayrıca `kurtalan9.github.io` reposu veya özel alan adı gerekir. Capacitor'da bu gereksinim yok. [Ö; alt yol sonucu çıkarımdır]

## 5. Video kaynakları

Aşağıdaki artikel videolarının açık olduğu YouTube oEmbed ile doğrulandı (HTTP 200). **Videolar izlenmedi**, içerik kalitesi değerlendirilmedi.

- Hadi Almanca, "18. Ders | Almanca A1 Dersleri | Artikel (der/die/das)": https://www.youtube.com/watch?v=xuGd4VhB4cc
- BeGi BeGi Almanca, "21. Ders | [A1] | Almanca Belirli ve Belirsiz Artikeller": https://www.youtube.com/watch?v=0unZQgXhVW0
- Barış Aksoy, "Almanca Artikeller der, die, das | Artikel Tahmini İçin Tüyolar": https://www.youtube.com/watch?v=yr03zgBkuFo
- Almanca Günlüğüm, "Almanca Artikeller: der, die, das ve çoğul die": https://www.youtube.com/watch?v=yRFMW9AYlSw

Elenen: `Iq4QgR1egcg`; başlığı "Eski Video - Yeni Videoyu İzleyiniz!" olarak değiştirilmiş.

Karar: diğer derslerin videoları gramer fazında aynı yöntemle doğrulanır. Doğrulanamayan derste YouTube arama bağlantısı kullanılır. Videolar gömülmez, dışarıda açılır; çevrimdışıyken bu belirtilir.

## 6. Kaynaklar

SLA:
- Kim & Webb 2022: https://eld.bl.uk/catalog/100152978253_0x000001
- Rowland 2014: https://pubmed.ncbi.nlm.nih.gov/25150680/
- Adesope ve ark. 2017 (kayıt): https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/Rethinking-the-Use-of-Tests-A/99900601154801842
- Pan ve ark. 2019: https://sc-pan.github.io/pdf/PLPR_2019.pdf
- Nakata & Suzuki 2019 (ikincil özet): https://www.slideshare.net/MadisenHawes/a-summary-of-optimizing-second-language-practice-in-the-classroom-perspectives-from-cognitive-psychology
- Li 2010: https://researchspace.auckland.ac.nz/handle/2292/24985?show=full
- Renk kodlama: https://kuscholarworks.ku.edu/handle/1808/10026 ve https://docs.lib.purdue.edu/dissertations/AAI8814499
- Webb, Uchihara & Yanagisawa 2023: https://www.cambridge.org/core/product/E38E3468FD2090B1FA3051051DE8E70C
- Krashen eleştirisi: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12577063/
- Output hypothesis: https://d.lib.msu.edu/etd/52029/FULL_TEXT/view
- Webb 2005: https://www.cambridge.org/core/product/DDF362AE7B13D1949B1CD591DA2F3414
- Shadowing derlemesi: https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- Boers ve ark. 2006: https://benjamins.com/online/ebop/publications/44877
- Desirable difficulty: https://scinapse.io/papers/2964866490

Goethe-Institut:
- A1 Wortliste: https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf
- A1 Prüfungsziele: https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf
- A2 Wortliste: https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_A2_Wortliste.pdf
- A2 Fit in Deutsch 2: https://goethe.de/pro/relaunch/prf/de/Pruefungsziele_Testbeschreibung_A2_Fit2.pdf

Teknik:
- WebKit izleme önleme: https://webkit.org/tracking-prevention/
- WebKit depolama: https://webkit.org/blog/14403/updates-to-storage-policy/
- WebKit 313800: https://bugs.webkit.org/show_bug.cgi?id=313800
- iOS 18 sesleri: https://developer.apple.com/forums/thread/764438
- Dokunma ve ses yükleme: https://www.testmuai.com/learning-hub/speech-synthesis-api-browser-support/
- Utterance ve `onend`: https://github.com/cboard-org/cboard/issues/1415
- `cancel()` çakışması: https://github.com/dankostecki/szczekaczka/pull/40
- `<` `>` hatası (ikincil): https://www.volcengine.com/article/18033
- ts-fsrs geçiş kılavuzu: https://open-spaced-repetition.github.io/ts-fsrs/guide/migration
- GitHub Pages iş akışları: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- TWA: https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs
