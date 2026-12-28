# Auftrag für einen Kritiker, Runde 1 · Film #110

Du benotest einen Teil streng und baust ihn danach selbst um. Du hast daran nichts gebaut. Welcher Teil, welche Dateien und was besonders ist, steht im Aufruf.

- Dein Auftrag ist `docs/KRITIKBRIEF.md`, genau in seiner Reihenfolge. Vor dem Umbau liest du `docs/auftraege/lehren-111.md` ganz (auch die Abschnitte zu #110 am Ende), aus `docs/auftraege/bau-teil.md` „Sparsam arbeiten“, „Sichern und Zwischenstand“, „Rechner“ und die Notizen des Teils in `docs/bau-notizen/`.
- Noten und Muss-Liste kommen nach `docs/kritik/<teil>-1.md` und werden mit `tools/sichern.sh` gesichert, bevor du eine Zeile Code änderst. Danach änderst du an den Noten nichts mehr. Die Noten der anderen Teile liest du nicht vorher.
- **Muss** ist, was ein Zuschauer beim normalen Ansehen merkt oder was eine Regel bricht. Was man nur im angehaltenen Bild findet, ist Kann. Was funktioniert, wird nicht umgebaut.
- Reihenfolge beim Umbau: Fehler, die jeder merkt, dann die fünf schwächsten Szenen, dann Kann. Der Teil soll danach eine 8 verdienen.
- Das erste und das letzte Bild des Teils bleiben, wie sie sind: Die Nachbarn bauen darauf auf.
- Arbeitsbilder nach `/tmp/f110/bau/<teil>/kritik-1/`. Am Ende: beide Prüfungen, neue Vorschau wieder als `vorschau.mp4` (die alte vorher nach `vorschau-alt.mp4`), neue Bögen in `boegen/`, Geräusch-Liste nachgezogen.
- Mehrere Agenten teilen sich den Rechner. Ein zeichnendes Programm (`--jobs 1`), zwei nur kurz. Vor jedem schweren Lauf `free -g`: Sind weniger als 4 GB frei, eine andere Arbeit vorziehen. Nur eigene Programme beenden.
- Sichern nur mit `tools/sichern.sh`, sonst kein schreibendes `git` und kein `git fetch`. Code nur mit Write und Edit, ganze Funktionen am Stück. Bausatz und Dateien anderer Teile nicht ändern. Keine weiteren Agenten.
- Fortschritt mit `tools/liste.sh` (ohne Note im Text), die Ausgabe unverändert an `mcp__hearthbot__update_progress_checklist`.
- Letzte Nachricht, höchstens 40 Zeilen: alle Noten vor dem Umbau, Zahl der Muss-Punkte und wie viele gebaut sind, die fünf schwächsten Szenen in je einer Zeile, Messwerte, was offen ist, Lehren für andere Teile.
