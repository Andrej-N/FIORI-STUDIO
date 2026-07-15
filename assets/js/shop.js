/* ============================================================
   Studio Fiori — Collection (shop) renderers
   The collection is enquiry-led: no prices are shown. Each object
   offers "Price on request" and an Enquire action that opens a
   pre-addressed email to the studio.
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  function products() { return (FIORI.data && FIORI.data.products) || []; }
  function bySlug(slug) {
    return products().filter(function (o) { return o.slug === slug; })[0];
  }
  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function mailto(name) {
    var email = FIORI.config.contact.email;
    return "mailto:" + email + "?subject=" +
      encodeURIComponent("Enquiry — " + name + " · Studio Fiori");
  }

  /* ---- Product card (reused on home + shop) ------------------- */
  function productCardHTML(o) {
    var lang = FIORI.i18n.get();
    return (
      '<a class="product" href="product.html?s=' + encodeURIComponent(o.slug) + '">' +
        '<figure class="media">' +
          '<img src="' + esc(o.image) + '" alt="' + esc(o.name) + '" loading="lazy" />' +
          '<figcaption class="media__label">' + esc(o.name) + "</figcaption>" +
        "</figure>" +
        '<div class="product__body">' +
          '<h3 class="product__name">' + esc(o.name) + "</h3>" +
          '<p class="product__material">' + esc(FIORI.i18n.pick(o.material, lang)) + "</p>" +
          '<span class="product__enquire">' + esc(FIORI.i18n.t("shop.enquire")) + " →</span>" +
        "</div>" +
      "</a>"
    );
  }
  FIORI.productCardHTML = productCardHTML;

  /* ---- Shop index --------------------------------------------- */
  FIORI.renderShop = function () {
    var grid = document.querySelector("[data-shop-grid]");
    function paint() {
      if (!grid) return;
      grid.innerHTML = products().map(productCardHTML).join("");
      FIORI.scanMedia(grid);
    }
    paint();
    document.addEventListener("fiori:langchange", paint);
  };

  /* ---- Single product ----------------------------------------- */
  FIORI.renderProduct = function () {
    var host = document.querySelector("[data-product]");
    if (!host) return;

    var slug = new URLSearchParams(location.search).get("s");
    var o = bySlug(slug) || products()[0];
    var list = products();
    var others = list.filter(function (x) { return x !== o; }).slice(0, 3);

    function paint() {
      var lang = FIORI.i18n.get();
      document.title = o.name + " — Studio Fiori";

      var related = others.map(productCardHTML).join("");

      host.innerHTML =
        '<div class="page-head"><div class="wrap">' +
          '<a class="tlink" href="shop.html"><span class="tlink__arrow">←</span><span>' +
            esc(FIORI.i18n.t("back.shop")) + "</span></a>" +
        "</div></div>" +

        '<div class="wrap"><div class="product-hero">' +
          '<figure class="media">' +
            '<img src="' + esc(o.image) + '" alt="' + esc(o.name) + '" />' +
            '<figcaption class="media__label">' + esc(o.name) + "</figcaption>" +
          "</figure>" +
          "<div>" +
            '<p class="eyebrow eyebrow--accent">' + esc(FIORI.i18n.pick(o.collection, lang)) + "</p>" +
            '<h1 class="h1" style="margin-top:var(--space-md)">' + esc(o.name) + "</h1>" +
            '<div class="prose" style="margin:var(--space-lg) 0 0">' + FIORI.i18n.pick(o.description, lang) + "</div>" +

            '<dl style="margin-top:var(--space-lg)">' +
              '<div class="product-detail__spec"><dt>Material</dt><dd>' + esc(FIORI.i18n.pick(o.material, lang)) + "</dd></div>" +
              '<div class="product-detail__spec"><dt>Dimensions</dt><dd>' + esc(o.dimensions) + "</dd></div>" +
              '<div class="product-detail__spec"><dt>Provenance</dt><dd>' + esc(FIORI.i18n.pick(o.provenance, lang)) + "</dd></div>" +
              '<div class="product-detail__spec"><dt>Price</dt><dd>' + esc(FIORI.i18n.t("shop.priceNote")) + "</dd></div>" +
            "</dl>" +

            '<a class="btn btn--sage" style="margin-top:var(--space-lg)" href="' + mailto(o.name) + '">' +
              '<span>' + esc(FIORI.i18n.t("shop.enquire")) + '</span><span class="btn__arrow">→</span></a>' +
            '<p class="enquiry-note" style="margin-top:var(--space-lg)">' + esc(FIORI.i18n.t("shop.enquiryNote")) + "</p>" +
          "</div>" +
        "</div></div>" +

        '<div class="wrap section">' +
          '<div class="sec-head"><div><p class="eyebrow" data-i18n="shop.eyebrow">' +
            esc(FIORI.i18n.t("shop.eyebrow")) + '</p></div></div>' +
          '<div class="grid grid--3">' + related + "</div>" +
        "</div>";

      FIORI.scanMedia(host);
    }

    paint();
    document.addEventListener("fiori:langchange", paint);
  };
})();
