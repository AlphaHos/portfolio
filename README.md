# Portfolio — Hussein Alaa Jaafar

Personal portfolio site: web development and UI design work, in English and Arabic.

Live: https://alphahos.github.io/portfolio/

Plain HTML, CSS and JavaScript. No build step, no dependencies, no tracking. Fonts and images are served from this repository.

## Structure

```
index.html            home page (name, work, about, contact)
project.html          one project page, chosen by the address: project.html?id=nada
pdf.html              printable A4 version of the portfolio
assets/js/content.js  ALL text and project data, in English and Arabic
assets/js/site.js     renders the home and project pages from content.js
assets/js/pdf.js      renders pdf.html (which images go on which printed page)
assets/css/site.css   styles of the site
assets/css/print.css  styles of the printed pages
assets/img/           images, one folder per project
assets/fonts/         Kufam and IBM Plex Sans Arabic (SIL Open Font License)
```

## Edit the content

Everything you read on the site comes from `assets/js/content.js`.

- Change a sentence: find it in `content.js` and edit both the `en` and the `ar` version.
- Add a project: copy one block inside `projects`, give it a new `id`, put its images in `assets/img/<id>/`, and list them under `cover` and `gallery`.
- Remove a project: delete its block.
- Order of projects on the home page = order of the blocks.

To preview, open `index.html` in a browser. No server is needed.

## Language

The site opens in Arabic when the browser language is Arabic, otherwise in English. The button in the header switches language, and the choice is kept in the address (`?lang=ar` or `?lang=en`).

## PDF version

Open `pdf.html?lang=ar` (or `?lang=en`), press Ctrl+P, choose "Save as PDF", paper size A4, margins "None", and turn on "Background graphics".

The phone number is not stored in this repository. To print it in the PDF, add it to the address:

```
pdf.html?lang=ar&phone=+964 7XX XXX XXXX
```

## Publish

The site is served by GitHub Pages from the `main` branch (Settings → Pages → Deploy from a branch → `main` / root). Every push to `main` updates the live site after about a minute.

---

## بالعربي

موقع البورتفوليو، مبني بـ HTML و CSS و JavaScript بدون أي build أو مكتبات.

- **تعديل النصوص والمشاريع:** كلها بملف واحد `assets/js/content.js`. كل نص له نسختين `en` و `ar`.
- **إضافة مشروع:** انسخ بلوك من `projects`، غيّر الـ `id`، وحط الصور بمجلد `assets/img/<id>/`.
- **المعاينة:** افتح `index.html` بالمتصفح مباشرة.
- **نسخة PDF:** افتح `pdf.html?lang=ar` ثم Ctrl+P ← Save as PDF ← A4 ← Margins: None ← فعّل Background graphics.
- **رقم الهاتف** مو محفوظ بالريبو. حتى يطلع بالـ PDF أضفه بالرابط: `pdf.html?lang=ar&phone=+964...`
- **النشر:** أي push على `main` يحدّث الموقع الحي بعد دقيقة تقريباً.
