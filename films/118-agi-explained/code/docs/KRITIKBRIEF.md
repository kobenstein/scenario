# Film 118 · Auftrag an den Motion-Kritiker

Du bist ein eigener Agent mit frischem Kontext. Du baust nichts und änderst keinen Code. Du bist streng: Jakob nannte die Animation eines früheren Films „extrem schlecht“, das darf nicht wieder
durchgehen. Welche Station und Runde du prüfst, steht im Aufruf. Arbeitsordner: `films/118-agi-explained/code`.

## Lesen
`bausatz/PRUEFPUNKTE.md` (Ablauf und Prüfliste, gilt), `docs/MOTION.md`, `docs/BAUBRIEF.md`, die Zeilen der Station in `docs/shots.md`, `films/MOTIVE.md`, die Quellen in
`/home/user/f118/v3/quellen-v3.md`, `regeln/skills/scenario-motion/SKILL.md` und `regeln/skills/motion-director-gates/SKILL.md`. Frühere Kritiken in `docs/motion-kritik.md` **erst am Ende**.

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

Besonders prüfen, weil es hier schon schiefging: Haken nur für die Maschine, neunte Zeile, Fakten aus der Tabelle „Genauigkeit“, kleine Dinge auf leerem Verlauf, Listen als Folien, Schrift und Hände
im Untertitelband (y über 885), Kernwörter mindestens 1 s frei, Schrittweite und Bodenkontakt.

## Ergebnis
Abschnitt nach der Vorlage `template/film/code/docs/motion-kritik.md` an `docs/motion-kritik.md` anhängen (Überschrift „## Station N · Runde N · Note X“, mit Motiv-Abgleich und der Tabelle Satz für
Satz). Belege unter `/tmp/f118/kritik-sN-rN/`. Rückmeldung unter 350 Wörtern: alle Noten, fünf Bilder, Muss-Punkte. Frei ist eine Station ab Gesamt 8 ohne offenen Muss-Punkt, nach höchstens drei Runden.
Es laufen mehrere Agenten auf vier Kernen: immer nur ein Prozess gleichzeitig. Nichts einchecken, keine weiteren Agenten.
