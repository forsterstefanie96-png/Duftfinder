/* ============================================================
   DUFTFINDER – ERGEBNIS-ERGÄNZUNG (nur Darstellung)
   ============================================================
   js/app.js, js/scoring.js, config/fragen.js und data/duefte.js
   bleiben unverändert. Diese Datei wartet, bis app.js die
   Ergebniskarten gezeichnet hat, und macht sie verständlicher:

   - Duftnoten auf Deutsch, getrennt nach Kopf / Herz / Basis
   - Quelle der Duftfamilie (Olfazeta-Katalog bzw. Produktbeschreibung)
   - Kein falsches Flakonbild: Das Standardbild (weißer bzw.
     schwarzer 70-ml-Flakon) wird nur gezeigt, wenn die offizielle
     Produktabbildung (bildpfad) genau diesen Flakon zeigt. Alle
     anderen Düfte bekommen ein neutrales Namensfeld.
   - Knopf "Duft bewerten" und – falls vorhanden – Link zur
     passenden Duftgeschichte.
   Welche Düfte erscheinen und in welcher Reihenfolge, entscheidet
   weiterhin ausschließlich js/scoring.js.
   ============================================================ */

(function () {
  "use strict";
  var liste = document.getElementById("ergebnis-liste");
  if (!liste || !window.SF) return;
  var DUEFTE = (typeof DUFTFINDER_DUEFTE !== "undefined") ? DUFTFINDER_DUEFTE : [];
  var GESCH = (typeof SF_GESCHICHTEN !== "undefined") ? SF_GESCHICHTEN : [];
  var el = SF.el;

  function finde(code) { for (var i = 0; i < DUEFTE.length; i++) if (DUEFTE[i].duftcode === code) return DUEFTE[i]; return null; }
  function geschichteZu(code) {
    for (var i = 0; i < GESCH.length; i++) {
      var g = GESCH[i];
      for (var j = 0; j < (g.figuren || []).length; j++) if (g.figuren[j].duftcode === code) return g;
    }
    return null;
  }

  function ergaenze(karte) {
    if (karte.dataset.sfErgaenzt) return;
    karte.dataset.sfErgaenzt = "1";
    var codeEl = karte.querySelector(".duft-code");
    if (!codeEl) return;
    var code = codeEl.textContent.replace(/^Duftcode:\s*/, "").trim();
    var d = finde(code);
    if (!d) return;

    // 1) Bild: Das Standard-Flakonbild (weiß 70 ml Damen / schwarz 70 ml
    //    Herren) nur behalten, wenn die OFFIZIELLE Chogan-Produktabbildung
    //    (bildpfad in data/duefte.js) genau diesen Flakon zeigt
    //    (Dateiname ...donna70ml.jpg bzw. ...uomo70ml.jpg). Code-Schema oder
    //    Zielgruppe allein reichen nicht: z. B. 109W und 123W haben einen
    //    Standard-Code, werden offiziell aber in einem anderen Flakon gezeigt.
    var datei = String(d.bildpfad || "").split("/").pop();
    var standard = (d.zielgruppe === "Damen" && /donna70ml\.jpg$/i.test(datei)) ||
                   (d.zielgruppe === "Herren" && /uomo70ml\.jpg$/i.test(datei));
    var bild = karte.querySelector("img");
    var platzhalter = karte.querySelector(".duft-bild-platzhalter");
    if ((bild && !standard) || platzhalter) {
      var emblem = el("div", { "class": "sf-emblem", "aria-hidden": "true" }, [
        el("small", { text: SF.zielgruppeText(d.zielgruppe) }),
        el("span", { text: d.produktname })
      ]);
      (bild || platzhalter).replaceWith(emblem);
    } else if (bild) {
      bild.alt = "Olfazeta-Flakon der Standardlinie (" + (d.zielgruppe === "Damen" ? "weiß" : "schwarz") + ") – Symbolbild für " + d.produktname;
    }

    // 2) Code-Zeile verständlicher
    codeEl.textContent = [SF.zielgruppeText(d.zielgruppe), "Code " + d.duftcode].filter(Boolean).join(" · ");

    // 3) Duftnoten auf Deutsch, strukturiert
    var notenEl = karte.querySelector(".duft-noten");
    var pyr = SF.pyramide(d);
    if (notenEl) notenEl.replaceWith(pyr); else karte.appendChild(pyr);

    // 4) Warum dieser Vorschlag: Stufe, Richtung, Wirkung, Anlass –
    //    jeweils mit Herkunft (Katalog / Herstellerangabe / Beratungseinschätzung).
    //    Seit 10.10.2026 (fünf Fragen).
    var prof = d.profil;
    if (prof) {
      var HERK = { k: "Olfazeta-Katalog", h: "Herstellerangabe", b: "Beratungseinschätzung" };
      var WIRK = { leicht: "eher leicht und zurückhaltend", ausgewogen: "ausgewogen", praesent: "eher intensiv und präsent" };
      var WUNSCH_W = { leicht: "eher leicht und zurückhaltend", ausgewogen: "ausgewogen", intensiv: "eher intensiv und präsent" };
      var ANL = { alltag: "Alltag", beruf: "Beruf", abend: "Abend", besondere: "besondere Anlässe", vielseitig: "vielseitig" };
      var WUNSCH_A = { alltag: "im Alltag", beruf: "im Beruf", abend: "am Abend", besondere_anlaesse: "zu besonderen Anlässen" };
      var bew = (window.DUFTFINDER_BEWERTUNG || {})[d.duftcode];
      var wunsch = window.DUFTFINDER_WUNSCH || {};
      var zeilen = [];
      var gewuenscht = bew && (bew.wirkung !== null || bew.anlass !== null);
      var STUFE = { 1: gewuenscht ? "Gestützt: passt zu deinen Angaben" : "Passt zu deiner Auswahl",
                    2: "Teilweise gestützt – nicht alle deine Angaben sind für diesen Duft belegt",
                    3: "Passt zu deiner Richtung – deine weiteren Angaben sind für diesen Duft offen" };
      if (bew && STUFE[bew.stufe]) zeilen.push(el("p", { "class": "sf-stufe", text: STUFE[bew.stufe] }));
      // Je Wunsch: gestützt / offen / nur benachbart – nie "bestätigt", wenn nichts belegt ist
      if (bew && bew.wirkung !== null) {
        var tw = "Dein Wunsch „" + WUNSCH_W[wunsch.intensitaet] + "“: ";
        if (bew.wirkung === "passt") tw += "gestützt (" + HERK[prof.p.q] + ")";
        else if (bew.wirkung === "benachbart") tw += "nicht genau – laut Beschreibung " + WIRK[prof.p.s] + " (" + HERK[prof.p.q] + ")";
        else tw += "offen – zur Wirkung dieses Duftes liegt keine Angabe vor";
        zeilen.push(el("p", { "class": "sf-wunsch sf-" + bew.wirkung, text: tw }));
      }
      if (bew && bew.anlass !== null) {
        var key = wunsch.anlass === "besondere_anlaesse" ? "besondere" : wunsch.anlass;
        var ta = "Dein Wunsch „" + WUNSCH_A[wunsch.anlass] + "“: ";
        if (bew.anlass === "passt") { var q = (prof.a[key] || prof.a.vielseitig).q; ta += "gestützt (" + HERK[q] + (prof.a[key] ? "" : ", laut Hersteller für jeden Anlass") + ")"; }
        else ta += "offen – dazu liegt für diesen Duft keine Angabe vor";
        zeilen.push(el("p", { "class": "sf-wunsch sf-" + bew.anlass, text: ta }));
        if (wunsch.anlass === "beruf" && prof.p && prof.p.s === "praesent") zeilen.push(el("p", { "class": "sf-wunsch sf-hinweis", text: "Hinweis: Dieser Duft wird als präsent beschrieben. Für den Beruf eher sparsam dosieren – eine Berufseignung ist damit nicht belegt." }));
      }
      // Angaben zum Duft (mit Herkunft)
      var gruppe = function (obj, namen) {
        var t = { k: [], h: [], b: [] };
        Object.keys(obj).forEach(function (x) { t[obj[x].q].push(namen[x] || x); });
        return ["k", "h", "b"].filter(function (q) { return t[q].length; }).map(function (q) { return t[q].join(", ") + " (" + HERK[q] + ")"; }).join(" · ");
      };
      var RT = (typeof DUFTFINDER_RICHTUNG_TEXT !== "undefined" ? DUFTFINDER_RICHTUNG_TEXT : {});
      zeilen.push(el("p", { "class": "sf-familien-quelle", text: "Richtung: " + (Object.keys(prof.r).length ? gruppe(prof.r, RT) : "noch offen") }));
      if (!bew || bew.wirkung === null) zeilen.push(el("p", { "class": "sf-familien-quelle", text: "Wirkung: " + (prof.p ? WIRK[prof.p.s] + " (" + HERK[prof.p.q] + ")" : "offen") }));
      if (!bew || bew.anlass === null) zeilen.push(el("p", { "class": "sf-familien-quelle", text: "Anlass: " + (Object.keys(prof.a).length ? gruppe(prof.a, ANL) : "offen") }));
      var box = el("div", { "class": "sf-warum" }, zeilen);
      var fam = karte.querySelector(".duft-familie");
      if (fam) fam.after(box); else pyr.before(box);
    }

    // 5) Shop-Knopf benennen, Bewertung, Geschichte
    var shop = karte.querySelector("a.btn");
    if (shop && shop.getAttribute("href")) { shop.textContent = "Zum Duft im Shop"; shop.rel = "noopener noreferrer sponsored"; }
    else if (shop && d.shop_ungeklaert) {
      // Kein gesicherter Shop-Link (Produktseite derzeit nicht auffindbar):
      // Knopf ausblenden und persönliche Beratung anbieten – kein Ersatzprodukt.
      shop.replaceWith(el("p", { "class": "sf-shop-hinweis", text: "Dieser Duft ist im Shop gerade nicht eindeutig auffindbar. Schreib mir – ich kläre es persönlich für dich." }),
        el("a", { "class": "btn btn-primary", href: "https://ig.me/m/stefanie.foerster82", target: "_blank", rel: "noopener noreferrer", text: "Persönliche Beratung" }));
    }
    var bw = SF.bewertungsBlock(d.duftcode); if (bw) karte.appendChild(bw);
    var g = geschichteZu(d.duftcode);
    if (g) karte.appendChild(el("a", { "class": "sf-geschichte-link", href: "index.html#" + g.id, text: "Zur Duftgeschichte „" + g.titel + "“ →" }));
    var knopf = SF.bewertenKnopf(d);
    knopf.className = "btn btn-sekundaer";
    karte.appendChild(knopf);
  }

  new MutationObserver(function () {
    liste.querySelectorAll(".duft-karte").forEach(ergaenze);
  }).observe(liste, { childList: true });
})();
