/* ============================================================
   Studio Fiori — Services renderer
   Renders the three Interior-Design collaboration models from
   config.js into [data-models]. Rates/phases edited in one place.
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  FIORI.renderServices = function () {
    var host = document.querySelector("[data-models]");
    if (!host) return;

    function paint() {
      var lang = FIORI.i18n.get();
      host.innerHTML = FIORI.config.models.map(function (m) {
        var phases = FIORI.i18n.pick(m.phases, lang) || [];
        var rows = phases.map(function (p, i) {
          return '<div class="model__phase"><span>0' + (i + 1) + "</span><span>" + esc(p) + "</span></div>";
        }).join("");
        return (
          '<div class="model">' +
            '<span class="model__tier">' + esc(m.tier) + "</span>" +
            '<h3 class="model__name">' + esc(FIORI.i18n.pick(m.name, lang)) + "</h3>" +
            '<p class="model__desc">' + esc(FIORI.i18n.pick(m.desc, lang)) + "</p>" +
            '<p class="model__desc accent-text">' + FIORI.config.currency + m.rate +
              " · " + esc(FIORI.i18n.t("offer.perM2")) + "</p>" +
            '<div class="model__phases">' +
              '<p class="eyebrow" style="margin-bottom:var(--space-2xs)">' +
                esc(FIORI.i18n.t("services.phases")) + "</p>" +
              rows +
            "</div>" +
          "</div>"
        );
      }).join("");
    }

    paint();
    document.addEventListener("fiori:langchange", paint);
  };
})();
