/* ============================================================
   Studio Fiori — Orchestrator (loaded last)
   Boots shared partials + i18n, wires global interactions, then
   dispatches the per-page renderer based on <body data-page>.
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Media placeholders -----------------------------------
     If a photo is missing/broken, flag its .media so the branded
     placeholder + label shows. Real photos simply cover it.      */
  function scanMedia(root) {
    var scope = root || document;
    scope.querySelectorAll(".media > img").forEach(function (img) {
      var media = img.closest(".media");
      if (!media || media.dataset.scanned === "1") return;
      media.dataset.scanned = "1";

      var src = img.getAttribute("src");
      var fail = function () { media.classList.add("is-empty"); };

      if (!src) { fail(); return; }
      if (img.complete) {
        if (img.naturalWidth === 0) fail();
      } else {
        img.addEventListener("error", fail, { once: true });
        img.addEventListener("load", function () {
          if (img.naturalWidth === 0) fail();
        }, { once: true });
      }
    });
  }
  FIORI.scanMedia = scanMedia;

  /* ---- Navigation: mobile drawer + language toggle ---------- */
  function wireNav() {
    var header = document.getElementById("site-header") || document;
    var nav = document.getElementById("site-nav");
    if (!nav) return;
    var toggle = nav.querySelector(".nav__toggle");
    var drawer = document.getElementById("nav-drawer");

    function setOpen(open) {
      nav.classList.toggle("nav--open", open);          // drives the hamburger → X
      if (drawer) drawer.classList.toggle("is-open", open);
      if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-locked", open);
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        setOpen(!nav.classList.contains("nav--open"));
      });
    }
    // close after navigating from the drawer
    if (drawer) {
      drawer.querySelectorAll(".nav__link, .btn").forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });

    // language toggle (delegated on the whole header block so it catches
    // buttons in both the desktop bar and the mobile drawer)
    header.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lang-btn]");
      if (!btn) return;
      FIORI.i18n.setLang(btn.getAttribute("data-lang-btn"));
      setOpen(false);
    });
  }

  /* ---- Hero: gentle crossfade between project photographs ---- */
  function initHero() {
    var hero = document.querySelector("[data-hero]");
    if (!hero) return;

    var slidesEl = hero.querySelector(".hero__slides");
    var dotsEl = hero.querySelector(".hero__dots");
    var captionName = hero.querySelector(".hero__caption-name");
    var captionCat = hero.querySelector(".hero__caption-cat");

    var projects = (FIORI.data && FIORI.data.projects
      ? FIORI.data.projects.filter(function (p) { return p.hero; })
      : []
    ).slice(0, 4);
    if (!projects.length && FIORI.data) projects = FIORI.data.projects.slice(0, 3);
    if (!projects.length) return;

    function render() {
      var lang = FIORI.i18n.get();
      slidesEl.innerHTML = projects.map(function (p, i) {
        var label = FIORI.i18n.pick(p.title, lang);
        return (
          '<div class="hero__slide' + (i === 0 ? " is-active" : "") + '">' +
            '<figure class="media">' +
              '<img src="' + (p.cover || "") + '" alt="' + label + '" ' +
                (i === 0 ? "" : 'loading="lazy" ') + '/>' +
              '<figcaption class="media__label">' + label + "</figcaption>" +
            "</figure>" +
          "</div>"
        );
      }).join("");

      if (dotsEl) {
        dotsEl.innerHTML = projects.map(function (_, i) {
          return '<span class="hero__dot' + (i === 0 ? " is-active" : "") + '"></span>';
        }).join("");
      }
      FIORI.scanMedia(hero);
      setCaption(0);
    }

    function setCaption(i) {
      var lang = FIORI.i18n.get();
      var p = projects[i];
      if (captionName) captionName.textContent = FIORI.i18n.pick(p.title, lang);
      if (captionCat) captionCat.textContent = FIORI.i18n.t("cat." + p.category);
    }

    render();

    var idx = 0;
    function go(n) {
      var slides = slidesEl.querySelectorAll(".hero__slide");
      var dots = dotsEl ? dotsEl.querySelectorAll(".hero__dot") : [];
      slides[idx].classList.remove("is-active");
      if (dots[idx]) dots[idx].classList.remove("is-active");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("is-active");
      if (dots[idx]) dots[idx].classList.add("is-active");
      setCaption(idx);
    }

    if (!reduceMotion && projects.length > 1) {
      var timer = setInterval(function () { go(idx + 1); }, 6000);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { clearInterval(timer); }
        else { clearInterval(timer); timer = setInterval(function () { go(idx + 1); }, 6000); }
      });
    }

    document.addEventListener("fiori:langchange", function () {
      idx = 0; render();
    });
  }

  /* ---- Year stamps, small niceties -------------------------- */
  function wireMisc() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = "2026";
    });
    // newsletter / enquiry stub forms — prevent navigation, show note
    document.querySelectorAll("form[data-stub]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = f.querySelector("[data-stub-note]");
        if (note) note.hidden = false;
        f.reset();
      });
    });
  }

  /* ---- Page dispatch ---------------------------------------- */
  function dispatch() {
    var page = document.body.getAttribute("data-page");
    var map = {
      home: FIORI.renderHome,
      portfolio: FIORI.renderPortfolio,
      project: FIORI.renderProject,
      blog: FIORI.renderBlogIndex,
      post: FIORI.renderPost,
      shop: FIORI.renderShop,
      product: FIORI.renderProduct,
      services: FIORI.renderServices,
      estimate: FIORI.initEstimate,
    };
    var fn = map[page];
    if (typeof fn === "function") fn();
  }

  /* ---- Boot -------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    FIORI.partials.mount();
    FIORI.i18n.init();
    wireNav();
    wireMisc();
    dispatch();     // page renderers inject their own .media, then scan
    initHero();
    scanMedia(document);
  });
})();
