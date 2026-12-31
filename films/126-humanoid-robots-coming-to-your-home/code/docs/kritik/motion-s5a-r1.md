# Motion-Kritik · Film 126 · Teil 5a, Runde 1

Geprüft: Filmsekunde 876,9 bis 960,34 (14:36,9 bis 16:00,3), Zeilen 5.01 bis 5.29, dazu die Naht aus Clip C1 und die Naht nach 5.30. Grundlage: Vorschau 960×540, Einzelbilder in 1080p aus der Kopie, jeder Übergang Bild für Bild, ohne Ton. Alle Zeiten in Filmsekunden.
Bearbeitet und benotet von `claude-opus-5-6`, an diesem Teil vorher nichts gebaut. Reihenfolge: Note für die Motive, dann die Referenzbilder, dann alle Noten, erst danach `s5a-verdacht.md`, die Vorrunden und das Ausbessern.

**Werkzeuge vorher** (alte Vorschau): `pruefen.mjs` 12 Stücke, kein Fund, am schnellsten 913 bis 920 (3,1 s je Bild, 2,1 s ohne Übergang) und 935 bis 943 (3,8 und 2,7 s). `pruefen.py` 1 Sprung bei 877,20 (der kleiner werdende Clip, harmlos), kein harter Schnitt, Bewegung 0,90 (p90 5,33), Stillstand 1,92 %, Helligkeit 97,5. `blitz.py` 178 Stellen, `plopp.py` 16, `zurueck.py` 38.
**Werkzeuge nachher** (`nachher.mp4`): `pruefen.mjs` 12 Stücke und beide Nähte, kein Fund, Tempo gleich. `pruefen.py` 2 Sprünge, beide harmlos (877,20 wie vorher; 897,93: die Unterkante des neuen Bildes verlässt das Bild). Den „harten Schnitt“ bei 884,07 gibt es nicht, es ist die schnellste Stelle der Fahrt in die Höhle, so lang und so weich wie vorher. Bewegung 0,86 (p90 5,36), Stillstand 1,68 %, Helligkeit 97,7. `blitz.py` 153, `plopp.py` 16, `zurueck.py` 34. Was neu war oder herausstach, habe ich Bild für Bild angesehen. Dabei fielen erst am Ende die Schilder in 5.12 auf, die `blitz.py` schon in der alten Fassung gemeldet hatte (siehe Kann).

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

Die Noten gelten für die Vorschau **vor** dem Ausbessern. Meine Einschätzung danach, keine Note: 8,5 · 8 · 8,5 · 8 · 8,5 · 8,5 · gesamt 8. Benoten muss die neue Fassung in Runde 2 ein anderer Kritiker.

**Zwei Sätze:** Ab der Klingel (912) ist der Teil stark: Türen durch die Zeit, der Mensch, der aus dem Körper davongleitet, das IN, das in die Lücke fällt, und die Kette vor dem Spalt sind Bilder, die man weitererzählt. Von der 8 hielt ihn die erste Hälfte ab: Der Anfang war 2,6 s fast leer und dunkel, und das wichtigste Bild, das goldene Zimmer auf „the best thing“, stand nur eine gute halbe Sekunde.

Warum die Noten so sind:
- **Bild zeigt den Satz:** Bis auf wenige Stellen versteht man jede Zeile ohne Ton. Halb: 5.01/5.02 (was fällt da?), 5.07 (Klopfen ohne Weg, die Antwort nur ein Flackern), 5.09 (zu kurz), 5.10 (wer drückt?), 5.19 (PERSON nur 0,35 s zu lesen), 5.25 (Warten von einer halben Sekunde).
- **Stil:** Palette, Korn, ein Licht und Maßstab stimmen fast überall. Darunter lagen 5.01/5.02 (nichts im Bild), 5.10/5.11 (zwei Hände im leeren Farbverlauf), 5.08 (linke Bildhälfte leere Wand), 5.19 (kleine Tür in flacher blauer Wand) und die ovalen Flecken unter deinen Füßen in 5.09, 5.16 und 5.25, während der Roboter daneben einen echten Schatten wirft.
- **Bewegung:** Median 0,90, das ist lebendig. Zu hastig war es dort, wo es ruhig sein müsste (5.09, 5.25), und tot dort, wo man wartet (927,4 bis 928,25 bewegte sich nichts).
- **Übergänge:** Ideen sehr gut (Tapete wird Decke, Decke wird Jalousie, Lichtring wird Klingel, I wird Finger). Unsauber waren 5.04 → 5.05, 5.11 → 5.12 und zweimal kurz nacheinander dieselbe senkrechte Fahrt (5.23 → 5.24, 5.25 → 5.26).

## Die drei Fragen aus dem Auftrag
- **Versteht man die Drehung ohne Ton?** Vorher halb, jetzt ja. Haken: Henry, Familie, der erstarrte Riese. Geschenk: Die Jalousie geht auf „best“ auf, das Zimmer ist golden, auf „machines“ gehen Augen und Brusttür an, und er grüßt dich mit der Bürste. Das stand vorher 0,66 s frei, jetzt 1,5 s. Kernfrage: WHO'S THERE? über allen Türen, SAME PERSON, der Mensch gleitet aus dem Körper davon, IN fällt in die Lücke. Dieser zweite Dreh war schon vorher ohne Ton klar und ist der stärkste Zug des Teils.
- **Clip C1 in die Lampe:** sauber. In der Kopie läuft das Mädchen weiter, bis der Clip 877,33 im Licht verschwindet, kein stehendes Bild, kein Rand. Angesehen mit `CHUNKS=s4b,s5a`, 876,0 bis 879,6.
- **Türen durch die Zeit:** Der Rhythmus sitzt. Fünf Doppelklopfer im festen Takt von rund einer Sekunde, vier davon auf dem Wort (thousands, called, words, closed). Nur der zweite (921,56) kommt 0,3 s nach „years“. Ich habe ihn gelassen, weil der gleichmäßige Takt mehr wert ist als dieses eine Wort. Jede Tür erkennt man sofort: Hausflur mit Sprechanlage, Fliegengitter an der Holzfassade, eisenbeschlagenes Tor mit Fackel, Bretterhütte, Fell vor der Höhle mit Handabdrücken. Ein Fehler war darin: Der Ärmel an der zweiten Tür war ocker wie deiner, man dachte, du klopfst selbst.

## Motiv-Abgleich
Kein Treffer in `films/MOTIVE.md`. Nah dran, aber eigen:

| Zeile | Bild | in der Nähe von | warum kein Treffer |
|---|---|---|---|
| 5.29 | Türspalt | #123, goldener Lichtspalt | kalt, mit Kette, Regen und einem abgeschalteten Riesen dahinter, kein Lichtstreifen |
| 5.17, 5.18 | Tür hinter Tür | Türenwand in 3.14 bis 3.19 dieses Films, #118 | hier in die Tiefe und durch die Zeit |
| 5.26 bis 5.29 | Tür in seiner Brust | #117, Taste in der Brust eines Riesen | anderes Ding, andere Bedeutung, gehört zu diesem Film |
| 5.03, 5.04 | Bett bei Nacht mit Lampe | #111, #118, Kinderbett | Henrys Bett mit der Höhle aus Decken |

Schwach, weil jeder Film über Roboter es zeigen könnte: 5.10/5.11, Roboterhand hält Menschenhand. Jetzt liegen beide auf deiner gestreiften Decke, das bindet sie an diese Geschichte. 5.12, der Berg als große Aufgabe, ist gewöhnlich; ihn retten der eigene Grat und der Riese mit der kleinen Figur auf der Schulter.

## Die fünf schwächsten Szenen
Alle fünf sind in der Kopie ausgebessert, jeweils im selben Bildgedanken.

1. **5.09 · 894,1 bis 897,3 · Die Jalousie geht auf.** Der Wendepunkt des Films, und das goldene Zimmer war nur 0,66 s frei zu sehen, erst nach dem Wort „best“. Die Bürste war oben abgeschnitten, unter dir lag ein Oval. Jetzt: Die Lamellen kippen doppelt so dicht nacheinander, auf „best“ fährt die Jalousie hoch, 895,83 bis 897,30 steht das Zimmer frei. Der Riese ist ganz im Bild, auf „machines“ gehen Augen und Brusttür an, dann grüßt er mit der Bürste.
2. **5.01/5.02 · 877,4 bis 880,0 · Him. Not the robot.** 2,6 s ein kleines Licht in leerem Dunkel, darin ein halbhoher Roboter, dessen Teile zu flachen Klingen wurden und wegflogen. Jetzt: Auf „Him“ schält das Licht einen Riesen aus dem Dunkel, höher als das Bild, von seinem Herzen aus beleuchtet. Auf „not the robot“ lässt ein Teil nach dem anderen los und fällt schwer nach unten. Übrig bleibt das Licht.
3. **5.10/5.11 · 897,5 bis 904,7 · Die Hand aus China.** Zwei Hände im leeren Verlauf, darunter ein ovaler Fleck, und man sah nicht, wer drückt. Jetzt: Sie liegen auf deiner gestreiften Decke im letzten Sonnenstreifen, der Schatten hat ihre Form. Erst drückst du (auf „China“), dann drückt sie zurück (auf „squeeze“).
4. **5.19 · 926,9 bis 930,8 · Die Glastür.** Kleine Tür in flacher blauer Wand, 0,85 s lang bewegte sich nichts, PERSON war nur 0,35 s zu lesen. Jetzt: Die Tür steht näher, fällt mit einem Schlag zu, das Schild darüber schwingt nach, im Licht unter der Tür treten zwei Füße heran, dann klopft es. SAME PERSON steht 1,1 s.
5. **5.11 → 5.12 · 904,6 bis 905,6 · Aus Falten wird der Grat.** Eine blaue Linie lief quer über die Hände, der Grat stand doppelt da, und die Linie schnitt DISHES und LAUNDRY durch. Jetzt: Die Kamera hebt den Blick, der obere Rand deiner Decke ist die Hügelkette, der Stoff wird Fels, dahinter steht die Nacht. Die Schilder kommen erst hoch, wenn der Grat an seinem Platz ist.

## Muss
Alles erledigt. Zeilennummern: meine Kopie, Ordner `films/126/code/`.

| Zeile · Sekunde | Was war, was ist | Behoben in |
|---|---|---|
| 5.01, 5.02 · 877,8 bis 879,9 | Siehe oben, Platz 2. | `scenes/s5a.mjs:14`, `lib/s5a_parts.mjs:75`, `:77`, `:88`, `:97`, `:193` |
| 5.04 · 881,9 bis 883,6 | Das Licht in der Höhle war kaum an, da fuhr die Kamera schon hinein (0,1 s frei). Jetzt rollt die Stange zügiger, auf „let him in“ geht das Licht an und steht 0,6 s. | `scenes/s5a.mjs:23`, `:24`, `:112` |
| 5.04 → 5.05 · 883,6 bis 884,7 | Neben der Treppe stand ein cremefarbener Streifen im Eingang der Höhle. Jetzt füllt die Treppe den Eingang immer ganz. | `lib/s5a_parts.mjs:243` |
| 5.08 · 890,6 bis 893,9 | Nach „froze“ blieb in seinem Visier ein bernsteinfarbener Punkt an, er sah lebendig aus. Die alte Bettdecke war von einem Bild zum nächsten weg (893,50), deine Arme sprangen. Jetzt ist das Visier dunkel, du lässt die Decke los und springst mit gestreckten Armen hinterher, sinkst ein, die Kissen hüpfen, und ein Zipfel schaut unter deiner Decke hervor. | `lib/s5a_parts.mjs:551`, `:571`, `:577`, `:604`, `:520` |
| 5.09 · 894,1 bis 897,3 | Siehe oben, Platz 1. | `scenes/s5a.mjs:114` bis `:120`, `lib/s5a_parts.mjs:680` |
| 5.10, 5.11 · 897,5 bis 904,7 | Siehe oben, Platz 3. | `lib/s5a_parts.mjs:772`, `:811`, `:845`, `:855`, `scenes/s5a.mjs:126` bis `:131` |
| 5.11 → 5.12 · 904,6 bis 905,6 | Siehe oben, Platz 5. | `lib/s5a_parts.mjs:944`, `scenes/s5a.mjs:124` |
| 5.17, zweite Tür · 921,3 bis 922,2 | Der Ärmel war ocker wie dein Mantel. Jetzt ziegelrot, Gelb gehört dir allein. | `lib/s5a_parts.mjs:1243` |
| 5.19 · 926,9 bis 930,8 | Siehe oben, Platz 4. | `scenes/s5a.mjs:57` bis `:71`, `lib/s5a_parts.mjs:1350`, `:1407`, `:1534` |
| 5.25 · 945,2 bis 946,2 | „And then you wait“ dauerte 0,55 s. Jetzt sind die zwei Paar Füße 1,0 s scharf und frei. | `scenes/s5a.mjs:85`, `:172` |
| 5.08, 5.09, 5.16, 5.25 | Unter dir lag ein Oval, der Roboter daneben warf einen echten Schatten. Jetzt fällt deiner in dieselbe Richtung. | `lib/s5a_parts.mjs:590`, `:697`, `:1164`, `:1852` |

## Kann
Erledigt:
- **5.23 → 5.24 · 942,8 bis 943,9:** Senkrechte Fahrt nach unten mit dunkler Naht, zwei Bilder übereinander, 3 s später dieselbe Fahrt nach oben. Jetzt fahren wir auf deine Faust zu, in die der Finger gerade zurückgegangen ist. Der Hintergrund wird unscharf, sie dreht sich zu uns und geht auf: darin liegen I und N (`lib/s5a_parts.mjs:1936`, `:1879`, `:1917`, `scenes/s5a.mjs:76`, `:82`, `:168`).
- **5.22 · 937,9 bis 939,1:** WHO'S IN THERE? steht 1,1 s statt 0,85 s (`scenes/s5a.mjs:164`).
- **5.03 · 880,2 bis 881,9:** Das Lampenlicht begann auf der rechten Wand mit harter Kante, wie von einer zweiten Lampe. Jetzt läuft es um die Ecke und wird nur schwächer (`lib/s5a_parts.mjs:182`, `:183`).
- **5.07 · 888,2 bis 889,6:** Das Klopfen hatte keinen Weg. Jetzt holt die Hand aus, und als Antwort legt sich von hinten der Schatten einer Hand auf die Tapete (`lib/s5a_parts.mjs:401`, `:415`, `:445`).
- **5.08 · 890,4 bis 894:** Links war nur leere Wand. Jetzt liegen dort dünne Sonnenlinien aus der geschlossenen Jalousie, sie bereiten 5.09 vor (`lib/s5a_parts.mjs:502`).
- **5.12 · 907 bis 912:** BEING THERE verschwamm auf der hellen Flanke. Jetzt ist es in den Fels gehauen, mit dunkler Kante (`lib/s5a_parts.mjs:937`).
- **5.12 · 905,5 bis 906,0 und 908,0 bis 909,4:** Die drei Schilder waren von einem Bild zum nächsten da, mitten vor dem Fels, und BATHROOM rutschte bei 908,2 vor dem Fels hinunter und war dann weg. Jetzt klappen sie wie in einem Aufstellbuch aus dem Boden hoch, eins nach dem anderen, und legen sich genauso wieder flach, wenn der Blick zum Gipfel geht. Der Riese stand bei 908,73 plötzlich unten links in der Ecke, jetzt kommt er von unten ins Bild (`lib/s5a_parts.mjs:912`, `:932`, `:903`, `scenes/s5a.mjs:139`, `:141`).
- **5.14/5.15 · 913,5 bis 914,6:** Der Klingelring lief über seine Socken. Jetzt läuft er darunter durch (`lib/s5a_parts.mjs:1049`).
- **5.15 → 5.16 · 916,9 bis 917,9:** Matte und Hauswand knickten ohne Perspektive. Jetzt kippt die Kamera wie um die Kante einer Schachtel (`lib/s5a_parts.mjs:1182`, `:1196`).
- **5.25 · 944,45:** Das N wurde per Blende zur Motte. Jetzt dreht es sich einmal um und ist eine (`lib/s5a_parts.mjs:1905`).
- **5.26 · 946,9 bis 949:** Zahl und SECONDS auf seiner Brust dunkler (`lib/s5a_parts.mjs:2022`).
- Kleine Dinge, in voller Größe gefunden: Kopfteil des Betts war oben gerade abgeschnitten, auch in der alten Fassung (`lib/s5a_parts.mjs:663`), Schnüre der Jalousie endeten im Nichts (`:705`), ein loser Schattensplitter am fallenden Arm (`:82`), der Schatten des Roboters ragte über die Verandakante (`:1153`), der Kopf der Nachbarin sah aus wie ein Helm (`:1748`).

Offen, kein neues Bild nötig:
- **5.29 → 5.30 · 960,10 bis 960,33** (`lib/s5b_parts.mjs`, `chainToThread()`, gehört zu Teil 5b, nicht angefasst): Die Kette fällt sauber, aber der Roboter im Spalt blendet sieben Bilder lang als Geist aus. Besser: Er tritt in 0,25 s nach rechts hinter das Türblatt (sein Bild rund 300 px nach rechts, auf den Spalt beschnitten), statt über `faded(ctx, 1 - dark, …)` zu verschwinden.
- 5.17 · 921,56: Der zweite Klopfer kommt 0,3 s nach „years“, siehe oben.
- 5.14 bis 5.16 · 912,4 bis 920,4: schnellste Strecke des Teils, 2,1 s je Bild ohne Übergang. Die Sätze sind kurz, jedes Bild ist sofort zu lesen.

Ein neues Bild, nicht nötig, aber besser:
- **5.25 → 5.26 · 946,20 bis 947,05, auf „ten“.** Heute fährt das neue Bild senkrecht über das alte, mit dunkler Naht dazwischen, die Motte fliegt voraus. Es ist die einzige solche Fahrt, die im Teil noch übrig ist. Besser wäre eine einzige Kamerafahrt an seinem Körper hoch: Start genau das Bild der Füße, Kamera am Boden, er von der Seite (`giant` mit `yaw` −78, Fuß bei [1530, 892], h 2300). In 0,85 s gleitet der Blick von den Socken über Knie und Hüfte bis zur Brust, dabei dreht er sich zu uns (`yaw` −78 → 0, x 1530 → 960, h 2300 → 2900, Fuß y 892 → 2500). Deine Seite mit Tapete und Hausschuhen zieht links unten aus dem Bild. Licht: links die warme Diele, die nach einem Drittel weg ist, rechts die Außenlampe, sie streift seine Kante, während wir an ihr vorbeifahren. Riesig ist die ganze Zeit sein Bein, dann sein Bauch, bildfüllend. Die Motte fliegt vor uns her und setzt sich bei 946,89 auf die Faust. Die letzten sechs Bilder blenden in das Bild der Brust über, das deckungsgleich liegt.

## Bleibt so
- 5.03/5.04: Henrys Zimmer in einer Fahrt, die Höhle aus Decken, das Mädchen am Vorhang. 5.04 → 5.05: der helle Eingang wird das erste Familienbild.
- 5.05/5.06: Treppe steil von unten, ein Bild hängt im Schatten, das Licht hinter der Tapete.
- 5.07 → 5.08: Die Tapete fällt dir in die Hände und ist die Decke. 5.08 → 5.09: Ihre Streifen werden die Lamellen. Für drei Bilder sieht man nur Streifen, das ist die Idee und löst sich sofort auf.
- 5.09 → 5.10: der Sonnenstreifen. 5.12/5.13: der Riese trägt die kleine Figur den Berg hinauf. 5.13 → 5.14: das Gipfellicht wird der Klingelring.
- 5.15: Ringelsocken genau von oben. 5.16: du und er, dazwischen nur ein Strich, die Motte als Einziges in Eile.
- 5.17: alle fünf Türen und ihr Takt. 5.18: Rückfahrt durch alle Türen, auf jeder WHO'S THERE?, das beste Stück des Teils.
- 5.19: Das Glas wird von der Faust aus klar. 5.19 → 5.20: Wer davor stand, steht jetzt klein in seiner Brust. 5.20: Der Mensch gleitet am Faden davon.
- 5.21/5.22: Die Lücke wartet, IN fällt genau auf „in“. 5.22 → 5.23: Das I wird dein Finger. 5.23: Hund und Nachbarin legen den Kopf schief.
- 5.24: zwei Buchstaben wie Wechselgeld. 5.26: zehn Finger. 5.27/5.28: SAM und die drei Schilder.
- 5.28 → 5.29: Die Schilder gehen aus, wir sind wieder drinnen, die Kette fängt. 5.29: Der Spion schaut wie ein Auge.

## Neue Zeitpunkte für den Ton
Filmsekunden der neuen Fassung. „Neu“ heißt: gab es vorher nicht. „Verschoben“: vorher stand es bei der Zeit in Klammern.

| Zeile | Sekunde | Was man sieht | verschoben? |
|---|---|---|---|
| 5.01 | 877,81 bis 878,35 | der Riese kommt aus dem Dunkel | verschoben (878,40 bis 878,87) |
| 5.02 | 878,95 · 879,02 · 879,08 · 879,15 · 879,20 | Kopf, rechter Arm, linker Arm, Rumpf, Beine lassen los, unten aus dem Bild bis 879,85, kein sichtbarer Aufprall | verschoben (878,93 bis 879,97) |
| 5.04 | 881,85 bis 882,45 | Vorhang der Höhle geht auf | nein |
| 5.04 | 881,95 bis 882,92 | die Stange rollt hinein | verschoben (882,00 bis 883,15) |
| 5.04 | 882,62 bis 883,00 | Licht in der Höhle geht an | verschoben (882,82 bis 883,35) |
| 5.06 | 886,44 bis 887,02 | du nimmst das Bild von der Wand (deine Hand greift ab 886,07 zu) | nein |
| 5.06 | 887,60 | deine Hand legt sich auf die Tapete | nein |
| 5.07 | 888,35 · 888,68 | du klopfst zweimal | nein |
| 5.07 | 888,98 · 889,32 | die Antwort von hinten, zweimal | nein, jetzt mit dem Schatten einer Hand |
| 5.08 | 890,61 | er erstarrt | nein |
| 5.08 | 893,10 | du wirfst die Decke, sie bläht sich | nein |
| 5.08 | 893,56 | du landest auf dem Bett | nein |
| 5.08 | 893,56 bis 893,87 | die Kissen hüpfen und fallen zurück | neu |
| 5.09 | 894,86 bis 895,46 | acht Lamellen klappen, alle 0,045 s eine | verschoben (ab 894,92, alle 0,09 s) |
| 5.09 | 895,31 bis 895,83 | die Jalousie rauscht hoch | verschoben (895,81 bis 896,41) |
| 5.09 | 896,29 bis 896,61 | Augen und Brusttür gehen an | verschoben (896,39 bis 896,79) |
| 5.09 | ab 896,39 | er grüßt mit der Bürste | neu |
| 5.10 | 899,21 bis 899,56 | du drückst ihre Hand | neu |
| 5.10 | 900,04 bis 900,66 | sie drückt zurück | nein |
| 5.10 | 901,21 bis 902,45 | die Hand wird zu Glas | nein |
| 5.11 | 903,11 bis 903,81 | der leere Handschuh fällt in sich zusammen | nein |
| 5.12 | 905,53 · 905,71 · 905,89 | DISHES, LAUNDRY, BATHROOM klappen hoch und stehen je 0,14 s später | verschoben (905,45 · 905,67 · 905,88) |
| 5.12 | 905,95 bis 907,33 | der Gipfel wächst aus dem Bild, BEING THERE erscheint 906,98 | nein |
| 5.12 | 908,41 · 908,62 | BATHROOM, dann LAUNDRY liegen flach (DISHES verlässt 908,70 im Fallen das Bild) | neu |
| 5.14 | 912,57 · 913,03 · 913,49 | drei goldene Klingelringe | nein |
| 5.15 | 914,00 · 914,17 | linker, dann rechter Fuß steht auf der Matte (sie kommen ab 913,52), Eimer 914,10, Bürste 914,20 | nein |
| 5.15 | 914,12 bis 914,54 | die Außenlampe geht an | nein |
| 5.15 | 915,31 bis 916,37 | die Zehen wackeln | nein |
| 5.17 | 920,51 · 921,56 · 922,51 · 923,46 · 924,45 | fünf Doppelklopfer, der zweite Schlag je 0,26 s später | nein |
| 5.17 | 920,83 · 921,88 · 922,83 · 923,78 | die vier Türen gehen auf | nein |
| 5.17 | 924,95 | das Fell wird zur Seite gezogen | nein |
| 5.18 | 925,31 · 925,44 · 925,57 · 925,70 · 925,83 | fünf Schilder WHO'S THERE? springen auf, von hinten nach vorn | nein |
| 5.19 | 927,27 | die Tür fällt ins Schloss (sie bewegt sich ab 926,91) | verschoben (927,40, vorher sanft) |
| 5.19 | 927,27 bis 928,0 | das Schild schwingt nach | neu |
| 5.19 | 927,91 · 928,19 | zwei Schritte hinter der Tür | neu |
| 5.19 | 928,39 · 928,69 | zwei Klopfer am Glas | nein |
| 5.19 | 929,21 · 929,45 | SAME, dann PERSON | verschoben (929,88 · 930,18) |
| 5.19 → 5.20 | 930,90 bis 931,45 | die Glastür schwingt auf | nein |
| 5.21 | 936,19 bis 936,86 | die Wörter gleiten auf ihrer Schiene auseinander | nein |
| 5.22 | 937,93 | IN rastet ein (fällt ab 937,43, hüpft bis 938,14 nach) | nein |
| 5.22 → 5.23 | 939,12 bis 939,55 | das N fällt von der Schiene, WHO'S und THERE? laufen hinaus | verschoben (938,85 bis 939,32) |
| 5.22 → 5.23 | 939,21 bis 939,91 | die Haustür schwingt auf | verschoben (938,95 bis 939,72) |
| 5.23 | 942,41 bis 942,81 | der Finger geht zurück in die Faust | nein |
| 5.23 → 5.24 | 943,11 bis 943,66 | die Faust dreht sich und geht auf | neu (vorher kam die offene Hand 943,41 bis 943,70 von unten) |
| 5.24 | 943,92 · 944,20 | I und N fliegen hoch und landen wieder in der Hand, wie Münzen | nein |
| 5.25 | 944,45 | das N dreht sich um, die Motte fliegt auf | verschoben (944,50) |
| 5.25 | 945,17 bis 946,20 | die Stille beim Warten, nur die Motte an der Lampe | länger (vorher 945,4 bis 945,93) |
| 5.26 | 946,83 bis 948,51 | zehn Finger gehen hoch, alle 0,17 s einer | nein |
| 5.27 | 949,56 bis 949,82 | das Namensschild SAM geht an | nein |
| 5.28 | 950,56 bis 951,36 | die Brusttür geht auf | nein |
| 5.28 | 950,72 · 951,50 · 953,30 | drei Schilder rasten ein | nein |
| 5.28 → 5.29 | 955,06 · 955,20 · 955,33 · 955,47 | die Schilder gehen aus, von unten nach oben, zuletzt SAM | nein |
| 5.28 → 5.29 | 955,55 | die Brusttür ist zu (sie bewegt sich ab 955,18), Regen ab 955,25 | nein |
| 5.28 → 5.29 | 956,37 · 956,61 | deine Haustür schlägt fast zu, federt zurück, die Kette strafft sich | nein |
| 5.29 → 5.30 | 960,03 bis 960,43 | die Kette fällt | nein |

## Satz für Satz
Spalte 3 beschreibt die Vorschau vor dem Ausbessern.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 5.01 | Him. | Ein kleines Licht in leerem Dunkel. | halb (nichts zu sehen), ausgebessert |
| 5.02 | Not the robot. | Ein halber Roboter, flache Teile fliegen nach links weg. | halb (was sind das für Klingen?), ausgebessert |
| 5.03 | He had been there the whole time. | Das Licht ist die Lampe an Henrys Bett. | trifft, stark |
| 5.04 | It took a robot to let him in. | Ein Mädchen hält den Vorhang einer Deckenhöhle auf, die Stange mit seinem Gesicht rollt hinein, Licht geht an. | trifft, Licht zu kurz, ausgebessert |
| 5.05 | Maybe there's someone like that in your family. | Familienbilder die Treppe hinauf, eines hängt im Schatten. | trifft, stark |
| 5.06 | Still there, and out of reach. | Du nimmst das dunkle Bild ab, dahinter glimmt ein Licht in der Tapete, deine Hand liegt darauf. | trifft |
| 5.07 | Somebody's in there. | Du klopfst, das Licht flackert. | halb (Antwort zu schwach), ausgebessert |
| 5.08 | When the robot froze, that was the thought that made you wish you'd made the bed. | Der Riese steht erstarrt im Bad, vorn wirfst du dich mit der gestreiften Decke auf das ungemachte Bett. | trifft, ausgebessert |
| 5.09 | And it turns out to be the best thing about these machines. | Eine Jalousie geht auf, dahinter ein goldenes Zimmer, das gleich wieder weg ist. | halb (zu kurz), ausgebessert |
| 5.10 | Give it a few years, and that hand from China may even squeeze back, all by itself. | Eine helle Hand hält deine, sie wird durchsichtig und cyan. | trifft, ohne Ort, ausgebessert |
| 5.11 | But then nobody is holding your hand. | Die Hand ist ein leerer Handschuh und fällt zusammen. | trifft |
| 5.12 | There's no bigger job in a home than being there for someone, and no machine can do it for you. | Kleine Hügel DISHES, LAUNDRY, BATHROOM, dahinter wächst BEING THERE, oben sitzen zwei Menschen. | trifft |
| 5.13 | It can only carry the one who does. | Ein Riese trägt eine kleine leuchtende Figur den Hang hinauf. | trifft, stark |
| 5.14 | Your doorbell rings. | Goldene Ringe laufen über die Matte. | trifft |
| 5.15 | There it is again on your mat, socks on, ready to work. | Zwei riesige Ringelsocken von oben, Eimer und Bürste, die Zehen wackeln. | trifft, witzig |
| 5.16 | But this time, you stay right where you are. | Links du, rechts er, dazwischen nur ein Strich. Du greifst zur Klinke und lässt es. | trifft |
| 5.17 | For thousands of years, people have called the same two words through a closed door. | Tür hinter Tür in die Vergangenheit, an jeder klopft eine andere Hand. | trifft, stark |
| 5.18 | Who's there? | Alle Türen offen hintereinander, auf jeder WHO'S THERE? | trifft, stark |
| 5.19 | That was enough, because whoever knocked was whoever stood there. | Eine Tür wird klar wie Glas, an der Faust hängt ein ganzer Mensch. | trifft, SAME PERSON zu kurz, ausgebessert |
| 5.20 | Now the body can be on your mat, and the person somewhere else entirely. | Der Riese bleibt auf der Matte, die Figur aus seiner Brust gleitet am Faden bis zum Horizont. | trifft, stark |
| 5.21 | So you need one more word. | WHO'S und THERE? rücken auseinander. | trifft |
| 5.22 | Who's in there? | IN fällt in die Lücke. | trifft, stark |
| 5.23 | It feels a little silly, saying that to a machine on your own doorstep. | Du mit erhobenem Zeigefinger vor dem Riesen, Hund und Nachbarin legen den Kopf schief. | trifft, witzig |
| 5.24 | That's all it costs you. | Zwei Buchstaben wie Wechselgeld in deiner Hand. | trifft, stark |
| 5.25 | And then you wait. | Zwei Paar Füße an der Schwelle, sofort wieder weg. | halb (kein Warten), ausgebessert |
| 5.26 | A good answer takes ten seconds. | Zehn riesige Finger zählen, 10 SECONDS. | trifft |
| 5.27 | Somebody tells you their name. | Er zeigt auf die Tür in seiner Brust, SAM leuchtet auf. | trifft |
| 5.28 | They're steering, nobody else is watching, and if they break something, the company pays. | Drei Schilder rasten ein, die Tür geht auf, darin steht Sam mit der Brille und winkt. | trifft, stark |
| 5.29 | But a robot that can't tell you who's inside doesn't come inside. | Alles geht aus, Regen, du stehst drinnen, die Kette bleibt vor. | trifft, stark |

## Vermutungen aus `s5a-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | vorher selbst bemerkt | Ergebnis |
|---|---|---|
| 5.01/5.02 fast dunkel, Arme wie Streifen | ja | bestätigt, behoben |
| 5.08/5.09 und 5.21 bis 5.24 nur 3,7 bis 3,9 s je Bild | ja | bestätigt. Die Bilder wechseln so oft wie vorher, aber die wichtigen stehen länger frei: 5.09 1,5 statt 0,66 s, 5.22 1,1 statt 0,85 s, 5.25 1,0 statt 0,55 s |
| zwei Kreisblenden 5.13 → 5.14, 5.20 → 5.21 | ja | bleibt, zwei sind erlaubt, und beide haben einen Grund (Lichtring, Spion) |
| Rechenzeit | nein | gemessen, alt gegen neu, Median je Bild: 5.10 338 → 387 ms, 5.11 → 12 367 → 390, 5.14 362 → 343, 5.16 → 17 285 → 279, 5.28 → 29 541 → 587. Nur 5.23 → 24 kostet mehr, 195 → 737 ms, wegen der Unschärfe, das sind 28 Bilder. Das erste Bild nach einem Sprung dauert bis 6,4 s, wie vorher |
| 5.03 harte Kante an der Zimmerecke | ja, als Kann | bestätigt, behoben |
| 5.06/5.07: Versteht man, dass dort jemand sitzt? | ja | halb. Jetzt antwortet der Schatten einer Hand |
| 5.08 · 894,4: Die Decke füllt das Bild | ja | bleibt, gewollt: 0,3 s später sind es die Lamellen |
| 5.10/5.11: Erkennt man „nobody is holding your hand“? | ja | ja, die Hand wird zu Glas, dann leer und fällt zusammen. Auf der Decke besser als vorher |
| Naht 5.29 → 5.30 | nein | Die Kette fällt sauber, der Roboter blendet als Geist aus. Vorschlag unter „Offen“ |

## Für die Hauptsitzung
- Geändert sind nur `scenes/s5a.mjs` und `lib/s5a_parts.mjs`, keine gemeinsame Datei in `lib/`. `aenderungen.diff` passt im Ordner `code` mit `patch -p1`.
- Abweichung von der Bilderliste: In 5.02 steht „weich wie Decken, die jemand wegnimmt“. Genau das sah aus wie fliegende Klingen. Die Teile fallen jetzt schwer. In 5.08 sollte sich alles im Visier spiegeln, das Visier ist jetzt ganz dunkel, weil jeder Lichtpunkt darin wie ein Auge aussah.
- Unverändert: der Anfang (`screen` [930, 425, 60], `pre` 0,98) und das letzte Bild von 5.29, auf das Teil 5b aufsetzt.
- Bausatz, fünf Dinge, die ich dabei gelernt habe:
  - Ein Übergang kann nicht mit negativem Vorlauf später beginnen. Wer das alte Bild länger stehen lassen will, hält es in der Funktion fest: `lin(0.15, 1, u)`.
  - `page(name)` zweimal im selben Bild zeigt zweimal das spätere Bild. Jedes Bild braucht einen eigenen Namen.
  - `still()` schneidet alles ab, was über seine Fläche hinausragt. So fehlte der Bogen am Kopfteil des Betts.
  - `settles()` (in `lib/s5a_parts.mjs`) blendet das fertige Bild über das noch fahrende. Fährt es dabei noch weiter als ein paar Pixel, sieht man alles doppelt. Bei 5.11 → 5.12 ist es deshalb raus.
  - Wer Vorlauf oder Dauer eines Übergangs ändert, muss prüfen, was im nächsten Bild an derselben Zeit hängt. Nach meiner Verschiebung von 5.25 → 5.26 waren vier Bilder lang zwei Motten da (behoben, `lib/s5a_parts.mjs:1973`).
- Bausatz, ein Schönheitsfehler, nicht angefasst: `sh()` in `bausatz/light.mjs` lässt bei schrägen Verläufen eine 1 px feine Linie stehen, wo volle Farbe und Korn zusammenstoßen. In 1080p sieht man sie zum Beispiel bei 911,5 auf der linken Bergflanke und bei 953,8 auf dem Blatt der Brusttür. Sie betrifft den ganzen Film, aus normalem Abstand fällt sie nicht auf.
