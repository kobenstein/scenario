# Film 110 · Bewegungsplan (Bild) · "The 30 Biggest AI Breakthroughs of 2026"

Engine von Film #115 (← #103 ← #95): Canvas 2D, Editorial Grain, reine Funktion von t. Kit `lib/f110_kit.mjs` (auf `f103_kit` → `f95_kit`
→ `base_kit` → `f10_editorial`). Zeilen: `docs/shots.md` (eine Zeile = ein Satz = ein Bild; erzeugt von `tools/shots110.py` aus
`audio/timing.json` + `docs/pictures.tsv`; nie von Hand ändern, sondern pictures.tsv ändern und neu erzeugen). Stand: Kit, HUD, Clip-Slots
und die Probeszene Hook (`scenes/h.mjs`, H.01–H.23) sind gebaut; alle anderen Szenendateien bauen die drei Builder (Abschnitt 9).

**Erklärgrafik-Anteil auf der echten VO: 67.1 %** (E 1 · M .5 · W/S/C 0, ohne Endkarte; Ziel 60–70 %, REGELN §13.2). Anteile pro Abschnitt
stehen im Kopf von shots.md. Bewusst niedrig: Abo/Kurs (32 %), Schluss (43 %), Abo 2 (21 %) = Leitbild-Anker. Wer ein E-Bild zu einem
Szenenbild macht, prüft danach den Anteil (`python3 tools/shots110.py` druckt ihn).

## 1 Leitgedanke

"If normal can be wrong, what else did we miss?" (H.15 und S.01). Das Bild dazu: **Punkte, die immer da waren; dieses Jahr hat etwas sie
verbunden.** Jeder Platz zündet einen Stern im Sternbild 2026; bei Platz 1 schließt die obere Spitze die Figur. Das Wort "constellation"
kommt im Sprechtext nicht vor: das Bild erzählt es allein.

## 2 Leitbild (Thumbnail A, freigegeben) und seine Anker

Sternbild aus 30 goldenen Lichtpunkten auf dem Umriss eines Fünfzacksterns über der Nachtstadt (Milchstraßenbogen, Fluss mit Lichtern,
warme Fenster), Du klein in der gelben Regenjacke von hinten auf dem Dach (`sternbild(ctx, t, o)`; Teile: `sky`, `constellation`, `city`,
`roof`). Geometrie: `STAR = { x 960, y 548, rx 300, ry 215 }`, 30 Punkte = 10 Ecken + 2 Punkte pro Kante, Index 0 = obere Spitze, dann im
Uhrzeigersinn. **Platz p sitzt auf Index (31 − p) % 30**: Platz 30 rechts neben der Spitze, Platz 2 links daneben, Platz 1 = die Spitze
selbst schließt die Figur. Linien wachsen vom älteren zum neuen Stern. Der Mittelstern flammt nur zweimal auf: H.01 und S.04 (Kernsatz).
Farben `SC` (Gold #f2b632 / #ffd36e / #fff1c2). Titel nur in H.01 (Inter 800 creme "30 AI BREAKTHROUGHS", "2026" gold).

Anker (nur hier steht das große Leitbild, §13: 3–4 Stellen; sonst zählt nur das HUD mit):
1. **Hook** H.01 und H.15–H.23 (0:00–1:02): das Thumbnail lebt; alle Sterne bis auf die Spitze erlöschen ("one word"); 30 Geisterpunkte;
   drei Sterne an der Spitze = "three of the thirty"; Neigung aufs Dach.
2. **Abo + Zwischenhalt** A.01–A.03 und Z.12–Z.16 (11:09–12:25): 20 von 30 golden; Z.16 Stern 1 bekommt den Stempel NORMAL (→ MR4).
3. **Schluss** S.02–S.05 (20:10–20:25): das ganze Sternbild; **Wow des Films auf S.04** ("…stopped talking and started discovering."):
   Mittelstern flammt, "2026", größter Maßstabsprung (Rückzug bis Du winzig ist).
4. **Abo 2 + Endkarte** E.01–END (20:43–21:19): Morgengrauen über der Stadt, das Sternbild verblasst ins erste Licht.

## 3 Durchlaufmotive

1. **Sternbild + HUD** (REGELN §13.12 Zählleiste): `scenes/hud.mjs` oben rechts (x 1752, y 132, s .27), sichtbar 30.01 → A.01 und
   10.01 → S.01, aus unter Clips; der neue Stern zündet auf der Titelzeile xx.01 und pulsiert 4 s, links daneben die Platznummer.
   Builder zeichnen das HUD nie selbst. Im ersten Bild jedes Platzes steht die Nummer groß (`PN('30.01', 30, x, y)`, Gold, Instrument Serif).
2. **Punkte und Verbindungen**: der Wow jedes Platzes ist ein Moment, in dem verstreute Punkte im eigenen Motiv des Platzes eine Verbindung
   bekommen (Flimmern im Seismogramm verbindet sich, Klicks werden Vokale, Pixel werden Sehnerv, Primzahlen bekommen eine Spur …).
   Kein fliegendes, wiederkehrendes Trägerobjekt (#115-Lehre, §13); die Sprache wiederholt sich, das Motiv nie.
3. **NORMAL als Gegenstand**: Stempel (H.05) → Haarriss (H.14) → Stern 1 bekommt den Stempel (Z.16) → das Wort wieder (Platz 1) → der Riss
   läuft durch (S.01) → hebt ab (S.10) → wird in Gold zu EARLY im Morgenlicht (S.11, "It'll be early."). `stampWord(ctx, word, …, { crack, lift })`.
4. **Nacht → Morgen** (nur im Lösungsteil, ab 10.01 = 58.3 %): `sky/city({ dawn })` 0 vor 10.01 → .15 Platz 10 → .35 Platz 5 → .6 Platz 1
   → 1 ab S.11, E, END. Vorher bleibt jede Szene Nacht.

## 4 Motion-DNA und Sprache

Ruhig × weich (editorial): Kamera auf Sinus (`sineIO`), Träger auf `quartIO`, Überschwinger (`back`) nur für Stempel und Platznummern.
Grundeinheit .4 s (Akzente .4, Elemente .8, Übergänge 1.0–1.2, Kamerafahrten 1.6–3.6 s); Atem-Push .02–.035 pro Shot; nichts steht je still
(Sterne flackern, Flusslichter, Figuren atmen, Ringe drehen). Ein Held-Einsatz pro Satz auf dem Schlüsselwort (±2 Frames), Nebenelemente
40–120 ms danach, höchstens ein Drittel der Elemente gleichzeitig in Bewegung. Ein Wow pro Platz (sein goldener Moment), der Film-Wow auf S.04.
Text nur für Zahlen, Namen, Orte, Jahre, Quellen, nie Sätze; Zahlen nur wie gesagt; das Untertitelband (y > 880) trägt keine Schrift.
Übergangsfamilie: **iris** (runde Dinge: Stern → Lampe, Stern → Schriftrolle, Schale, Scheibe; Goldrand), **portal** (in einen Bildschirm,
ein Fenster, einen Kasten hinein), **pull** (das Bild schrumpft in ein Fenster des nächsten), **slide** (Papier), **lineOpen** (eine Linie
öffnet das nächste Bild), **fn** (eigene Formverwandlung). Harte Schnitte nur an den sechs Mid-rolls.

## 5 Farbcode

| Bedeutung | Farbe | Einsatz |
|---|---|---|
| Du (Zuschauer) | Gelbe Regenjacke `P.coat` #f2b632, Amber-Licht | nur Du trägt Gelb; im Hook im Papierhemd mit Amber-Kante |
| das Gefundene | Gold `SC` | Sternpunkte, Platznummern, der Goldpunkt im Befund, Spuren |
| Maschine | Cyan #8fe6ff / #e8fbff, Tiefe #0a6f8c | Scheibe, Ringe, Strahl; nie Roboter-als-KI, Gehirn, Gesicht |
| andere Menschen | Indigo-Silhouetten (`personA`), warme Kante | Ärztin, Forschende, Patienten |
| Akten, Papier | Manila gedämpft (#d6ba80), Creme | Akten, Rezeptkarten, Schlagzeilen |
| Welt, Nacht | Indigo → Tinte | Himmel, Stadt, Räume |
| Morgen | Pfirsich, warmes Gold | erst ab Platz 10 |
Kein Rot; Warnungen in Amber.

## 6 Chunks, Träger, Übergänge

Jede Grenze hat einen Träger: ein Element des letzten Bilds wird zu einer Form des ersten Bilds des nächsten Platzes (nie ein erfundenes
wiederkehrendes Objekt). Der letzte Shot eines Platzes besitzt das `out` in den nächsten. Zeiten = Start der ersten Zeile.

| Szenendatei | Platz / Zeilen | Zeit | Kernmotive (pictures.tsv) | Träger hinaus |
|---|---|---|---|---|
| h.mjs (gebaut) | Hook H.01–H.23 | 0:00 | Thumbnail lebt → Stern wird Lampe, Klinik, NORMAL, Akte, Heimfahrt, Ring liest alte Akten, Goldpunkt, Monate, Riss → Himmel, Rolle, Primzahlen, 3 von 30 | Dachkante wird Goldlinie (lineOpen y 540) |
| p30_25.mjs | 30 · 30.01–30.13 | 1:02 | Boden im Querschnitt, Seismogramme, Warnflimmern, fünf Beben | Pulslinie der Verwerfung → Klickfolge |
| | 29 · 29.01–29.10 (+eC1/C1) | 1:38 | Pottwal-Klicks → Vokale (Formantbänder) | Formantbänder → Phiolen-Reihen |
| | 28 · 28.01–28.07 | 2:10 | Roboter-Chemielabor (Greifarme flach), Buchseite | Seitenzeilen → Impfstoff-Bauplan |
| | 27 · 27.01–27.08 | 2:34 | Impfstoff-Bauplan | rundes Partikel → Flaschendeckel |
| | 26 · 26.01–26.06 | 3:03 | Plastikflasche → **MR1** → Proteine als Perlen | Perlen → Lungenbläschen |
| | 25 · 25.01–25.08 | 3:30 | Lunge, Ziel, Ahnung | Glühen der Ahnung → Licht des Preisschilds |
| p24_19.mjs | 24 · 24.01–24.07 | 3:57 | Preisschild 30¢ → Auto $50,000 → $69 | Handybildschirm → OP-Monitor (portal) |
| | 23 · 23.01–23.08 | 4:29 | OP, Sehnerven, Rhys Hibbert | Bokeh-Punkte → Strompunkte |
| | 22 · 22.01–22.06 | 5:00 | supraleitender Draht, vier Kristalle | Kristallfeld → Boden mit Zehenabdrücken |
| | 21 · 21.01–21.13 (+eC2/C2) | 5:23 | Kyra Benton, Zehen, Rollstuhl, 18 Fälle, Tippfehler, Frage → **MR2** | Aktenturm → Schichtenstapel in der Scheibe |
| | 20 · 20.01–20.05 | 6:07 | im Inneren der Maschine, Golden-Gate-Merkmal | leuchtender Cluster → Phagen-Kapsid |
| | 19 · 19.01–19.09 | 6:31 | KI-geschriebener Phage | Phagenbeine → Roboterbeine (Builder-Grenze A→B) |
| p18_14.mjs | 18 · 18.01–18.08 | 6:57 | humanoide Roboter verlassen die Fabrik (flache Silhouetten, nie "die KI"), Preisschild | Loch im Preisschild → ein Punkt |
| | 17 · 17.01–17.06 | 7:29 | Einheitsabstand-Punkte | Punktgitter → Stadtraster von oben |
| | 16 · 16.01–16.10 (+eC4/C4) | 7:53 | Waymo, fahrerloses Auto, Phoenix | Straßenlinie → Download-Balken |
| | 15 · 15.01–15.07 | 8:27 | herunterladbarer Riese, Krankenhaus | Krankenhausfenster → Petrischale |
| | 14 · 14.01–14.05 | 8:57 | 46 Milliarden Moleküle | Schale → Chat-Blase |
| p13_11.mjs | 13 · 13.01–13.14 | 9:17 | Tutor-Entwürfe, Frage → **MR3** | Blase → Rezeptkarte |
| | 12 · 12.01–12.10 | 10:07 | 384er-Platte, 6 von 7 | Flüssigkeit im Kolben → fließendes Wasser |
| | 11 · 11.01–11.08 | 10:37 | Wirbel-Blow-up, 10,000 Programme | Wirbelpunkt = Stern 11, Rückzug → Leitbild |
| az.mjs | A.01–A.08, Z.01–Z.16 | 11:10 | Leitbild 20/30, Fenster (für alle), Abo/Warteliste; zwei Schlagzeilen (AGI, Hirnchip), 63 %, Top-3-Teaser → Z.16 Stempel auf Stern 1 → **MR4** | Stempel → Leuchtkasten (gleiche Stelle) |
| p10_09.mjs | 10 · 10.01–10.11 (+C3e/C3) | 12:26 | MASAI-Lesesaal, 74 → 80 von 100, sechs Frauen; Zitatkarte C3 | Goldpunkt → Atomkern |
| | 9 · 09.01–09.11 | 13:20 | Atom, Yang–Mills, David Gross | Beweiszeilen → Isobaren (Builder-Grenze B→C) |
| p08_05.mjs | 8 · 08.01–08.06 | 14:05 | Küstenkarte, Hurrikan-Spur, +1 Tag, Fähnchen eine Woche früher (kein Hafen, kein Leuchtturm: #113) | Hurrikan-Spirale → Ring aus 5 Jahresblöcken |
| | 7 · 07.01–07.12 (+eC5/C5) | 14:31 | Fermat-Treppe, 5 Jahre → 11 Tage | Tageszellen → Adressleiste |
| | 6 · 06.01–06.08 | 15:11 | Adressleiste mit kleinem Schloss-Symbol → **MR5** → Risse, Netzknoten Stahl → Gold, 2 Jahre | Netz → Zitationsgraph |
| | 5 · 05.01–05.12 | 15:40 | Papierturm, Fingerabdrücke, 1 in 100 → 1 in 6 | Fingerabdruck-Wirbel → Stimm-Wellenform |
| p04_02.mjs | 4 · 04.01–04.11 (+eC6/C6) | 16:21 | Marys Stimme, Chip, Heimvideo, Enkel | warme Lampe → Glut → verkohlte Rolle |
| | 3 · 03.01–03.14 | 16:55 | Herculaneum-Rolle (die Hook-Rolle kommt zurück, jetzt gelesen), 600+ | Raster der Rollenenden → Zahlenpunkte |
| | 2 · 02.01–02.21 (+eC7/C7) | 17:44 | Primzahlen (die Hook-Zahlengerade kommt zurück), Riemann, $1,000,000, Alpöge, Frage → **MR6** → Beweis als Code, ≈0, offener Ring | der Weg → Stern 2 zündet, Push in die Spitze → Klinik-Lampe |
| p01.mjs | 1 · 01.01–01.17 (+eC8/C8) | 19:12 | Klinik-Lampe wieder, NORMAL, Server, Goldpunkt, 3 von 4, 16 Monate, Jahreszeiten | Du gehst hinaus, NORMAL reißt, Neigung zum Himmel |
| close.mjs | S.01–S.11, E.01–E.07, END | 20:09 | S.01 Riss, S.02–S.04 ganzes Sternbild, Cyan-Ring kreist, **Film-Wow S.04**, Ärztin und Maschine nebeneinander, S.10 NORMAL hebt ab, S.11 EARLY gold; E Morgengrauen; END | — |

**Mid-rolls (6, harte Schnitte):** die Fragezeile endet mit `out: CUT` (`questionShot` oder eigener Shot), der nächste Shot beginnt auf dem
Schnitt (`pre: mrPre('<id>', i)`) mit derselben Form an derselben Bildstelle. MR1 3:06.8 26.01 → 26.02 (dieselbe Flasche) · MR2 6:05.2
21.13 → 20.01 (Aktenturm → Schichtenstapel, gleiche Silhouette) · MR3 9:23.0 13.02 → 13.03 (dieselbe Chat-Blase) · MR4 12:24.2 Z.16 → 10.01
(Stempel auf Stern 1 → Stempel auf dem Leuchtkasten) · MR5 15:15.1 06.01 → 06.02 (dieselbe Adressleiste) · MR6 18:33.9 02.12 → 02.13
(Fragering → offener Beweisring).

**Endkarte (END, 21:04.5–21:19.5, 15 s, keine VO):** das Sternbild klein oben mittig (s ≈ .6, y ≈ 330) im ersten Morgenlicht, Du klein auf
dem Dach, langsamer Atem-Push, keine Schrift; die Endscreen-Felder (zwei Videokacheln links und rechts der Mitte, Abo-Kreis) bleiben
ruhige Fläche ohne Details.

## 7 Clip-Varianten

Acht Slots (`audio/clips.json`, `scenes/clips110.mjs`, Namen/Rollen/Quellen in `data/clips110.json`). Heute: **C3 ERSATZ** (Jessie Gommers,
MASAI, AP Archive · 9 Feb 2026) liest der Sprecher, 12:47.0–12:59.9, Zitat ab 12:51.5 → Zeile C3e = Zitatkarte (`quoteShot`, die Wörter
steigen auf ihren Zeiten). C1, C2, C4–C8 hat die Tonspur übersprungen: ihre Zeilen eCx (Einordnung) + Cx sind optional (`O`) und haben
heute keine Zeit; schaltet der Ton-Agent einen Slot auf `kind: "clip"`, rückt alles danach mit dem Timing, die Lead-in-Zeile öffnet in den
Clip (`toClip(rect)`), Frames aus `$F110CLIPS/<id>/` (Standard `/tmp/f110/pic/clipframes/<id>/`); ohne Frames steht eine Zitatkarte.

## 8 Nicht wiederholen

Aus den Parallelfilmen (Leitmotive): #115 Goldkurve über der Stadt, Tür mit vier Schlössern + LOCK-HUD, DNA-Helix, Glasvitrine,
Archivgang, Laptop-Zimmer · #118 goldenes Häkchenblatt, ein einzelner neuer Stern über der schlafenden Stadt (Riemann), Klinik im
Morgenlicht mit hell werdendem Scan + ruhigem Ring, Gang mit Schlüssel, Dominoreihe, Kalender · #123 hohe goldene Tür/Spalt, Pappkarton,
Goldkrug $1,000,000, Wand aus vielen kleinen Schlössern, Klassenzimmer, Affe an der Leine, Tacho, 50 Waggons · #113 Nachthafen, Meer,
Mondpfad, Leuchtturm, Ruderboot. Folgen für #110: Platz 2 zeigt Riemann über Zahlengerade und Beweis, nie einen einzelnen aufsteigenden
Stern über der Stadt; die $1,000,000 als Zahl, kein Krug; Platz 6 zeigt das Schloss nur als kleines UI-Symbol, keine Tür, keine Schlosswand;
Platz 13 (Kind und Tutorin) ohne Klassenzimmer-Totale; Platz 8 ohne Hafen und Leuchtturm; unsere Klinik ist nachts, mit Leuchtkasten und
Stempel; die Maschine streicht über einen Fächer alter Akten (kein ruhiger Ring über einem Scan).

Handwerk (aus #115): `u` eines Elements läuft 0 → 1 über `d` (Standard .55), langsamer Aufbau braucht `{ d }` · Text ersetzt Text erst nach
dem Ausblenden (kein Crossfade zweier Zeilen) · Zahlen nur wie gesagt, kein Hochzählen · Menschen nie als Cyan-Scheibe, Maschinen nie mit
Gesicht · Figuren über `globalAlpha` blenden (`youA`, `personA`) · Zufall pro Schritt mit `hash01(n)`, nicht `prng(k)` mit Folge-Seeds ·
nach jeder Kamera- oder Layoutänderung `tools/textcheck.mjs` laufen lassen (Push nach oben schiebt Zeilen ins Untertitelband) · kein Jahr
und keine Zahl, die die VO nicht sagt. Neu (#110): FN-Text, der stehen bleibt, während die Kamera pusht, rechtzeitig ausblenden
(`to: [anker, dt]`), sonst schneidet ihn der Bildrand · `folder()` und `constellation()` nehmen `a`; Geisterpunkte (`ghost`) müssen bei
Halbgröße sichtbar sein.

## 9 Bau mit höchstens drei Buildern (REGELN §14.7)

Modell Opus 5.6 ausdrücklich setzen, Denken maximal (§16.16). Jeder Builder: Skills scenario-motion, motion-director-gates,
world-class-motion-design laden, REGELN §9 + §13 lesen, diese Datei und `docs/shots.md` (Bildspalte = Vorgabe) befolgen, die Probeszene
`scenes/h.mjs` als Maß für Dichte und Look nehmen. Vor dem Render eine Kritikrunde gegen motion-director-gates und §13.1b (§16 Punkt 16);
Vereinfachen nur nach Rückfrage bei Jakob.

| Builder | Szenendateien | Zeilen | Zeit |
|---|---|---|---|
| **A** | `p30_25.mjs`, `p24_19.mjs` (+ Feinschliff Hook nach Jakobs Blick) | 30.01–19.09 (100) + eC1/C1, eC2/C2 | 1:02–6:57 |
| **B** | `p18_14.mjs`, `p13_11.mjs`, `az.mjs`, `p10_09.mjs` | 18.01–09.11 mit A, Z (114) + eC4/C4, C3e/C3 | 6:57–14:05 |
| **C** | `p08_05.mjs`, `p04_02.mjs`, `p01.mjs`, `close.mjs` | 08.01–END (120) + eC5–eC8/C5–C8 | 14:05–21:19 |

Schnittstellen:
1. Anker nur aus `data/rows.json` (Zeilen-IDs und gesprochene Phrasen, nie Sekunden); nach Timing-Änderungen `python3 tools/shots110.py`.
2. Jede Szenendatei exportiert `default (Tm, R) => [shot, …]`, ein Shot pro neuem Bild (`id` = erste Zeile), `type` wie in shots.md.
   Der letzte Shot eines Platzes hat das `out` in den nächsten Platz (Tabelle Abschnitt 6).
3. Builder-Grenzen: **A → B** (19 → 18): A's letzter Shot endet mit drei Phagenbeinen bei (960, 600) auf schwarzem Indigo; B's 18.01
   beginnt mit Roboterbeinen an derselben Stelle (A liefert das `out` als `PORT([840, 520, 240, 160])` oder `fn`). **B → C** (9 → 8):
   B's letzter Shot zeigt waagrechte cremefarbene Beweiszeilen zwischen y 380 und 700; C's 08.01 beginnt mit Isobaren an derselben Stelle
   (B liefert `SLIDE(-1)` oder `fn`). Die Hook-Grenze (H.23 → 30.01): 30.01 beginnt mit der goldenen Bodenlinie bei y 540 (lineOpen).
4. Mid-roll: Frageshot `out: CUT`, Folgeshot `pre: mrPre(id, i)`, gleiche Form an gleicher Bildstelle.
5. Gemeinsam und im Besitz des Motion Directors (Änderungen anfragen, nicht selbst editieren): `lib/f110_kit.mjs`, `scenes/common.mjs`,
   `scenes/hud.mjs`, `scenes/clips110.mjs`, `film.mjs` (CHUNKS), `tools/*`, `docs/pictures.tsv`. Private Helfer gehören in die eigene
   Szenendatei. Leitbild-Anker nur über `sternbild()` / `skyBg()` mit `litAt(t, s.R)`.
6. Arbeitsordner `/tmp/f110/pic/<a|b|c>/`; Standbilder alle 0.33 s an jeder Grenze (`render.mjs --snap … --scale .5`, `tools/sheet.py`),
   `tools/textcheck.mjs` über den eigenen Bereich. Renders nie ins Repo. `code/audio/` gehört dem Ton-Agenten: nur lesen.

## 10 Offene Punkte

- Kritikrunde Hook (motion-director-gates + §13.1b) und Jakobs Blick auf den Look der Probeszene stehen aus.
- C3-Zitatkarte: Wortlaut des Originals ("…AI is not taking over.") gegen den gelesenen Text ("artificial intelligence"); Vorschlag:
  Original auf der Karte, das Wort "AI" steigt auf "artificial intelligence".
- Quellen-Tags pro Platz (klein oben links, Quelle · Datum) sind nicht geplant; bei Bedarf aus dem Faktenzettel als Daten in `data/`.
- Extra-Clips C1, C2, C4–C8: heute ohne Datei und ohne Zeit; bei Freischaltung Frames nach `$F110CLIPS`.
