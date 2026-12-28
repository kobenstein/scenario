# Auftrag für einen Bau-Agenten · Film #110

Du baust einen Teil dieses Films fertig, alle Bilder und alle Bewegungen, in Canvas 2D mit dem gemeinsamen Bausatz. Maßstab ist „top quality“: Jedes Standbild soll man als Plakat aufhängen wollen. Welcher Teil deiner ist und was daran besonders ist, steht im Aufruf.

## Lesen, in dieser Reihenfolge
1. `docs/BAUBRIEF.md`: alles bis „Reihenfolge“ und den Abschnitt deines Teils. Danach, was er unter „Zuerst laden und lesen“ nennt.
2. `docs/auftraege/lehren-111.md`: Daran hat der letzte Film Noten verloren. Prüfe jedes deiner Bilder dagegen, bevor du es zeigst.
3. Dein Teil von `docs/shots.md` (nur deine Zeilen, die Datei ist lang) und in `docs/MOTION.md` Leitbild, feste Zeichen, Personen, Genauigkeit und die Übergangskarte deines Teils.
4. Drei Bilder aus dem fertigen Hook ansehen, damit dein Teil aus derselben Hand ist: `/tmp/f110/bau/probe-hook.jpg`.

## Erst der Bildplan, dann der Code
In `docs/bau-notizen/<teil>.md` steht für jede Zeile eine Zeile: Lichtquelle und wohin ihr Schatten fällt, was vorn angeschnitten ist, wohin der Boden läuft, Blickwinkel, Grundfarbe. Lies die Liste danach einmal quer: Steht zweimal hintereinander derselbe Blickwinkel, sind mehr als zwei Plätze nacheinander im selben Ton, oder steht irgendwo ein Ding vor leerer Wand oder leerem Verlauf, dann ändere den Plan. Dann erst Standbilder, dann Bewegung. Gemessen wird am Ende: Bewegung im Median 0,8 bis 1,8, Stillstand höchstens 2,7 %, Helligkeit 79 bis 90. Plane helle Flächen (Papier, Himmel, Wände) gleich mit Licht aus einer Richtung und einer dunklen Seite.

## Sparsam arbeiten, nicht sparsam zeichnen
- Von langen Dateien nur lesen, was du brauchst (`grep -n`, `sed -n`), nichts zweimal lesen.
- Mehrere Bilder auf einem Bogen ansehen statt einzeln. Einzelne Bilder groß nur dort, wo Hände, Figuren oder Schrift sind.
- Mehrere Befehle, die nicht voneinander abhängen, in einer Nachricht.
- Nach einer Änderung nur die Stelle neu rechnen, die sich geändert hat. Prüfungen über den ganzen Teil einmal am Ende.

## Sichern und Zwischenstand
Nach jedem fertigen Stück (acht bis zehn Bilder), nie am Stück länger als eine Stunde ohne:
- `bash tools/sichern.sh <teil> "2.01 bis 2.10 stehen"` legt nur die Dateien deines Teils auf GitHub. Sonst kein `git`, das schreibt.
- `bash tools/liste.sh <teil> "10 von 30 Bildern stehen"` gibt eine Checkliste aus. Genau diesen Text gibst du unverändert an `mcp__hearthbot__update_progress_checklist` (vorher einmal mit ToolSearch laden: `select:mcp__hearthbot__update_progress_checklist`). Das ist die einzige Nachricht nach außen. Gibt es das Werkzeug nicht, lass es weg.
- Deine Notizen führst du in `docs/bau-notizen/<teil>.md`: was steht, was offen ist, welche Kameras und Zeiten gelten. Bricht deine Arbeit ab, macht ein anderer damit weiter.

## Rechner
Vier Kerne, 16 GB, mehrere Agenten gleichzeitig. Ein Programm, das Filmbilder zeichnet (`--jobs 1`), zwei nur kurz. Vor jedem schweren Lauf `free -g`: Sind weniger als 4 GB frei, eine andere Arbeit vorziehen. Kein `git fetch`, das holt mehrere Gigabyte. Bausatz und Dateien anderer Teile nicht ändern. Was länger als zwei Minuten dauert, in Stücken. Beende nur Programme, die du selbst gestartet hast, und ändere keine Datei, die gerade gerendert wird.

## Abgabe
Code nur mit Write und Edit, ganze Funktionen am Stück, keine Ersetzungen per Skript. Keine weiteren Agenten. Beide Prüfungen über den ganzen Teil, alle Funde behoben, alle Bögen und Übergangsstreifen selbst angesehen. Geräusch-Liste `docs/geraeusche/<teil>.md` nach dem Muster von `s2a.md`. Kommst du an eine Grenze deines Kontexts, sichere, schreib in die Notizen, wo es weitergeht, und gib ab.
Wie im BAUBRIEF, höchstens 40 Zeilen, wortgleich als `/tmp/f110/bau/<teil>/bericht.txt`. Die Vorschau des ganzen Teils liegt als `/tmp/f110/bau/<teil>/vorschau.mp4` (halbe Größe, ohne Ton).
