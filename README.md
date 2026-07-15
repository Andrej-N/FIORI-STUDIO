# Studio Fiori — Website

A hand-built, dependency-light website for **Studio Fiori**, a high-end interior
design studio. Plain **HTML + CSS + JavaScript** — no build step, no framework.

- **Typeface:** Playfair Display (Google Fonts)
- **Palette:** Bone + Sage (warm paper, muted sage-green accent)
- **Languages:** Bilingual **EN / SR** with a nav toggle (English by default)
- **Design:** minimal, editorial, static — clean grids, no boxes, one accent

---

## Running locally

Because the pages fetch shared JavaScript, open the site through a local server
(not by double-clicking the `.html` files).

```bash
# any static server works — for example:
npx serve .
# or Python 3
python -m http.server 8000
```

Then open `http://localhost:8000/`.

---

## Project structure

```
index.html          Home  (hero · about intro · portfolio · journal · shop · estimate)
about.html          About the Studio  (story · team · approach)
portfolio.html      All projects (one grid)
project.html        Single project        → project.html?p=<slug>
services.html       Interior Design (3 collaboration models) · FF&E · Procurement
blog.html           The Journal (magazine index + category filter)
post.html           Single article        → post.html?a=<slug>
shop.html           The Collection (decorative objects, no prices)
product.html        Single object         → product.html?s=<slug>
estimate.html       Get Estimate form (live calc + PDF offer)

assets/
├── css/
│   ├── reset.css         minimal reset
│   ├── tokens.css        ← design tokens (colour, type, spacing) — re-theme here
│   ├── base.css          typography + layout primitives
│   ├── components.css    nav, footer, buttons, cards, media, forms, flower hover
│   └── pages.css         hero, sections, services, magazine, estimate, mobile nav
├── js/
│   ├── config.js         ← business facts, contact, MODEL RATES
│   ├── i18n.js           ← all UI + long-form copy, EN/SR
│   ├── flowers.js        SVG line-art flowers (residential projects)
│   ├── partials.js       renders the nav + footer on every page
│   ├── main.js           boot, mobile menu, hero crossfade, media fallback
│   ├── portfolio.js      project cards + single project
│   ├── blog.js           magazine + single article
│   ├── shop.js           collection + single object
│   ├── services.js       collaboration models
│   ├── estimate.js       live calculator + validation + PDF
│   └── data/
│       ├── projects.js   ← portfolio entries
│       ├── posts.js      ← journal articles
│       └── products.js   ← shop objects
└── img/                  ← drop real photography here (see "Images" below)
```

Every page is a thin shell: it includes the shared scripts, then the relevant
renderer fills the content from the `data/` files. Add a project / article /
object by editing one data file — no HTML to touch.

---

## Everyday editing

### ✏️ Publish a new blog article (magazine)
Open `assets/js/data/posts.js` and copy one block to the **top** of the list.
Set `lead: true` on the single story you want featured large; set `featured: true`
on the (up to three) shown on the home page. Bodies accept HTML (`<h2>`,
`<blockquote>`, `<p class="drop-cap">…`).

### 🏠 Add a portfolio project
Open `assets/js/data/projects.js` and copy a block.
- `category: "residential"` → give it a `flower` (peony · iris · magnolia ·
  jasmine · freesia · willow). The flower is revealed on hover.
- `category: "horeca"` or `"commercial"` → a white frame with the name is
  revealed on hover (no flower).
- `featured: true` puts it in the home grid (keep to four); `hero: true` adds it
  to the rotating home hero.

### 🪞 Add a shop object
Open `assets/js/data/products.js`. Prices are never shown — each object reads
"Price on request" and the **Enquire** button opens a pre-addressed email.

### 💶 Change the estimate rates
Open `assets/js/config.js` → `models`. Each model has a `rate` in **€ / m²**
(currently **placeholders**: 40 / 75 / 120) and a `phases` list shown on the
Services page. The estimate is simply `rate × area (m²)`.

### 🎨 Re-theme
All colour, type-scale and spacing live in `assets/css/tokens.css`. Change the
palette in one place.

### 🌐 Copy & translations
All interface text and the long-form About / Services copy live in
`assets/js/i18n.js` under `en` and `sr`. Data-file content (projects, posts,
products) carries its own `{ en, sr }` fields inline.

---

## Images

The site ships with **real placeholder photography** already downloaded into
`assets/img/` — interiors for the projects (residential rooms for the
flower-named homes, restaurant shots for Horeca, offices for Commercial),
marble/stone and decor for the journal and shop, and a studio/team pair for the
About page. These are free stock photos from **[Pexels](https://www.pexels.com)**
(Pexels licence — free to use, no attribution required) and are meant as
tasteful stand-ins; replace them with the studio's own photography before
launch by overwriting the files at the same paths.

There is also a built-in safety net: if any image is ever missing or fails to
load, its tile falls back to an on-brand sage/bone block with the item's name,
so the layout never looks broken.

To swap in real photography, drop files at the paths referenced in the data
files, e.g.:

```
assets/img/hero/…            home hero (uses project covers)
assets/img/projects/willow-cover.jpg, willow-1.jpg …
assets/img/blog/stone-cover.jpg …
assets/img/shop/onyx-mirror.jpg …
assets/img/about/studio.jpg, team.jpg
assets/img/services/ffe.jpg
```

Recommended: high-resolution JP/WebP, landscape ~1600×1067 for covers and
gallery, portrait ~1000×1250 for project/product tiles.

---

## The Get-Estimate form

- Calculates all three collaboration models live as the area (m²) is entered.
- Validates every field (inline errors, bilingual).
- On submit it generates a **branded PDF offer** in the browser (jsPDF, loaded
  from a CDN on the home and estimate pages) containing the client name,
  location, project type, area and the three estimates.
- It assembles a JSON payload (all fields incl. email, phone, urgency — the
  data the studio keeps) and logs it to the console. To send it to a real
  backend, set `estimateEndpoint` in `config.js`; the form will `POST` the JSON
  there.

> The offer always states: *"This is a preliminary estimate. Final pricing
> depends on project complexity and scope."*

---

## Notes

- No framework, no bundler. The only external resources are Google Fonts and
  (on two pages) the jsPDF library via CDN.
- Accessible: skip link, focus rings, `aria-current`, reduced-motion support.
- Works down to mobile — the nav collapses to a drawer at ≤ 900 px.
```
