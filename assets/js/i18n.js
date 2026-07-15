/* ============================================================
   Studio Fiori — Bilingual engine (EN / SR)
   ------------------------------------------------------------
   Usage in markup:
     <h1 data-i18n="hero.tagline"></h1>          → textContent
     <div data-i18n-html="about.storyFull"></div> → innerHTML
     <input data-i18n-attr="placeholder:form.name">
   Language persists to localStorage and dispatches
   `fiori:langchange` so JS-rendered sections can re-render.
   ============================================================ */

window.FIORI = window.FIORI || {};

FIORI.i18n = (function () {
  "use strict";

  var STORE_KEY = "fiori-lang";
  var current = "en";

  var dict = {
    en: {
      "nav.about": "About Studio",
      "nav.portfolio": "Portfolio",
      "nav.shop": "Shop",
      "nav.services": "Our Services",
      "nav.blog": "Blog",
      "nav.estimate": "Get Estimate",
      "a11y.skip": "Skip to content",

      "hero.tagline": "Let your interior blossom",
      "hero.cta": "Get Your Estimate",

      "intro.eyebrow": "A refined approach to modern living",
      "intro.highlight": "Design that <em>endures</em> — beyond trends and time. A refined approach to modern living.",
      "intro.storyEyebrow": "Our Story",
      "intro.storyShort":
        "Studio Fiori was founded in 2020 by three friends — Tijana, Jana, and Jovana — with a shared vision to create interiors defined by lasting value and thoughtful design. The studio specialises in high-end residential projects, collaborating with both private clients and developers to deliver spaces that are refined, enduring, and deeply aligned with the way people live.",
      "intro.readMore": "Read our story",

      "portfolio.eyebrow": "Selected Work",
      "portfolio.title": "A portfolio shaped by intention",
      "portfolio.viewAll": "View all projects",
      "portfolio.intro":
        "Residential, hospitality and commercial interiors — each carried from first concept to final realisation with the same measure of care.",

      "journal.eyebrow": "The Journal",
      "journal.title": "Notes on material, process and living well",
      "journal.viewAll": "Read the journal",

      "shop.eyebrow": "The Collection",
      "shop.title": "Objects for the considered home",
      "shop.intro":
        "A small, evolving collection of decorative objects — mirrors, vessels and tables worked from natural stone and precious mineral. Each piece is made in limited numbers and offered on request.",
      "shop.viewAll": "View the collection",
      "shop.enquire": "Enquire",
      "shop.priceNote": "Price on request",
      "shop.enquiryNote":
        "Each object is produced in limited quantity and often to order. For availability, provenance and pricing, please enquire and we will respond personally.",

      "cat.residential": "Residential",
      "cat.horeca": "Horeca",
      "cat.commercial": "Commercial",

      "cta.title": "Begin with a preliminary estimate",
      "cta.body":
        "Share a few details about your space and receive a considered Studio Fiori offer — no obligation.",
      "cta.button": "Get Your Estimate",

      /* ---------- About page ---------- */
      "about.eyebrow": "About the Studio",
      "about.title": "Design that endures — beyond trends and time.",
      "about.storyEyebrow": "Our Story",
      "about.storyTitle": "A shared vision, since 2020",
      "about.storyFull":
        "<p>Studio Fiori was founded in 2020 by three friends — Tijana, Jana, and Jovana — with a shared vision to create interiors defined by lasting value and thoughtful design. The studio specialises in high-end residential projects, collaborating with both private clients and developers to deliver spaces that are refined, enduring, and deeply aligned with the way people live.</p>" +
        "<p>Over the years, Studio Fiori has built a reputation for designing interiors that transcend trends — spaces shaped by intention, materiality, and a strong sense of balance.</p>" +
        "<p>At the core of the studio is a highly personalised and detail-driven approach. Each project is carefully guided from the initial concept to the final realisation, with a focus on precision, clarity, and seamless execution. Every decision is considered, ensuring that the result is not only visually refined, but also functional and lasting.</p>" +
        "<p>This process creates more than just well-designed spaces — it builds trust. Clients feel supported, understood, and confident throughout the entire journey, forming long-term relationships grounded in professionalism, transparency, and shared vision.</p>",

      "about.teamEyebrow": "Depth of Expertise",
      "about.teamTitle": "Our Team",
      "about.teamFull":
        "<p>Great design is never a solo effort — it is the result of a carefully aligned team working towards a shared vision. At Studio Fiori, collaboration is at the core of everything we do, ensuring that each project is delivered with clarity, precision, and a seamless sense of flow.</p>" +
        "<p>Our team brings together interior and architectural designers, alongside experienced project coordinators, allowing us to approach each project holistically — from concept to completion. This integrated structure enables us to handle complex, high-end projects with confidence and consistency.</p>" +
        "<p>Supported by a trusted network of contractors, artisans, and suppliers — personally selected and developed over time — we ensure that every detail is executed to the highest standard. The result is a process that feels structured yet effortless, and an outcome defined by quality, refinement, and lasting value.</p>",

      "about.approachEyebrow": "Designed with Intention",
      "about.approachTitle": "Our Approach",
      "about.approachFull":
        "<p>At Studio Fiori, our approach is rooted in the belief that design should be intentional, enduring, and deeply connected to the way a space is lived in. Each project is shaped around the client’s lifestyle, creating interiors that feel considered, functional, and naturally refined.</p>" +
        "<p>We focus on creating spaces that go beyond aesthetics — where materiality, proportion, and detail come together to form a cohesive and lasting whole. The result is an interior that remains relevant over time.</p>" +
        "<p>Understanding that the design process is just as important as the final outcome, we work closely with our clients through every stage of the project. By taking on a limited number of projects, we ensure a high level of attention, clarity, and dedication.</p>" +
        "<p>From the initial concept to the final realisation, our goal is to deliver spaces that feel effortless, balanced, and distinctly personal — designed to last, both in function and in form.</p>",

      "about.founders": "Tijana · Jana · Jovana — Founders",

      /* ---------- Services page ---------- */
      "services.eyebrow": "What We Do",
      "services.title": "Three disciplines, one continuous vision",
      "services.intro":
        "From the full design of a space to its final layer of furniture and objects, our services can be engaged together or in part.",
      "services.s1": "Interior Design",
      "services.s2": "FF&E",
      "services.s3": "Procurement",
      "services.s1sum": "The complete interior — from concept and space planning to the final material and lighting scheme, across three collaboration models.",
      "services.s2sum": "Furniture, finishes and equipment, curated into a cohesive and lasting whole.",
      "services.s3sum": "Sourcing, ordering and delivery of every specified piece, managed end to end.",

      "services.idEyebrow": "Interior Design",
      "services.idTitle": "Collaboration Models",
      "services.idIntro":
        "Studio Fiori has developed three clearly defined collaboration models, designed to respond to different client needs — from full project design, through detailed preparation for execution, to complete turnkey project management. Each model consists of predefined project phases and clearly defines the level of Studio Fiori’s involvement throughout the process.",

      "services.ffeEyebrow": "FF&E Curation",
      "services.ffeTitle": "Furniture, Finishes & Equipment",
      "services.ffeFull":
        "<p>Our FF&E service focuses on the thoughtful selection of furniture, materials, and finishes to create a cohesive and refined interior.</p>" +
        "<p>Each element is carefully curated to ensure harmony in proportions, textures, and overall aesthetic — resulting in a space that feels balanced, timeless, and complete.</p>" +
        "<p>Ideal for projects where the layout is already defined, but the interior requires a clear direction and an elevated final layer.</p>",

      "services.procEyebrow": "Procurement",
      "services.procTitle": "Sourcing & Delivery",
      "services.procFull":
        "<p>We manage the sourcing, ordering, and coordination of every specified item — from bespoke furniture and lighting to natural stone and finishing hardware.</p>" +
        "<p>Working through our established network of makers and suppliers, we oversee quotations, lead times, quality control and delivery, so that each piece arrives correct, on schedule, and ready to be placed.</p>",

      "services.phases": "Included phases",

      /* ---------- Estimate ---------- */
      "est.eyebrow": "Get Estimate",
      "est.title": "Get Your Preliminary Project Estimate",
      "est.subtitle":
        "Enter your project details and receive a preliminary Studio Fiori offer.",
      "form.name": "Full Name",
      "form.email": "Email",
      "form.phone": "Phone",
      "form.location": "Location",
      "form.type": "Project Type",
      "form.type.apartment": "Apartment",
      "form.type.house": "House",
      "form.type.commercial": "Commercial",
      "form.type.hospitality": "Hospitality",
      "form.area": "Area (m²)",
      "form.urgency": "Project Timeline",
      "form.urgency.soon": "Within 3–5 months",
      "form.urgency.year": "Within the next year",
      "form.urgency.research": "Just researching",
      "form.choose": "Please choose…",
      "form.consent":
        "I agree that Studio Fiori may use my details to send an offer and to make further contact regarding the project.",
      "form.submit": "Submit and receive PDF offer",
      "form.required": "This field is required",
      "form.emailInvalid": "Please enter a valid email",
      "form.areaInvalid": "Please enter the area in m²",
      "form.consentRequired": "Please confirm your consent to continue",

      "offer.title": "Your preliminary offer",
      "offer.sub": "Estimated across our three collaboration models",
      "offer.hint": "Enter your area (m²) to see indicative figures.",
      "offer.disclaimer":
        "This is a preliminary estimate. Final pricing depends on project complexity and scope.",
      "offer.perM2": "per m²",

      "done.title": "Thank you — your offer is on its way",
      "done.body":
        "We have prepared your preliminary offer as a PDF. If the download did not begin automatically, use the button below. A member of the studio will be in touch shortly.",
      "done.download": "Download offer (PDF)",
      "done.again": "Start a new estimate",

      /* ---------- Footer ---------- */
      "footer.tagline": "Interiors of lasting value — designed to blossom in time.",
      "footer.explore": "Explore",
      "footer.studio": "Studio",
      "footer.connect": "Connect",
      "footer.newsletter": "Journal & new work",
      "footer.newsletterNote": "Occasional letters on new projects and objects.",
      "footer.subscribe": "Subscribe",
      "footer.emailPlaceholder": "Your email",
      "footer.rights": "All rights reserved.",
      "footer.privacy": "Privacy",

      "read.more": "Read more",
      "read.time": "min read",
      "back.portfolio": "Back to portfolio",
      "back.journal": "Back to the journal",
      "back.shop": "Back to the collection",
      "project.next": "Next project",
      "project.prev": "Previous project",
      "post.next": "Next article",
      "post.prev": "Previous article",
    },

    sr: {
      "nav.about": "O nama",
      "nav.portfolio": "Portfolio",
      "nav.shop": "Prodavnica",
      "nav.services": "Usluge",
      "nav.blog": "Blog",
      "nav.estimate": "Zatraži ponudu",
      "a11y.skip": "Pređi na sadržaj",

      "hero.tagline": "Neka vaš enterijer procveta",
      "hero.cta": "Zatražite ponudu",

      "intro.eyebrow": "Profinjen pristup savremenom življenju",
      "intro.highlight": "Dizajn koji <em>traje</em> — izvan trendova i vremena. Profinjen pristup savremenom življenju.",
      "intro.storyEyebrow": "Naša priča",
      "intro.storyShort":
        "Studio Fiori osnovale su 2020. godine tri prijateljice — Tijana, Jana i Jovana — sa istom vizijom da stvaraju prostore koji imaju trajnu vrednost i promišljen dizajn. Studio je specijalizovan za luksuzne stambene enterijere, radeći kako sa privatnim klijentima, tako i sa investitorima, na projektima koji su istovremeno sofisticirani, dugovečni i prilagođeni načinu života korisnika.",
      "intro.readMore": "Pročitajte našu priču",

      "portfolio.eyebrow": "Izdvojeni radovi",
      "portfolio.title": "Portfolio oblikovan namerom",
      "portfolio.viewAll": "Pogledajte sve projekte",
      "portfolio.intro":
        "Stambeni, ugostiteljski i komercijalni enterijeri — svaki vođen od prve ideje do finalne realizacije sa istom merom pažnje.",

      "journal.eyebrow": "Magazin",
      "journal.title": "Beleške o materijalu, procesu i lepom življenju",
      "journal.viewAll": "Pročitajte magazin",

      "shop.eyebrow": "Kolekcija",
      "shop.title": "Predmeti za promišljen dom",
      "shop.intro":
        "Mala kolekcija dekorativnih predmeta koja se razvija — ogledala, posude i stočići izrađeni od prirodnog kamena i plemenitih minerala. Svaki komad nastaje u ograničenom broju i dostupan je na upit.",
      "shop.viewAll": "Pogledajte kolekciju",
      "shop.enquire": "Upit",
      "shop.priceNote": "Cena na upit",
      "shop.enquiryNote":
        "Svaki predmet nastaje u ograničenoj količini i često po narudžbini. Za dostupnost, poreklo i cenu, pošaljite upit i odgovorićemo lično.",

      "cat.residential": "Stambeni",
      "cat.horeca": "Horeca",
      "cat.commercial": "Komercijalni",

      "cta.title": "Počnite sa preliminarnom ponudom",
      "cta.body":
        "Podelite nekoliko detalja o vašem prostoru i primite promišljenu ponudu Studija Fiori — bez obaveze.",
      "cta.button": "Zatražite ponudu",

      "about.eyebrow": "O studiju",
      "about.title": "Dizajn koji traje — izvan trendova i vremena.",
      "about.storyEyebrow": "Naša priča",
      "about.storyTitle": "Zajednička vizija, od 2020.",
      "about.storyFull":
        "<p>Studio Fiori osnovale su 2020. godine tri prijateljice — Tijana, Jana i Jovana — sa istom vizijom da stvaraju prostore koji imaju trajnu vrednost i promišljen dizajn. Studio je specijalizovan za luksuzne stambene enterijere, radeći kako sa privatnim klijentima, tako i sa investitorima, na projektima koji su istovremeno sofisticirani, dugovečni i prilagođeni načinu života korisnika.</p>" +
        "<p>Tokom godina, Studio Fiori je izgradio prepoznatljiv stil zasnovan na dizajnu koji prevazilazi trendove i prostorima oblikovanim kroz pažljiv odabir materijala, proporcija i funkcije.</p>" +
        "<p>U osnovi rada studija nalazi se potpuno personalizovan i detaljno vođen proces. Svaki projekat se razvija od početne ideje do finalne realizacije, uz visok nivo profesionalnosti, preciznosti i posvećenosti svakom detalju. Svaka odluka je promišljena, kako bi rezultat bio ne samo estetski vredan, već i dugoročno održiv i funkcionalan.</p>" +
        "<p>Ovakav pristup ne stvara samo kvalitetne prostore već i poverenje. Klijenti se tokom celog procesa osećaju sigurno, što vodi ka dugoročnim odnosima zasnovanim na profesionalnosti, transparentnosti i zajedničkoj viziji.</p>",

      "about.teamEyebrow": "Stručnost i iskustvo",
      "about.teamTitle": "Naš tim",
      "about.teamFull":
        "<p>Vrhunski dizajn nikada nije rezultat pojedinca, već usklađenog rada tima koji deli istu viziju. U Studiju Fiori, saradnja je osnova svakog projekta, omogućavajući da se svaki zadatak realizuje jasno, precizno i bez zastoja.</p>" +
        "<p>Naš tim čine dizajneri enterijera i arhitekte, kao i iskusni projektni koordinatori, što nam omogućava da svaki projekat sagledamo celovito — od početne ideje do finalne realizacije. Ovakav pristup nam daje sigurnost u vođenju kompleksnih i zahtevnih projekata visokog standarda.</p>" +
        "<p>Uz pažljivo formiranu mrežu izvođača, majstora i dobavljača, sa kojima gradimo dugoročne odnose, obezbeđujemo da svaki detalj bude izveden na najvišem nivou. Rezultat je proces koji je organizovan i pouzdan, a prostor koji odlikuju kvalitet, preciznost i dugovečnost.</p>",

      "about.approachEyebrow": "Dizajn sa jasnom namerom",
      "about.approachTitle": "Naš pristup",
      "about.approachFull":
        "<p>U Studiju Fiori, naš pristup zasniva se na uverenju da dizajn treba da bude promišljen, dugovečan i usklađen sa načinom na koji se prostor zaista koristi. Svaki projekat oblikujemo u skladu sa životnim stilom klijenta, stvarajući enterijere koji su funkcionalni, skladni i prirodno sofisticirani.</p>" +
        "<p>Fokusiramo se na prostore koji prevazilaze čistu estetiku — gde se materijali, proporcije i detalji pažljivo uklapaju u celinu koja traje. Rezultat je enterijer koji ostaje relevantan kroz vreme, bez oslanjanja na prolazne trendove.</p>" +
        "<p>Svesni da je proces jednako važan kao i krajnji rezultat, blisko sarađujemo sa klijentima kroz sve faze projekta. Ograničen broj projekata omogućava nam da svakom posvetimo maksimalnu pažnju, jasnoću i posvećenost.</p>" +
        "<p>Od prve ideje do finalne realizacije, naš cilj je da kreiramo prostore koji deluju lako, uravnoteženo i lično — dizajnirane da traju, kako u funkciji, tako i u formi.</p>",

      "about.founders": "Tijana · Jana · Jovana — Osnivačice",

      "services.eyebrow": "Šta radimo",
      "services.title": "Tri discipline, jedna neprekidna vizija",
      "services.intro":
        "Od kompletnog dizajna prostora do njegovog završnog sloja nameštaja i predmeta, naše usluge možete angažovati zajedno ili pojedinačno.",
      "services.s1": "Dizajn enterijera",
      "services.s2": "FF&E",
      "services.s3": "Nabavka",
      "services.s1sum": "Kompletan enterijer — od koncepta i organizacije prostora do finalne šeme materijala i osvetljenja, kroz tri modela saradnje.",
      "services.s2sum": "Nameštaj, materijali i završne obrade, kurirani u skladnu i trajnu celinu.",
      "services.s3sum": "Nabavka, poručivanje i isporuka svakog specificiranog komada, vođeni od početka do kraja.",

      "services.idEyebrow": "Dizajn enterijera",
      "services.idTitle": "Modeli saradnje",
      "services.idIntro":
        "Studio Fiori je razvio tri jasno definisana modela saradnje, osmišljena tako da odgovore na različite potrebe klijenata — od izrade kompletnog projekta, preko precizne pripreme za realizaciju, do potpunog vođenja projekta po principu ključ u ruke. Svaki paket se sastoji od unapred definisanih faza rada i jasno obuhvata nivo uključenosti Studija Fiori u proces.",

      "services.ffeEyebrow": "FF&E Kuracija",
      "services.ffeTitle": "Nameštaj, materijali i završne obrade",
      "services.ffeFull":
        "<p>FF&E usluga podrazumeva pažljivo odabiranje nameštaja, materijala i završnih obrada sa ciljem formiranja skladnog i zaokruženog enterijera.</p>" +
        "<p>Svaki element se bira sa jasnom namerom — kako bi prostor bio uravnotežen, estetski dosledan i dugotrajan.</p>" +
        "<p>Idealno za projekte gde je raspored već definisan, ali je potrebna jasna estetska smernica i završni sloj enterijera.</p>",

      "services.procEyebrow": "Nabavka",
      "services.procTitle": "Nabavka i isporuka",
      "services.procFull":
        "<p>Upravljamo nabavkom, poručivanjem i koordinacijom svakog specificiranog elementa — od nameštaja i rasvete po meri do prirodnog kamena i završne galanterije.</p>" +
        "<p>Kroz našu utvrđenu mrežu majstora i dobavljača, vodimo računa o ponudama, rokovima, kontroli kvaliteta i isporuci, tako da svaki komad stigne ispravan, na vreme i spreman za ugradnju.</p>",

      "services.phases": "Uključene faze",

      "est.eyebrow": "Zatraži ponudu",
      "est.title": "Zatražite preliminarnu procenu projekta",
      "est.subtitle":
        "Unesite detalje o projektu i primite preliminarnu ponudu Studija Fiori.",
      "form.name": "Ime i prezime",
      "form.email": "Email",
      "form.phone": "Telefon",
      "form.location": "Lokacija",
      "form.type": "Tip projekta",
      "form.type.apartment": "Stan",
      "form.type.house": "Kuća",
      "form.type.commercial": "Komercijalni",
      "form.type.hospitality": "Ugostiteljstvo",
      "form.area": "Površina (m²)",
      "form.urgency": "Rok projekta",
      "form.urgency.soon": "U narednih 3–5 meseci",
      "form.urgency.year": "U narednih godinu dana",
      "form.urgency.research": "Samo istražujemo",
      "form.choose": "Izaberite…",
      "form.consent":
        "Saglasan/na sam da Studio Fiori može da koristi moje podatke radi slanja ponude i daljeg kontakta u vezi sa projektom.",
      "form.submit": "Pošalji i primi PDF ponudu",
      "form.required": "Ovo polje je obavezno",
      "form.emailInvalid": "Unesite ispravan email",
      "form.areaInvalid": "Unesite površinu u m²",
      "form.consentRequired": "Potvrdite saglasnost da biste nastavili",

      "offer.title": "Vaša preliminarna ponuda",
      "offer.sub": "Procena kroz naša tri modela saradnje",
      "offer.hint": "Unesite površinu (m²) da vidite okvirne iznose.",
      "offer.disclaimer":
        "Ovo je preliminarna procena. Konačna cena zavisi od kompleksnosti i obima projekta.",
      "offer.perM2": "po m²",

      "done.title": "Hvala — vaša ponuda je na putu",
      "done.body":
        "Pripremili smo vašu preliminarnu ponudu u PDF formatu. Ako preuzimanje nije počelo automatski, iskoristite dugme ispod. Član studija će vam se ubrzo javiti.",
      "done.download": "Preuzmi ponudu (PDF)",
      "done.again": "Nova procena",

      "footer.tagline": "Enterijeri trajne vrednosti — stvoreni da procvetaju u vremenu.",
      "footer.explore": "Istražite",
      "footer.studio": "Studio",
      "footer.connect": "Povežite se",
      "footer.newsletter": "Magazin i novi radovi",
      "footer.newsletterNote": "Povremena pisma o novim projektima i predmetima.",
      "footer.subscribe": "Prijavi se",
      "footer.emailPlaceholder": "Vaš email",
      "footer.rights": "Sva prava zadržana.",
      "footer.privacy": "Privatnost",

      "read.more": "Pročitaj više",
      "read.time": "min čitanja",
      "back.portfolio": "Nazad na portfolio",
      "back.journal": "Nazad na magazin",
      "back.shop": "Nazad na kolekciju",
      "project.next": "Sledeći projekat",
      "project.prev": "Prethodni projekat",
      "post.next": "Sledeći članak",
      "post.prev": "Prethodni članak",
    },
  };

  function t(key, lang) {
    var l = lang || current;
    var table = dict[l] || dict.en;
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (Object.prototype.hasOwnProperty.call(dict.en, key)) return dict.en[key];
    return key;
  }

  /* Pick a value from a bilingual field: string OR {en, sr} */
  function pick(value, lang) {
    var l = lang || current;
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[l] || value.en || value.sr || "";
  }

  function apply(root) {
    var scope = root || document;

    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    scope.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr")
        .split(";")
        .forEach(function (pair) {
          var bits = pair.split(":");
          if (bits.length === 2) {
            el.setAttribute(bits[0].trim(), t(bits[1].trim()));
          }
        });
    });
  }

  function setLang(lang, opts) {
    if (!dict[lang]) return;
    current = lang;
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang;

    apply(document);

    // reflect toggle state
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang-btn") === lang ? "true" : "false"
      );
    });

    if (!opts || !opts.silent) {
      document.dispatchEvent(
        new CustomEvent("fiori:langchange", { detail: { lang: lang } })
      );
    }
  }

  function init() {
    var saved;
    try { saved = localStorage.getItem(STORE_KEY); } catch (e) {}
    setLang(saved && dict[saved] ? saved : "en", { silent: true });
  }

  function get() { return current; }

  return { dict: dict, t: t, pick: pick, apply: apply, setLang: setLang, init: init, get: get };
})();
