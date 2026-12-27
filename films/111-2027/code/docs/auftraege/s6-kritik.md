# Persönlicher Auftrag: Kritik mit Ausbesserung am Schluss

Zuerst vollständig lesen: `docs/auftraege/kritik-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`). Alles darin gilt Wort für Wort. Hier steht nur, was für deinen Teil dazukommt.

## Dein Teil
- Schluss, Zeilen S.01 bis S.38 und Abspann, 914,71 bis 1.055,67 s im Film (15:14,7 bis 17:35,7). `CHUNKS=s6`.
- Davor liegt eine Werbepause: harter Schnitt bei 914,71. Die ersten zwei Sekunden müssen jemanden zurückholen, der gerade eine Werbung gesehen hat.
- Nachbar, nur zum Ansehen: Station 5 in `/tmp/claude-0/krit/s5/s5-vorschau.mp4` (beginnt bei 770,37 s). Der Hook in `/tmp/claude-0/krit/a/voll/voll.mp4` (beginnt bei 0 s) ist wichtig, denn S.35 bis S.38 antworten auf seine ersten Bilder.
- Wow-Momente: S.22 mit S.23 (987,08 bis 994,6 s, zehn Ringe zählen herunter, Mitternacht) und S.38 mit dem Abspann (ab 1.036,66 s, die neun Landungen).
- **Das letzte Bild ist das, mit dem der Film im Kopf bleibt.** Nimm dir für 1.031 bis 1.055 s mehr Zeit als für jede andere Stelle.

## Deine Dateien
`scenes/s6.mjs`, alle `lib/s6_*.mjs`, `docs/geraeusche-s6.md` (nur anpassen, wo sich eine Zeit oder ein Ding ändert).
- **Der erste Schnitt hat feste Maße:** Hängelampe bei (960, 90), ihr Lichtfleck um (960, 800) mit den Halbachsen 430 × 120, genau wie der Strahl im letzten Bild von Station 5.
- **Der Abspann hat freie Flächen:** ab 1.040,67 s links x 100 bis 740 und rechts x 1180 bis 1820, beide y 170 bis 530, dazu ein Kreis von rund 150 px um (960, 150). Dort nur ruhiger Himmel. YouTube legt Karten darüber.
- `lib/s6_quick.mjs` nennt die schnellen Stellen für die Bewegungsunschärfe. Änderst du dort eine Bewegung, zieh die Zeiten nach.
- Große Flächen bei langsamer Kamera mit `evenGrain` (`lib/s6_teile.mjs`) zeichnen, sonst wechselt das Korn in einem einzigen Bild.

## Material
Alles in `/tmp/claude-0/krit/s6/`:
- `s6-vorschau.mp4` (halbe Größe, ohne Ton, beginnt bei 914,71 s)
- `bogen-*.jpg` oder `bogen.jpg`: der ganze Schluss in kleinen Bildern
- `wege/`: jeder Übergang Bild für Bild
- `pruefen-py.txt`, `spruenge/`: Messwerte und Bilder vor und nach jedem gemeldeten Sprung. `pruefen.mjs` lief zuletzt über alles und war in Ordnung bis auf den Hinweis, dass S.16 nur 0,8 s ohne Übergang steht.
- Eigene Ablage: `/tmp/claude-0/krit/s6/arbeit/`

## Das Ergebnis
- Ergebnisdatei (Noten, Funde, Muss, Kann, „Bleibt so“): `/tmp/claude-0/krit/s6/ergebnis.md`, vor der ersten Änderung am Code fertig geschrieben
- Letzte Nachricht wortgleich: `/tmp/claude-0/krit/s6/bericht.txt`
- Nach jedem größeren Stück deiner Ausbesserung sichern: `bash /tmp/claude-0/sichern.sh s6 "S.01 bis S.12 nach der Kritik"`. Das legt nur deine Dateien in den Branch. Sonst nichts selbst einchecken.

## Was für den Schluss besonders gilt
- KJ, sein Vater, Rebecca Ahrens-Nicklas und Jack Clark sind echte Menschen. KJ und Clarks Kind sind nie mit Gesicht zu sehen, nichts wirkt krank oder ängstlich.
- S.26 bis S.29: belegt sind ein Kind mit Fieber, das ganze Wochenende, eine Spielküche, mehrere Teepartys und immer neue Eis am Stiel. Mehr zeigen wir nicht.
- S.22: Jede Zahl gehört zu genau einem Ring, der fällt. Wenn „one“ gesprochen wird, steht die 1.
- S.14 bis S.20 sind sieben kurze Sätze in 13 Sekunden. Achte dort besonders auf das Tempo.

## Was der Bau-Agent selbst als schwach gemeldet hat
Bilde dir zuerst dein eigenes Urteil. Lies diese Liste erst, wenn deine Noten stehen, und entscheide dann bei jedem Punkt: Muss, Kann oder in Ordnung.
- S.16 steht nur 0,8 s frei.
- S.05 ist rund 2,5 s ruhig (931,0 bis 933,5 s).
- In S.09 ist die untere Hälfte des Feldes dunkel.
- Das neunte Flugzeug setzt 3,6 s vor dem Ende auf, damit es ausrollen und das letzte Bild ruhig stehen kann.
- Vier Hinweise SPRUNG am Bildrand sind angesehen und als Bewegung eingestuft: 923,30 · 935,20 · 990,27 · 1.001,70 s.
- Die Körnung am dünnen Zaun der Schule wechselt bei 1.025,80 s einmal.

In der Bildliste und im Bewegungsplan steht, was wirklich gebaut wurde (`docs/shots.md`, `docs/MOTION.md`). Gibt es dort und im Film einen Unterschied, ist das ein Fund.
