/* ============================================================
   Studio Fiori — Portfolio data
   ------------------------------------------------------------
   Add a project by copying one block. Fields:
     slug      unique url id (portfolio uses project.html?p=slug)
     title     project name (residential = a flower name)
     category  "residential" | "horeca" | "commercial"
     flower    residential only — key from flowers.js
               (peony · iris · magnolia · jasmine · freesia · willow)
     cover     hero/cover image  (drop real photo at this path)
     gallery   array of image paths; add {span:true} for full-width
     location, year, area (m²)
     type      short descriptor shown on the project page
     summary / body  bilingual  ({en,sr}); body is HTML
     featured  show in the home "Selected Work" grid (keep to 4)
     hero      use as a rotating home hero image
   ============================================================ */

window.FIORI = window.FIORI || {};
FIORI.data = FIORI.data || {};

FIORI.data.projects = [
  {
    slug: "willow",
    title: "Willow",
    category: "residential",
    flower: "willow",
    cover: "assets/img/projects/willow-cover.jpg",
    gallery: [
      { src: "assets/img/projects/willow-1.jpg", span: true },
      { src: "assets/img/projects/willow-2.jpg" },
      { src: "assets/img/projects/willow-3.jpg" },
    ],
    location: "Belgrade, Senjak",
    year: 2024,
    area: 240,
    type: { en: "Private residence", sr: "Privatna rezidencija" },
    summary: {
      en: "A calm penthouse where light, oak and travertine settle into quiet balance.",
      sr: "Miran penthaus u kom se svetlost, hrast i travertin smiruju u tihu ravnotežu.",
    },
    body: {
      en:
        "<p>Set above the treeline of Senjak, Willow is a home built around slow light. We opened the plan toward the west windows and let a spine of white oak carry the eye from entrance to terrace.</p>" +
        "<p>Materials were kept few and honest — travertine underfoot, lime-washed walls, brushed bronze at the hand. Nothing shines; everything ages well. The result is a residence that feels lived-in from the first day, and only deepens with use.</p>",
      sr:
        "<p>Iznad krošnji Senjaka, Willow je dom oblikovan oko spore svetlosti. Otvorili smo osnovu ka zapadnim prozorima i pustili kičmu od belog hrasta da vodi pogled od ulaza do terase.</p>" +
        "<p>Materijali su svedeni i iskreni — travertin pod nogama, zidovi u kreču, brušena bronza pod rukom. Ništa ne blješti; sve lepo stari. Rezultat je rezidencija koja od prvog dana deluje obitavano, i samo produbljuje karakter kroz upotrebu.</p>",
    },
    featured: true,
    hero: true,
  },

  {
    slug: "peony",
    title: "Peony",
    category: "residential",
    flower: "peony",
    cover: "assets/img/projects/peony-cover.jpg",
    gallery: [
      { src: "assets/img/projects/peony-1.jpg", span: true },
      { src: "assets/img/projects/peony-2.jpg" },
      { src: "assets/img/projects/peony-3.jpg" },
    ],
    location: "Belgrade, Dedinje",
    year: 2023,
    area: 410,
    type: { en: "Family villa", sr: "Porodična vila" },
    summary: {
      en: "A generous villa layered in plaster, walnut and stone — warm, tactile, unhurried.",
      sr: "Prostrana vila u slojevima maltera, oraha i kamena — topla, taktilna, nežurna.",
    },
    body: {
      en:
        "<p>Peony asked for warmth without weight. We wrapped the living floor in hand-troweled plaster and grounded it with a single monolith of stone at the hearth.</p>" +
        "<p>Walnut joinery runs the length of the house, detailed to disappear when closed and to reward the hand when open. Every room resolves to a view of the garden.</p>",
      sr:
        "<p>Peony je tražila toplinu bez težine. Stambenu etažu obložili smo ručno nanetim malterom i utemeljili je jednim monolitom kamena kod ognjišta.</p>" +
        "<p>Stolarija od oraha proteže se celom dužinom kuće, detaljisana da nestane kada je zatvorena i da nagradi ruku kada je otvorena. Svaka soba se razrešava pogledom na vrt.</p>",
    },
    featured: true,
    hero: true,
  },

  {
    slug: "magnolia",
    title: "Magnolia",
    category: "residential",
    flower: "magnolia",
    cover: "assets/img/projects/magnolia-cover.jpg",
    gallery: [
      { src: "assets/img/projects/magnolia-1.jpg", span: true },
      { src: "assets/img/projects/magnolia-2.jpg" },
      { src: "assets/img/projects/magnolia-3.jpg" },
    ],
    location: "Porto Montenegro",
    year: 2024,
    area: 165,
    type: { en: "Coastal apartment", sr: "Priobalni stan" },
    summary: {
      en: "A bright sea apartment in linen, pale ash and lime — light enough to hold the horizon.",
      sr: "Svetao morski stan u lanu, bledom jasenu i kreču — dovoljno lagan da drži horizont.",
    },
    body: {
      en:
        "<p>Magnolia is a retreat measured in blues and bone. We lifted the ceilings visually with pale ash and let raw linen soften the Adriatic glare.</p>" +
        "<p>The palette is deliberately quiet so the water can do the talking. Built-in seating follows the light through the day.</p>",
      sr:
        "<p>Magnolia je utočište mereno plavim i koščanim tonovima. Vizuelno smo podigli plafone bledim jasenom i pustili sirovi lan da ublaži jadranski sjaj.</p>" +
        "<p>Paleta je namerno tiha kako bi voda vodila reč. Ugradno sedenje prati svetlost kroz dan.</p>",
    },
    featured: true,
    hero: true,
  },

  {
    slug: "iris",
    title: "Iris",
    category: "residential",
    flower: "iris",
    cover: "assets/img/projects/iris-cover.jpg",
    gallery: [
      { src: "assets/img/projects/iris-1.jpg", span: true },
      { src: "assets/img/projects/iris-2.jpg" },
      { src: "assets/img/projects/iris-3.jpg" },
    ],
    location: "Belgrade, Vračar",
    year: 2022,
    area: 118,
    type: { en: "City apartment", sr: "Gradski stan" },
    summary: {
      en: "A compact city flat re-planned around a single, deep-green core.",
      sr: "Kompaktan gradski stan preplaniran oko jednog tamnozelenog jezgra.",
    },
    body: {
      en:
        "<p>Iris turns on one decisive move — a lacquered green volume that holds the kitchen, storage and a hidden study, freeing the rest of the plan to breathe.</p>" +
        "<p>Around it, warm plaster and aged brass keep the mood intimate rather than minimal.</p>",
      sr:
        "<p>Iris se oslanja na jedan odlučan potez — lakirani zeleni volumen koji drži kuhinju, ostavu i skrivenu radnu sobu, oslobađajući ostatak osnove da diše.</p>" +
        "<p>Oko njega, topli malter i patinirani mesing čuvaju intimnu, a ne minimalnu atmosferu.</p>",
    },
    featured: true,
    hero: false,
  },

  {
    slug: "jasmine",
    title: "Jasmine",
    category: "residential",
    flower: "jasmine",
    cover: "assets/img/projects/jasmine-cover.jpg",
    gallery: [
      { src: "assets/img/projects/jasmine-1.jpg", span: true },
      { src: "assets/img/projects/jasmine-2.jpg" },
      { src: "assets/img/projects/jasmine-3.jpg" },
    ],
    location: "Novi Sad",
    year: 2023,
    area: 96,
    type: { en: "Pied-à-terre", sr: "Gradsko utočište" },
    summary: {
      en: "A small, precise apartment where every centimetre is drawn and nothing is spare.",
      sr: "Mali, precizan stan u kom je svaki centimetar iscrtan, a ništa nije suvišno.",
    },
    body: {
      en:
        "<p>Jasmine proves that restraint is a luxury of its own. Full-height joinery, a stone sill that doubles as a bench, and a single arched threshold give the flat its calm.</p>",
      sr:
        "<p>Jasmine dokazuje da je uzdržanost sopstveni luksuz. Stolarija do plafona, kamena klupica koja služi i kao sedište i jedan lučni prag daju stanu mir.</p>",
    },
    featured: false,
    hero: false,
  },

  {
    slug: "freesia",
    title: "Freesia",
    category: "residential",
    flower: "freesia",
    cover: "assets/img/projects/freesia-cover.jpg",
    gallery: [
      { src: "assets/img/projects/freesia-1.jpg", span: true },
      { src: "assets/img/projects/freesia-2.jpg" },
      { src: "assets/img/projects/freesia-3.jpg" },
    ],
    location: "Zürich",
    year: 2025,
    area: 210,
    type: { en: "Duplex residence", sr: "Dupleks rezidencija" },
    summary: {
      en: "A calm duplex bridging two floors with a sculpted stair and a soft, mineral palette.",
      sr: "Miran dupleks koji spaja dve etaže vajanim stepeništem i mekom, mineralnom paletom.",
    },
    body: {
      en:
        "<p>Freesia is organised around a single sculpted stair, cast in warm terrazzo and lit from above. The rest is quiet — the stair is the jewel.</p>",
      sr:
        "<p>Freesia je organizovana oko jednog vajanog stepeništa, livenog u toplom teracu i osvetljenog odozgo. Ostatak je tih — stepenište je dragulj.</p>",
    },
    featured: false,
    hero: false,
  },

  {
    slug: "solis-rooftop",
    title: "Solis Rooftop",
    category: "horeca",
    cover: "assets/img/projects/solis-cover.jpg",
    gallery: [
      { src: "assets/img/projects/solis-1.jpg", span: true },
      { src: "assets/img/projects/solis-2.jpg" },
      { src: "assets/img/projects/solis-3.jpg" },
    ],
    location: "Belgrade",
    year: 2024,
    area: 320,
    type: { en: "Rooftop restaurant & bar", sr: "Restoran i bar na krovu" },
    summary: {
      en: "A rooftop dining room detailed for dusk — bronze, ember light and burnt-clay tile.",
      sr: "Krovna trpezarija detaljisana za sumrak — bronza, žareno svetlo i pločice boje gline.",
    },
    body: {
      en:
        "<p>Solis is built for the golden hour. We warmed the concrete shell with burnt-clay tile and bronze mesh, then hung the room with dimmable ember light that follows the setting sun.</p>",
      sr:
        "<p>Solis je stvoren za zlatni sat. Zagrejali smo betonsku ljušturu pločicama boje gline i bronzanom mrežom, a zatim prostor obesili prigušivim, žarećim svetlom koje prati zalazak.</p>",
    },
    featured: true,
    hero: true,
  },

  {
    slug: "rue-bistro",
    title: "Rue Bistro",
    category: "horeca",
    cover: "assets/img/projects/rue-cover.jpg",
    gallery: [
      { src: "assets/img/projects/rue-1.jpg", span: true },
      { src: "assets/img/projects/rue-2.jpg" },
      { src: "assets/img/projects/rue-3.jpg" },
    ],
    location: "Belgrade, Dorćol",
    year: 2022,
    area: 140,
    type: { en: "Neighbourhood bistro", sr: "Kvartovski bistro" },
    summary: {
      en: "A small corner bistro in oxblood, mirror and marble — dense, warm, unmistakably its own.",
      sr: "Mali ugaoni bistro u boji volovske krvi, ogledalu i mermeru — gust, topao, prepoznatljiv.",
    },
    body: {
      en:
        "<p>Rue packs a whole world into a corner. Oxblood banquettes, antiqued mirror and a single slab of marble at the bar make a room that feels older and warmer than its footprint.</p>",
      sr:
        "<p>Rue pakuje čitav svet u ugao. Klupe boje volovske krvi, patinirano ogledalo i jedna ploča mermera na šanku prave prostor koji deluje starije i toplije od svoje površine.</p>",
    },
    featured: false,
    hero: false,
  },

  {
    slug: "vantage-offices",
    title: "Vantage Offices",
    category: "commercial",
    cover: "assets/img/projects/vantage-cover.jpg",
    gallery: [
      { src: "assets/img/projects/vantage-1.jpg", span: true },
      { src: "assets/img/projects/vantage-2.jpg" },
      { src: "assets/img/projects/vantage-3.jpg" },
    ],
    location: "Belgrade, New Belgrade",
    year: 2023,
    area: 1200,
    type: { en: "Headquarters & workplace", sr: "Sedište i radni prostor" },
    summary: {
      en: "A workplace that reads as a residence — soft acoustics, warm oak and no visible hardware.",
      sr: "Radni prostor koji deluje kao rezidencija — meka akustika, topli hrast i bez vidljivog okova.",
    },
    body: {
      en:
        "<p>Vantage rejects the language of the corporate fit-out. We used residential materials at commercial scale — felt, oak, plaster — to make a workplace people actually want to inhabit.</p>",
      sr:
        "<p>Vantage odbija jezik korporativnog opremanja. Koristili smo stambene materijale u komercijalnoj razmeri — filc, hrast, malter — da napravimo radni prostor u kom ljudi zaista žele da borave.</p>",
    },
    featured: false,
    hero: false,
  },
];
