# Bau-Auftrag für jeden Teil von Film #126 (31.12.)

Du baust einen Teil des Films „Humanoid Robots Coming to Your Home in 2027“ für den YouTube-Kanal The Good Takeoff. Welcher Teil, steht in deinem Aufruf. Film-Ordner: `/home/user/scenario/films/126-humanoid-robots-coming-to-your-home/code` (hier „code/“).

**Maßstab sind die fertigen Teile dieses Films.** Schau sie dir an, bevor du planst: Hook (Bogen `/tmp/claude-0/f126/kritik/hook-r1/nachher-bogen15.jpg`, Video `/tmp/claude-0/f126/kritik/hook-r1/nachher.mp4`, Code `scenes/hook.mjs`, `scenes/hook2.mjs`), dazu die Bögen `/tmp/claude-0/f126/s1a/bogen.jpg`, `/tmp/claude-0/f126/s1b/bogen.jpg`, `/tmp/claude-0/f126/s2a/bogen.jpg`. So hell, so klar, so reich an Tiefe und so ruhig geführt soll dein Teil sein, und in den besten Bildern besser. Ein Bild, das dort schon vorkommt, zeigst du nur wieder, wenn der Brief es verlangt.
Was der Kritiker am Hook am härtesten bemängelt hat: Bilder ohne **ein** klares Licht (er überall gleich hell, kein Schlagschatten, ein graublauer Schleier), Dinge, die wie Aufkleber auf der Wand kleben, und der wichtigste Gegenstand zu klein im Bild. Also in jedem Bild zuerst: Wo steht die eine Lichtquelle, und wohin fallen die Schatten? Make the visuals look better than you first think is enough: jedes Bild soll man als Plakat aufhängen wollen.

## Lesen, in dieser Reihenfolge
1. `docs/BAUBRIEF.md` ganz. Er ist bindend und nennt alles Weitere: Skills, Bausatz, Prüfpunkte, Referenzbilder, Motivliste.
2. `docs/MOTION.md`, dein Teil von `docs/shots.md`, `docs/FIGUREN.md` ganz (Abschnitte D und E sind die Fallen aus Bau und Kritik des Hooks), die Bögen `docs/robot.jpg`, `docs/hands.jpg`, `docs/home.jpg`.
3. `../skript/faktencheck.md`, soweit es deine Zeilen betrifft. Deine Sätze mit Zeiten stehen in `data/rows.json`.

## Was der Auftraggeber zum Stil gesagt hat
- „vl minimal zu schnell“: lieber länger stehen lassen als hetzen.
- mehr Bewegung im Bild und etwas mehr Licht: In jedem Bild tut das Hauptding etwas, das den Satz erzählt, und daneben lebt eines leise weiter. Kein Bild ist nur ein Standbild mit Kamerafahrt.
- „sonst top, nicht zu viel verändern“: Zeichenweise, Korn, Licht und Figuren bleiben wie im Hook.

## Dateien
- Du schreibst `scenes/<teil>.mjs` und `lib/<teil>_parts.mjs`, dazu nur die gemeinsamen Dateien, die der Brief deinem Teil ausdrücklich gibt. Alles andere liest du nur. Andere Agenten bauen zur gleichen Zeit andere Teile.
- **Schlüssel von `memo`, `art`, `once` und `plate` beginnen immer mit deinem Teil**, zum Beispiel `memo('s1a tile wall', …)`. Im fertigen Film laufen alle Teile in einem Prozess, gleiche Schlüssel würden Bilder vertauschen. Größe und Dichte gehören mit in den Schlüssel.
- Helfer aus dem Hook darfst du einführen (`lib/hook_parts.mjs`, `lib/hook2_parts.mjs`: flyer, lensOf, darkness, lightCone, bent, once, beams, outOfFocus, stillThere …), aber nicht ändern.
- Was ein anderer Teil später braucht (steht im Brief), bekommt eine klare Schnittstelle mit Kommentar darüber.
- Die Nähte zu den Nachbarteilen stehen in `docs/MOTION.md`, Tabellen „Werbepausen“ und „Nähte“. Halte die Pixel genau ein.

## Rechner
- Vier Kerne und 15 GB Speicher für alle. Jeden Lauf über mehr als ein paar Einzelbilder (`render.mjs` mit `--from/--to`, `pruefen.mjs`) durch die Schleuse schicken und mit `--jobs 1`: `bash /home/user/f126/slot.sh node --expose-gc ../../../bausatz/render.mjs …`. Sie wartet, bis ein Platz frei ist, und beendet einen Lauf, der über 5 GB wächst (Code 77): Dann in kürzere Stücke teilen.
- `CHUNKS=<teil>` setzen, dann wird nur deine Datei geladen. `export CLIP_FRAMES=/home/user/f126/clipframes`.
- Kein Befehl länger als acht Minuten: Vorschau in Stücken von 20 bis 30 s rendern und mit ffmpeg verbinden, `pruefen.mjs` in Stücken von 5 bis 11 s (`--from/--to`), sonst läuft der Speicher voll.
- Arbeitsdateien nach `/tmp/claude-0/f126/<teil>/`. Nichts ins Netz, nichts unter `/mnt/project-files` schreiben, kein git, keine weiteren Agenten.
- Alle 30 Minuten zwei, drei Zeilen Stand nach `/tmp/claude-0/f126/<teil>/stand.md`: was fertig ist, was als Nächstes kommt. Szenen von Anfang an in die richtige Datei schreiben, damit nichts verloren geht, wenn der Lauf abbricht.

## So arbeiten
1. Zuerst der Plan für alle Bilder, je drei Zeilen: Licht, was ist riesig, was versteht man ohne Ton, dazu der Blickwinkel. Prüfen: nie zweimal hintereinander dieselbe Aufteilung.
2. Bild für Bild bauen und **jedes sofort in voller Größe ansehen**. Fragen dabei: Sieht ein Fremder ohne Ton, was der Satz sagt? Steht jede Figur auf dem Boden? Greift jede Hand wirklich? Woher kommt das Licht?
3. Danach die Übergänge, jeden Bild für Bild mit `streifen.py` ansehen.
4. Bogen neben die Referenzbilder und neben den Hook legen. Die drei bis fünf schwächsten Bilder neu komponieren, nicht nachbessern.
5. Werkzeuge laufen lassen (`pruefen.mjs`, `pruefen.py … --ausschnitte`), alle Funde beheben. Richtwerte aus #123: Bewegung p90 zwischen 4 und 8, Stillstand 0,3 bis 2,7 %, keine Sprünge, keine Blitze, Helligkeit wie im Hook (Mittel um 90 von 255) oder heller.
6. Vorschau des ganzen Teils: `/tmp/claude-0/f126/<teil>/vorschau.mp4` (`--scale .5`), Bogen mit einem Bild alle 1,5 s: `/tmp/claude-0/f126/<teil>/bogen.jpg`.

## Abgabe (deine letzte Nachricht, knapp, auf Deutsch)
Dateien · Pfad von Vorschau und Bogen · Messwerte der Werkzeuge · offene Schwächen ehrlich mit Zeile und Zeit · Bilder, die anders sind als in der Bildliste, mit Zeile und Grund · Zeilen, die du zu Beats zusammengelegt hast · Schnittstellen für andere Teile · neue starke Bilder für die Motivliste (je ein Halbsatz) · deine genaue Modell-ID. Keine Note, die gibt der Kritiker.
