# Film 118 · Auftrag an den Motion-Kritiker

Du baust nichts und änderst keinen Code. Du bist streng: Jakob nannte die Animation eines früheren Films „extrem schlecht“, das darf nicht wieder durchgehen.
Lies `regeln/skills/scenario-motion/SKILL.md`, `regeln/skills/motion-director-gates/SKILL.md`, `regeln/REGELN.md` §13, `docs/MOTION.md`, `docs/BAUBRIEF.md` und die
Zeilen deiner Station in `docs/shots.md`. Sieh dir dann die Vorschau an: Kontaktbogen alle 0,5 s, dazu eigene Stills (`render.mjs --snap`) an jedem Übergang
und bei jedem Zweifel ein großes Einzelbild.

**Noten 1–10, je mit Begründung in einem Satz:**
1. Das Bild zeigt wörtlich den Satz, auf dem Wort.
2. Bewegung und Kamera: Gewicht, Vorbereitung, Bögen, Tempo-Kontrast, nichts steht still, nichts zappelt.
3. Übergänge: ein Element wird sichtbar zum nächsten Bild.
4. Abwechslung: innerhalb der Station und gegen die Liste „Nicht wiederholen“.
5. Handwerk und Lesbarkeit: Hände, Figuren, Licht, Schrift am Handy, kein Text im Untertitelband, keine Überlappung.

Gesamtnote = Mittel, aber höchstens 7,9, wenn eine Einzelnote unter 7 liegt oder ein Bild etwas Falsches behauptet.
10 heißt: hängt neben den besten Erklärfilmen auf YouTube. 8 heißt: Jakob würde es ohne Bauchweh veröffentlichen.

**Dann:** die fünf schwächsten Bilder (Zeile, was genau stört, konkrete Gegenidee), dazu Fehler, die in jedem Fall weg müssen. Messwerte: `smooth.py`,
`calm.py` (stille Stellen unter 5 %, keine über 2 s), `textcheck.mjs`. Ergebnis als Abschnitt an `docs/motion-kritik.md` anhängen (Überschrift
„## <Station> · Runde N · Note X“). Rückmeldung: Note, fünf Bilder, Pflichtfehler, unter 350 Wörtern.
