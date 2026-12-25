# Film 118 · Brief für jeden Bau-Agenten

Dein Auftrag (Station, Zeilen, Dateien, Übergaben) steht im Aufruf. Hier steht, was für alle gilt. Arbeitsordner: `films/118-agi-explained/code`.

## Zuerst laden und lesen
1. Skills, volle Texte: `regeln/skills/scenario-motion/SKILL.md` (Kanalstil, gilt bei Widerspruch), `regeln/skills/motion-director-gates/SKILL.md`, `regeln/skills/fluid-motion-design/SKILL.md`,
   `regeln/skills/world-class-motion-design/SKILL.md`. Gebaut wird immer in Canvas 2D mit dem Bausatz.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md`, `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht,
   Schatten, Form, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz, deine Zeilen in `docs/shots.md`, `regeln/REGELN.md` §13, und zu jeder Zahl die Quelle in `/home/user/f118/v3/quellen-v3.md`.
5. Kopf von `lib/f118_kit.mjs` (Bauteile dieses Films) und das Bauteile-Blatt: `node tools/kitsheet.mjs /tmp/f118/kitsheet.jpg`.
6. In `docs/motion-kritik.md` den Abschnitt deiner Station, soweit deine Bilder bleiben.

## Maßstab

Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen. Jedes Standbild ist ein Plakat, das man aufhängen würde.

**Reihenfolge für jedes Bild:** erst das Licht (eine Quelle, am besten ein Ding aus der Geschichte), dann der Maßstab (etwas riesig, etwas winzig, mindestens drei Ebenen, vorn gern etwas
Dunkles direkt vor der Linse), dann die Form (helle und dunkle Seite als Korn, sie steht auf etwas), zuletzt die Schrift, und die steht immer auf einem Ding: Wand, Schild, Papier, Boden.

**Die drei Fehler der ersten Fassung, die nicht wiederkommen dürfen:**
1. Ein kleines Ding in der Mitte eines leeren Verlaufs. Fülle das Bild mit einem Ort, schneide Großes an, geh näher heran oder viel weiter weg.
2. Listen und Zahlen, die wie Folien aussehen. Eine Liste ist Papier auf einem Tisch, Land, eine Tafel, eine Wand, schräg gesehen und beleuchtet.
3. Überall gleich helles Licht. Es gibt eine Quelle mit einer Richtung, und die meisten Flächen liegen im Schatten.

**Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, gleiche Aufteilung zweimal hintereinander, fliegende Punkte als Träger, Gesichter, Rot, Logos, Flaggen, Porträts,
Roboterköpfe, Gehirne, dazu die abgenutzten Dinge aus MOTION.md.

## Freiheit und Grenzen

Die Bildliste ist geplant, nicht heilig. Findest du ein Bild, das denselben Satz ohne Ton besser sagt und niemandem gehört, baust du es und änderst die Zeile in `docs/pictures.tsv`
(vier Spalten: Zeile, Typ, Bild, Marke; danach `python3 tools/shots118.py .`). Nicht verändern: den Text, die Zeiten, die Fakten, die Fäden, die Übergaben zu anderen Stationen, den Wow-Moment.
Mehrere Sätze am selben Ort sind gut, wenn die Kamera oder das Licht für jeden Satz etwas Neues zeigt.

## Technik
- Canvas 2D mit dem gemeinsamen Bausatz: `import { … } from '../../../../bausatz/index.mjs'`, dazu `import * as K from '../lib/f118_kit.mjs'`. Keine eigene Engine, kein 3D, keine Zeile aus
  anderen Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht installieren. Bausatz und Film-Kit nicht ändern, Fehlendes in deine eigene Datei schreiben und melden.
- **Flächen, Licht und Schatten aus dem Bausatz:** `plate` (Wand, Boden, Himmel, Papier, aus dem Licht gerechnet), `form` mit `sh`/`orb`, `halo`, `castShadow`, `stage` (Kamera in Metern),
  `layer` (Tiefe), `soft` (unscharfer Vordergrund), `words`/`spoken` (Schrift im Takt der Stimme), `morph` (Umriss A wird Umriss B).
- **Menschen, Hände, Papier, Haken, Uhr, Telefon, Stift, Flur, Maschine, Leitbild aus dem Film-Kit** (`K.du`, `K.person`, `K.hand`, `K.paper`, `K.check`, `K.machine` …). Nur diese Figuren, nicht
  `personF`/`personS`, damit alle im ganzen Film gleich aussehen. Eine Haut für dich: `K.SKIN.you`. Niemand wird gequetscht oder halb durchsichtig.
- Reine Funktion von `t`: kein `Math.random`, kein `Date`, `prng(zahl)` nutzen. `ctx.globalAlpha` nur multiplizieren. Kein `setTransform`. Den Grund über den Rahmen hinaus malen, die Kamera atmet.
- Zeiten nur über Zeilen und Wörter: `s.r('2.14')`, `s.w('checkmark')`, `s.we('…')` oder die Helfer der Datei. Nie feste Sekunden. Akzente höchstens zwei Bilder neben ihrem Wort.
- Teure Flächen einmal malen (`memo`, `plate`, `art`, `soft`, `K.plate`). Schlüssel müssen im ganzen Film eindeutig sein: mit der Zeilennummer beginnen. **Unter 250 ms je Bild in 1080p**, das
  gilt auch für das erste Bild einer Szene nach dem Aufwärmen.
- Farben, die sich mit der Zeit ändern, in Stufen: `Math.round(u * 16) / 16`.
- Schrift: Zahlen, Zitate, Titel ab 64 px in Instrument Serif, Beschriftung ab 26 px in Inter, 54 px Abstand zum Rand. **Unter `y = 885` keine Schrift und nichts Wichtiges**, dort stehen die
  Untertitel (zweizeilig). Helles Papier dort abdunkeln. Kernwörter und Zahlen stehen mindestens 1 s frei, keine Hand liegt davor.
- Nur deine eigenen Dateien ändern: `scenes/sN.mjs`, `lib/f118_sN.mjs`, deine Zeilen in `docs/pictures.tsv`. Code, den dein Umbau überflüssig macht, löschst du.
- Nichts einchecken, pushen, veröffentlichen, nichts ins Netz schreiben, keine weiteren Agenten starten.

## Übergänge

`out: { k: 'fn', lead: .4, dur: 1.3, fn(ctx, u, before, after, t, s) {…} }`. Bei `u = 0` steht genau das alte Bild, bei `u = 1` genau das neue. Ein Ding aus A **ist** ein Ding in B, an derselben
Stelle, 1,2 bis 1,5 s, Landung auf dem Wort. Keine Überblendung mit Doppelbild, kein leeres Bild dazwischen, kein aufgeschobenes Fenster mit sichtbarer Kante, keine Kulisse, die mitten im Bild
endet. Harte Schnitte nur an Werbepausen (`T.MR(i)`) und bei Clips. Die Karte in MOTION.md sagt, was sich verwandelt. Oft ist die beste Lösung keine Verwandlung, sondern **eine Kamerafahrt am
selben Ort**: Dann ist es eine einzige Szene mit mehreren Beats.

Vor einem Clip: Bei 1.11, 1.15, 2.11 und 3.10 steht der Weg hinein und heraus schon (harter Schnitt, die Namenskarte liegt da, wo die Bauchbinde kommt). Nur anpassen, wenn dein Bild sich ändert.

## Befehle

```bash
cd /home/user/scenario/films/118-agi-explained/code      # vor jedem Befehl, der Ordner springt zurück
export CLIP_FRAMES=/tmp/f118/clipframes
export CHUNKS=s1                                         # nur deine Datei, mit --jobs immer setzen
node ../../../bausatz/render.mjs --snap 1.01,1.02,1.03 --scale .4 --dir /tmp/f118/s1/a --sheet /tmp/f118/s1/a.jpg --cols 3     # Zeilen oder Sekunden
node ../../../bausatz/render.mjs --snap 60.0,60.1,60.2,60.3 --scale .3 --dir /tmp/f118/s1/u --sheet /tmp/f118/s1/u.jpg          # Übergang als Streifen, 12 Bilder
node --expose-gc ../../../bausatz/pruefen.mjs --from 43 --to 80                                                                 # KANTE, LEER, SCHRIFT, WORT
node --expose-gc ../../../bausatz/render.mjs --out /tmp/f118/s1/v.mp4 --scale .5 --jobs 1 --from 43 --to 80                     # Vorschau
python3 ../../../bausatz/pruefen.py /tmp/f118/s1/v.mp4 --start 43                                                               # SPRUNG, BLITZ, Bewegung, Helligkeit
```

Eine Zeile in `--snap` zeigt die Mitte des Satzes. Für Anfang und Ende Sekunden angeben. Übergänge zur Nachbarstation mit beiden Dateien prüfen (`CHUNKS=s1,s2`).
**Es laufen zwei Agenten auf vier Kernen:** höchstens zwei Prozesse gleichzeitig, `--jobs 1`, Befehle über 100 s in Stücke teilen. Bögen ansehen statt Einzelbilder, bei Zweifel ein großes Einzelbild.
`pruefen.mjs` immer in Stücken von höchstens 20 s Film laufen lassen (`node --max-old-space-size=3000 --expose-gc …`), sonst geht der Speicher aus (Abbruch mit 137).
Eigene Prüfbilder nur unter `/tmp/f118/sN/`. Prozesse anderer nicht beenden.

## Ablauf
1. Drei Zeilen je Bild vorab, in `/tmp/f118/sN/plan.md`: Wo ist das Licht? Was ist riesig, was winzig, was steht vorn? Was sieht man ohne Ton? Erst dann Code.
2. **Ort für Ort bauen**, nicht Zeile für Zeile. Nach jedem Ort Bogen ansehen und sofort verbessern. Zuerst die ganz neuen Bilder, dann die neu komponierten, zuletzt die, die bleiben.
3. Nach jedem fertigen Ort die Datei lauffähig speichern, damit nichts verloren geht, wenn du unterbrochen wirst.
4. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab, Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern.
5. Alle Übergänge als Streifen ansehen. `pruefen.mjs`, Vorschau, `pruefen.py`. Alle Funde beheben. Zielwerte von #123: Bewegung im Mittel 0,8 bis 1,8, obere zehn Prozent 4 bis 8,
   Stillstand 0,3 bis 2,7 %, Helligkeit im Mittel 79 bis 90, kein Sprung, kein Blitz.
6. Die fünf schwächsten Bilder selbst benennen und neu bauen. Dann erst abgeben.

**Abgabe, unter 350 Wörtern:** was steht, Pfad von Bogen und Vorschau, Messwerte, ms je Bild, bekannte Schwächen, geänderte Zeilen der Bildliste, neue starke Bilder für die Motivliste, was in den
Bausatz gehört. Keine Selbstbenotung, das macht der Kritiker.

## Tempo (Jakob, 24.12.2026: „vielleicht minimal zu schnell“, „sonst war die Animation top, also auch nicht zu viel verändern“)
- Sätze unter etwa 2,3 s (Marke B in der Bildliste) sind ein Beat im laufenden Bild, kein neuer Ort und keine neue Kamera.
- Fahrten und Übergänge dauern 1,2 bis 1,5 s und landen weich. Nach der Landung mindestens 0,8 s, in denen man das Bild lesen kann.
- Pro Moment bewegt sich eine Sache deutlich, der Rest nur leise. Zwei große Bewegungen gleichzeitig sind fast immer eine zu viel.
- Was schon ruhig ist, bleibt, wie es ist. Beruhigt wird nur, was beim Ansehen in echter Geschwindigkeit hektisch wirkt.

## Lehren aus den ersten Runden dieses Films
- Der Haken heißt „Die Maschine kann es auch“. Für das, was **du** tust, geht im Kasten warmes Licht an, ohne Haken.
- Was golden abgehakt ist, bleibt golden. Die neunte Zeile bleibt bis 3.38 ein abgerissener Tintenstrich.
- Hände kommen von unten oder von der Seite, der Ballen bleibt unter der Zeile. Ärmel reichen immer bis über den Bildrand. Ein gelber Ärmel gehört immer dir.
- Figuren stehen und gehen aufrecht, auf sichtbarem Boden, mit Schatten. Wer springt, holt Schwung und landet.
- Nicht achtmal geht jemand von links nach rechts. Richtung, Entfernung und Blickhöhe wechseln.
- Namenskarten verdecken weder Beine noch Dinge. Tafeln und Papier brauchen eine Kante, einen Schatten und einen Ort.
- Nach einem starken Bild 0,8 s Ruhe, bevor der nächste Übergang beginnt.
- `createPattern(ImageData)` verliert Bildpunkte, wenn aufgeräumt wird: über eine Leinwand gehen. Unbekannte Schriftstärken werden stillschweigend ignoriert.
- `K.speckR` mit innerem Radius größer als dem äußeren füllt ein Quadrat: nur in einer Maske benutzen.
- **`shadowBlur` beachtet `globalAlpha` nicht richtig:** Ein Leuchten, das ein- oder ausgeblendet wird, springt, auch bei `type(…, { glow })`. Die Farbe des Schattens selbst mit der Wurzel aus der Deckkraft
  abschwächen, wie `haze()` in `lib/f118_s4.mjs`.
- `sh()` lässt am Rand der vollen Fläche eine 1 Pixel dünne dunkle Linie stehen, auf großen ruhigen Flächen sieht sie aus wie ein Kratzer. Abhilfe: `speck` in `lib/f118_s4.mjs`.
- Etwas Großes, das zum ersten Mal gemalt wird, kostet einmal viel Zeit. Einmal malen (`plate`), einmal lesen (`settle` in `lib/f118_s4.mjs`), dann ist jedes weitere Bild schnell.
- Übernehmen heißt hier: diese Funktion selbst in die eigene Datei schreiben, nicht aus der Datei einer anderen Station importieren. Ausnahme sind die Übergaben, die im Auftrag stehen.
