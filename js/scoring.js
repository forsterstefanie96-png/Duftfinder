/* ============================================================
   DUFTFINDER – AUSWERTUNG (Version 3, 10.10.2026)
   ============================================================
   Grundlage: offizielle Duftfamilien (config/duftfamilien.js) und
   die geprüften Duftpyramiden (data/duefte.js, duefte-ergaenzung.js).
   Es werden KEINE Noten gezählt und keine Anteile berechnet.

   REGELN
   1. Nur Düfte mit geprueft === true UND aktiv === true.
   2. Zielgruppe: "Unisex-Duft" nur Unisex, "offen" alle, sonst genau
      die gewählte Zielgruppe.
   3. Frage 3 (Duftrichtung nicht gewünscht): Ein Duft fällt weg, wenn
      eine abgewählte Duftfamilie/Facette zu seinen offiziellen
      Familien gehört.
   4. Frage 4 (einzelne Noten nicht gewünscht): Ein Duft fällt weg,
      wenn seine Duftpyramide eine Note der abgewählten Notengruppe
      enthält (gleiche Note, verschiedene Schreibweisen).
   5. Frage 2 (Lieblingsrichtung): Passend ist ein Duft, wenn die
      gewählte Familie/Facette zu seinen offiziellen Familien gehört.
      Bei "noch unsicher" sind alle verbleibenden Düfte passend.
   6. Alle passenden Düfte gelten als GLEICH passend – die Daten
      enthalten keine belegte Rangfolge. Sie werden in zufälliger
      Reihenfolge ausgegeben; über "Weitere passende Düfte" sind alle
      erreichbar. Die Reihenfolge in der Datei spielt keine Rolle.
   ============================================================ */

function duftfinderZielgruppenFilter(antwortZielgruppe) {
  if (antwortZielgruppe === "offen") return ["Damen", "Herren", "Unisex"];
  return [antwortZielgruppe];
}

function duftfinderAuswahl(liste) {
  return (Array.isArray(liste) ? liste : []).filter((w) => w && w !== "keine" && w !== "weiss_nicht");
}

function duftfinderNoten(duft) {
  return [].concat(duft.kopfnoten || [], duft.herznoten || [], duft.basisnoten || []);
}

function duftfinderEnthaeltNotengruppe(duft, gruppenId) {
  const g = (typeof DUFTFINDER_NOTEN_GRUPPEN !== "undefined" ? DUFTFINDER_NOTEN_GRUPPEN : [])
    .find((x) => x.id === gruppenId);
  if (!g) return false;
  return duftfinderNoten(duft).some((n) => g.namen.includes(n));
}

function duftfinderAusschlussGrund(duft, antworten) {
  const fam = duft.familien || [];
  const r = duftfinderAuswahl(antworten.ausschluss_richtung).find((x) => fam.includes(x));
  if (r) return { art: "richtung", id: r };
  const n = duftfinderAuswahl(antworten.ausschluss_noten).find((x) => duftfinderEnthaeltNotengruppe(duft, x));
  if (n) return { art: "note", id: n };
  return null;
}

function duftfinderPasst(duft, antworten) {
  if (!antworten.richtung || antworten.richtung === "unsicher") return true;
  return (duft.familien || []).includes(antworten.richtung);
}

function duftfinderMischen(liste, zufall) {
  const z = typeof zufall === "function" ? zufall : Math.random;
  const a = liste.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(z() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

/**
 * Rückgabe: { treffer, ergebnisse (erste 3), alle (alle passenden, gemischt) }
 * optionen.zufall: eigene Zufallsfunktion (nur für Prüfskripte)
 */
function duftfinderAuswerten(antworten, alleDuefte, optionen) {
  const zielgruppen = duftfinderZielgruppenFilter(antworten.zielgruppe);
  const passende = alleDuefte.filter((duft) =>
    duft.geprueft === true && duft.aktiv === true &&
    zielgruppen.includes(duft.zielgruppe) &&
    !duftfinderAusschlussGrund(duft, antworten) &&
    duftfinderPasst(duft, antworten));

  if (passende.length === 0) return { treffer: false, ergebnisse: [], alle: [] };

  const alle = duftfinderMischen(passende, optionen && optionen.zufall);
  return { treffer: true, ergebnisse: alle.slice(0, 3), alle };
}
