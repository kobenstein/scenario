# Motion-Kritik #113 „The Biggest AI Boom Has Barely Begun“

## Hook – Runde 1 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: Kontaktbogen alle 0,5 s (`/tmp/claude-0/f113/hook_sheet.jpg`), Übergangsbogen (`hook_transitions.jpg`), Einzelbilder aus `hook_ton.mp4` (8,8 / 11,5 / 16,5 / 23,5 s), `timing.json` H.01–H.10, MOTION.md §5 und §11, REGELN §13, `motion-director-gates`, `scenario-motion` (Motion-Kritiker).
Hinweis: `hook_ton.mp4` ist nur 25,0 s lang, H.10 (25,58–27,25) habe ich nur im stummen Kontaktbogen gesehen.

### Noten

| Kriterium | Note | Begründung kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 6 | Titel, fünf Menschen, Zähler, ungeöffnete App, Weltkarte, 4 in 5, Verhältnisbalken: stark. Schwach: „headline“ (H.09) sind textlose Balken, „Billions of people“ ist nur Textur, „still to come“ (H.10) zeigt nichts, was kommt. Die Weltkarte zeigt viele helle Cyan-Punkte und liest sich eher wie „die meisten nutzen es“. |
| (b) Bewegung/Kamera | 6 | Schub im Hafen, Iris, Rückzug zur Welt und Fluss in den Balken sind gut. Der Raum mit den fünf Menschen steht aber 7 s (5,3–12,5) in einer festen Einstellung, die Balken-Strecke 9 s (18,6–27,3) ebenfalls fast fest. Das verstößt gegen die Hook-Regel „neues Bild alle 2–3 s“. |
| (c) Übergänge | 7 | Iris aus dem gelben Mantel, Figuren werden Punkte, Punkte werden Weltkarte und dann Balken: Träger nach §13.5a, keine Blenden. Abzug: 12,85–13,1 fast leeres Schwarzbild mit fünf Punkten; der Schlagzeilen-Turm verlässt das Bild oben angeschnitten. |
| (d) 5-Sekunden-Test | 7 | Bild 0 ist schön und passt zum Thumbnail, der Titel steht ab 2,5 s. Aber der Titel klebt am oberen Rand (bei 4,85 s abgeschnitten, „boom“ berührt bei 2,5 s die Zeile), und das Boot mit dem gelben Mantel ist am Handy nur ein paar Pixel groß. Es passiert kein Ereignis, das „Boom“ sagt. |
| (e) Abwechslung gegen frühere Filme | 6 | Dot-Map und Verhältnisbalken sind neu. Goldscheibe mit Goldpfad am Horizont liegt nah an #95 („road to a golden sunrise“). Der Stapel aus Schlagzeilen-Streifen sieht aus wie ein Server-Rack (#105 „server panel“). |
| (f) Lesbarkeit Handy/TV | 5 | Labels REALLY USE A.I., UNOPENED, OF WORKING AGE · DON'T USE A.I. YET, BILLIONS und STILL TO COME sind zu klein bzw. zu schwach (≈16–34 px, STILL TO COME bei 26,5 s fast unsichtbar). Der Zähler 1 OF 5 ist klein und steht in der Ecke. Die Figuren sind dunkel auf Dunkel, und „4 in 5“ ist bei 21,45 s oben angeschnitten. |
| **Gesamt** | **6** | unter 8 → Runde 2 nötig, kein Render |

### Die 5 schwächsten Momente und was gebaut wird

1. **21,1–25,1 s · H.09 „Every headline … came from the one in five“** (`lib/f113_p1.mjs` `headline()`, `scenes/p1.mjs` Z. ~124–128)
   Die Balken haben keinen Text, der Stapel ist oben abgeschnitten und sieht aus wie ein Server-Rack. 4 s lang passiert kaum etwas.
   **Bau:** `headline()` bekommt echten Satz: cremefarbene Zeitungsstreifen mit kurzen, generischen Zeilen in Instrument Serif (≥ 44 px, z. B. „A.I. CHANGES EVERYTHING“, „THE A.I. RACE“, keine Marken oder Logos), leicht schräg, mit Spalten-Rand. Sie fächern auf „headline“ aus dem Cyan-Segment nach oben auf. Die Kamera kippt mit (fy folgt der Stapelspitze, Stapel bleibt unter y 120). Auf „one in five“ verbindet eine Cyan-Linie jeden Streifen mit Segment 1, die anderen vier Segmente bleiben dunkel.

2. **25,6–27,3 s · H.10 „The other four are still to come“** (Kit E `ratioBar`, `o.warm`; `K.label` STILL TO COME)
   Der Turm fliegt weg, und dann steht nur ein kleines, blasses Label da. Die vier Segmente tun nichts.
   **Bau:** Auf „other four“ leuchten die vier Segmente nacheinander warm-gold auf (`o.warm` je Segment, 120 ms Abstand, von links). Die Personen-Punkte darin richten sich auf und werden heller. STILL TO COME als `K.title` gold, ≥ 90 px, Wort für Wort auf der Stimme, dazu ein langsamer Schub in die vier Segmente. Das führt direkt zu H.11 („one of the four“) mit `o.you` im Segment.

3. **5,3–12,5 s · H.02–H.04, der Raum mit den fünf Menschen** (Kit B `folk`/`you`, `scenes/p1.mjs` P1.02–03)
   7 s dieselbe Totale, der Zähler klein oben rechts, Figuren dunkel auf Dunkel, das Handy-Leuchten winzig.
   **Bau:** drei Einstellungen nur über die Kamera. Auf „Count“ ein Schwenk zu den Ziffern, Zähler mittig oben mit ≥ 90 px. Auf „really use“ ein Schub auf Person 3 (z 1,0 → 1,35, fx auf das Handy), damit das Cyan groß wird. Auf „unopened app“ eine Seitfahrt zu Person 1, die Kachel mit ≥ 180 px und dann der Strich (`strike`). Danach zurück in die Totale für „whole world“. Die Figuren bekommen eine Randlicht-Kante (+15 % Helligkeit).

4. **12,85–17,5 s · Weg zur Weltkarte und „4 in 5“** (`dotWorld`, `worldDots`, `K.label`)
   Bei 13,05 s ist das Bild fast leer (nur fünf Punkte auf Schwarz). Auf der Karte leuchtet weit mehr als jeder fünfte Punkt cyan, sodass das Bild der Aussage widerspricht. Das Label darunter ist zu klein.
   **Bau:** Lichtkegel und Boden bleiben stehen, während die Figuren zu Punkten schrumpfen, und das Raster wächst ohne leeres Bild aus dieser Reihe. In `worldDots` genau 1 von 5 Punkten cyan, die anderen vier gedimmt indigo. Auf „don't use it“ bekommen diese vier einen Goldrand (wie in MOTION §5 geplant, im Bild fehlt er). OF WORKING AGE · DON'T USE A.I. YET mit ≥ 40 px.

5. **0–4,9 s · Titel und Boot (5-Sekunden-Test)** (Kit A `leitbild` `title`, `cam`)
   Der Titel steht zu hoch und wird beim Abflug abgeschnitten, das Boot ist am Handy nicht zu erkennen, und das Bild ist hübsch, aber ohne Ereignis.
   **Bau:** Titel auf y ≈ 250 wie in MOTION §5 geplant, Zeile 1 mit 130 px, HAS BARELY BEGUN mit ≥ 64 px. Der Kameraschub wird stärker: 1,00 → 1,15 auf das Boot (fx 956, fy 800), sodass der Mantel bei 5 s ≥ 40 px hoch ist. Auf „boom“ ein echter Lichtstoß der Scheibe (Halo +25 %, Glint-Welle sofort statt erst bei 3,44 s), und die `boats`-Welle (Kit A) setzt schon im Hook ein. Das unterscheidet das Bild auch deutlicher von #95.

### Kleinere Punkte für Runde 2
- „Billions of people“ (19,4–20,6): BILLIONS ≥ 60 px. Die Füllung bei einem kurzen Schub lesbar als kleine Figuren zeigen, nicht als Punktraster.
- „4 in 5“ bei 21,45 s oben angeschnitten: vor dem Kameraschwenk ausblenden oder mitführen.
- Der Hook-Ton-Export endet bei 25,0 s, sollte aber bis 28 s gehen, damit H.10 mit Ton geprüft werden kann.
- Messwerte (Schnitte/min, `calm.py`, stille Stellen) lagen nicht vor und gehören in Runde 2.

**Status:** Note 6, nicht frei zum Render. Runde 2 nach Umbau der fünf Punkte.

## P1 – Runde 1 (Hook: Runde 2) · H.01–1.46, 0–244 s (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: eigene Kontaktbögen aus `p1_ton.mp4` (Stand 19:14), Hook 0–30 s alle 0,5 s, danach alle 1 s; Einzelbilder 960 px bei 2,6 / 4,6 / 16,5 / 24,8 / 45,5 / 53 / 153 / 155,5 / 205 / 213 s; Wow-Strecke 152,4–157,8 s in 0,3-s-Schritten. Dazu `timing.json`, `shots.md`, REGELN §13, `scenario-motion` (Motion-Kritiker), `motion-director-gates`. `p1_sheet.jpg` ist älter und wurde nicht benutzt. Messwerte (Schnitte/min, `calm.py`, stille Stellen) lagen nicht vor.

### Hook – Prüfung der 5 Punkte aus Runde 1
1. **H.09 Schlagzeilen:** ✓ gelöst. Die Streifen sind cremefarben, haben echte Zeilen, eine Cyan-Linie führt zum Segment, der Server-Rack-Eindruck ist weg. Rest: Bei 25,0 s stößt die Turmspitze an den oberen Rand.
2. **H.10 STILL TO COME:** ✓ gelöst. Die vier Goldränder leuchten, der Titel ist groß und gold und führt sauber zu H.11.
3. **Raum mit fünf Menschen:** ✓ weitgehend gelöst. Der Zähler steht groß und mittig, es gibt Schwenk und Schub, die UNOPENED-Kachel ist groß und wird durchgestrichen. Die Figuren sind weiter dunkel auf Dunkel.
4. **Weg zur Karte / 4 in 5:** ~ halb gelöst. Es gibt kein leeres Bild mehr, und Label und Zahl sind gut lesbar. Aber auf der Karte leuchten weiter deutlich mehr als 1 von 5 Punkten hell-cyan, und der Goldrand an den vier Fünfteln ist im Bild nicht zu sehen.
5. **Titel/Boot (5-s-Test):** ~ halb gelöst. Der Titel wird nicht mehr abgeschnitten, und auf „boom“ laufen Lichtring und Boots-Welle. Der Titel steht aber noch bei y ≈ 140–220 statt ≈ 250, und einen stärkeren Schub aufs Boot gibt es nicht: Der Mantel ist bei 4,6 s etwa 30 px hoch.
**5-Sekunden-Test (0–20 s):** besteht jetzt knapp. Bild 0 ist schön, der Titel ist ab 2,5 s lesbar und es gibt ein Ereignis. Spätestens alle 3 s kommt ein neues Bild. **Hook-Note jetzt 7.**

### Noten P1

| Kriterium | Note | kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 7 | Stark: Cover-Wand, Zeitlinie mit SPOTIFY, 45, die Story-Karte, die sich selbst schreibt, die Straße mit Bäckerei, Lieferwagen und Büro, 3 in 4, Preisliste → Entwürfe, $1.00 → < $0.10. Schwach: H.34 „every word is wrong“ (nur THE END wird gestrichen), die Seekarte ist nur Text auf Fläche, der Wow 1.18 zeigt kein „staring at the boats“. In `shots.md` steht ab H.11 bei „zeigt wörtlich“ überall noch TODO (§13.1). |
| (b) Bewegung/Kamera | 6 | Der Hook-Raum lebt jetzt. Lange, fast feste Einstellungen: Laterne 82–90 s, Zeitlinie 50–55 s, Seekarte 136–142 / 212–217 / 236–244 s. |
| (c) Übergänge | 7 | Meist gibt es Träger (Karte → Pin → Karte → Straße, Story-Karte, Handy). Fast leere Zwischenbilder bei 41,0 (Tisch kollabiert zur Linie), 143,0, 153,0 (leere Fläche vor dem Leitbild) und 159,0 s. 131 s mit Riesenbuchstaben wirkt roh. |
| (d) Abwechslung | 7 | Viele eigene Motive. Die Seekarte kommt 3× fast identisch vor (leeres Blau + Hafenecke). |
| (e) Lesbarkeit Handy/TV | 6 | Abgeschnitten: „EARLY“, „A.I. PODCASTS“, „JUNE 2025“ bei 44–47 s; „$1.00“ und „2023“ bei 205–210 s. „2×“ liegt auf EXPECTED, NOW ist fast unsichtbar (205 s). Figuren auf der Straße sind klein. |
| (f) Schönheit/Komposition | 6 | Hafen, Laterne, Bäckerei innen und Straße sind schön. Die Seekarten-Szenen sind flach hellblau ohne Grain-Tiefe, zu blau und zu leer (≈ 25 s in P1). Zeitlinie und H.20 sind ebenfalls leer. |
| **Gesamt** | **6,5** | unter 8 → Runde 2 nötig, kein Render |

### Die 8 schwächsten Szenen und was gebaut wird

1. **135,8–142,6 · 211,8–216,6 · 235,8–244 s · 1.13–1.14, 1.37–1.38, 1.45–1.46 Seekarte**: Leere, flache hellblaue Fläche mit kleiner Hafenecke. Sie sieht nicht nach Seekarte aus und ist zu blau.
   **Bau:** Hintergrund Indigo-Nacht mit Grain und Vignette statt Flächenblau. Echte Seekarten-Grafik: Tiefenlinien, ein dünnes Gitter, Kompassrose, Hafen ≥ 1/3 Bildbreite mit vielen vertäuten Booten, auf dem offenen Wasser 3–4 Boote mit Kielspur. Langsame Draufsicht-Drift (fx +40 px/s). Bei 1.37–1.38 sind die Boote im Hafen sichtbar in vier Gruppen geteilt (die vier dunklen Segmente). Bei 1.45 öffnet sich das Hafentor sichtbar (zwei Molenarme schwenken auf), und dein Boot ist ≥ 60 px groß.
2. **152,4–157,8 s · 1.18–1.19 Wow (Leitbild-Anker 2)**: Bei 153,0 s ist das Bild leer, danach kommt dieselbe Totale wie im Hook. „Staring at the boats“ ist nicht zu sehen, und der Rückzug ist schwach. Der Wow trägt nicht.
   **Bau:** Die Boots-Avatare im Feed fliegen aus dem Handy und werden die Boote im linken Hafen. Start eng auf dem Hafen (z 2,2, fx ≈ 380, fy ≈ 820). Auf „Look at the ocean“ ein Rückzug 2,2 → 1,0 mit Neigung zur Scheibe, die Glint-Welle läuft übers Wasser, der Lichtstoß fällt mit dem Musik-Abschnitt zusammen. Die leere Fläche bei 153 s fällt weg.
3. **41,0–55,5 s · H.16–H.21 Zeitlinie**: Labels links abgeschnitten (EARLY, A.I. PODCASTS, JUNE 2025). 50–55 s ist das Bild zu 85 % leer (kleine Figur, Linie, ?-Kiste), obwohl H.20 die Kernfrage stellt.
   **Bau:** Die Kamera hält die ganze Linie im Bild (JUNE 2025 bei x ≥ 160), EARLY gold ≥ 60 px. H.20 mit Maßstab ×1,6: Du ≥ 160 px, A YEAR als Kiste ≥ 140 px. Auf „can't be wiped out in a day“ fährt der dunkle 1-DAY-Wischer von rechts, an der Kiste steht ? in Gold und darüber als Typo CAN'T BE WIPED OUT ≥ 56 px.
4. **81,2–90,0 s · H.29–H.31 Laterne**: 8 s dieselbe Einstellung, die Figur ist klein. Das Denkbild für „a machine should be able to do“ zeigt Notiz + Disc nur klein.
   **Bau:** drei Einstellungen. „why you feel late“: Schub auf die Karte in der Hand (z 1,0 → 1,6). „stopped you once“: Die Figur bleibt mitten im Schritt stehen, die Karte zieht den Arm nach unten. „You had a thought“: Die Gedankenblase wächst auf ≥ 320 px, darin ein konkreter Arbeitsgegenstand (Formularstapel), den der Cyan-Disc abarbeitet (Stapel schrumpft).
5. **97,8–101,6 s · H.34–H.35 „Almost every word … is wrong. Even the ending.“**: Die Karte steht fast unverändert da, nur THE END wird gestrichen.
   **Bau:** Auf „every word“ laufen Stahl-Striche Zeile für Zeile über alle fünf Zeilen (120 ms Abstand, von oben), und die Karte zittert kurz. Auf „Even the ending“ reißt der Stempel THE END diagonal und kippt. Leichter Schub auf die Karte (z 1,0 → 1,2).
6. **158–166 s · 1.20–1.22 „Why is the water still empty? … a bakery simply doesn't need it.“**: Bei 159 s ist fast nur ein ? auf Flächenblau zu sehen. Die Antwortkarten schweben im Leeren, die Bäcker-Kachel ist klein (≈ 70 px).
   **Bau:** Hintergrund wie in Punkt 1 (Seekarte Nacht) und das ? über dem leeren Wasser. Die beiden Antwortkarten mit Goldrand und ≥ 40 px Schrift. Auf „bakery“ wächst die Bäckerfront mit Kuchen im Fenster auf ≥ 240 px. Auf „doesn't need it“ eine Cyan-Disc-Linie zur Front, die mit einem Stahlstrich endet und dort NO NEED? markiert.
7. **205–210 s · 1.34–1.35 Ausgaben ×2 / mehr Jobs**: Links sind $1.00 und 2023 abgeschnitten. „2×“ liegt auf EXPECTED, NOW ist fast unsichtbar, und die Kachelwand überdeckt die EXPECTED-Linie.
   **Bau:** Den Preis-Teil (2023/TODAY) bei „spending“ nach links ausblenden statt aus dem Bild schieben. Den Ausgaben-Teil mittig neu rahmen: LATE 2025 → NOW, 2× über dem NOW-Balken mit ≥ 80 px und ohne Überlappung, NOW cremefarben. Die Job-Kacheln wachsen aus dem NOW-Balken nach oben und rechts, nicht über die gestrichelte Linie.
8. **12,5–18,0 s · H.05–H.06 Weltkarte (Rest aus Hook-Punkt 4)**: Das Bild widerspricht weiter „4 in 5 don't use it“.
   **Bau:** In `worldDots` genau jeder 5. Punkt cyan (Helligkeit 1,0), die anderen gedimmt Indigo (≤ 0,35). Auf „still don't use it“ der Goldrand an den vier Fünfteln (Rand 1,5 px, gold, 40-ms-Welle von Afrika aus).

### Kleinere Punkte
- Titel H.01 auf y ≈ 250 und Schub 1,00 → 1,15 aufs Boot, wie in Runde 1 gefordert. Der Mantel soll bei 5 s ≥ 40 px hoch sein.
- 41,0 / 143,0 / 159,0 s: fast leere Zwischenbilder. Das Objekt soll führen (Tisch → Linie ohne Leerphase, Seekarte → Handyrand mit Hafen im Bild).
- 131 s Riesenbuchstaben „COUP… / SAN F“: Der Flug durch die Karte wirkt roh. Lieber fliegt nur ON YOUR STREET als Label zur Straße.
- Bei 25,0 s stößt der Schlagzeilen-Turm an den oberen Rand: den Stapel auf 4 Streifen begrenzen oder fy mitführen.
- 1.39–1.42 Straße: Figuren ≥ 120 px (Schub z 1,0 → 1,3 auf die Tür, an der geholfen wird), Helfer-Gelb früher erkennbar.
- `shots.md`: „zeigt wörtlich“ für H.11–1.46 ausfüllen (§13.1), sonst ist (a) nicht prüfbar.

**Status:** P1 Note 6,5 (Hook 7), nicht frei zum Render. Runde 2 nach Umbau der 8 Punkte.

## P2 – Runde 1 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p2_ton.mp4` (234,3 s, Video-Zeit v = Filmzeit − 245,97 s), `p2_transitions.jpg`, `p2_sheet.jpg`, ein Standbild pro Zeile 2.01–2.79 (`/tmp/claude-0/f113/c2r1/lines_0..3.jpg`), Leer-/Standbild-Scan alle 0,5 s, Clip-Rahmen aus dem Übergangsbogen (480,5–481,6) und dem Anfang von `p3_ton.mp4`. REGELN §13, `scenario-motion` (Motion-Kritiker), `motion-director-gates`.

### Noten

| Kriterium | Note | Begründung kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 7 | Stark: Modellreihe, Schuhkarton, App/Modell, Labs, Wochenleiste, „every second time“, Ledger mit Haken, Thomson-Reuters-Turm, 1 a month → 11 days, Story-Karte mit Streichungen, Handy. Schwach: „a chill“ (2.43) ohne Kälte, „one season“ (2.63) nur ein Pixelbalken ohne Label, „Nobody announces“ (2.41) als blasser Fleck, „astonishing / useless“ (2.28–2.29) ohne Bildwechsel, „timing“ (2.79) fehlt. |
| (b) Bewegung/Kamera | 7 | Büro-Fahrten, Ledger-Folge und Korridor der Kartons tragen. Das Büro steht von 2.05 bis 2.09 (v 14–26) fast in derselben Totale, die Häkchen-Reihe 2.27–2.29 rund 6 s fest. |
| (c) Übergänge | 7 | Gute Träger: Scheibe → Labs → Laptop-Schirm, Ledger → Wochenleiste, TUE-Kachel → Kanzleiturm, Story-Karte → Modellreihe. Fast leere Zwischenbilder: v 143,5 (389,5: nur kleine TUE-Kachel), v 175,5–179 (421,5–425: ein kleiner Karton auf Schwarz, ~4 s), v 206–207 (452: eine Scheibe allein). |
| (d) Abwechslung | 7 | Schuhkarton-Welt, Regal-Korridor, Story-Karte sind neu für den Kanal. Die Cyan-Scheibe mit Ringen kommt in P2 sechsmal als Hauptmotiv (2.01, 2.14, 2.17, 2.32, 2.53, 2.72) – zu oft. |
| (e) Lesbarkeit Handy/TV | 6 | Überlagerungen: „the labs“ über „A HANDFUL OF COMPANIES“ (2.18), „an opening“ über „FOR A FEW WEEKS · ONLY YOU KNOW“ (2.48), „LEGAL“ über „ADD-ONS“ (2.57), „BILLING“ über die Überschrift (2.66). Überschriften oben angeschnitten: EVERY TRADE · ITS SHOEBOX, A TUESDAY IS COMING (2.64–2.67), HUD-Quellzeilen bei y≈0 (2.33–2.42, 2.59). Kleine Labels: BOOKKEEPING, Wochenstreifen 2.58, Clip-Bauchbinde. |
| (f) Schönheit/Komposition | 7 | Büro unter der Lampe und Ledger-Bilder sind schön. 2.33–2.42 (v 92–112) liegt ein milchiger Lila-Grau-Schleier über allem (Mittelwert-Helligkeit bis 100 statt ~45), das wirkt ausgewaschen, nicht nach Editorial-Nacht. 2.61 und 2.72 fast leer. |
| **Gesamt** | **7** | unter 8 → Runde 2 nötig, kein Render |

### Clip-Rahmen (Altman, C1)
- **In den Clip (2.79 → C1, 480,3–481,6):** Das Video-Fenster im ChatGPT-Handy wächst zum Clip-Rahmen – guter Träger, keine Blende. Abzug: 2.79 „listen to what he says about timing“ zeigt kein Timing, und zwischen 480,9 und 481,3 ist der Rahmen ein leeres, hochkant-schwarzes Rechteck mit angeschnittener Hand. Die Bauchbinde SAM ALTMAN · CEO, OPENAI ist zu klein (~14 px bei 1080).
- **Aus dem Clip (C1 → 2.80, Anfang P3):** Das Clip-Fenster schrumpft in die TUE-Kachel der Wochenreihe – stark, passt zu „A new Tuesday“. In Ordnung.

### Die 7 schwächsten Szenen und was gebaut wird

1. **v 175,3–182 (421,3–428,1) · 2.61–2.62 „Think how long it took you … Years, probably.“** (`lib/f113_p2.mjs` YOUR TRADE, P2.31)
   4 s nur ein kleiner Karton links oben, das Bild ist fast leer.
   **Bau:** Karton mit ≥ 160 px mittig-links, schon auf „your own trade“ ein Werkzeuggürtel/Stempel daneben; der Jahresbalken YOU baut sich ab „before you could handle“ von links mit der Stimme auf (nicht erst bei 2.62); Achse 1/2/3 YEARS sofort sichtbar, Schub z 1,0 → 1,1 auf den wachsenden Karton.

2. **v 182–184,5 (428,7–430,8) · 2.63 „These models need about one season.“** (P2.31)
   Der Modell-Balken ist ein 10-px-Stummel ohne Wort, die Pointe geht verloren.
   **Bau:** Cyan-Balken THE MODELS mit ≥ 28 px Höhe, auf „one season“ läuft er auf ein Viertel der 1-YEAR-Strecke und rastet ein; daneben `K.title` „one season“ in Instrument Serif ≥ 72 px, dazu ein ×2-Karton in Cyan, der beim Balkenende aufspringt.

3. **v 92–112 (338–358) · 2.33–2.42 „Now a morning … Monday, you can on Tuesday.“** (Morgen-Szene, Farbschleier)
   Milchiger Lila-Grau-Schleier über Büro, Ledger und Straße; 2.41 „Nobody announces“ ist ein blasser Straßenausschnitt mit leerem Schild und angeschnittenem „NO HEADLINE“.
   **Bau:** Schleier auf ≤ 40 % Deckkraft und nach Indigo statt Grau tönen, Morgen nur als warmer Goldstreifen am Fensterrand (Bild bleibt Nacht-Palette). 2.41: das leere Zeitungsschild groß (≥ 30 % Bildbreite) in die Mitte, darauf eine durchgestrichene leere Schlagzeile, NOBODY ANNOUNCES IT ≥ 44 px; die Kamera fährt vom Schild zur Bürotür hoch.

4. **v 114–117 (360,9–362,9) · 2.43 „Your first feeling may be a chill.“** (P2.22)
   Die geplante kalte Cyan-Welle fehlt, das Bild ist identisch mit 2.44.
   **Bau:** vom Schirm läuft eine Cyan-Welle über Figur und Wand (0,4 s, Deckkraft 0,35), die Figur lehnt sich 6° zurück, am Fenster wächst Raureif vom Rand (weiße Kristall-Linien). Erst danach füllt sich die Wochenleiste (2.44).

5. **v 51–57 (297–303) · 2.17–2.19 „A handful of companies … the labs … swapping in better ones“** (P2.10)
   „the labs“ liegt auf „A HANDFUL OF COMPANIES“, und der Scheibentausch ist bei 2.19 kaum zu sehen.
   **Bau:** HANDFUL-Label ausblenden, bevor „the labs“ (≥ 80 px) einsetzt. Auf „swapping“ zwei Monolithen tauschen sichtbar: alte Scheibe gleitet 120 px nach unten und verblasst, neue, 20 % größere fällt von oben ein mit Lichtstoß – nacheinander, 0,5 s Abstand.

6. **v 77–84 (323–330) · 2.26–2.29 „Alone. About every second time. That is astonishing. And it is useless to you.“**
   6 s dieselbe Häkchen-Reihe, die Wende „astonishing → useless“ hat kein Bild.
   **Bau:** auf „astonishing“ Kamera-Schub auf die Häkchen, sie leuchten gold auf; auf „useless to you“ kippt die Reihe: jedes zweite Kästchen bekommt ein rotes-freies, cremefarbenes ✕ und die Reihe rutscht auf den Ledger, der in 2.30 schon dasteht (statt nur Schnitt).

7. **v 140–147 (386–393) · 2.51 → 2.52 Kanzlei → EARLY 2026** und **v 206–209 (452–455) · 2.72 „Who sees it first?“**
   Bei 389,5 steht nur die kleine TUE-Kachel auf leerem Blau; bei 2.72 eine einzelne Scheibe rechts unten, sonst leer (6. Einsatz der Scheibe).
   **Bau:** die TUE-Kachel des Kanzleiturms wächst direkt zur EARLY-2026-Kachel (Größe 60 → 220 px in 0,6 s, Turm bleibt bis 50 % der Bewegung sichtbar im Hintergrund). 2.72 statt Scheibe: drei kleine Figuren an drei Schreibtischen, nur einer hat ein Cyan-Leuchten im Laptop; WHO SEES IT FIRST? ≥ 60 px mittig.

### Kleinere Punkte für Runde 2
- Text-Kollisionen lösen: „an opening“ vs. FOR A FEW WEEKS (2.48), LEGAL vs. ADD-ONS (2.57), BILLING vs. Überschrift (2.66).
- Überschriften 2.64–2.67 und HUD-Quellzeilen mindestens 60 px unter den oberen Rand.
- Büro 2.05–2.09: auf „Every winter“ Schnee vor dem Fenster und ein kurzer Schub aufs Regal (MOTION P2.05 plant Schnee, im Bild fehlt er).
- 2.79 „about timing“: im Handy-Fenster eine kleine Uhr/Zeitleiste, die beim Aufziehen zum Clip mitwächst; Hand vor dem Aufziehen aus dem Bild nehmen; Bauchbinde ≥ 36 px.
- BOOKKEEPING-Namensschild ist in den Nahen (2.34–2.40) rechts angeschnitten („BOOKKEEP“).
- Cyan-Scheibe als Hauptmotiv höchstens 3× im Paket.

**Status:** Note 7, nicht frei zum Render. Runde 2 nach Umbau der sieben Punkte.

## P4 – Runde 1 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p4_ton.mp4` (319,9 s, Video-Zeit = timing.json − 790,47 s), je ein Einzelbild pro Satzzeile 3.44–S.50 + END (100 Bilder), Großbilder an 20 Stichstellen, `p4_transitions.jpg` (144 Übergangsbilder), Bildfolgen um 218 s, 231 s und 247,5 s, MOTION.md §6 Station 3b und Lösung, shots.md, REGELN §13, `motion-director-gates`, `scenario-motion` (Motion-Kritiker). Messwerte (Schnitte/min, `calm.py`, stille Stellen) habe ich nicht erhoben.

### Noten

| Kriterium | Note | Begründung kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 7 | Stark sind Dach und zwei Häuser, PROOF FAST → LATE, Jahresringe + 11-Tage-Ticks, at 30 / at 50 mit 1× / almost 2×, die Aufgabenliste mit THE LIMIT, YOUR PART, ANYTHING mit $2 million und Shutter, die Schuhkarton-Hände, IN / OUT / DUE auf den Wörtern, CHECKED, die Telefonlinien, $1 gegen $6, Both speeds und THE END gestrichen. Schwach: „Young.“ (3.53) leuchtet nicht auf, gestrichen wird erst bei 3.54. Bei „Put that in money“ (S.23) ist das Bild fast leer. S.25 zeigt keine Kunden, die hereinkommen, und S.27 weder Sommer noch HEAD START GONE. |
| (b) Bewegung/Kamera | 7 | Die Schwenks und Rückzüge sind motiviert (Tropfen → Chart, Fenster → Stadtraster, Karte → Box auf der Linie), dazu der Aufstieg über der Leitbild-Platte. Der Büro-Block (3.84–3.92, ~30 s) läuft in einem Raum mit kleinen Schüben. Die Gründer (3.56–3.57) und THE FEAR (3.65) stehen fast still. |
| (c) Übergänge | 7 | Fast überall verwandelt sich ein Träger aus der Szene davor (Hand → Ringe, Kontakte → Raster, Fenster → Stadt, Karte → Box, END → Platte, Notiz-Licht → Scheibe). Keine Blenden und keine harten Schnitte außer MR5. Abzug: 13,4 s fast leeres Bild (die Häuser fahren nach oben, 70 % des Bildes sind leer). Bei 91,6 s und 105 s bleiben angeschnittene Textreste stehen (`…man / …APRIL 2024`, `lion a year`). Der Fenster-Portal-Trick kommt ~6× vor. Und S.22 → S.23 ist kein Träger „Linien werden Geld“, sondern ein Schwenk ins Leere. |
| (d) Abwechslung | 7 | Gegen #95–#115 klar: keine Kurve, keine Münzen, kein Globus. Dach, Ringe und Aufgabenliste sind neu. Innerhalb des Pakets wiederholt sich die Hand mit dem Handy 4× (3.62, S.19, S.35, S.47) im gleichen Bildaufbau, dazu 30 s Großraumbüro. |
| (e) Lesbarkeit Handy/TV | 6 | Zu klein oder zu schwach: die Wochenstreifen bei „How much stays?“ (3.79, ~10 px Tage), die Kunden-Icons und YEAR-Zettel bei S.23/S.24, ONE CLICK (cyan auf blau, flau) sowie EVERY BOOKKEEPER · A WEEKLY PAGE, das über den Fenstern liegt (S.28). Bei 286 s klebt „The ending you want?“ in den Karten. „Open it.“ steht gelb auf weißem Bildschirm und ist unlesbar (303,7 s). YOUR PART läuft bei 3.67 rechts aus dem Bild. |
| (f) Schönheit/Komposition | 7 | Der Wow-Moment S.38–S.39 auf der Platte ist das schönste Bild des Films. Wochenseite, Holzringe und Both speeds sind gut. Leer oder zu blau: S.23 (219 s), S.25 (226,5 s), S.42 (Ladentür, sonst Fläche), die dunklen Gründer 3.56–3.57 und die blaue Fläche 3.78–3.79. |
| **Gesamt** | **7** | unter 8 → Runde 2, kein Render |

### Die 7 schwächsten Szenen und was gebaut wird

1. **303,4–304,9 s · S.50 „Open it.“** (`scenes/p4.mjs` Block Z `noteZ`)
   „Open it.“ steht gelb auf reinweißem Display und ist nicht zu lesen. Das ganze Display ist eine flache weiße Fläche.
   **Bau:** Die Notiz öffnet sich als Karte (IDEA-Zeile klappt auf, warmes Creme #F3E6C8 statt Weiß). Das Licht kommt warm-gold von der Notiz und flutet erst danach. „Open it.“ steht außerhalb des Displays links in Instrument Serif ≥ 110 px, creme mit Schatten, auf dem Wort. Die Flut folgt erst 0,4 s nach dem Wort.

2. **218,4–224,4 s · S.23–S.24 „Put that in money“** (Block S `moneyS`, Ausgang von P4.30)
   Ein Schwenk ins Leere, die Icons sind ~30 px, die drei YEAR-Zettel hängen rechts am Rand, die Mitte ist 1,5 s leer.
   **Bau:** Die Träger-Idee aus MOTION §7 bauen: Die drei Anruflinien (Bäcker, Klempner, Zahnarzt) fallen nach unten und werden je eine Zahlungsleiste. Die Icons stehen mit ≥ 64 px links an den Leisten. Der eine YEAR-Zettel steht in der Mitte (≥ 120 px breit) und zerfällt auf „every month“ in 12 Monatszettel, die nach links und rechts auf die Leiste springen (40 ms Versatz). WAS ONCE A YEAR steht durchgestrichen klein darunter.

3. **224,4–230,4 s · S.25 „makes room for clients you used to turn away“** (Block S, zweiter Teil)
   Fünf Goldtage oben und eine einzelne Figur unten rechts. 80 % des Bildes sind leer, und es kommt niemand „herein“.
   **Bau:** Der Wochenstreifen bekommt Breite: MON–FRI als große Kacheln (je 220 × 140 px) in Bildmitte. Die frei gewordenen Stunden (Do/Fr) öffnen sich wie Türen-Lücken im Streifen. Drei bis vier Kunden-Silhouetten (≥ 260 px hoch) gehen von links in diese Lücken, dazu das Label CLIENTS YOU TURNED AWAY ≥ 40 px. Danach Schwenk zu $1 | $6 wie jetzt.

4. **231,2–238,2 s · S.27–S.28 „By summer, the head start is gone … one click“** (Block T `townT`)
   Das Stadtraster ist abstrakt: Sommer ist nur ein kleines Pill-Label, HEAD START GONE fehlt. ONE CLICK ist cyan auf blau und flau, und die Unterzeile liegt über den Fenstern.
   **Bau:** Den Sommer zeigen: warmer Himmelsstreifen oben, Bäume als dunkelgrüne Kreise zwischen den Häusern. Auf „head start is gone“ ein goldener Vorsprungsbalken über deinem Fenster, der auf Bodenhöhe einschrumpft, mit dem Label HEAD START → GONE (≥ 48 px). ONE CLICK wird ein großer cremefarbener Knopf mit dunkler Schrift (≥ 300 px breit) in Bildmitte. Auf „one click“ leuchten alle Fenster gleichzeitig. Die Unterzeile kommt auf eine dunkle Platte unter dem Raster.

5. **285,4–295 s · S.42–S.46 Ladenfenster „Is that the ending you want too?“ / Abo / Kurs** (Block Y `barY`)
   Bei 286 s überlappt der Titel noch die Karten, das Bild zeigt eine halbe Ladentür vor leerer Fläche. Danach steht das Abo-Board 8 s lang fast gleich, nur mit Zusätzen.
   **Bau:** Die Kamera erst nach dem Wegräumen der Karten absenken, den Titel auf y ≥ 180 setzen. Das Schaufenster der Bäckerei frontal und ganz (Kuchen im Fenster, warmes Licht) zeigen. SUBSCRIBE erscheint als Kreideschrift auf der Scheibe. Auf „how films like this are made“ ein Schub in den Bildschirm, in dem ein Mini-Kontaktbogen dieses Films läuft. Auf WAITLIST · PINNED wird der Zettel wie jetzt angepinnt und gleich zum Träger in die Notiz.

6. **108,5–117,6 s · P4.16 3.78–3.79 „no ground to build on / how much stays“** (Block K `seaK`)
   Die Fläche ist sehr blau und leer, das Haus ist klein (~120 px), und es sinkt kaum sichtbar. Die Wochenstreifen sind ~10 px und damit unlesbar.
   **Bau:** Das Haus doppelt so groß (≥ 260 px) auf einer goldenen Sandbank, das Wasser steigt sichtbar über die Fenster (1,5 s). NO GROUND TO BUILD ON steht ≥ 48 px. Bei 3.79 nur ein Wochenstreifen, Tage je ≥ 90 px. Die Wochen danach lösen sich nacheinander im Nebel auf, HOW MUCH STAYS? / HOW LONG? in Serif ≥ 90 px. Die Himmelsfläche im oberen Drittel 20 % dunkler.

7. **32,4–34 s · 3.53 „Young.“ und 13,1–13,8 s Übergang 3.47 → 3.48** (Block A `roofA`/Pan, Block THE STORY P4.07)
   Bei „Young.“ passiert nichts, das Wort bleibt grau im Fließtext. Beim Pan zum Chart ist das Bild ~0,6 s fast leer.
   **Bau:** Auf „Young.“ hebt sich YOUNG aus der Karte (Scale 1 → 1,6, gold), Kamera-Schub auf die Zeile. Der Strich kommt erst auf „forty-five“, und die 45 wird auf dieser Zeile hineingeschrieben. Den Pan auf 0,8 s kürzen und den Chart mit `pre` 0,3 früher aufbauen, sodass die Balken schon steigen, während der Tropfen fällt (kein leeres Bild > 0,2 s).

### Kleinere Punkte für Runde 2
- 91,6 s und ~105 s: Reste der Altman-Karte bzw. „lion a year“ hängen angeschnitten am linken Rand. Ausblenden, bevor die Kamera weiterfährt.
- 3.67 (~73 s): YOUR PART und die Figur laufen rechts aus dem Bild. fx um ~120 px nach rechts oder Label nach links.
- 3.56–3.57: Die Gründer sind dunkel auf dunkel. Randlicht wie im Hook, beide ≥ 260 px hoch, at 30 / at 50 näher an die Figuren.
- Hand mit Handy 4× gleich gebaut: S.35 (erster Anruf) als Draufsicht auf den Schreibtisch bauen, mit der Kontaktliste als Karte und einem warmen Avatar ≥ 80 px.
- 3.84–3.92 Großraumbüro (~30 s): Ein Wechsel der Einstellung bei 3.89 (Seitansicht, beide Gesichter im Bildschirmlicht, die Kollegin sichtbar) statt des Lichtkegels ins Leere.
- S.38: Die Wortabstände in STILL TO COME sind zu weit (Wort-für-Wort-Lücken bleiben stehen). Nach dem letzten Wort schließen.

**Status:** Note 7, nicht frei zum Render. Runde 2 nach Umbau der sieben Punkte.

## P3 – Runde 1 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p3_ton.mp4` (297,85 s, Video-Zeit 0 = Film 492,62 s nach aktuellem Build), je Satzzeile 2.80–3.43 ein Bild in der Satzmitte und eines am Satzende (184 Bilder), alle 41 Übergänge mit je 5 Bildern (−0,45 bis +0,6 s), Vollbilder bei 83,4 / 206,8 / 216,9 / 235,2 s, MOTION.md §6 (P3.01–P3.42), §8, §11, REGELN §13, `motion-director-gates`. Alle Zeiten unten sind **Video-Zeit in p3_ton.mp4**.
Messwerte (Schnitte/min, `calm.py`, stille Stellen) habe ich nicht gemessen.

### Noten

| Kriterium | Note | Begründung kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 7 | Stark: Wochenleiste mit TUE, Jasper-Box → 70,000 → $1.5 BILLION → ChatGPT-Ring mit Anzeigen und FORECAST CUT, Feld mit FIRST-Fahne, HEAD STARTS in Wochen, OpenClaw mit Sternhaufen, Grundriss mit LEGORA'S PEOPLE, Kuchen-Zettel vs. Jasper-Anzeige, Zwei-Geschwindigkeiten-Linien. Schwach: ONE FELL / ONE FLEW (3.15–3.16) liegt außerhalb des Bildes, „minus a fifth“ (3.10) sieht man nicht, „two speeds“ (3.22) ist ein leeres Bild, und das Fenster „only you know“ (2.110) ist nur ein Pixelpunkt. |
| (b) Bewegung/Kamera | 6 | Vieles sind Diagramme, die stehen und langsam schieben. Gute Fahrten gibt es bei Leitbild 3 (2.106–2.107), auf den Steg mit dem Handy (2.115→2.116) und beim Schwenk auf den Stapel und dann ins Büro (3.40–3.41). Der Wow-Moment von Station 3 (3.31–3.33) hat zwar den Rückzug, aber die sechs Balken „türmen“ sich nicht, weil sie nur etwa halb so hoch wie das Bild sind. |
| (c) Übergänge | 6 | Es gibt gute Träger, zum Beispiel Kachel → Lichttropfen, Fahrspur → Schreibtisch, Balken → Goldpfad im Leitbild, App → Handy am Steg, Kuchen-Zettel → Bäckerei-Fenster und Stapel → Wasser. Dagegen stehen drei Mal dieselbe Kreis-Iris (≈ 7,9 · 113,6 · 164,9 s) und mindestens fünf Mal derselbe Trick „Bild schrumpft als Rechteck ins nächste“ (≈ 16,7 · 45,9 · 70,0 · 87,4 · 107,6 · 121,9 s). Dazu kommen eine Wischblende per Senkrechtlinie (3.03→3.04, ≈ 172,8 s) und eine Cyan-Fläche, die als Wischer von rechts hereinfährt (3.30→3.31, ≈ 259,1 s). Bei ≈ 63,0 s ist das Zwischenbild fast leer (nur ein Balken und der Mond). |
| (d) Abwechslung | 6 | Gegen frühere Filme ist P3 sauber: keine Kurve, keine Münzen, kein Globus. Innerhalb des Pakets wiederholt sich aber das Seekarten-Becken mit Booten fünf Mal (2.83–2.86, 2.94–2.96, 2.117–2.119, 2.120–2.121, 3.01), und Balkendiagramme kommen sechs Mal vor (HEAD STARTS, Aktien-Blöcke, Legora, zwei Linien-Charts, $1/$6). |
| (e) Lesbarkeit Handy/TV | 6 | Abgeschnitten sind ONE FELL / ONE FLEW (unterer Rand) und 12 WEEKS (linker Rand, man liest „2 WEEKS“, 83,4 s). Zu klein sind das eigene Fenster in der Stadt (≈ 10 px), die Symbole auf den Ergebnis-Karten (3.36–3.39) und die Labels THE BOOKS THAT ADD UP / THE ROOF … (≈ 20 px). Das HUD oben links ist winzig und auf dem Aktien-Crash (3.11–3.12) falsch: dort steht BESSEMER · 1 APRIL 2026 statt ITPRO · 5 FEB 2026. |
| (f) Schönheit/Komposition | 7 | Die Palette ist sauber Editorial-Nacht. Leitbild 3, Steg in der Dämmerung, Café unter Blüten, Bäckerei bei Nacht und das Großraumbüro sind schön. Abzug für die fast leeren Bilder (3.22; 3.31 als reine Cyan-Fläche ohne Inhalt ≈ 259–262 s) und für die Seekarten-Strecke, die flach und sehr blau ist. Beim Kanal-Aufruf (2.122–2.125) liegen die Balken auf dem Bürofenster. |
| **Gesamt** | **6** | unter 8 → Runde 2 nötig, kein Render |

### Die 7 schwächsten Szenen und was gebaut wird

1. **215,5–219,1 s · 3.15–3.17 „One fell. One flew. What was different?“** (P3.31)
   Die beiden kurzen Sätze sind der Akzent des Abschnitts (MOTION §8), aber ONE FELL / ONE FLEW steht unterhalb des Bildrands. Das Bild bleibt das Legora-Diagramm, ein symmetrisches Bild gibt es nicht.
   **Bau:** ein eigenes Motiv. Die Kamera zieht aus der Blockreihe heraus, und zwei Säulen rücken symmetrisch zur Bildmitte: links der Thomson-Reuters-Turm, dessen oberes Fünftel auf „fell“ abbricht und als Block zu Boden fällt (Staub, Stahl), rechts der Goldbalken, der auf „flew“ noch einmal 15 % steigt (Glint). ONE FELL / ONE FLEW in Instrument Serif mit ≥ 90 px über den Säulen, jeweils auf das Wort, y < 820. Das `?` mit ≥ 160 px in der Mitte auf „different“. Die übrigen Blöcke dunkeln auf 30 % ab.

2. **233,3–236,4 s · 3.22 „So this boom runs at two speeds.“** (P3.34)
   3 s lang ein fast leeres Bild: „two speeds“, zwei Linienstummel von 40 px und eine Achse.
   **Bau:** Auf „two speeds“ starten beide Linien sofort aus dem Blick der beiden Figuren in 3.21 (Plug-in und Legora-Person werden die Startpunkte, Träger nach §13.5a). Cyan schießt in 0,6 s über 70 % der Breite, Amber kriecht. Dazu eine Zeitachse mit Ticks WEEKS · MONTHS · YEARS (≥ 36 px) und TWO SPEEDS mit ≥ 110 px. Die Kamera fährt leicht seitlich mit der Cyan-Spitze und lässt Amber zurück.

3. **195,4–205,0 s · 3.10–3.11 „Thomson Reuters lost almost a fifth … more than $800 billion“** (P3.29)
   Den Verlust eines Fünftels sieht man nicht, das Label „almost a fifth“ klebt auf dem Turm, und „other towers hit too“ geht unter. Auf dem Crash steht das HUD BESSEMER · 1 APRIL 2026, also die Legora-Quelle.
   **Bau:** Thomson Reuters als einzelner Turm in der Mitte (≥ 600 px hoch). Auf „a fifth“ wird das oberste Fünftel gold umrandet, rutscht ab und fällt, und eine Klammer −⅕ mit ≥ 80 px erscheint daneben. Auf „not the only one“ fahren links und rechts weitere Türme ins Bild und verlieren ihre Spitzen in einer Welle (80 ms Abstand). Danach Rückzug auf die lange Wand mit −$800 BILLION. Das HUD wird in diesem Shot ITPRO · 5 FEB 2026, BESSEMER erst ab 3.12.

4. **97,8–110,0 s · 2.110–2.111 „That first winter, you are the only bookkeeper … gets through everyone's“** (P3.16)
   Die Stadt von oben ist ein flaches Rasterraster, Schnee ist nicht zu erkennen, das eigene goldene Fenster misst ≈ 10 px, die Scheibe ≈ 20 px. Am Handy liest man nichts.
   **Bau:** Start eng auf dem eigenen Fenster (≥ 120 px, gold, warmes Halo) mit Schnee in zwei Tiefenebenen (Flocken vorn unscharf). Auf „only bookkeeper in town“ Rückzug auf die Stadt mit Dächern und Schneekanten, das Fenster bleibt als heller Punkt mit Halo sichtbar. Auf „gets through everyone's“ wandert die Scheibe (≥ 60 px) sichtbar von Dach zu Dach, und jedes Fenster kippt auf Cyan, sobald sie es berührt (Kausalität nach Gate 5). EVERY OFFICE mit ≥ 48 px.

5. **259,1–268,6 s · 3.31–3.33 Wow Station 3 „$1 software … six on people“** (P3.37)
   Die erste Sekunde ist eine leere Cyan-Fläche, die als Wischer hereinfährt. Nach dem Rückzug sind die sechs Balken nur etwa halb so hoch wie das Bild und „türmen“ sich nicht. Oben bleibt Leere, und „you tiny at their foot“ ist ein Strich.
   **Bau:** Die Cyan-Fläche wächst aus der Amber-Linie von 3.30 (Träger), und SOFTWARE $1 steht vom ersten Bild an darauf. Der Rückzug ist härter (z 3,2 → 0,8) und hat einen Nachschwinger. Die sechs Goldblöcke landen einzeln auf „six“ (je 90 ms, schwer, Staub) und reichen bis y ≈ 140, sodass der Stapel ≥ 75 % der Bildhöhe einnimmt. $6 mit ≥ 160 px. „You“ steht mit ≥ 50 px am Fuß und wirft einen Schatten auf den untersten Block.

6. **83,4–88,3 s · 2.103–2.104 „About twelve weeks … Hired, not beaten.“** (P3.12)
   12 WEEKS ist links abgeschnitten (man liest „2 WEEKS“), der Streifen klebt am unteren Rand, und HIRED ✓ / BEATEN (struck) sind klein und stehen unten rechts.
   **Bau:** Der Streifen kommt mittig auf y ≈ 760, 12 WEEKS mit ≥ 60 px. Der Programmierer steht auf und geht sichtbar (Laufzyklus) in den OpenAI-Ring. Auf „Hired“ wird HIRED ✓ mit ≥ 90 px gold, auf „not beaten“ BEATEN mit ≥ 90 px und einem Stahlstrich, der durchgezogen wird. Beide Wörter stehen nebeneinander in der Bildmitte.

7. **275,8–285,0 s · 3.36–3.39 „Now turn that toward yourself … The roof … The books“** (P3.39)
   Die Balken „werden“ keine Ergebniskarten: Es erscheinen nur kleine Linien-Icons auf den Blöcken, und die Labels haben etwa 20 px. Das Bild ist fast das gleiche wie 3.33.
   **Bau:** Auf „turn toward yourself“ dreht die Kamera 90° um den Stapel herum (Orbit), sodass er zur Figur zeigt. Auf „roof“ klappt der unterste Block zu einer großen cremefarbenen Karte (≥ 420 px breit) mit einem gezeichneten Dach, über das Regen läuft und das darunter trocken bleibt. Auf „books“ folgt eine zweite Karte mit Kontobuch und Häkchen, das sich auf das Wort zeichnet. Die Labels als `K.title` mit ≥ 56 px.

### Für Runde 2 außerdem
- **Seekarten-Becken entlasten (d):** 2.117–2.121 als eigenes Motiv bauen, die Zeitleiste QUIET MORNING → CROWD → NEWS als großer Zeitstrahl auf dem Handy des Stegs statt eines weiteren Beckens. 3.01 (FIRST-Fahne) bleibt als letzte Wiederholung.
- **Übergangstricks mischen (c):** Kreis-Iris höchstens einmal. Die Rechteck-Schrumpfung bei 2.101 und 2.112→2.113 durch Träger aus der Szene ersetzen (die Sprechblasen-Scheibe fliegt in die Labs, wie in MOTION §6 geplant, statt der Iris). Die Senkrecht-Wischblende 3.03→3.04 wird zur Linie, die aus dem Rand des ?-Kastens fällt.
- Leeres Zwischenbild ≈ 63,0 s (2.98→2.99): Der LIFETIME-Balken bleibt im Bild und wird zur ersten Zeile von HEAD STARTS, Feld und Mond blenden nicht vorher aus.
- Kanal-Aufruf 2.122–2.125: Den Verhältnisbalken 120 px höher setzen, damit er nicht auf dem Bürofenster liegt.
- Messwerte (Schnitte/min, `calm.py`, stille Stellen) für Runde 2 messen.

**Status:** Note 6, nicht frei zum Render. Runde 2 nach Umbau der sieben Punkte.

## P1 – Runde 2 · H.01–1.46, 0–244 s (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p1_ton.mp4` (Stand 21:06, 244,2 s), eigene Kontaktbögen alle 1 s (`/tmp/claude-0/f113/crit2p1/sheet_*.jpg`), Wow-Strecke 150,5–158,5 s in 0,33-s-Schritten, 32 Einzelbilder (960 px) und 12 Übergangsbilder. Dazu `timing.json`, REGELN §13, `scenario-motion` (Motion-Kritiker), `motion-director-gates`. Messwerte (Schnitte/min, `calm.py`, stille Stellen) lagen nicht vor.

### Prüfung der Punkte aus P1 – Runde 1 und Hook – Runde 1
1. **Seekarte (1.13–1.14, 1.37–1.38, 1.45–1.46):** ✓ gelöst. Sie ist jetzt Indigo-Nacht mit Tiefenzahlen, Tiefenlinien und Kompassrose, im Hafen liegen viele vertäute Boote, draußen fahren 3–4 Boote mit Kielspur. Die vier Gruppen sind gestrichelt markiert (216 s), und bei 1.45 öffnen sich die Molenarme für das gelbe Boot.
2. **Wow 1.18–1.19:** ✓ gelöst. Der Feed geht durch den Handyrand in den Hafen über, und STARING AT THE BOATS steht über einer engen Einstellung. Auf „the ocean“ folgt der Rückzug zur Sonnenscheibe, ohne leeres Bild. Er trägt jetzt.
3. **Zeitlinie H.16–H.21:** ✓ gelöst. Kein Label wird mehr abgeschnitten, EARLY ist gold, H.20 ist groß (Figur, 12 Monate, ?-Kiste) und hat den Wischer mit CAN'T BE WIPED OUT.
4. **Laterne H.29–H.31:** ✓ gelöst. Gang, Schub und Halt sind eigene Einstellungen, die große Gedankenblase zeigt den Formularstapel und die Disc.
5. **H.34–H.35:** ✓ gelöst. Alle Zeilen werden gestrichen, und der THE-END-Stempel reißt.
6. **1.20–1.22:** ✓ gelöst. Das ? steht auf der Seekarte, die Karten NOBODY ARRIVED YET? / NO NEED? sind lesbar, und die Bäckerei mit Bäckerin und Torte ist groß.
7. **1.34–1.35 Ausgaben:** ✓ gelöst. 2× ist groß und steht frei, NOW ist cremefarben, und die Job-Kacheln wachsen aus dem NOW-Balken.
8. **Weltkarte H.05–H.06:** ~ weitgehend gelöst. Die nichtnutzenden Punkte sind jetzt als Ringe gedimmt, und die hellen Punkte sind deutlich weniger. Die Ringe sind aber grau statt gold, und die Karte sitzt in der oberen Bildhälfte (unten ≈ 40 % leer).
Hook: Der Titel steht frei und ist lesbar, das Boot leuchtet und ist zu erkennen, der Schlagzeilen-Turm stößt nicht mehr oben an. ✓

### Noten P1

| Kriterium | Note | kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 8 | Fast jede Zeile hat ihr eigenes, wörtliches Motiv. Rest: 1.37 „water is empty“ zeigt den vollen Hafen, und 1.46 ist schwach. |
| (b) Bewegung/Kamera | 8 | Die langen festen Einstellungen sind aufgelöst: Hook-Raum, Laterne, Wow-Rückzug, Hafen-Ausfahrt. |
| (c) Übergänge | 8 | Die Träger kommen aus der Szene: Feed → Hafen, Story-Karte → Karte, Straße → Personenwand → Balken, Handy → Seekarte. Rest: 235,8–236,3 s ein gestauchtes, fast leeres Zwischenbild (Straße → Hafen). |
| (d) Abwechslung | 8 | Die Seekarte ist jetzt dreimal verschieden (Ausfahrt, Gruppen, Tor auf). Leitbild-Anker nur in Hook und Wow. |
| (e) Lesbarkeit Handy/TV | 7 | Die Hauptzahlen sind gut. Klein bleiben ONE JOB HANDED TO A.I. (193–200 s), DON'T USE A.I. (205–208 s), STILL IN THE HARBOR (216 s) und die 1.46-Labels. |
| (f) Schönheit/Komposition | 8 | Hafen, Laterne, Story-Karte, Straße und Seekarte bei Nacht sind schön. Leer wirken nur 240–244 s und die Bäckerei innen bei 167–169 s. |
| **Gesamt** | **8** | Schwelle erreicht. |

### Die 6 schwächsten Szenen (Feinschliff, blockiert den Render nicht)
1. **239,4–244,1 s · 1.46 „head start … vanish in a single day“**: Das Bild ist fast leer und dunkel, die A.I.-PODCASTS-Kachel winzig, das Jahr-Band dünn, 1 DAY klein.
   **Bau:** Band über ≥ 60 % der Bildbreite, mittig, 40 px hoch. A.I. PODCASTS ≥ 48 px links darauf, ~1 YEAR HEAD START ≥ 48 px. Auf „single day“ fährt der dunkle 1-DAY-Wischer (wie bei H.20) von rechts über das ganze Band, und das Band löst sich in Staub auf. Dazu ein Schub z 1,0 → 1,2.
2. **235,8–236,3 s · Übergang 1.44 → 1.45**: Die Straße wird flach gestaucht, und ein fast leeres Bild entsteht.
   **Bau:** Die gelbe Mantel-Figur wird zum gelben Boot: Ihr Umriss schrumpft und fliegt als Bootsrumpf in den Hafen, während Straße und Wasser per Maske von der Figur aus wechseln. Ohne Stauchen.
3. **211,8–214,3 s · 1.37 „the water is empty“**: Das Bild zeigt den vollen Hafen, EMPTY steht am Rand.
   **Bau:** Hafen ins linke Drittel, Kamera nach rechts aufs offene Wasser (fx +500). EMPTY ≥ 72 px mitten über dem Wasser, darunter die Tiefenzahlen ohne Boote. Erst auf „nobody has arrived“ der Schwenk zurück auf die vier Gruppen.
4. **166,8–169,0 s · 1.23 „Step into her shop after closing time“**: Die Bäckerin ist klein, das Fenster leer, das untere Drittel dunkel.
   **Bau:** Schub durch die Ladentür (z 1,0 → 1,4), die Bäckerin ≥ 200 px. CLOSED-Schild am Fenster ≥ 48 px, Uhr mit Zeigern auf 10 nach 10 im Fenster, Theke mit Torten im Licht.
5. **12,5–17,5 s · H.05–H.06 Weltkarte**: Die Ringe sind grau, die untere Hälfte ist leer.
   **Bau:** Karte vertikal zentrieren (fy +120) und den Rand der vier Fünftel gold machen (1,5 px, Welle von Afrika aus, wie in Runde 1).
6. **193–200 s · 1.32 und 205–208 s (Labels)**: ONE JOB HANDED TO A.I., DON'T USE A.I. und STILL IN THE HARBOR sind ≤ 30 px.
   **Bau:** alle auf ≥ 44 px cremefarben. ONE JOB HANDED TO A.I. direkt über die Balken statt rechts daneben.

**Status:** P1 Note 8 (Hook 8). Die 6 Punkte sind Feinschliff, am besten vor dem Master.
Motion-Kritik ✓ P1 – frei zum Render

## P3 – Runde 2 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p3_ton.mp4` (297,8 s, Video-Zeit 0 = Film 492,62 s), ein Bild in der Satzmitte für jede der 92 Zeilen 2.80–3.43, 13 Übergänge mit je 5 Bildern (−0,5 bis +0,5 s) an allen Problemstellen aus Runde 1, `p3_transitions.jpg` (aktuell), Vollbilder bei 127,1 / 235,2 / 253,1 / 270,9 s. Alle Zeiten sind **Video-Zeit**. Messwerte (Schnitte/min, `calm.py`, stille Stellen) habe ich nicht gemessen.

### Stand der Punkte aus Runde 1
| # | Punkt | Stand |
|---|---|---|
| 1 | ONE FELL / ONE FLEW (3.15–3.17) | **gelöst.** Zwei Säulen stehen symmetrisch, das Oberteil bricht ab, „one fell“ und „one flew“ stehen oben im Bild, das `?` in der Mitte. |
| 2 | „two speeds“ (3.22) | **teilweise.** Achse WEEKS · MONTHS · YEARS und die Überschrift sind da. Bis ≈ 235,5 s sieht man aber nur zwei Stummel am linken Rand (233,9–235,2 s fast leer), Cyan „schießt“ nicht, und die Linien kommen nicht aus den Figuren. |
| 3 | Thomson Reuters −⅕ (3.10–3.11) | **gelöst.** Einzelner Turm, Fünftel gold umrandet mit −1/5 ALMOST A FIFTH, danach die Türmwand mit −$800 billion. Das HUD zeigt jetzt richtig ITPRO · 5 FEB 2026. |
| 4 | Erster Winter (2.110–2.111) | **gelöst.** Großes goldenes Fenster mit Schnee, danach Dächer mit Schnee, Scheibe springt von Dach zu Dach, Fenster kippen auf Cyan, EVERY OFFICE lesbar. |
| 5 | Wow $1 / $6 (3.31–3.33) | **gelöst.** SOFTWARE $1 steht vom ersten Bild an da, aus der Linie heraus. Der Stapel nimmt ≈ 80 % der Bildhöhe ein, $6 ist groß, die Figur steht am Fuß. |
| 6 | 12 WEEKS / Hired, not beaten (2.103–2.104) | **gelöst.** 12 WEEKS steht mittig und ganz im Bild, hired ✓ und das durchgestrichene beaten sind groß nebeneinander. |
| 7 | Roof / Books (3.36–3.39) | **gelöst.** Kamera dreht um den Stapel, die Blöcke werden zu zwei Karten mit Dach und Kontobuch, die Labels in Serif sind ≈ 40 px groß. |
| R | Seekarten-Becken entlasten | **gelöst.** 2.117–2.121 laufen jetzt über den Steg und die Handy-Zeitleiste. Das Becken kommt noch 3 Mal vor (2.83–2.86, 2.94–2.96, 3.01). |
| R | Übergangstricks mischen | **teilweise.** Die Kreis-Iris kommt nur noch einmal vor (7,9 s, aus dem Sonnenpunkt, das ist ok). Neu sind gute Träger: Welle (45,9), Schneeflocken → Blüten (107,5), LIFETIME-Balken → HEAD STARTS (63,1), Linie → $1 (259,3). Das **Rechteck-Paneel, das ins Bild schiebt**, kommt aber noch ≈ 6 Mal vor: 16,5 · 69,8 · 87,6 · 113,4 · 121,9 · 164,5 s. Bei 172,9 s ist es weiterhin die senkrechte Wischlinie mit Split-Screen. |
| R | Leeres Zwischenbild ≈ 63 s | **gelöst** (der Balken trägt). |
| R | Kanal-Aufruf (2.122–2.125) | **gelöst.** Die Balken liegen über dem Haus. |

### Noten
| Kriterium | Note | kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 8 | Alle sieben Kernstellen zeigen jetzt den Satz. Schwach sind nur noch 2.117 (Zeitleiste ohne Beschriftung) und 3.22. |
| (b) Bewegung/Kamera | 7 | Orbit um den Stapel, Rückzug beim Wow, Fahrt über die Stadt. Viele Diagramm-Shots (3.22–3.30, HEAD STARTS) stehen aber noch und schieben nur. |
| (c) Übergänge | 7 | Klar besser, doch das Rechteck-Paneel kommt noch ≈ 6 Mal und die Wischlinie einmal vor. |
| (d) Abwechslung | 7 | Das Becken kommt nur noch 3 Mal vor. Linien- und Balkendiagramme ballen sich in 3.22–3.30 (≈ 25 s lang Linien auf Leer). |
| (e) Lesbarkeit | 7 | GONE IN MONTHS / WHAT A MODEL CAN DO kleben am linken Rand (x ≈ 8 px, 3.23–3.28), und die Linien beginnen außerhalb des Bildes. Die Story-Karte 3.34–3.35 ist am Handy zu klein (Zeilen ≈ 22 px, die Notizen ≈ 12 px). |
| (f) Schönheit/Komposition | 7 | Winter, Steg, Bäckerei, Fell/Flew und Stapel sind schön. 2.117 (Handyrahmen fast leer), 3.22 und 3.27–3.29 (rechte Hälfte leer) sowie 3.37–3.40 (linke zwei Drittel leer) sind dunkle Leerflächen. |
| **Gesamt** | **7** | deutlich besser als Runde 1 (6), aber unter 8: Runde 3 nötig, kein Render |

### Die 6 schwächsten Szenen und was gebaut wird
1. **233,4–236,4 s · 3.22 „two speeds“** (P3.34): Die Linien starten am Bürofenster von 3.21: Cyan aus dem Plug-in, Amber aus der Legora-Person (Träger). Auf „two“ schießt Cyan in 0,5 s bis x ≈ 1500, Amber kriecht bis x ≈ 260. Die Achse liegt von Beginn an bei x 160–1760. „two speeds“ erscheint auf das Wort, nicht erst in 3.23. Die Kamera fährt mit der Cyan-Spitze 120 px seitlich.
2. **236,9–254,3 s · 3.23–3.28 Linien-Strecke**: alle Labels und Linienanfänge auf x ≥ 120 (safe area). In 3.27–3.28 die rechte Hälfte füllen: Am Ende von Amber steht die kleine Bäckerei mit warmem Fenster (Asset aus 3.26), am Ende von Cyan der Plug-in-Stecker. „both true“ wird zur Klammer, die beide Linien umfasst. Zwischen 3.24 und 3.27 ein leichter Kamera-Dolly (z 1,0 → 1,08).
3. **125,6–128,7 s · 2.117 „You only ever hear about an opening once it is full“** (Handy-Zeitleiste): Die Ticks sind von Anfang an beschriftet (QUIET MORNING · CROWD · NEWS ≥ 40 px). Das Becken ist doppelt so groß und füllt sich sichtbar mit Booten, sobald die Spitze NEWS erreicht. „FULL“ ≥ 60 px auf „full“. Der Handyrahmen bleibt am Rand angeschnitten sichtbar (Hand, Daumen), damit das Bild nicht als leere Fläche wirkt.
4. **Rechteck-Paneel-Übergänge 16,5 · 69,8 · 87,6 · 121,9 · 164,5 s**: mindestens vier davon durch Träger ersetzen. 16,5: ein Boot fährt aus dem Becken auf den Schreibtisch und wird zum Lichttropfen. 69,8: die Kugel am Ende des PODCAST-Balkens fliegt auf den OpenClaw-Bildschirm. 87,6: der 12-WEEKS-Streifen wird zur OPENCLAW-Zeile in HEAD STARTS (er ist schon da, nur ohne Paneel). 121,9: der DONE-Knopf wird zum Handy-Licht am Steg. 164,5: die WAITLIST-Karte faltet sich zur FIRST-Fahne. Die Senkrecht-Wischlinie bei 172,9 s wird zu einem Lichtstrahl aus dem `?`, der in die Bäckerei fällt, ohne Split-Screen.
5. **276,4–287,3 s · 3.37–3.40 „you already sell the result … standing in the six dollars“**: Die linken zwei Drittel sind leer. Die Kamera startet näher (Stapel + Figur ≥ 50 % der Breite). YOUR TRADE wird ein Werkzeugkasten oder eine Werkbank neben der Figur (≥ 200 px). Auf „standing in“ steigt die Figur auf den untersten Block, und dieser leuchtet gold auf (Kausalität).
6. **270,0–274,2 s · 3.34–3.35 Story-Karte**: Die Karte auf ≥ 640 px Breite bringen, nur 3 Zeilen ≥ 40 px (A FEW YOUNG PROGRAMMERS · TOOK ALL OF IT · → fighting over $1). Auf „one dollar“ zeigt ein Pfeil von der Karte auf den kleinen Cyan-Block, und die Figuren drängen sich darauf.

**Status:** Note 7 (Runde 1: 6), nicht frei zum Render. Runde 3 (die letzte erlaubte) nach den sechs Punkten oben.

## P4 – Runde 2 · 3.44–S.50 + END, 790,46–1110,38 s (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: aktuelles `p4_ton.mp4` (319,9 s, Video-Zeit 0 = Filmzeit 790,46 s), je ein Einzelbild in der Mitte jeder der 100 Satzzeilen, 28 Stichbilder an den Runde-1-Stellen, 25 Übergänge mit je 3 Bildern (−0,4 / 0 / +0,4 s), dazu `motion-director-gates`, `scenario-motion` (Motion-Kritiker, Render-Tor) und REGELN §13. Messwerte (Schnitte/min, `calm.py`) habe ich nicht erhoben. Die Bewegung habe ich nur aus Bildfolgen beurteilt.

### Abgleich mit Runde 1
| Punkt R1 | Status |
|---|---|
| 1 „Open it.“ (S.50) | **gelöst**: Die Notiz öffnet sich als cremefarbene Karte, „Open it.“ steht groß in Serif links auf einer dunklen Pille. Rest: Die Flut danach (304,2–305 s) wäscht das Bild kalt grau-weiß aus, statt warm-gold zu werden. |
| 2 „Put that in money“ (S.23–S.24) | **gelöst**: Drei Anruflinien werden Leisten mit Icons, aus YEAR werden 12 Monatszettel, darunter EVERY MONTH. |
| 3 S.25 Kunden | **gelöst**: Große Goldkacheln MON–FRI, Do/Fr öffnen sich als Türen mit Lichtkegel, vier Kunden gehen hinein, Label CLIENTS YOU TURNED AWAY. |
| 4 S.27–S.28 Sommer / ONE CLICK | **gelöst**: Bäume, HEAD START → GONE, ONE CLICK als großer Cremeknopf mit Cursor, Unterzeile auf eigener Platte. |
| 5 S.42–S.46 Laden / Abo | **gelöst**: Titel frei, frontales Schaufenster mit Kuchen, Subscribe als Schrift auf der Scheibe, Mini-Kontaktbogen, angepinnter WAITLIST-Zettel, der in die Notiz führt. |
| 6 3.78–3.79 Haus / Wochen | **teilweise**: Haus auf Sandbank, es versinkt sichtbar, NO GROUND TO BUILD ON und „How much stays? / How long?“ in Serif sind da. Die untere Bildhälfte ist aber weiter eine flache, helle Blaufläche, und der Himmel ist nicht dunkler. |
| 7 „Young.“ / Pan 3.47→3.48 | **gelöst**: YOUNG hebt sich gold aus der Karte, 45 wird hineingeschrieben. Beim Pan steigen die Balken schon, kein leeres Bild. |
| Klein: Textreste 91,6 / 105 s | gelöst |
| Klein: YOUR PART am Rand | gelöst (passt ins Bild) |
| Klein: Gründer 3.56–3.57 dunkel | **offen** |
| Klein: Hand mit Handy 4× | teilweise: S.35 ist jetzt eine Draufsicht auf den Schreibtisch. 3.62, S.19 und S.47 haben weiter denselben Bildaufbau. |
| Klein: 3.89 Einstellungswechsel | **offen**: Der Lichtkegel geht weiter ins Leere, die Kollegin ist nicht zu sehen. |
| Klein: STILL TO COME Abstände | **offen** (271,8 s) |

### Noten
| Kriterium | Note | kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 8 | Jetzt fast lückenlos: Geld, Kunden, Sommer, ONE CLICK, Young/45, Open it. Ausnahmen: 3.89 (die Kollegin fehlt) und 3.56/3.57 (die Gründer sind kaum zu sehen). |
| (b) Bewegung/Kamera | 8 | Motivierte Schübe und Rückzüge. Die Kunden gehen in die Türen, die Linien fallen zu Leisten. Ruhig bleiben das Büro (3.84–3.92) und das Stadtraster (S.27–S.31, ~14 s Draufsicht). |
| (c) Übergänge | 8 | Die Träger sind durchgehend sauber: Ringe ↔ Karte, Bar → Holz, Box → Bildschirm, $6-Chart → Fenster, STORY-Karte → Kreisblende zur Platte, Waitlist → Notiz. Kurz fast leer ist nur 117,9 s (Wasserrest links, Box am Rand). |
| (d) Abwechslung | 7 | Gegen frühere Filme gut. Im Paket wiederholen sich die Hand mit dem Handy 3× und ~30 s Großraumbüro, dazu ~14 s dasselbe Stadtraster. |
| (e) Lesbarkeit Handy/TV | 8 | Die Runde-1-Probleme sind behoben. Klein bleiben die Fenster im Stadtraster: „dein“ Fenster ist schwer zu finden. |
| (f) Schönheit/Komposition | 8 | Platte, Schaufenster, Türen mit Lichtkegel und Wochenseite sind stark. Zu blau ist 3.78–3.79, die Schlussflut ist grau. |
| **Gesamt** | **8** | |

### Die 6 schwächsten Szenen (Feinschliff, blockiert den Render nicht)
1. **41–44,5 s · 3.56–3.57 Gründer mit 30 / 50**: Dunkel auf dunkel, Figuren ~200 px. **Bau:** Randlicht (gold für 50, kühl für 30), Figuren ≥ 300 px, ein Bodenlichtkreis je Figur, Kamera-Schub erst auf die eine, dann auf die andere.
2. **150–153,7 s · 3.89 „turn your screen to the colleague“**: Der Lichtkegel fällt auf leere Tische. **Bau:** Seitansicht mit zwei Schreibtischen, die Kollegin (≥ 260 px) beugt sich zum Bildschirm, beide im Bildschirmlicht. Die Kamera schwenkt mit dem gedrehten Monitor.
3. **108,6–117,9 s · 3.78–3.79 Wasser**: Die untere Hälfte ist flach hellblau. **Bau:** Wasser 30 % dunkler mit Wellenlinien und Grain, Himmel oben 20 % dunkler, ein goldener Lichtsteg von der Sandbank. Bei 117,9 s die Box schon in der Mitte aufbauen, während das Wasser abfließt.
4. **304,2–305,5 s · S.50 → END Flut**: Kalt grau-weiß, „Open it.“ verblasst. **Bau:** Flut in Creme/Gold (#F3E6C8 → Sonnengold der Platte), „Open it.“ bleibt 0,4 s länger stehen, und aus der Notiz wächst die Sonne der Schlussplatte.
5. **231–245 s · S.27–S.31 Stadtraster**: ~14 s dieselbe Draufsicht, kleine Fenster. **Bau:** Auf S.29 („barely matters“) ein Schub auf dein Fenster (2,5×). Dein Fenster bekommt einen Goldrahmen ≥ 60 px und eine TUE-Marke, die Kundenlinien kommen dann groß ins Bild.
6. **270–273 s · S.38 STILL TO COME**: Wortlücken bleiben stehen. **Bau:** Nach dem letzten Wort die Laufweite auf normal schließen (0,3 s Ease).
(Optional: 3.62 oder S.19 als andere Einstellung bauen, etwa als Telefon auf dem Tresen statt in der Hand.)

**Status:** Note 8. Die sieben Hauptpunkte aus Runde 1 sind gelöst, Punkt 6 teilweise.

Motion-Kritik ✓ P4 – frei zum Render

## P2 – Runde 2 (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p2_ton.mp4` (249,1 s, 960×540, Video-Zeit v = Filmzeit − 244,43 s, mit echtem Altman-Clip), 160 eigene Standbilder (2 pro Zeile 2.01–2.79 + C1, `/tmp/claude-0/f113/crit2p2/sheet_0..7.jpg`), dichte Streifen an den Übergängen (Labs-Tausch, TUE → EARLY 2026, Chill, Schirm → METR, Ticks-Wischer, Regal, Handy → Clip), Stillstands-Scan mit 4 fps (kein Stillstand > 2,5 s), Randmessungen oben. REGELN §13, `scenario-motion` (Motion-Kritiker, Render-Tor), `motion-director-gates`.

### Abgleich mit Runde 1
| R1-Punkt | Stand R2 |
|---|---|
| 1 YOUR TRADE leer (2.61–2.62) | gelöst: großer Karton + Stempel, ×2-Karton, Jahresachse mit Balken auf die Stimme |
| 2 „one season“ (2.63) | gelöst: THE MODELS-Balken, ×2-Kärtchen, „one season“ in Serif (Kärtchen noch klein) |
| 3 Lila-Schleier 2.33–2.42, 2.41 | gelöst: Nacht-Palette, Morgen nur im Fenster; Zeitungsschild THE DAILY groß mit Streichung, NOBODY ANNOUNCES IT lesbar |
| 4 Chill (2.43) | teilweise: Raureif am Fenster und Schirm wird hellcyan, aber keine kalte Welle über Figur/Wand, Figur lehnt nicht zurück |
| 5 the labs / swapping (2.17–2.19) | gelöst: HANDFUL blendet vor „the labs“ aus; Tausch sichtbar (eine Scheibe erlischt, eine wächst mit Ring), aber kein Fall/Abgleiten |
| 6 astonishing → useless (2.28–2.29) | gelöst: Schub + goldenes Aufleuchten, dann ✕ jedes zweite, Reihe rutscht auf den Ledger |
| 7 TUE-Kachel / 2.72 | gelöst: TUE wächst direkt zu EARLY 2026; 2.72 drei Figuren, eine mit Cyan-Laptop |
| Kollisionen 2.48 / 2.57 / 2.66 | gelöst (LEGAL ersetzt ADD-ONS, „an opening“ allein, BILLING frei) |
| Ränder oben | nicht gelöst: A TUESDAY IS COMING ~8 px vom Rand (bei 1080), HUD-Quellzeilen ~24 px; EVERY TRADE · ITS SHOEBOX jetzt ~58 px ok |
| Schnee 2.08 | gelöst |
| BOOKKEEPING angeschnitten | gelöst |
| 2.79 timing / Hand / Bauchbinde | Uhr im Videofenster da, aber winzig; Hand nur noch angedeutet; Bauchbinde jetzt groß und lesbar (s. u.) |
| Cyan-Scheibe ≤ 3× | nicht gelöst: 2.01, 2.14–2.19, 2.32, 2.71, 2.73 (5 Einsätze; 2.53 und 2.72 sind weg) |

### Noten
| Kriterium | Note | Begründung kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 8 | Alle großen R1-Lücken geschlossen (YOUR TRADE, one season, Nobody announces, astonishing/useless, Who sees it first). Rest: Chill nur halb, „timing“ als Mini-Uhr, 2.75 „Open an app“ zeigt leeren dunklen Schirm. |
| (b) Bewegung/Kamera | 8 | Kein Stillstand > 2,5 s im ganzen Paket. Büro 2.05–2.07 (v 16–22) und 2.31–2.33 (v 88–93) stehen noch fast in derselben Totale; Thomson-Reuters-Layout 2.53–2.57 rund 16 s im selben Aufbau. |
| (c) Übergänge | 8 | Stark: TUE → EARLY 2026, Schirm → METR-Leiste, Ledger-Rutsch, TUE-Kacheln, Handy-Videofenster → Clip → TUE-Kachel. Fast leer: v 145–148,7 nur die EARLY-2026-Kachel, v 187,3 dünnes Regal, v 169,0 Wischer mit Ticks über ONE DAY. |
| (d) Abwechslung | 7 | Schuhkarton-Welt, Regal-Korridor, Story-Karte, Zeitungsschild neu. Die Cyan-Scheibe bleibt mit 5 Einsätzen das häufigste Motiv. |
| (e) Lesbarkeit Handy/TV | 7 | Kollisionen weg, Bauchbinde gut. Offen: A TUESDAY IS COMING am oberen Rand (TV-Overscan schneidet ab), HUD-Quellzeilen ~24 px vom Rand und klein, Wochenstreifen 2.58 mit ~10-px-Labels, ABOUT EVERY SECOND TIME liegt beim Schub auf der Kartonreihe (v 82–84). |
| (f) Schönheit/Komposition | 8 | Schleier weg, Editorial-Nacht stimmt; Büro, Ledger, Zeitungsschild, Korridor schön. Story-Karte 2.69–2.70 klein auf viel Leere, EARLY-2026-Kachel allein. |
| **Gesamt** | **8** | Runde-1-Kernpunkte gelöst, Rest Feinschliff. |

### Clip-Rahmen (Altman, C1, mit echtem Clip)
- **In den Clip (v 235–237):** Das Videofenster im ChatGPT-Handy wächst ohne Blende zum Vollbild, echtes Bild schon im Fenster sichtbar – guter Träger. Kleine Uhr oben rechts im Fenster (für „timing“) ist bei Handygröße kaum zu erkennen.
- **Bauchbinde:** „SAM ALTMAN · CEO, OPENAI“ ~50 px hoch bei 1080, Zeile 2 „ORIGINAL FOOTAGE · STANFORD GSB, OCT 2026“ ~28 px, auf dunklem Verlauf unten links, goldene Kante – **gut lesbar** auf Handy und TV, verdeckt kein Gesicht und keine Hand. (Datum OCT 2026 bitte gegen die Quelle prüfen.)
- **Aus dem Clip (v 247–248):** Clip schrumpft in die TUE-Kachel – stark. Clip-Ton ist laut Upload-Notiz leise (−32,8 dB Mittel): in der Mischung anheben.

### Die 7 schwächsten Szenen und was gebaut wird
1. **v 195,1–195,7 · 2.67 „a Tuesday is coming“** und HUD-Quellzeilen (2.25–2.30, 2.33–2.42, 2.53–2.60, 2.63)
   Überschrift ~8 px vom oberen Rand, HUD ~24 px.
   **Bau:** Überschrift auf y ≥ 70 px (1080), HUD-Zeile auf y ≥ 60 px und x ≥ 60 px, Schrift HUD ≥ 20 px.
2. **v 116,4–118,5 · 2.43 „Your first feeling may be a chill.“**
   Raureif da, aber keine kalte Welle, Figur unbewegt.
   **Bau:** vom Schirm eine Cyan-Welle (0,4 s, Deckkraft 0,35) über Figur und Wand, Figur lehnt 6° zurück, Lampenlicht kurz von warm auf kühl; Raureif erst auf „chill“ vom Fensterrand wachsen lassen.
3. **v 204,5–206,5 · 2.71 „a new one with every model“** und **v 208,9–213,9 · 2.73 „Whoever has the newest model …“**
   4. und 5. Einsatz der Cyan-Scheibe.
   **Bau:** 2.71: unter der Story-Karte eine Reihe kleiner TUE-Kacheln, die nacheinander golden aufleuchten (Kachel-Sprache aus 2.42/2.58). 2.73: Kamera schiebt auf die dritte Figur aus 2.72, im Laptop der Schuhkarton und die Ledger-Häkchen (Motive aus 2.35–2.38) statt Scheibe + Karton.
4. **v 165,9–168,0 · 2.58 „And Tuesdays like that keep coming.“**
   Wochenstreifen am unteren Rand mit ~10-px-Labels, nicht lesbar.
   **Bau:** Thomson-Block nach oben ausblenden, eine Reihe von 4–5 Wochen mittig in 3× Größe (Kachel ≥ 60 px), TUE-Kacheln leuchten im Takt golden auf, Kamera fährt seitlich mit.
5. **v 145,0–148,7 · 2.52 „Early in twenty twenty-six.“** + **v 148,7–165,3 · 2.53–2.57**
   3,7 s nur die Kachel auf Leere, danach 16 s fast dasselbe Layout.
   **Bau:** Kanzleiturm aus 2.51 gedimmt (30 %) hinter der Kachel stehen lassen und erst mit dem Turm-Block von 2.53 tauschen; in 2.54–2.57 Kamera-Schub vom Turm zum Assistenten-Fenster (Ziel wechselt mit „plug-ins“), Turm dabei aus dem Bild.
6. **v 217,8–219,7 · 2.75 „Open an app like ChatGPT.“**
   Handy-Schirm dunkel und leer, ONE TAP blass.
   **Bau:** App-Icon wird angetippt, Schirm leuchtet von der Tipp-Stelle auf, Kopfzeile CHATGPT und ein Eingabefeld mit blinkendem Cursor erscheinen; ONE TAP voll deckend.
7. **v 232,7–235,8 · 2.79 „listen to what he says about timing“** und **v 81,2–84,6 · 2.28–2.29**
   Uhr im Videofenster ~25 px, „timing“ geht unter; ABOUT EVERY SECOND TIME liegt beim Schub auf der Kartonreihe.
   **Bau:** Uhr ≥ 70 px neben dem Videofenster mit laufendem Zeiger, wächst beim Aufziehen mit und blendet vor dem Vollbild aus. Label 2.27–2.29 mit dem Schub 50 px unter die Reihe setzen oder auf „astonishing“ ausblenden.

### Kleinere Punkte
- Büro 2.05–2.07: kleiner Schub auf Schreibtisch/Namensschild auf „Sit down at the desk“.
- Story-Karte 2.69–2.70 auf ≥ 45 % Bildbreite schieben.
- Labs-Tausch 2.19 könnte deutlicher sein (alte Scheibe gleitet ab, neue fällt ein).

**Status:** Note 8. Punkt 1 (Ränder, Einzeiler) vor dem Render mitnehmen, Punkte 2–7 als Feinschliff, wenn Zeit bleibt.

Motion-Kritik ✓ P2 – frei zum Render

## P3 – Runde 3 · 2.80–3.43, Film 492,62–790,46 s (23.12.2026, Motion-Kritiker, frischer Blick, Denkstufe max)

Grundlage: `p3_ton.mp4` (Stand 22:19, 297,8 s, Video-Zeit 0 = Film 492,615 s). Ich habe für jede der 92 Zeilen ein Bild aus der Satzmitte gezogen (`/tmp/claude-0/f113/c3p3/sheet_0*.jpg`). Dazu kommen 5er-Streifen (−0,6 bis +0,6 s) an allen sieben Übergängen, die Runde 2 bemängelt hat (`trA.jpg`, `trB.jpg`), ein 8-Bild-Streifen über 3.21–3.22 (`s22.jpg`), sechs Vollbilder (`fulls.jpg`) und `p3_transitions.jpg` für alle Grenzen. Grundlage sind außerdem REGELN §13, `scenario-motion` (Motion-Kritiker) und `motion-director-gates`. Alle Zeiten sind **Video-Zeit**. Messwerte (Schnitte/min, `calm.py`, stille Stellen) habe ich nicht gemessen.

### Stand der Punkte aus Runde 2
| # | Punkt | Stand |
|---|---|---|
| 1 | 3.22 „two speeds“ | **teilweise.** Die Linien kommen jetzt aus dem Büro: Stecker und vertraute Person sind der Träger (233,4 s), die Achse steht von Beginn an, und Cyan schießt bis x ≈ 1500. Das passiert aber erst bei ≈ 235,7 s, zusammen mit dem Titel „two speeds“. Von 233,9 bis 235,4 s sind 1,5 s fast leer: zwei Stummel links und eine leere rechte Hälfte. |
| 2 | Linien-Strecke 3.23–3.28 | **gelöst.** Alles liegt in der safe area. Häuser bzw. die Bäckerei stehen am Amber-Ende, ein Klammer-Element „both true“ ist da, und die Kamera fährt leicht. |
| 3 | 2.117 Handy-Zeitleiste | **gelöst.** QUIET MORNING · CROWD · NEWS sind von Anfang an beschriftet, das Becken ist groß und füllt sich, FULL steht auf das Wort, Hand und Daumen sind am Rand zu sehen. |
| 4 | Rechteck-Paneel-Übergänge | **gelöst.** 16,5 s: Die Boote tauchen unter den Schreibtisch. 87,6 s: Der 12-WEEKS-Streifen wird zur OPENCLAW-Zeile. 113,4 s: Die Scheibe fliegt zu den Labs. 121,9 s: Der DONE-Knopf öffnet sich zum Steg. 164,5 s: Der Wimpel der WAITLIST-Karte wächst zur FIRST-Fahne. 172,9 s: Ein Lichtkegel aus dem `?` fällt auf die Bäckerei, ohne Split-Screen. Rest: 69,8–70,4 s löst sich das Bild in Blasen-Kreise auf, wie bei einer Blende. |
| 5 | 3.37–3.40 | **gelöst.** Die Kamera ist näher dran, die Werkbank mit Koffer, Hammer und Lampe heißt YOUR TRADE, und auf „standing in“ steht die Figur im leuchtenden untersten Block. |
| 6 | Story-Karte 3.34–3.35 | **gelöst.** Die Karte ist ≈ 830 px breit, die Zeilen ≈ 40 px, TOOK ALL OF IT wird durchgestrichen und ein Pfeil zeigt auf den $1-Block. |

### Noten
| Kriterium | Note | kurz |
|---|---|---|
| (a) Bild zeigt den Satz wörtlich | 8 | Jede Zeile hat ein wörtliches Motiv. Schwach ist nur noch der Anfang von 3.22. |
| (b) Bewegung/Kamera | 8 | Orbit um den Stapel, Dolly über die Linien, Stadtfahrt im Winter, Zug in die Bäckerei. Die Diagramme stehen nicht mehr. |
| (c) Übergänge | 8 | Fast alle Grenzen sind jetzt Verwandlungen eines Elements aus der Szene davor. Reste: Blasen-Auflösung bei 70 s und das Lichtband bei 233,4 s. |
| (d) Abwechslung | 8 | Das Becken kommt nur noch 3 Mal vor. Die Linienstrecke hat jetzt Figuren, Häuser und eine Bäckerei, wirkt aber mit 3.22–3.30 noch lang. |
| (e) Lesbarkeit Handy/TV | 7 | Drei Ränder sind angeschnitten: der ChatGPT-Ring („NOV 20…“) und die letzte Anzeigenkarte rechts (2.93, 44 s), die Verhältnis-Balken, die oben an y ≈ 5 stoßen (2.122–2.125, 144–157 s), und YOU SELL THE RESULT bei y ≈ 18 (3.38–3.39). |
| (f) Schönheit/Komposition | 8 | Winter, Steg, Bäckerei, Fell/Flew, $1/$6 und die Werkbank sind schön. Dunkle Leerflächen gibt es nur noch bei 3.22 (Anfang) und in der rechten Hälfte von 3.29–3.30. |
| **Gesamt** | **8** | Runde 1: 6, Runde 2: 7. Die Schwelle ist erreicht. |

### Die 6 schwächsten Szenen (Feinschliff vor dem Master, blockiert den Render nicht)
1. **233,9–235,6 s · 3.22 „So this boom runs at two speeds“:** Den Cyan-Schuss auf das Wort „two“ vorziehen (≈ 234,3 s, in 0,5 s bis x ≈ 1500) und „two speeds“ gleichzeitig zeigen. Amber kriecht weiter. Die rechte Hälfte ist so ab der ersten Sekunde gefüllt.
2. **44,0 s · 2.93 „Jasper cut its forecast“:** Kamera fx −220 oder Maßstab 0,9, damit der ChatGPT-Ring samt CHATGPT · NOV 2022 und alle Anzeigenkarten ganz im Bild stehen (x ≤ 1800).
3. **144–157 s · 2.122–2.125 Kanal-Aufruf:** Die Verhältnis-Balken 70 px nach unten setzen (Oberkante y ≥ 60) oder auf 85 % skalieren. Sie sollen weiter über dem Haus stehen, aber nicht am Rand kleben.
4. **281–284 s · 3.38–3.39:** YOU SELL THE RESULT auf y ≥ 70 setzen und die Karten um denselben Betrag mitverschieben.
5. **69,8–70,4 s · 2.100 → 2.101:** Die Blasen-Auflösung durch einen Träger ersetzen. Die Kugel am Ende des PODCAST-Balkens fliegt auf den OpenClaw-Bildschirm und wird zu dessen Leuchten, die Szene öffnet sich als Maske vom Bildschirm aus.
6. **254,8–259,2 s · 3.29–3.30:** Die rechte Hälfte ist leer. Die Bäckerei am Amber-Ende auf ≥ 160 px vergrößern und mit warmem Fenster an den rechten Drittelpunkt setzen. Auf „waiting for years“ ein Kalender-Stapel mit YEARS ≥ 48 px neben der Bäckerei.
Nebenbei: 233,4 s, das horizontale Lichtband beim Wechsel Büro → Linien. Besser wäre, nur Stecker und Person aus dem Büro herauszulösen, ohne Band.

**Status:** P3 Note 8 (Runde 1: 6, Runde 2: 7). Die 6 Punkte sind Feinschliff, am besten vor dem Master. Punkt 2 bis 4 (Ränder) sind schnelle Fixes.
Motion-Kritik ✓ P3 – frei zum Render
