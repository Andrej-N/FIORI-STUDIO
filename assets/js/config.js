/* ============================================================
   Studio Fiori — Site configuration
   Single place to edit business facts, contact details and the
   commercial rates that drive the Get-Estimate calculator.
   ============================================================ */

window.FIORI = window.FIORI || {};

FIORI.config = {
  brand: {
    name: "Fiori",
    full: "Studio Fiori",
    sub: "Studio",
    founded: 2020,
  },

  contact: {
    email: "studio@studiofiori.com",
    phone: "+381 11 000 0000",
    address: "Belgrade, Serbia",
    instagram: "https://instagram.com/",
    pinterest: "https://pinterest.com/",
    x: "https://x.com/",
  },

  /* ----------------------------------------------------------
     COLLABORATION MODELS  →  drive the estimate calculator.
     Estimate logic is simply: rate (EUR / m²) × area (m²).
     >>> EDIT THESE PLACEHOLDER RATES <<<
     ---------------------------------------------------------- */
  models: [
    {
      id: "design",
      tier: "Model 01",
      name: { en: "Design", sr: "Dizajn" },
      rate: 40, // EUR per m²  — PLACEHOLDER
      desc: {
        en: "The complete interior design project — concept, layout, material and lighting scheme, ready for you to build.",
        sr: "Kompletan projekat enterijera — koncept, raspored, šema materijala i osvetljenja, spremno za realizaciju.",
      },
      phases: {
        en: ["Brief & concept", "Space planning", "Material & lighting scheme", "Design presentation"],
        sr: ["Brief i koncept", "Organizacija prostora", "Šema materijala i osvetljenja", "Prezentacija dizajna"],
      },
    },
    {
      id: "design-prep",
      tier: "Model 02",
      name: { en: "Design + Preparation", sr: "Dizajn + Priprema" },
      rate: 75, // EUR per m²  — PLACEHOLDER
      desc: {
        en: "Design plus detailed technical documentation, specifications and tender preparation for a precise execution.",
        sr: "Dizajn uz detaljnu tehničku dokumentaciju, specifikacije i pripremu za izvođenje radova.",
      },
      phases: {
        en: ["Everything in Design", "Technical documentation", "Specifications & schedules", "Tender preparation"],
        sr: ["Sve iz modela Dizajn", "Tehnička dokumentacija", "Specifikacije i popisi", "Priprema tendera"],
      },
    },
    {
      id: "turnkey",
      tier: "Model 03",
      name: { en: "Turnkey", sr: "Ključ u ruke" },
      rate: 120, // EUR per m²  — PLACEHOLDER
      desc: {
        en: "Full project management from first concept to the final styled space — delivered turnkey.",
        sr: "Potpuno vođenje projekta od prve ideje do finalno uređenog prostora — po principu ključ u ruke.",
      },
      phases: {
        en: ["Everything in Design + Preparation", "Contractor coordination", "Procurement & site supervision", "Styling & handover"],
        sr: ["Sve iz modela Dizajn + Priprema", "Koordinacija izvođača", "Nabavka i nadzor gradilišta", "Styling i primopredaja"],
      },
    },
  ],

  currency: "€",

  /* Where the estimate payload would be sent in production.
     Left as a stub — the front end assembles the JSON and, for now,
     logs it and generates the client-side PDF. */
  estimateEndpoint: null, // e.g. "https://api.studiofiori.com/estimates"
};
