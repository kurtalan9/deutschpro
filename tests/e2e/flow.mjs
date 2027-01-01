// Uçtan uca duman testi: üretim derlemesini geçici klasöre alır, sunar ve gezer.
// Kullanım: npm run e2e -- [ekran görüntüsü klasörü]
// Bilgisayarda kurulu Chrome'u kullanır, ayrıca tarayıcı indirmez.
import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { build, preview } from 'vite'

const shots = process.argv[2]
const outDir = mkdtempSync(join(tmpdir(), 'deutschpro-e2e-'))
await build({ logLevel: 'error', build: { outDir, emptyOutDir: true } })
const server = await preview({ logLevel: 'error', build: { outDir }, preview: { host: '127.0.0.1', port: 4517 } })
const base = server.resolvedUrls.local[0]
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
const TABLET = { viewport: { width: 1280, height: 800 } }
const errors = []
const appears = (locator) => locator.waitFor().then(() => true, () => false)
const check = (ok, name) => {
  console.log(`${ok ? 'ok  ' : 'HATA'} ${name}`)
  if (!ok) process.exitCode = 1
}
const browser = await chromium.launch({ channel: 'chrome', headless: true })

async function open(options) {
  const context = await browser.newContext({ locale: 'tr-TR', ...options })
  const page = await context.newPage()
  page.setDefaultTimeout(8000)
  page.on('pageerror', (e) => errors.push(e.message))
  // İnternet bilerek kesildiğinde tarayıcının yazdığı ağ hatası uygulama hatası değildir.
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('ERR_INTERNET_DISCONNECTED')) errors.push(m.text()) })
  const go = async (path) => { await page.goto(`${base}#${path}`); await page.waitForSelector('main'); await page.waitForTimeout(250) }
  const shot = async (name) => { if (shots) await page.screenshot({ path: `${shots}/${name}.png` }) }
  const noOverflow = async (name) => check(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${name}: yatay taşma yok`)
  return { context, page, go, shot, noOverflow }
}

/** Seansın sorusunu ekrandan okuyup sözlükten yanıtlar; ilkini bilerek yanlış yazar. */
async function phoneFlow() {
  const { context, page, go, shot, noOverflow } = await open(PHONE)
  await go('/')
  await shot('p-home')
  await noOverflow('ana sayfa')
  await go('/mufredat')
  await shot('p-mufredat')
  await go('/unite/a1-01/kartlar')
  const words = []
  for (let i = 0; i < 5; i++) {
    const de = (await page.locator('h1').innerText()).trim()
    const tr = (await page.locator('article > p.text-2xl').innerText()).trim()
    words.push({ de, tr })
    if (i === 0) await shot('p-kart')
    if (i === 3) {
      await page.reload()
      await page.waitForSelector('article')
      await page.waitForTimeout(400)
      check((await page.locator('h1').innerText()).trim() === de, 'yenileme sonrası aynı kartta kalır')
    }
    await page.getByRole('button', { name: 'Sıradaki' }).click()
    await page.waitForTimeout(400)
  }
  check(await page.getByText('0/5').isVisible(), 'beş kart sonra kontrol gelir')
  let asked = 0
  let first = true
  while (asked < 12 && !(await page.getByText('6/50').isVisible().catch(() => false))) {
    const options = page.locator('main button[lang=tr]')
    if ((await options.count()) === 0) break
    const de = (await page.locator('main span[lang=de]').first().innerText()).trim()
    const right = words.find((w) => w.de === de)?.tr
    const list = (await options.allInnerTexts()).map((x) => x.trim())
    const index = first ? list.findIndex((x) => x !== right) : list.indexOf(right)
    await options.nth(index).click()
    await page.waitForTimeout(400)
    if (first) await shot('p-secmeli-yanlis')
    first = false
    await page.getByRole('button', { name: 'Devam' }).click()
    await page.waitForTimeout(400)
    asked++
  }
  check(asked === 6, `yanlış yanıt aynı seansta yeniden soruldu (${asked} soru)`)
  check(await page.getByText('6/50').isVisible(), 'kontrol bitince 6. karta geçer')

  await go('/unite/a1-01/cumle')
  const blocks = page.locator('main button[lang=de]')
  const total = await blocks.count()
  for (let i = total - 1; i >= 0; i--) await blocks.nth(total - 1).evaluate((_, k) => { [...document.querySelectorAll('main > div > div.flex-wrap button')][k]?.click() }, i)
  await page.getByRole('button', { name: 'Kontrol et' }).click()
  await page.waitForTimeout(200)
  await shot('p-satz')

  await go('/okuma/r-a1-01')
  await page.getByRole('button', { name: 'heiße', exact: true }).click()
  await page.getByRole('button', { name: 'Kelimeyi ekle' }).click()
  check(await appears(page.getByText('Kelime desteye eklendi')), 'okumadan kelime eklenir')
  await shot('p-okuma')
  await go('/seans/kartlar')
  await page.getByLabel('Yanıtın').fill('heisen')
  await page.getByRole('button', { name: 'Kontrol et' }).click()
  await page.waitForTimeout(400)
  check(await page.getByText(/ß uyarısı/).isVisible(), 'yazma analizi ß hatasını açıklar')
  await shot('p-yazma')
  await go('/gramer/g-artikel')
  await page.getByRole('link', { name: /Mini sınav/ }).click()
  let answered = 0
  while (answered < 30 && !(await page.getByRole('heading', { name: 'Seans bitti' }).isVisible())) {
    await page.locator('main button:not([disabled]).min-h-14').first().click()
    await page.waitForTimeout(400)
    if (answered === 0) await shot('p-sinav')
    await page.getByRole('button', { name: 'Devam' }).click()
    await page.waitForTimeout(100)
    answered++
    if (answered >= 3) break
  }
  check(answered === 3, 'gramer sınavı ilerler')
  await go('/seans/karma?dk=10')
  await page.waitForTimeout(300)
  check(await page.getByText(/^0\/\d+$/).isVisible(), 'karma seans açılır')
  await shot('p-karma')
  await go('/koc')
  await page.getByRole('button', { name: 'Bana soru sor' }).click()
  const ask = async (text) => { await page.getByLabel("Koç'a sor").fill(text); await page.getByRole('button', { name: 'Gönder' }).click(); await page.waitForTimeout(250); return page.locator('ol > li').last().innerText() }
  await shot('p-koc-sinav')
  check((await ask('xx')).includes('Doğrusu'), 'Koç sınavında hata açıklanır')
  await shot('p-koc-sinav-hata')
  check((await ask('bilmiyorum')).includes('Yanıt:'), 'Koç sınavında yanıt istenince gösterilir')
  check((await ask('bitir')).includes('kapattım'), 'Koç sınavı kapanır')
  await go('/artikel')
  await noOverflow('artikel')
  await page.getByRole('button', { name: 'Başla' }).click()
  await shot('p-artikel')
  for (const [path, name] of [['/tekrar', 'p-tekrar'], ['/gramer/g-artikel', 'p-gramer'], ['/golgeleme/a1-01', 'p-golge'], ['/ayarlar', 'p-ayarlar']]) {
    await go(path)
    await shot(name)
    await noOverflow(path)
  }
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Yedek indir' }).click()])
  const file = await download.path()
  await page.locator('input[type=file]').setInputFiles({ name: 'y.json', mimeType: 'application/json', buffer: readFileSync(file) })
  await page.getByRole('button', { name: 'Yerine yükle' }).click()
  check(await appears(page.getByText('Yedek yüklendi.')), 'yedek indirilip geri yüklenir')
  await page.getByLabel('Tema').selectOption('light')
  await page.waitForTimeout(200)
  check(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', 'açık tema çalışır')
  await go('/')
  await shot('p-home-acik')
  check(await page.evaluate(() => getComputedStyle(document.querySelector('header')).backdropFilter) === 'none', 'üst bar blursuz')
  await context.close()
}

/** Sözlük, Koç ve diyalog sesleri. Sesler sahte listeyle denenir; hangi sesin seçildiği kaydedilir. */
async function toolsFlow() {
  const { context, page, go, shot, noOverflow } = await open(PHONE)
  await page.addInitScript(() => {
    const voices = [['Anna', 'f'], ['Martin', 'm']].map(([name]) => ({ name, lang: 'de-DE', localService: true, voiceURI: name, default: false }))
    window.spoken = []
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text } }
    Object.defineProperty(window, 'speechSynthesis', { value: {
      getVoices: () => voices, addEventListener() {}, cancel() {}, resume() {}, speaking: false, pending: false, paused: false,
      speak: (u) => { window.spoken.push(`${u.voice?.name}:${u.pitch ?? 1}`); setTimeout(() => u.onend?.(), 10) },
    } })
  })
  await page.addInitScript(() => {
    window.played = []
    HTMLMediaElement.prototype.play = function () { window.played.push(this.src); setTimeout(() => this.onended?.(), 10); return Promise.resolve() }
  })
  await go('/okuma/r-a1-01')
  await page.waitForTimeout(700)
  for (const i of [0, 1]) await page.getByRole('button', { name: /^Dinle:/ }).nth(i).click()
  const first = await page.evaluate(() => ({ played: window.played.length, isBlob: window.played.every((x) => x.startsWith('blob:')), spoken: window.spoken.length }))
  check(first.played === 2 && first.isBlob && first.spoken === 0, 'diyalog uygulamanın kendi sesiyle okunur')
  await go('/ayarlar')
  await page.getByRole('combobox', { name: 'Cümle ve diyaloglar' }).selectOption('device')
  await go('/okuma/r-a1-01')
  for (const i of [0, 1]) await page.getByRole('button', { name: /^Dinle:/ }).nth(i).click()
  check((await page.evaluate(() => window.spoken.join())) === 'Anna:1,Martin:1', 'diyalogda kadın ve erkek sesi ayrılır')
  await go('/ayarlar')
  check(await appears(page.getByRole('combobox', { name: /^Erkek sesi/ })), 'diyalog sesi ayarlardan seçilir')
  await noOverflow('ses ayarları')
  await page.getByRole('combobox', { name: 'Cümle ve diyaloglar' }).selectOption('app')
  await page.getByRole('heading', { name: 'Okuma sesi' }).scrollIntoViewIfNeeded()
  await shot('p-sesler')
  await page.getByRole('button', { name: 'Bütün sesleri indir' }).click()
  check(await appears(page.getByText('Bütün sesler indirildi')), 'bütün sesler indirilir')

  await go('/tekrar')
  await page.getByRole('link', { name: 'Sözlük' }).click()
  const search = page.getByRole('searchbox')
  await search.pressSequentially('randevu')
  check(await appears(page.getByRole('heading', { name: 'der Termin' })), 'sözlük Türkçeden Almancayı bulur')
  check((await search.inputValue()) === 'randevu', 'arama yazısı bozulmaz')
  await page.getByRole('button', { name: 'Desteye ekle: Termin', exact: true }).click()
  check(await appears(page.getByText('Destende').first()), 'sözlükten kart eklenir')
  await shot('p-sozluk')
  await noOverflow('sözlük')
  await page.getByRole('button', { name: 'Fiil', exact: true }).click()
  await search.fill('Gemüse')
  await page.getByRole('button', { name: 'Hepsini göster' }).click()
  check(await appears(page.getByRole('heading', { name: 'das Gemüse', exact: true })), 'tür süzgeci yanlış "yok" demez')
  await search.fill('eşitlik')
  check(await appears(page.getByText('Ders dışı').first()), 'geniş sözlük Türkçeden arar')
  await search.fill('Gleichberechtigung')
  await page.getByRole('button', { name: 'Desteye ekle: Gleichberechtigung', exact: true }).click()
  check(await appears(page.getByText('Destende').first()), 'geniş sözlükten kart eklenir')
  await shot('p-sozluk-b2')
  await noOverflow('geniş sözlük')
  await search.fill('xyzq')
  check(await appears(page.getByText('sözlüğünde yok')), 'bulunamayan kelime açıklanır')
  await page.getByRole('link', { name: 'Geri' }).click()
  check(await appears(page.getByRole('heading', { name: 'Tekrar', level: 1 })), 'sözlükten gelinen sekmeye döner')

  await page.getByRole('link', { name: 'Koç' }).click()
  await page.getByRole('button', { name: 'Eksiklerim neler?' }).click()
  check(await appears(page.getByText('Henüz başlamadıkların')), 'Koç eksikleri listeler')
  await page.waitForTimeout(300)
  await shot('p-koc')
  await page.getByLabel("Koç'a sor").fill('Dativ nedir?')
  await page.getByRole('button', { name: 'Gönder' }).click()
  check(await appears(page.getByRole('link', { name: 'Dersi aç' })), 'Koç gramer sorusunu derse bağlar')
  await page.getByLabel("Koç'a sor").fill('ev almancası ne')
  await page.getByRole('button', { name: 'Gönder' }).click()
  check(await appears(page.getByRole('heading', { name: 'das Haus' }).last()), 'Koç kelime sorusunu yanıtlar')
  await page.waitForTimeout(300)
  await shot('p-koc-kelime')
  const say = async (text) => { await page.getByLabel("Koç'a sor").fill(text); await page.getByRole('button', { name: 'Gönder' }).click(); await page.waitForTimeout(250) }
  const answer = () => page.locator('ol > li').last().innerText()
  await say('zunehmen çekimi')
  check((await answer()).includes('nimmt zu'), 'Koç fiil çeker')
  await shot('p-koc-cekim')
  await noOverflow('koç çekim')
  await say('Dativ nedir?')
  await page.getByText('Konuyu burada oku').last().click()
  await noOverflow('koç konu')
  await shot('p-koc-konu')
  for (const [text, expected] of [['haftalık rapor', '7 gün'], ['60 günde A1 bitirmek istiyorum', 'Günde'], ['yeni kelime öğret', 'Desteye ekle'], ['Termin ile örnek cümle', 'Termin'], ['saat 14:30 almanca', 'halb drei']]) {
    await say(text)
    check((await answer()).includes(expected), `Koç: ${text}`)
  }
  await noOverflow('koç')
  await page.setViewportSize({ width: 320, height: 640 })
  for (const path of ['/mufredat', '/koc', '/sozluk', '/ayarlar']) { await go(path); await noOverflow(`320px ${path}`) }
  await go('/mufredat')
  check(await page.getByRole('link', { name: 'Sözlük' }).isVisible(), 'Müfredat sekmesinden sözlük açılır')
  await shot('p-mufredat-320')
  await context.close()
}

async function tabletFlow() {
  const { context, page, go, shot, noOverflow } = await open(TABLET)
  for (const [path, name] of [['/', 't-home'], ['/unite/a1-02', 't-unite'], ['/okuma/r-a1-02', 't-okuma'], ['/gramer/g-artikel', 't-gramer'], ['/mufredat', 't-mufredat'], ['/sozluk', 't-sozluk'], ['/koc', 't-koc']]) {
    await go(path)
    if (name === 't-okuma') await page.getByRole('button', { name: 'Kurs', exact: true }).first().click()
    await shot(name)
    await noOverflow(`tablet ${path}`)
  }
  await context.close()
}

async function offlineFlow() {
  const { context, page, go } = await open(PHONE)
  await page.addInitScript(() => { window.played = []; HTMLMediaElement.prototype.play = function () { window.played.push(this.src); return Promise.resolve() } })
  await go('/okuma/r-a1-01')
  await page.waitForTimeout(700)
  await go('/')
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined))
  await page.waitForTimeout(1500)
  await context.setOffline(true)
  await page.reload()
  await page.waitForSelector('main')
  check(await page.getByText('Bugünkü hedef').first().isVisible(), 'internetsiz yeniden açılır')
  await go('/unite/a1-01/kartlar')
  check(await page.locator('article h1').isVisible(), 'internetsiz ünite açılır')
  await go('/okuma/r-a1-01')
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: /^Dinle:/ }).first().click()
  check((await page.evaluate(() => window.played.length)) === 1, 'daha önce açılan okumanın sesi internetsiz çalar')
  await go('/sozluk?q=Gleichberechtigung')
  check(await appears(page.getByRole('heading', { name: 'die Gleichberechtigung' })), 'geniş sözlük internetsiz açılır')
  await context.close()
}

const results = await Promise.allSettled([phoneFlow(), toolsFlow(), tabletFlow(), offlineFlow()])
for (const r of results) if (r.status === 'rejected') check(false, String(r.reason).split('\n').slice(0, 4).join(' '))
check(errors.length === 0, `konsol hatası yok ${[...new Set(errors)].slice(0, 5).join(' | ')}`)
await browser.close()
await server.close()
process.exit()
