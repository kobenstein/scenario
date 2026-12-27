# Persönlicher Auftrag: Kritik mit Ausbesserung an Station 5

Zuerst vollständig lesen: `docs/auftraege/kritik-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`). Alles darin gilt Wort für Wort. Hier steht nur, was für deinen Teil dazukommt.

## Dein Teil
- Station 5, Zeilen 5.01 bis 5.37, 770,34 bis 914,71 s im Film (12:50,3 bis 15:14,7). `CHUNKS=s5`.
- Davor und danach liegt je eine Werbepause: harter Schnitt bei 770,34 und bei 914,71.
  Die ersten zwei Sekunden müssen jemanden zurückholen, der gerade eine Werbung gesehen hat. Die letzten zwei dürfen ihn nicht gehen lassen.
- Nachbarn, nur zum Ansehen: Station 4 in `/tmp/claude-0/krit/s4/arbeit/neu/station4.mp4` (beginnt bei 580,49 s), der Schluss in `/tmp/claude-0/krit/s6/s6-vorschau.mp4` (beginnt bei 914,71 s), Hook und Station 1 in `/tmp/claude-0/krit/a/voll/voll.mp4` (beginnt bei 0 s).
- Wow-Momente: 5.12 (827,64 s, die Landung), 5.17 (849,39 s, zwei Menschen in der Kanzel), 5.24 (877,21 s, das YES). Dazu 5.35 bis 5.37 (ab 906 s): Der Tower, um den es den ganzen Film ging, ist in Wirklichkeit der Neubau dieser Klinik.

## Deine Dateien
`scenes/s5.mjs`, alle `lib/s5_*.mjs`, `docs/geraeusche-s5.md` (nur anpassen, wo sich eine Zeit oder ein Ding ändert).
- **Der erste Schnitt hat feste Maße:** 5.01 beginnt mit dem Bündel genau dort, wo im letzten Bild von 4.51 der Schatten des Babys lag (volle Größe: x 850 bis 1055, y 465 bis 600, Licht um (950, 540)).
- **Der letzte Schnitt auch:** Strahl von oben aus (960, 90), rund 110 px breit, Lichtfleck um (960, 800). Daraus wird in S.01 die Küchenlampe.
- `lib/s5_quick.mjs` nennt die schnellen Stellen für die Bewegungsunschärfe. Änderst du dort eine Bewegung, zieh die Zeiten nach.
- Tagbilder werden mit `deepen` vertieft. Nie das eigene Blatt lesen (`ctx.drawImage(ctx.canvas…)`), sonst geht im Endrender die Unschärfe verloren.

## Material
Alles in `/tmp/claude-0/krit/s5/`:
- `s5-vorschau.mp4` (halbe Größe, ohne Ton, beginnt bei 770,37 s)
- `bogen-*.jpg` oder `bogen.jpg`: die ganze Station in kleinen Bildern
- `wege/`: jeder Übergang Bild für Bild
- `pruefen-py.txt`, `spruenge/`: Messwerte und Bilder vor und nach jedem gemeldeten Sprung. `pruefen.mjs` lief zuletzt über alles, gemeldet wurden nur Schriftstellen (829,0 · 904,25 bis 905,0 · 907,75).
- Eigene Ablage: `/tmp/claude-0/krit/s5/arbeit/`
- In der Vorschau ist am Ende des zweiten Clips (874,0 bis 874,3 s) noch kurz eine Nahaufnahme der Mutter zu sehen. Das ist schon behoben, der Clip hält jetzt sein letztes Bild.

## Das Ergebnis
- Ergebnisdatei (Noten, Funde, Muss, Kann, „Bleibt so“): `/tmp/claude-0/krit/s5/ergebnis.md`, vor der ersten Änderung am Code fertig geschrieben
- Letzte Nachricht wortgleich: `/tmp/claude-0/krit/s5/bericht.txt`
- Nach jedem größeren Stück deiner Ausbesserung sichern: `bash /tmp/claude-0/sichern.sh s5 "5.01 bis 5.12 nach der Kritik"`. Das legt nur deine Dateien in den Branch. Sonst nichts selbst einchecken.

## Was für diese Station besonders gilt
- KJ, seine Eltern und Rebecca Ahrens-Nicklas sind echte Menschen. KJ ist im gezeichneten Bild nie mit Gesicht zu sehen, nichts wirkt krank oder ängstlich. 5.03 (die Hälfte der Babys stirbt) bleibt ganz still.
- Die zwei echten Clips (5.05, 5.22) stehen fest. Beurteile nur, wie sie sich öffnen und schließen.
- Es ist die wärmste Station des Films. Frag dich bei 5.17 bis 5.24, ob man etwas fühlt.

## Was der Bau-Agent selbst als schwach gemeldet hat
Bilde dir zuerst dein eigenes Urteil. Lies diese Liste erst, wenn deine Noten stehen, und entscheide dann bei jedem Punkt: Muss, Kann oder in Ordnung.
- Acht der 17 Übergänge öffnen das neue Bild als weiche Scheibe aus dem gemeinsamen Ding (777,7 · 812,8 · 830,6 · 839,6 · 844,8 · 849,2 · 879,3 · 896,0 s).
- 5.13, 5.14 und die Tagbilder 5.25 bis 5.33 sind heller als das Ziel (Mittel um 100 statt höchstens 90).
- Am unruhigsten ist der Flug an der Ventilwand (812,9 bis 813,8 s).
- 5.09 bis 5.11 haben dreimal Schrift oben links und Ring oder Schalter rechts.
- 861,6 bis 862,0 geht die Ärztin vor der Mutter vorbei, beide Blautöne verschmelzen kurz. 893,3 bis 893,6 klappt das Flutlicht sehr schnell auf. 905,2 sieht man eine feine Fuge in den Bodenplatten.
- In gemeinsamen Teilen: feine senkrechte Linie in den Hosen der Eltern (`legShape` im Bausatz, 853,5 und 862,6), unsauberer Hals am Hebel (`lib/switch.mjs`, 878,6). Diese Dateien änderst du nicht, aber sag mir, ob es ein Muss ist.

In der Bildliste und im Bewegungsplan steht, was wirklich gebaut wurde (`docs/shots.md`, `docs/MOTION.md`). Gibt es dort und im Film einen Unterschied, ist das ein Fund.
