/* ============================================================
   DUFTFINDER – OFFIZIELLE DUFTFAMILIEN & NOTENGRUPPEN
   ============================================================
   Grundlage für Frage 2 und 3 (Duftrichtung) und Frage 4 (Duftnoten).

   1) DUFTFAMILIEN (Gesamtcharakter)
      Quelle: Olfazeta Product Catalogue (PDF, Dokumentdatum
      06.08.2026; Datei Chogan\Kataloge\OLafzeta.pdf).
      Legende S. 11: 7 Duftfamilien (Citrus, Floral, Fougère, Chypre,
      Woody, Oriental, Leather) und 4 Facetten (Fruity, Musky, Spicy,
      Aromatic). Je Duft stehen in der Spalte „Olfactory Family“ ein bis
      drei Symbole. Ausgelesen am 10.10.2026 per Bildvergleich mit den
      Legendensymbolen und Sichtkontrolle; Seitenzahl je Duft unter „s“.
      Die Reihenfolge entspricht der Reihenfolge im Katalog. Der Katalog
      gewichtet die Symbole nicht – der Duftfinder auch nicht.
      Die Bezeichnungen sind 1:1 übersetzt; es werden keine Familien
      zusammengelegt oder umgedeutet.
      Volt und Amphera stehen nicht im Katalog. Für beide gelten nur
      Begriffe, die die offizielle Chogan-Produktbeschreibung wörtlich
      nennt (Quelle: Screenshots in _material/quellen/).

   2) NOTENGRUPPEN (Frage 4)
      Eine Gruppe fasst nur Schreibweisen DERSELBEN Note zusammen
      (italienisch/deutsch, Qualitätsbezeichnungen wie „Bourbon“).
      Keine Ableitung aus Ähnlichkeiten. Mehrdeutige Angaben (z. B.
      „Moos“, „Muschio vegetale“, „Muschio di Quercia“ = Eichenmoos)
      gehören bewusst zu keiner Gruppe.
   ============================================================ */

const DUFTFINDER_FAMILIEN = [
  { id: "zitrisch",     label: "zitrisch-frisch",            katalog: "Citrus family",       art: "Familie", beispiele: "Bergamotte, Zitrone, Orange, Grapefruit, Mandarine, Neroli" },
  { id: "blumig",       label: "blumig",                     katalog: "Floral family",       art: "Familie", beispiele: "Jasmin, Rose, Maiglöckchen, Tuberose" },
  { id: "fougere",      label: "Fougère (aromatisch-klassisch)", katalog: "Fougère family",  art: "Familie", beispiele: "Lavendel, Geranie, Vetiver, Eichenmoos" },
  { id: "chypre",       label: "Chypre (herb-elegant)",      katalog: "Chypre family",       art: "Familie", beispiele: "Eichenmoos, Labdanum, Patschuli, Bergamotte" },
  { id: "holzig",       label: "holzig",                     katalog: "Woody family",        art: "Familie", beispiele: "Zeder, Sandelholz, Kiefer, Patschuli, Vetiver" },
  { id: "orientalisch", label: "orientalisch (Amber)",       katalog: "Oriental family",     art: "Familie", beispiele: "Myrrhe, Weihrauch, Vanille, Gewürze, Amber" },
  { id: "leder",        label: "Leder",                      katalog: "Leather family",      art: "Familie", beispiele: "Leder, Birke, Tabak, rauchige Hölzer" },
  { id: "fruchtig",     label: "fruchtig",                   katalog: "Fruity fragrances",   art: "Facette", beispiele: "" },
  { id: "moschus",      label: "moschusartig",               katalog: "Musky fragrances",    art: "Facette", beispiele: "" },
  { id: "wuerzig",      label: "würzig",                     katalog: "Spicy fragrances",    art: "Facette", beispiele: "" },
  { id: "aromatisch",   label: "aromatisch",                 katalog: "Aromatic fragrances", art: "Facette", beispiele: "" }
];

// k = Familien/Facetten in Katalog-Reihenfolge, s = Katalogseite
const DUFTFINDER_FAMILIEN_JE_DUFT = {
  "006W": { k: ["orientalisch", "wuerzig"], s: 21 },
  "007W": { k: ["blumig", "fruchtig"], s: 21 },
  "010W": { k: ["orientalisch", "holzig"], s: 21 },
  "011W": { k: ["blumig", "fruchtig"], s: 21 },
  "014W": { k: ["orientalisch", "blumig"], s: 21 },
  "019W": { k: ["blumig", "fruchtig"], s: 21 },
  "023W": { k: ["orientalisch"], s: 21 },
  "024W": { k: ["blumig"], s: 21 },
  "025W": { k: ["blumig", "holzig", "moschus"], s: 21 },
  "026W": { k: ["blumig", "orientalisch"], s: 22 },
  "027W": { k: ["orientalisch", "blumig"], s: 22 },
  "028W": { k: ["orientalisch"], s: 22 },
  "029W": { k: ["blumig"], s: 22 },
  "039W": { k: ["chypre", "fruchtig"], s: 22 },
  "040W": { k: ["orientalisch"], s: 22 },
  "042W": { k: ["blumig", "fruchtig"], s: 22 },
  "047W": { k: ["orientalisch", "blumig"], s: 22 },
  "049W": { k: ["blumig"], s: 22 },
  "051W": { k: ["orientalisch", "blumig"], s: 22 },
  "053W": { k: ["blumig", "holzig", "moschus"], s: 22 },
  "055W": { k: ["orientalisch"], s: 22 },
  "056W": { k: ["orientalisch", "blumig"], s: 23 },
  "057W": { k: ["blumig", "holzig", "moschus"], s: 23 },
  "064W": { k: ["orientalisch", "blumig"], s: 23 },
  "067W": { k: ["orientalisch", "blumig"], s: 23 },
  "070W": { k: ["orientalisch", "blumig"], s: 23 },
  "071W": { k: ["blumig"], s: 23 },
  "076W": { k: ["blumig"], s: 23 },
  "080W": { k: ["chypre", "fruchtig"], s: 23 },
  "081W": { k: ["orientalisch", "blumig"], s: 23 },
  "082W": { k: ["blumig", "fruchtig"], s: 23 },
  "085W": { k: ["chypre", "blumig"], s: 23 },
  "089W": { k: ["chypre", "fruchtig"], s: 23 },
  "090W": { k: ["orientalisch"], s: 24 },
  "093W": { k: ["chypre", "fruchtig"], s: 24 },
  "096W": { k: ["blumig"], s: 24 },
  "097W": { k: ["orientalisch", "blumig"], s: 24 },
  "098W": { k: ["blumig", "holzig", "moschus"], s: 24 },
  "115W": { k: ["chypre", "blumig"], s: 24 },
  "116W": { k: ["orientalisch", "blumig"], s: 24 },
  "119W": { k: ["chypre", "blumig"], s: 24 },
  "120W": { k: ["orientalisch"], s: 24 },
  "121W": { k: ["orientalisch", "blumig"], s: 24 },
  "122W": { k: ["orientalisch", "fougere"], s: 24 },
  "131W": { k: ["orientalisch", "blumig"], s: 24 },
  "132W": { k: ["orientalisch", "blumig"], s: 25 },
  "133W": { k: ["orientalisch", "blumig"], s: 25 },
  "145W": { k: ["orientalisch"], s: 25 },
  "148W": { k: ["aromatisch"], s: 25 },
  "151W": { k: ["orientalisch", "blumig"], s: 25 },
  "153W": { k: ["blumig"], s: 25 },
  "154W": { k: ["blumig", "holzig"], s: 25 },
  "156W": { k: ["blumig", "fruchtig"], s: 25 },
  "158W": { k: ["blumig"], s: 25 },
  "159W": { k: ["blumig", "fruchtig"], s: 25 },
  "161W": { k: ["orientalisch", "blumig"], s: 25 },
  "163W": { k: ["blumig", "fruchtig"], s: 25 },
  "001M": { k: ["holzig"], s: 26 },
  "002M": { k: ["aromatisch"], s: 26 },
  "003M": { k: ["aromatisch", "fougere"], s: 26 },
  "004M": { k: ["holzig", "wuerzig"], s: 26 },
  "012M": { k: ["zitrisch", "aromatisch"], s: 26 },
  "015M": { k: ["orientalisch", "holzig"], s: 26 },
  "016M": { k: ["orientalisch", "fougere"], s: 26 },
  "018M": { k: ["holzig", "blumig", "moschus"], s: 26 },
  "020M": { k: ["holzig", "wuerzig"], s: 26 },
  "021M": { k: ["zitrisch", "aromatisch"], s: 26 },
  "022M": { k: ["holzig", "wuerzig"], s: 27 },
  "030M": { k: ["orientalisch", "holzig"], s: 27 },
  "031M": { k: ["holzig", "wuerzig"], s: 27 },
  "032M": { k: ["holzig", "wuerzig"], s: 27 },
  "033M": { k: ["orientalisch", "wuerzig"], s: 27 },
  "037M": { k: ["orientalisch", "holzig"], s: 27 },
  "038M": { k: ["holzig", "aromatisch"], s: 27 },
  "048M": { k: ["orientalisch", "holzig"], s: 27 },
  "052M": { k: ["holzig", "aromatisch"], s: 27 },
  "060M": { k: ["holzig", "blumig", "moschus"], s: 27 },
  "061M": { k: ["holzig"], s: 28 },
  "062M": { k: ["holzig", "aromatisch"], s: 28 },
  "066M": { k: ["orientalisch", "holzig"], s: 28 },
  "068M": { k: ["chypre", "fruchtig"], s: 28 },
  "069M": { k: ["aromatisch"], s: 28 },
  "078M": { k: ["orientalisch", "holzig"], s: 28 },
  "079M": { k: ["aromatisch"], s: 28 },
  "084M": { k: ["aromatisch", "fougere"], s: 28 },
  "086M": { k: ["aromatisch", "fougere"], s: 28 },
  "087M": { k: ["holzig", "wuerzig"], s: 28 },
  "088M": { k: ["orientalisch", "blumig"], s: 28 },
  "091M": { k: ["zitrisch", "aromatisch"], s: 28 },
  "094M": { k: ["aromatisch", "fougere"], s: 29 },
  "108M": { k: ["holzig", "blumig", "moschus"], s: 29 },
  "113M": { k: ["zitrisch", "aromatisch"], s: 29 },
  "136M": { k: ["holzig", "blumig", "moschus"], s: 29 },
  "140M": { k: ["aromatisch", "fougere"], s: 29 },
  "147M": { k: ["holzig", "aromatisch"], s: 29 },
  "150M": { k: ["aromatisch"], s: 29 },
  "152M": { k: ["holzig", "aromatisch"], s: 29 },
  "157M": { k: ["aromatisch", "wuerzig"], s: 29 },
  "160M": { k: ["chypre"], s: 29 },
  "162M": { k: ["orientalisch"], s: 29 },
  "164M": { k: ["orientalisch", "holzig"], s: 29 },
  "044U": { k: ["aromatisch"], s: 30 },
  "054U": { k: ["orientalisch", "blumig"], s: 30 },
  "072U": { k: ["orientalisch", "holzig"], s: 30 },
  "073U": { k: ["orientalisch", "holzig"], s: 30 },
  "099U": { k: ["zitrisch", "aromatisch"], s: 30 },
  "100U": { k: ["blumig", "holzig", "moschus"], s: 30 },
  "105U": { k: ["orientalisch"], s: 30 },
  "110U": { k: ["chypre", "fruchtig"], s: 30 },
  "114U": { k: ["orientalisch", "holzig"], s: 30 },
  "135U": { k: ["moschus"], s: 30 },
  "142U": { k: ["leder"], s: 31 },
  "155U": { k: ["zitrisch", "aromatisch"], s: 31 },
  "74M": { k: ["holzig", "aromatisch"], s: 33 },
  "75M": { k: ["orientalisch", "fougere"], s: 33 },
  "101U": { k: ["orientalisch"], s: 33 },
  "102U": { k: ["orientalisch", "holzig"], s: 33 },
  "106U": { k: ["leder"], s: 33 },
  "109W": { k: ["orientalisch", "blumig"], s: 33 },
  "111U": { k: ["orientalisch", "blumig"], s: 33 },
  "112U": { k: ["zitrisch", "aromatisch"], s: 33 },
  "117U": { k: ["orientalisch", "wuerzig"], s: 33 },
  "118U": { k: ["orientalisch", "blumig"], s: 33 },
  "123W": { k: ["blumig", "fruchtig"], s: 34 },
  "124U": { k: ["orientalisch"], s: 34 },
  "125U": { k: ["zitrisch"], s: 34 },
  "126U": { k: ["orientalisch", "blumig"], s: 34 },
  "127U": { k: ["orientalisch", "holzig"], s: 34 },
  "128U": { k: ["orientalisch"], s: 34 },
  "129U": { k: ["orientalisch"], s: 34 },
  "130U": { k: ["aromatisch"], s: 34 },
  "134U": { k: ["orientalisch"], s: 34 },
  "137U": { k: ["zitrisch"], s: 34 },
  "138U": { k: ["holzig"], s: 34 },
  "139U": { k: ["orientalisch", "blumig"], s: 34 },
  "141U": { k: ["orientalisch", "holzig"], s: 35 },
  "143U": { k: ["holzig"], s: 35 },
  "144U": { k: ["orientalisch"], s: 35 },
  "146U": { k: ["blumig"], s: 35 },
  "045B": { k: ["blumig", "holzig", "moschus"], s: 37 },
  "058B": { k: ["blumig", "fruchtig"], s: 37 },
  "059B": { k: ["blumig"], s: 37 },
  "LOVE22": { k: ["orientalisch", "blumig"], s: 38 },
  "LOVE24": { k: ["blumig", "orientalisch"], s: 38 },
  "LOVE25": { k: ["orientalisch"], s: 38 },
  "EVENT23M": { k: ["orientalisch", "holzig", "wuerzig"], s: 38 },
  "EVENT23W": { k: ["orientalisch", "holzig", "fruchtig"], s: 38 },
  "MULTIVERSE": { k: ["wuerzig", "orientalisch"], s: 38 },
  "ASTRAL24": { k: ["fruchtig", "blumig"], s: 38 },
  "NADIR": { k: ["zitrisch", "orientalisch"], s: 38 },
  "IMPERATRIX": { k: ["fruchtig"], s: 38 },
  // ---- nicht im Katalog: nur wörtliche Begriffe der offiziellen Produktbeschreibung ----
  "VOLT":    { k: ["aromatisch", "wuerzig"], beschreibung: "„Aromatische und würzige Nuancen sorgen für eine tiefe, umhüllende Sillage.“ (Chogan-Produktseite Volt)" },
  "AMPHERA": { k: ["blumig", "orientalisch"], beschreibung: "„Die facettenreiche Duftkomposition vereint florale, orientalische und Gourmand-Akzente …“ (Chogan-Produktseite Amphera); „Gourmand“ ist keine Katalogkategorie und wird nicht gewertet." }
};

const DUFTFINDER_NOTEN_GRUPPEN = [
  { id: "vanille",   label: "Vanille",   namen: ["Vaniglia", "Vaniglia Bourbon", "Assoluta di Vaniglia", "Caviale di Vaniglia", "Vanille", "Bourbonvanille", "Vanille Absolue"] },
  { id: "moschus",   label: "Moschus",   namen: ["Muschio", "Muschio bianco", "Moschus", "Weißer Moschus", "Serenolide"] },
  { id: "patschuli", label: "Patschuli", namen: ["Patchouli", "Patschuli"] },
  { id: "oud",       label: "Oud",       namen: ["Legno di Agar (Oud)"] },
  { id: "leder",     label: "Leder",     namen: ["Cuoio", "Pelle", "Pelle Scamosciata", "Leder"] },
  { id: "weihrauch", label: "Weihrauch", namen: ["Incenso", "Olibano", "Weihrauch"] },
  { id: "zimt",      label: "Zimt",      namen: ["Cannella", "Zimt"] },
  { id: "lavendel",  label: "Lavendel",  namen: ["Lavanda", "Lavendel"] },
  { id: "rose",      label: "Rose",      namen: ["Rosa", "Rosa Bulgara", "Rosa Taif", "Rosa di Damasco", "Rose"] },
  { id: "kokos",     label: "Kokos",     namen: ["Cocco", "Polvere di cocco", "Coconut Powder", "Kokosnuss"] }
];

// ---- Familien an die Duftdaten hängen (für Auswertung und Anzeige) ----
(function () {
  if (typeof DUFTFINDER_DUEFTE === "undefined") return;
  var lab = {};
  DUFTFINDER_FAMILIEN.forEach(function (f) { lab[f.id] = f.label; });
  DUFTFINDER_DUEFTE.forEach(function (d) {
    var e = DUFTFINDER_FAMILIEN_JE_DUFT[d.duftcode];
    if (!e) { d.familien = []; d.duftfamilie = ""; d.familien_quelle = ""; return; }
    d.familien = e.k.slice();
    d.duftfamilie = e.k.map(function (k) { return lab[k]; }).join(" · ");
    d.familien_quelle = e.s ? "Duftfamilie laut Olfazeta-Katalog (S. " + e.s + ")"
                            : "Duftrichtung laut Chogan-Produktbeschreibung";
  });
})();
