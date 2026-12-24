# Film 111 · Bau-Pakete (3 Builder parallel)

Plan: `docs/MOTION.md` (Welt, Palette, Träger, Nicht wiederholen) · `docs/shots.md` (eine Zeile pro Satz) · Kit `lib/f111_kit.mjs` (gemeinsam, gehört dem Lead).
Zeiten = Platzhalter-Timing (Clip-Slots geschätzt); echte Clips verschieben alles danach, darum ankern Shots nur an Zeilen-IDs und Phrasen (`s.r('2.04')`, `s.w('psoriasis')`), nie an Sekunden. Paketgrenzen liegen auf den harten Mid-Roll-Schnitten MR2 und MR4.

| Paket | Zeitbereich | Zeilen | Szenen-Dateien | Clips | Anteil |
|---|---|---|---|---|---|
| **P1** | 0:00,0 – 5:34,7 (MR2) · 336 s | H.01–H.26, 1.01–1.16, 2.01–2.42 = **86** | `scenes/p1_hook.mjs` (27), `p1_k1.mjs` (16), `p1_k2.mjs` (43) | C4, C5 (Clark-Audiokarten) | 68 % |
| **P2** | 5:34,7 – 11:08,4 (MR4) · 334 s | 3.01–3.57, 4.01–4.45 = **103** | `scenes/p2_k3.mjs` (34), `p2_k3b.mjs` (24), `p2_k4.mjs` (45) | C2 Kokotajlo (Video) | 76 % |
| **P3** | 11:08,4 – 16:13,0 · 303 s (inkl. 15 s Endkarte) | 5.01–5.60, S.01–S.25, END = **88** | `scenes/p3_k5.mjs` (30), `p3_k5b.mjs` (32), `p3_s.mjs` (26) | C1, C3 Erdil (Video) | 58 % |

P2 hat die meisten Zeilen (viele kurze), P3 die kürzeste Laufzeit, aber die Endkarte und den emotionalen Schluss (Anker, Wow S.09).

## Regeln für alle drei

1. Erst die Skills laden (MOTION.md §14), dann MOTION.md + eigene Zeilen in shots.md lesen. Modell Opus 5.6, Denkstufe max.
2. Jeder Builder ändert **nur seine drei Szenen-Dateien** und legt eigene Helfer in `lib/p1_parts.mjs` / `p2_parts.mjs` / `p3_parts.mjs` an. `lib/f111_kit.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`, `data/rows.json`, `tools/shots111.py` nur über den Lead (Bugfix oder neuer gemeinsamer Baustein). `scenes/hud.mjs`: nur eigene Zeilen in `TAGS` anhängen.
3. Stubs: Jede Datei liefert die Platzhalter-Shots ihrer `ROWS`; gebaute Shots kommen in `built`, deren abgedeckte Zeilen-IDs in `done`. Ein Shot darf mehrere Zeilen umfassen (ID = erste Zeile), muss aber jede Zeile als eigenes Bild mit neuer Information zeigen (§13.1, Zoom zählt nicht).
4. Gemeinsame Bausteine benutzen statt nachbauen: `night`, `snow`, `you`/`other`, `label`/`strike`/`big`/`caps`, `wallCalendar`, `lightCalendar` + `flipsAt` (10 : 1), `monthStrip`, `bulbWire`, `stakes`, `hourTiles`, `machine(…, { pupil: false })`, `nameCard`, `quoteCard`, `lowerThird`, `audioCard`, `clipShot`, `midroll`, `yearRoll`, `endCard`, Träger `portal/pull/iris/slide`.
5. Code-Regeln (§13.15): reine Funktion von t, nur Seed-Zufall, kein `setTransform`, `globalAlpha` nur multiplizieren, nichts per `if (x > 0)` voll einschalten, keine Canvas/Pattern pro Frame, Text ≤ y 820.

## Übergänge an den Paketgrenzen

| Grenze | A (letzter Shot) | B (erster Shot) | Regel |
|---|---|---|---|
| Filmstart | – | P1 H.01 startet bei t = 0 auf dem Fensterlicht (kein Schwarzbild) | |
| **P1 → P2 = MR2** (Studio 334,73) | P1 2.42: zwei Silhouetten, goldenes „?“ in der Bildmitte (x 960, y ≈ 470), `out: { k: 'cut' }` | P2 3.01: Kartenreihe, Mittelkarte exakt an der Position des „?“; `pre: K.midroll(Tm, R, 2, '3.01')` | harter Schnitt mit Formreim; Musikwechsel M3, boom 334,58 |
| **P2 → P3 = MR4** (Studio 668,41) | P2 4.45: Lichtblatt mit schwebendem Stift, Stift-Strich von links nach rechts auf y ≈ 520, `out: { k: 'cut' }` | P3 5.01: Marcus' Namenskarte, Streichlinie auf derselben Höhe in derselben Richtung; `pre: K.midroll(Tm, R, 4, '5.01')` | harter Schnitt mit Formreim; M5, boom 668,26 |
| intern P1 MR1 (149,81) | 1.16 Seitenkante | 2.01 goldene Linie gleiche Höhe | |
| intern P2 MR3 (523,61) | 3.57 leerer Stuhl | 4.01 du auf demselben Stuhl | |
| Rückgriffe über Paketgrenzen | P2 3.01 nutzt die Seitenkarten-Optik von P1 K2 (MAR/APR/JUN 28/JUL/NOV); P2 4.33 Clarks Silhouette wie P1 H.02; P2 4.37 + P3 5.29–5.59 Lichterkette wie P1 H.14; P3 5.60 Tisch wie P1 H.10; P3 S.01 wie P1 H.11; P3 S.05 Prüfraum wie P2 4.10–4.16 | | Wer zuerst baut, legt die Optik in `lib/pN_parts.mjs` ab und meldet sie dem Lead, der sie ins Kit übernimmt; bis dahin Platzhalter mit Kit-Bausteinen |

## Abnahme pro Paket (§13.9, §13.10, §13.11, §13.14–§13.16)

1. **Kritikrunde** der Animation vor dem Render (§13.16), Ergebnis kurz notiert.
2. **Kontaktbogen gegen Skript:** Still je Zeile bei Zeilenstart + 0,6 s (`node render.mjs --snap … --dir /tmp/claude-0/f111/pN`, `python3 tools/sheet.py DIR OUT.jpg 4`). Für jede Zeile: zeigt das Bild, was der Satz gerade sagt (Spalte „zeigt wörtlich“)? Ist jedes Bild ein Poster? Keine Zeile darf noch Platzhalter sein.
3. **Gates:** Keyframes alle 0,33 s an jedem Übergang, Träger sichtbar und jedes Mal ein anderes Element; 8-Bild-Streifen je Kamerafahrt; Wow genau einmal je Abschnitt.
4. **Schnitte/min:** `python3 tools/calm.py pN.mp4 --scale 1280:720 --sub 170` → harte Schnitte außerhalb MR ≤ ~1/min (geplant 0,12/min), mafd-Median ≤ 0,43.
5. **Stille Stellen:** Anteil fast statischer Bilder (calm.py, mafd < 0,15) < 5 %, keine stille Stelle > 2 s; `smooth.py` meldet keine „frozen runs“.
6. **Pop-Check:** `python3 tools/smooth.py pN.mp4 OFFSET` ohne POP/LURCH außer geplanten Übergängen und MR-Schnitten; jede Markierung als Einzelbild ansehen. `node tools/seam.mjs --at <Paketgrenze>` an beiden Grenzen.
7. **Bild-Check:** Figuren aufrecht, gesichtslos, nur „du“ in Gelb; Palette streng (kein Rot, keine bunten Einzelobjekte); Text ≤ y 820; keine Motive aus „Nicht wiederholen“.
8. **Anteil:** `python3 tools/shots111.py` bleibt bei 60–70 % (Typänderung einer Zeile nur mit Lead).

## Rendern

```
node render.mjs --out /tmp/claude-0/f111/p1.mp4 --from 0 --to 334.73 --scale .5      # P1-Vorschau
node render.mjs --out /tmp/claude-0/f111/p2.mp4 --from 334.73 --to 668.41 --scale .5 # P2
node render.mjs --out /tmp/claude-0/f111/p3.mp4 --from 668.41 --scale .5            # P3
CHUNKS bleiben alle aktiv; Zeiten nach echten Clips aus docs/shots.md (Spalte Zeit) bzw. timing.json midrolls.
```
