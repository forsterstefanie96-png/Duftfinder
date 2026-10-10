/* ============================================================
   DUFTFINDER – AUSWERTUNG (Fünf Fragen, Stand 10.10.2026)
   ============================================================
   Daten: config/duftprofile.js (Richtung, Wirkung, Anlass je Duft –
   mit Herkunft: Katalog / Herstellerangabe / Beratungsableitung).

   FILTER (entscheiden, OB ein Duft erscheint)
   1. Nur Düfte mit geprueft === true UND aktiv === true.
   2. Zielgruppe: Damen / Herren / Unisex genau; "offen" = alle.
   3. Frage 5 (Richtungen vermeiden): Ein Duft fällt weg, wenn ihm eine
      ausgeschlossene Richtung zugeordnet ist. Nicht zugeordnete
      (offene) Richtungen schließen nichts aus. "Keine" und
      "Ich weiß es nicht" schließen nichts aus.
   4. Frage 2 (Richtung): Der Duft muss die gewählte Richtung haben.
      "Noch unsicher" schränkt nicht ein.

   STUFEN (entscheiden die REIHENFOLGE) – gewertet werden nur die
   gewünschten Eigenschaften aus Frage 3 (Wirkung) und Frage 4 (Anlass).
   "Noch unsicher" bzw. "Vielseitig" sind kein Wunsch und zählen nicht.
     Stufe 1: alle gewünschten Eigenschaften passen
     Stufe 2: mindestens eine passt, die übrigen sind unbekannt
     Stufe 3: keine ist belegt (unbekannt oder nur benachbarte Wirkung)
     Stufe 4: mindestens eine steht dem Wunsch ausdrücklich entgegen
              – wird NICHT vorgeschlagen, auch wenn die andere passt.
   Wirkung: gleiche Stufe = passt; leicht ↔ präsent = entgegen;
            ausgewogen neben leicht/präsent = benachbart (nicht belegt,
            nicht entgegen); keine Angabe = unbekannt.
   Anlass: zugeordnet oder Duft "vielseitig" = passt; sonst unbekannt
           (auch "Beruf" bei präsenter Wirkung – kein pauschaler Ausschluss).
   Herstellerangaben und Beratungsableitungen zählen gleich, werden
   aber im Ergebnis getrennt ausgewiesen.
   Innerhalb einer Stufe: zufällige Reihenfolge. Keine Bevorzugung
   nach Dateiposition, kein Bonus für einzelne Düfte.
   ============================================================ */

function duftfinderZielgruppenFilter(antwortZielgruppe) {
  if (antwortZielgruppe === "offen" || !antwortZielgruppe) return ["Damen", "Herren", "Unisex"];
  return [antwortZielgruppe];
}

function duftfinderAuswahl(liste) {
  return (Array.isArray(liste) ? liste : []).filter((w) => w && w !== "keine" && w !== "weiss_nicht");
}

function duftfinderRichtungen(duft) {
  return duft.profil && duft.profil.r ? Object.keys(duft.profil.r) : [];
}

function duftfinderAusgeschlossen(duft, antworten) {
  const r = duftfinderRichtungen(duft);
  return duftfinderAuswahl(antworten.ausschluss).find((x) => r.includes(x)) || null;
}

function duftfinderRichtungPasst(duft, antworten) {
  if (!antworten.richtung || antworten.richtung === "unsicher") return true;
  return duftfinderRichtungen(duft).includes(antworten.richtung);
}

// Rückgabe je Eigenschaft: "passt" | "benachbart" | "unbekannt" | "entgegen" | null (kein Wunsch)
function duftfinderWirkung(duft, wunsch) {
  if (!wunsch || wunsch === "unsicher") return null;
  const w = wunsch === "intensiv" ? "praesent" : wunsch;
  const p = duft.profil && duft.profil.p;
  if (!p) return "unbekannt";
  if (p.s === w) return "passt";
  if ((p.s === "leicht" && w === "praesent") || (p.s === "praesent" && w === "leicht")) return "entgegen";
  return "benachbart";
}

function duftfinderAnlass(duft, wunsch) {
  if (!wunsch || wunsch === "vielseitig") return null;
  const key = wunsch === "besondere_anlaesse" ? "besondere" : wunsch;
  const a = (duft.profil && duft.profil.a) || {};
  if (a[key] || a.vielseitig) return "passt";
  // Seit 10.10.2026 (Freigabe Stefanie): kein pauschaler Ausschluss präsenter
  // Düfte bei "Beruf" – fehlt eine begründete Berufseignung, bleibt der Anlass offen.
  return "unbekannt";
}

function duftfinderStufe(wirkung, anlass) {
  const s = [wirkung, anlass].filter((x) => x !== null);
  if (s.includes("entgegen")) return 4;
  if (s.every((x) => x === "passt")) return 1;
  if (s.includes("passt")) return 2;
  return 3;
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
 * Rückgabe: { treffer, ergebnisse (erste 3), alle (Stufe 1–3, sortiert),
 *             bewertung {duftcode: {stufe, wirkung, anlass}}, stufen {1,2,3,4} }
 * optionen.zufall: eigene Zufallsfunktion (nur für Prüfskripte)
 */
function duftfinderAuswerten(antworten, alleDuefte, optionen) {
  const zielgruppen = duftfinderZielgruppenFilter(antworten.zielgruppe);
  const zufall = optionen && optionen.zufall;
  const gruppen = { 1: [], 2: [], 3: [], 4: [] };
  const bewertung = {};
  alleDuefte.forEach((duft) => {
    if (duft.geprueft !== true || duft.aktiv !== true) return;
    if (!zielgruppen.includes(duft.zielgruppe)) return;
    if (duftfinderAusgeschlossen(duft, antworten)) return;
    if (!duftfinderRichtungPasst(duft, antworten)) return;
    const wirkung = duftfinderWirkung(duft, antworten.intensitaet);
    const anlass = duftfinderAnlass(duft, antworten.anlass);
    const stufe = duftfinderStufe(wirkung, anlass);
    bewertung[duft.duftcode] = { stufe, wirkung, anlass };
    gruppen[stufe].push(duft);
  });
  const alle = [].concat(duftfinderMischen(gruppen[1], zufall), duftfinderMischen(gruppen[2], zufall), duftfinderMischen(gruppen[3], zufall));
  const stufen = { 1: gruppen[1].length, 2: gruppen[2].length, 3: gruppen[3].length, 4: gruppen[4].length };
  if (typeof window !== "undefined") window.DUFTFINDER_BEWERTUNG = bewertung;
  // nur für die Anzeige der Begründung (keine Auswirkung auf die Auswertung)
  if (typeof window !== "undefined") window.DUFTFINDER_WUNSCH = { intensitaet: antworten.intensitaet, anlass: antworten.anlass, richtung: antworten.richtung };
  return { treffer: alle.length > 0, ergebnisse: alle.slice(0, 3), alle, bewertung, stufen };
}
