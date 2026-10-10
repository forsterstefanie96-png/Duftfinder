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

    // 4) Quelle der Duftfamilie (Wirkung/Anlass werden nicht mehr angezeigt,
    //    weil diese Einstufungen nicht belegt sind – seit 10.10.2026)
    if (d.familien_quelle) {
      var fam = karte.querySelector(".duft-familie");
      var q = el("p", { "class": "sf-familien-quelle", text: d.familien_quelle });
      if (fam) fam.after(q); else pyr.before(q);
    }

    // 5) Shop-Knopf benennen, Bewertung, Geschichte
    var shop = karte.querySelector("a.btn");
    if (shop && shop.getAttribute("href")) { shop.textContent = "Zum Duft im Shop"; shop.rel = "noopener noreferrer sponsored"; }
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
