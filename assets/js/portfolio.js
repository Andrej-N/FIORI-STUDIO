/* ============================================================
   Studio Fiori — Portfolio renderers
   Home "Selected Work" grid · Portfolio index · Single project
   Residential projects reveal a flower on hover; horeca &
   commercial reveal a white frame with the project name.
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  function projects() { return (FIORI.data && FIORI.data.projects) || []; }
  function bySlug(slug) {
    return projects().filter(function (p) { return p.slug === slug; })[0];
  }
  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---- Project card (reused on home + portfolio) ------------- */
  function projectCardHTML(p) {
    var lang = FIORI.i18n.get();
    var name = FIORI.i18n.pick(p.title, lang);
    var catLabel = FIORI.i18n.t("cat." + p.category);
    var isResidential = p.category === "residential";

    var overlay;
    if (isResidential) {
      overlay =
        '<div class="project__flower">' + FIORI.flowers.svg(p.flower) + "</div>";
    } else {
      overlay =
        '<div class="project__scrim"></div>' +
        '<div class="project__frame"><div class="project__frame-inner">' +
          '<span class="project__frame-name">' + esc(name) + "</span>" +
          '<span class="project__frame-cat">' + esc(catLabel) + "</span>" +
        "</div></div>";
    }

    return (
      '<a class="project" href="project.html?p=' + encodeURIComponent(p.slug) + '">' +
        '<div class="project__media">' +
          '<figure class="media">' +
            '<img src="' + esc(p.cover) + '" alt="' + esc(name) + '" loading="lazy" />' +
            '<figcaption class="media__label">' + esc(name) + "</figcaption>" +
          "</figure>" +
          overlay +
        "</div>" +
        '<div class="project__foot">' +
          '<span class="project__name">' + esc(name) + "</span>" +
          '<span class="project__cat">' + esc(catLabel) + "</span>" +
        "</div>" +
      "</a>"
    );
  }
  FIORI.projectCardHTML = projectCardHTML;

  function fillGrid(el, list) {
    if (!el) return;
    el.innerHTML = list.map(projectCardHTML).join("");
    FIORI.scanMedia(el);
  }

  /* ---- Home page ---------------------------------------------- */
  FIORI.renderHome = function () {
    function paint() {
      var pg = document.querySelector("[data-home-projects]");
      fillGrid(pg, projects().filter(function (p) { return p.featured; }).slice(0, 4));

      var jg = document.querySelector("[data-home-journal]");
      if (jg && FIORI.articleCardHTML) {
        var posts = (FIORI.data.posts || []).filter(function (a) { return a.featured; }).slice(0, 3);
        jg.innerHTML = posts.map(FIORI.articleCardHTML).join("");
        FIORI.scanMedia(jg);
      }

      var sg = document.querySelector("[data-home-shop]");
      if (sg && FIORI.productCardHTML) {
        var prods = (FIORI.data.products || []).filter(function (o) { return o.featured; }).slice(0, 3);
        sg.innerHTML = prods.map(FIORI.productCardHTML).join("");
        FIORI.scanMedia(sg);
      }
    }
    paint();
    document.addEventListener("fiori:langchange", paint);

    if (typeof FIORI.initEstimate === "function") FIORI.initEstimate();
  };

  /* ---- Portfolio index (all projects, one grid) --------------- */
  FIORI.renderPortfolio = function () {
    var grid = document.querySelector("[data-portfolio-grid]");
    function paint() { fillGrid(grid, projects()); }
    paint();
    document.addEventListener("fiori:langchange", paint);
  };

  /* ---- Single project ----------------------------------------- */
  FIORI.renderProject = function () {
    var host = document.querySelector("[data-project]");
    if (!host) return;

    var params = new URLSearchParams(location.search);
    var slug = params.get("p");
    var p = bySlug(slug) || projects()[0];

    // prev / next (wrap)
    var list = projects();
    var i = list.indexOf(p);
    var prev = list[(i - 1 + list.length) % list.length];
    var next = list[(i + 1) % list.length];

    function paint() {
      var lang = FIORI.i18n.get();
      var name = FIORI.i18n.pick(p.title, lang);
      var cat = FIORI.i18n.t("cat." + p.category);
      document.title = name + " — Studio Fiori";

      var gallery = (p.gallery || []).map(function (g) {
        return (
          '<figure class="media' + (g.span ? " span-2" : "") + '">' +
            '<img src="' + esc(g.src) + '" alt="' + esc(name) + '" loading="lazy" />' +
            '<figcaption class="media__label">' + esc(name) + "</figcaption>" +
          "</figure>"
        );
      }).join("");

      host.innerHTML =
        '<div class="page-head">' +
          '<div class="wrap">' +
            '<a class="tlink" href="portfolio.html" style="margin-bottom:var(--space-lg)">' +
              '<span class="tlink__arrow">←</span><span>' + esc(FIORI.i18n.t("back.portfolio")) + "</span></a>" +
            '<p class="eyebrow eyebrow--accent" style="margin:var(--space-lg) 0 var(--space-md)">' + esc(cat) + "</p>" +
            '<h1 class="page-head__title">' + esc(name) + "</h1>" +
            '<p class="page-head__intro">' + esc(FIORI.i18n.pick(p.summary, lang)) + "</p>" +
          "</div>" +
        "</div>" +

        '<div class="wrap project-hero">' +
          '<figure class="media">' +
            '<img src="' + esc(p.cover) + '" alt="' + esc(name) + '" />' +
            '<figcaption class="media__label">' + esc(name) + "</figcaption>" +
          "</figure>" +
        "</div>" +

        '<div class="wrap section--tight">' +
          '<dl class="project-facts">' +
            '<div><dt>' + esc(FIORI.i18n.t("form.type")) + "</dt><dd>" + esc(FIORI.i18n.pick(p.type, lang)) + "</dd></div>" +
            '<div><dt>' + esc(FIORI.i18n.t("form.location")) + "</dt><dd>" + esc(p.location) + "</dd></div>" +
            "<div><dt>Year</dt><dd>" + esc(p.year) + "</dd></div>" +
            "<div><dt>Area</dt><dd>" + esc(p.area) + " m²</dd></div>" +
          "</dl>" +
        "</div>" +

        '<div class="wrap section--tight">' +
          '<div class="prose" style="margin-inline:0">' + FIORI.i18n.pick(p.body, lang) + "</div>" +
        "</div>" +

        '<div class="wrap section--tight"><div class="gallery">' + gallery + "</div></div>" +

        '<div class="wrap section--tight"><div class="pager">' +
          '<a class="tlink" href="project.html?p=' + encodeURIComponent(prev.slug) + '">' +
            '<span class="tlink__arrow">←</span><span>' + esc(FIORI.i18n.t("project.prev")) + "</span></a>" +
          '<a class="tlink" href="project.html?p=' + encodeURIComponent(next.slug) + '">' +
            '<span>' + esc(FIORI.i18n.t("project.next")) + '</span><span class="tlink__arrow">→</span></a>' +
        "</div></div>";

      FIORI.scanMedia(host);
    }

    paint();
    document.addEventListener("fiori:langchange", paint);
  };
})();
