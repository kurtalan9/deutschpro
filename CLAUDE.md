# DeutschPro

Türkçe konuşanlar için Almanca A1-A2 öğreten, çevrimdışı çalışan, sunucusuz PWA. Hedef cihazlar: iPhone (ana ekrana ekli) ve geniş Android tablet. Gerekçeler ve kaynaklar: `RESEARCH.md`.

## Komutlar

```bash
npm run dev
npm run typecheck
npm test
npm run build
```

Her fazın sonunda `typecheck`, `test` ve `build` hatasız geçmeden sonraki faza başlama. Node >= 24 gerekir (`ts-fsrs` 6).

## Çalışma biçimi

- Fazları sırayla yap. Her faz sonunda sonucu bildir.
- Kullanıcıya görünen tüm metinler Türkçe; kod tanımlayıcıları İngilizce.
- Mantık `src/domain/` içinde saf fonksiyon olarak yazılır; React, Dexie veya tarayıcı API'si içe aktarmaz. Önce test yazılır.
- Nesneleri yerinde değiştirme, yeni kopya döndür.

## Mimari kısıtlar

- Backend, analitik, harici font veya CDN yok. Uygulama tamamen çevrimdışı açılır.
- GitHub Pages: `base: '/deutschpro/'` ve hash tabanlı yönlendirme. Kodda kökten başlayan (`/...`) varlık yolu yazma.
- Kalıcı veri yalnızca IndexedDB'de (Dexie). Şema değişirse sürüm yükselt ve migration yaz.
- FSRS: `DefaultScheduler({ version: 'FSRS-6', ... })`. Asenkron çalışır. Eski `fsrs()` / `createEmptyCard()` API'sini kullanma. Her `revlog` kaydını sakla.
- İçe aktarılan yedek, yazılmadan önce Zod ile doğrulanır; geçersiz dosya mevcut veriye dokunmaz.

## Koç

- `src/domain/coach.ts` ve `coach-intent.ts` kural tabanlıdır: yapay zekâ, API anahtarı ve ağ isteği yok. Yeni soru kalıbı eklerken önce `coach.test.ts` tablosuna örnek yaz.
- Sohbet içi sınav `coach-quiz.ts`, rapor/plan/araç yanıtları `coach-extra.ts` içindedir.
- Koç yalnızca kayıtlı ilerlemeyi ve uygulama içeriğini söyler; bilmediğinde bunu açıkça belirtir.

## Pedagoji kuralları

- Ünite kartları sıralıdır ve ASLA başa sarmaz. Kalınan indeks kalıcıdır. Son kart bitince ünite "Tamamlandı" olur ve kartları FSRS havuzuna bir kez eklenir.
- Hiçbir yerde yalnızca "Yanlış" yazma. Yazmada hangi harfin eksik, fazla veya yanlış olduğunu; Satzbau'da doğru sırayı ve kuralı Türkçe açıkla.
- Yanlış yanıt aynı seansın kuyruğuna döner; seans, madde doğru yanıtlanmadan bitmez.
- Cevap, kullanıcı denemeden gösterilmez.
- Yazma alanlarının üstünde `ä ö ü ß Ä Ö Ü` çubuğu bulunur.

## UI kuralları

- Varsayılan koyu tema; açık tema Ayarlar'da.
- Üst bar düz ve opak: `backdrop-filter: none`. Kaydırmada renk, saydamlık veya blur değişmez.
- Kaydırma çubukları gizli.
- `viewport-fit=cover`, `dvh` ve `env(safe-area-inset-*)` kullan. `black-translucent` durum çubuğu kullanma (WebKit 313800).
- Artikel renkleri tek yerden gelir: `der` mavi, `die` mercan, `das` yeşil. Bu renkleri başka anlam için kullanma. Artikel metni her zaman görünür.
- Telefonda 5 sekmeli alt çubuk; geniş ekranda yan menü ve iki panel.
- Dokunma hedefi en az 44 px (okuma metninin satır içi kelimelerinde yalnız yükseklik), giriş yazısı en az 16 px. `prefers-reduced-motion` desteklenir.

## Ses

- Cümle, kalıp ve diyaloglar `public/sesler/v1/*.bin` kayıtlarından çalınır; tek kelimeler cihaz sesine bırakılır (sentez kısa kelimede güvenilir değil). Hangi metnin kaydı olduğu `src/content/clips.ts` içindedir. Metin değişirse `scripts/export-content.mjs` ve `scripts/audio/synthesize.py` ile yeniden üret, `src/content/voice-manifest.json` da yenilenir ve telefon değişen paketi kendisi indirir. `scripts/audio/skip.json` bozuk çıkan kayıtların listesidir.
- Kayıt hazır değilse beklenmez, cihaz sesine düşülür. Siri sesleri web uygulamalarına kapalıdır.
- `speechSynthesis` yalnızca `AudioService` üzerinden ve doğrudan dokunma olayında çağrılır; `speak()` öncesinde `await` olmaz.
- Diyalog kişilerinin cinsiyeti `src/content/speakers.ts` içindedir; yeni kişi oraya eklenir. Ses seçimi `src/services/voices.ts`.
- `<` ve `>` temizlenir. Ses yoksa uyarı göster, çökme.

## İçerik kuralları

- İçerik `src/content/` altında tipli dosyalarda durur ve Zod testinden geçer. İsimde artikel ve çoğul (yoksa açıkça "çoğulu yok"), fiilde yardımcı fiil ve Partizip II, her maddede Türkçe anlam zorunlu.
- Madde `id` değerleri kalıcıdır; yayımlandıktan sonra değiştirilmez, kullanıcı ilerlemesi bunlara bağlıdır.
- Geniş sözlük (`src/content/extra/words.json`) üretilen dosyadır, elle düzenleme: `scripts/dictionary/supplement.txt` veya `build.py` değiştirilip yeniden üretilir. Kaynak lisansı CC BY-SA 4.0; atıf README ve Sözlük ekranında kalır. Kartı `sentence` türündedir, kimliği `x-` ile başlar. Düzeyi resmî değildir, "yaklaşık B2, sıklığa göre" denir.
- Emin olunmayan dil bilgisini ekleme, işaretle. Goethe örnek cümlelerini kopyalama; listeleri repoya koyma.
- Doğrulanmamış YouTube bağlantısı ekleme. Doğrulanamazsa YouTube arama bağlantısı kullan.
