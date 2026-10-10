/* ============================================================
   DUFTFINDER – DUFTPROFILE (Richtung, Wirkung, Anlass) – 10.10.2026
   ============================================================
   Automatisch erzeugt aus den geprüften Tabellen in
   scratchpad/ausw/gen_profile.js – nicht von Hand bearbeiten,
   sondern Tabellen anpassen und neu erzeugen.

   Herkunft je Angabe (q):
     "k" = offizielle Duftfamilie laut Olfazeta-Katalog
     "h" = Herstellerangabe (Wortlaut der Chogan-Produktseite / Chogan-Blog)
     "b" = begründete Beratungsableitung aus der Originalbeschreibung
           (KEIN Herstellerbeleg)
   b = Beleg / Begründung (Zitat aus dem italienischen Originaltext).
   Fehlt eine Angabe, ist sie UNBEKANNT – nicht „ungeeignet“.

   Richtung: Citrus→frisch, Floral→blumig, Woody→holzig, Fruity→fruchtig,
   Spicy→würzig, Oriental→orientalisch (Katalog). Aromatic, Fougère,
   Chypre, Musky und Leather nur über die Gesamtbeschreibung.
   „Warm“ nur, wenn die Gesamtbeschreibung Wärme/Gourmand beschreibt.
   Präsenz nur, wenn der Text die Ausstrahlung beschreibt.
   ============================================================ */
const DUFTFINDER_PROFILE = {
 "006W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Oriental family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Spicy fragrances"
   }
  },
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„una scia opulenta“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „una scia opulenta“"
   }
  },
  "n": []
 },
 "007W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Fruity fragrances"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „L'essenza del lusso“"
   }
  },
  "n": [
   "Präsenz offen: „odore intenso“ ist ein Bild (Blumenwiese)"
  ]
 },
 "010W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "011W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "014W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "019W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "023W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "024W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„Quello che preannuncia il tuo arrivo e prolunga la tua partenza“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „Quello che preannuncia il tuo arrivo e prolunga la tua partenza“"
   }
  },
  "n": []
 },
 "025W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 21: Woody family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo … avvolgente e sofisticato“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "026W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   }
  },
  "p": {
   "s": "leicht",
   "q": "b",
   "b": "„È un profumo delicato“"
  },
  "a": {
   "beruf": {
    "q": "b",
    "b": "leichte Wirkung beschrieben: „È un profumo delicato“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „cuore floreale e raffinato“"
   }
  },
  "n": []
 },
 "027W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„calde note orientali“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "028W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„note golose di cioccolato, caramello“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "029W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   }
  },
  "p": {
   "s": "leicht",
   "q": "b",
   "b": "„la leggerezza di petali che galleggino sul pelo dell'acqua“"
  },
  "a": {
   "beruf": {
    "q": "b",
    "b": "leichte Wirkung beschrieben: „la leggerezza di petali che galleggino sul pelo dell'acqua“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   }
  },
  "n": []
 },
 "039W": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Fruity fragrances"
   },
   "frisch": {
    "q": "b",
    "b": "„fresco, delicato, giovane“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "040W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "042W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "047W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„abiti da gran sera“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „Sontuosa … glamour“"
   }
  },
  "n": [
   "Präsenz offen: „sontuosa“ beschreibt Charakter"
  ]
 },
 "049W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "frisch": {
    "q": "b",
    "b": "„Fresca e femminile“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Partnerlink erneuert (10.10.2026): product_referral/12226/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "051W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "frisch": {
    "q": "b",
    "b": "„leggero e fresco come un petalo“"
   }
  },
  "p": {
   "s": "leicht",
   "q": "h",
   "b": "„Un profumo leggero e fresco come un petalo“"
  },
  "a": {
   "beruf": {
    "q": "b",
    "b": "leichte Wirkung beschrieben: „Un profumo leggero e fresco come un petalo“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   }
  },
  "n": []
 },
 "053W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Woody family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„fragranza voluttuosa“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „naturale eleganza dei legni“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "055W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 22: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "056W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "057W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Woody family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „fragranza giovane e sofisticata“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "nicht „warm“: Moschus-Facette, Beschreibung: Zitrus, Rose, Hölzer"
  ]
 },
 "064W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "067W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: „scia divina“ sagt nichts über Stärke"
  ]
 },
 "070W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: „persistente“ = Haltbarkeit"
  ]
 },
 "071W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "076W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   },
   "frisch": {
    "q": "b",
    "b": "„irresistibile freschezza“"
   }
  },
  "p": null,
  "a": {
   "beruf": {
    "q": "b",
    "b": "zurückhaltend beschrieben: „carattere soave“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   }
  },
  "n": []
 },
 "080W": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Fruity fragrances"
   },
   "holzig": {
    "q": "b",
    "b": "„legno leggermente muschiato (Chypre-Beschreibung)“"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„voluttuoso, intenso“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „chypre moderno, elegante“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „intenso e dolce“ beschreibt Charakter"
  ]
 },
 "081W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„calde note legnose … panna montata“"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„contrasto esplosivo“"
   }
  },
  "n": []
 },
 "082W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "nicht „warm“: Panna Cotta ist eine einzelne Note, Charakter blumig-pfeffrig"
  ]
 },
 "085W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„note fiorite e vanigliate“"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „fragranza rara e preziosa“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "089W": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 23: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "090W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Partnerlink erneuert (10.10.2026): product_referral/12661/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "093W": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "096W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "097W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„audace e voluttuosa“"
   }
  },
  "n": []
 },
 "098W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "115W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "116W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {
   "alltag": {
    "q": "h",
    "b": "„adatto all'uso quotidiano, consigliato per le occasioni speciali“"
   },
   "besondere": {
    "q": "h",
    "b": "„adatto all'uso quotidiano, consigliato per le occasioni speciali“"
   }
  },
  "n": []
 },
 "119W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „scia irresistibile“ sagt nichts über Stärke"
  ]
 },
 "120W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „Incantevole e sofisticata“"
   }
  },
  "n": []
 },
 "121W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "122W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "131W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 24: Floral family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„chiaroscuri … inebrianti“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „eleganza floreale“"
   }
  },
  "n": []
 },
 "132W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "133W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "145W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„note solari e gourmand“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "148W": {
  "r": {
   "warm": {
    "q": "b",
    "b": "„firma calda e gourmand“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „scia sensuale e dorata“ sagt nichts über Stärke"
  ]
 },
 "151W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„fragranza calda e provocante“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„cattura l'attenzione“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „cattura l'attenzione“"
   }
  },
  "n": []
 },
 "153W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   }
  },
  "p": null,
  "a": {
   "alltag": {
    "q": "h",
    "b": "„Quotidiano e moderno, è perfetto per ogni occasione“"
   },
   "vielseitig": {
    "q": "h",
    "b": "„Quotidiano e moderno, è perfetto per ogni occasione“"
   }
  },
  "n": []
 },
 "154W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„fragranza fresca e vitale“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "156W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "158W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "nicht „warm“: nur der Fond „si scalda“, Gesamtcharakter „fieramente floreale“"
  ]
 },
 "159W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Fruity fragrances"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „Elegante, senza tempo e dai toni lussuosi“"
   }
  },
  "n": []
 },
 "161W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„riscalda la pelle“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„lasciando una scia sensuale, intensa“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „lasciando una scia sensuale, intensa“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo sofisticato e intenso“"
   }
  },
  "n": []
 },
 "163W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 25: Fruity fragrances"
   },
   "frisch": {
    "q": "b",
    "b": "„Fresco ma sofisticato“"
   }
  },
  "p": {
   "s": "leicht",
   "q": "h",
   "b": "„Una scia delicata e sensuale“"
  },
  "a": {
   "beruf": {
    "q": "b",
    "b": "leichte Wirkung beschrieben: „Una scia delicata e sensuale“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo … raffinato“"
   }
  },
  "n": []
 },
 "001M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "nicht „warm“: „legni caldi“ nur ein Element unter vielen, Abschluss „Cuoio dolce“"
  ]
 },
 "002M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„fresco e trasparente“"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profondo e sofisticato“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „intensamente maschile“ beschreibt Charakter"
  ]
 },
 "003M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„fresco ma vigoroso“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances, Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "004M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Spicy fragrances"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „emblema dell'eleganza moderna“"
   }
  },
  "n": []
 },
 "012M": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „potenza ed intensità“ beschreibt Charakter"
  ]
 },
 "015M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„fragranza calda, sensuale“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Partnerlink erneuert (10.10.2026): product_referral/11841/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "016M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„lavanda e note di vaniglia sexy … dolce“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "018M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Woody family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "020M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Spicy fragrances"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„al suo passaggio, cancella tutto il resto“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „al suo passaggio, cancella tutto il resto“"
   }
  },
  "n": []
 },
 "021M": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 26: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "022M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Spicy fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "030M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "h",
    "b": "„ideale per le uscite serali e per le occasioni speciali“"
   },
   "besondere": {
    "q": "h",
    "b": "„ideale per le uscite serali e per le occasioni speciali“"
   }
  },
  "n": []
 },
 "032M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Spicy fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "033M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Oriental family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Spicy fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "037M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„note fresche e frizzanti“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "038M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "048M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„deciso ma … fresco“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "052M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 27: Woody family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo vestito d'eleganza“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "061M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„fresca, sensuale e sportiva“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "062M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "068M": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet",
   "Alte Produktseite/Partnerlink zeigt seit 10.10.2026 kein Produkt; passende 70-ml-Seite ungeklärt – Shop-Knopf ausgeblendet, persönliche Beratung"
  ]
 },
 "069M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„ispirata al mare, al profumo della salsedine“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "079M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„fresco, aromatico e vibrante“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „scia di fascino“ sagt nichts über Stärke"
  ]
 },
 "084M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„onde del mare … accordi aromatici“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances, Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "086M": {
  "r": {},
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances, Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "087M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Spicy fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "088M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„note calde, intense“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "091M": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 28: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "094M": {
  "r": {},
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances, Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "113M": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "nicht „warm“: warme Hölzer nur zum Abschluss eines frischen Duftes"
  ]
 },
 "136M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Woody family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Floral family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„a tratti voluttuoso“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo raffinato e ricercato“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "140M": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„freschezza decisa“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„Perfetto per l'uomo che non vuole passare inosservato“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „Perfetto per l'uomo che non vuole passare inosservato“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances, Fougère family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "147M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„apertura affumicata e calda … cuore ricco e resinoso“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„toni intensi e magnetici … per chi ama distinguersi“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „toni intensi e magnetici … per chi ama distinguersi“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „scia di eleganza assoluta“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "150M": {
  "r": {},
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "152M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "157M": {
  "r": {
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Spicy fragrances"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „dichiarazione di eleganza“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „persistenti“ = Haltbarkeit"
  ]
 },
 "160M": {
  "r": {},
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „elegante, appassionato“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "162M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Oriental family"
   },
   "frisch": {
    "q": "b",
    "b": "„fresco e sensuale“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„lascia sulla pelle una scia intensa“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „lascia sulla pelle una scia intensa“"
   }
  },
  "n": []
 },
 "164M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 29: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„Fresco e strutturato“"
   }
  },
  "p": null,
  "a": {
   "beruf": {
    "q": "b",
    "b": "zurückhaltend beschrieben: „pulizia e profondità in un equilibrio essenziale“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo … moderno e sofisticato“"
   }
  },
  "n": [
   "Präsenz offen: „scia distintiva“ sagt nichts über Stärke"
  ]
 },
 "044U": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„acqua cristallina … frizzante“"
   }
  },
  "p": {
   "s": "ausgewogen",
   "q": "b",
   "b": "„intensa, ma libera da ostentazioni … equilibrata“"
  },
  "a": {
   "beruf": {
    "q": "b",
    "b": "zurückhaltend beschrieben: „libera da ostentazioni … equilibrata“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "054U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„note calde e scure“"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„voluttuosa … calde e scure“"
   }
  },
  "n": []
 },
 "072U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Woody family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „eleganza scomposta“"
   }
  },
  "n": []
 },
 "073U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Woody family"
   },
   "frisch": {
    "q": "b",
    "b": "„la freschezza di quelle agrumate“"
   },
   "warm": {
    "q": "b",
    "b": "„il calore delle note legnose“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "099U": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "100U": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Floral family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„fondo cremoso … Vaniglia“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "105U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„nota gourmand del caffè“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "110U": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Fruity fragrances"
   },
   "holzig": {
    "q": "b",
    "b": "„legni profumati (Chypre-Beschreibung)“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Chypre family – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "114U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 30: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "135U": {
  "r": {},
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „l'eleganza dell'Iris“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Musky fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "142U": {
  "r": {},
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„Potente e persistente“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „Potente e persistente“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Leather family – nur über die Gesamtbeschreibung zugeordnet",
   "nicht „warm“: Leder-Familie, Wärme nicht beschrieben"
  ]
 },
 "155U": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 31: Citrus family"
   }
  },
  "p": null,
  "a": {
   "beruf": {
    "q": "b",
    "b": "zurückhaltend beschrieben: „anima minimalista“"
   },
   "alltag": {
    "q": "b",
    "b": "zurückhaltende/ausgewogene Wirkung beschrieben"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "74M": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Woody family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„intenso e ipnotico … fumosi“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "75M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Fougère family – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „persistente scia“ = Haltbarkeit"
  ]
 },
 "101U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„note dolci e balsamiche … calore“"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„come al calare del crepuscolo“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „raffinata palette … Sontuosa come seta moiré“"
   }
  },
  "n": []
 },
 "102U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„Come un caldo vento orientale … accordo ambrato di Vaniglia e Cisto labdano“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: „fondo dolce e persistente“ = Haltbarkeit",
   "Anlass offen: nur warmer/ambrierter Gesamtcharakter; „raffinato accordo ambrato“ beschreibt die Duftfamilie, nicht den Duft als festlich",
   "Partnerlink erneuert (10.10.2026): product_referral/12991/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "106U": {
  "r": {
   "orientalisch": {
    "q": "h",
    "b": "Produktseite: „È un profumo del gruppo olfattivo orientale cuoiato“"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„decadente e dal forte potere inebriante“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Leather family – nur über die Gesamtbeschreibung zugeordnet",
   "Präsenz offen: „carattere deciso e intenso … forte potere inebriante“ beschreibt Charakter, keine Duftspur",
   "Anlass Abend: Ableitung aus dem ausdrucksvollen Gesamttext („decadente e dal forte potere inebriante … carattere deciso e intenso“), nicht aus der Richtung „orientalisch“",
   "Partnerlink erneuert (10.10.2026): product_referral/13311/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "109W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„si scalda con note di Ambra“"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo nobile e sensuale“"
   }
  },
  "n": []
 },
 "111U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Floral family"
   },
   "warm": {
    "q": "b",
    "b": "„note calde, ricche, dolci e speziate“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "112U": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "117U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Spicy fragrances"
   },
   "warm": {
    "q": "b",
    "b": "„opulento, caldo“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: „opulento“ beschreibt Charakter"
  ]
 },
 "118U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 33: Floral family"
   }
  },
  "p": {
   "s": "praesent",
   "q": "b",
   "b": "„luminoso, denso e intenso“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „luminoso, denso e intenso“"
   }
  },
  "n": []
 },
 "123W": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Floral family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "124U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„profondo, oscuro“"
   }
  },
  "n": []
 },
 "125U": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Citrus family"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: widersprüchlich: „leggerezza“ und „intensa sensazione“"
  ]
 },
 "126U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Floral family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „base lussuosa“"
   }
  },
  "n": []
 },
 "127U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„calde Note Legnose … Vaniglia, Fava Tonka“"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „fragranza preziosa“"
   }
  },
  "n": []
 },
 "128U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "129U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   },
   "frisch": {
    "q": "b",
    "b": "„freschi sentori del Mediterraneo“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "130U": {
  "r": {
   "frisch": {
    "q": "b",
    "b": "„note solari e salmastre … potenza del mare“"
   },
   "wuerzig": {
    "q": "b",
    "b": "„turbine dolce ma speziato“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet"
  ]
 },
 "134U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„inebriante, caldo e fruttato“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "137U": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Citrus family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„Un profumo opulento“"
   }
  },
  "n": []
 },
 "138U": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Woody family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "139U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Oriental family"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 34: Floral family"
   },
   "frisch": {
    "q": "b",
    "b": "„Un profumo unisex fresco ma intenso“"
   }
  },
  "p": null,
  "a": {},
  "n": [
   "Präsenz offen: „fresco ma intenso“ beschreibt Charakter",
   "Anlass offen: nur „fresco ma intenso“ (Richtung); „raffinata delicatezza … eleganti sentori di rose“ beschreibt einzelne Akkorde",
   "Partnerlink erneuert (10.10.2026): product_referral/13276/STEA8D764 – über die Chogan-Suche gefunden, Duftcode und CPNP geprüft"
  ]
 },
 "141U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 35: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 35: Woody family"
   }
  },
  "p": null,
  "a": {
   "abend": {
    "q": "b",
    "b": "„notti d'oriente“"
   }
  },
  "n": []
 },
 "143U": {
  "r": {
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 35: Woody family"
   },
   "warm": {
    "q": "b",
    "b": "„golosi accordi di Vaniglia … gourmand“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "144U": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 35: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„sentori golosi … cremosità del latte“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "146U": {
  "r": {
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 35: Floral family"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „profumo unisex sofisticato“"
   }
  },
  "n": []
 },
 "EVENT23M": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Woody family"
   },
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Spicy fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "EVENT23W": {
  "r": {
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Oriental family"
   },
   "holzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Woody family"
   },
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Fruity fragrances"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "MULTIVERSE": {
  "r": {
   "wuerzig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Spicy fragrances"
   },
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Oriental family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "ASTRAL24": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Fruity fragrances"
   },
   "blumig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Floral family"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "NADIR": {
  "r": {
   "frisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Citrus family"
   },
   "orientalisch": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Oriental family"
   },
   "warm": {
    "q": "b",
    "b": "„fondo caldo e ambrato“"
   }
  },
  "p": null,
  "a": {},
  "n": []
 },
 "IMPERATRIX": {
  "r": {
   "fruchtig": {
    "q": "k",
    "b": "Olfazeta-Katalog S. 38: Fruity fragrances"
   },
   "warm": {
    "q": "b",
    "b": "„sfumature gourmand e note ambrate“"
   }
  },
  "p": null,
  "a": {
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „degno di una sovrana“"
   }
  },
  "n": []
 },
 "VOLT": {
  "r": {
   "wuerzig": {
    "q": "h",
    "b": "Chogan-Produktseite: „sfumature aromatiche e speziate“"
   },
   "holzig": {
    "q": "h",
    "b": "Chogan-Blog 29.09.2026: „sfumature aromatiche e legnose“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„intenso e magnetico … una scia profonda e avvolgente“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „intenso e magnetico … una scia profonda e avvolgente“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „l'eleganza decisa di un vero gentiluomo“"
   }
  },
  "n": [
   "Katalogfamilie ohne feste Quiz-Richtung: Aromatic fragrances – nur über die Gesamtbeschreibung zugeordnet",
   "Produktseite: „sfumature aromatiche e speziate“; Blog: „aromatiche e legnose“ – alle drei Facetten berücksichtigt. „Aromatisch“ wird nicht als „frisch“ gewertet, weil der Text den Duft als intensiv und tief beschreibt."
  ]
 },
 "AMPHERA": {
  "r": {
   "blumig": {
    "q": "h",
    "b": "Chogan-Produktseite: „accenti floreali, orientali e gourmand“"
   },
   "orientalisch": {
    "q": "h",
    "b": "Chogan-Produktseite: „accenti floreali, orientali e gourmand“"
   },
   "warm": {
    "q": "b",
    "b": "„accenti floreali, orientali e gourmand“"
   }
  },
  "p": {
   "s": "praesent",
   "q": "h",
   "b": "„capace di catturare l'attenzione e lasciare il segno“"
  },
  "a": {
   "abend": {
    "q": "b",
    "b": "präsente Wirkung beschrieben: „capace di catturare l'attenzione e lasciare il segno“"
   },
   "besondere": {
    "q": "b",
    "b": "elegant/festlich beschrieben: „sofisticato … naturale eleganza“"
   }
  },
  "n": []
 }
};

/* Profile an die Duftdaten anhängen (Anzeige „Richtung“ = Quiz-Richtungen) */
const DUFTFINDER_RICHTUNG_TEXT = { frisch: "frisch", holzig: "holzig", blumig: "blumig", wuerzig: "würzig", fruchtig: "fruchtig", orientalisch: "orientalisch", warm: "warm" };
(function () {
  if (typeof DUFTFINDER_DUEFTE === "undefined") return;
  var reihe = ["frisch", "blumig", "fruchtig", "holzig", "wuerzig", "orientalisch", "warm"];
  DUFTFINDER_DUEFTE.forEach(function (d) {
    var p = DUFTFINDER_PROFILE[d.duftcode];
    if (!p) return;
    d.profil = p;
    d.richtungen = reihe.filter(function (r) { return p.r[r]; });
    d.duftfamilie = d.richtungen.length ? d.richtungen.map(function (r) { return DUFTFINDER_RICHTUNG_TEXT[r]; }).join(" · ") : "Richtung noch offen";
  });
})();
