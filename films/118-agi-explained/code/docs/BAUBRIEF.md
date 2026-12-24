# Film 118 · Bau-Regeln für jeden Agenten

**Zuerst lesen, in dieser Reihenfolge:** `regeln/skills/scenario-motion/SKILL.md` (gewinnt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`,
`world-class-motion-design` (alle unter `regeln/skills/`), `regeln/REGELN.md` §13, `stil/STIL-editorial-nacht.md`, dann `docs/MOTION.md` und deine Zeilen in
`docs/shots.md`. Bei Diagrammen zusätzlich der Skill `dataviz`, soweit er zur Palette passt.

## Was der Film sein muss

Jakob nannte die Animation von #115 „extrem schlecht“: ein Agent, ein Durchgang, alte Bausätze, Folien statt Bewegung. Dieser Film ist das Gegenteil.
Jedes Bild ist ein Poster, jeder Satz hat sein eigenes wörtliches Bild, jede Szene verwandelt sich in die nächste. Wer den Ton abdreht, soll der Geschichte
folgen können. Zeichne Hände, Papier, Stoff, Räume und Menschen mit echter Silhouette und Volumen, nicht als Kreis mit Strichen.

## Harte Regeln

1. **Nichts aus früheren Filmen kopieren.** Keine Datei aus `films/*/code/lib` oder `scenes` öffnen oder importieren. Erlaubt sind `engine.mjs`,
   `lib/render_tools.mjs`, `lib/timing.mjs` und `lib/f118_kit.mjs`.
2. **Canvas 2D, reine Funktion von t.** Kein Math.random, kein Date.now, `prng(seed)` nutzen. Teure Texturen einmal vorberechnen, nie pro Frame neue
   Canvas, Muster oder ImageData (Speicherleck in @napi-rs/canvas). Ziel: unter 250 ms pro Frame in voller Größe.
3. **Immer `ctx.globalAlpha *= a`**, nie `=`. Nie `setTransform` in einer Szene, die Übergänge zeichnen Szenen in Transformationen. Grund über den Rahmen
   hinaus füllen (−1920…3840, −1080…2160), weil die Kamera atmet.
4. **Zeiten nur über Zeilen und Wörter:** `s.r('2.14')`, `s.w('checkmark')`, `s.we('…')`. Nie feste Sekunden. Akzente ±2 Frames auf dem Wort.
5. **Untere 18 % (y > 860) ohne Schrift** (Untertitel). Schrift im Bild nur für Namen, Zahlen, Daten, Quellen und kurze Labels (1–5 Wörter), nie ganze
   gesprochene Sätze. Mindestens 30 px für Labels, Quellen mindestens 22 px. Am Handy lesbar.
6. **Übergänge:** jede Szene hat einen Träger (`out`), laut Übergangskarte. Eigene Morphs (`k: 'fn'`) sind besser als vier Mal hintereinander `portal`.
   Harte Schnitte nur an den Werbepausen (`T.MR(i)`) und bei den Clips. Keine Überblendungen, nichts poppt auf.
7. **Nichts steht still,** aber höchstens zwei Dinge bewegen sich gleichzeitig deutlich. Keine stille Stelle über 2 s, unter 5 % insgesamt.
8. **Farbcode:** Amber/Gold = Mensch, Zahl, Haken. Cyan = Maschine, nur Scheibe, Ring, Linie. Gelber Mantel nur „du“. Kein Rot, keine Logos, keine Flaggen,
   keine Gesichter, keine Roboterköpfe, keine Gehirne.
9. **Wahrheit:** Auf dem Bildschirm steht nichts, was nicht im Satz oder in `/home/user/f118/v3/quellen-v3.md` steht. Riemann: Mensch und Maschine zusammen.
10. **Leitbild** (`assets/leitbild-1920.jpg`) nur an den Ankern aus MOTION.md.
11. Nur deine eigenen Dateien ändern: `scenes/sN.mjs`, Hilfen in `lib/f118_sN.mjs`. Das Kit ist nach dem Hook eingefroren; Fehler darin melden.
    Bildtexte in `docs/pictures.tsv` darfst du für deine Zeilen anpassen, wenn du ein besseres wörtliches Bild baust.
12. Nichts committen, pushen, veröffentlichen oder löschen, was nicht dir gehört. Keine weiteren Agenten starten.

## Werkzeuge (im Ordner `films/118-agi-explained/code`)

    ONLY=s1 node render.mjs --snap 43,44.5,46 --dir /tmp/f118/s1/snap --scale .5
    python3 tools/sheet.py /tmp/f118/s1/snap /tmp/f118/s1/sheet.jpg 4          # Kontaktbogen, dann mit Read ansehen
    ONLY=s1 node --expose-gc render.mjs --from 43 --to 60 --scale .5 --preset veryfast --out /tmp/f118/s1/a.mp4
    python3 tools/smooth.py /tmp/f118/s1/a.mp4 43                              # Sprünge und Pops
    python3 tools/calm.py /tmp/f118/s1/a.mp4 ; node tools/seam.mjs --at 48.3   # Ruhe, Übergänge
    node --expose-gc tools/textcheck.mjs 43 63                                 # Schrift im Untertitelband oder am Rand

Vier Kerne für alle: höchstens zwei Prozesse gleichzeitig pro Agent, Stills in halber Größe, Kontaktbogen statt Einzelbilder ansehen. Befehle über 100 s in
Stücke teilen. Interviewclips (`scenes/clips118.mjs`) sind fertig, du baust nur den Weg hinein und heraus (harter Schnitt mit Formreim erlaubt).

## Fertig heißt

Alle Zeilen gebaut, jede Zeile als Still angesehen (Anfang, Mitte, Ende), jeder Übergang als Bogen angesehen, `smooth.py` ohne POP außer an harten Schnitten,
`textcheck` sauber. Danach die fünf schwächsten Bilder selbst benennen und neu bauen, erst dann melden. Rückmeldung unter 300 Wörtern: was steht, was
schwach ist, Messwerte, Render-Zeit pro Frame.

## Roter Faden der Bilder (aus der Kritik an Hook und Station 1)

- **Der Haken heißt immer: „Die Maschine kann es auch.“** Nie für etwas, das du gerade tust. Eine Zeile, die einmal abgehakt ist, bleibt abgehakt.
- **Die neunte Zeile** auf deinem Blatt bricht in 1.04 ab („ich habe fast vergessen …“). Erst 3.38/3.39 löst sie als DECIDE WHAT MATTERS auf. Bis dahin
  steht dort nur ein Tintenstrich, nie ein anderer Text. Zeilen 1 bis 8: SMALL TALK, MENTAL MATH, TRANSLATE, A NEW GAME, WRITE A LETTER,
  COMFORT A CHILD, PLAN A TRIP, FOLD A TOWEL.
- **Untertitelband y > 860:** `textcheck.mjs` sieht Handschrift (`hw`) nicht. Handschrift, Figuren und Hände dort selbst prüfen. Jakobs Untertitel liegen
  zweizeilig darüber.
- Keine Überblendung mit Doppelbild zwischen zwei Szenen, keine Kulisse, die mitten im Bild endet, kein Ärmel, der in der Luft aufhört.
- Übergabe zwischen Dateien immer mit beiden Dateien prüfen (`ONLY=s1,s2`), nicht nur gegen den Platzhalter.
