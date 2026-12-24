# Prüfpunkte: was jede Szene in diesem Stil können muss

Gesammelt aus den Kritikrunden an Film #123 (Hook 7 → 7,5 → 8,5, die Teile 1 bis 3 je 7,5). **Der Bau-Agent baut danach, der Motion-Kritiker benotet danach.** Neue Lehren kommen
hier dazu, nicht in die Briefe einzelner Filme.

## So arbeitet der Motion-Kritiker

1. Er hat frischen Kontext und baut nicht selbst. Er bekommt: Vorschau der Station als Video, Bogen mit einem Bild alle 0,5 s, jeden Übergang als Streifen mit 12 Bildern, `docs/shots.md`, `docs/MOTION.md`, die geprüften Fakten und die Bilder in [`referenz/`](referenz/).
2. **Zuerst die Werkzeuge:** `pruefen.mjs` und `pruefen.py`. Jeder Fund, der bleibt, ist ein Muss-Punkt.
3. **Dann ohne Ton:** Für jeden Satz aufschreiben, was das Bild allein sagt. Erst danach mit dem Satz vergleichen.
4. **Neben die Referenzbilder legen:** Welches Bild fiele dort ab, und woran liegt es: Licht, Maßstab, Tiefe, Form?
5. **Noten festlegen, bevor er frühere Runden liest:** Bild zeigt den Satz · Bewegung und Kamera · Übergänge · Abwechslung · Gesamt. 8 heißt sendefähig: Neben den Referenzbildern fällt nichts ab.
6. **Die fünf schwächsten Szenen:** was stört (mit Zeit), was stattdessen zu sehen sein soll (ein anderes Bild, kein „schöner machen“), Stelle im Code.
7. Muss-Liste, Kann-Liste und „Bleibt so“, damit Gutes nicht mit umgebaut wird. Alles in `docs/motion-kritik.md`.
8. Frei ist eine Station ab Gesamtnote 8 ohne offenen Muss-Punkt, nach höchstens drei Runden.

## Bild

- [ ] Ein Fremder versteht den Satz ohne Ton aus dem Standbild. Kein Symbol mit Schlagwort in der Mitte, kein Text auf leerem Verlauf.
- [ ] Ein Licht. Man sieht, woher es kommt, und Wand, Boden, Kanten und Schatten gehorchen ihm.
- [ ] Etwas ist riesig, etwas ist klein. Mindestens drei Ebenen, etwas ist angeschnitten.
- [ ] Körper statt flacher Karten: Dinge haben eine helle und eine dunkle Seite und stehen auf etwas.
- [ ] Kein totes Bilddrittel, kein leeres erstes Bild. Das allererste Bild des Films ist fehlerfrei.
- [ ] Schatten sind als das zu erkennen, was sie wirft.

## Übergänge

- [ ] Bei `u = 0` steht genau das alte Bild da, bei `u = 1` genau das neue. Nichts springt um ein paar Prozent, kein Schatten, kein Seil, kein Etikett.
- [ ] Ein Ding aus Bild A ist sichtbar das Ding in Bild B, an derselben Stelle. Wer nur überblendet, hat noch keinen Übergang.
- [ ] Nirgends ein leeres, schwarzes oder einfarbiges Bild dazwischen, keine Doppelbelichtung. Ein Schleier deckt höchstens gut die Hälfte.
- [ ] 1,2 bis 1,5 s mit Landung auf dem Wort. Der Wow-Moment bekommt Zeit und ist nicht vor seinem Wort vorbei.
- [ ] Kreisblenden höchstens einmal im Hook.

## Bewegung

- [ ] Nichts erscheint, verschwindet oder kippt in einem einzelnen Bild.
- [ ] Nichts steht länger als 2 s still, und nichts zappelt: ein bis zwei Bewegungen gleichzeitig.
- [ ] Höchstens drei Blitze in einer Sekunde, auch bei Zeitraffer, Tag und Nacht, vorbeiziehenden Lichtern und Bildschirmen.
- [ ] Akzente sitzen auf ihrem Wort, höchstens zwei Bilder daneben. Ein Schild erscheint mit dem Wort, nicht eine halbe Sekunde davor.
- [ ] Sätze über 5 s haben zwei bis drei Beats.

## Figuren

- [ ] Sie stehen und gehen auf sichtbarem Boden, beide Beine sind vor dem Grund lesbar, die Füße rutschen nicht.
- [ ] Arme sind durchgehend geführt und hängen am Körper. Was sie halten, liegt wirklich in der Hand und hat die richtige Größe.
- [ ] Der Kopf dreht nie weiter als über die Schulter. Ein Telefon zeigt seinen Bildschirm dem, der es liest. Im Gesicht liegen keine Punkte oder Linien.
- [ ] Eine Mantelfarbe je Person, den ganzen Film. Niemand sonst trägt Gelb oder Orange.
- [ ] Wer von einem Bild ins nächste geht, ist dort noch da: gleiche Leute, gleiche Zahl.

## Schrift, Zahlen, Zitate

- [ ] Zahlen, Rechnungen und Etiketten stimmen in jeder Lesart. („MORE THAN −90 %“ sagt das Gegenteil. Eine Gutschrift, die sich aus den gezeigten Zahlen nicht ergibt, fällt auf.)
- [ ] Zitate stehen Wort für Wort und in Anführungszeichen da. Der Name ist vom ersten Wort an lesbar und bleibt, bis das Zitat vorbei ist. Daneben steht kein erfundener Satz.
- [ ] Um ein Zitat herum lebt eine Szene, die auf die Wörter reagiert.
- [ ] Nichts ist verdeckt oder angeschnitten, nichts liegt unter `y = 885`.
- [ ] Karten zeigen den richtigen Ort.

## Abwechslung

- [ ] Dieselbe Aufteilung (Ding in der Mitte, Text links, Kreis oben …) kommt nicht zweimal hintereinander.
- [ ] Ort, Blickrichtung und Maßstab wechseln: frontal, Draufsicht, Untersicht, Schnitt, ganz nah, über die Schulter.
- [ ] Die Farbwelt wechselt je Station, innerhalb der Palette.
- [ ] Kein Motiv aus einem früheren Film und keines aus den Referenzbildern.
