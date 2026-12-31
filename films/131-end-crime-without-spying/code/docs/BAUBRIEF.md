# Film 131 · Brief für jeden Bau-Agenten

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

## Gemeinsame Dinge: `lib/f131_teile.mjs`
Zuerst ganz lesen. Kamera mit und ohne Tuch, goldenes Tuch, Sprechblase, die drei KIs mit ihren Logos (`ki()`), Haustür mit halbrundem Oberlicht, kleine Klinke, Gummistiefel, Schachtel, Mappe, Werkstattzettel und alle Personen (`WHO`) gibt es genau einmal. Du benutzt sie und änderst sie nicht. Fehlt etwas, zeichnest du es in deiner eigenen `lib`-Datei und meldest es.
- Die Straße ist ein Ort, kein Bild: Jede Szene darin bekommt eine eigene Kamera, einen eigenen Ausschnitt und Vordergrund. Die Totale mit der großen Kamera gibt es nur an den vier Stellen des Leitbilds.
- **Was zusieht, gleitet. Was hilft, hat Hände:** Cyan-Licht bewegt sich ohne Anlauf und ohne Nachschwingen. Tuch, Papier, Türen und Leute haben Gewicht.
- **Würde:** Es geht um echte Opfer. Keine Gewalt, keine verletzten Menschen, kein Kind in Gefahr, kein Gruselbild. Bei 4.16, 5.21 bis 5.23, 5.34, 6.22 und 7.23 ist das Bild fast still.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Flugzeug, Kabine, Cockpit, Hangar, Startbahn, Tower (Lino 27.12.), Küchentisch, Bäckerei, Kaffeetasse, Großeltern, Gewalt, Waffe außer als Schatten (2.35), Kind in Gefahr, Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Porträts, Logos (Ausnahme: die drei KIs, nur über `ki()`).
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz etwas, schreibst du es in `lib/<deine Datei>_teile.mjs` und meldest es bei der Abgabe.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues.
- Tempo: im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Übergänge 0,9 bis 1,5 s, danach eine halbe Sekunde ohne neue Hauptbewegung. Schnelle Stellen in `fast` eintragen.
- Reine Zahlenlisten gehören nach `data/`.
- Übergänge stehen in `docs/MOTION.md`. Fehlende Grenzen entwirfst du selbst und trägst sie dort ein: welches Ding aus A wird welche Form in B.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als im Abschnitt „Genauigkeit“ in `docs/MOTION.md` und in `docs/AUSWERTUNG.md`.
- Unter 250 ms je Bild in 1080p.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Erst dann Code.
2. Bauen, dann Bogen ansehen: `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Datei> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte /tmp/spruenge`. Jeden Ausschnitt ansehen, alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Umgebung (dieser Rechner hat 4 Kerne, höchstens zwei Bau-Agenten arbeiten gleichzeitig)
- Ordner: `/home/user/scenario/films/131-end-crime-without-spying/code`. Vor jedem Aufruf: `export CLIP_FRAMES=/tmp/f131/clipframes DISABLE_SYSTEM_FONTS_LOAD=1 CHUNKS=<deine Datei>`.
- Rendern immer mit `--jobs 1`, Vorschau mit `--scale .5`. Eigene Ausgaben nach `/tmp/f131/<deine Datei>/`. Nie Programme beenden, die du nicht selbst gestartet hast.
- Bogen statt Einzelbilder ansehen, höchstens 12 Bilder je Bogen, sonst erkennst du nichts. Nach jeder Änderung nur die betroffenen Zeilen neu rendern.
- `ctx.fillRect`-Folien, Text ohne Ding darunter und Menschen im leeren Verlauf sind die häufigsten Gründe für eine schlechte Note. Prüfe jedes Bild darauf, bevor du abgibst.
- Zusatz: Mach die Bilder sichtbar besser, als es die Zeile verlangt. Lieber ein Bild mehr Tiefe und ein sprechendes Detail als eine zusätzliche Bewegung.

## Lehren aus der Kritik am Hook (30.12., gelten von Anfang an)
- **Rechenzeit:** `before()` und `after()` nie ineinander aufrufen, beide malen auf dieselbe Seite. Das eine Bild vorher auf eine eigene Leinwand legen. In `sh()` keine Mischfarbe, die sich je Bild ändert: feste Farben, per Deckkraft gemischt. Stehende Kulissen, ruhige Hände und Figuren einmal malen und wiederverwenden (`standbild` in `lib/hook_teile.mjs`, darfst du importieren). Was außerhalb des Bildes liegt, nicht malen. Miss mindestens 20 Stellen in 1080p, auch mitten in Übergängen.
- **Figuren** nur als Ganzes blenden, sonst scheinen die Beine durch. Schatten mit `wurf` (`lib/hook_teile.mjs`), nie Ovale oder Parallelogramme.
- **Übergänge:** verwandeln über gleiche Umrisse statt überblenden. Nie zwei Tücher, zwei Straßen oder zwei Schriftzüge zugleich. `weich` bei Zooms auf 0,03 bis 0,05.
- Nichts verdeckt das Bild länger als etwa eine Sekunde. Bodenschrift flach und gerade halten. Masten, Schilder und Leitern brauchen einen Fuß oder sind angeschnitten, keine losen Enden.
- Bei Figuren über die Schulter passen Kopf, Schulter und Hand in der Größe zusammen: eine Person, nicht zwei.
- Das Korn hat überall dieselbe Größe, auch auf kleinen und stark vergrößerten Dingen.
- **Aus der Kritik an Station 1 und 2:** keine liegenden Körper, auch nicht winzig, und keine lächelnden Maskottchen. Figuren und Hände weglassen (`ohne()`), bevor ein Bild kippt, zerschnitten oder überblendet wird, und als Ganzes hinausführen. Nichts füllt das Bild einfarbig, ein Rand bleibt sichtbar. `morph` nur bei gleichem Startpunkt und Drehsinn, sonst `passend()` aus `lib/s1_teile.mjs`. Den Ausgangspunkt einer Verwandlung einfrieren, wenn er an etwas Bewegtem hängt. Täter nie über `crowd()` würfeln, keine Klischees. Verdeckte KIs brauchen ihren Namen.
- **Helligkeit und Bewegung:** Station 1 bis 4 sind zu hell (92 bis 104, Soll 79 bis 90) und im Median zu ruhig (0,48 bis 0,71, Soll 0,8 bis 1,8). Große helle Flächen eine Stufe dunkler anlegen, das Licht enger halten, und in jeder stehenden Szene lebt etwas Großes langsam weiter: Kamerafahrt, Licht, Stoff, Wetter.
- **Zahlenkurven** nie aus dem Gedächtnis. Fehlt die Reihe in `docs/`, das Bild ohne Datenverlauf lösen und melden.
- **Aus der Kritik an Station 3 und 4:** Überblenden nur ohne Leute und Text, sonst eine wandernde Kante (Band, Tuch, Hausecke, Schneewehe). Eine Öffnung schneidet Leuten den Kopf ab: zuerst den Boden öffnen, dann die Leute auftreten lassen. Der Name in `ohne()` muss in beiden Bildern gelten, sonst steht die Figur doppelt da. Farbregeln gelten auch für Ärmel und fremde Hände. Was eine Hand hält, mit `aim()` an die Fingerspitze binden. Runde, umwickelte Formen groß ansehen, bevor sie neben einem heiklen Thema stehen. Kein negatives `lead`. Nähte immer mit beiden Stationen rendern (`CHUNKS=s6,s7`).
- **Aus der Kritik an Station 5 und 6:** Zwei Wörter nie überblenden, das alte muss weg sein, bevor das neue kommt. Ein Lichtpunkt auf einer Landkarte ist eine Ortsangabe: ungenannte Orte als Modell neben die Karte. Ein Etikett behauptet nie mehr als der Satz. Was am Ende einer Verwandlung schon liegt, legt die Szene nicht noch einmal hin. Bei der Fahrt durch eine Öffnung passt die Figur die ganze Zeit hinein. Kein Bett im dunklen Zimmer beim Thema Kinder.
- **Aus der Kritik an Station 7 und 8:** Leere Körperumrisse nie allein zeigen, sofort ausmalen. Menschen von hinten, die ins Licht gehen, lesen sich als Verstorbene. Bedrohung über leere Dinge erzählen (Mantel, Tür, Licht), nie über Schatten beim Kind. Eine Kiste neben „killings“ wird ein Sarg.
