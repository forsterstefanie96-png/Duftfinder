/* ============================================================
   DUFTFINDER – FRAGEN-KONFIGURATION (fünf Fragen, 10.10.2026)
   ============================================================
   Ursprünglicher Quizaufbau mit fünf Fragen. Die Zuordnung der Düfte
   zu Richtung, Wirkung und Anlass steht in config/duftprofile.js,
   die Auswertung in js/scoring.js.

   AUFBAU EINER FRAGE: id, frage, hinweis (optional), mehrfach, optionen
   "keine" und "weiss_nicht" schließen sich mit allen anderen
   Antworten aus (siehe js/app.js).
   ============================================================ */

const DUFTFINDER_FRAGEN = [
  {
    id: "zielgruppe",
    frage: "Für wen suchst du einen Duft?",
    mehrfach: false,
    optionen: [
      { wert: "Damen", text: "Damenduft" },
      { wert: "Unisex", text: "Unisexduft" },
      { wert: "Herren", text: "Herrenduft" },
      { wert: "offen", text: "Ich bin für alles offen" }
    ]
  },
  {
    id: "richtung",
    frage: "Welche Richtung magst du eher?",
    mehrfach: false,
    optionen: [
      { wert: "frisch", text: "Frisch" },
      { wert: "holzig", text: "Holzig" },
      { wert: "blumig", text: "Blumig" },
      { wert: "wuerzig", text: "Würzig" },
      { wert: "fruchtig", text: "Fruchtig" },
      { wert: "orientalisch", text: "Orientalisch" },
      { wert: "warm", text: "Warm" },
      { wert: "unsicher", text: "Noch unsicher" }
    ]
  },
  {
    id: "intensitaet",
    frage: "Wie soll dein Duft wirken?",
    mehrfach: false,
    optionen: [
      { wert: "leicht", text: "Eher leicht und zurückhaltend" },
      { wert: "intensiv", text: "Eher intensiv und präsent" },
      { wert: "ausgewogen", text: "Ausgewogen" },
      { wert: "unsicher", text: "Noch unsicher" }
    ]
  },
  {
    id: "anlass",
    frage: "Wann möchtest du ihn hauptsächlich tragen?",
    mehrfach: false,
    optionen: [
      { wert: "alltag", text: "Im Alltag" },
      { wert: "abend", text: "Am Abend" },
      { wert: "vielseitig", text: "Vielseitig" },
      { wert: "beruf", text: "Im Beruf" },
      { wert: "besondere_anlaesse", text: "Zu besonderen Anlässen" }
    ]
  },
  {
    id: "ausschluss",
    frage: "Gibt es Duftrichtungen, die du lieber vermeiden möchtest?",
    hinweis: "Mehrfachauswahl möglich. Gemeint ist der Gesamtcharakter eines Duftes, nicht einzelne Duftnoten.",
    mehrfach: true,
    optionen: [
      { wert: "frisch", text: "Frisch" },
      { wert: "warm", text: "Warm" },
      { wert: "orientalisch", text: "Orientalisch" },
      { wert: "blumig", text: "Blumig" },
      { wert: "holzig", text: "Holzig" },
      { wert: "fruchtig", text: "Fruchtig" },
      { wert: "wuerzig", text: "Würzig" },
      { wert: "keine", text: "Keine" },
      { wert: "weiss_nicht", text: "Ich weiß es nicht" }
    ]
  }
];
