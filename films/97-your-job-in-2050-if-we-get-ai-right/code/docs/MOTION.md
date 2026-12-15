# Film 97 · „Your Job in 2050 If We Get AI Right" · MOTION-Plan (kurz, bindend)

Skills: `anthropic-skills:scenario-motion` (gewinnt bei Konflikt) · `world-class-motion-design` · `fluid-motion-design` ·
`motion-director-gates` · `dataviz` für jede Zahl. REGELN §13 + §14, Stil `/home/user/scenario/stil/STIL-editorial-nacht.md`.
Schnittliste: `docs/shots.md` (aus `tools/shots97.py`; eine Zeile = ein Satz = ein Bild, Spalte „zeigt wörtlich"). Kit: `lib/f97_kit.mjs`,
Galerie `node tools/kit97.mjs` → `/tmp/claude-0/f97/kit.jpg`. Bau-Aufteilung: `docs/BRIEF-builders.md`. Qualitätsmaßstab: `scenes/c01.mjs`.

## 1 · Absicht
Für Menschen, die heute arbeiten und Angst um ihren Job haben. **Eine Botschaft:** Maschinen können Arbeit unnötig machen, aber nur
Abmachungen machen sie freiwillig. Der Film füllt einen Stundenzettel Zeile für Zeile mit vier „Neins", die man sich leisten kann, bis im
Feld HOURS steht: **YOUR CHOICE**. Gefühl am Ende: *Das Feld schreibt keine Maschine, sondern du, zusammen mit anderen.*
Drei Adjektive: ruhig, warm, klar. 16:9, 1080p30, 640,4 s (echtes VO, `audio/timing.json`).
**Erklärgrafik-Anteil 67,7 %** (§13.2, gewichtet EXPL 1 · MIX ,5 · WELT 0 · SZENE 0 · CLIP 0, auf dem echten VO-Timing; Ziel 60–70 %).

## 2 · Motion-DNA (Zelle: ruhig × weich-präzise, „Editorial-Nacht")
| Regler | Festlegung |
|---|---|
| Tempo | ein neues Bild pro Satz; Fahrten 1,5–4 s; Akzente ≤ 3 Frames, höchstens 2 harte Akzente pro 30 s; nach jedem Akzent ≥ 0,8 s Halt |
| Easing | Eingänge `expoOut`/kubisch-out, Ausgänge `expoIn`, Bewegungen im Bild `sineIO`/`quartIO`; Träger `K.trapEase(.25–.4)` (Trapez-Geschwindigkeit: kein Spitzenruck); nie linear außer Drift |
| Physik | Papier und Karten leicht (gleiten, kleine Drehung, kein Bounce); Stundenblöcke schwer (landen mit 10 % Squash, Schatten); Siegel landen wie Stempel (kleiner Überschwinger) |
| Formsprache | flache Editorial-Flächen, keine Konturlinien, weiche Verläufe mit feinem Korn (`K.PRINT97`, Grain ≤ 2 px, wechselt alle 3 Frames); keine 3D-Primitive, kein Spiel-Look |
| Kamera | `cameraFloat` atmet immer (Ellipse 21×12 px, Zoom 1,046 ±1,6 %); jede größere Fahrt ist motiviert: Abstieg zum Helden-Licht, Push auf das Schlüsselobjekt, Rückzug als Übergang |
| Typo | Instrument Serif (Zahlen, Titel, Fragen, Namen) + Inter Caps (Labels, Sperrung ,16–,32); Mask-Reveal von unten; genau ein goldenes Wort pro Satz |
| Signature move | **eine Zeile wird aus dem Stundenzettel gezogen und kehrt gefüllt zurück** (Kapitelkarte → Zeile n) |
| Wow | ein Wow pro Abschnitt: H.01 · M.09 · 1.22 · 2.16 · 3.16 · 4.11 · E.03 (größter: 4.11, alle vier Zeilen leuchten, YOUR CHOICE erscheint blass) |

## 3 · Leitbild = DER STUNDENZETTEL 2050 (Thumbnail A `f97-a-work-2050-1280.png`)
Sternenklarer Nachthimmel, der Stundenzettel als riesige goldene Sonne (abgerundete Karte, halbrunde Kerbe oben, Linien, schmale linke
Spalte) über blauen Kuppelhügeln und einer Industrie-Silhouette (Schlote, Wasserturm, Hallen mit warmen Fenstern und fernen Roboterarm-
Silhouetten); ein Steg führt hin, darauf du, klein, im gelben Regenmantel, von hinten. Code: `K.sheetWorld(ctx, t, {...})`, Layout `K.WORLD`.
**Nur 4 Besuche (§13.4):** H.01 (Hook, Wow) · S.02–S.05 (Kernsatz „Picture your timesheet": vier leere Zeilen, das Feld HOURS) · 4.11
(alle vier Zeilen gefüllt, YOUR CHOICE blass: Wow des Films) · E.01–E.03 + END (wer schreibt YOUR CHOICE? du, mit Kolleginnen; 15 s
Schlussbild). Dazwischen nie die Welt, nur ihre Abkömmlinge:
- **Der Stundenzettel als Objekt** (`K.timesheet`, `K.sheetGeom`): vier Zeilen in den Kapitelfarben + Feld HOURS. Zeilen füllen sich auf
  1.22 / 2.16 / 3.16 / 4.10, das Feld blass ab 4.11, voll ab W.05.
- **Die Kapitelkarte** (`K.chapterCard`, §13.12): Zeile n wird aus der HUD-Uhr gezogen (`K.lineOutFn(n)`) → NO n OF 4 + Titel + Zeichen
  + Zählleiste; am Kapitelende kehrt die gewonnene Zeile in ein Blatt zurück (`K.lineInFn`).
- **Stundenblöcke** (`K.hourBlock`, `K.hourBar`): die Einheit der Zeit (kein Zifferblatt, keine Uhr).
- **Die Mietquittung** (`K.receipt`): H.03 PAID · M.08 ohne Stempel · 4.05 an der Lohnschnur · 4.06 fällt (die Quittung fällt, nie du) · E.13.
- **Das NO-Feld** (`K.noCard`): T.14, Portal nach M.01.

## 4 · Palette und Farbcode (nie verletzen)
| Bedeutung | Farbe | Kit |
|---|---|---|
| Welt, Nacht, Grund | Nachtblau/Indigo `#0b1338 → #22306e`, Himmel `#070f33 → #28489f` | `NIGHT`, `SKY`, `HILL`, `CITY` |
| Zeit, Stunden, der Stundenzettel, Sonne | warmes Gold `#e9b04a`/`#f5c140`, Licht `#fff6d6` | `SHEET`, `SUN`, `GOLD`, `WIN` |
| **Du** (nur du trägst Gelb) + das eine goldene Wort | Kanalgold `#F2B632` | `KG`, `du()`/`K.you`, `K.sleeveHand` |
| Kapitel 1–4 (Zeile, Karte, Zeichen) | 1 Gold `#f2b632` · 2 Apricot `#f0995a` · 3 Eisblau `#9ed6ea` · 4 Creme `#fff0c2` | `CH[n].col / .deep` |
| Maschinen, KI | Cyan, immer eine ruhige Scheibe (`K.machine`), nie Roboter, nie Auge | `CYAN` |
| Statistik, Institutionen | Blassstahl / Creme auf Nachtblau | `STEEL` |
| Typo | Creme `#f3efe2`, Sekundär `#a9b2d8` | `P.cream`, `INK` |
**Verboten:** Rot, Pink, Violett-Dämmerung als Fläche, Logos, Flaggen (Länder = Umriss oder Schrift), Gesichter (nur im echten Clip-Material),
Türen, Leitern/Treppen, Zifferblätter, humanoide Roboter im Vordergrund (Roboterarme nur als ferne Silhouetten in Hallenfenstern).
Der Lösungsteil (W/N/E) darf wärmer werden (Morgenlicht), wie der Hook.

## 5 · Die Uhr des Films = der HUD-Stundenzettel (oben rechts)
`scenes/hud.mjs` (gehört dem Lead): `SHOW` (ein/aus), `FILL` (Zeile n gefüllt: 1.22, 2.16, 3.16, 4.10), `CUR` (Kapitel n: seine Zeile
pulsiert), `BOX` (blass ab 4.11 +1,5 s, voll ab W.05 +0,8 s). Der Mini-Zettel erscheint, wenn das große Blatt in S.07 in die Ecke schrumpft,
und tritt beiseite, solange ein großes Blatt im Bild ist; in den Clips ist er aus. `sheetAt(t, R)` gibt den Zustand (für große Blätter im Bild,
die zur Uhr passen müssen). **TAGS** oben links: Ort / Datum / Quellenart, nie Sätze; Szenario-Bilder tragen `SCENARIO · 2050 …` (`scen`).
Zonen frei halten: Tag x < 1160, y < 100 · Uhr x > 1660, y < 170 · Untertitel (eingebrannt) y > 860.

## 6 · Träger und Übergänge (§13.5 / §13.5a)
Jede Grenze hat einen Träger **aus dem Bild davor, der sich in eine Form des nächsten verwandelt**; nie ein erfundenes, wiederkehrendes
Objekt, keine kleinen fliegenden Dinge, keine Blenden. Werkzeuge (`out: { k, … }` im Shot, beide Shots laufen live):
`portal(win)` (Fahrt in ein Fenster/Feld; `dimA` lässt die Umgebung in Nachtblau sinken, `zlin` macht große Zooms gleichmäßiger) ·
`pull(win)` (Rückzug: das Bild wird ein Objekt im nächsten) · `K.revealFn(rect)` (ein Objekt öffnet das nächste Bild) · `K.shrinkFn(src, dst)`
(ein Bild schrumpft in ein Objekt) · `K.morphFn` (ein Objekt wächst zum Bild) · `K.lineOutFn(n)` / `K.lineInFn(n, rect)` (Kapitelzeile) ·
`K.panFn` (Schnitt in der Bewegung) · `openFn(rect)` / `clipShot` (Clips aus und in 16:9-Rechtecke) · `cut` nur an den drei Mid-Rolls.
Faustregeln: Träger ≥ 1,2 s, Portale 1,9–2,4 s mit `trapEase`, große Zooms (> 4×) mit `zlin` ,3–,6 und `dimA`; Ziel smooth.py ≤ 12.

**c01 (gebaut):**
| Grenze | Träger (Element aus A → Form in B) | Werkzeug |
|---|---|---|
| H.02 → H.03 | dein Fenster leuchtet auf „morning" → durch das Fenster: der Tisch von oben | portal 1,9 s, trapEase(.4), dimA ,75 |
| H.03 → H.04 | deine Zeitkarte in deiner Hand (gelber Ärmel) → die Karte öffnet die Straße | revealFn |
| H.05 → T.01 | die Straße mit der goldenen Werkstatt → schrumpft in das Werkbank-Panel von heute | shrinkFn |
| T.11 → T.12 | die zwei Zeitkarten (Deutschland, USA) → Kamera zieht zurück: sie liegen auf dem Verhandlungstisch | pull |
| T.14 → M.01 | das leere NO-Feld (dein Nein liegt auf dem Tisch) → darin die Namenskarte ELON MUSK | portal 2,4 s, zlin ,3, dimA ,9 |

**Große Nähte (geplant, shots.md „Träger → nächstes"):**
| Naht | Träger |
|---|---|
| S.07 → 1.01 (in c02/c03 bei B1) | das große Blatt schrumpft in die HUD-Ecke; Zeile 1 zieht heraus → Kapitelkarte NO 1 OF 4 (`lineOutFn(1)`) |
| MR 1 nach 1.09 (harter Schnitt) | der Stapel ungenutzter Stundenblöcke → ein Wochenbalken an derselben Stelle (Formreim) |
| c04 → c05 (B1 → B2) bei 2.01 | Zeile 2 der HUD-Uhr glüht (1.28) → Kapitelkarte NO 2 OF 4 (`lineOutFn(2)`) |
| MR 2 nach 2.18 (harter Schnitt) | die Maschinenscheibe an der Kante → die Scheibe im Zeichen der Kapitelkarte 3 (gleiche Stelle, gleiche Größe) |
| c07 → c08 (B2 → B3) bei MR 3 nach 4.12 (harter Schnitt) | das Feld mit CHOICE? → Sandels Namensplatte an derselben Stelle |
| Clips | Rahmen/Namensplatte → 16:9 → Clip (`openFn`); aus dem Clip Pull in ein Objekt der nächsten Zeile (`clipShot`) |

## 7 · Kapitelplan (echtes VO-Timing, Zeilenstarts aus `tools/shots97.py`)
| Abschnitt | Zeilen | Zeit | Inhalt | Wow | Chunk |
|---|---|---|---|---|---|
| Hook | H.01–T.14 | 0:00–0:58.8 | Stundenzettel-Sonne, Montagmorgen 2050, PAID, IN · BY CHOICE · heute: gesparte Stunden, längere Tage, Deutschland/USA, Verhandlung, NO | H.01 | c01 (Lead) |
| Musk + Kernsatz | M.01–S.07 | 0:58.8–1:52.2 | Musk-Versprechen, UNNECESSARY ≠ OPTIONAL, Kernsatz, **Leitbild 2** (vier leere Zeilen), drei gibt es schon | M.09 | c02 |
| Kap. 1 NO TO THE FIFTH DAY | 1.01–1.28 | 1:52.2–3:50.7 | Belgien, Tracking, dänische Studie, **MR 1** 2:27.7, Schor + **C3** 2:43.5, Mexiko 48→40, OpenAI, **Zeile 1**, SUBSCRIBE 1 | 1.22 | c03, c04 |
| Kap. 2 NO TO BEING DROPPED | 2.01–2.18 | 3:50.7–4:58.6 | du mit 52, Weiterbildung 32 %/49 %, Singapur, Elektriker, **Zeile 2**, Netz, **MR 2** 4:58.6 | 2.16 | c05 |
| Kap. 3 NO TO A.I. USED AGAINST YOU | 3.01–3.16 | 4:58.6–6:29.5 | bauen/kaufen, Acemoglu + **C1** 5:13.1, Hymer, Ostküsten-Hafen, Crabtree-Ireland + **C6** 6:12.8, **Zeile 3** | 3.16 | c06 |
| Kap. 4 NO TO A JOB YOU'D RATHER LEAVE | 4.01–4.12 | 6:29.5–7:18.4 | drei Zeilen, die Quittung fällt, der Boden, **Zeile 4**, **Leitbild 3: YOUR CHOICE** (blass), **MR 3** 7:18.4 | 4.11 | c07 |
| Einwand | D.01–D.06 | 7:18.4–7:54.1 | Sandel + **C5** 7:32.0, er hat recht: gewählt, geschätzt, mitreden | – | c08 |
| Der Preis | P.01–P.07 | 7:54.1–8:28.7 | sieben Posten, was es von dir verlangt | – | c08 |
| Der Weg | W.01–W.06 | 8:28.7–9:00.1 | 2027 → 2050 (Fakt durchgezogen, Szenario gestrichelt), das Feld voll | – | c09 |
| Die nächsten 12 Monate | N.01–N.07 | 9:00.1–9:36.5 | vier Schritte: Stunden belegen, KI-Vereinbarung, nächste Fähigkeit, Plan der Kandidaten | – | c09 |
| Schluss | E.01–END | 9:36.5–10:40.4 | **Leitbild 4**, du mit Kolleginnen (Wow), Kernsatz, SUBSCRIBE 2, Montagmorgen kehrt zurück, nächster Film, 15 s Schlussbild | E.03 | c10 |
Mid-Rolls (harte Schnitte, immer mit Formreim): 147,71 · 298,64 · 438,43 s (`T.MR(1..3)`, nie hart codieren); der Shot nach dem Schnitt
beginnt genau dort (`pre: R[id] - T.MR(n)`), die Zeile selbst erst ≈ 1,5 s später. MR 2 und MR 3 sind zugleich Chunk-Grenzen (c05|c06, c07|c08).

## 8 · Figuren, Maschinen, Orte
- **Du:** Mitte fünfzig, Kapuze unten, Haare sichtbar, gelber Regenmantel (`K.you`, `du()`), natürliche Arme mit Gelenken, gesichtslos,
  immer aufrecht (§13.14). Von oben oder nah: deine Hand im gelben Ärmel (`K.sleeveHand`): in c01 nimmt sie die Zeitkarte (H.04) und legt
  YOUR HOURS und das NO auf den Tisch (T.13/T.14) – das ist „du" in jedem Nahbild.
- **Andere:** indigo Silhouetten ohne Gesicht (`K.others`, `K.seatedBack`, `person`), nie gelb.
- **Maschinen:** die Cyan-Scheibe (`K.machine`), auch als Werkzeug auf Bildschirmen; Roboterarme nur fern in Hallenfenstern (`K.robotArm`).
- **Orte (je ein Motiv, nicht wiederholen ohne Grund):** Leitbild-Welt · Tisch von oben (`K.tableTop`) · Straße 2050 + offene Werkstatt
  (`K.street2050`, für B3s Schlussbild wiederverwendbar) · drei Arbeitsplätze von heute (`K.workplace`) · Verhandlungstisch
  (`K.negotiationTable`, darf für 3.07/N.03 wiederkommen, dann aus anderem Winkel/Licht) · Weltkarte ohne Flaggen (`K.worldMap97`, `K.countryShape`).

## 9 · Timing und Typo
- **Die Stimme bestimmt das Bild:** jeder Akzent auf seinem Wort (±0,1 s), verankert auf Zeilen und Phrasen (`s.r('T.05')`, `s.w('say no')`),
  nie auf Sekunden. Zahlen als Wörter suchen („twenty fifty", „forty-eight").
- Jede Zahl ≥ 1,5 s lesbar, mit Quelle unten links (`K.source`, y 838). Text ≤ 12–15 Zeichen/s, steht still, solange er gelesen wird.
- Nichts steht je still (`cameraFloat` + langsame Pushes in Halten), aber Bewegung nur mit Aufgabe; pro Moment ein Fokus,
  höchstens zwei Bewegungen gleichzeitig; Onsets gestaffelt.
- Untertitel sind eingebrannt: unter y 860 keine Typo und kein Schlüsselobjekt.

## 10 · Nicht wiederholen
`docs/shots.md` §4 (Welten früherer Filme: #81/#72 Türen, #79/#31 Leiter, #74 Wecker/Enkelin/Roboterdach, #15 Wasserholen/Kellogg/Ford,
#95 Straße/Hebel/Jahreszähler/Küchentisch, #87/#96 Dividenden-Grafiken, #90 Wahlurne) und `abgrenzung.md` §7.

## 11 · Gates (vor jedem Bericht) und Messwerte c01
Kontaktbogen (1 Bild/s + jede Grenze in 0,1-s-Schritten) ansehen · `tools/calm.py VIDEO --sub 170 --scale 1280:720` · `tools/smooth.py VIDEO START`
· ffmpeg `freezedetect=n=-60dB:d=0.3` · `node tools/seam.mjs --from A --to B` an jeder Grenze · Bild-Check §13.14 (Figuren aufrecht, keine
überlappenden Labels, Palette strikt) · „Zeigt jedes Bild den Satz, der gerade gesprochen wird?" (§13.9).

**c01 (0–60,5 s, Render 1080p, gemessen 15.12.):** siehe `README.md` → Abschnitt „c01 status" (Zahlen werden dort bei jedem Render
aktualisiert). Lesehilfe calm.py für diesen Motor: das Korn wechselt alle 3 Frames, darum liegt jedes dritte Bild bei mafd ≈ 1,25; der
Median misst so in Wahrheit das 75. Perzentil der echten Bewegung, und „static" zählt die ruhigen Erklär-Halte auf dunklem Grund
(Kamera driftet dort mit ≈ 17 px/s; freezedetect bleibt 0). Vergleich daher pro Sekunde: Halte 0,08–0,4, über 1 nur die Träger.
