/* ============================================================
   Studio Fiori — Shop / collection data
   ------------------------------------------------------------
   Decorative objects worked from natural stone & precious mineral.
   Prices are intentionally not shown — every piece is offered
   "on request". The Enquire action opens an email to the studio.
   Fields:
     slug, name
     material, collection, provenance, description  bilingual ({en,sr})
     dimensions   free string
     image        product photo path
     featured     show on the home "Collection" strip
   ============================================================ */

window.FIORI = window.FIORI || {};
FIORI.data = FIORI.data || {};

FIORI.data.products = [
  {
    slug: "onyx-bloom-mirror",
    name: "Onyx Bloom Mirror",
    material: { en: "Honey onyx, antique glass, brass", sr: "Medeni oniks, patinirano staklo, mesing" },
    collection: { en: "Bloom Collection", sr: "Kolekcija Bloom" },
    provenance: { en: "Hand-carved in Italy", sr: "Ručno klesano u Italiji" },
    dimensions: "Ø 86 cm",
    image: "assets/img/shop/onyx-mirror.jpg",
    featured: true,
    description: {
      en:
        "<p>A round mirror set within a frame carved from a single block of backlit honey onyx. Held to the light, the stone reveals a slow, cloud-like translucency no two frames will ever share.</p>" +
        "<p>The glass is lightly antiqued so a reflection is softened rather than sharp — a piece meant to warm a room rather than police it.</p>",
      sr:
        "<p>Okruglo ogledalo u okviru isklesanom iz jednog bloka medenog oniksa sa pozadinskim osvetljenjem. Kada se prinese svetlu, kamen otkriva sporu, oblacima nalik prozirnost koju nijedna dva okvira neće deliti.</p>" +
        "<p>Staklo je blago patinirano tako da odraz bude ublažen, a ne oštar — komad stvoren da zagreje prostor, a ne da ga nadzire.</p>",
    },
  },
  {
    slug: "malachite-console",
    name: "Malachite Console",
    material: { en: "Malachite, patinated bronze", sr: "Malahit, patinirana bronza" },
    collection: { en: "Mineral Series", sr: "Serija Mineral" },
    provenance: { en: "Assembled to order", sr: "Sklapa se po narudžbini" },
    dimensions: "120 × 34 × 82 cm",
    image: "assets/img/shop/malachite-console.jpg",
    featured: true,
    description: {
      en:
        "<p>A slender console crowned with a top of vein-matched malachite, its green banding read across the surface as a single continuous current. The bronze base is left to darken with the room.</p>",
      sr:
        "<p>Vitka konzola sa pločom od malahita usklađenog po žici, čije se zeleno traganje čita preko površine kao jedna neprekidna struja. Bronzano postolje pušteno je da tamni zajedno sa prostorom.</p>",
    },
  },
  {
    slug: "rock-crystal-candlesticks",
    name: "Rock Crystal Candlesticks",
    material: { en: "Rock crystal, brass", sr: "Gorski kristal, mesing" },
    collection: { en: "Bloom Collection", sr: "Kolekcija Bloom" },
    provenance: { en: "Sold as a pair", sr: "Prodaje se u paru" },
    dimensions: "H 24 cm & 30 cm",
    image: "assets/img/shop/crystal-candlesticks.jpg",
    featured: true,
    description: {
      en:
        "<p>A pair of candlesticks turned from natural rock crystal, each column carrying its own frozen internal weather. Brass collars catch the candlelight and pass it down into the stone.</p>",
      sr:
        "<p>Par svećnjaka izrađenih od prirodnog gorskog kristala, sa stubovima od kojih svaki nosi sopstveno zaleđeno unutrašnje vreme. Mesingani obruči hvataju svetlost sveće i spuštaju je u kamen.</p>",
    },
  },
  {
    slug: "travertine-vessel",
    name: "Travertine Vessel",
    material: { en: "Roman travertine", sr: "Rimski travertin" },
    collection: { en: "Mineral Series", sr: "Serija Mineral" },
    provenance: { en: "Carved from a single block", sr: "Klesano iz jednog bloka" },
    dimensions: "Ø 40 × 22 cm",
    image: "assets/img/shop/travertine-vessel.jpg",
    featured: false,
    description: {
      en:
        "<p>A wide, low vessel hollowed from one piece of unfilled Roman travertine. The open pores are left honest, so the bowl feels quarried rather than manufactured.</p>",
      sr:
        "<p>Široka, niska posuda izdubljena iz jednog komada nepunjenog rimskog travertina. Otvorene pore ostavljene su iskrene, pa posuda deluje iskopano, a ne proizvedeno.</p>",
    },
  },
  {
    slug: "lapis-inlay-tray",
    name: "Lapis Inlay Tray",
    material: { en: "Lapis lazuli, marble, brass", sr: "Lapis lazuli, mermer, mesing" },
    collection: { en: "Bloom Collection", sr: "Kolekcija Bloom" },
    provenance: { en: "Inlaid by hand", sr: "Ručno intarzirano" },
    dimensions: "46 × 30 cm",
    image: "assets/img/shop/lapis-tray.jpg",
    featured: false,
    description: {
      en:
        "<p>A serving tray inlaid with a slow gradient of lapis lazuli set into pale marble, edged in a thin line of brass. A small piece that quietly organises a table.</p>",
      sr:
        "<p>Poslužavnik intarziran sporim prelazom lapis lazulija uloženog u bledi mermer, uokviren tankom linijom mesinga. Mali komad koji nenametljivo uređuje sto.</p>",
    },
  },
  {
    slug: "petrified-wood-table",
    name: "Petrified Wood Side Table",
    material: { en: "Petrified wood, blackened steel", sr: "Okamenjeno drvo, patinirani čelik" },
    collection: { en: "Mineral Series", sr: "Serija Mineral" },
    provenance: { en: "One-of-a-kind", sr: "Unikat" },
    dimensions: "Ø 38 × 46 cm",
    image: "assets/img/shop/petrified-table.jpg",
    featured: false,
    description: {
      en:
        "<p>A side table topped with a cross-section of petrified wood — a tree turned entirely to stone across millions of years, its rings preserved in agate and quartz. No two sections exist.</p>",
      sr:
        "<p>Pomoćni sto sa pločom od poprečnog preseka okamenjenog drveta — stabla potpuno pretvorenog u kamen tokom miliona godina, sa godovima očuvanim u ahatu i kvarcu. Ne postoje dva ista preseka.</p>",
    },
  },
];
