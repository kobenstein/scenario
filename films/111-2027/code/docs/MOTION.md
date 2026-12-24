# Film 111 · MOTION.md – „AI Insiders: 2027 Will Feel Like 10 Years“ (The Good Takeoff)

Bild aus Code (Canvas 2D, Engine/Render von Film 105), 1080p30, Länge laut Platzhalter-Timing 16:13,0 (972,98 s; letzte VO 956,98; Endkarte 957,98–972,98).
Grundlage: `films/111-2027/skript/skript-v6.md` (fest) · Timing `audio/timing.json` (= `/tmp/claude-0/f111/audio/out/timing.json`) · Shotliste `docs/shots.md` (erzeugt von `tools/shots111.py`) · Pakete `docs/BAUPAKETE.md`.
**Erklärgrafik-Anteil geplant: 67,5 %** (EXPL 1 · MIX 0,5 · SZENE/CLIP 0, je Sekunde auf echtem VO-Timing, §13.2; Ziel 60–70 %). Pro Abschnitt: Hook 55 % · K1 82 % · K2 70 % · K3 77 % · K4 74 % · K5 70 % · Schluss 32 % (Schluss trägt Gefühl). Pro Paket: P1 68 % · P2 76 % · P3 58 %.

## 1. Weltkonzept

**In einem Satz:** Eine Winternacht zwischen zwei Weihnachten, in der dein Jahr ein Wandkalender aus Papier unter warmem Lampenlicht ist und das Jahr der Maschinen ein Block aus dünnen Cyan-Lichtblättern, der zehn Seiten umschlägt, während du eine umblätterst – und die goldene Lücke zwischen beiden ist dein Vorsprung.

- **Durchgehender Grund (§13.11):** nachtblauer Grund (`K.night`) mit einem weichen Lichtpool und langsamem cremefarbenem Schnee in jedem Bild. Alle Erklärgrafiken sind Licht-Linien, Balken, Karten aus Papier auf diesem Grund; kein Bild beginnt auf Schwarz.
- **Kein Dauer-Leitbild (§13.4):** Der Papierkalender erscheint nur an den 4 Ankern (Abschnitt 2). Dazwischen tragen eigene Motive (Abschnitt 3) jede Information. Das Lichtblatt-Pad der Maschinen taucht in K3–K5 nur klein als Teil einer Grafik auf (Rückgriff, kein Anker).
- **Lösungsteil (K4 ab 8:44 und Schluss) wird wärmer:** Lichtpools Richtung Gold (`night({ warm })`), Endkarte im ersten Licht des 1. Januar.
- Weihnachten/Neujahr nur über Licht, Schnee und wenige Requisiten (Paket, Baum in 5.09); keine bunten Einzelobjekte (§13.14).

## 2. Die Kalender-Anker (4 Stellen)

| Anker | Zeilen | Bild |
|---|---|---|
| Hook | H.01 (klein im Fenster), **H.07–H.10**, H.26 | dein Wandkalender 2027 am Nagel, alle Seiten leer; Bleistiftzeichnungen JOB → PAYCHECK → TISCH auf dem Januarblatt; „Not on your calendar“ |
| Wende | **1.05**, **1.15** (Wow K1) | das Lichtblatt-Pad entsteht über der Scheibe; 10 Lichtblätter gegen 1 Papierseite in derselben Zeit |
| Pointe | **5.51**, **5.57–5.58** | alle Seiten noch leer; letzte Seite DEZEMBER, Bleistift schreibt deinen Tipp (SFX pencil 873,32) |
| Schluss | **S.07–S.09** (Wow Schluss), S.19, S.20, END | 10 Lichtblätter / 1 Papierseite, die Lücke füllt sich gold, du trittst hinein; deine eine Jahr-Seite beschrieben; Endkarte |

## 3. Motiv-Katalog (gemeinsame Bausteine in `lib/f111_kit.mjs`)

| Motiv | Kit | Wo | Regeln |
|---|---|---|---|
| Wandkalender 2027 (Papier, Spirale, Nagel) | `wallCalendar` | nur Anker | Seiten schlagen nach OBEN über die Spirale um (Papier: schwer, Antizipation, Nachschwingen); nie abreißen, nie flache Rasterkarte, nie im Fenster selbst |
| Kalender der Maschinen (Cyan-Lichtblätter) | `lightCalendar`, `flipsAt` | Anker + kleine Rückgriffe 3.16, 3.26, 4.44–4.45, 5.55–5.56, S.13 | Blätter schwerelos, kein Overshoot, lösen sich als Licht nach oben; kein Split-Flap, keine Klappen, keine Buchstaben |
| Maschine = Cyan-Scheibe mit Ringen | `machine(…, { pupil: false })` | überall | nie Auge, Roboter, Gehirn; Ringe pulsieren nach innen beim „Denken“ |
| Monatsleiste 2027 · J … D | `monthStrip` | K2 (März → Nov), K4 (Nov, Dez) | Motor/Orientierung (§13.12 sinngemäß): aktiver Monat gold, Kreis um JUL (2.31) |
| Lichterkette = die zehn Aufgaben der Wette | `bulbWire` | H.14–H.17, 2.41, 4.37, 5.29–5.48, 5.52–5.59, S.18 | Birne leuchtet CYAN, wenn eine Maschine die Aufgabe schafft; die drei schwersten größer (NOBEL = Lorbeerkranz, PULITZER = Zeitung, OSCAR = Filmrolle; nie Medaille, nie Statue) |
| Einsatz 1 : 10 | `stakes` | H.17, 5.46–5.48 | Goldbalken auf einer Grundlinie, eine Achse (dataviz) |
| Stunden-Kacheln (1 Kachel = 1 Stunde Menschenarbeit) | `hourTiles` | 1.13–1.14, 2.24–2.28, 4.42 | ×10 pro Jahr als Rückzoom (letzter Stapel wird eine Kachel); Hochrechnung gestrichelt |
| Reihe der 100 | (P1 baut) | 1.10–1.11 | 100 kleine Figuren in einer Zeile, Marker hinter Platz 97 |
| Firmen-Block (Fassade von vorn) | (P2 baut, P3 nutzt S.05) | 3.50–3.52, 4.02–4.05, 4.10, 4.22 | Gebäude in Ansicht mit Fenstern; KEIN Grundriss von oben (#113/#123/#126) |
| Lohnzettel | (P1 H.09 Bleistift, P2 3.45, P3 S.02) | | Papierkarte mit Betragszeile |
| „CAN“ = ≈ 50 % | (P2) | 3.41–3.44, 4.18 | 10 Ergebnis-Kacheln, 5 Gold-Haken, 5 blaugraue Kreuze (kein Rot) |
| Original-Audiokarte (Clark) | `audioCard`, `clipShot` | C4, C5 | Wellenform aus Wortzeiten + Zitat Wort für Wort + Bauchbinde; nie die Folie |
| Bauchbinde | `lowerThird` | alle Clips | ORIGINAL FOOTAGE (gold) · NAME · QUELLE · DATUM, links unten y 772 |
| Endkarte | `endCard` | END | siehe Abschnitt 11 |

## 4. Motion DNA

| | |
|---|---|
| Energie / Tempo | ruhig-editorial, Stimme führt; lange Gleitfahrten 2–4 s gegen wenige harte Akzente (≤ 2 pro 30 s, H.05, H.21, 1.15, 2.30, 3.52, 5.43) |
| Easing | Kamera und Übergänge quart in-out; Landungen expo-out; `back` nur für Jahres-Roll, APRIL (H.21), Pins; Gleiten sine; linear nur Schnee, Fluss, Rotation |
| Grundeinheit | 0,4 s (Text-Maskenaufstieg 0,4 s; Stagger 60 ms Listen, 30 ms für die 100 Figuren; Gruppen ≤ 0,8 s) |
| Tempo-Kontrast (Signatur) | **10 : 1** – Lichtpad flackert 10 Seiten (je ~0,16 s) in der Zeit einer schweren Papierseite (1,6 s) |
| Physik | Papier schwer (Antizipation, Nachschwingen der Seite), Licht schwerelos, Birnen gedämpftes Pendel, Karten landen mit kurzem Settle |
| Formsprache | flache Formen, 2.5D-Ebenen, Grain-Verläufe, Silhouetten ohne Gesicht |
| Kamera | globaler Atem `cameraFloat` (nie still) + motivierte Pushes/Pull-backs; keine Whip-Pans |
| Übergänge | Verwandlung (Haupt), Portal/Pull in Bildschirme, Fenster, Karten; Iris aus runden Dingen (Scheibe, Kranz, Birne); Slide nur mit Papier; harte Schnitte nur MR + 2 CUT |
| Textur | `PRINT111` (= PRINT95 von #105: grain 12, floor 3, vig .5), Grain-Zellen ≤ 2 px, nie über Text/Figur verstärkt |

## 5. Palette und Farbcode (STIL editorial-nacht, streng, kein Rot)

Nacht `#080b27 #0a1334 #0e112c` · Indigo `#0a184a #0c1f5c #151f4b` · Blau `#193f8c #33497a` · Licht/Gold `#fefde2 #fef4bf #ead295 #dec688` · Goldmarke `#f2b632` · Creme-Text `#fefcde` · Sekundärtext `#a9b2d8` · Papier `#efe6cf / #fbf5e4 / Kante #cbbd9a / Tinte #1b2a66` · Cyan Maschine `#e8fbff #8fe6ff #0a6f8c` · Regenjacke `#f2b632`.
Bedeutung: **Gold/Amber = du, Menschen, Handeln, Prüfen, Unterschrift** · **Cyan = Maschine, ihr Kalender, ihre Ergebnisse** · Blaugrau = Nein/falsch (statt Rot) · Papier = dein Jahr. Text immer in Text-Tinten (Creme/Sekundär), nie in Serienfarbe.

## 6. Figuren

- **Du:** `K.you` (= f10 `du`, Kapuze, gelbe Regenjacke), klein vor großen Formen (Maßstab-Kontrast), aufrecht, gesichtslos, atmet immer; Posen stand/look/lift/point/reach/hold/walk/sit.
- **Andere:** `K.other` (indigo, nie gelb). Genannte Personen (Clark, Kaplan, Kokotajlo, Marcus, Brundage, Erdil) nur als schlichte Silhouette ohne Gesicht + Namenskarte; Kind in 5.10 kleiner.

## 7. Typo

Instrument Serif: Jahre, Zahlen, Namen, Monatsnamen, Zitate · Inter 600 Versalien gesperrt .16 em: Labels, Quellen. Größen `K.TYPE` (hero 168, num 120, mid 80, name 64, caps 24, src 16). Grundlinien ≤ y 820, Untertitelband ab y 860 frei. Text nur Namen, Zahlen, Orte, Quellen, kurze Label-Wörter (≤ 6 Wörter), nie ganze Sätze; Zitate der Originalclips im Wortlaut. Jahres-Tag „2027 · NEXT YEAR“ oben links ab H.06 (`scenes/hud.mjs`), aus in Clips und END.

## 8. Träger-Regeln (§13.5a) und Übergangskarte

- Jede Grenze hat in `shots.md` (Spalte Übergang) ein Element aus A, das sich in eine Form von B verwandelt. Jedes Mal ein anderes Element. **Kein erfundener, wiederkehrender Träger** (kein Punkt, Funke, Flieger). Lichtpad, Lichterkette, Leiste sind Motive, keine Flug-Träger.
- Technik: Verwandlung im Shot (beide Zustände in einem `draw`) bevorzugt; sonst `out: { k: 'portal'|'pull'|'iris'|'slide'|'fn' }` in `film.mjs`. 1–2 Bewegungen gleichzeitig (Spalte Bewegungen).
- **Harte Schnitte:** 4 Mid-Rolls (MR1 149,81 · MR2 334,73 · MR3 523,61 · MR4 668,41; Schnitt exakt auf `studio_time`, `K.midroll()`), plus 2 gestaltete Schnitte (3.08, 5.09) = 0,12/min außerhalb der Mid-Rolls (Grenze ~1/min).
- Formreim an den Mid-Rolls: MR1 Seitenkante 1.16 → goldene Streichlinie 2.01 (gleiche Höhe) · MR2 goldenes „?“ 2.42 → Mittelkarte der Reihe 3.01 (gleiche Position) · MR3 leerer Stuhl 3.57 → du setzt dich auf denselben Stuhl 4.01 · MR4 Stift-Strich 4.45 → Streichlinie über Marcus' Karte 5.01.
- Akt-Grenzen: H.26 → 1.01 Kalenderblatt wird vorderste Seite der Jahresreihe · 2.42/3.01 MR2 · 4.45/5.01 MR4 · 5.60 → S.01 Lampe über dem Tisch → Fensterlicht/Strom.
- Clips: Video (C2, C1, C3) per Portal in eine Karte/den Spielbildschirm/die Halbjahres-Hälfte, raus per Pull in ein Element des nächsten Shots; Clark-Karten (C4, C5) wachsen aus Funke bzw. Fenstern.

## 9. Rhythmus, Energiebogen, Wow

Hook schnell (H.18–H.22 Ein-Wort-Takte) → Ruhe in C4 → Setzen bis H.26 · K1 Aufbau bis **1.15** · K2 Seite für Seite (Leiste), menschliche Momente langsam (2.08–2.10, 2.17), **2.30** · K3 Analyse, Stille bei 3.08, Kanal-Call, Demo-Raum leise/laut, **3.52** · K4 warm, Erzählung, **4.16**, EU-Recht, Unterschrift · K5 Erdil, Weihnachtsmorgen langsam, Spiel, **5.43**, Pointe ruhig mit Bleistift · Schluss **S.09**, Nacht, Countdown, ruhige Endkarte.
Wow je Abschnitt genau einer: H.05 · 1.15 · 2.30 · 3.52 · 4.16 · 5.43 · S.09 (größter: S.09). Nach jedem Akzent ≥ 0,8 s ruhiger Halt.

## 10. Musik- und Ton-Cues (aus `audio/README.md`; Bild landet darauf)

| Zeit | Cue | Bild |
|---|---|---|
| 0,00 | M0 Hook (heller Winter: Pads, Filzklavier, Celesta, Glockenspiel, Harfe, Frost; keine Stimmen, kein Schlagwerk) | Fensterlicht öffnet das Bild |
| 90,8 | M1 ab „For thousands of years“ | Rückfahrt entlang der Jahresreihe |
| 133,28 | SFX glass_hum | 1.12 Tausch Wochenende/Saison |
| 149,66 / 149,81 | boom_soft / MR1, M2 | harter Schnitt 2.01 |
| 156,02 | SFX pages | 2.02 Seite blättert vor |
| 334,58 / 334,73 | boom / MR2, M3 | 3.01 |
| 523,46 / 523,61 | boom / MR3, M4 (wärmer) | 4.01 |
| 668,26 / 668,41 | boom / MR4, M5 | 5.01 |
| 873,32 | SFX pencil | 5.58 Bleistift auf der letzten Seite |
| 880,2 | M6 ab „So how much of next year's“ | Schluss |
| 941,01 | SFX shimmer_rings | S.20 goldener Kanalring zeichnet sich |
| 958–972 | Musik blendet über Endkarte aus | END |
Loop-Nähte der Musik ≈ 5:19, 8:19, 13:58: dort keine Bild-Akzente setzen.

## 11. Clips, Original-Audiokarten, Endkarte

- **C4, C5 Jack Clark** (Vortrag Oxford, Quelle zeigt nur eine Folie): immer `K.audioCard`, Bauchbinde ORIGINAL FOOTAGE · JACK CLARK · INSTITUTE FOR ETHICS IN AI, OXFORD · MAY 2026.
- **C2 Kokotajlo (Lex Fridman), C1 + C3 Erdil (Dwarkesh):** Video bildfüllend, Frames per `tools/clipframes.py` nach `/tmp/claude-0/f111/clipframes/<C-ID>/`; solange keine Frames da sind, zeigt `clipShot` die Zitatkarte.
- **IDs:** Code nutzt nur Slot-IDs C1–C5. Mac-Clips K1–K5 = C1–C5 (gleiche Nummer; `clips_cfg.json` alias korrigiert 24.12.); gebaut aus `/tmp/claude-0/f111/clips/C1.mp4 …` (Symlinks). C1 hat je Einstellung eine Bauchbinde (`lt_windows`: Erdil / Dwarkesh Patel / Erdil); Clark-Karten blenden die Zitatzeilen auf den gemessenen Zeilenstarts ein (`audio/clips.json` cues).
- Wortlaut (am Schnitt geprüft, 24.12.): C3 „And I think the evidence we have is not sufficient to give, like, high credence on that. I think maybe that's like, I don't know, 10 to 20% likely of happening over the next three years.“; C1 beginnt bei „Not a game they were trained to play…“ (der Steam-Satz davor bleibt draußen).
- **END (15 s):** Fenster im ersten Licht des 1. Januar, Kalender 2027 an der Innenwand mit beschriebener letzter Seite, Schnee, die Scheibe klein und ruhig in der Ferne, linkes und rechtes Drittel frei für Endscreen-Karten, kein Text.

## 12. Onset-Reihenfolge (jede Zeile)

Held auf dem Schlüsselwort (±0,1 s, `s.w('phrase')`) → Label 0,15–0,3 s später → Quelle zuletzt. Nie zwei Einsätze gleichzeitig; Umgebungsbewegung (Schnee, Atmen, Ringe) läuft weiter und stört nicht.

## 13. Nicht wiederholen

**Parallel gebaute Filme:**
- **#110 (30 Durchbrüche 2026):** Sternbild aus 30 goldenen Sternen über der Stadt, du auf dem Dach, NORMAL-Stempel/Riss → EARLY, Seismogramme, Wal-Klicks, Roboter-Chemielabor, Impfstoff-Bauplan (Teilchen mit Zacken, Plotter-Raster), Protein-Perlen, Preisschilder, Sehnerv, Supraleiter, Rollstuhl, Golden-Gate-Feature, Phagen, Humanoide aus der Fabrik, Waymo, Petrischale, 384-Well-Platte, Tutor-Chatblase, Wirbel, Lesesaal, Atom, Hurrikan-Karte, Fermat-Treppe, Adressleiste, Papierturm, Herculaneum-Rolle, Primzahlen, Klinik-Lampe, **leerer Kalender 2026 als Karte (Z.09), Kalenderwoche mit Cyan-Fahne (08.05)**. → Bei uns: Kalender nur als Papier-Wandkalender am Nagel; Impfstoff als Fläschchen mit Patientenmuster, nie Teilchen mit Zacken.
- **#113 (KI-Boom):** Hafen, offenes Meer, Boote, Goldscheibe am Horizont, Gezeiten-Signatur, THE STORY-Heft, Verhältnisbalken 4 von 5, Schuhkarton, TUESDAY-Kachel/Wochenleiste MON–FRI, Seekarte, deine Straße (Bäckerei, Installateur-Bus, Apotheke), Treppenhaus-Schnitt, **Grundriss einer Kanzlei von oben**, Jahreslinie mit ?-Kasten, **TWO SPEEDS Cyan- gegen Amber-Linie**, verschneite Stadt von oben, Stempel CHECKED, CHECKING/JUDGING-Kacheln, sechs Goldbarren. → Bei uns: Monatsleiste statt Wochenleiste, Firmen als Fassade (nie Grundriss), Prüfen über Unterschrift in Goldtinte (kein Stempel), keine zwei Tempo-Linien (4.38 = zwei Pins).
- **#117 (Altern rückwärts):** Rückspul-Knopf, Badspiegel mit Zetteln, DNA-Buch im Lesesaal, Lesezeichen, Organ-Alter-Ausdruck, Alters-Lineale, Leiterbahn, Körperkarte, Thymus, Dunedin, Laborbank, Rost, Mäuse, Kyoto-Schalter, Kompass, kleine Kalenderblätter DEC/TODAY, Geburtstagstorte. → keine Rückspul-Symbolik als Leitbild.
- **#118 (AGI erklärt):** goldenes Checkbox-Blatt als Monolith, Tinten-Haken als Takt, Küchentisch nachts mit zwei Telefonleitungen und Stoppuhr, Hochsprunglatte, Kachelspiel, Code-Vorhang, neuer Stern über schlafender Stadt, Handtuchberge, Dominos, Streudiagramm, Flur mit Schlüssel/8:47, Bootsrennen, Lichtring im Klinikflur, Morgen-Scan mit Ring, Umschlag HIS REASON, **Kalenderfelder werden zum Blatt, Kalender blättert hinter Lesezeiger, Kalender mit Notenfeldern, Pfeile auf einem Kalender**. → Unsere zehn Aufgaben sind eine Lichterkette (nie Checkbox-Blatt); „the bar“ (5.42) ist eine flache Goldlinie ohne Pfosten/Springer; keine Umschläge; Warteraum ohne Scan-Ring.
- **#123 (Insider kündigen):** hohe goldene Tür mit Spalt, Pappkarton, Goldglas $1,000,000, Papierstreifen-Uhr, Affe an der Leine, viele Schlösser, Klassenzimmer, Tachometer-Halbkreis, 50 Waggons, Prärie, Bremsseil, Sanduhr, Drehtür, Goldwaage, Grundrisse, **Monat faltet sich zum Jahrzehnt auf (8.07)**. → Bei uns faltet sich nie etwas auf: zehn Lichtblätter pressen sich in EIN Pad (H.05).
- **#126 (Humanoide):** Riesenroboter als Lichtform an deiner Haustür, Amberlicht in der Brust, Faden, Brusttür, Türklingel, Moskau 1959, Vertrag, Kurve mit drei Punkten, Hände aus Roboterarm, Mango, Handtuch, CES, Staubsauger-Netz, Aquarium, Tokio-Gasse, Taucher, Grundrisse, **Kalender SATURDAY blättert, Jahre 2028·2029·2030 blättern vor, Kalender 2027 mit Haken**. → Unser Kalender blättert Monate, nie Jahre; kein Paket an der Haustür (2.37 auf deinem Tisch).
**Frühere Filme:** #115 goldene Exponentialkurve über der Stadt (unsere Hochrechnung 2.28 nur gestrichelt im Kachel-Diagramm), Tür mit vier Schlössern, DNA-Helix, Vitrine, Archiv · #105 Bank-Tempel mit Goldriss, Straße der drei Banken, Kontobuch, Schild-Kuppel, neuronales Netz, **Nobel-Medaille** (bei uns Lorbeerkranz), Kapitelkarten 1 OF 3, Nachtfenster mit Telefon auf dem Stuhl · #103 goldene Lichtarme, Loop-Ring, Laborwand, Jahrestreppe, Tempohebel, Rennbahn, Podium/Quoten, **Abreißblatt END OF 2028** · #102 Erdkugel, Messingwaage, Tal 2050 · #98 Kapselmond, **Split-Flap-Tafel** · #95 Straße zum Sonnenaufgang, Schalter/Hebel, Jahreszähler, Küchentisch als Leitbild (bei uns nur H.10 als Bleistiftzeichnung und 5.60 kurz) · #22 **Abreißzettel FRI 13 NOV** · #27 **Wandkalender im Zimmerfenster** · #20 Bahn als Kalender/Uhr · #13 Sanduhr · #77 Fallblatt/Ring.
**Immer verboten:** Roboter, Gehirne, Matrix-Code, Platinen, Zifferblätter, Logos, Flaggen, Gesichter, Rot, Chöre.

## 14. Skills (Lead und jeder Builder laden sie zuerst, §13.6)

`anthropic-skills:scenario-motion` (Kanalstil, gilt bei Widerspruch) · `anthropic-skills:world-class-motion-design` · `anthropic-skills:fluid-motion-design` · `anthropic-skills:motion-director-gates` · `dataviz` für Zahlengrafiken (H.17, 1.06–1.14, 2.16, 2.20, 2.24–2.28, 3.14, 3.35–3.38, 3.42, 4.12, 4.15, 5.03–5.05, 5.23, 5.43–5.48): eine Achse, Balken an der Grundlinie mit runden Enden, Direktlabels, Text in Text-Tinten, Farbe nach Bedeutung (Cyan Maschine, Gold Mensch). Bauagenten auf Opus 5.6, Denkstufe max (§13.16, §14.7).

## 15. Prüfungen (§13.9, §13.15, §13.16)

Pro Paket vor dem Render: Kritikrunde der Animation (§13.16); Kontaktbogen (Stills je Zeile, `tools/sheet.py`) gegen Skript UND Gates („zeigt das Bild den Satz?“); 8-Bild-Streifen jeder Kamerafahrt (§13.11); `tools/calm.py --scale 1280:720 --sub 170` (Schnitte/min ≤ 0,9, mafd-Median ≤ 0,43, statische Bilder < 5 %, keine stille Stelle > 2 s); `tools/smooth.py` ohne POP außerhalb geplanter Übergänge/MR; `tools/seam.mjs` an jeder Paketgrenze; Bild-Check §13.14 (Figuren aufrecht, Palette streng). Kit-Änderungen: `node tools/kitsheet.mjs` ansehen.

## 16. Render

```
cd films/111-2027/code && npm install           # einmal (@napi-rs/canvas 0.1.100, kein Chromium nötig)
python3 tools/shots111.py                       # nach jeder Timing-Änderung: docs/shots.md + data/rows.json + Anteil
node render.mjs --snap 1,40,150,960 --dir /tmp/claude-0/f111/snaps --scale .5   # Standbilder
node render.mjs --out /tmp/claude-0/f111/p1.mp4 --from 0 --to 336 --scale .5     # Paket-Vorschau
bash tools/shards.sh                            # ganzes Bild parallel → /tmp/claude-0/f111/picture.mp4
bash tools/final.sh                             # Master + eingebrannte Untertitel + Check (§14.4)
bash tools/rebuild.sh CLIPDIR                   # nach echten Clips: Ton, Shotliste, Frames, Bild, Master
```
