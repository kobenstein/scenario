# Film #130 · Brief für jeden Bau-Agenten

<!-- Vorlage nach dem Brief von Film #123. {…} ausfüllen, der Rest gilt für jeden Film. Aufruf jedes Agenten mit den Parametern model "opus" und effort "high". -->

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie kann älter sein): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md`, dein Teil von `docs/shots.md`, REGELN §13.

## Dein Teil
- Steht im Auftrag. Die Aufteilung, die Dateien und die Wow-Momente stehen in `docs/MOTION.md` unter „Bau-Stationen“.
- Sätze werden über ihren Text gefunden, die Nummern in `docs/shots.md` können sich noch verschieben, wenn Interview-Clips dazukommen. Darum bekommt jede Szene ihre Zeilennummer aus dem Satz: `const R = zeilen(T)` aus `lib/zeichen.mjs`, dann `id: R('Think of a bathtub')`. Nie eine Nummer von Hand eintragen, auch nicht in `s.r(...)`.
- Übergabe am Anfang und am Ende: Tabelle „Nähte“ in `docs/MOTION.md`. Dein erstes und dein letztes Bild sehen genau so aus, wie es dort steht.
- Gemeinsame Bauteile (`lib/zeichen.mjs`, `lib/wanne.mjs`, `lib/plan.mjs`, `lib/brief.mjs`) benutzen, nicht nachbauen.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz etwas, schreibst du es in `lib/<station>_teile.mjs` und meldest es bei der Abgabe.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues.
- Tempo: im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Übergänge 0,9 bis 1,5 s, danach eine halbe Sekunde ohne neue Hauptbewegung. Schnelle Stellen in `fast` eintragen.
- Reine Zahlenlisten gehören nach `data/`.
- Übergänge stehen in `docs/MOTION.md`. Fehlende Grenzen entwirfst du selbst und trägst sie dort ein: welches Ding aus A wird welche Form in B.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als im Faktencheck: `skript/faktencheck-v10.md`.
- Unter 250 ms je Bild in 1080p.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Erst dann Code.
2. Bauen, dann Bogen ansehen: `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<station> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte /tmp/spruenge`. Jeden Ausschnitt ansehen, alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

Nie `pkill`, nie Dateien anderer Agenten ändern, Vorschauen und Bögen nach `/tmp/f130-<station>/`. Höchstens zwei Render-Prozesse gleichzeitig.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Clips und die drei KIs
- **Echte Clips** (Zeilen mit Typ C) baut niemand, sie stehen in `film.mjs`. Der Satz davor endet mit einem 16:9-Rahmen, der zu seinem Bild gehört, und `out: openInto([x, y, breite])`. Der Satz danach nennt mit `screen: [x, y, breite]`, wo der Clip sich hineinschließt.
- **KIs:** Lino hat Männchen mit dem Logo als Kopf gewählt, das Bauteil kommt aus #129 und wird später eingesetzt. Plane darum Platz für eine stehende oder sitzende Figur (etwa 260 px breit, 420 px hoch). Zeichne sie nur über `maschine()` aus `lib/zeichen.mjs`, in einem ruhigen Feld von mindestens 260 × 260 px, und baue keine Geschichte, die nur mit runden Scheiben geht. Diese Bilder meldest du bei der Abgabe, sie werden später nachgezogen.
- Tabu im Bild: Küchentisch, Esstisch, Kaffee, Tee, Bäckerei, Zettel am Kühlschrank, Großeltern mit Enkeln.
