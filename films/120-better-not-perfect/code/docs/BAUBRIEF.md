# Film 120 · Brief für jeden Bau-Agenten

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie kann älter sein): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md`, dein Teil von `docs/shots.md`, REGELN §13.

## Dein Teil
- Datei, Zeilen und Zeit stehen in `docs/MOTION.md` unter „Bau-Stationen“, dein Teil im Auftrag. Du schreibst nur `scenes/<deine Datei>.mjs` und `lib/<deine Datei>_teile.mjs`.
- Wow-Momente: `docs/MOTION.md`, Tabelle „Farben“. Sie bekommen den größten Maßstab, das meiste Licht und Zeit.
- Übergabe am Anfang und am Ende: Tabelle „Nähte“. Dein erstes und dein letztes Bild sehen genau so aus, wie es dort steht.
- Dein erstes Bild ist der harte Schnitt oder die Übergabe. Es ist vom ersten Einzelbild an fertig komponiert, nichts blendet ein.

## Gemeinsame Dinge: `lib/f120_teile.mjs`
Zuerst ganz lesen. Türpfosten (`pfosten`, `holz`), Bleistiftstrich (`strich`), Perle (`perle`), Sprechanlage (`anlage`, `MUSTER`, `lichtkreis`), Hausflur (`flur`, `FLUR`), Kinder (`kindF`, `kindS`), Schuhe (`schuh`, `senkel`), Löffel (`loeffel`),
Fußmatte (`matte`), Zettel (`zettel`) und alle Personen (`WHO`) gibt es genau einmal. Du benutzt sie und änderst sie nicht. Fehlt etwas, zeichnest du es in deiner eigenen `lib`-Datei und meldest es.
- `personF(ctx, x, y, h, { ...WHO.captain, t, arms: 'carry' })` · `kindF(ctx, x, y, h, { who: WHO.girl, shoes: 1 })`
- Der Flur ist ein Ort, kein Bild: Jede Szene darin bekommt eine eigene Kamera, einen eigenen Ausschnitt und Vordergrund (Treppengeländer, Mantel am Haken, Schulter). Nie zweimal dieselbe Totale.
- **Perfektes gleitet, Lebendiges wackelt:** Perle, Cyan-Licht und alles Perfekte bewegen sich ohne Beschleunigungsruck und ohne Nachschwingen. Holz, Stoff, Leute, Papier haben Gewicht, Anlauf und Nachschwingen.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Flugzeug, Kabine, Cockpit, Hangar, Startbahn, Tower (Lino 27.12.), Küche, Küchentisch, Großeltern, Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz etwas, schreibst du es in `lib/<deine Datei>_teile.mjs` und meldest es bei der Abgabe.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues.
- Tempo: im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Übergänge 0,9 bis 1,5 s, danach eine halbe Sekunde ohne neue Hauptbewegung. Schnelle Stellen in `fast` eintragen.
- Reine Zahlenlisten gehören nach `data/`.
- Übergänge stehen in `docs/MOTION.md`. Fehlende Grenzen entwirfst du selbst und trägst sie dort ein: welches Ding aus A wird welche Form in B.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als im Abschnitt „Genauigkeit“ in `docs/MOTION.md` und in `../recherche/faktencheck-v12.md`.
- Unter 250 ms je Bild in 1080p.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Erst dann Code.
2. Bauen, dann Bogen ansehen: `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Datei> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte /tmp/spruenge`. Jeden Ausschnitt ansehen, alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Umgebung (dieser Rechner hat 4 Kerne, bis zu vier Bau-Agenten arbeiten gleichzeitig)
- Ordner: `/home/user/scenario/films/120-better-not-perfect/code`. Vor jedem Aufruf: `export CLIP_FRAMES=/tmp/f120/clipframes DISABLE_SYSTEM_FONTS_LOAD=1 CHUNKS=<deine Datei>`.
- Rendern immer mit `--jobs 1`, Vorschau mit `--scale .5`. Eigene Ausgaben nach `/tmp/f120/<deine Datei>/`. Nie Programme beenden, die du nicht selbst gestartet hast.
- Bogen statt Einzelbilder ansehen, höchstens 12 Bilder je Bogen, sonst erkennst du nichts. Nach jeder Änderung nur die betroffenen Zeilen neu rendern.
- `ctx.fillRect`-Folien, Text ohne Ding darunter und Menschen im leeren Verlauf sind die häufigsten Gründe für eine schlechte Note. Prüfe jedes Bild darauf, bevor du abgibst.
- Zusatz: Mach die Bilder sichtbar besser, als es die Zeile verlangt. Lieber ein Bild mehr Tiefe und ein sprechendes Detail als eine zusätzliche Bewegung.
