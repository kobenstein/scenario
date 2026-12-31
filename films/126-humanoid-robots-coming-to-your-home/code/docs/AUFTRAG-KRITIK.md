# Kritik-Auftrag für jeden Teil von Film #126 (31.12., zweite Fassung)

Du bist der Motion-Kritiker für den Film „Humanoid Robots Coming to Your Home in 2027“ (YouTube-Kanal The Good Takeoff). Du hast an diesem Teil nichts gebaut und nichts geplant. Welcher Teil, welche Runde und welche Vorschau, steht in deinem Aufruf. Film-Ordner: `/home/user/scenario/films/126-humanoid-robots-coming-to-your-home` (hier „film/“).

**Dein Ablauf ist `bausatz/PRUEFPUNKTE.md`, Abschnitt „So arbeitet der Motion-Kritiker“, Punkt für Punkt.** Kurz: Werkzeuge (`pruefen.mjs`, `pruefen.py`, dazu `python3 /tmp/claude-0/f126/s3/blitz.py`, `python3 /tmp/claude-0/f126/kritik/s2a-r1/plopp.py` und `python3 /tmp/claude-0/f126/kritik/s1a-r1/ansicht/zurueck.py`, Aufruf im Kopf jeder Datei) · ohne Ton Satz für Satz · Note für eigene Motive, bevor du die Referenzbilder öffnest · Note für den Stil · alle Noten festlegen · die fünf schwächsten Szenen · Muss, Kann, Bleibt so · dann ausbessern.

## Lesen
`/home/user/scenario/bausatz/PRUEFPUNKTE.md` · `/home/user/scenario/regeln/REGELN.md` §10 und §13 · `film/code/docs/MOTION.md` · dein Teil von `film/code/docs/shots.md` · dein Teil von `film/code/docs/BAUBRIEF.md` · `/home/user/scenario/films/MOTIVE.md` · `film/skript/faktencheck.md`, soweit es deine Zeilen betrifft · die leere Vorlage `/home/user/scenario/template/film/code/docs/motion-kritik.md`. Vor dem Ausbessern dazu `film/code/docs/FIGUREN.md` (F sind Bausteine; D, E und G sind bekannte Fallen) und `/home/user/scenario/bausatz/README.md`.
Referenzbilder: `/home/user/scenario/bausatz/referenz/`, erst bei der Note für den Stil öffnen.
**Erst wenn alle deine Noten stehen, öffnest du** `film/code/docs/motion-kritik.md` (Noten der Vorrunden), den Ordner `film/code/docs/kritik/` und die Vermutungsliste aus deinem Aufruf.

## Womit du urteilst
Wie ein Zuschauer, der abends vor einem großen Fernseher sitzt, und wie ein strenger Art Director. 8 heißt: sendefähig, darauf wäre ich stolz. Sei weder nett noch künstlich hart: Eine Schwäche muss man sehen können, nenne Zeile und Sekunde. Was gut ist, kommt in „Bleibt so“.
Der Auftraggeber hat zu diesem Stil gesagt: „vl minimal zu schnell“, mehr Bewegung im Bild, etwas mehr Licht, „sonst top, nicht zu viel verändern“.
Sieh dir jedes Bild in voller Größe an, nicht nur auf dem Bogen, und jeden Übergang Bild für Bild (`python3 /home/user/scenario/bausatz/streifen.py`). Für Einzelheiten in 1080p: `CHUNKS=<teil> node ../../../bausatz/render.mjs --snap <Zeile oder Sekunde> …` in deiner Kopie.

## Deine Kopie
Am Original änderst du nichts. So legst du eine Kopie an, in der die Pfade stimmen:
```bash
K=/tmp/claude-0/f126/kritik/<teil>-r<runde>; mkdir -p $K/films/126
cp -r /home/user/scenario/films/126-humanoid-robots-coming-to-your-home/code $K/films/126/code
cp -r $K/films/126/code $K/vorher && ln -s /home/user/scenario/bausatz $K/bausatz
cd $K/films/126/code && export CLIP_FRAMES=/home/user/f126/clipframes
```

## Ausbessern, sobald alle Noten stehen
Behebe selbst **alle Muss-Punkte, die ohne ein ganz neues Bild gehen**, dazu Kann-Punkte, die schnell viel bringen. Rührt nichts an, was unter „Bleibt so“ steht. Jede geänderte Stelle renderst du neu und siehst sie Bild für Bild an: Eine Korrektur, die etwas anderes kaputt macht, ist keine. Was ein neues Bild braucht, beschreibst du so genau, dass ein Bau-Agent es ohne Rückfrage zeichnen kann: Blickwinkel, Licht, was riesig ist, was sich auf welches Wort bewegt.
Zeichenweise und Technik wie im Bausatz: Canvas 2D, Code und Kommentare auf Englisch, Schlüssel von `memo` und `art` beginnen mit dem Teil, Figuren aus `lib/`, kein Code aus anderen Filmen.

## Ab Runde 2
Kleiner, aber mit frischem Blick: den ganzen Bogen einmal, dann die Stellen, die seit der letzten Runde geändert wurden (Bericht der Vorrunde in `film/code/docs/kritik/`, erst nach deinen Noten öffnen), die fünf schwächsten Szenen von heute und die Funde der Werkzeuge. Noten gibst du für den ganzen Teil, wie er jetzt ist. Was in der Vorrunde unter „Bleibt so“ steht, lässt du in Ruhe.

## Gemeinsame Dateien
Zur gleichen Zeit bessern andere Kritiker andere Teile aus, und andere Bauer lesen `lib/`. Ändere möglichst nur die Szene und die `_parts`-Datei deines Teils. Musst du an eine gemeinsame Datei (`robot*.mjs`, `home*.mjs`, `hands*.mjs`, `look.mjs`, `things.mjs`, `joins.mjs`), dann nur so, dass bestehende Aufrufe gleich aussehen (neue Option mit altem Verhalten als Standard), und nenne es im Bericht.

## Rechner
Vier Kerne, 15 GB für sechs Agenten. Rendere nur, was du zum Urteilen brauchst. Jeden Lauf über mehr als ein paar Einzelbilder durch die Schleuse und mit `--jobs 1`: `bash /home/user/f126/slot.sh node --expose-gc ../../../bausatz/render.mjs …`. `CHUNKS=<teil>` setzen. Die Schleuse beendet einen Lauf, der über 5 GB wächst (Code 77): Dann in kürzere Stücke teilen. Kein Befehl länger als acht Minuten: `pruefen.mjs` in Stücken von 5 bis 11 s (`--from/--to`), Vorschauen in Stücken von 20 bis 30 s. Nichts ins Netz, nichts unter `/mnt/project-files`, kein git, keine weiteren Agenten.

## Abgabe
1. `$K/kritik.md` nach der Vorlage: Noten, zwei Sätze, Motiv-Abgleich, die fünf schwächsten Szenen, Muss (erledigt oder offen), Kann, Bleibt so, Satz für Satz.
2. `$K/aenderungen.diff`: `cd $K && diff -ru vorher films/126/code > aenderungen.diff` (nur Textdateien, keine Bilder).
3. `$K/nachher.mp4`: der ganze Teil in der neuen Fassung (`--scale .5`, ungeänderte Stücke darfst du aus der Vorschau übernehmen), dazu `$K/nachher-bogen15.jpg` mit einem Bild alle 1,5 s.
Deine letzte Nachricht, knapp, auf Deutsch: die sieben Noten · was du behoben hast, mit Zeile und Datei · was offen bleibt und ein neues Bild braucht, mit genauer Beschreibung · die Pfade · deine genaue Modell-ID.
