/* ============================================================
   SF VIVERE – SEITEN-EINSTELLUNGEN
   ============================================================
   Hier stehen alle Schalter, die du ohne Programmierkenntnisse
   ändern kannst. Nach einer Änderung Datei speichern und die
   Seite im Browser neu laden.

   Grundregel: Leere Angaben ("") oder false bedeuten
   "wird auf der Seite NICHT angezeigt". So erscheint nichts,
   was noch nicht bestätigt ist.
   ============================================================ */

const SF_EINSTELLUNGEN = {

  // ---- Kontakt (öffentlich sichtbar) ----
  // Aktueller Kontaktweg: Instagram-Direktnachricht.
  kontakt_instagram_name: "stefanie.foerster82",
  kontakt_instagram_link: "https://ig.me/m/stefanie.foerster82",

  // ---- "digital&einfach" in der Fußzeile ----
  // Leer lassen = nur Text ohne Link. Adresse eintragen = wird verlinkt.
  digital_einfach_link: "",

  // ---- Angebote, die erst nach deiner Bestätigung erscheinen ----
  // true erst setzen, wenn Angebot UND Ablauf feststehen.
  duftkoffer_angebot_aktiv: false,
  proben_angebot_aktiv: false,

  // ---- Rückmeldungen ----
  // Solange hier keine geprüfte Formular-Adresse steht, führen
  // "Duft bewerten" und "Feedback zur Seite geben" zu einer
  // Instagram-Nachricht. Es wird auf der Seite nichts gespeichert.
  formular_adresse_duftbewertung: "",
  formular_adresse_seitenfeedback: "",

  // ---- Team-Bereich: Konditionen ----
  // Nur Angaben aus dem AKTUELLEN offiziellen Vergütungsplan eintragen.
  // Leere Felder werden nicht angezeigt.
  team_konditionen: {
    stand_des_plans: "",        // z. B. "Vergütungsplan Chogan, Stand 01/2026"
    einstieg_kosten: "",        // z. B. Starterpaket und Preis
    provision_eigene_verkaeufe: "",
    weitere_verguetungen: "",
    voraussetzungen: ""
  }
};
