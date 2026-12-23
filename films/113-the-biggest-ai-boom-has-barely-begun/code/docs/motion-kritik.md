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
