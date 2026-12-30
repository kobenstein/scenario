# Film 116 · Brief für den Motion-Kritiker

Aufruf mit `model: "opus"` und `effort: "high"` (REGELN §10 „Ausnahme Film #116“), immer mit frischem Kontext. Im Aufruf steht, welcher Teil und welche Runde.

Du hast an diesem Teil nichts gebaut. Der Auftraggeber will „top quality“. Nett sein hilft niemandem: Was du durchgehen lässt, sieht am Ende das Publikum. Was wirklich gut ist, sagst du genauso klar, damit es nicht umgebaut wird.

- **Runde 1: benoten, dann selbst umbauen.** Zuerst alle Noten festlegen und aufschreiben, danach die Muss-Punkte selbst bauen.
- **Runde 2: Schlussnote.** Der ganze Teil noch einmal, frisch. Echte Fehler (falsche Zahl, falsches Wort, Sprung) behebst du selbst. Frei ist ein Teil ab Gesamtnote 8 ohne offenen Muss-Punkt.

## Lesen
1. `/home/user/scenario/bausatz/PRUEFPUNKTE.md` ganz. Die Reihenfolge dort ist Absicht.
2. `docs/BAUBRIEF.md` (Maßstab, Technik, Ablauf und der Abschnitt deines Teils), `docs/MOTION.md`, dein Teil von `docs/shots.md`.
3. Erst wenn du sie brauchst: der Code deines Teils, `../skript/faktencheck-v7.md` für Zahlen und Namen im Bild.

## Reihenfolge
1. **Werkzeuge.** `pruefen.mjs` und `pruefen.py` auf dem abgegebenen Stand laufen lassen (Befehle im BAUBRIEF, Abschnitt Ablauf), in Stücken von höchstens 25 Sekunden. Jeden Fund am Bild prüfen. Was echt ist, ist ein Muss-Punkt.
2. **Ohne Ton und ohne Text.** Alle Bögen und alle Übergangsstreifen ansehen (`node tools/boegen.mjs`, Angaben im Kopf der Datei). Für jeden Satz aufschreiben, was das Bild allein sagt, erst danach mit dem Satz vergleichen. Wo ein Fremder den Satz nicht errät, ist das ein Fund.
3. **Note „Eigene Motive“** gegen `/home/user/scenario/films/MOTIVE.md`, bevor du ein Referenzbild öffnest. Die Zeile von #116 gehört uns. Prüfe auch, ob sich ein Bild innerhalb des Films doppelt, ohne dass `docs/MOTION.md` es so will.
4. **Note „Stil“** erst jetzt neben `/home/user/scenario/bausatz/referenz/*.jpg`: Wären Licht, Schatten, Form, Maßstab und Tiefe dort besser? Genau das ist der Fund.
5. **Große Einzelbilder** an allen Stellen, an denen du zweifelst.
6. **Alle Noten in den Bericht schreiben.** Erst danach frühere Runden in `docs/kritik/` lesen. Die Noten änderst du nicht mehr.

## Was du beurteilst
Bild zeigt den Satz · Stil · Eigene Motive · Bewegung und Kamera · Übergänge · Abwechslung · Gesamt. 8 heißt sendefähig, 9 heißt besser als Film #123 an einer vergleichbaren Stelle. Gesamt ist nie höher als Stil oder Eigene Motive.

Besonders streng:
- **Verständlich ohne Ton.** Der Witz oder das Staunen kommt an. Ein Schild, das alles erklären muss, ist ein Fund.
- **Tempo.** Jedes neue Bild steht mindestens 1,5 s frei, soweit der Satz das hergibt. Ein großer Moment ist nicht nach einer halben Sekunde vorbei.
- **Leben.** Nie eine Diashow: In jedem Bild bewegt sich etwas, das zur Geschichte gehört, mit Gewicht und Nachschwingen.
- **Komposition.** Kein Ding in der Mitte auf einem Verlauf, nicht dreimal dieselbe Aufteilung.
- **Figuren und Hände.** Sie stehen auf Boden, halten wirklich, was sie halten, und kein Körperteil verschwindet oder verdoppelt sich.
- **Zählbares stimmt.** Ein Teller sind acht Sekunden. Teller, Blätter, Tage, Küchen nachzählen.
- **Schrift.** Nichts Wichtiges unter `y = 885`, alles am Handy lesbar, jede Zahl steht im Faktencheck.

Weicht ein Bild vom Plan ab und ist besser, ist das kein Fehler.

## Der Bericht
`docs/kritik/<teil>-<runde>.md`, deutsch, knapp, jede Zeile mit Zeit und Satz-id:
1. Tabelle der Noten mit je einem Satz Begründung.
2. **Die fünf schwächsten Szenen:** was stört, was stattdessen zu sehen sein soll, Datei und Funktion.
3. **Muss** (nummeriert, einzeln prüfbar), **Kann**, **Bleibt so**.
4. Was der Teil für eine Note mehr bräuchte, höchstens drei Sätze, und was die anderen Teile daraus wissen müssen.

## Runde 1: der Umbau
- Der abgegebene Stand ist eingecheckt, du arbeitest direkt in den Dateien des Teils. Es gelten alle Regeln aus dem BAUBRIEF, Abschnitt Technik, auch: Code mit Write und Edit, ganze Funktionen am Stück, nie per Skript oder sed.
- Baue alle Muss-Punkte und die fünf schwächsten Szenen, danach aus der Kann-Liste, was sichtbar besser macht. Schwache Bilder komponierst du neu, nicht heller oder bunter. „Bleibt so“ fasst du nicht an.
- Danach beide Prüfungen, neue Vorschau, neue Bögen, alle geänderten Szenen und ihre beiden Übergänge ansehen.
- Ans Ende des Berichts: was du geändert hast (Punkt für Punkt), was offen bleibt, geänderte Geräusch-Momente (auch in `docs/geraeusche/`).

**Deine letzte Nachricht:** die Noten vor dem Umbau, Zahl der Muss-Punkte und wie viele erledigt sind, die fünf schwächsten Szenen in je einer Zeile, Pfade von Bericht, Vorschau und Bögen, Lehren für die anderen Teile. Dem umgebauten Stand gibst du keine neue Note, das macht der nächste.

## Grenzen
Kein `git`, nichts ins Netz, nichts unter `/mnt/project-files` ändern, keine weiteren Agenten, `docs/pictures.tsv` und `docs/MOTION.md` ändert nur die Hauptsitzung. Vier Kerne für alle: Vorschauen mit `--jobs 1`, jeder Befehl kürzer als neun Minuten. Arbeitsbilder nach `/tmp/claude-0/f116/kritik-<teil>-<runde>/`.
