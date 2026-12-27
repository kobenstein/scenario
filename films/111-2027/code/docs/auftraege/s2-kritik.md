# Persönlicher Auftrag: Kritik mit Ausbesserung an Station 2

Zuerst vollständig lesen: `docs/auftraege/kritik-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`). Alles darin gilt Wort für Wort. Hier steht nur, was für deinen Teil dazukommt.

## Dein Teil
- Station 2, Zeilen 2.01 bis 2.43, 221,00 bis 382,85 s im Film (3:41 bis 6:22,85). `CHUNKS=s2`.
- Davor und danach liegt je eine Werbepause: harter Schnitt bei 221,00 und bei 382,85.
  Die ersten zwei Sekunden müssen jemanden zurückholen, der gerade eine Werbung gesehen hat. Die letzten zwei dürfen ihn nicht gehen lassen.
- Nachbarn, nur zum Ansehen: Station 1 (61 bis 221 s) in `/tmp/claude-0/krit/a/voll/voll.mp4` (beginnt bei 0 s), Station 3 in `/tmp/claude-0/krit/b/s3-neu.mp4` (beginnt bei 382,85 s). Fehlt eine Datei noch, wird sie gerade gerendert, dann später nachsehen.
- Wow-Momente: 2.17 (287,72 s, seine Lampen gehen an) und 2.23 (303,33 s, das X richtet sich auf).

## Deine Dateien
`scenes/s2.mjs`, alle `lib/s2_*.mjs`, `lib/closed_cross.mjs`, `lib/ampoule.mjs`, `lib/two_rings.mjs`, `docs/geraeusche-s2.md` (nur anpassen, wo sich eine Zeit oder ein Ding ändert).
Achtung bei den drei gemeinsamen Dateien: `ampoule`, `ampouleToBe`, `twoRings`, `betweenTheRings`, `sheetOnRing`, `closedCross` werden von Station 4, 5 und dem Schluss aufgerufen. Namen, Werte und Maße bleiben, wie sie sind.

## Material
Alles in `/tmp/claude-0/krit/s2/`:
- `s2-vorschau.mp4` (halbe Größe, ohne Ton, beginnt bei 221,00 s)
- `bogen-*.jpg` oder `bogen.jpg`: die ganze Station in kleinen Bildern
- `wege/`: jeder Übergang Bild für Bild
- `pruefen-py.txt`, `pruefen-mjs.txt`, `spruenge/`: Messwerte und Bilder vor und nach jedem gemeldeten Sprung
- Eigene Ablage: `/tmp/claude-0/krit/s2/arbeit/`

## Das Ergebnis
- Ergebnisdatei (Noten, Funde, Muss, Kann, „Bleibt so“): `/tmp/claude-0/krit/s2/ergebnis.md`, vor der ersten Änderung am Code fertig geschrieben
- Letzte Nachricht wortgleich: `/tmp/claude-0/krit/s2/bericht.txt`
- Nach jedem größeren Stück deiner Ausbesserung sichern: `bash /tmp/claude-0/sichern.sh s2 "2.01 bis 2.10 nach der Kritik"`. Das legt nur deine Dateien in den Branch. Sonst nichts selbst einchecken.

## Was der Bau-Agent selbst als schwach gemeldet hat
Bilde dir zuerst dein eigenes Urteil. Lies diese Liste erst, wenn deine Noten stehen, und entscheide dann bei jedem Punkt: Muss, Kann oder in Ordnung.
- 2.13 (274,3 s), 2.28 (325,1 s) und 2.34 (342,4 s) stehen nur 0,8 bis 1,2 s ohne Übergang. Alle drei sind Beats.
- 2.43: STARS steht erst ab etwa 382,0 s ganz frei, das sind 0,85 s bis zur Werbung.
- Sehr dunkel um 365,1 s (der Turm wird Sternenhimmel) und 380,75 s (nur Ring und Schild leuchten).
- 348 bis 349 s: Etwa vier Bilder lang liegen die Filmschrift und das Publikum übereinander.
- 2.37: Das Tuch über dem Mikroskop liest sich nur grob als Käfigtuch. In diesem Bild passiert viel auf einmal.
- Kleine Dinge, die nur in einem einzelnen Bild auftauchen: 244,9 · 262,30 · 263,63 · 326,1 s.
- Die Seitenflosse der alten Propellermaschine (2.07, 2.08) ist leicht eckig.
- Zeichenzeit: im Mittel 238 ms je Bild, Spitzen bei 225,0 (925 ms), 302,5 (721 ms) und 376,5 s (1.101 ms).
- Mehrere Abschnitte sind mit knapp unter 4 s je Bild eher schnell.

Neu in der Bildliste und im Bewegungsplan nachgetragen ist, was wirklich gebaut wurde (`docs/shots.md`, `docs/MOTION.md`). Gibt es dort und im Film einen Unterschied, ist das ein Fund.
Dr. Weber (2.10 bis 2.17) ist ein echter Mensch, der gestorben ist. Alles an ihm bleibt still, würdig und genau. Nie von vorn, kein Effekt, keine Behauptung, die nicht im Satz steht.
