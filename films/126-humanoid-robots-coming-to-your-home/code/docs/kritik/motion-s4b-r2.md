# Motion-Kritik · Film 126

## Teil 4b, Runde 2

Geprüft: 12:32,40 bis 14:37,93 (Filmsekunde 752,40 bis 877,93), Zeilen 4.48 bis 4.82, dazu beide Nähte (4a → 4b, 4b → 5a) und Ein- und Ausstieg von C8 und C1. Grundlage: `vorschau5/s4b.mp4` (960 × 540, ohne Ton), jeder Übergang Bild für Bild, rund 50 Standbilder in 1080p aus der Kopie.

Werkzeuge vorher: `pruefen.mjs` über den ganzen Teil ohne KANTE und ohne SCHRIFT, 1 KURZ (4.81, 1,5 s) · `pruefen.py` 3 Sprünge (13:02,63 und 14:03,03 schnelle Fahrten, 13:31,00 im Clip), 4 harte Schnitte (13:07,40 Werbepause, drei in den Clips), Bewegung 0,65 (p90 4,58), Stillstand 1,49 %, Helligkeit 115,9 · `blitz.py` 176, `plopp.py` 16, `zurueck.py` 27.

Werkzeuge nachher: `pruefen.mjs` über jede geänderte Strecke und beide Nähte: Code 0, „Alles in Ordnung“, nur das eine KURZ bleibt · `pruefen.py` dieselben 3 Sprünge und 4 Schnitte, Bewegung 0,66 (p90 4,54), Stillstand 1,91 % (kein ruhiges Stück über 0,4 s), Helligkeit 116,1 · `blitz.py` 174, `plopp.py` 20, `zurueck.py` 35. Alle neuen Einträge angesehen: Hände, Salz, das Schild unter dem Schrauber, die Kamera. Kein Flackern. Die zwei Einträge beim Aufgehen von C1 (14:27,13 und 14:27,17) sind weg.

Bearbeitet und benotet von `claude-opus-5-6`.

| | Note (Vorschau vor dem Ausbessern) | meine Einschätzung danach, keine Note |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8,5 | 8,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 | 9 |
| Bewegung und Kamera | 7,5 | 8 |
| Übergänge | 8 | 8,5 |
| Abwechslung | 9 | 9 |
| **Gesamt** | **8** | **8,5** |

**Frei: ja.** Gesamt ab 8, kein Muss-Punkt mehr offen, sobald `aenderungen.diff` eingebaut ist. Ohne den Einbau ist der Teil nicht frei: M2 sagt etwas Falsches über einen echten Menschen.

**Zwei Sätze:** Der Teil trägt über Ideen, die man ohne Ton versteht und die es so noch nicht gab: die Ringer hinter dem Rollo in der Haltung der Steinlöwen, Salz, das ein Wort wird, A THING neben SOMEONE, das Türchen in der Brust, der Ball, der nie zu Henry rollt. Darunter lagen vor allem die Arme am Zettel in 4.81 (zwei Röhren aus beiden Bildrändern), das Schild in 4.55, das drei Sekunden stand, und ein Faden, der aus Chifuyus Fenster in dein Bad lief. Schwächer gezeichnet als die Referenz waren 4.81, 4.76 und 4.48.

Warum die Noten so sind:
- **Bild zeigt den Satz:** Fast jede Zeile trifft, und fast jedes Wort landet. Abzug für 4.65 (falscher Ursprung des Fadens), 4.55 (MY OWN HOME stand 2,6 s vor dem Wort „home“) und 4.50 (nur mittelbar).
- **Stil:** Ein Licht je Bild, Korn, Riesen neben Winzigen und Schrift als Ding halten neben den Referenzbildern stand.
- **Eigene Motive:** kein Treffer in der Liste.
- **Bewegung:** Median 0,65 (Vergleichsfilm #123: 0,8 bis 1,8). 4.55 stand, die Arme in 4.81 hatten keinen Ellbogen und kein Gewicht.
- **Übergänge:** Zwei Glanzstücke (Steinlöwen → Ringer, Schraube → Rad), dagegen drei mit Doppelbildern von 2 bis 4 Bildern: 4.50 → 4.51, C8 → 4.64, 4.81 → C1.

### Motiv-Abgleich
Alle Bilder eigen. Nah dran, aber anders gebraucht: der Lichtkreis auf Dielen (#120 von oben im Flur, hier 4.69/4.70 von vorn vor der Haustür, und jemand steht daneben im Dunkeln) · die Pagode (#117, hier nur winzig am Horizont von 4.51). Neu von mir: ein gedruckter Fisch auf der Eintrittskarte (4.48). Er gehört zum Aquarium aus 4.40, und ein springender Fisch steht in der Liste bei keinem anderen Film.

### Die fünf schwächsten Szenen
Alle fünf sind in der Kopie ausgebessert, im selben Bildgedanken.

**1. 4.81 Der Zettel am Mast · 14:25,2 bis 14:27,0 (865,2 bis 867,0)**
Was stört: Zwei waagrechte Gummiarme aus beiden Bildrändern, ohne Ellbogen, mit großen Fäusten. Das sind nicht die Arme eines kleinen Mädchens.
Stattdessen: Ihre Arme, wie sie sie selbst sieht. Sie kommen von unten, der Ellbogen steht nach außen, der Ärmel endet gerade an der Hand, die Hände sind kleiner. Beim Loslassen gehen sie um die Ecke des Zettels herum, kein Buchstabe wird verdeckt.
Code: `lib/s4b_parts.mjs:2301`, `:2313`, `:2385`

**2. 4.55 Das Namensschild · 12:57,9 bis 13:01,0 (777,9 bis 781,0)**
Was stört: Drei Sekunden fast Standbild. MY OWN HOME steht schon fertig da, 2,6 s bevor „home“ gesagt wird.
Stattdessen: Das Salz aus “Selfishly” liegt noch weiß in den Buchstaben. Sie kommt erst mit dem Schrauber ins Bild, das Schild zittert, einzelne Körner rieseln. Auf „has bought a home“ rinnt alles Salz heraus, von MY über OWN bis HOME, und die Gravur steht dunkel da.
Code: `lib/s4b_parts.mjs:1207`, `:1240`, `:1277`, `scenes/s4b.mjs:41`

**3. 4.64 → 4.65 Der zweite Faden · 13:40,2 bis 13:41,6 (820,2 bis 821,6)**
Was stört: Der Faden zu dem Riesen in deinem Bad beginnt in dem Dachfenster, in dem eben Chifuyu saß. Das Bild sagt damit: Sie stand in deinem Bad. Sie ist ein echter Mensch.
Stattdessen: Der Faden kommt von rechts außerhalb des Bildes, hoch über allen Dächern, berührt ihr Fenster nicht und läuft hinter der Hauswand weiter ins Bad. Wer dort am anderen Ende sitzt, weiß man nicht, und genau das ist der Satz.
Code: `lib/s4b_parts.mjs:1725`, `scenes/s4b.mjs:376`

**4. 4.76 Unter dem Handtuch · 14:11,0 bis 14:14,0 (851 bis 854)**
Was stört: Die zwei Ohren lasen sich von innen noch immer wie Lampenschirme, und der dünne Schatten des Roboters stand mitten vor einem davon.
Stattdessen: Die Ohren haben jetzt von innen dieselbe Form wie von außen und stehen über ihrem Kopf. Der Stoff fällt in langen, ungleichen Falten. Der Schatten steht frei auf der hellsten Stelle.
Code: `lib/s4b_parts.mjs:2034`, `:2040`

**5. 4.48 Die Eintrittskarte · 12:33,3 bis 12:34,7 (753,3 bis 754,7)**
Was stört: Ein leeres weißes Feld mit einer Welle und einer kleinen Sonne, eine gute Sekunde lang. Ein Ding auf einem Verlauf.
Stattdessen: Ein gedruckter Fisch springt einmal über die Welle (Georgenas Tag im Aquarium) und taucht ein, kurz bevor ONE DAY OUT aufgeht.
Code: `lib/s4b_parts.mjs:509`, `:563`, `scenes/s4b.mjs:256`

### Muss
Alles erledigt. Zeilennummern: meine Kopie, Ordner `films/126/code/`.

| | Zeile · Zeit | Was war, was ist | Behoben in |
|---|---|---|---|
| M1 | 4.81 · 865,2 bis 866,97 | siehe oben, Platz 1 | `lib/s4b_parts.mjs:2301`, `:2313`, `:2385` |
| M2 | 4.64 → 4.65 · 820,2 bis 821,6 | siehe oben, Platz 3 | `lib/s4b_parts.mjs:1725`, `scenes/s4b.mjs:376` |
| M3 | 4.50 → 4.51 · 763,27 bis 763,33 | Verdeck und Laterne lagen drei Bilder durchsichtig übereinander, die Gasse schien durch die Laterne, das Korn wurde grob. Jetzt geht unter dem Verdeck ein Licht an, seine Streifen werden die Rippen der Laterne, und das Papier ist nur innerhalb des Verdecks zu sehen. Feines Korn bis zum Schluss. | `lib/s4b_parts.mjs:803`, `:830`, `:850`, `scenes/s4b.mjs:272` |
| M4 | C8 → 4.64 · 816,27 bis 816,37 | Der Mensch am Laptop war drei bis vier Bilder durchscheinend. Jetzt sitzt er von Anfang an deckend da, und das Licht zieht sich körnig vor ihm zurück. | `lib/s4b_parts.mjs:1670`, `:1680` |
| M5 | 4.81 → C1 · 867,10 bis 867,17 | Der Clip stand nach zwei Bildern da, eines davon gemischt mit Henrys Gesicht. Jetzt wird der Bildschirm in 0,4 s zu reinem Licht, und daraus kommt der Clip in 0,27 s. Kein Doppelbild. | `lib/s4b_parts.mjs:2350`, `scenes/s4b.mjs:240`, `:506` |
| M6 | 4.55 · 777,9 bis 781,0 | siehe oben, Platz 2 | `lib/s4b_parts.mjs:1207`, `:1240`, `:1277`, `scenes/s4b.mjs:41` |

### Kann
Erledigt:
- **4.48** · 753,3 bis 754,7: siehe oben, Platz 5.
- **4.52** · 770,7 bis 772,7: Ayas zeigende Hand hatte die Farbe des Fensters, der Ärmel sah aus wie eine Flosse. Jetzt dunkle Haut gegen das Licht, Daumen und Zeigefinger (`lib/s4b_parts.mjs:950`).
- **4.53** · 773,9 bis 774,5: Die Köpfe der Ringer steckten rund 60 px ineinander. Jetzt berühren sie sich (`lib/s4b_parts.mjs:1020`).
- **4.72** · 838,9 bis 840,9: zu weite Lücke zwischen HENRY und EVANS (`lib/s4b_parts.mjs:1973`).
- **4.76** · 851 bis 854: siehe oben, Platz 4.
- **4.77 bis 4.81** · 857,2 bis 866,9: Henry hatte auf dem Bildschirm viel hellere Haut und anderes Haar als im Bett. „It was him“ lebt davon, dass man ihn wiedererkennt. Jetzt dieselben Farben (`lib/s4b_parts.mjs:1947`, `:2102`).

Offen, kein neues Bild nötig. Bewusst nicht angefasst, weil Runde 1 die Stellen unter „Bleibt so“ führt:
- **4.68** · 828,7 bis 829,1: Das Tageslicht geht in 0,35 s, und HELLO hat dabei drei Bilder lang fast den Ton der Wand. 0,6 s wären ruhiger.
- **4.49** · 756,1 bis 756,5: Die Karte schwebt nach der Drehung 0,4 s, bevor die Hände greifen, dabei blendet der Tisch in den Abend.
- **4.77 → 4.78** · 858,5 bis 859,2: die schnellste Fahrt in Henrys Zimmer. Sie hängt an „play“ und dem Stoß gegen den Ball, darum bleibt sie.
- **4.50**: Dass Aya nicht gehen kann, sieht man nur mittelbar. Ein Rollstuhl wäre erfunden.

Ein neues Bild braucht nichts.

### Bleibt so
Alles aus der Liste von Runde 1, dazu ausdrücklich:
- 4.52 → 4.53: Das Bambusrollo geht hoch, und hinter den Steinlöwen stehen die Ringer in derselben Haltung. 4.55 → 4.56: Der Schraubenkopf wird das Rad. Die zwei besten Übergänge im Teil.
- Der harte Schnitt nach der Werbepause (13:07,40): Davor fragt das Regal, danach antworten die dunklen Augen.
- 4.58 bis 4.61 ganz. 4.64: die Fahrt über die Dächer. 4.68 → 4.69: der Lichtkreis.
- 4.73 bis 4.75: Sie spielt mit dem Rücken zu ihm, der Ball bleibt an seinem Bett liegen.
- 4.79: der Faden vom Bildschirm zu Henry. C1 → 5.01: Aus dem Clip wird das Licht in der Brust.

### Selbst ausgebessert
Diff: `aenderungen.diff` (nur Text, 35 Stellen in zwei Dateien, `patch -p1` im Ordner `code`, passt auf das heutige Original ohne Rest). Geändert sind nur `lib/s4b_parts.mjs` und `scenes/s4b.mjs`.

Nach dem Einbau Bild für Bild ansehen:

| Filmsekunde | Uhr | Was |
|---|---|---|
| 753,70 bis 754,57 | 12:33,7 | der Fisch |
| 762,63 bis 764,03 | 12:42,6 | Verdeck wird Laterne |
| 770,7 bis 772,7 | 12:50,7 | Ayas Hand im Fenster |
| 773,8 bis 774,6 | 12:53,8 | die Köpfe der Ringer |
| 776,7 bis 781,3 | 12:56,7 | Salz im Schild, Schrauber, Salz rinnt heraus |
| 816,2 bis 816,6 | 13:36,2 | der Mensch am Laptop |
| 820,0 bis 821,6 | 13:40,0 | der zweite Faden |
| 838,8 bis 840,9 | 13:58,8 | HENRY EVANS |
| 850,3 bis 854,7 | 14:10,3 | unter dem Handtuch |
| 857,0 bis 861,8 | 14:17,0 | Henrys Gesicht auf dem Bildschirm |
| 865,1 bis 867,8 | 14:25,1 | ihre Arme, der Bildschirm wird hell, der Clip geht auf |

`nachher.mp4`: 3766 Bilder. Neu gerechnet sind 753,4 bis 754,9 · 762,4 bis 782,0 · 816,0 bis 822,0 · 838,0 bis 843,0 · 850,0 bis 868,4, alles andere stammt aus `vorschau5/s4b.mp4`. Bild n ist Filmsekunde 752,40 + n/30, an jeder Klebestelle nachgemessen.

### Neue Zeitpunkte für den Ton
Aus denselben Formeln gerechnet, die das Bild steuern. Die Geräuschliste `audio/sfx/s4b.json` ist nicht angefasst, in meiner Kopie gibt es sie nicht. Was hier nicht steht, ist gegenüber der Vorschau unverändert.

| Zeile | Ereignis | alt (Filmsekunde) | neu (Filmsekunde) | Uhr neu |
|---|---|---|---|---|
| 4.48 | Fisch springt aus der gedruckten Welle, Tropfen | gab es nicht | 753,70 | 12:33,7 |
| 4.48 | Fisch taucht wieder ein, Tropfen | gab es nicht | 754,53 bis 754,57 | 12:34,5 |
| 4.50 → 4.51 | unter dem Verdeck der Rikscha geht Licht an | gab es nicht | 763,04 bis 763,26 | 12:43,0 |
| 4.50 → 4.51 | die große Laterne sinkt herab | 763,27 bis 764,03 | 763,36 bis 764,03 | 12:43,4 |
| 4.54 → 4.55 | Salz landet auf dem Schild, in den Buchstaben | 776,67 bis 777,57 | gleich | 12:56,7 |
| 4.55 | der Schrauber kommt ins Bild und setzt an | mit der Tür, 776,7 bis 777,4 | sichtbar ab 777,8, sitzt bei 778,56 | 12:57,8 |
| 4.55 | der Schrauber dreht | 778,68 bis 780,90 | gleich | 12:58,7 |
| 4.55 | einzelne Körner rieseln vom Schild | gab es nicht | 778,7 bis 780,0 | 12:58,7 |
| 4.55 | **das Salz rinnt aus den Buchstaben** | gab es nicht | 779,97 bis 780,48, fällt bis etwa 781,0 aus dem Bild | 13:00,0 |
| 4.64 | ein zweiter Faden zieht hoch über die Dächer | 820,04 bis 821,19, aus dem Dachfenster | 819,94 bis 820,89, von rechts außen, sichtbar ab 820,13 | 13:40,1 |
| 4.81 | der Bildschirm wird ganz hell | gab es nicht | 866,70 bis 867,10 | 14:26,7 |
| 4.81 → C1 | im Licht erscheint der Clip | 867,10 bis 867,17 | 867,11 bis 867,38 | 14:27,1 |

Gleich geblieben, obwohl das Bild anders aussieht: Zusammenprall der Ringer 773,83 · Schrauber geht hinaus 781,10 bis 781,80 · Faden im Bad 820,99 bis 821,99 · Handtuch fällt 850,08 bis 851,01 · Schatten rollt heran 851,82 bis 853,34 · ihre Hände an der Schleife 865,12 bis 867,10 · Clip geht im Bildschirm auf 867,11 bis 868,02.

### Satz für Satz
Spalte 3 beschreibt die Vorschau vor dem Ausbessern.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 4.48 | For Georgena, it was a day out. | Der Clip wird eine Eintrittskarte in der Sonne, ONE DAY OUT, eine Hand reißt die Ecke ab. | trifft, Feld lange leer, ausgebessert |
| 4.49 | For Aya Kaji, in Tokyo, it's a job. | Die Karte dreht sich: AYA KAJI, PILOT, TOKYO, zwei Hände reichen sie uns. | trifft |
| 4.50 | She's thirty-nine, and she hasn't been able to walk for years. | Die Karte geht auf wie eine Papiertür, eine Frau sitzt am Fenster über einer Gasse voller Rikschas. | halb (Gehen nur mittelbar), bleibt so |
| 4.51 | Now she takes strangers for walks through the old part of town. | Eine Laterne, groß wie ein Haus, ASAKUSA, TOKYO, darunter winzig ein Gast mit einem Roboter auf der Schulter. | trifft, stark |
| 4.52 | They carry her on one shoulder, as a robot the size of a parrot, and she shows them around from home. | Der Roboter auf der Schulter zeigt auf die Steinlöwen, in einem Fenster hebt eine Frau denselben Arm, ein Faden verbindet beide. | trifft, stark, ihre Hand war nicht zu sehen, ausgebessert |
| 4.53 | With the money, she goes to sumo shows. | Zwei Ringer wie Berge prallen zusammen, davor klein Aya. | trifft, stark |
| 4.54 | "Selfishly," she says. | Eine Handvoll Salz wird das Wort “Selfishly”. | trifft, stark |
| 4.55 | Another of these robot pilots, says her company, has bought a home of her own. | Ein Schild MY OWN HOME an einer Tür, ein Schrauber zittert davor. | halb (steht still, Wort zu früh), ausgebessert |
| 4.56 | But how would you know there's a person in there, and not just a clever toy? | Ein kleiner Roboter mit dunklen Augen zwischen Blechauto, Bär und Kreisel, ein Autolicht zieht vorbei. | trifft |
| 4.57 | Some robots in Tokyo answer that without a word. | In zwei dunklen Augen spiegelt sich ein Gast und winkt. Nichts antwortet. | trifft |
| 4.58 | Their eyes light up only when somebody is inside. | Das Spiegelbild verlischt, im Auge geht eine Tür auf, jemand setzt sich an einen Laptop, die Augen gehen an. | trifft, stark |
| 4.59 | Dark eyes, and it's a thing. | Zwei gleiche, einer dunkel: A THING, ein Falter setzt sich darauf. | trifft |
| 4.60 | Bright eyes, and it's someone. | Der andere leuchtet, der Raum wird warm: SOMEONE, der Falter wechselt zu ihm. | trifft, stark |
| 4.61 | So you can tell, the company says, "when there's a soul in there." | Das Zitat steht im Licht seiner Augen, ORYLAB, TOKYO. | trifft, stark |
| 4.62 | And then, that someone speaks to you. | Er dreht sich zu uns, wir fliegen in sein Auge, darin läuft der Clip. | trifft |
| 4.63 | [Clip C8] | Einstieg im Auge in vier Bildern, Ausstieg ins Dachfenster. | Einstieg gut, am Ausstieg der durchscheinende Mensch, ausgebessert |
| 4.64 | That's a stranger, somewhere else, looking at you out of a robot. | Ein Mensch am Laptop unter dem Dach, zurück über die Stadt am Faden entlang, die Augen vor uns gehen an. | trifft, stark |
| 4.65 | It's exactly what stood in your bathroom. | Ein zweiter Faden läuft aus demselben Fenster in dein Bad, an den Kopf des Riesen. | falsch im Ursprung, ausgebessert |
| 4.66 | Why does this one feel so different? | Der Große schrumpft, der Kleine wächst, bis sie gleich groß auf einer sonnigen Wand stehen. | trifft |
| 4.67 | Because this one said hello. | Der Kleine hebt die Flosse, Augen an, HELLO. Der andere rührt sich nicht. | trifft |
| 4.68 | Her name is Chifuyu. | Zwei Namensschilder, eines CHIFUYU, eines leer, das Tageslicht geht. | trifft, stark |
| 4.69 | A stranger in hiding is an intruder. | Vor deiner Tür ein Lichtkegel, daneben atmet jemand im Dunkeln. | trifft |
| 4.70 | A stranger with a name is a guest. | Ein Schritt ins Licht: MY NAME IS SAM, mit Kuchen. | trifft, stark |
| 4.71 | And sometimes, the one inside isn't a stranger at all. | Das Türchen in der Brust geht auf, erst Lampenlicht, dann wird es Tag, ein alter Mann mit Brille sitzt im Bett. | trifft, stark |
| 4.72 | Henry Evans, the man who can't step aside, has a little girl in his family. | HENRY EVANS, sein Zimmer, ein kleines Mädchen mit Ohrenhandtuch läuft hinter einem Ball herein. | trifft |
| 4.73 | When she was a toddler, she ignored him. | Sie spielt mit Elefant und Bär, den Rücken zu ihm. | trifft, stark |
| 4.74 | He can't speak, either, and small children play with whoever plays back. | Die Tiere geben den Ball zurück. Beim dritten Mal rollt er an ihr vorbei zu seinem Bett. | trifft, stark |
| 4.75 | Henry couldn't. | Der Ball liegt in der Sonne, nichts kommt zurück, sie dreht sich weg. | trifft, stark |
| 4.76 | Then, a few years ago, a robot came rolling up to her. | Ein Tuch fällt über uns, draußen rollt der Schatten einer Stange heran. | trifft, Ohren wie Lampen, ausgebessert |
| 4.77 | A plain thing on wheels, with a tablet, and on the tablet was a face she knew. | Der Saum geht hoch, an der Stange hinauf, der Bildschirm ruft, ein Gesicht mit Brille. | trifft, das Gesicht war heller als im Bett, ausgebessert |
| 4.78 | It wanted to play. | Der Greifer stupst den Ball, sie fängt ihn. | trifft |
| 4.79 | It was him. | Der Faden vom Bildschirm zu dem Mann im Bett, an beiden Enden dasselbe Licht. | trifft, stark |
| 4.80 | He tells the rest himself, in the voice his computer gives him. | Ein Licht buchstabiert auf einer Glastafel „the rest“, ein Lautsprecher sendet Ringe. | trifft, stark |
| 4.81 | The robot is called Stretch. | Ein Zettel STRETCH mit Schleife am Mast, zwei Röhren aus den Bildrändern halten ihn. | trifft, schwach gezeichnet, ausgebessert |
| 4.82 | [Clip C1] | Einstieg im Bildschirm, Ausstieg in das Licht in der Brust des Riesen. | Einstieg zu hart, ausgebessert, Ausstieg sehr gut |

### Vermutungen aus `s4b-r2-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | Ergebnis |
|---|---|
| 4.72: Henry dreht auf „little girl“ den Kopf zur Tür, mit einem neuen `turn` in `lib/henry.mjs` | Nicht gebaut. Die Tür liegt links, und er sieht im Profil schon genau dorthin. Eine Dreiviertelansicht würde ihn zu uns drehen, also weg von ihr. Dazu kommt: Er ist gelähmt, und je mehr sich bewegt, desto eher wird es falsch. |
| 4.57/4.58: Versteht man zwei verschiedene Momente? | Ja. Der Gast winkt, nichts antwortet, sein Spiegelbild verlischt. Erst dann geht die Tür auf, und jemand setzt sich. |
| 4.66 bis 4.68: mehr als eine Gegenüberstellung? | Ja. Zuerst verschwindet der Unterschied (gleich groß), dann grüßt einer, und am Ende bleibt ein Schild leer. |
| 4.78 und 4.81 stehen nur rund 1,5 s | Bleibt so. Ein Stoß gegen einen Ball und ein Wort, beides versteht man sofort. 4.81 hat jetzt mehr Bewegung (Median 1,3 → 1,9). |

### Würde und Fakten
- **Chifuyu:** Kein Bild verbindet sie mehr mit dem Roboter in deinem Bad.
- **Henry:** Arme, Rumpf und Beine bleiben in jedem Bild still, aufrecht im Kissen, mit Brille, die Lampe neben ihm brennt immer. Daran ist nichts geändert, nur die Farben seines Bildes auf dem Bildschirm.
- **Aya:** nur von hinten oder klein im Fenster, sitzend. Neu ist nur ihre Hand.
- **Das eigene Haus** gehört weiter einer anderen Pilotin: ANOTHER ROBOT PILOT · SAYS HER COMPANY steht die ganze Zeit darunter und ist lesbar.
- **Das Mädchen:** Kein Bild und keine Schrift sagt, wie sie mit Henry verwandt ist.

### Für die Hauptsitzung
- Keine gemeinsame Datei angefasst (`robot*`, `home*`, `hands*`, `look`, `things`, `joins`, `henry`, `tokyo`). Teil 5a benutzt `intoTheLight`, `ball`, `girl` und `toys` aus `s4b_parts.mjs`, an keinem davon ist etwas geändert. Die Naht zu 5.01 ist mit `CHUNKS=s4b,s5a` geprüft.
- Aufrufe, die sich geändert haben (niemand sonst benutzt sie): `ownDoor` hat `salt` bekommen und `over` verloren, `ticketAndCard` hat `leap`, `nameOnTheMast` hat `live`. Neu ist `intoTheHood(…)`.
- Zwei Texte stimmen danach nicht mehr ganz, ich habe sie nicht angefasst: in `docs/shots.md` und `docs/MOTION.md` 4.54 → 4.55 („das Wort aus Salz wird die Gravur“: Es rieselt jetzt in die Buchstaben, und die Gravur kommt heraus, wenn es wieder hinausrinnt) und 4.64 → 4.65 („der Faden führt weiter“: Es ist jetzt ein zweiter Faden von jemandem, den wir nicht sehen).
- M2 ist eine Entscheidung über den Inhalt. Wer den Faden wieder aus dem Dachfenster führen will, nimmt nur die zwei Stellen mit `second` zurück.
