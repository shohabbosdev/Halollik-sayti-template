# Halollik-sayti-template

Saytni mahalliy muhitda işga tuşiriş uçun loyiha papkasida oddiy HTTP server
oçing (masalan, `npx serve .` yoki `python3 -m http.server`), çunki JavaScript
ES modullari (`type="module"`) va Service Worker HTTP protokoli orqali işlaydi.
Vercel’da sayt töğridan-töğri statik loyiha sifatida işlaydi.

«Aa» tugmasi alifboni (yangi, amaldagi, kirill) va matn hajmini özgartiradi.
Sayt birinçi marta amaldagi lotinda oçiladi, tanlov brauzerda saqlanadi.
Matnlar faqat yangi alifboda yoziladi, qolgan ikkitasi avtomatik ögiriladi.
Faqat `<meta>` teglari va `manifest.webmanifest` bevosita amaldagi lotinda yoziladi, çunki ular ögirilmaydi.

Testlar: `npm test` (qöşimça paket örnatiş kerak emas).

Kun va tun rejimlari yuqoridagi tugma orqali almaştiriladi. Tanlangan rejim
brauzerda saqlanadi; avval tanlov qilinmagan bölsa, qurilma sozlamasi qöllanadi.

## Loyiha tuzilmasi

- `index.html` — asosiy sahifa (semantik tuzilma, metodik qöllanma, çop etiş rejimi va JS’siz işlaydigan FAQ).
- `404.html` — mavjud bölmagan manzillar uçun maxsus xato sahifasi.
- `css/style.css` — CSS özgaruvçilar asosidagi yoruğ/qoronği rejim stillari, moslaşuvçan dizayn va `@media print` stillari.
- `js/theme.js` — sahifa çizilişidan oldin rejim, matn hajmi va alifboni tanlaydi.
- `js/error-page.js` — 404 sahifasida tanlangan alifboni qöllaydi.
- `tests/` — transliteratsiya, matnlar va oflayn röyxat uçun avtomatik testlar.
- `js/app.js` — asosiy ES modul kirish nuqtasi; Service Worker’ni röyxatdan ötkazadi va quyidagi modullarni işga tuşiradi:
  - `js/modules/theme-toggle.js` — mavzu tugmasi va `theme-color` metasini boşqaradi.
  - `js/modules/navigation.js` — mobil menyuni oçiş va yopişni boşqaradi.
  - `js/modules/quiz.js` — mini-testni `js/data/quiz-data.js` asosida yaratadi va boşqaradi.
  - `js/modules/story.js` — interaktiv hikoyalarni `js/data/stories-data.js` asosida yaratadi, yoş böyiça ajratadi va boşqaradi.
  - `js/modules/found-game.js` — «Topilma öyini» maşqini `js/data/found-game-data.js` asosida boşqaradi.
  - `js/modules/print.js` — metodik qöllanma va vaziyat kartoçkalarini çop etişni boşqaradi.
  - `js/modules/settings.js` — «Aa» paneli: alifbo va matn hajmini tanlaş, tanlovni saqlaş.
  - `js/modules/winter.js` — qiş bezagi (qor, çiroqlar, tabrik); `WINTER_END` sanasidan keyin özi yöqoladi.
  - `js/modules/analytics.js` — Vercel Web Analytics hisoblagiçini faqat jonli saytda yuklaydi.
  - `js/modules/alphabet.js` — sahifadagi barça matnlarni tanlangan alifboga ötkazadi.
  - `js/utils/transliterate.js` — yangi alifbodan amaldagi lotin va kirillga ögiriş qoidalari.
  - `js/utils/cards.js` — saytdagi vaziyatlardan yoş guruhi va mavzu böyiça çop etiladigan kartoçkalar yiğadi (hikoyaning yoşi `ages` maydonida).
  - `js/utils/order.js` — tavsiya etilgan javob doim birinçi turmasligi uçun tanlovlar örnini almaştiradi.
  - `js/utils/dom.js` — umumiy DOM va qulaylik (A11y) yordamçi funksiyalari.
- `manifest.webmanifest`, `sw.js` — PWA va offline kešlaş qöllab-quvvatlaşi.
- `vercel.json`, `robots.txt`, `sitemap.xml` — Vercel xavfsizlik/keşlaş sozlamalari va SEO fayllari.
- `assets/` — WebP/JPEG rasmlar, SVG favicon, PWA uçun PNG ikonkalar va şriftlar (DM Sans, Manrope; SIL OFL 1.1).

## Maxfiylik va pedagogik yondaşuv

Mini-test va interaktiv maşqlar ball qöymaydi, javoblar serverga yuborilmaydi va
brauzer xotirasiga yozilmaydi. `Topilma öyini` maşqi 3–4, 5–6 va 7–10
yoş guruhlari uçun alohida murakkablikda beriladi va guruhda pedagog olib
boradigan uzoq maşğulotning örnini bosmaydi.

Taşriflar Vercel Web Analytics bilan sanaladi: cookie işlatilmaydi, sahifa manzili,
havola manbasi, qurilma va brauzer turi hamda taxminiy joylaşuv (davlat, şahar) yoziladi.
