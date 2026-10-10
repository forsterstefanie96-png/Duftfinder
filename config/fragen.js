/* ============================================================
   DUFTFINDER – FRAGEN-KONFIGURATION (Version 3, 10.10.2026)
   ============================================================
   Vier Fragen. Wirkung (leicht/intensiv) und Anlass sind vorerst
   entfernt, weil die bisherigen Einstufungen nicht belegt sind.

   Frage 2 und 3 verwenden die offiziellen Duftfamilien und Facetten
   des Olfazeta-Katalogs (config/duftfamilien.js) – sie beschreiben
   den GESAMTCHARAKTER eines Duftes.
   Frage 4 betrifft EINZELNE DUFTNOTEN laut geprüfter Duftpyramide.

   AUFBAU EINER FRAGE: id, frage, hinweis (optional), mehrfach, optionen
   Die Optionen für Frage 2–4 werden aus config/duftfamilien.js
   erzeugt, damit Fragen und Daten immer zusammenpassen.
   ============================================================ */

const DUFTFINDER_FRAGEN = [
  {
    id: "zielgruppe",
    frage: "Für wen suchst du einen Duft?",
    mehrfach: false,
    optionen: [
      { wert: "Damen", text: "Damenduft" },
      { wert: "Herren", text: "Herrenduft" },
      { wert: "Unisex", text: "Unisex-Duft" },
      { wert: "offen", text: "Ich bin für alles offen" }
    ]
  },
  {
    id: "richtung",
    frage: "Welche Duftrichtung magst du?",
    hinweis: "Die Richtungen sind die Duftfamilien des Olfazeta-Katalogs. Ein Duft kann zu mehreren gehören.",
    mehrfach: false,
    optionen: DUFTFINDER_FAMILIEN.map(function (f) { return { wert: f.id, text: f.label }; })
      .concat([{ wert: "unsicher", text: "noch unsicher" }])
  },
  {
    id: "ausschluss_richtung",
    frage: "Gibt es Duftrichtungen, die du gar nicht magst?",
    hinweis: "Gemeint ist der Gesamtcharakter: Düfte, die im Katalog zu dieser Duftfamilie gehören, werden nicht vorgeschlagen. Einzelne Noten fragen wir gleich extra ab.",
    mehrfach: true,
    optionen: DUFTFINDER_FAMILIEN.map(function (f) { return { wert: f.id, text: f.label }; })
      .concat([{ wert: "keine", text: "keine" }])
  },
  {
    id: "ausschluss_noten",
    frage: "Gibt es einzelne Duftnoten, die du nicht magst?",
    hinweis: "Düfte, deren Duftpyramide diese Note enthält, werden nicht vorgeschlagen.",
    mehrfach: true,
    optionen: DUFTFINDER_NOTEN_GRUPPEN.map(function (g) { return { wert: g.id, text: g.label }; })
      .concat([{ wert: "keine", text: "keine" }])
  }
];
