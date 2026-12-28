# Prüfpunkte: was jede Szene in diesem Stil können muss

Gesammelt aus den Kritikrunden an Film #123 (Hook 7 → 7,5 → 8,5, die Teile 1 bis 3 je 7,5) und #113. **Der Bau-Agent baut danach, der Motion-Kritiker benotet danach.** Neue Lehren kommen
hier dazu, nicht in die Briefe einzelner Filme.

## So arbeitet der Motion-Kritiker

**Stil und Motiv sind zwei getrennte Urteile.** Die Referenzbilder zeigen, *wie* gezeichnet wird: Licht, Schatten, Korn, Formen, Größenverhältnisse, Tiefe, Bewegung. Sie sagen nichts darüber, *was* zu sehen sein soll.
Ein Film, der so gut gemacht ist wie #123 und nichts daraus zeigt, ist genau richtig. Ein Film, der eine goldene Tür zeigt, weil #123 eine hatte, ist falsch, auch wenn sie schön gezeichnet ist.
Gleiche Motive sind darum nie ein Plus und andere Motive nie ein Minus.

1. Er hat frischen Kontext und an dieser Station nichts gebaut. Er bekommt: Vorschau der Station als Video, Bogen mit einem Bild alle 0,5 s, jeden Übergang als Streifen mit 12 Bildern, `docs/shots.md`, `docs/MOTION.md`, die geprüften Fakten, die [Motivliste](../films/MOTIVE.md) und die Bilder in [`referenz/`](referenz/).
2. **Zuerst die Werkzeuge:** `pruefen.mjs` und `pruefen.py`. Jeder Fund, der bleibt, ist ein Muss-Punkt. Jeden `SPRUNG` als Ausschnitt ansehen (`--ausschnitte`): Die meisten sind harmlos, einzelne sind echt. `TEMPO` und `KURZ` sind Hinweise für sein Auge.
3. **Dann ohne Ton:** Für jeden Satz aufschreiben, was das Bild allein sagt. Erst danach mit dem Satz vergleichen.
4. **Note für eigene Motive, bevor er die Referenzbilder öffnet:** Für jedes Bild Ding, Ort und Blickwinkel notieren und mit der Motivliste vergleichen: Filme im Bau, zuletzt erschienene Filme, die Motive von #123. Maßstab ist der Zuschauer: Würde jemand, der die anderen Filme kennt, sagen „das Bild habe ich schon gesehen“? Dann ist es ein Muss-Punkt, und die Note bleibt bei höchstens 6, bis es neu gezeichnet ist. Dasselbe Ding an einem anderen Ort, anders gesehen und mit anderer Bedeutung ist kein Treffer. 10 heißt: Jedes dieser Bilder kann es nur in diesem Film geben.
5. **Note für den Stil, erst jetzt mit den Referenzbildern:** Er stellt sich das Motiv dieses Films in der Hand desselben Zeichners vor. Wären Licht, Schatten, Form, Maßstab und Tiefe dort besser? Genau das ist der Fund. Was auf dem Referenzbild zu sehen ist, spielt keine Rolle.
6. **Alle Noten festlegen, bevor er frühere Runden liest:** Bild zeigt den Satz · Stil · Eigene Motive · Bewegung und Kamera · Übergänge · Abwechslung · Gesamt. 8 heißt sendefähig. Gesamt ist nie höher als Stil oder Eigene Motive.
7. **Die fünf schwächsten Szenen:** was stört (mit Zeit), was stattdessen zu sehen sein soll (ein anderes Bild, kein „schöner machen“), Stelle im Code. Der Vorschlag kommt aus der Welt dieses Films, nie aus einem Referenzbild und nie aus einem anderen Film.
8. Muss-Liste, Kann-Liste und „Bleibt so“, damit Gutes nicht mit umgebaut wird. Alles in `docs/motion-kritik.md`.
9. **Ausbessern darf er selbst, sobald alle Noten stehen:** kleine Muss-Punkte in einer Kopie des Filmordners beheben, rendern und als Diff mitliefern. Das spart eine ganze Runde. Der Film-Thread baut den Diff mit Edit ein und sieht jede geänderte Stelle danach Bild für Bild an (bei #113 erschien so ein Buch in einem einzigen Bild). Die nächste Runde benotet ein neuer Kritiker.
10. **Die zweite Runde ist kleiner** (REGELN §10 „Sparsam arbeiten“, gilt nicht für #110 und #116): Der neue Kritiker sieht den Bogen der ganzen Station einmal, dann nur die geänderten Stellen, die fünf schwächsten Szenen und die Funde der Werkzeuge. Punkt 6 gilt auch hier: Welche Stellen das sind, sagt ihm der Auftrag, die alten Noten nicht.
11. Frei ist eine Station ab Gesamtnote 8 ohne offenen Muss-Punkt, nach höchstens drei Runden.

## Bild

- [ ] Ein Fremder versteht den Satz ohne Ton aus dem Standbild. Kein Symbol mit Schlagwort in der Mitte, kein Text auf leerem Verlauf.
- [ ] Ein Licht. Man sieht, woher es kommt, und Wand, Boden, Kanten und Schatten gehorchen ihm.
- [ ] Etwas ist riesig, etwas ist klein. Mindestens drei Ebenen, etwas ist angeschnitten.
- [ ] Körper statt flacher Karten: Dinge haben eine helle und eine dunkle Seite und stehen auf etwas.
- [ ] Kein totes Bilddrittel, kein leeres erstes Bild. Das allererste Bild des Films ist fehlerfrei.
- [ ] Schatten sind als das zu erkennen, was sie wirft.
- [ ] Alle Schatten im Bild fallen in dieselbe Richtung, auch die der Menschen. Ein Oval unter den Füßen ist kein Schatten.

## Übergänge

- [ ] Bei `u = 0` steht genau das alte Bild da, bei `u = 1` genau das neue. Nichts springt um ein paar Prozent, kein Schatten, kein Seil, kein Etikett.
- [ ] Ein Ding aus Bild A ist sichtbar das Ding in Bild B, an derselben Stelle. Wer nur überblendet, hat noch keinen Übergang.
- [ ] Nirgends ein leeres, schwarzes oder einfarbiges Bild dazwischen, keine Doppelbelichtung. Ein Schleier deckt höchstens gut die Hälfte.
- [ ] 0,9 bis 1,5 s mit Landung auf dem Wort, danach kommt das Auge eine halbe Sekunde an. Der Wow-Moment bekommt Zeit und ist nicht vor seinem Wort vorbei.
- [ ] Kreisblenden höchstens einmal im Hook.
- [ ] Jeder Übergang ist Bild für Bild angesehen (`streifen.py`). Zwei Bilder lang ein Keil über dem halben Bild: Das hat im Hook von #111 kein Werkzeug gemeldet.
- [ ] Was an der Linse vorbeizieht, ist ausgeblendet, bevor es neben ihr liegt.

## Bewegung

- [ ] Nichts erscheint, verschwindet oder kippt in einem einzelnen Bild.
- [ ] Im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Kurze Sätze sind Beats im laufenden Bild.
- [ ] Nichts steht länger als 2 s still, und nichts zappelt: ein bis zwei Bewegungen gleichzeitig.
- [ ] Höchstens drei Blitze in einer Sekunde, auch bei Zeitraffer, Tag und Nacht, vorbeiziehenden Lichtern und Bildschirmen.
- [ ] Akzente sitzen auf ihrem Wort, höchstens zwei Bilder daneben. Ein Schild erscheint mit dem Wort, nicht eine halbe Sekunde davor.
- [ ] Sätze über 5 s haben zwei bis drei Beats.

## Figuren

- [ ] Sie stehen und gehen auf sichtbarem Boden, beide Beine sind vor dem Grund lesbar, die Füße rutschen nicht.
- [ ] Arme sind durchgehend geführt und hängen am Körper. Was sie halten, liegt wirklich in der Hand und hat die richtige Größe.
- [ ] Der Kopf dreht nie weiter als über die Schulter. Ein Telefon zeigt seinen Bildschirm dem, der es liest. Im Gesicht liegen keine Punkte oder Linien.
- [ ] Menschen sind nie durchsichtig. Sie gehen aus dem Bild, oder die Kamera fährt an ihnen vorbei.
- [ ] Eine Mantelfarbe je Person, den ganzen Film. Niemand sonst trägt Gelb oder Orange.
- [ ] Wer von einem Bild ins nächste geht, ist dort noch da: gleiche Leute, gleiche Zahl.

## Schrift, Zahlen, Zitate

- [ ] Zahlen, Rechnungen und Etiketten stimmen in jeder Lesart. („MORE THAN −90 %“ sagt das Gegenteil. Eine Gutschrift, die sich aus den gezeigten Zahlen nicht ergibt, fällt auf.)
- [ ] Zitate stehen Wort für Wort und in Anführungszeichen da. Der Name ist vom ersten Wort an lesbar und bleibt, bis das Zitat vorbei ist. Daneben steht kein erfundener Satz.
- [ ] Um ein Zitat herum lebt eine Szene, die auf die Wörter reagiert.
- [ ] Nichts ist verdeckt oder angeschnitten, nichts liegt unter `y = 885`.
- [ ] Jedes Wort steht mindestens 0,8 s ganz und frei da, bevor die Kamera losfährt. Vor dem Wort, auf das es ankommt, fliegt nichts vorbei.
- [ ] Karten zeigen den richtigen Ort.

## Abwechslung

- [ ] Dieselbe Aufteilung (Ding in der Mitte, Text links, Kreis oben …) kommt nicht zweimal hintereinander.
- [ ] Ort, Blickrichtung und Maßstab wechseln: frontal, Draufsicht, Untersicht, Schnitt, ganz nah, über die Schulter.
- [ ] Die Farbwelt wechselt je Station, innerhalb der Palette.

## Eigene Motive

- [ ] Kein Motiv aus den Referenzbildern, aus den letzten zehn Filmen oder aus einem Film, der gerade gebaut wird. Maßgeblich ist die [Motivliste](../films/MOTIVE.md).
- [ ] Verlangt der Text ein Ding, das dort steht, hat es hier einen anderen Ort, eine andere Perspektive und ein anderes Licht.
- [ ] Abgenutzte Dinge (leerer Stuhl, Stadt mit angehenden Fenstern, Lupe, Preisschild …) höchstens einmal im Film und nur, wenn der Satz sie nennt.
- [ ] Neue starke Bilder und feste Zeichen dieses Films stehen in der Motivliste.
- [ ] Was zur Handschrift des Kanals gehört (Korn, ein Licht, Figuren ohne Gesicht, gelber Mantel, Cyan-Scheibe als Maschine), ist kein Motiv und kostet nichts.
