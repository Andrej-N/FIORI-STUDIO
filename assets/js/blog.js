/* ============================================================
   Studio Fiori — Journal renderers
   Magazine index (lead story + category filter + grid) and the
   single-article view. Designed so publishing = adding a block
   to data/posts.js — the layout takes care of itself.
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  function posts() { return (FIORI.data && FIORI.data.posts) || []; }
  function bySlug(slug) {
    return posts().filter(function (a) { return a.slug === slug; })[0];
  }
  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function meta(a, lang) {
    return (
      "<span>" + esc(FIORI.i18n.pick(a.category, lang)) + "</span>" +
      '<span class="dot"></span><span>' + esc(a.date) + "</span>" +
      '<span class="dot"></span><span>' + a.readTime + " " + esc(FIORI.i18n.t("read.time")) + "</span>"
    );
  }

  /* ---- Article card (reused on home + journal) ---------------- */
  function articleCardHTML(a) {
    var lang = FIORI.i18n.get();
    var title = FIORI.i18n.pick(a.title, lang);
    return (
      '<a class="article-card" href="post.html?a=' + encodeURIComponent(a.slug) + '">' +
        '<figure class="media">' +
          '<img src="' + esc(a.cover) + '" alt="' + esc(title) + '" loading="lazy" />' +
          '<figcaption class="media__label">' + esc(title) + "</figcaption>" +
        "</figure>" +
        '<div class="article-card__body">' +
          '<div class="article-card__meta">' + meta(a, lang) + "</div>" +
          '<h3 class="article-card__title">' + esc(title) + "</h3>" +
          '<p class="article-card__excerpt">' + esc(FIORI.i18n.pick(a.excerpt, lang)) + "</p>" +
        "</div>" +
      "</a>"
    );
  }
  FIORI.articleCardHTML = articleCardHTML;

  /* ---- Journal index ------------------------------------------ */
  FIORI.renderBlogIndex = function () {
    var leadEl = document.querySelector("[data-blog-lead]");
    var filtersEl = document.querySelector("[data-blog-filters]");
    var gridEl = document.querySelector("[data-blog-grid]");

    var all = posts();
    var lead = all.filter(function (a) { return a.lead; })[0] || all[0];
    var rest = all.filter(function (a) { return a !== lead; });
    var activeFilter = "all";

    function cats() {
      var seen = {}, out = [];
      all.forEach(function (a) {
        if (!seen[a.cat]) { seen[a.cat] = true; out.push({ key: a.cat, label: a.category }); }
      });
      return out;
    }

    function paintLead() {
      if (!leadEl || !lead) return;
      var lang = FIORI.i18n.get();
      var title = FIORI.i18n.pick(lead.title, lang);
      leadEl.innerHTML =
        '<a class="mag-lead" href="post.html?a=' + encodeURIComponent(lead.slug) + '">' +
          '<figure class="media">' +
            '<img src="' + esc(lead.cover) + '" alt="' + esc(title) + '" />' +
            '<figcaption class="media__label">' + esc(title) + "</figcaption>" +
          "</figure>" +
          "<div>" +
            '<div class="article-card__meta">' + meta(lead, lang) + "</div>" +
            '<h2 class="mag-lead__title">' + esc(title) + "</h2>" +
            '<p class="mag-lead__excerpt">' + esc(FIORI.i18n.pick(lead.excerpt, lang)) + "</p>" +
            '<span class="tlink" style="margin-top:var(--space-lg)"><span>' +
              esc(FIORI.i18n.t("read.more")) + '</span><span class="tlink__arrow">→</span></span>' +
          "</div>" +
        "</a>";
      FIORI.scanMedia(leadEl);
    }

    function paintFilters() {
      if (!filtersEl) return;
      var lang = FIORI.i18n.get();
      var btns = [{ key: "all", label: { en: "All", sr: "Sve" } }].concat(cats());
      filtersEl.innerHTML = btns.map(function (c) {
        return (
          '<button class="mag-filter" type="button" data-filter="' + c.key + '" ' +
          'aria-pressed="' + (c.key === activeFilter ? "true" : "false") + '">' +
          esc(FIORI.i18n.pick(c.label, lang)) + "</button>"
        );
      }).join("");
    }

    function paintGrid() {
      if (!gridEl) return;
      var list = activeFilter === "all"
        ? rest
        : rest.filter(function (a) { return a.cat === activeFilter; });
      gridEl.innerHTML = list.map(articleCardHTML).join("") ||
        '<p class="stone-text">—</p>';
      FIORI.scanMedia(gridEl);
    }

    function paintAll() { paintLead(); paintFilters(); paintGrid(); }
    paintAll();

    if (filtersEl) {
      filtersEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter]");
        if (!btn) return;
        activeFilter = btn.getAttribute("data-filter");
        filtersEl.querySelectorAll("[data-filter]").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        paintGrid();
      });
    }
    document.addEventListener("fiori:langchange", paintAll);
  };

  /* ---- Single article ----------------------------------------- */
  FIORI.renderPost = function () {
    var host = document.querySelector("[data-post]");
    if (!host) return;

    var slug = new URLSearchParams(location.search).get("a");
    var a = bySlug(slug) || posts()[0];
    var list = posts();
    var i = list.indexOf(a);
    var prev = list[(i - 1 + list.length) % list.length];
    var next = list[(i + 1) % list.length];

    function paint() {
      var lang = FIORI.i18n.get();
      var title = FIORI.i18n.pick(a.title, lang);
      document.title = title + " — Studio Fiori";

      host.innerHTML =
        '<div class="page-head"><div class="wrap">' +
          '<a class="tlink" href="blog.html"><span class="tlink__arrow">←</span><span>' +
            esc(FIORI.i18n.t("back.journal")) + "</span></a>" +
          '<div class="post-head" style="margin-top:var(--space-xl)">' +
            '<div class="post-head__meta">' + meta(a, lang) + "</div>" +
            '<h1 class="post-head__title">' + esc(title) + "</h1>" +
            '<p class="post-head__dek">' + esc(FIORI.i18n.pick(a.excerpt, lang)) + "</p>" +
          "</div>" +
        "</div></div>" +

        '<div class="wrap post-cover section--tight">' +
          '<figure class="media">' +
            '<img src="' + esc(a.cover) + '" alt="' + esc(title) + '" />' +
            '<figcaption class="media__label">' + esc(title) + "</figcaption>" +
          "</figure>" +
        "</div>" +

        '<div class="wrap"><div class="post-body prose">' +
          FIORI.i18n.pick(a.body, lang) +
          '<p class="stone-text" style="margin-top:var(--space-xl)">— ' + esc(a.author) + ", Studio Fiori</p>" +
        "</div></div>" +

        '<div class="wrap section--tight"><div class="pager">' +
          '<a class="tlink" href="post.html?a=' + encodeURIComponent(prev.slug) + '">' +
            '<span class="tlink__arrow">←</span><span>' + esc(FIORI.i18n.t("post.prev")) + "</span></a>" +
          '<a class="tlink" href="post.html?a=' + encodeURIComponent(next.slug) + '">' +
            '<span>' + esc(FIORI.i18n.t("post.next")) + '</span><span class="tlink__arrow">→</span></a>' +
        "</div></div>";

      FIORI.scanMedia(host);
    }

    paint();
    document.addEventListener("fiori:langchange", paint);
  };
})();
