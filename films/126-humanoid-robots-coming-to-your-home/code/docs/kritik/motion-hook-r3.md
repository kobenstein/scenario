# Motion-Kritik · Film 126 · Hook, Runde 3

Geprüft: 0:00 bis 1:02,6, Zeilen H.01 bis H.23, mit Clip C5. Grundlage: `hook-r2/nachher.mp4` in 960×540, Einzelbilder in 1080p aus der Kopie, jeder Übergang Bild für Bild, ohne Ton.
Bearbeitet und benotet von `claude-opus-5-6`, an diesem Teil vorher nichts gebaut. Reihenfolge: Note für die Motive, dann die Referenzbilder, dann alle Noten, erst danach der Bericht der Runde 2 und die Vermutungen.

Werkzeuge vorher: `pruefen.mjs` 0 Funde über den ganzen Hook, in acht Stücken · `pruefen.py` 11 Sprünge, alle im Ausschnitt angesehen, keiner echt, keine Blitze, 2 harte Schnitte (59,10 und 60,43, beide im Clip C5) · Bewegung 1,15 (p90 7,16) · Stillstand 3,4 % · Helligkeit 90,1.
Werkzeuge nach dem Ausbessern: `pruefen.mjs` 0 Funde (25 bis 62,6 s neu geprüft, davor ist nichts geändert) · `pruefen.py` 9 Sprünge, dieselben harmlosen, 32,37 und 37,67 sind weg, keine Blitze, dieselben 2 harten Schnitte · Bewegung 1,16 (p90 6,99) · Stillstand 3,1 % · Helligkeit 89,8.
Dazu `blitz.py`, `zurueck.py` und `plopp.py` vorher und nachher, die auffälligen Stellen angesehen, kein echter Fehler.
Probe `stillThere()`: H.09 bei 23,80 neu gerendert, gleiches Bild wie in der alten Vorschau (nur Korn). `behind` steht ohne Angabe auf `null`.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 |
| Bewegung und Kamera | 8 |
| Übergänge | 8,5 |
| Abwechslung | 9 |
| **Gesamt** | **7,5** |

**Die Noten gelten für die Fassung vor dem Ausbessern.** Gesamt steht nur wegen eines einzigen Muss-Punkts auf 7,5: Der Name des Operators stand unter dem Gesicht der Reporterin. Ohne ihn wäre es eine 8. Der Punkt ist in der Kopie behoben, zwischen dem Hook und der 8 steht damit nichts mehr. Meine eigenen Änderungen benote ich nicht, die muss ein anderes Augenpaar einmal ansehen (Stellen unten).

Der Hook trägt: Erstarren, Straße im Tropfen, Messingklingel, MACHINE, der Flug am Faden, die Hände aus Licht und der Riese vor der Tür sind Bilder, die man weitererzählt, und an keinem Satz würde ich wegklicken.
Von der 8 hielt ihn nur der falsche Name im Clip ab; schwächer gezeichnet als die Referenz waren die Lichthände an der Brille (37,1 bis 37,6) und das leere violette Haus am Ende des Fadens (30,7 bis 32,4).

### Motiv-Abgleich
Alle Bilder eigen. Nachbarn, aber keine Treffer:

| Zeile | Bild | in der Nähe von | warum kein Treffer |
|---|---|---|---|
| H.22 | Sprechanlage in seiner Brust | #120, runde Sprechanlage in Cyan neben grüner Tür | eckig, bernsteinfarben, sitzt im Roboter |
| H.21 | Tür in seiner Brust | #117, Taste in der Brust eines Riesen | anderes Ding, andere Bedeutung |
| H.06, H.18 | Lichtspalt der Kindertür | #123, Türspalt | bleibt ein Detail. Nur 40,77 bis 40,97 füllt er kurz das Bild und wird das helle Fenster von H.19 |
| H.15 | Fäden an Fingern aus Licht | #129, Wohnungen an goldenen Fäden · #116, Strippenzieher | hier lenken sie den Roboter in deinem Bad, von oben gesehen |
| H.20 | Oberlicht über der Tür | #131, halbrundes Oberlicht | unseres ist eckig |

Neu von mir ist das zugemauerte Haus in H.14. In `films/MOTIVE.md` steht nichts Ähnliches, ein Eintrag bei #126 lohnt sich.

### Die fünf schwächsten Szenen
Vier sind in der Kopie ausgebessert, die fünfte ist so gewollt.

**1. H.23 · Der falsche Name · 0:59,10 bis 1:00,43 · MUSS**
Was störte: Der Clip schneidet zur Reporterin Joanna Stern, und unter ihrem Gesicht stand 1,3 s lang groß „NEO's remote operator“. Ein echter Mensch mit falschem Namen.
Jetzt: Der Name geht vor dem Schnitt weg und kommt mit dem Rückschnitt wieder. Die Quelle oben links bleibt stehen, darin steht ihr Name.
Code: `film.mjs:6`

**2. H.15 → H.16 · Die Hände setzen uns die Brille auf · 0:37,1 bis 0:37,6**
Was störte: Die Lichthände sahen aus wie Pfoten, der Daumen war ein Stummel, und sie verdeckten genau die Gläser, um die es im nächsten Satz geht. Das Bad schien geisterhaft durch.
Jetzt: Die Hände sinken aus dem Bild und kommen mit der Brille wieder, an beiden Enden gehalten, Daumen vorn auf dem Rand, Finger dahinter, beide Gläser frei. Die Stadt wird gleichmäßig dunkel.
Code: `scenes/hook2.mjs:365` bis `:398`, `lib/hook2_parts.mjs:606`, `:614`

**3. H.14 · Das Haus am Ende des Fadens · 0:30,7 bis 0:32,8**
Was störte: Das Ziel des Flugs war eine leere violette Platte ohne Material. Der Schein des Fadens hatte Perlen und in der Ferne einen dicken orangen Wurm.
Jetzt: Sieben Stockwerke mit zugemauerten Bogenfenstern, Schatten unter dem Bogen, helle Laibung, Sims, oben ein Gesims im letzten Licht. „A room you'll never see“ steht jetzt im Bild. Die Ziegel laufen bis zum Rand der Wand, der Faden leuchtet als eine Form.
Code: `lib/hook2_parts.mjs:292` bis `:347`, `:382` bis `:415`

**4. H.21 · „who are you really letting in“ · 0:51,1 bis 0:53,0 · gelassen**
Was auffällt: Auf der großen leeren Brust bewegt sich zwei Sekunden lang nur die Klinke. Es ist die ruhigste Stelle des Hooks.
Warum ich nichts geändert habe: Der Baubrief verlangt genau das („Sonst bewegt sich nichts“), beide Vorrunden haben es bestätigt, und die Klinke trägt den Satz. Ich hatte zuerst ein Licht hinter dem Spion der kleinen Tür eingebaut, es zog den Blick von der Klinke weg. Es ist wieder heraus. Eine ruhigere Fassung liegt als Vorschlag bei, siehe „Kann“.

**5. H.14 → H.15 · Der Riese im Bad · 0:34,73 bis 0:35,00**
Was störte: Er stand in einem Bild als kleines Spielzeug auf den Kacheln, ein winziges gelbes „du“ huschte vorbei und verschwand hinter ihm.
Jetzt: Er wächst von null mit den Wänden aus dem Boden, das kleine „du“ huscht nicht mehr.
Code: `scenes/hook2.mjs:230`, `:231`

### Muss
| Zeile · Zeit | Was | Stand |
|---|---|---|
| H.23 · 59,10 bis 60,43 | „NEO's remote operator“ unter Joanna Sterns Gesicht | erledigt, `film.mjs:6` |

Offen: keiner.

### Kann
Erledigt: die Punkte 2, 3 und 5 oben, dazu **H.22 · 53,3 bis 55,6:** Der Kopf des Mikrofons war in 1080p eckig, jetzt ist er rund (`lib/hands_props.mjs:90`, `:95`, Aufruf `scenes/hook2.mjs:571`).

Offen, **keiner braucht ein neues Bild**:
- **H.23 → 1.01 · 61,63 bis 62,55:** Nach „Turing“ steht das letzte Clipbild 0,9 s still. Das Namensschild TURING ist erst bei 63,2 lesbar, gesprochen wird „Turing isn't the robot.“ aber ab 62,64. Der Übergang gehört zu Teil 1a, darum ist er nicht im Diff. Ausprobiert an 20 Standbildern: Der Clip schließt sich ab 61,9, und das Schild ist bei 62,7 da, genau auf dem Wort. In `scenes/s1a.mjs:468`, dazu `closeInto` in die Importzeile:
  `{ id: '1.01', fromClip: { ...closeInto({ screen: [750, 522, 420] }), lead: 0.98, dur: 1.2 }, draw: person, out: brochureOpens },`
  `pruefen.mjs` habe ich darüber nicht laufen lassen.
- **H.21 · Licht hinter dem Spion, nur wenn ihr vom Baubrief abweichen wollt:** Hinter dem Spion der kleinen Tür brennt von Anfang an ein kleines Bernsteinlicht. Die Klinke geht ungestört herunter. Auf „in“ (52,32), wenn sie unten ist, wird der Spion eine halbe Sekunde dunkel: Jemand sieht hindurch. Dafür spricht: Es beantwortet „who“ mit einem Schreck und reimt sich auf 3.48, wo sein Schatten das Licht im Spion deiner Tür löscht. Dagegen: Der Plan will die Tür dunkel und nur die Klinke in Bewegung. Fertig als `vorschlag-spion.diff` (nach `aenderungen.diff` einspielen), Bilder in `vorschlag-spion.jpg`. Geprüft an 15 Standbildern, nicht im Lauf.
- H.15 · 35,1 bis 36,9: Das kleine „du“ steht vollständig hinter dem Riesen. Neben ihm auf den Kacheln sähe man, wie klein du bist (`scenes/hook2.mjs:230`, Ort `world.at(-196, 0, 170)`). Das Bild steht unter „Bleibt so“, darum gelassen.
- H.18 · 39,63 bis 39,67: Der Steg der Brille geht zwei Bilder lang als eckiger Kasten auf.
- H.21 · 49,4: Der Umriss der kleinen Tür ist 0,2 s lang nur ein halbes U.
- H.10 → H.11 · 26,27 bis 26,37: Vier Bilder lang bist du doppelt da, im Lauf nicht zu merken.
- H.23: Die Stimme sagt „in a different room in the building“. Der Mann rechts im Bild trägt keinen Namen und könnte für den Operator gehalten werden. Die Bauchbinde ist geprüft und stimmt, nur ein Hinweis.

### Bleibt so
Alles aus Runde 2 gilt weiter, nichts davon ist angefasst:
- H.01 (Aufbau, Titel in den Kacheln, Erstarren auf dem Wort), H.01 → H.02, H.02, H.02 → H.03, H.03.
- H.05, H.05 → H.06, H.06, H.06 → H.07, H.07 → H.08 (MACHINE), H.08 → H.09, Aufbau von H.09 und H.10.
- H.12, H.13. H.14: Mauerschnitt, Dächer mit Wassertanks, heißer Raum, OVERHEATED. H.15: Puppenspieler aus Licht. H.16 bis H.18: Gläser wie Lider.
- H.19: Fassade, REAL FREEZE mit Quelle, HOME DRAMATIZED. H.20: 2027 als Hausnummer, eine Lampe, lange Schatten. H.21: Die Klinke geht auf „who“ von innen herunter. H.23: C5 geht aus dem Lautsprecher auf.

Neu dazu:
- H.04: Du stemmst dich gegen den Schrank, die Socke quillt heraus. H.10: Nur dein Spiegelbild im Visier winkt zurück.
- H.18 → H.19: Der Lichtspalt der Kindertür wird das helle Fenster. H.19 → H.20: Zwei Augen glühen im Nebel auf.

### Selbst ausgebessert
`aenderungen.diff`, vier Dateien. Geteilt sind davon zwei: `film.mjs` (eine Zeile, nur C5) und `lib/hands_props.mjs` (neue Option `round` am Mikrofon, ohne sie zeichnet es wie bisher). `lightHands()` hat eine neue Option `only`, ohne sie ebenfalls wie bisher.
Neue Vorschau gegen die alte, Bild für Bild verglichen: Unterschiede nur bei 30,7 bis 32,8 · 34,7 bis 35,1 · 36,9 bis 37,7 · 56,1 bis 56,2 (der Name blendet etwas schneller ein, Beginn unverändert) · 58,9 bis 60,6, dazu die Rundung am Mikrofon.
Nach dem Einbau Bild für Bild ansehen:
`CHUNKS=hook,hook2 node ../../../bausatz/render.mjs --snap 31.2,31.8,32.3,32.6,34.73,34.83,34.93,37,37.17,37.3,37.43,37.5,54.2,59,59.8,60.5 --dir <Ordner>`

### Satz für Satz
Was das Bild ohne Ton sagt, aufgeschrieben, bevor ich es mit dem Text verglichen habe.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil | klickt hier jemand weg? |
|---|---|---|---|---|
| H.01 | There's a robot standing in your bathroom, and it just froze. | Ein Riese putzt mein Bad, seine Augen gehen aus, ein Tropfen hängt in der Luft. | trifft, sehr stark | nein |
| H.02 | Humanoid robots have started cleaning people's homes. | Im Tropfen steht eine Straße kopf, dreht sich, in jedem Haus putzt einer das Fenster. | trifft | nein |
| H.03 | An hour ago, one of them rang your doorbell. | In der Messingklingel spiegelt sich ein Roboter mit Eimer, sein Finger drückt. | trifft, sehr stark | nein |
| H.04 | For a human cleaner, you'd have tidied up. | Gemachtes Bett, du hältst den vollen Schrank zu. | trifft | nein |
| H.05 | For a robot, you didn't even make the bed. | Geteiltes Bild, wüstes Bett, der Schrank platzt auf, du zuckst die Schultern. | trifft, mit Witz | nein |
| H.06 | You left the pills on the counter, and your daughter asleep down the hall. | Pillendose vorn, hinten die angelehnte Tür eines Kindes. | trifft, schön | nein |
| H.07 | Nobody was going to see any of it. | Vor Bett, Pillen und Tür geht eine Jalousie zu. | trifft | nein |
| H.08 | It's a machine. | Die Jalousie ist sein Rücken: MACHINE. | trifft, bester Dreh | nein |
| H.09 | Now it stands there, one arm in the air. | Er ragt über dir auf, du spiegelst dich in seinem Visier. | trifft | nein |
| H.10 | You wave back. | Du winkst, nur dein Spiegelbild winkt zurück. | trifft | nein |
| H.11 | You look for a plug. | Du kniest mit dem Telefon an einer leeren Steckdose, daneben riesige Ringelsocken. | trifft | nein |
| H.12 | But the robot is fine. | Ein Lichtkegel klettert an ihm hoch bis zur Lampe in der Brust. | knapp, „fine“ steht nicht im Bild | nein, man will wissen, wohin der Faden geht |
| H.13 | It just lost its human. | Die Lampe geht aus, der Faden wird schlaff, dunkel. | trifft, das Rätsel ist gewollt | nein |
| H.14 | Somewhere else, in a room you'll never see, somebody's equipment has overheated. | Der Faden führt durch die Wand über Dächer zu einem zugemauerten Haus, drinnen raucht eine Brille: OVERHEATED. | trifft, Wow | nein |
| H.15 | Somebody who was moving those hands. | Zwei Hände aus Licht führen an zehn Fäden den Roboter in deinem Bad. | trifft, Wow | nein |
| H.16 | Somebody who saw the bed. | Durch eine Brille sieht jemand dein Bett. | trifft | nein |
| H.17 | The pills. | Und die Pillen. | trifft | nein |
| H.18 | Your daughter's door. | Beide Gläser werden ein Blick: die Kindertür. | trifft, leiser Schreck | nein |
| H.19 | That freeze really happened, to a customer in San Francisco. | Ein echtes Haus, der erstarrte Arm im Fenster, REAL FREEZE mit Quelle. | trifft | nein, der Beleg kommt zur rechten Zeit |
| H.20 | In twenty twenty-seven, your doorbell could be next. | 2027 steht der Riese vor deiner Tür, es klingelt. | trifft, Leitbild | nein |
| H.21 | So when a robot comes through your door, who are you really letting in? | In seiner Brust ist eine kleine Tür, ihre Klinke geht von innen herunter. | trifft | eher nicht, ruhigste Stelle, aber die Klinke hält |
| H.22 | One reporter simply asked a robot. | Ein Mikrofon an seiner Sprechanlage, ein Lichtpunkt nach dem anderen geht an. | trifft | nein |
| H.23 | [Clip C5] | Der echte Clip geht aus dem Lautsprecher auf, jemand antwortet für den Roboter. | trifft, falscher Name ausgebessert | nein, am Ende 0,9 s Standbild |

### Vermutungen aus `hook-r3-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | vorher selbst bemerkt | Ergebnis |
|---|---|---|
| 19,00 dunkle Balken, zwei Bilder lang | ja | stimmt, stört im Lauf nicht, steht unter „Bleibt so“, gelassen |
| um 21,0 ist die Jalousie sehr dunkel | nein | gemessen: nur 0,2 bis 0,3 s, und zu ist genau der Satz. Gelassen |
| H.12 „fine“ wird nicht gezeigt | nein, das Bild las sich für mich klar | stimmt, stört nicht, der Lichtkegel führt zur Lampe. Gelassen |
| H.22 Mikrofon eckig | ja | bestätigt, behoben |

### Einspielen
`cd <Film-Ordner>/code && patch -p1 < /tmp/claude-0/f126/kritik/hook-r3/aenderungen.diff`
Passt glatt auf den Film-Ordner von heute 13:55 UTC, in einer Wegwerf-Kopie ausprobiert. Die vier Dateien waren im Original seit meiner Kopie unverändert. Zehn Standbilder aus dem Code gleichen der neuen Vorschau.

### Für die Teile danach
- **Andere Clips:** Schneidet die Quelle zu einem anderen Gesicht, bleibt unser Name stehen. `named` nimmt mehrere Zeitfenster: `[[von, bis], [von]]`, Sekunden ab Clipbeginn. C4, C7, C3, C2, C8 und C1 habe ich darauf nicht angesehen, ein Blick lohnt sich.
- **5.30 und alles, was Hände aus Licht halten:** `lightHands(…, { only: 'behind' })`, dann das Ding, dann `only: 'before'`. Muster: `holding()` in `scenes/hook2.mjs:366`. Die Option `hands` an `goggles()` benutzt der Hook nicht mehr, sie ist unverändert da.
- **Mikrofon groß im Bild:** `microphone.held({ round: true })`.

### Fallen im Bausatz
- Durchsichtige Striche, Stück für Stück gezogen, liegen an jeder Naht doppelt und bekommen Perlen. Als eine Form zeichnen (`ribbon()` in `lib/hook2_parts.mjs:382`).
- `pruefen.py` misst das Korn des Videos mit: Derselbe Hook hat 1,4 % Stillstand mit `-tune grain` und 3,1 % ohne. Nur gleich kodierte Vorschauen vergleichen. Die Zahlen oben sind gleich kodiert.

### Zeichenzeit
In 1080p, fremde Läufe daneben, je zwei Messungen, vorher / nachher in ms: H.14 bei 31,2 391 bis 497 / 410 bis 524 · 32,3 240 bis 304 / 245 bis 265 · H.14 → H.15 760 bis 819 / 583 bis 694 · H.15 → H.16 909 bis 1066 / 755 bis 886 · H.22 547 bis 623 / 336 bis 472. Nichts ist spürbar langsamer geworden.
