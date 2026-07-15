/* ============================================================
   Studio Fiori — Flower line-art
   Each residential project is named after a flower. On hover the
   corresponding botanical line drawing is revealed over the image.
   SVGs use `currentColor` so colour is controlled from CSS.
   ============================================================ */

window.FIORI = window.FIORI || {};

FIORI.flowers = (function () {
  "use strict";

  var s =
    'stroke="currentColor" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"';

  var shapes = {
    /* Peony — layered rounded bloom */
    peony:
      '<g ' + s + '>' +
      '<path d="M60 118 C60 92 60 78 60 60"/>' +
      '<circle cx="60" cy="42" r="7"/>' +
      '<path d="M60 42 C60 26 48 16 34 18 C34 34 46 44 60 42Z"/>' +
      '<path d="M60 42 C60 26 72 16 86 18 C86 34 74 44 60 42Z"/>' +
      '<path d="M60 42 C44 42 32 32 28 18 C42 16 56 26 60 42Z"/>' +
      '<path d="M60 42 C76 42 88 32 92 18 C78 16 64 26 60 42Z"/>' +
      '<path d="M60 42 C60 30 54 22 44 22 C46 34 52 40 60 42Z"/>' +
      '<path d="M60 42 C60 30 66 22 76 22 C74 34 68 40 60 42Z"/>' +
      '<path d="M60 78 C44 78 34 66 32 52 C50 54 62 64 60 78Z"/>' +
      '<path d="M60 74 C76 74 86 62 88 48 C70 50 58 60 60 74Z"/>' +
      '</g>',

    /* Iris — three upright falls */
    iris:
      '<g ' + s + '>' +
      '<path d="M60 118 C60 92 60 74 60 56"/>' +
      '<path d="M60 56 C60 30 60 18 60 12 C50 22 48 40 60 56Z"/>' +
      '<path d="M60 56 C40 44 30 34 26 24 C26 44 40 54 60 56Z"/>' +
      '<path d="M60 56 C80 44 90 34 94 24 C94 44 80 54 60 56Z"/>' +
      '<path d="M60 60 C48 66 40 76 38 88 C54 84 60 74 60 60Z"/>' +
      '<path d="M60 60 C72 66 80 76 82 88 C66 84 60 74 60 60Z"/>' +
      '</g>',

    /* Magnolia — open cupped petals */
    magnolia:
      '<g ' + s + '>' +
      '<path d="M60 118 C60 96 58 84 56 72"/>' +
      '<path d="M60 66 C46 66 34 56 32 40 C50 40 62 50 60 66Z"/>' +
      '<path d="M60 66 C74 66 86 56 88 40 C70 40 58 50 60 66Z"/>' +
      '<path d="M60 62 C56 44 60 28 70 18 C78 34 74 52 60 62Z"/>' +
      '<path d="M60 62 C64 44 60 28 50 18 C42 34 46 52 60 62Z"/>' +
      '<circle cx="60" cy="58" r="4"/>' +
      '</g>',

    /* Jasmine — five pointed petals */
    jasmine:
      '<g ' + s + '>' +
      '<path d="M60 118 C60 96 60 82 60 66"/>' +
      '<path d="M60 66 L60 36"/>' +
      '<path d="M60 40 L74 24 M60 40 L82 42 M60 40 L72 62 M60 40 L48 62 M60 40 L38 42 M60 40 L46 24"/>' +
      '<path d="M60 40 C66 34 72 30 74 24 C68 26 63 32 60 40Z"/>' +
      '<path d="M60 40 C68 40 76 42 82 42 C77 46 68 44 60 40Z"/>' +
      '<path d="M60 40 C64 48 68 56 72 62 C64 60 60 50 60 40Z"/>' +
      '<path d="M60 40 C56 48 52 56 48 62 C56 60 60 50 60 40Z"/>' +
      '<path d="M60 40 C52 40 44 42 38 42 C43 46 52 44 60 40Z"/>' +
      '<circle cx="60" cy="40" r="3"/>' +
      '</g>',

    /* Freesia — stem with a row of trumpet blooms */
    freesia:
      '<g ' + s + '>' +
      '<path d="M46 118 C56 96 66 72 78 30"/>' +
      '<path d="M78 30 C84 22 90 20 96 22 C92 30 86 34 78 30Z"/>' +
      '<path d="M70 46 C77 40 84 40 89 44 C83 50 75 50 70 46Z"/>' +
      '<path d="M62 64 C69 58 77 58 82 62 C76 68 68 68 62 64Z"/>' +
      '<path d="M55 82 C62 76 70 77 75 81 C69 87 60 86 55 82Z"/>' +
      '<path d="M78 30 L70 46 L62 64 L55 82"/>' +
      '</g>',

    /* Willow — bough with hanging leaves */
    willow:
      '<g ' + s + '>' +
      '<path d="M20 20 C46 30 66 46 84 74"/>' +
      '<path d="M34 26 C30 40 28 50 30 62"/>' +
      '<path d="M46 34 C42 50 40 62 42 76"/>' +
      '<path d="M58 44 C54 60 52 74 54 90"/>' +
      '<path d="M70 56 C66 72 64 86 66 100"/>' +
      '<path d="M80 70 C77 84 76 96 78 108"/>' +
      '<path d="M28 28 C34 34 40 34 44 30"/>' +
      '<path d="M40 40 C46 46 52 46 56 42"/>' +
      '<path d="M52 52 C58 58 64 58 68 54"/>' +
      '</g>',
  };

  var fallback =
    '<g ' + s + '>' +
    '<path d="M60 118 C60 92 60 76 60 58"/>' +
    '<circle cx="60" cy="46" r="6"/>' +
    '<path d="M60 46 C48 46 40 38 38 26 C52 26 60 34 60 46Z"/>' +
    '<path d="M60 46 C72 46 80 38 82 26 C68 26 60 34 60 46Z"/>' +
    '<path d="M60 42 C56 30 58 20 66 14 C72 24 70 36 60 42Z"/>' +
    '<path d="M60 42 C64 30 62 20 54 14 C48 24 50 36 60 42Z"/>' +
    '</g>';

  function svg(name) {
    var shape = shapes[name] || fallback;
    return (
      '<svg viewBox="0 0 120 130" role="img" aria-hidden="true" ' +
      'xmlns="http://www.w3.org/2000/svg">' + shape + "</svg>"
    );
  }

  return { svg: svg, shapes: shapes };
})();
