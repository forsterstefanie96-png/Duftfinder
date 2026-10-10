/* ============================================================
   SF VIVERE – ERGÄNZUNG ZUR DUFTDATENBANK (Volt, Amphera)
   ============================================================
   Diese Datei ergänzt Düfte, die (noch) nicht in data/duefte.js
   stehen. data/duefte.js selbst bleibt byteidentisch zur Sicherung.
   Am Ende dieser Datei werden die Einträge OHNE DUPLIKATE (Abgleich
   über den Duftcode) an DUFTFINDER_DUEFTE angehängt – genauso, als
   stünden sie am Ende von data/duefte.js. Dadurch erscheinen sie
   (seit 10.10.2026) auch im Duftfinder. Fragen (config/fragen.js)
   und Auswertung (js/scoring.js) sind unverändert.
   Voraussetzung: Diese Datei wird direkt NACH data/duefte.js und
   VOR js/app.js geladen (duftfinder.html, index.html).

   Produktdaten (Name, Zielgruppe, Duftnoten, Beschreibung, Code,
   Shop-Link): Original-Screenshots der Chogan-Produktseiten (von
   Stefanie, 09.10.2026), abgelegt in _material/quellen/.

   Seit 10.10.2026 (Duftfinder Version 3) zählen für die Auswertung nur
   noch die offiziellen Duftfamilien (config/duftfamilien.js – für Volt
   und Amphera wörtlich aus der Produktbeschreibung) und die geprüften
   Duftnoten. Die Felder frisch … orientalisch, intensitaet und anlaesse
   werden nicht mehr verwendet und nicht angezeigt.

   Duftfinder-Merkmale (frisch … orientalisch, intensitaet, anlaesse):
   wie bei allen übrigen Einträgen in data/duefte.js aus den belegten
   Duftnoten ABGELEITET (nicht vom Hersteller angegeben):
   - Flags nach der dokumentierten Zuordnungslogik, ungeklärte Noten
     nach dem Muster der bestehenden Datenbank (z. B. Kokos → fruchtig
     in 8/8 Einträgen, Leder → orientalisch in 15/15, Weihrauch →
     orientalisch in 8/8).
   - intensitaet "intensiv": Herstellerbeschreibung nennt beide Düfte
     ausdrücklich „intensiv“.
   - anlaesse: wie bei allen 115 als "intensiv" eingestuften Einträgen
     der Datenbank ["abend", "besondere_anlaesse"].
   - bildpfad bleibt leer: Volt/Amphera haben den Luxury-Flakon, nicht
     den Standard-70-ml-Flakon → im Ergebnis neutrales Namensfeld.
   anzeigen:false blendet einen Duft in den Geschichten aus;
   aktiv:false nimmt ihn aus dem Duftfinder.
   ============================================================ */

const SF_DUEFTE_ERGAENZUNG = [
  {
    // QUELLENBELEGT: Chogan-Produktseite „Volt – Luxury Herrenparfüm mit
    // 30% …“, Cod. VOLT, CPNP-Referenz 6100714 (Stefanies Screenshots,
    // 09.10.2026). Noten in Reihenfolge und Schreibweise der Produktseite.
    // Shop-Link: Produkt-ID 16196 von Stefanie (09.10.2026); Erreichbarkeit
    // von hier aus nicht prüfbar → GEGENPRÜFUNG OFFEN (nur der Link).
    duftcode: "VOLT",
    produktname: "Volt",
    zielgruppe: "Herren",
    duftfamilie: "",
    kurzbeschreibung: "Laut Hersteller intensiv und magnetisch – aromatische und würzige Nuancen mit einer tiefen, umhüllenden Sillage.",
    kopfnoten: ["Bergamotte", "Coconut Powder", "Heliotrop", "Kardamom", "Moschus", "Vanille"],
    herznoten: ["Geranie", "Jasmin", "Lavendel", "Leder", "Vanille"],
    basisnoten: ["Ambra", "Benzoeharz", "Guajakholz", "Kokosnuss", "Lactone", "Moos", "Moschus", "Palo Santo", "Patschuli", "Perubalsam", "Vanille Absolue", "Vetiver", "Weißer Moschus"],
    noten_hinweis: "Duftnoten laut Chogan-Produktseite",
    referral_link: "https://www.chogangroupspa.com/product_referral/16196/STEA8D764",
    status: "QUELLENBELEGT",
    anzeigen: true,
    // ---- Duftfinder-Felder (Merkmale abgeleitet, siehe Kopf) ----
    id: "duft-volt",
    quelle: "Chogan-Produktseite (Screenshots Stefanie 09.10.2026, Cod. VOLT, CPNP 6100714) — QUELLENBELEGT; Merkmale abgeleitet",
    frisch: true,        // Bergamotte
    blumig: true,        // Jasmin, Geranie, Heliotrop
    fruchtig: true,      // Coconut Powder, Kokosnuss (Datenbank-Muster)
    warm: true,          // Vanille, Ambra, Moschus, Benzoeharz, Perubalsam
    holzig: true,        // Guajakholz, Palo Santo, Patschuli, Vetiver
    wuerzig: true,       // Kardamom
    orientalisch: true,  // Leder + Ambra + Benzoeharz/Perubalsam (Datenbank-Muster)
    intensitaet: "intensiv",
    anlaesse: ["abend", "besondere_anlaesse"],
    ausschlussmerkmale: [],
    bildpfad: "",
    geprueft: true,
    aktiv: true,
    letzte_pruefung: "2026-10-10"
  },
  {
    // QUELLENBELEGT: Chogan-Produktseite „Amphera – Luxury Damenparfüm mit
    // 30% Essenz“, 50 mL, CPNP-Referenz 6100724 (Stefanies Screenshots,
    // 09.10.2026). Noten in Reihenfolge und Schreibweise der Produktseite.
    // Einzige Korrektur: Tippfehler „Ddunkle Schokolade“ → „Dunkle Schokolade“.
    // Shop-Link: Produkt-ID 16201 von Stefanie (09.10.2026); Erreichbarkeit
    // von hier aus nicht prüfbar → GEGENPRÜFUNG OFFEN (nur der Link).
    duftcode: "AMPHERA",
    produktname: "Amphera",
    zielgruppe: "Damen",
    duftfamilie: "",
    kurzbeschreibung: "Laut Hersteller raffiniert und umhüllend – zieht Aufmerksamkeit auf sich und hinterlässt Eindruck, mit floralen, orientalischen und Gourmand-Akzenten.",
    kopfnoten: ["Bergamotte", "Birne", "Blutorange", "Gardenie", "Jasmin", "Kaffee", "Mandarinorange", "Mandel", "Neroli", "schwarze Johannisbeere", "Trüffel", "Ylang-Ylang", "Zitrone"],
    herznoten: ["fruchtige Noten", "Gardenie", "Gewürze", "Honig", "Iris", "Jasmin", "Lotus", "Moos", "Neroli-Essenz", "Orangenblüte", "Pfirsich", "Rose", "Tuberose", "wilde Orchidee", "Ylang-Ylang"],
    basisnoten: ["Ambra", "Ambrofix", "Bienenwachs", "Bourbonvanille", "Dunkle Schokolade", "Kakaofrucht", "Karamell", "Kaschmirholz", "Lakritz", "Moschus", "Patschuli", "Praline", "Sandelholz", "Serenolide", "Tonkabohne", "Vanille", "Vetiver", "Weihrauch", "Zimt", "Zitronatzitrone"],
    noten_hinweis: "Duftnoten laut Chogan-Produktseite",
    referral_link: "https://www.chogangroupspa.com/product_referral/16201/STEA8D764",
    status: "QUELLENBELEGT",
    anzeigen: true,
    // ---- Duftfinder-Felder (Merkmale abgeleitet, siehe Kopf) ----
    id: "duft-amphera",
    quelle: "Chogan-Produktseite (Screenshots Stefanie 09.10.2026, CPNP 6100724) — QUELLENBELEGT; Code AMPHERA laut Storybook-Material (auf den Screenshots nicht sichtbar); Merkmale abgeleitet",
    frisch: true,        // Bergamotte, Zitrone, Mandarinorange, Blutorange
    blumig: true,        // Jasmin, Rose, Gardenie, Tuberose, Orangenblüte …
    fruchtig: true,      // Birne, Pfirsich, schwarze Johannisbeere
    warm: true,          // Vanille, Ambra, Moschus, Tonkabohne
    holzig: true,        // Sandelholz, Kaschmirholz, Patschuli, Vetiver
    wuerzig: true,       // Gewürze, Zimt
    orientalisch: true,  // Weihrauch + Ambra (Datenbank-Muster)
    intensitaet: "intensiv",
    anlaesse: ["abend", "besondere_anlaesse"],
    ausschlussmerkmale: [],
    bildpfad: "",
    geprueft: true,
    aktiv: true,
    letzte_pruefung: "2026-10-10"
  }
];

// ---- In die Duftfinder-Datenbank übernehmen (ohne Duplikate) ----
(function () {
  if (typeof DUFTFINDER_DUEFTE === "undefined" || !Array.isArray(DUFTFINDER_DUEFTE)) return;
  SF_DUEFTE_ERGAENZUNG.forEach(function (e) {
    var vorhanden = DUFTFINDER_DUEFTE.some(function (d) { return d.duftcode === e.duftcode; });
    if (!vorhanden) DUFTFINDER_DUEFTE.push(e);
  });
})();
