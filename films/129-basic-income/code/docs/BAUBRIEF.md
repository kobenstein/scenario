# Film 129 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"`. Deine Station steht im Aufruf und unten unter „Die Stationen“.

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie kann älter sein): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz (Leitbild, feste Zeichen, Mäntel, Farbwelt, Nähte, Genauigkeit) und deinen Teil von `docs/shots.md`. REGELN §13.
5. `lib/signs.mjs` (Kommentar über jeder Funktion): die festen Zeichen dieses Films, fertig gezeichnet. Benutze sie, zeichne sie nicht neu.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Porträts, Logos (einzige Ausnahme: die drei KI-Figuren `aiFigure`).
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.
- **Daran sind andere Filme hängen geblieben:** ein Bild, das nur aus Dingen auf einem Verlauf besteht · drei Bilder hintereinander mit dem Ding in der Mitte · Figuren, die schweben oder deren Hände neben dem Gegenstand greifen · eine Wand ohne Material · Übergänge, die am Ende um ein paar Pixel springen · ein großer Moment, der nach einer halben Sekunde vorbei ist.

Die Bildliste sagt, **was** zu sehen ist. Aufteilung, Blickwinkel, Tiefe und Vordergrund komponierst du. Findest du für einen Satz ein klareres Bild aus derselben Welt, nimm es, prüfe es gegen `films/MOTIVE.md`
und melde die Zeile bei der Abgabe. `docs/pictures.tsv` ändert nur die Hauptsitzung.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: aus `scenes/` und `lib/` heraus `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz oder in `lib/signs.mjs` etwas, schreibst du es in `lib/<deine Datei>_parts.mjs` und meldest es bei der Abgabe.
- Code und Kommentare auf Englisch, knapp, wie in `bausatz/`: sprechende Namen, eine Funktion je Ding, Angaben als Kommentar darüber. Keine Reste, keine auskommentierten Versuche.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues.
- Übergänge stehen in der Bildliste hinter ⇐: welches Ding aus A wird welche Form in B. Baue sie als `out: { k: 'fn', … }`, 1,2 bis 1,5 s, Landung auf dem Wort. Kommt zwischen zwei kurzen Sätzen keine Zeit dafür zusammen, darf es auch 0,8 s dauern, aber nie ein harter Schnitt sein.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als unter „Genauigkeit“ in `docs/MOTION.md`.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts unter `y = 885`.
- Unter 250 ms je Bild in 1080p.
- Echte Clips brauchen ihre Einzelbilder: vor jedem Aufruf `export CLIP_FRAMES=/tmp/claude-0/f129/clipframes`. Bis die Clips da sind, steht dort „frames missing“, das ist in Ordnung.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten, nichts unter `/mnt/project-files` ändern. Arbeitsbilder nach `/tmp/claude-0/f129/<station>/`.
- Befehle kürzer als neun Minuten halten, lange Vorschauen in Stücken rendern.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Dazu der Blickwinkel, damit er nicht zweimal hintereinander gleich ist. Erst dann Code.
2. Bauen, dann Bogen ansehen (aus `code/`): `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/claude-0/f129/<station>/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`. Einzelne Bilder auch in voller Größe ansehen.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Dateien> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start …`. Alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, geänderte Bilder mit Zeile, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Gelernt an Station A
- Großes helles Blatt: `dusk(ctx, x, y, r, a)` aus `lib/signs/base.mjs` legt Dämmerung um den Lichtkreis. Mittlere Helligkeit 79 bis 90.
- `dive` und `comeOut` brauchen ein `rect`, das die ganze Form bedeckt, auch in der Höhe. Sonst ragt das neue Bild eckig heraus.
- Ein Ding, das ins nächste Bild mitreist, zeichnet nur der Übergang, beide Bilder lassen es so lange weg (`alongWith` in `lib/s1_bill.mjs`).
- `push()` schiebt Text unter y 885: Zielpunkt tief legen, danach `pruefen.mjs`.
- Nichts ist von einem Bild zum nächsten in voller Größe da. Es wächst, klappt auf oder kommt herein.
- Zahlen nur, wenn der Satz sie sagt. Gestrichelt heißt „fehlt“. Ein gerissenes Loch gibt es nur in 1.12.
- Die Kritik fand vor allem zu wenig Bewegung (Median unter 0,8), frontale, symmetrische Bilder hintereinander und Hände, die neben dem Ding greifen.
- `pruefen.mjs` nur in Stücken von rund 30 s laufen lassen (Speicher), höchstens zwei Prozesse gleichzeitig.

## Gelernt an B, D und E
- Fertige Hilfen, bitte importieren statt neu schreiben: `lib/s4_parts.mjs` (`filmed`/`track` Kamera, `masked` Ausschnitt über eigene Ebene, `sleeveArm`, `handOver`, `barsWander`), `lib/s2_parts.mjs` (`above`, `morning`), `lib/s2_ways.mjs` (`through`/`outOf`), `lib/s3b_parts.mjs` (`live`, `onWall`, `along`, `extra`, `roundIt`), `boothFigure` in `lib/signs/booths.mjs`.
- E hat Bewegung 1,19 im Median erreicht, weil jede Einstellung mit `filmed` eine langsame, durchgehende Kamerafahrt hat. D blieb bei 0,57 ohne sie.
- `hand()` mit `elbow` und `pitch: 0` kann flackern, `pitch: 2` behebt es.
- Viele kleine Leute einmal malen (`extra`), nicht in jedem Bild neu. `clip()` über viele Formen ist langsam, `masked` nicht.
- Köpfe und Schriften nie am Rand anschneiden, auch nicht für eine halbe Sekunde.

## Die Stationen
Tabelle „Bau-Stationen“ und „Nähte“ in `docs/MOTION.md`. Dazu gilt:

- **Eigene Chunk-Dateien** stehen in `film.mjs` schon eingetragen. Was noch fehlt, überspringt `CHUNKS=<deine Dateien>`.
- **Station A** zeichnet zuerst `lib/signs.mjs`: der Scheck mit hängenden Schollen, der goldene Boden (Draufsicht, Augenhöhe, von der Kante, mit Säulen, mit Loch, mit fehlenden Dielen), das Klemmbrett, die drei Kabinen mit ihren Maschinen, Umschlag, Topf, Glastür, Duschtür, Tasse. Jede Funktion mit Angaben für Licht, Zustand und Größe, damit alle anderen Stationen sie nur noch aufrufen. Dazu ein Bogen aller Zeichen `docs/zeichen.jpg` (unter 1 MB).
- **Bildliste:** Über 500 Sätze, darum viele Beats. Ein N ist eine neue Komposition, B ein Vorgang darin. Lieber ein starkes Bild mit drei klaren Vorgängen als drei schwache.
- **Clips:** Die Zeile davor öffnet mit `openInto(rechteck)`, die danach nennt `screen`. C3 = 3.21, C2 = 3.73, C1 = 3.93.
- **3.02 und 3.03** sind echte Aufnahmen (Clip G1, bildfüllend, unter der Stimme, kommt aus `film.mjs`). Station C zeichnet dafür nichts: 3.01 öffnet mit `openInto`, 3.04 nennt `screen`.
