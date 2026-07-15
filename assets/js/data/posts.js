/* ============================================================
   Studio Fiori — Journal / blog data  (magazine)
   ------------------------------------------------------------
   To publish a new article, copy one block to the TOP of the list.
   Fields:
     slug      unique url id (post.html?a=slug)
     cat       filter key: "materials" | "process" | "living" | "projects"
     category  display label {en, sr}
     title, excerpt, body   bilingual ({en, sr}); body is HTML
     author, date (display string), readTime (minutes)
     cover     image path
     lead      feature as the large magazine header (keep to one)
     featured  show in the home "Journal" strip (keep to three)
   ============================================================ */

window.FIORI = window.FIORI || {};
FIORI.data = FIORI.data || {};

FIORI.data.posts = [
  {
    slug: "quiet-luxury-of-natural-stone",
    cat: "materials",
    category: { en: "Materials", sr: "Materijali" },
    title: {
      en: "The Quiet Luxury of Natural Stone",
      sr: "Tihi luksuz prirodnog kamena",
    },
    excerpt: {
      en: "Why a single honest slab will always outlast a room full of finishes.",
      sr: "Zašto će jedna iskrena ploča uvek nadživeti sobu punu obrada.",
    },
    author: "Tijana",
    date: "12 June 2025",
    readTime: 6,
    cover: "assets/img/blog/stone-cover.jpg",
    lead: true,
    featured: true,
    body: {
      en:
        "<p class=\"drop-cap\">There is a moment in every project when a client runs a hand across a piece of stone and goes quiet. No finish, no lacquer, no clever detail produces that response. It is the material itself — cool, particular, and entirely uninterested in being fashionable.</p>" +
        "<p>Natural stone is the closest thing interior design has to a promise. Each slab is a record of pressure and time, and no two will ever repeat. When we specify travertine, limestone or a vein-matched marble, we are not chasing an effect. We are choosing a surface that will look better in twenty years than the day it was laid.</p>" +
        "<h2>Choose the block, not the sample</h2>" +
        "<p>The mistake is to select stone from a small tile. We select the block. We visit the yard, we chalk the cuts, and we sequence the veining so that a wall reads as one continuous thought rather than a grid of accidents.</p>" +
        "<blockquote>A good stone wall is not decorated — it is composed.</blockquote>" +
        "<p>This is slower and it is more expensive, and it is the entire point. The result is a room that feels quarried rather than assembled.</p>" +
        "<h2>Let it age</h2>" +
        "<p>We seal stone lightly and honestly. Marble will etch. Limestone will soften. A brass tap will warm to gold. We tell clients this at the start, because the patina is not a flaw to be prevented — it is the reward for choosing something real.</p>",
      sr:
        "<p class=\"drop-cap\">Postoji trenutak u svakom projektu kada klijent pređe rukom preko komada kamena i utihne. Nijedna obrada, lak ili domišljat detalj ne izazivaju taj odgovor. To je sam materijal — hladan, osoben i potpuno nezainteresovan da bude u trendu.</p>" +
        "<p>Prirodni kamen je najbliže obećanju koje enterijer poznaje. Svaka ploča je zapis pritiska i vremena, i nikada se dve neće ponoviti. Kada biramo travertin, krečnjak ili mermer usklađen po žici, ne jurimo efekat. Biramo površinu koja će za dvadeset godina izgledati lepše nego onog dana kada je postavljena.</p>" +
        "<h2>Birajte blok, ne uzorak</h2>" +
        "<p>Greška je birati kamen sa male pločice. Mi biramo blok. Obilazimo skladište, kredom označavamo rezove i redosledom vodimo žicu tako da zid deluje kao jedna neprekidna misao, a ne mreža slučajnosti.</p>" +
        "<blockquote>Dobar kameni zid se ne ukrašava — on se komponuje.</blockquote>" +
        "<p>To je sporije i skuplje, i u tome je čitava poenta. Rezultat je prostor koji deluje kao da je iskopan, a ne sklopljen.</p>" +
        "<h2>Pustite ga da stari</h2>" +
        "<p>Kamen zaptivamo lako i iskreno. Mermer će se nagristi. Krečnjak će omekšati. Mesingana slavina će se ugrejati do zlata. To klijentima kažemo na početku, jer patina nije mana koju treba sprečiti — ona je nagrada za izbor nečega stvarnog.</p>",
    },
  },

  {
    slug: "designing-for-longevity",
    cat: "process",
    category: { en: "Process", sr: "Proces" },
    title: {
      en: "We Design for Longevity, Not Trends",
      sr: "Dizajniramo za dugovečnost, ne za trendove",
    },
    excerpt: {
      en: "A trend is a loan against the future. We would rather pay in full, once.",
      sr: "Trend je zajam na račun budućnosti. Radije plaćamo u celosti, jednom.",
    },
    author: "Jana",
    date: "28 April 2025",
    readTime: 5,
    cover: "assets/img/blog/longevity-cover.jpg",
    featured: true,
    body: {
      en:
        "<p class=\"drop-cap\">The fastest way to date a room is to make it current. What feels inevitable this year becomes the thing you apologise for in five. We build against that instinct on purpose.</p>" +
        "<p>Designing for longevity is not the same as designing for blandness. A timeless room is not an empty one — it is a considered one. The difference is where the interest lives: in proportion and material rather than in novelty.</p>" +
        "<h2>Spend on the permanent</h2>" +
        "<p>We put the budget where it cannot be swapped out — the plan, the light, the joinery, the stone. Colour and soft furnishing carry the mood of the moment and can change with it. The bones stay.</p>" +
        "<blockquote>If it can go out of style, it should be easy to change. If it is hard to change, it must never go out of style.</blockquote>" +
        "<p>That single rule settles most decisions. It is why our kitchens are quiet and our sofas are not, why our floors are honest and our lamps have personality.</p>" +
        "<h2>The test of time</h2>" +
        "<p>We ask one question of every choice: will this feel considered in a decade? If the answer depends on the season, we set it aside. What remains is a room that never needed to be fashionable to be loved.</p>",
      sr:
        "<p class=\"drop-cap\">Najbrži način da soba zastari jeste da bude aktuelna. Ono što ove godine deluje neizbežno, za pet godina postaje ono zbog čega se izvinjavamo. Namerno gradimo protiv tog nagona.</p>" +
        "<p>Dizajniranje za dugovečnost nije isto što i dizajniranje za bezličnost. Bezvremena soba nije prazna — ona je promišljena. Razlika je u tome gde živi interesovanje: u proporciji i materijalu, a ne u novotariji.</p>" +
        "<h2>Ulažite u trajno</h2>" +
        "<p>Budžet stavljamo tamo gde se ne može zameniti — u osnovu, svetlo, stolariju, kamen. Boja i tekstil nose duh trenutka i mogu se menjati s njim. Kostur ostaje.</p>" +
        "<blockquote>Ako može izaći iz mode, treba da se lako menja. Ako se teško menja, ne sme nikada izaći iz mode.</blockquote>" +
        "<p>To jedno pravilo rešava većinu odluka. Zato su naše kuhinje tihe, a sofe nisu; zato su nam podovi iskreni, a lampe imaju karakter.</p>" +
        "<h2>Ispit vremena</h2>" +
        "<p>Svakom izboru postavljamo jedno pitanje: hoće li ovo delovati promišljeno za deceniju? Ako odgovor zavisi od sezone, ostavljamo ga po strani. Ostaje soba kojoj nikada nije trebalo da bude moderna da bi bila voljena.</p>",
    },
  },

  {
    slug: "a-palette-that-ages-well",
    cat: "materials",
    category: { en: "Materials", sr: "Materijali" },
    title: {
      en: "A Palette That Ages Well",
      sr: "Paleta koja lepo stari",
    },
    excerpt: {
      en: "Five material families we return to, and why they never tire.",
      sr: "Pet porodica materijala kojima se vraćamo i zašto nikada ne zamaraju.",
    },
    author: "Jovana",
    date: "9 March 2025",
    readTime: 7,
    cover: "assets/img/blog/palette-cover.jpg",
    featured: true,
    body: {
      en:
        "<p class=\"drop-cap\">A palette is not a mood board. It is a set of decisions about how a home will feel underfoot, in the light, and against the hand for years. These are the families we keep returning to.</p>" +
        "<h2>Lime plaster</h2>" +
        "<p>Nothing else holds light the way lime does — soft, dimensional, alive at the edges of a room. It breathes, it repairs, and it refuses to look flat.</p>" +
        "<h2>White oak</h2>" +
        "<p>Warm without being yellow, strong without being heavy. Left matte and soaped, it grounds a room and forgives a life lived in it.</p>" +
        "<h2>Travertine & limestone</h2>" +
        "<p>Stone with a quiet grain, cool underfoot and warm to the eye. We use it in full slabs where we can, so a floor reads as ground rather than tiling.</p>" +
        "<h2>Aged brass</h2>" +
        "<p>The one metal we let go unlacquered. It arrives bright and, within a season, settles into the room like it always belonged.</p>" +
        "<h2>Raw linen & wool</h2>" +
        "<p>The soft layer that carries the season. Undyed or gently washed, these are the textiles that make stone and plaster feel like home.</p>" +
        "<blockquote>Five materials, endlessly recombined, will always beat fifty chased once.</blockquote>",
      sr:
        "<p class=\"drop-cap\">Paleta nije mudbord. To je skup odluka o tome kako će dom delovati pod nogama, na svetlu i pod rukom godinama. Ovo su porodice kojima se stalno vraćamo.</p>" +
        "<h2>Krečni malter</h2>" +
        "<p>Ništa drugo ne drži svetlost kao kreč — meko, dimenzionalno, živo na ivicama prostora. Diše, obnavlja se i odbija da izgleda ravno.</p>" +
        "<h2>Beli hrast</h2>" +
        "<p>Topao a ne žut, snažan a ne težak. Ostavljen mat i sapunjan, utemeljuje prostor i oprašta život koji se u njemu živi.</p>" +
        "<h2>Travertin i krečnjak</h2>" +
        "<p>Kamen tihe teksture, hladan pod nogama i topao oku. Koristimo ga u punim pločama kad god možemo, da pod deluje kao tlo, a ne kao popločavanje.</p>" +
        "<h2>Patinirani mesing</h2>" +
        "<p>Jedini metal koji puštamo nelakiran. Stiže sjajan i, za jednu sezonu, smesti se u prostor kao da je oduvek tu.</p>" +
        "<h2>Sirovi lan i vuna</h2>" +
        "<p>Meki sloj koji nosi sezonu. Neobojeni ili blago prani, ovo su tekstili koji kamenu i malteru daju osećaj doma.</p>" +
        "<blockquote>Pet materijala, beskrajno kombinovanih, uvek će nadmašiti pedeset ujurenih jednom.</blockquote>",
    },
  },

  {
    slug: "inside-willow-slow-light",
    cat: "projects",
    category: { en: "Projects", sr: "Projekti" },
    title: {
      en: "Inside Willow: Designing Around Slow Light",
      sr: "Iznutra: Willow i dizajn oko spore svetlosti",
    },
    excerpt: {
      en: "How a single western window set the plan for an entire penthouse.",
      sr: "Kako je jedan zapadni prozor odredio osnovu čitavog penthausa.",
    },
    author: "Tijana",
    date: "2 February 2025",
    readTime: 6,
    cover: "assets/img/blog/willow-cover.jpg",
    featured: false,
    body: {
      en:
        "<p class=\"drop-cap\">When we first walked Willow, the apartment was fighting its best asset. A magnificent western light was being spent on corridors and closets. The whole project became an argument for giving it back.</p>" +
        "<p>We stripped the plan to a single spine of white oak and let every important room borrow from that western glow. Mornings are cool and quiet; evenings turn the plaster to amber.</p>" +
        "<h2>Following the sun</h2>" +
        "<p>The seating, the reading corner, even the kitchen island are placed by the clock. Each was drawn to meet the light at the hour it is most used.</p>" +
        "<blockquote>We did not add light to Willow. We stopped wasting it.</blockquote>" +
        "<p>The lesson travels. Before we choose a single finish, we spend a day watching how a space is lit. The architecture of light comes first; everything else answers to it.</p>",
      sr:
        "<p class=\"drop-cap\">Kada smo prvi put obišli Willow, stan se borio protiv svoje najveće vrednosti. Veličanstvena zapadna svetlost trošila se na hodnike i ostave. Čitav projekat postao je argument da joj se to vrati.</p>" +
        "<p>Sveli smo osnovu na jednu kičmu od belog hrasta i pustili da svaka važna soba pozajmi taj zapadni sjaj. Jutra su hladna i tiha; večeri pretvaraju malter u ćilibar.</p>" +
        "<h2>Praćenje sunca</h2>" +
        "<p>Sedenje, čitalački kutak, čak i kuhinjsko ostrvo postavljeni su po satu. Svako je iscrtano da dočeka svetlost u času kada se najviše koristi.</p>" +
        "<blockquote>Nismo dodali svetlost u Willow. Prestali smo da je traćimo.</blockquote>" +
        "<p>Pouka putuje. Pre nego što izaberemo ijednu obradu, provedemo dan posmatrajući kako je prostor osvetljen. Arhitektura svetla dolazi prva; sve ostalo joj odgovara.</p>",
    },
  },

  {
    slug: "fewer-better-things",
    cat: "living",
    category: { en: "Living", sr: "Življenje" },
    title: {
      en: "The Case for Fewer, Better Things",
      sr: "U prilog manjem broju boljih stvari",
    },
    excerpt: {
      en: "Editing is the most underrated tool in a designer's hands.",
      sr: "Uređivanje je najpotcenjeniji alat u rukama dizajnera.",
    },
    author: "Jana",
    date: "14 January 2025",
    readTime: 4,
    cover: "assets/img/blog/fewer-cover.jpg",
    featured: false,
    body: {
      en:
        "<p class=\"drop-cap\">Most rooms are not under-decorated. They are over-filled. The quickest way to make a space feel expensive is to take things away until only the considered ones remain.</p>" +
        "<p>A single beautiful object, given room to breathe, will always say more than a shelf of good intentions. Emptiness is not absence — it is the setting a fine thing needs.</p>" +
        "<blockquote>Buy slowly. Buy once. Give it space.</blockquote>" +
        "<p>We encourage clients to leave a wall bare a while, to live with a corner before filling it. The right object tends to arrive for the room that waited for it.</p>",
      sr:
        "<p class=\"drop-cap\">Većina soba nije nedovoljno ukrašena. One su prepunjene. Najbrži način da prostor deluje skupo jeste da se stvari oduzimaju dok ne ostanu samo promišljene.</p>" +
        "<p>Jedan lep predmet, kome je dat prostor da diše, uvek će reći više od police dobrih namera. Praznina nije odsustvo — ona je okvir koji finoj stvari treba.</p>" +
        "<blockquote>Kupujte polako. Kupujte jednom. Dajte prostora.</blockquote>" +
        "<p>Klijente ohrabrujemo da zid ostave go neko vreme, da požive s uglom pre nego što ga popune. Pravi predmet obično stigne u sobu koja ga je sačekala.</p>",
    },
  },
];
