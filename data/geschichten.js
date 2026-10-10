/* ============================================================
   SF VIVERE – DUFTGESCHICHTEN
   ============================================================
   Jede Geschichte ist ein eigener Block. Eine neue Welt (z. B.
   die griechische Sonderedition) wird ergänzt, indem du einen
   Block kopierst und anpasst. Die Seite baut sich daraus
   automatisch auf.

   WICHTIG – Erzählung und Produktangaben sind getrennt:
   - Figuren, Szenen, Elemente und Zitate sind ERZÄHLUNG.
   - Duftnoten, Duftfamilie, Beschreibung und Shop-Link kommen
     NICHT aus dieser Datei, sondern über "duftcode" aus der
     geprüften Datenbank data/duefte.js.
   - Gibt es einen Duft (noch) nicht in der Datenbank, trägt man
     keine Noten von Hand ein. Dann erscheint nur die Erzählung
     und der Beratungsweg.
   ============================================================ */

const SF_GESCHICHTEN = [
  {
    id: "nadir-imperatrix",
    titel: "Nadir × Imperatrix",
    unterzeile: "Er kommt mit dem Sturm. Sie erscheint im Licht.",
    einstieg: "Regen, Fackeln und ein stolzer Blick auf der einen Seite. Gold, das durch eine Kuppel fällt, auf der anderen. Zwei Welten, die nicht zusammenpassen dürften – und sich doch begegnen.",
    titelbild: "assets/bilder/nadir-imperatrix-paar.jpg",
    titelbild_alt: "Nadir in dunkler Rüstung und Imperatrix mit Lorbeerkranz, silberner Rüstung und violettem Umhang stehen nebeneinander in einem festlichen Saal",
    stimmung: "sturm-licht",
    figuren: [
      {
        rolle: "Er",
        figur: "Nadir",
        zitat: "„Er ist ein stolzer Krieger, der den Widerhall ferner Wüsten in sich trägt.“",
        bild: "assets/bilder/nadir.jpg",
        video: "assets/videos/nadir.mp4",
        standbild: "assets/videos/nadir-standbild.jpg",
        bild_alt: "Nadir im Regen zwischen Fackeln",
        duftcode: "NADIR"
      },
      {
        rolle: "Sie",
        figur: "Imperatrix",
        zitat: "„Sie braucht keinen Thron – das Licht baut ihn für sie.“",
        // Bestätigtes Motiv (09.10.2026): Karten-Figur mit silberner Rüstung,
        // violettem Umhang, Lorbeerkranz und Speer – wie im Paarbild.
        // Das frühere Reel-Video (weiß-goldenes Kleid) ist eine andere Figur
        // und wird hier bewusst NICHT mehr verwendet.
        bild: "assets/bilder/imperatrix-karte.jpg",
        bild_alt: "Imperatrix mit Lorbeerkranz, silberner Rüstung und violettem Umhang im Licht, das durch eine Kuppel fällt",
        duftcode: "IMPERATRIX"
      }
    ],
    verbindung: ""
  },
  {
    id: "deep-blue",
    titel: "Deep Blue",
    unterzeile: "Er gehört der Nacht. Sie gehört dem Morgen.",
    einstieg: "Eine Küste in der Dämmerung. Er steht im Sturm auf nassem Fels, sie im ersten warmen Licht über dem Meer. Sie begegnen sich nie zur gleichen Zeit – bis die Dämmerung beide zusammenbringt.",
    titelbild: "assets/bilder/deep-blue-paar.jpg",
    titelbild_alt: "Ein Mann im dunklen Mantel und eine Frau im hellen Kleid stehen an einer Küste in der Dämmerung",
    stimmung: "kueste",
    film: { video: "assets/videos/deep-blue-finale.mp4", standbild: "assets/videos/deep-blue-finale-standbild.jpg", titel: "Finale: Wenn Nacht und Morgen sich begegnen" },
    figuren: [
      {
        rolle: "Er",
        figur: "Der Sturmfahrer",
        zitat: "„Ein Mann, der nicht spricht – er erscheint.“",
        bild: "assets/bilder/deep-blue-him.jpg",
        bild_alt: "Ein Mann mit nassem Haar vor stürmischem Meer",
        duftcode: "002M"
      },
      {
        rolle: "Sie",
        figur: "Die Lichtbringerin",
        zitat: "„Sie braucht keine Bühne – die Morgenluft trägt sie.“",
        bild: "assets/bilder/deep-blue-her.jpg",
        bild_alt: "Eine lachende Frau im warmen Morgenlicht über einer Küste",
        duftcode: "076W"
      }
    ],
    // Nur belegte Gemeinsamkeit (beide Pyramiden in data/duefte.js):
    verbindung: "Was beide verbindet: Zitrone öffnet beide Düfte, Jasmin trägt beide im Herzen."
  },
  {
    id: "volt-amphera",
    titel: "Volt × Amphera",
    unterzeile: "Er braucht keine Eile. Sie verändert den Raum.",
    einstieg: "Ein festlicher Saal, roter Samt, Kronleuchter. Er steigt langsam die Marmortreppe hinauf. Sie geht durch die helle Lobby, und mit jedem Schritt wird das Licht wärmer.",
    titelbild: "assets/bilder/volt-amphera-saal.jpg",
    titelbild_alt: "Stefanie im roten Kleid und ein Mann im Smoking in einem festlichen Saal mit Kronleuchtern, vor ihnen zwei Flakons",
    stimmung: "saal",
    film: { video: "assets/videos/saal.mp4", standbild: "assets/videos/saal-standbild.jpg", titel: "Der Saal" },
    figuren: [
      {
        rolle: "Er",
        figur: "Volt",
        zitat: "„Er braucht keine Eile.“",
        bild: "assets/bilder/volt.jpg",
        bild_alt: "Ein Mann im Smoking im Profil, warmes Kerzenlicht",
        duftcode: "VOLT"   // Noten aus data/duefte-ergaenzung.js (quellenbelegt, Chogan-Produktseite)
      },
      {
        rolle: "Sie",
        figur: "Amphera",
        zitat: "„Sie verändert den Raum.“",
        bild: "assets/bilder/amphera.jpg",
        bild_alt: "Eine Frau von hinten in einer hellen, festlichen Lobby",
        duftcode: "AMPHERA"   // Noten aus data/duefte-ergaenzung.js (quellenbelegt, Chogan-Produktseite)
      }
    ],
    // Nur belegte Gemeinsamkeit (beide Pyramiden laut Chogan-Produktseite):
    verbindung: "Was beide verbindet: Bergamotte öffnet beide Düfte, Jasmin trägt beide im Herzen, und in der Basis treffen sie sich bei Ambra, Moschus, Patschuli und Vetiver.",
    // Beide haben einen Shop-Link; der Beratungsweg bleibt zusätzlich erhalten.
    beratungs_hinweis: "Du möchtest Volt oder Amphera kennenlernen? Schreib mir – ich erzähle dir mehr über beide Düfte."
  }
];
