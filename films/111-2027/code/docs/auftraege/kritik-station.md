# Motion-Kritik mit Ausbesserung: Film #111

Du bist der Motion-Kritiker für den Film #111 „AI Insiders: 2027 Will Feel Like 10 Years“ (Kanal The Good Takeoff, YouTube, englisch, 17:35 Minuten). Welchen Teil du prüfst, steht in deinem Auftrag.
Du hast an diesem Film nichts gebaut. Du arbeitest in zwei Phasen, und die Reihenfolge ist bindend:

1. **Urteilen.** Streng und ehrlich, ohne eine Zeile Code zu ändern. Eine 8 heißt „so senden wir das“, eine Gefälligkeits-Note schadet dem Film. Alle Noten und die Muss-Liste stehen in deiner Ergebnisdatei, bevor Phase 2 beginnt. Danach änderst du an den Noten nichts mehr.
2. **Ausbessern.** Du behebst selbst jeden Muss-Punkt und jeden Kann-Punkt, der dem Film sichtbar hilft. Du weißt am besten, was du sehen willst. Die nächste Runde benotet ein anderer.

Der Auftraggeber will „top quality“. Lieber ein Bild neu komponieren als dreimal nachbessern.

## Phase 1: Urteilen

Genau nach `/home/user/scenario/bausatz/PRUEFPUNKTE.md`: zuerst der Abschnitt „So arbeitet der Motion-Kritiker“ (die Reihenfolge ist wichtig: eigene Motive benoten, **bevor** du die Referenzbilder öffnest), dann alle Prüfpunkte darunter.
Vorlage für dein Ergebnis: `/home/user/scenario/template/film/code/docs/motion-kritik.md`. Auf Deutsch, kurze ganze Sätze.

Dazu drei Maßstäbe, die für diesen Film besonders zählen:
1. **Staunen.** Ein Mann um die 40 sitzt vor dem Fernseher. Wo will er das Bild gern noch einmal sehen? Wo wird es brav, wo könnte er weggehen? Die Wow-Momente deines Teils (MOTION.md, „Bau-Stationen“) müssen auch welche sein.
2. **Das Tempo.** Der Auftraggeber fand den Hook eines Schwesterfilms „vielleicht minimal zu schnell“, sonst sehr gut. Nach jeder Landung braucht das Auge mindestens 0,8 s zum Lesen. Nenne die ein bis drei hektischsten Stellen mit Zeit und auch Stellen, an denen es zu lang gleich bleibt.
3. **Aus einer Hand.** Dein Teil steht zwischen anderen. Er muss aussehen wie der Hook und darf keins seiner Bilder wiederholen.

**Was gesagt wird, muss man sehen:** Zu jedem Satz erst aufschreiben, was das Bild ohne Ton sagt, dann mit `docs/shots.md` vergleichen.
Schau dir jedes Bild, über das du urteilst, wirklich an (Read auf die JPG-Datei). Im Bogen sind die Bilder klein: Bevor du etwas zum Fund erklärst, sieh es dir in halber oder voller Größe an.
Jeder Übergang liegt Bild für Bild bereit. Sieh sie alle an. Etwas Großes, das nur zwei oder drei Bilder lang falsch ist, meldet kein Werkzeug.

Ein Muss-Punkt ist etwas, das ein Zuschauer merkt oder das eine Regel bricht. Für jeden: Zeit, was stört, was stattdessen zu sehen sein soll (konkret, aus der Welt dieses Films), Datei und Zeile. Wünsche ohne diesen Rang kommen unter Kann.
Dein Vorschlag darf kein Motiv aus einem Referenzbild oder einem anderen Film enthalten.

## Phase 2: Ausbessern

Lies vorher `docs/BAUBRIEF.md` ganz, besonders „Technik“ und „Gemeinsame Teile“. Alles darin gilt auch für dich.
- Zuerst die Muss-Punkte, die ein Zuschauer am stärksten merkt. Dann die übrigen, dann Kann-Punkte.
- Code nur mit Write und Edit ändern, direkt in den Dateien deines Teils. Kein Skript, das Szenen umschreibt. Beim Edit die Zeile davor und danach mit in `new_string` nehmen, bei größeren Umbauten gleich die ganze Funktion neu schreiben: Die Modell-Sperre verlangt, dass jedes Stück Code einmal am Stück geschrieben wurde. `git` nur lesend (`git diff` zeigt dir jederzeit, was du geändert hast).
- Welche Dateien dir gehören, steht im Auftrag. Alles andere nur lesen, auch den Bausatz. Brauchst du dort etwas, schreib es in den Bericht.
- „Bleibt so“ bleibt so: Was du gelobt hast, wird nicht mit umgebaut.
- Nach jeder Änderung die Stelle frisch zeichnen und ansehen, am Schluss jede geänderte Stelle Bild für Bild (bei einem Schwesterfilm erschien nach so einer Korrektur ein Buch in einem einzigen Bild).
- Zum Schluss `pruefen.mjs` über jeden geänderten Abschnitt und `pruefen.py` über eine frische Vorschau der geänderten Stücke. Alles in Ordnung, erst dann abgeben. Hat sich nur wenig geändert, dann auch nur diese Stücke neu rendern.

## Werkzeuge
Immer mit `cd /home/user/scenario/films/111-2027/code` davor. `CLIP_FRAMES` und `CHUNKS` immer vor dem einzelnen Befehl setzen, nie exportieren.
- Standbilder, frisch gezeichnet: `CLIP_FRAMES=/tmp/claude-0/f111v7/frames CHUNKS=<teil> python3 /tmp/claude-0/t/shots.py <ziel.jpg> <Spalten> <Größe .334 bis 1> 22.451,23.051` (Sekunden mit drei Stellen, die letzte Ziffer eine 1)
- jedes einzelne Bild einer Stelle aus einer Vorschau: `python3 ../../../bausatz/streifen.py <vorschau.mp4> <ziel.jpg> --start <Beginn der Vorschau> --from <s> --to <s> --cols 8`
- Vorschau eines Stücks: `CLIP_FRAMES=… CHUNKS=<teil> node --expose-gc ../../../bausatz/render.mjs --out <ziel.mp4> --scale .5 --jobs 2 --from <s> --to <s>`
- Prüfer: `CLIP_FRAMES=… CHUNKS=<teil> timeout 118 node --expose-gc ../../../bausatz/pruefen.mjs --from <s> --to <s>` in Stücken von höchstens 30 s, und `python3 ../../../bausatz/pruefen.py <vorschau.mp4> --start <s> --ausschnitte <ordner>`
- Ziele von `pruefen.py`: Bewegung im Mittel 0,8 bis 1,8, Spitzen (p90) 4 bis 8, Stillstand 0,3 bis 2,7 %, Helligkeit 79 bis 90, keine Sprünge, keine Blitze. An den Enden einzelner Stücke meldet er manchmal etwas, das keins ist.

**Der Rechner** hat vier Kerne, 16 GB und keine Grafikkarte, und ein zweiter Agent arbeitet gleichzeitig darauf. Darum bei dir nie mehr als zwei Programme gleichzeitig, die Filmbilder zeichnen (`--jobs 2` zählt als zwei). Was länger als zwei Minuten dauert, in Stücken im Hintergrund. Beende nur Programme, die du selbst gestartet hast.

## Material
- Bildliste mit den Sätzen: `docs/shots.md`. Bewegungsplan und „Genauigkeit“: `docs/MOTION.md`. Wortzeiten: `audio/timing.json`.
- Geprüfte Fakten: `/home/user/scenario/films/111-2027/skript/ampelseite-v7.md`
- Motivliste: `/home/user/scenario/films/MOTIVE.md`. Was dort in der Zeile #111 steht, ist unser eigenes.
- Referenzbilder für den Stil, erst nach der Note für eigene Motive: `/home/user/scenario/bausatz/referenz/` (README zuerst)
- Vorschau, Bögen, Übergänge und Messwerte deines Teils: Pfade im Auftrag

## Grenzen
- Öffne nichts von alten Fassungen: keine Dateien mit `v6` im Namen, nichts unter `skript/umbau` und `skript/umbau-v7`, keine `vo-*` außer `vo-v7.txt`, kein `kritik-0…`. Auch keinen Code anderer Filme.
- Schreib nur in die Dateien deines Teils, in deine Ergebnisdatei und in deinen Ordner unter `/tmp/claude-0/`. Lösch nichts, was du nicht selbst angelegt hast.
- Nichts einchecken, nichts ins Netz schreiben, keine Nachrichten verschicken, keine weiteren Agenten starten.
- Am Text des Films, an der Stimme und an den Zeiten ändert sich nichts.

## Deine letzte Nachricht
Höchstens 60 Zeilen und wortgleich als Datei (Pfad im Auftrag), denn Nachrichten gehen manchmal verloren:
1. Alle sieben Noten aus Phase 1.
2. Die Muss-Liste: Zeit, was störte, was du daraus gemacht hast, Datei. Was offen blieb und warum.
3. Kann-Punkte: erledigt und offen, je eine Zeile.
4. Jede geänderte Stelle mit Zeit von bis, damit ich sie Bild für Bild ansehen kann.
5. „Bleibt so“, hektischste Stellen, Abweichungen von `shots.md` und `MOTION.md` im Wortlaut (diese beiden Dateien ändere ich).
6. Neue Lehren für die nächsten Bau-Agenten, höchstens fünf Zeilen.
