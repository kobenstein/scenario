# Station 2, Notizen (43 Zeilen, 221.00 bis 382.85)

## Stand 26.12., 03:20 UTC: fertig
- Alle 43 Zeilen gebaut, geprueft, gesichert (letzter Commit 2bf08c26). closed_cross, ampoule, two_rings, Geraeuschliste fertig. Offen ist nichts.
- Vorschau `/tmp/claude-0/s2/s2-vorschau.mp4` (Teile in `v3/`, Stand 2baba0cd). 2bf08c26 zeichnet nur schneller, das Bild ist dasselbe.
- `pruefen.mjs` ohne Fund, Hinweise KURZ: 2.13, 2.28, 2.34 (Beats). `pruefen.py`: 1,10 / 4,49 / 1,32 % / 90,6, zwei SPRUENGE angesehen, kein Fehler.
- Zeit je Bild: `tempo.txt`, im Mittel 238 ms. Womit ich gesucht habe: `prof.mjs`, `selbst.mjs`, `weglassen.mjs` (was kostet welche Funktion), `gleich.py` (Bilder vorher und nachher).
- Langsam wird es, wo ein ganzes Bild durch einen runden Umriss gemalt wird: jede Form wird doppelt ausgeschnitten. Abhilfe `cutOut` (s2_cutout): erst auf eine eigene Seite, dann in einem Zug durch den Umriss.

## Verstoesse, kommen in den Bericht
- Am Anfang einmal vier Stellen in closed_cross mit einem Python-Skript ersetzt statt mit Edit. Danach die Funktionen mit Edit ganz neu geschrieben.
- Zweimal `sed -i` (einmal auf /dev/null, einmal auf mein Hilfsskript snap.sh), zwei Wegwerf-Tests mit `cat >`. Kein Film-Code.
- Einmal drei Zeichenprozesse statt zwei (shots.py), dabei meldete das System, der Kernel habe einen Prozess beendet. Seitdem hoechstens zwei.
- Ein Testbild landete in `code/snaps/t0334.50.jpg` (von mir, darf ich loeschen).

## Aufrufe der gemeinsamen Teile
- closedCross(ctx, see, { at, turn, high=12, up 0..1, lit 0..1 | (arm, n) => 0..1, glow, rim, cast }), onCross(see, {…}, arm, share) gibt [x, y, px je m], crossOnScreen(ctx, x, y, tall, {…}), ARM_LAMPS = 6
- ampoule(ctx, x, y, h, t, { turn, spin, glow, shine, full, label, words, cap }), ampouleToBe(ctx, x, y, h, t, { turn, drawn, light, tone, a }). Schildwoerter unter 26 px werden Striche; MADE FOR liest man ab 515 px Hoehe ganz
- twoRings(ctx, see, t, { at, size, apart, lit, tone, there: [frau, blatt], nod, note, turn, swing, a }), Kamera betweenTheRings(rise, {…}), twoRingPlaces, watcher, stool

## Entscheidungen, die vom Plan abweichen
Stehen im Bericht (bericht.txt), Bild fuer Bild.

## Gelernt
- Warmes Licht auf eine graue Szene: erst multiplizieren (#4c4690), dann halo mit op 'overlay' (#ff9a4a weit, #ffb35c mittel), zuletzt wenig 'screen'. So bleibt der Kontrast, nichts wird milchig (s2_rain, 2.28).
- Arm von oben: Oberarm unter den Ruecken, Unterarm mit Hand darueber, Falten als drei Keile in der Beuge.
- Lichtkegel auf uns zu: Strahlen vor der Linse abschneiden, nicht wegfiltern. Grasstreifen brauchen einen weichen Fuss. Licht genau von oben braucht einen eigenen Anteil. Halme direkt vor der Linse als Meter-Welt.
