/* ============================================================
   Studio Fiori — Get-Estimate application
   Builds the form + live offer panel into [data-estimate], keeps
   the three model totals updated as area (m²) is typed, validates
   on submit, then generates a branded PDF offer (jsPDF) and
   assembles the JSON payload destined for the studio's database.

   Estimate logic:  total = model.rate (EUR/m²) × area (m²)
   Rates live in config.js  →  FIORI.config.models
   ============================================================ */

window.FIORI = window.FIORI || {};

(function () {
  "use strict";

  var CUR = "€";

  function fmt(n) {
    try {
      return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(n);
    } catch (e) {
      return String(Math.round(n));
    }
  }
  function t(k) { return FIORI.i18n.t(k); }
  function models() { return FIORI.config.models; }

  /* ---- Markup ------------------------------------------------- */
  function formHTML() {
    var typeOpts =
      '<option value="" data-i18n="form.choose"></option>' +
      '<option value="apartment" data-i18n="form.type.apartment"></option>' +
      '<option value="house" data-i18n="form.type.house"></option>' +
      '<option value="commercial" data-i18n="form.type.commercial"></option>' +
      '<option value="hospitality" data-i18n="form.type.hospitality"></option>';

    var urgencyOpts =
      '<option value="" data-i18n="form.choose"></option>' +
      '<option value="soon" data-i18n="form.urgency.soon"></option>' +
      '<option value="year" data-i18n="form.urgency.year"></option>' +
      '<option value="research" data-i18n="form.urgency.research"></option>';

    function field(name, labelKey, input, help) {
      return (
        '<div class="field" data-field="' + name + '">' +
          '<label class="field__label" for="ef-' + name + '" data-i18n="' + labelKey + '"></label>' +
          input +
          '<span class="field__error" data-error></span>' +
        "</div>"
      );
    }

    return (
      '<form class="estimate-form" novalidate>' +
        '<div class="form-grid">' +
          field("name", "form.name",
            '<input class="field__input" id="ef-name" name="name" type="text" autocomplete="name" required>') +
          field("email", "form.email",
            '<input class="field__input" id="ef-email" name="email" type="email" autocomplete="email" required>') +
          field("phone", "form.phone",
            '<input class="field__input" id="ef-phone" name="phone" type="tel" autocomplete="tel" required>') +
          field("location", "form.location",
            '<input class="field__input" id="ef-location" name="location" type="text" required>') +
          field("type", "form.type",
            '<select class="field__select" id="ef-type" name="type" required>' + typeOpts + "</select>") +
          field("area", "form.area",
            '<input class="field__input" id="ef-area" name="area" type="number" min="1" inputmode="numeric" required>') +
          '<div class="col-span-2">' +
            field("urgency", "form.urgency",
              '<select class="field__select" id="ef-urgency" name="urgency" required>' + urgencyOpts + "</select>") +
          "</div>" +
          '<div class="col-span-2 field" data-field="consent">' +
            '<label class="check">' +
              '<input type="checkbox" id="ef-consent" name="consent" required>' +
              '<span data-i18n="form.consent"></span>' +
            "</label>" +
            '<span class="field__error" data-error></span>' +
          "</div>" +
          '<div class="col-span-2">' +
            '<button class="btn btn--sage" type="submit">' +
              '<span data-i18n="form.submit"></span><span class="btn__arrow">→</span>' +
            "</button>" +
            '<p class="offer__disclaimer" data-i18n="offer.disclaimer" style="margin-top:var(--space-md)"></p>' +
          "</div>" +
        "</div>" +
      "</form>"
    );
  }

  function offerHTML() {
    var rows = models().map(function (m) {
      return (
        '<div class="offer__model" data-model="' + m.id + '">' +
          "<div>" +
            '<span class="offer__model-tier">' + m.tier + "</span>" +
            '<span class="offer__model-name" data-model-name>' + FIORI.i18n.pick(m.name) + "</span>" +
            '<span class="offer__model-rate">' + CUR + fmt(m.rate) + " " + t("offer.perM2") + "</span>" +
          "</div>" +
          '<span class="offer__model-total" data-model-total>' +
            '<span class="cur">' + CUR + '</span>—</span>' +
        "</div>"
      );
    }).join("");

    return (
      '<aside class="offer is-empty" data-offer>' +
        '<h2 class="offer__title" data-i18n="offer.title"></h2>' +
        '<p class="offer__sub" data-i18n="offer.sub"></p>' +
        '<div class="offer__models">' + rows + "</div>" +
        '<p class="offer__hint" data-i18n="offer.hint" style="margin-top:var(--space-md)"></p>' +
        '<p class="offer__disclaimer" data-i18n="offer.disclaimer"></p>' +
      "</aside>"
    );
  }

  function doneHTML() {
    return (
      '<div class="estimate-done" data-done hidden>' +
        '<div class="estimate-done__mark">' +
          '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 13l6 6 12-13"/></svg>' +
        "</div>" +
        '<h2 class="h2" data-i18n="done.title"></h2>' +
        '<p class="lead" data-i18n="done.body" style="margin-top:var(--space-md)"></p>' +
        '<div style="margin-top:var(--space-lg);display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap">' +
          '<button class="btn btn--sage" type="button" data-download><span data-i18n="done.download"></span></button>' +
          '<button class="btn--ghost btn" type="button" data-again style="background:transparent;color:var(--ink)"><span data-i18n="done.again"></span></button>' +
        "</div>" +
      "</div>"
    );
  }

  /* ---- Estimate maths ---------------------------------------- */
  function compute(area) {
    return models().map(function (m) {
      return { id: m.id, tier: m.tier, name: FIORI.i18n.pick(m.name), rate: m.rate, total: Math.round(m.rate * area) };
    });
  }

  /* ---- Validation -------------------------------------------- */
  function validate(form) {
    var ok = true;
    function setErr(name, msgKey) {
      var wrap = form.querySelector('[data-field="' + name + '"]');
      if (!wrap) return;
      var err = wrap.querySelector("[data-error]");
      wrap.classList.toggle("is-invalid", !!msgKey);
      if (err) err.textContent = msgKey ? t(msgKey) : "";
      if (msgKey) ok = false;
    }
    var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ""; };

    setErr("name", v("name") ? "" : "form.required");
    var email = v("email");
    setErr("email", !email ? "form.required" : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "form.emailInvalid"));
    setErr("phone", v("phone") ? "" : "form.required");
    setErr("location", v("location") ? "" : "form.required");
    setErr("type", v("type") ? "" : "form.required");
    var area = parseFloat(v("area"));
    setErr("area", (!isNaN(area) && area > 0) ? "" : "form.areaInvalid");
    setErr("urgency", v("urgency") ? "" : "form.required");
    setErr("consent", form.elements["consent"].checked ? "" : "form.consentRequired");

    return ok;
  }

  function collect(form) {
    var g = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
    var area = parseFloat(g("area")) || 0;
    return {
      name: g("name"),
      email: g("email"),
      phone: g("phone"),
      location: g("location"),
      type: g("type"),
      area: area,
      urgency: g("urgency"),
      consent: form.elements["consent"].checked,
      estimates: compute(area),
      lang: FIORI.i18n.get(),
      submittedAt: new Date().toISOString(),
    };
  }

  /* ---- PDF offer --------------------------------------------- */
  function buildPDF(data) {
    if (!(window.jspdf && window.jspdf.jsPDF)) return null;
    var doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
    var W = 210, M = 20, x = M, y = 26;
    var ink = [34, 38, 31], stone = [131, 127, 116], sage = [95, 107, 81];

    function line(y) { doc.setDrawColor(210, 206, 196); doc.setLineWidth(0.2); doc.line(M, y, W - M, y); }

    // header
    doc.setTextColor.apply(doc, ink);
    doc.setFont("times", "normal");
    doc.setFontSize(22);
    doc.text("FIORI", x, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor.apply(doc, stone);
    doc.text("S T U D I O", x, y + 5);
    doc.setFontSize(8);
    doc.text(FIORI.config.contact.email, W - M, y - 2, { align: "right" });
    doc.text(FIORI.config.contact.address, W - M, y + 3, { align: "right" });
    y += 12; line(y); y += 14;

    // title
    doc.setTextColor.apply(doc, ink);
    doc.setFont("times", "normal");
    doc.setFontSize(20);
    doc.text(t("est.title"), x, y);
    y += 8;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor.apply(doc, stone);
    doc.text(t("est.subtitle"), x, y);
    y += 14;

    // client block
    function pair(label, value, yy) {
      doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor.apply(doc, stone);
      doc.text(String(label).toUpperCase(), x, yy);
      doc.setFont("times", "normal"); doc.setFontSize(12); doc.setTextColor.apply(doc, ink);
      doc.text(String(value || "—"), x, yy + 6);
    }
    var typeLabel = t("form.type." + data.type) || data.type;
    pair(t("form.name"), data.name, y);
    pair(t("form.location"), data.location, y + 18);
    var xr = W / 2 + 6;
    doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor.apply(doc, stone);
    doc.text(t("form.type").toUpperCase(), xr, y);
    doc.setFont("times", "normal"); doc.setFontSize(12); doc.setTextColor.apply(doc, ink);
    doc.text(typeLabel, xr, y + 6);
    doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor.apply(doc, stone);
    doc.text(t("form.area").toUpperCase(), xr, y + 18);
    doc.setFont("times", "normal"); doc.setFontSize(12); doc.setTextColor.apply(doc, ink);
    doc.text(data.area + " m²", xr, y + 24);
    y += 34; line(y); y += 12;

    // estimate table
    doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor.apply(doc, sage);
    doc.text(t("offer.title").toUpperCase(), x, y);
    y += 9;
    data.estimates.forEach(function (m) {
      doc.setFont("times", "normal"); doc.setFontSize(13); doc.setTextColor.apply(doc, ink);
      doc.text(m.name, x, y);
      doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor.apply(doc, stone);
      doc.text(m.tier + "  ·  " + CUR + fmt(m.rate) + " " + t("offer.perM2"), x, y + 5);
      doc.setFont("times", "normal"); doc.setFontSize(15); doc.setTextColor.apply(doc, ink);
      doc.text(CUR + " " + fmt(m.total), W - M, y + 1, { align: "right" });
      y += 14; line(y); y += 8;
    });

    y += 4;
    doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor.apply(doc, stone);
    var disc = doc.splitTextToSize(t("offer.disclaimer"), W - 2 * M);
    doc.text(disc, x, y);

    // footer
    doc.setFontSize(7.5); doc.setTextColor.apply(doc, stone);
    doc.text("© " + FIORI.config.brand.founded + "–2026 " + FIORI.config.brand.full + "   ·   " +
      FIORI.config.contact.email + "   ·   " + FIORI.config.contact.phone, x, 285);

    return doc;
  }

  /* ---- Boot -------------------------------------------------- */
  FIORI.initEstimate = function () {
    var host = document.querySelector("[data-estimate]");
    if (!host || host.dataset.built === "1") return;
    host.dataset.built = "1";

    host.innerHTML =
      '<div class="estimate" data-estimate-ui>' +
        "<div>" + formHTML() + "</div>" +
        "<div>" + offerHTML() + "</div>" +
      "</div>" + doneHTML();

    FIORI.i18n.apply(host);

    var form = host.querySelector(".estimate-form");
    var offer = host.querySelector("[data-offer]");
    var ui = host.querySelector("[data-estimate-ui]");
    var done = host.querySelector("[data-done]");
    var lastDoc = null, lastName = "offer";

    function refreshOffer() {
      var area = parseFloat(form.elements["area"].value);
      var has = !isNaN(area) && area > 0;
      offer.classList.toggle("is-empty", !has);
      var results = compute(has ? area : 0);
      results.forEach(function (r) {
        var row = offer.querySelector('[data-model="' + r.id + '"] [data-model-total]');
        if (row) {
          row.innerHTML = has
            ? '<span class="cur">' + CUR + '</span>' + fmt(r.total)
            : '<span class="cur">' + CUR + '</span>—';
        }
      });
    }

    form.elements["area"].addEventListener("input", refreshOffer);

    // clear a field error as the user corrects it
    form.addEventListener("input", function (e) {
      var wrap = e.target.closest("[data-field]");
      if (wrap && wrap.classList.contains("is-invalid")) {
        wrap.classList.remove("is-invalid");
        var err = wrap.querySelector("[data-error]");
        if (err) err.textContent = "";
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) {
        var bad = form.querySelector(".is-invalid");
        if (bad) bad.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      var data = collect(form);

      // 1) assemble payload for the studio database (stub)
      var payload = Object.assign({}, data);
      if (FIORI.config.estimateEndpoint) {
        try {
          fetch(FIORI.config.estimateEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }).catch(function () {});
        } catch (err) {}
      }
      console.info("[Studio Fiori] estimate payload →", payload);

      // 2) generate + download the PDF offer
      lastName = "Studio_Fiori_Offer_" + data.name.replace(/[^\w]+/g, "_");
      lastDoc = buildPDF(data);
      if (lastDoc) lastDoc.save(lastName + ".pdf");

      // 3) confirmation
      ui.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    host.querySelector("[data-download]").addEventListener("click", function () {
      if (lastDoc) lastDoc.save(lastName + ".pdf");
    });
    host.querySelector("[data-again]").addEventListener("click", function () {
      form.reset();
      refreshOffer();
      done.hidden = true;
      ui.hidden = false;
      ui.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    // keep bilingual bits in sync
    document.addEventListener("fiori:langchange", function () {
      FIORI.i18n.apply(host);
      offer.querySelectorAll("[data-model]").forEach(function (row) {
        var id = row.getAttribute("data-model");
        var m = models().filter(function (x) { return x.id === id; })[0];
        var nameEl = row.querySelector("[data-model-name]");
        if (m && nameEl) nameEl.textContent = FIORI.i18n.pick(m.name);
        var rateEl = row.querySelector(".offer__model-rate");
        if (m && rateEl) rateEl.textContent = CUR + fmt(m.rate) + " " + t("offer.perM2");
      });
      refreshOffer();
    });

    refreshOffer();
  };
})();
