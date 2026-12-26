# Persönlicher Auftrag: Kritik mit Ausbesserung an Station 4

Zuerst vollständig lesen: `docs/auftraege/kritik-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`). Alles darin gilt Wort für Wort. Hier steht nur, was für deinen Teil dazukommt.

## Dein Teil
- Station 4, Zeilen 4.01 bis 4.51, 580,49 bis 770,34 s im Film (9:40,5 bis 12:50,3). `CHUNKS=s4`.
- Davor und danach liegt je eine Werbepause: harter Schnitt bei 580,49 und bei 770,34.
  Die ersten zwei Sekunden müssen jemanden zurückholen, der gerade eine Werbung gesehen hat. Die letzten zwei dürfen ihn nicht gehen lassen.
- Nachbar, nur zum Ansehen: Station 3 in `/tmp/claude-0/krit/b/s3-neu.mp4` (beginnt bei 382,85 s), dazu Hook und Station 1 in `/tmp/claude-0/krit/a/voll/voll.mp4` (beginnt bei 0 s). Fehlt eine Datei noch, wird sie gerade gerendert, dann später nachsehen. Station 5 gibt es noch nicht.
- Wow-Momente: 4.14 (636,78 s, Fahrt durch alle Zeiten) und 4.25 mit 4.26 (677,16 s, die Hecken schreiben SLOW).

## Deine Dateien
`scenes/s4.mjs`, alle `lib/s4_*.mjs`, `lib/waiting.mjs`, `docs/geraeusche-s4.md` (nur anpassen, wo sich eine Zeit oder ein Ding ändert).
- `lib/waiting.mjs` (Haltung des Wartens) ruft auch der Schluss auf (S.05). Namen, Werte und Maße bleiben, wie sie sind.
- **Das letzte Bild von 4.51 (770,30 s) ist die Vorlage für den ersten Schnitt von Station 5.** Dort beginnt nach der Werbung das Bündel an derselben Stelle. Diese Orte bleiben (volle Größe 1920 × 1080): Schatten des Babys x 850 bis 1055, y 465 bis 600, sein Kopf um (1025, 555) mit Radius 32, die kleine Hand (950, 480), Kyles Fingerspitze (925, 475), Wanne des Betts x 830 bis 1080, y 595 bis 680, rundes warmes Licht um (950, 540). Muss sich dort etwas ändern, schreib die neuen Maße in den Bericht.

## Material
Alles in `/tmp/claude-0/krit/s4/`:
- `s4-vorschau.mp4` (halbe Größe, ohne Ton, beginnt bei 580,49 s)
- `bogen-*.jpg` oder `bogen.jpg`: die ganze Station in kleinen Bildern
- `wege/`: jeder Übergang Bild für Bild
- `pruefen-py.txt`, `pruefen-mjs.txt`, `spruenge/`: Messwerte und Bilder vor und nach jedem gemeldeten Sprung
- Eigene Ablage: `/tmp/claude-0/krit/s4/arbeit/`

## Das Ergebnis
- Ergebnisdatei (Noten, Funde, Muss, Kann, „Bleibt so“): `/tmp/claude-0/krit/s4/ergebnis.md`, vor der ersten Änderung am Code fertig geschrieben
- Letzte Nachricht wortgleich: `/tmp/claude-0/krit/s4/bericht.txt`
- Nach jedem größeren Stück deiner Ausbesserung sichern: `bash /tmp/claude-0/sichern.sh s4 "4.01 bis 4.10 nach der Kritik"`. Das legt nur deine Dateien in den Branch. Sonst nichts selbst einchecken.

## Was der Bau-Agent selbst als schwach gemeldet hat
Bilde dir zuerst dein eigenes Urteil. Lies diese Liste erst, wenn deine Noten stehen, und entscheide dann bei jedem Punkt: Muss, Kann oder in Ordnung.
- 4.07 (612,7 s) und 4.49 (761,5 s) stehen nur 1,5 und 1,2 s ohne Übergang, weil die Sätze so kurz sind.
- 4.33 bis 4.36 (707,8 bis 721,2 s) sind rund zwölf Sekunden im selben Ausschnitt.
- 4.45 bis 4.48 (747,5 bis 761,4 s) liegen bei einer Helligkeit von rund 105 statt 79 bis 90.
- 4.17 und 4.18: NEEDED FOR: und SAYING YES stehen sehr eng.
- 4.33: „+ 1 DAY“ steht fünfmal auf dem Boden, geplant war dreimal.
- Rund zehn Bilder im Übergang 4.27 → 4.28 brauchen in voller Größe bis 1,1 s, der Sturz auf Entenhöhe (684,1 s) 0,6 s.
- Hinweise der Prüfer, vom Bau-Agenten angesehen und für natürlich gehalten: KANTE bei 615,64 · 737,45 · 763,46 s, SPRUNG bei 589,36 · 593,79 · 616,06 · 677,19 · 730,76 · 747,66 · 754,79 · 758,09 s.

Neu in der Bildliste und im Bewegungsplan nachgetragen ist, was wirklich gebaut wurde (`docs/shots.md`, `docs/MOTION.md`). Gibt es dort und im Film einen Unterschied, ist das ein Fund.
