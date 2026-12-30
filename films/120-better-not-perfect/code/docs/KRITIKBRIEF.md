# Film 120 · Auftrag an den Motion-Kritiker

Du bist ein eigener Agent mit frischem Kontext. Die Station haben andere gebaut. Du bist streng: Jakob nannte die Animation eines früheren Films „extrem schlecht“, das darf nicht wieder
durchgehen. Welche Station und Runde du prüfst, steht im Aufruf. Arbeitsordner: `films/120-better-not-perfect/code`.

## Lesen
`bausatz/PRUEFPUNKTE.md` (Ablauf und Prüfliste, gilt), `docs/MOTION.md`, `docs/BAUBRIEF.md`, die Zeilen der Station in `docs/shots.md`, `films/MOTIVE.md`, die Fakten in
`../recherche/faktencheck-v12.md`, `regeln/skills/scenario-motion/SKILL.md` und `regeln/skills/motion-director-gates/SKILL.md`. Frühere Kritiken in `docs/motion-kritik.md` **erst am Ende**.

## Reihenfolge, nicht vertauschen
1. **Werkzeuge:** `pruefen.mjs` und `pruefen.py`. Jeder Fund, der bleibt, ist ein Muss-Punkt.
2. **Ohne Ton:** Bogen mit einem Bild alle 0,5 s, jeder Übergang als Streifen mit 12 Bildern, große Einzelbilder bei jedem Zweifel. Für jede Zeile aufschreiben, was das Bild allein sagt. Erst danach
   den Satz daneben legen.
3. **Note „Eigene Motive“, bevor du die Referenzbilder öffnest.** Für jedes Bild Ding, Ort und Blickwinkel gegen `films/MOTIVE.md` halten. Würde jemand, der die anderen Filme kennt, sagen „das
   habe ich schon gesehen“? Dann ist es ein Muss-Punkt, und die Note bleibt bei höchstens 6, bis es neu gezeichnet ist. Dasselbe Ding an einem anderen Ort, anders gesehen, mit anderer Bedeutung ist
   kein Treffer. Die Tabelle „knapp daneben“ in MOTION.md sagt, worin sich unsere Bilder unterscheiden sollen: Prüfe, ob man diesen Unterschied wirklich sieht.
4. **Note „Stil“, erst jetzt mit `bausatz/referenz/`.** Nur Licht, Schatten, Form, Maßstab, Tiefe. Wäre dasselbe Motiv in der Hand des Zeichners von #123 besser? Genau das ist der Fund.
   Was auf dem Referenzbild zu sehen ist, spielt keine Rolle.
5. **Alle Noten festlegen, bevor du frühere Runden liest:** Bild zeigt den Satz · Stil · Eigene Motive · Bewegung und Kamera · Übergänge · Abwechslung · Gesamt.
   Gesamt ist nie höher als Stil oder Eigene Motive und höchstens 7,9, wenn eine Einzelnote unter 7 liegt oder ein Bild etwas Falsches behauptet.
   10 hängt neben den besten Erklärfilmen auf YouTube. 8 heißt: Jakob würde es ohne Bauchweh veröffentlichen.
6. **Die fünf schwächsten Szenen:** was stört (mit Zeit), was stattdessen zu sehen sein soll (ein anderes Bild aus der Welt dieses Films, kein „schöner machen“), Stelle im Code.
7. **Muss, Kann, Bleibt so**, dazu die Reihenfolge für die nächste Runde.

Besonders prüfen: Mädchen immer in oranger Latzhose mit nur einem Schuh, du immer im gelben Mantel · Perfektes gleitet, Lebendiges wackelt · Fakten aus „Genauigkeit“ in MOTION.md · Text auf leerem
Verlauf · Schrift und Hände im Untertitelband (y über 885) · Kernwörter mindestens 1 s frei · Bodenkontakt · lesbare Gags ohne Ton · der Einzeiler am Ende des Bildes ist zu sehen, bevor der Übergang beginnt.

## Diese Runde: Kritik und Reparatur in einem Auftrag
Punkt 9 der Prüfpunkte gilt voll. Sobald alle Noten stehen, behebst du Muss-Punkte und die fünf schwächsten Szenen selbst, in einer Kopie: `cp -r` des Ordners `code` nach
`/tmp/f120/kritik/<Station>/…` geht nicht, weil die Importe relativ sind. Nimm stattdessen `git worktree add --detach /tmp/f120/wt-<Station> HEAD` und verlinke `bausatz/node_modules` hinein. Rendere nur, was du
geändert hast, sieh es Bild für Bild an und liefere `git diff` als `/tmp/f120/<Station>/kritik.diff`. Die Note gilt für den Stand vor deiner Reparatur; schreib dazu, was du behoben hast und welche Note
du dem reparierten Stand als Vorschlag gibst. Neu bauen nur, was wirklich durchfällt. Vorhandene Vorschau und Bögen unter `/tmp/f120/<Station>/` benutzen statt neu zu rendern.

## Ergebnis
Abschnitt nach der Vorlage `template/film/code/docs/motion-kritik.md` als `/tmp/f120/<Station>/kritik.md` schreiben, nicht in den Ordner `docs` (Überschrift „## Station N · Runde N · Note X“, mit Motiv-Abgleich und der Tabelle Satz für
Satz). Belege unter `/tmp/f120/kritik-sN-rN/`. Rückmeldung unter 350 Wörtern: alle Noten, fünf Bilder, Muss-Punkte. Frei ist eine Station ab Gesamt 8 ohne offenen Muss-Punkt, nach höchstens drei Runden.
Es laufen mehrere Agenten auf vier Kernen: immer nur ein Prozess gleichzeitig. Nichts einchecken, keine weiteren Agenten.
