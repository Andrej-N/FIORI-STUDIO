/* ============================================================
   Studio Fiori — Shared partials (nav + footer)
   Rendered once from a single config so every page stays in sync.
   Add a page by giving its <body data-page="..."> a value that
   matches the `active` map below.
   ============================================================ */

window.FIORI = window.FIORI || {};

FIORI.partials = (function () {
  "use strict";

  var cfg = FIORI.config;

  // nav clusters — left of logo, right of logo
  var left = [
    { href: "about.html", key: "nav.about", page: "about" },
    { href: "portfolio.html", key: "nav.portfolio", page: "portfolio" },
    { href: "shop.html", key: "nav.shop", page: "shop" },
  ];
  var right = [
    { href: "services.html", key: "nav.services", page: "services" },
    { href: "blog.html", key: "nav.blog", page: "blog" },
  ];

  // which nav item lights up on which page
  var activeOf = {
    about: "about",
    portfolio: "portfolio",
    project: "portfolio",
    shop: "shop",
    product: "shop",
    services: "services",
    blog: "blog",
    post: "blog",
    estimate: null,
    home: null,
  };

  function linkHTML(item, activePage) {
    var cur = item.page === activePage ? ' aria-current="page"' : "";
    return (
      '<a class="nav__link" href="' + item.href + '"' + cur +
      ' data-i18n="' + item.key + '"></a>'
    );
  }

  function langHTML() {
    return (
      '<span class="lang" role="group" aria-label="Language">' +
      '<button class="lang__btn" type="button" data-lang-btn="en" aria-pressed="true">EN</button>' +
      '<span class="lang__sep" aria-hidden="true">/</span>' +
      '<button class="lang__btn" type="button" data-lang-btn="sr" aria-pressed="false">SR</button>' +
      "</span>"
    );
  }

  // Social icons — inline SVG so no external asset / request is needed.
  var socialIcons = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    pinterest:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.53 2 3.5 5.79 3.5 9.5c0 1.7.9 3.85 2.35 4.53.22.1.34.06.39-.16.04-.16.24-.98.33-1.36a.36.36 0 0 0-.08-.34c-.49-.6-.89-1.7-.89-2.72 0-2.63 1.99-5.17 5.38-5.17 2.93 0 4.98 2 4.98 4.86 0 3.23-1.63 5.47-3.75 5.47-1.17 0-2.05-.97-1.77-2.16.34-1.42 1-2.95 1-3.98 0-.92-.49-1.68-1.51-1.68-1.2 0-2.17 1.24-2.17 2.9 0 1.06.36 1.77.36 1.77s-1.2 5.08-1.42 6.01c-.42 1.79-.06 3.98-.03 4.2.02.13.19.16.26.06.11-.14 1.49-1.85 1.96-3.56.13-.48.76-2.96.76-2.96.38.72 1.48 1.35 2.65 1.35 3.49 0 5.86-3.18 5.86-7.44C20.5 5.16 17.28 2 12.04 2z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2.5h3.3l-7.2 8.24L23.5 21.5h-6.63l-5.2-6.79-5.94 6.79H2.4l7.7-8.8L2 2.5h6.8l4.7 6.2L18.9 2.5zm-1.16 17.02h1.83L8.36 4.38H6.4l11.34 15.14z"/></svg>',
  };

  function socialHTML() {
    var c = cfg.contact;
    function item(url, label, svg) {
      return (
        '<a class="nav__social-link" href="' + (url || "#") + '" ' +
        'target="_blank" rel="noopener" aria-label="' + label + '">' + svg + "</a>"
      );
    }
    return (
      '<span class="nav__social" role="group" aria-label="Social">' +
        item(c.instagram, "Instagram", socialIcons.instagram) +
        item(c.pinterest, "Pinterest", socialIcons.pinterest) +
        item(c.x, "X", socialIcons.x) +
      "</span>"
    );
  }

  function navHTML(activePage) {
    var leftLinks = left.map(function (i) { return linkHTML(i, activePage); }).join("");
    var rightLinks = right.map(function (i) { return linkHTML(i, activePage); }).join("");

    var estimateBtn =
      '<a class="btn" href="estimate.html" data-i18n="nav.estimate"></a>';

    // Mobile drawer = every link in one column
    var drawerLinks = left.concat(right)
      .map(function (i) { return linkHTML(i, activePage); })
      .join("");

    return (
      '<a class="skip-link" href="#main" data-i18n="a11y.skip">Skip to content</a>' +
      '<header class="nav" id="site-nav">' +
        '<div class="wrap nav__inner">' +
          '<button class="nav__toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav-drawer"><span></span></button>' +
          '<nav class="nav__group nav__group--left" aria-label="Primary">' + socialHTML() + leftLinks + "</nav>" +
          '<a class="nav__logo" href="index.html" aria-label="' + cfg.brand.full + ' — home">' +
            '<span class="nav__logo-mark">' + cfg.brand.name + "</span>" +
            '<span class="nav__logo-sub">' + cfg.brand.sub + "</span>" +
          "</a>" +
          '<div class="nav__group nav__group--right">' +
            rightLinks + langHTML() + estimateBtn +
          "</div>" +
        "</div>" +
      "</header>" +
      // Drawer lives OUTSIDE the <header>: the nav's backdrop-filter would
      // otherwise become the containing block for this fixed element and
      // collapse it. As a sibling it positions against the viewport.
      '<div class="nav__drawer" id="nav-drawer">' +
        drawerLinks + estimateBtn + socialHTML() + langHTML() +
      "</div>"
    );
  }

  function footerHTML() {
    var c = cfg.contact;
    return (
      '<footer class="footer">' +
        '<div class="wrap">' +
          '<div class="footer__top">' +
            "<div>" +
              '<div class="footer__brand-mark">' + cfg.brand.name + "</div>" +
              '<div class="footer__brand-sub">' + cfg.brand.sub + "</div>" +
              '<p class="footer__tagline" data-i18n="footer.tagline"></p>' +
            "</div>" +
            '<div class="footer__col">' +
              '<h4 data-i18n="footer.explore"></h4>' +
              "<ul>" +
                '<li><a href="portfolio.html" data-i18n="nav.portfolio"></a></li>' +
                '<li><a href="services.html" data-i18n="nav.services"></a></li>' +
                '<li><a href="shop.html" data-i18n="nav.shop"></a></li>' +
                '<li><a href="blog.html" data-i18n="nav.blog"></a></li>' +
              "</ul>" +
            "</div>" +
            '<div class="footer__col">' +
              '<h4 data-i18n="footer.studio"></h4>' +
              "<ul>" +
                '<li><a href="about.html" data-i18n="nav.about"></a></li>' +
                '<li><a href="estimate.html" data-i18n="nav.estimate"></a></li>' +
                '<li><a href="mailto:' + c.email + '">' + c.email + "</a></li>" +
                '<li><a href="tel:' + c.phone.replace(/\s+/g, "") + '">' + c.phone + "</a></li>" +
              "</ul>" +
            "</div>" +
            '<div class="footer__col">' +
              '<h4 data-i18n="footer.connect"></h4>' +
              "<ul>" +
                '<li><a href="' + c.instagram + '" target="_blank" rel="noopener">Instagram</a></li>' +
                '<li><a href="' + c.pinterest + '" target="_blank" rel="noopener">Pinterest</a></li>' +
                "<li>" + c.address + "</li>" +
              "</ul>" +
            "</div>" +
          "</div>" +
          '<div class="footer__bottom">' +
            "<span>© " + cfg.brand.founded + "–" + "2026 " + cfg.brand.full + ". <span data-i18n=\"footer.rights\"></span></span>" +
            '<a href="#" data-i18n="footer.privacy"></a>' +
          "</div>" +
        "</div>" +
      "</footer>"
    );
  }

  function mount() {
    var page =
      (document.body && document.body.getAttribute("data-page")) || "home";
    var active = activeOf[page] || null;

    var navSlot = document.getElementById("site-header");
    var footSlot = document.getElementById("site-footer");

    if (navSlot) navSlot.innerHTML = navHTML(active);
    else document.body.insertAdjacentHTML("afterbegin", navHTML(active));

    if (footSlot) footSlot.innerHTML = footerHTML();
    else document.body.insertAdjacentHTML("beforeend", footerHTML());
  }

  return { mount: mount };
})();
