/* ============================================================
   DUFTFINDER – DARSTELLUNG & NAVIGATION
   ============================================================
   Diese Datei kümmert sich nur um die Anzeige und die Klicks.
   Die eigentlichen Fragen stehen in config/fragen.js, die
   Duftdaten in data/duefte.js, die Auswertung in js/scoring.js.

   Normalerweise muss diese Datei NICHT verändert werden, wenn nur
   neue Fragen, Antworten oder Düfte ergänzt werden.
   10.10.2026: Hinweistext je Frage und Anzeige aller gleich passenden
   Düfte in Dreiergruppen ("Weitere passende Düfte zeigen") ergänzt.
   ============================================================ */

(function () {
  "use strict";

  // ---- Elemente ----
  const viewStart = document.getElementById("ansicht-start");
  const viewFrage = document.getElementById("ansicht-frage");
  const viewErgebnis = document.getElementById("ansicht-ergebnis");
  const viewKeinTreffer = document.getElementById("ansicht-kein-treffer");

  const btnStart = document.getElementById("btn-start");
  const btnWeiter = document.getElementById("btn-weiter");
  const btnZurueck = document.getElementById("btn-zurueck");
  const btnZurueckErgebnis = document.getElementById("btn-zurueck-ergebnis");
  const btnZurueckFallback = document.getElementById("btn-zurueck-fallback");
  const btnNeustart = document.getElementById("btn-neustart");
  const btnNeustartFallback = document.getElementById("btn-neustart-fallback");

  const frageText = document.getElementById("frage-text");
  const frageOptionen = document.getElementById("frage-optionen");
  const fortschrittAnzeige = document.getElementById("fortschritt-anzeige");
  const ergebnisListe = document.getElementById("ergebnis-liste");
  const frageHinweis = document.getElementById("frage-hinweis");
  const ergebnisAnzahl = document.getElementById("ergebnis-anzahl");
  const btnWeitere = document.getElementById("btn-weitere");
  const PRO_SEITE = 3;
  let alleTreffer = [];
  let trefferSeite = 0;

  // ---- Zustand ----
  let aktuellerIndex = 0;
  let antworten = {};

  function alleAnsichtenAusblenden() {
    viewStart.hidden = true;
    viewFrage.hidden = true;
    viewErgebnis.hidden = true;
    viewKeinTreffer.hidden = true;
  }

  function zeigeStart() {
    alleAnsichtenAusblenden();
    viewStart.hidden = false;
    fortschrittAnzeige.textContent = "";
    window.scrollTo(0, 0);
  }

  function istBeantwortet(frage) {
    const wert = antworten[frage.id];
    if (frage.mehrfach) {
      return Array.isArray(wert) && wert.length > 0;
    }
    return typeof wert === "string" && wert.length > 0;
  }

  function optionAuswaehlen(frage, wert) {
    if (frage.mehrfach) {
      let aktuelle = Array.isArray(antworten[frage.id]) ? antworten[frage.id].slice() : [];

      const neutraleWerte = ["keine", "weiss_nicht"];
      const istNeutral = neutraleWerte.includes(wert);

      if (istNeutral) {
        // Neutrale Antwort schließt spezifische Auswahl aus
        aktuelle = aktuelle.includes(wert) ? [] : [wert];
      } else {
        // Spezifische Auswahl schließt neutrale Antworten aus
        aktuelle = aktuelle.filter((w) => !neutraleWerte.includes(w));
        if (aktuelle.includes(wert)) {
          aktuelle = aktuelle.filter((w) => w !== wert);
        } else {
          aktuelle.push(wert);
        }
      }
      antworten[frage.id] = aktuelle;
    } else {
      antworten[frage.id] = wert;
    }
  }

  function zeigeFrage(index) {
    aktuellerIndex = index;
    const frage = DUFTFINDER_FRAGEN[index];

    frageText.textContent = frage.frage;
    if (frageHinweis) {
      frageHinweis.textContent = frage.hinweis || "";
      frageHinweis.hidden = !frage.hinweis;
    }
    frageOptionen.innerHTML = "";

    frage.optionen.forEach((option) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.setAttribute("data-wert", option.wert);

      const gewaehlteWerte = frage.mehrfach
        ? (antworten[frage.id] || [])
        : [antworten[frage.id]];
      const istAusgewaehlt = gewaehlteWerte.includes(option.wert);
      btn.setAttribute("aria-pressed", istAusgewaehlt ? "true" : "false");

      const haken = document.createElement("span");
      haken.className = "haken";
      haken.setAttribute("aria-hidden", "true");
      haken.textContent = istAusgewaehlt ? "✓" : "";

      const label = document.createElement("span");
      label.textContent = option.text;

      btn.appendChild(haken);
      btn.appendChild(label);

      btn.addEventListener("click", function () {
        optionAuswaehlen(frage, option.wert);
        zeigeFrage(aktuellerIndex); // neu zeichnen, Auswahl aktualisieren
      });

      frageOptionen.appendChild(btn);
    });

    btnWeiter.disabled = !istBeantwortet(frage);
    btnWeiter.textContent = index === DUFTFINDER_FRAGEN.length - 1 ? "Ergebnis ansehen" : "Weiter";

    fortschrittAnzeige.textContent = "Frage " + (index + 1) + " von " + DUFTFINDER_FRAGEN.length;

    alleAnsichtenAusblenden();
    viewFrage.hidden = false;
    window.scrollTo(0, 0);
  }

  function erstelleDuftKarte(duft) {
    const karte = document.createElement("div");
    karte.className = "duft-karte";

    const istDemo =
      (duft.duftcode && duft.duftcode.toUpperCase().indexOf("DEMO") !== -1) ||
      (duft.produktname && duft.produktname.toUpperCase().indexOf("DEMO") !== -1);

    if (istDemo) {
      const badge = document.createElement("span");
      badge.className = "demo-badge";
      badge.textContent = "DEMO – kein echtes Produkt";
      karte.appendChild(badge);
    }

    // Bild nach Zielgruppe: Damen = weißer Flakon, Herren = schwarzer Flakon,
    // Unisex = kein Bild (nur Text + Link, da die Flakons je nach Linie
    // unterschiedlich aussehen koennen). Es werden bewusst KEINE Chogan-CDN-
    // Bilder mehr eingebunden (kein Hotlinking).
    if (duft.zielgruppe === "Damen") {
      const bild = document.createElement("img");
      bild.src = "assets/flakon-damen.jpg";
      bild.alt = "Olfazeta Extrait de Parfum – Damenflakon (weiß)";
      bild.style.width = "100%";
      bild.style.borderRadius = "10px";
      karte.appendChild(bild);
    } else if (duft.zielgruppe === "Herren") {
      const bild = document.createElement("img");
      bild.src = "assets/flakon-herren.jpg";
      bild.alt = "Olfazeta Extrait de Parfum – Herrenflakon (schwarz)";
      bild.style.width = "100%";
      bild.style.borderRadius = "10px";
      karte.appendChild(bild);
    } else {
      const unisexHinweis = document.createElement("div");
      unisexHinweis.className = "duft-bild-platzhalter";
      unisexHinweis.textContent = "Unisex Parfüm";
      karte.appendChild(unisexHinweis);
    }

    const name = document.createElement("p");
    name.className = "duft-name";
    name.textContent = duft.produktname || duft.duftcode;
    karte.appendChild(name);

    const code = document.createElement("p");
    code.className = "duft-code";
    code.textContent = "Duftcode: " + duft.duftcode;
    karte.appendChild(code);

    if (duft.duftfamilie) {
      const familie = document.createElement("p");
      familie.className = "duft-familie";
      familie.textContent = duft.duftfamilie;
      karte.appendChild(familie);
    }

    const noten = document.createElement("p");
    noten.className = "duft-noten";
    const notenTeile = [];
    if (duft.kopfnoten && duft.kopfnoten.length) notenTeile.push("Kopf: " + duft.kopfnoten.join(", "));
    if (duft.herznoten && duft.herznoten.length) notenTeile.push("Herz: " + duft.herznoten.join(", "));
    if (duft.basisnoten && duft.basisnoten.length) notenTeile.push("Basis: " + duft.basisnoten.join(", "));
    noten.textContent = notenTeile.join(" · ");
    karte.appendChild(noten);

    if (duft.kurzbeschreibung) {
      const beschreibung = document.createElement("p");
      beschreibung.className = "duft-beschreibung";
      beschreibung.textContent = duft.kurzbeschreibung;
      karte.appendChild(beschreibung);
    }

    const ansehenBtn = document.createElement("a");
    ansehenBtn.className = "btn btn-sekundaer";
    ansehenBtn.textContent = "Duft ansehen";
    ansehenBtn.style.textAlign = "center";
    ansehenBtn.style.textDecoration = "none";
    ansehenBtn.style.display = "block";

    if (duft.referral_link) {
      ansehenBtn.href = duft.referral_link;
      ansehenBtn.target = "_blank";
      ansehenBtn.rel = "noopener noreferrer";
    } else {
      ansehenBtn.removeAttribute("href");
      ansehenBtn.setAttribute("aria-disabled", "true");
      ansehenBtn.style.opacity = "0.5";
      ansehenBtn.style.pointerEvents = "none";
      ansehenBtn.textContent = "Link folgt";
    }

    karte.appendChild(ansehenBtn);

    return karte;
  }

  function zeigeErgebnis() {
    const auswertung = duftfinderAuswerten(antworten, DUFTFINDER_DUEFTE);

    alleAnsichtenAusblenden();
    fortschrittAnzeige.textContent = "";

    if (!auswertung.treffer) {
      viewKeinTreffer.hidden = false;
      window.scrollTo(0, 0);
      return;
    }

    alleTreffer = auswertung.alle || auswertung.ergebnisse;
    trefferSeite = 0;
    zeigeTrefferSeite();

    viewErgebnis.hidden = false;
    window.scrollTo(0, 0);
  }

  // Gleich passende Düfte: je 3 auf einmal, alle über "Weitere" erreichbar
  function zeigeTrefferSeite() {
    const start = trefferSeite * PRO_SEITE;
    const teil = alleTreffer.slice(start, start + PRO_SEITE);
    ergebnisListe.innerHTML = "";
    teil.forEach((duft) => { ergebnisListe.appendChild(erstelleDuftKarte(duft)); });
    if (ergebnisAnzahl) {
      ergebnisAnzahl.textContent = alleTreffer.length > PRO_SEITE
        ? alleTreffer.length + " Düfte passen gleich gut zu deinen Antworten. Du siehst " +
          (start + 1) + "–" + (start + teil.length) + " in zufälliger Reihenfolge."
        : (alleTreffer.length === 1 ? "1 Duft passt zu deinen Antworten." : alleTreffer.length + " Düfte passen zu deinen Antworten.");
    }
    if (btnWeitere) btnWeitere.hidden = alleTreffer.length <= PRO_SEITE;
  }

  if (btnWeitere) {
    btnWeitere.addEventListener("click", function () {
      const seiten = Math.ceil(alleTreffer.length / PRO_SEITE);
      trefferSeite = (trefferSeite + 1) % seiten;
      zeigeTrefferSeite();
      if (ergebnisAnzahl) ergebnisAnzahl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function neustart() {
    antworten = {};
    aktuellerIndex = 0;
    zeigeStart();
  }

  // ---- Events ----
  btnStart.addEventListener("click", function () {
    zeigeFrage(0);
  });

  btnWeiter.addEventListener("click", function () {
    if (aktuellerIndex < DUFTFINDER_FRAGEN.length - 1) {
      zeigeFrage(aktuellerIndex + 1);
    } else {
      zeigeErgebnis();
    }
  });

  btnZurueck.addEventListener("click", function () {
    if (aktuellerIndex === 0) {
      zeigeStart();
    } else {
      zeigeFrage(aktuellerIndex - 1);
    }
  });

  btnZurueckErgebnis.addEventListener("click", function () {
    zeigeFrage(DUFTFINDER_FRAGEN.length - 1);
  });

  btnZurueckFallback.addEventListener("click", function () {
    zeigeFrage(DUFTFINDER_FRAGEN.length - 1);
  });

  btnNeustart.addEventListener("click", neustart);
  btnNeustartFallback.addEventListener("click", neustart);

  // ---- Start ----
  zeigeStart();
})();
