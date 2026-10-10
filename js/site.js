/* ============================================================
   SF VIVERE – SEITENFUNKTIONEN
   ============================================================
   Diese Datei verändert NICHTS an Fragen, Auswertung oder
   Duftdaten. Sie baut nur die Darstellung der Startseite
   (Geschichten, Rückmeldungen, Menü, Videos) und stellt kleine
   Hilfsfunktionen bereit, die auch die Ergebnis-Ergänzung nutzt.
   ============================================================ */

window.SF = (function () {
  "use strict";

  var E = (typeof SF_EINSTELLUNGEN !== "undefined") ? SF_EINSTELLUNGEN : {};
  var DUEFTE = (typeof DUFTFINDER_DUEFTE !== "undefined") ? DUFTFINDER_DUEFTE : [];
  var ERGAENZUNG = (typeof SF_DUEFTE_ERGAENZUNG !== "undefined") ? SF_DUEFTE_ERGAENZUNG : [];
  var NOTEN_DE = (typeof SF_DUFTNOTEN_DE !== "undefined") ? SF_DUFTNOTEN_DE : {};
  var BEWERTUNGEN = (typeof SF_BEWERTUNGEN !== "undefined") ? SF_BEWERTUNGEN : [];
  var weniger = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var UNSICHER = "Ich kann diese Information nicht sicher bestätigen.";

  function el(tag, attrs, kinder) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (kinder || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }

  // Nur geprüfte und aktive Düfte werden verwendet – wie im Duftfinder.
  function duft(code) {
    if (!code) return null;
    for (var i = 0; i < DUEFTE.length; i++) {
      var d = DUEFTE[i];
      if (d.duftcode === code && d.geprueft === true && d.aktiv === true) return d;
    }
    // Ergänzung (nur Duftgeschichten, nicht Duftfinder): data/duefte-ergaenzung.js
    for (var j = 0; j < ERGAENZUNG.length; j++) {
      if (ERGAENZUNG[j].duftcode === code && ERGAENZUNG[j].anzeigen === true) return ERGAENZUNG[j];
    }
    return null;
  }

  function note(n) { return n === UNSICHER ? "keine gesicherte Angabe" : (NOTEN_DE[n] || n); }
  function noten(liste) { return (liste || []).map(note).join(" · "); }

  function pyramide(d) {
    var dl = el("dl", { "class": "pyramide" });
    [["Kopf", d.kopfnoten], ["Herz", d.herznoten], ["Basis", d.basisnoten]].forEach(function (z) {
      if (z[1] && z[1].length) { dl.appendChild(el("dt", { text: z[0] })); dl.appendChild(el("dd", { text: noten(z[1]) })); }
    });
    return dl;
  }

  function zielgruppeText(z) { return z === "Damen" ? "Damenduft" : z === "Herren" ? "Herrenduft" : z === "Unisex" ? "Unisex-Duft" : ""; }

  // ---- Öffentliche Bewertungen (nur geprüft + mit Einwilligung) ----
  function bewertungenFuer(code) {
    return BEWERTUNGEN.filter(function (b) {
      return b.duftcode === code && b.geprueft === true && b.einwilligung_veroeffentlichung === true;
    });
  }
  function bewertungsBlock(code) {
    var liste = bewertungenFuer(code);
    if (!liste.length) return null; // nichts anzeigen, solange keine geprüften Bewertungen existieren
    var box = el("div", { "class": "bewertungen", "aria-label": "Bewertungen" });
    liste.forEach(function (b) {
      var s = Math.max(1, Math.min(5, b.sterne | 0));
      box.appendChild(el("div", { "class": "bewertung" }, [
        el("div", { "class": "sterne", "aria-label": s + " von 5 Sternen", text: "★★★★★".slice(0, s) + "☆☆☆☆☆".slice(0, 5 - s) }),
        el("p", { text: "„" + b.text + "“" }),
        el("small", { text: b.name })
      ]));
    });
    return box;
  }

  // ---- Rückmeldungen: "Duft bewerten" und "Feedback zur Seite geben" ----
  function dialogOeffnen(art, duftname) {
    var dlg = document.getElementById("rueckmeldung-dialog");
    if (!dlg) return;
    var inhalt = dlg.querySelector(".d-inhalt");
    inhalt.innerHTML = "";
    var link = E.kontakt_instagram_link || "";
    var formular = art === "duft" ? E.formular_adresse_duftbewertung : E.formular_adresse_seitenfeedback;
    var titel = art === "duft" ? ("Duft bewerten" + (duftname ? ": " + duftname : "")) : "Feedback zur Seite";
    inhalt.appendChild(el("span", { "class": "augenbraue", text: art === "duft" ? "Deine Meinung zum Duft" : "Deine Meinung zur Seite" }));
    inhalt.appendChild(el("h3", { id: "rm-titel", text: titel }));
    if (formular) {
      // Wird erst genutzt, wenn eine geprüfte Formular-Adresse in config/einstellungen.js steht.
      inhalt.appendChild(el("p", { text: "Du wirst zum Rückmeldeformular weitergeleitet." }));
      inhalt.appendChild(el("div", { "class": "d-aktionen" }, [el("a", { "class": "knopf knopf-navy", href: formular, target: "_blank", rel: "noopener noreferrer", text: "Zum Formular" })]));
    } else if (art === "duft") {
      inhalt.appendChild(el("p", { text: "Schreib mir deine ehrliche Meinung zu " + (duftname || "dem Duft") + " – gern auch, wenn er dir nicht gefallen hat. Kritik hilft mir genauso wie Lob." }));
      inhalt.appendChild(el("p", { text: "Wenn ich deine Bewertung später hier auf der Seite zeigen darf, schreib das bitte ausdrücklich dazu – und mit welchem Namen oder Initialen. Ohne deine Zustimmung erscheint nichts öffentlich." }));
      if (link) inhalt.appendChild(el("div", { "class": "d-aktionen" }, [el("a", { "class": "knopf knopf-navy", href: link, target: "_blank", rel: "noopener noreferrer", text: "Per Instagram-Nachricht bewerten" })]));
    } else {
      inhalt.appendChild(el("p", { text: "Ist etwas unklar, fehlt dir etwas oder funktioniert etwas nicht? Schreib mir kurz – ich lese jede Rückmeldung." }));
      inhalt.appendChild(el("p", { text: "Bitte schick mir dabei keine sensiblen Daten." }));
      if (link) inhalt.appendChild(el("div", { "class": "d-aktionen" }, [el("a", { "class": "knopf knopf-navy", href: link, target: "_blank", rel: "noopener noreferrer", text: "Feedback per Instagram-Nachricht" })]));
    }
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }

  function bewertenKnopf(d) {
    var b = el("button", { type: "button", "class": "knopf knopf-linie knopf-klein", text: "Duft bewerten" });
    b.addEventListener("click", function () { dialogOeffnen("duft", d.produktname || d.duftcode); });
    return b;
  }

  // ---- Videos: erst laden/abspielen, wenn sichtbar; ruhig bei reduzierter Bewegung ----
  function videoEinrichten(video) {
    var huelle = video.parentNode;
    var schalter = el("button", { type: "button", "class": "video-schalter", text: weniger ? "▶ Abspielen" : "❚❚ Pause" });
    huelle.appendChild(schalter);
    var angehalten = weniger;
    function geladen() { if (!video.getAttribute("src") && video.dataset.src) video.setAttribute("src", video.dataset.src); }
    function abspielen() { geladen(); var p = video.play(); if (p && p.catch) p.catch(function () {}); }
    schalter.addEventListener("click", function () {
      angehalten = !angehalten;
      if (angehalten) { video.pause(); schalter.textContent = "▶ Abspielen"; }
      else { abspielen(); schalter.textContent = "❚❚ Pause"; }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !angehalten) abspielen();
          else if (!e.isIntersecting) video.pause();
        });
      }, { threshold: 0.35 }).observe(video);
    }
  }

  function medien(bild, alt, video, standbild) {
    var box = el("div", { "class": "medien" });
    if (video) {
      var v = el("video", { muted: "", loop: "", playsinline: "", preload: "none", poster: standbild || bild, "data-src": video, "aria-label": alt });
      v.muted = true;
      box.appendChild(v);
      return { box: box, video: v };
    }
    box.appendChild(el("img", { src: bild, alt: alt || "", loading: "lazy", decoding: "async" }));
    return { box: box, video: null };
  }

  // ---- Geschichten rendern ----
  function geschichtenBauen() {
    var ziel = document.getElementById("geschichten-liste");
    if (!ziel || typeof SF_GESCHICHTEN === "undefined") return;
    var videos = [];
    SF_GESCHICHTEN.forEach(function (g) {
      var art = el("article", { "class": "geschichte", id: g.id, "aria-labelledby": "t-" + g.id });
      var kopf = el("div", { "class": "g-kopf" }, [
        el("div", { "class": "titelbild" }, [el("img", { src: g.titelbild, alt: g.titelbild_alt || "", loading: "lazy", decoding: "async" })]),
        el("div", null, [
          el("span", { "class": "augenbraue", text: "Duftgeschichte" }),
          el("h3", { id: "t-" + g.id, text: g.titel }),
          el("p", { "class": "unterzeile", text: g.unterzeile }),
          el("p", { "class": "einstieg-text", text: g.einstieg }),
          el("p", { "class": "erzaehl-hinweis", text: (g.figuren || []).some(function (f) { var x = duft(f.duftcode); return x && !x.noten_hinweis; }) ? "Figuren und Szenen sind erzählt. Die Duftangaben unten stammen aus meiner geprüften Duftdatenbank (Herstellerangaben)." : (g.figuren || []).some(function (f) { return duft(f.duftcode); }) ? "Figuren und Szenen sind erzählt. Die Duftangaben unten sind Herstellerangaben laut Chogan-Produktseite." : "Figuren und Szenen sind erzählt." })
        ])
      ]);
      art.appendChild(kopf);

      var reihe = el("div", { "class": "figuren" });
      (g.figuren || []).forEach(function (f) {
        var d = duft(f.duftcode);
        var m = medien(f.bild, f.bild_alt, f.video, f.standbild);
        if (m.video) videos.push(m.video);
        var inhalt = el("div", { "class": "inhalt" }, [
          el("span", { "class": "rolle", text: f.rolle }),
          el("h4", { text: f.figur }),
          el("p", { "class": "zitat", text: f.zitat })
        ]);
        if (d) {
          var prod = el("div", { "class": "produkt" }, [
            el("p", { "class": "p-name", html: "" }),
            el("p", { "class": "p-beschreibung", text: d.kurzbeschreibung || "" }),
            pyramide(d),
            el("p", { "class": "p-quelle", text: d.noten_hinweis || ("Duftnoten laut Herstellerangabe · Code " + d.duftcode) })
          ]);
          var pn = prod.querySelector(".p-name");
          pn.textContent = d.produktname;
          pn.appendChild(el("small", { text: [zielgruppeText(d.zielgruppe), d.duftfamilie].filter(Boolean).join(" · ") }));
          var bw = bewertungsBlock(d.duftcode); if (bw) prod.appendChild(bw);
          var akt = el("div", { "class": "p-aktionen" });
          if (d.referral_link) akt.appendChild(el("a", { "class": "knopf knopf-gold knopf-klein", href: d.referral_link, target: "_blank", rel: "noopener noreferrer sponsored", text: "Zum Duft im Shop" }));
          akt.appendChild(bewertenKnopf(d));
          prod.appendChild(akt);
          inhalt.appendChild(prod);
        }
        reihe.appendChild(el("div", { "class": "figur" }, [m.box, inhalt]));
      });
      art.appendChild(reihe);

      if (g.verbindung) art.appendChild(el("p", { "class": "verbindung", text: g.verbindung }));

      if (g.film) {
        var v = el("video", { muted: "", loop: "", playsinline: "", preload: "none", poster: g.film.standbild, "data-src": g.film.video, "aria-label": g.film.titel });
        v.muted = true; videos.push(v);
        art.appendChild(el("div", { "class": "film" }, [
          el("div", { "class": "rahmen" }, [v]),
          el("div", null, [
            el("span", { "class": "augenbraue", text: "Der Film" }),
            el("h4", { text: g.film.titel, style: "font-size:clamp(24px,2.6vw,32px);margin:10px 0 12px" }),
            el("p", { text: "Ein kurzer Ausschnitt aus der Duftgeschichte – ohne Ton.", style: "color:rgba(246,240,230,.75)" })
          ])
        ]));
      }

      if (g.beratungs_hinweis && E.kontakt_instagram_link) {
        art.appendChild(el("div", { "class": "beratung-hinweis" }, [
          el("p", { text: g.beratungs_hinweis }),
          el("a", { "class": "knopf knopf-gold knopf-klein", href: E.kontakt_instagram_link, target: "_blank", rel: "noopener noreferrer", text: "Schreib mir" })
        ]));
      }
      ziel.appendChild(art);
    });
    videos.forEach(videoEinrichten);
  }

  // ---- Team-Konditionen (nur bestätigte Angaben anzeigen) ----
  function teamKonditionen() {
    var ziel = document.getElementById("team-konditionen");
    if (!ziel) return;
    var k = E.team_konditionen || {};
    var felder = [["Einstieg und Kosten", k.einstieg_kosten], ["Provision auf deine Produktverkäufe", k.provision_eigene_verkaeufe], ["Weitere Vergütungen", k.weitere_verguetungen], ["Voraussetzungen", k.voraussetzungen]];
    var vorhanden = felder.filter(function (f) { return f[1]; });
    if (!vorhanden.length) return;
    var box = el("div", { "class": "team-karte" }, [el("h3", { text: "Die Konditionen im Überblick" })]);
    var ul = el("ul");
    vorhanden.forEach(function (f) { ul.appendChild(el("li", { html: "<b>" + f[0] + ":</b> " }, [document.createTextNode(f[1])])); });
    box.appendChild(ul);
    if (k.stand_des_plans) box.appendChild(el("p", { text: "Quelle: " + k.stand_des_plans, style: "font-size:13px;margin-top:12px;opacity:.7" }));
    ziel.appendChild(box);
    ziel.hidden = false;
  }

  function start() {
    // Menü
    var mk = document.querySelector(".menue-knopf"), nav = document.getElementById("hauptmenue");
    if (mk && nav) {
      mk.addEventListener("click", function () { var o = nav.classList.toggle("offen"); mk.setAttribute("aria-expanded", o ? "true" : "false"); });
      nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("offen"); mk.setAttribute("aria-expanded", "false"); } });
    }
    // Angebote nur nach Bestätigung
    document.querySelectorAll("[data-angebot]").forEach(function (n) {
      var a = n.getAttribute("data-angebot");
      n.hidden = !((a === "duftkoffer" && E.duftkoffer_angebot_aktiv) || (a === "proben" && E.proben_angebot_aktiv));
    });
    // Kontaktlinks zentral aus den Einstellungen
    document.querySelectorAll("[data-kontakt-link], #btn-instagram-ergebnis").forEach(function (a) { if (E.kontakt_instagram_link) a.href = E.kontakt_instagram_link; });
    document.querySelectorAll("[data-kontakt-name]").forEach(function (s) { s.textContent = "@" + (E.kontakt_instagram_name || ""); });
    // digital&einfach
    var de = document.querySelector("[data-digital-einfach]");
    if (de && E.digital_einfach_link) { var a = el("a", { href: E.digital_einfach_link, text: de.textContent, "class": de.className }); de.replaceWith(a); }
    // Dialog
    var dlg = document.getElementById("rueckmeldung-dialog");
    if (dlg) {
      dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.hasAttribute("data-schliessen")) dlg.close ? dlg.close() : dlg.removeAttribute("open"); });
    }
    document.querySelectorAll("[data-feedback-seite]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); dialogOeffnen("seite"); }); });
    geschichtenBauen();
    teamKonditionen();
    var jahr = document.querySelector("[data-jahr]"); if (jahr) jahr.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  return { duft: duft, noten: noten, note: note, pyramide: pyramide, el: el, bewertungsBlock: bewertungsBlock, bewertenKnopf: bewertenKnopf, dialogOeffnen: dialogOeffnen, zielgruppeText: zielgruppeText };
})();
