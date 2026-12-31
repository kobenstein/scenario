# Motion-Kritik · Film 126 · Hook, Runde 1

## Hook, Runde 1

Geprüft: 0:00 bis 1:02,6, Zeilen H.01 bis H.23 (C5 nur, wie er hereinkommt). Grundlage: Vorschau 960×540, Standbilder in 1080p aus der Kopie, jeder Übergang Bild für Bild als Streifen, ohne Ton.
Werkzeuge vorher: `pruefen.mjs` 1 Fund (KANTE 0:34,25) · `pruefen.py` 6 Sprünge, keine Blitze, 1,9 harte Schnitte/min (beide im Clip C5), Bewegung 1,03 (p90 7,06), Stillstand 4,26 %.
Werkzeuge nach dem Ausbessern: `pruefen.mjs` 0 Funde (0 bis 57 s) · `pruefen.py` 8 Sprünge, alle angesehen und gewollt (Zoom, Gegenstand kommt ins Bild), Bewegung 1,20 (p90 7,04), Stillstand 3,57 %. Ohne C5 sind es 1,54 % (vorher 2,17 %): Der Clip hat 24 Bilder je Sekunde, jedes fünfte Bild steht doppelt.
Bearbeitet und benotet von `claude-opus-5-6`.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7** |

Die Noten gelten für die Vorschau **vor** dem Ausbessern. Die ausgebesserte Fassung muss in Runde 2 ein anderer Kritiker benoten.

Der Hook trägt durch seine Ideen: der Riese im goldenen Fenster, der auf „froze“ auf das Bild genau stehen bleibt, die Lamellen, die sein Rücken sind, der Puppenspieler über den Dächern. Von der 8 hält ihn das Licht ab: H.09 bis H.13 und das Leitbild H.20 stehen nicht unter einem einzigen Licht mit klaren Schatten wie die Referenzbilder, und H.10 zeigt das Gegenteil des Satzes, weil du der Wand winkst.

### Motiv-Abgleich
Alle Bilder eigen. Knapp daneben, aber kein Treffer: H.22 (Sprechanlage mit leuchtenden Löchern) neben #120 (runde Sprechanlage, Cyan, an der Hauswand). Unsere bleibt eckig, bernsteinfarben und Teil seiner Brust.

### Die fünf schwächsten Szenen
Zeilennummern: Original in `code/`, wie es dir vorlag. Alle fünf sind in der Kopie ausgebessert.

**1. H.09 und H.10 Der Arm in der Luft · 0:22,5 bis 0:25,8**
Was stört: Du stehst mit dem Rücken zu uns und winkst der Wand, er schaut aus dem Bild, weg von dir. Er ist von unten gesehen, der Raum auf Augenhöhe. Der Tropfen ist eine Münze, die Faust ein grauer Klumpen, die Bürste stößt an den oberen Rand.
Stattdessen: Eine Kamera für alles, sie liegt auf dem nassen Boden hinter dir. Er ragt links auf und sieht auf dich herab, der Arm mit der Bürste steht frei vor dem hellen Fenster, du stehst klein rechts unten und hebst denselben Arm. **Neu komponiert.**
Code: `lib/hook_parts.mjs:1004`

**2. H.20 Er an deiner Tür (Leitbild) · 0:45,6 bis 0:48,7**
Was stört: Rechts hängt eine Lampe, aber er ist von allen Seiten hell und wirft keinen Schatten, du auch nicht. Er klebt als Aufkleber auf der Wand.
Stattdessen: Die Lampe ist das einzige Licht. Seine linke Seite liegt im Dunkel, lange Schlagschatten von ihm, dir und dem Busch laufen über die Dielen nach vorn links.
Code: `scenes/hook2.mjs:438` und `:457`

**3. H.11 bis H.13 Der Aufstieg an ihm · 0:26,1 bis 0:30,4**
Was stört: Ein graublauer Schleier liegt 4,3 s über allem. Das Fenster war eben noch gold und ist plötzlich nachtblau.
Stattdessen: Dein Handylicht ist das eine Licht, der Rest wird dunkler statt grauer. Im Fenster steht der letzte Abendschein, er geht mit der Lampe in seiner Brust aus.
Code: `scenes/hook2.mjs:65`, `lib/hook2_parts.mjs:88`

**4. H.14 Brille und Handschuhe · 0:33,0 bis 0:34,3**
Was stört: Brille, Band und Handschuhe ergeben ein blaues Gesicht mit Mund, das sich die Hände an die Wangen hält. Die Handschuhe wirken voll, ihre Stulpen sind abgeschnitten.
Stattdessen: Brille links mit losem Band in einer Schlaufe, sie raucht noch. Die Handschuhe rechts, flach hingeworfen, mit dunkler, offener Stulpe: leer.
Code: `scenes/hook2.mjs:121`

**5. H.21 und H.22 Klinke und Mikrofon · 0:50,7 bis 0:55,4**
Was stört: Der wichtigste Moment des Hooks ist eine Klinke, die mit Schild nur etwa 60 × 80 px groß ist. In H.22 zeigt das Mikrofon vom Lautsprecher weg.
Stattdessen: Die Fahrt endet näher, die Klinke steht fast in der Bildmitte und fängt einen kleinen Schein, wenn sie fällt. Das Mikrofon zielt in den Lautsprecher und rückt auf „asked“ näher.
Code: `scenes/hook2.mjs:449` und `:483`

### Muss
Alles erledigt. Zeilennummern: Kopie, Ordner `films/126/code/`.

| Zeile · Zeit | Was | Behoben in |
|---|---|---|
| H.01 · 0,0 | Orange Tropfen am Visier sehen im allerersten Bild aus wie Funken aus seinem Kopf, neben der Bürste wie eine Kralle. Jetzt klares Wasser, verteilt. | `lib/hook_parts.mjs:47`, `:62` |
| H.01 · 3,6 bis 4,9 | Der hängende Tropfen war eine Münze mit Haus darauf, jetzt ein Tropfen mit Glanz. | `lib/hook_parts.mjs:194`, `:327` |
| H.03 → H.04 · 10,8 | Klinke, Schallringe und Schrankknäufe standen vier Bilder lang doppelt. Jetzt liegen Klinke und Knauf aufeinander, die Ringe verklingen vorher. | `lib/hook_parts.mjs:775` |
| H.09, H.10 · 22,5 bis 25,8 | Siehe oben, neu komponiert. Du winkst zweimal hin und her. | `lib/hook_parts.mjs:1021` bis `:1131`, `scenes/hook.mjs:83` |
| H.10 → H.11 · 26,1 bis 26,3 | Schwarzes Loch mit einer Lichtkugel. Jetzt geht das Gold im Fenster über Kupfer in den Abend, du bleibst sichtbar, dein Handy nimmt die Kamera mit. | `lib/joins.mjs:23` |
| H.11 bis H.13 · 26,1 bis 30,4 | Ein Licht statt Schleier. | `scenes/hook2.mjs:67`, `lib/hook2_parts.mjs:95` |
| H.14 · 33,0 bis 34,3 | Brille und Handschuhe neu gelegt. | `lib/hook2_parts.mjs:463`, `:485` |
| H.15, H.16 · 34,4 bis 37,6 | Flache gelbe Gummihände. Jetzt Hände aus Licht: Sie steigen aus den Handschuhen, die leer liegen bleiben, und vergehen zum Arm hin im Korn. | `lib/hook2_parts.mjs:546`, `scenes/hook2.mjs:178` |
| H.17, H.18 · 38,7 bis 40,6 | Der Brillenrand fehlte zwischen den Gläsern, dazu Kerben. Jetzt laufen die zwei Gläser wie zwei Tropfen zusammen, der Rand ist rundum gleich breit. | `lib/hook2_parts.mjs:726`, `:746` |
| H.19 · 41,3 bis 44,8 | Haarlinien im Nebel, Schattenriss ohne Bürste, Hand vom Fensterrahmen abgeschnitten. | `lib/hook2_parts.mjs:819`, `scenes/hook2.mjs:392` |
| H.20 · 45,6 bis 48,7 | Ein Licht, lange Schatten. | `scenes/hook2.mjs:455` bis `:497` |
| H.21 · 50,7 bis 53,0 | Klinke mit Schild jetzt etwa 100 × 130 px, nahe der Mitte, Rand bleibt dunkel, sonst bewegt sich nichts. | `scenes/hook2.mjs:480`, `lib/robot_door.mjs:28` |
| H.22 · 52,9 bis 55,4 | Mikrofon zielt in den Lautsprecher, der warmes Licht auf den Schaumstoff wirft. | `scenes/hook2.mjs:538` |
| H.14 → H.15 · 34,25 | KANTE: Die Glut des Fadens sprang in einem Bild. | `scenes/hook2.mjs:136` |

### Kann
Erledigt:
- H.02 → H.03 · 8,6: Er schimmerte vier Bilder lang durchsichtig im Messing. Jetzt ist das Wasser weg, bevor er von unten ins Messing kommt (`lib/hook_parts.mjs:514`, `scenes/hook.mjs:106`).
- H.03: Der Eimer hängt an seiner Faust und ist ganz im Spiegel (`lib/hook_parts.mjs:430`).
- H.06 · 16,6 bis 17,1: Die Dose stand ganz still, die Kamera schiebt sich jetzt sacht weiter vor (`lib/hook_parts.mjs:833`, `scenes/hook.mjs:66`).
- H.07: Bett, Dose und Tür klebten flach auf der gelben Wand. Jetzt eine Sonne: Fensterfleck an der Wand, Schatten nach links (`lib/hook_parts.mjs:932`).
- H.07 → H.08 · 20,8 bis 21,1: fast schwarz. Das Blech bekommt sein Licht schon, während die Sonne aus den Schlitzen geht (`scenes/hook.mjs:91`).
- H.14: Das Schild ging dreimal in 0,3 s an und aus, jetzt einmal auf „overheated“ (`scenes/hook2.mjs:139`). Der Ständer des Ventilators lag vor dem Flügel (`lib/hook2_parts.mjs:420`).
- H.15: Die Lichter auf den Dächern haben Dachfenster (`lib/hook2_parts.mjs:593`).
- H.18 → H.19 · 40,7 bis 41,1: Statt einer harten gelben Karte quillt Licht aus dem Spalt und wird erst dann die Fensterscheibe (`scenes/hook2.mjs:407`).
- H.21 · 49,67: Die Tür in der Brust war in einem Bild da, jetzt wächst sie heraus (`lib/robot_door.mjs:45`).

Offen, kein neues Bild nötig:
- H.04 · 11,4 bis 12,2: Du breitest die Arme aus, statt zu drücken. Körper etwa 6° nach hinten gegen die Türen lehnen, Füße 60 px weiter vor, Handflächen auf Höhe der Knäufe (`lib/hook_parts.mjs:761`, `against`).
- H.14 → H.15 · 34,6 bis 34,9: Aus der Tischplatte werden Dielen und dann Kacheln, noch zwei kurze Blenden. Schöner: Die Fugen der Dielen laufen als Fugen der Kacheln weiter (`scenes/hook2.mjs:246`).
- Tempo der ersten 26 s: p90 9,7, im ganzen Hook 7,04. Das sind sieben Fahrten in 26 s, alle stehen unter „Bleibt so“. Falls das zu schnell wirkt: in `scenes/hook.mjs:91` (`away`) und `lib/hook_parts.mjs:1001` (`tip`) `q4` durch `s2` ersetzen, das nimmt der Spitze die Schärfe, ohne eine Zeit zu ändern (nicht ausprobiert).

### Bleibt so
- H.01: Aufbau, Titel in den Kacheln, das Erstarren genau auf dem Wort (3,53 bis 3,57), die Augen gehen erst danach aus.
- H.01 → H.02: Sturz in den Tropfen. H.02: Straße, die kopfsteht und sich aufrichtet. H.02 → H.03: Die Linse wird die Messingkuppel.
- H.03: Spiegelung, Finger, Schallringe.
- H.05: HUMAN und ROBOT im geteilten Bild. H.05 → H.06: Gitarre wird Dose.
- H.06: Dose, Flur, Kindertür mit Zeichnung und Hase. H.06 → H.07: Der Lichtspalt kippt und wird zur Jalousie.
- H.07 → H.08: Die Lamellen sind die Schlitze in seinem Rücken, MACHINE. H.08 → H.09: Schraube wird Schulter.
- H.12, H.13: Aufstieg an ihm, das Licht geht aus, der Faden wird schlaff.
- H.14: Dächer mit Wassertanks. H.15: der Puppenspieler von oben. H.16 bis H.18: Gläser gehen auf wie Lider.
- H.19: Textblock mit Quelle und HOME DRAMATIZED. H.19 → H.20: Die Nebelbank wird der Riese, die Fensterhälften werden Augen.
- H.20: 2027 als Hausnummer. H.23: C5 geht aus dem Lautsprecher auf.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| H.01 | There's a robot standing in your bathroom, and it just froze. | Ein Riese putzt mein Bad und bleibt plötzlich stehen. | trifft |
| H.02 | Humanoid robots have started cleaning people's homes. | In jedem Fenster einer Straße putzt einer, alles in einem Tropfen. | trifft |
| H.03 | An hour ago, one of them rang your doorbell. | Er klingelt, wir sehen ihn im Messing. | trifft |
| H.04 | For a human cleaner, you'd have tidied up. | Aufgeräumtes Zimmer, du hältst einen platzenden Schrank zu. | trifft |
| H.05 | For a robot, you didn't even make the bed. | Alles fällt heraus, das Bett ist zerwühlt, du zuckst mit den Schultern. | trifft |
| H.06 | You left the pills on the counter, and your daughter asleep down the hall. | Pillendose vorn, hinten eine Kindertür einen Spalt offen. | trifft |
| H.07 | Nobody was going to see any of it. | Eine Jalousie geht vor Bett, Pillen und Tür zu. | trifft, war flach, jetzt mit Tiefe |
| H.08 | It's a machine. | Metallrücken, MACHINE. | trifft |
| H.09 | Now it stands there, one arm in the air. | Vorher: Büste mit erhobenem Arm, du schaust zur Wand. Jetzt: Er ragt über dir auf, die Bürste in der Luft. | halb, ausgebessert |
| H.10 | You wave back. | Vorher: Du winkst der Wand. Jetzt: Du winkst ihm, er sieht auf dich herab. | daneben, ausgebessert |
| H.11 | You look for a plug. | Du leuchtest eine leere Steckdose neben riesigen Socken an. | trifft, war zu trüb |
| H.12 | But the robot is fine. | Das Licht fährt an ihm hoch, alles heil. | trifft, war verschleiert |
| H.13 | It just lost its human. | Das Licht in seiner Brust geht aus, der Faden wird schlaff. | trifft, stark |
| H.14 | Somewhere else, in a room you'll never see, somebody's equipment has overheated. | Der Faden läuft über Dächer in einen heißen Raum. Vorher ein blaues Gesicht, jetzt eine rauchende Brille und leere Handschuhe. | halb, ausgebessert |
| H.15 | Somebody who was moving those hands. | Riesige Hände führen an Fäden einen winzigen Roboter. | trifft |
| H.16 | Somebody who saw the bed. | In der Brille steht mein Bett. | trifft |
| H.17 | The pills. | Und die Pillen. | trifft |
| H.18 | Your daughter's door. | Der Blick auf die Kindertür, lange. | trifft, leiser Schreck |
| H.19 | That freeze really happened, to a customer in San Francisco. | REAL FREEZE mit Quelle, Schattenriss im Fenster. | trifft |
| H.20 | In twenty twenty-seven, your doorbell could be next. | Er steht vor deiner Tür, 2027, es klingelt. | trifft, Licht war flach |
| H.21 | So when a robot comes through your door, who are you really letting in? | In seiner Brust ist eine Tür, die Klinke geht langsam herunter. | halb (Klinke zu klein), ausgebessert |
| H.22 | One reporter simply asked a robot. | Ein Mikrofon fragt die Sprechanlage in seiner Brust. | halb (Mikrofon zeigte weg), ausgebessert |
| H.23 | [Clip C5] | Der Clip geht aus dem Lautsprecher auf. | trifft |

### Vermutungen aus `hook-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | vorher selbst bemerkt | Ergebnis |
|---|---|---|
| H.01 orange Tropfen am Visier | ja | bestätigt, behoben |
| H.09, H.10 plump von unten, Helm wie Kugel mit Loch | ja, war Platz 1 | bestätigt, neu komponiert. Die feste Stelle (1392, 1006) braucht es nicht mehr, der Übergang fragt `yourHand()` |
| H.03 Eimer angeschnitten | nur halb | bestätigt, behoben |
| 20,9 bis 21,1 s sehr dunkel | gesehen, aber nicht als Fehler notiert | bestätigt, behoben |
| KANTE 34,25 | ja (Werkzeug) | bestätigt, behoben |
| H.15 steht nur rund 1,5 s ruhig | nein | stimmt (35,2 bis 36,8), das Bild ist in dieser Zeit aber gut zu lesen. So gelassen |
| H.20 Größenunterschied stark genug? | nein | verworfen: 780 zu 254 px, gut dreimal so groß, er füllt den Türrahmen |
| H.22 ab 54 s bewegen sich fast nur Lichter | nein | bestätigt, behoben: Die Kamera zieht weiter an, das Mikrofon rückt nach |
| Hälfte 1: p90 9,59, Stillstand 3,59 % | Stillstand ja, p90 nein | p90 bestätigt (9,55, jetzt 9,70, siehe Kann). Stillstand in den ersten 26 s: ich messe 2,05 %, jetzt 1,15 % |

### Für die Teile danach
- **4.65** nutzt `stillThere()`. Die Aufrufe bleiben gleich, das Bild ist neu: Kamera auf dem Boden hinter dir, er links und sieht herab, seine Faust bei etwa (1300, 470), das Fenster oben von x 712 bis 1404 bei y 184, die rechte Kante läuft schräg nach (1490, 1080), du rechts unten. Der Faden aus seinem Rücken muss hinter ihm liegen: Dafür braucht `stillThere()` einen Rückruf zwischen Raum und Riese. Nicht eingebaut, weil die Schnittstelle gleich bleiben sollte.
- **4.65 → 4.66** und **5.08** gehen vom Fenster und der Haltung aus H.09 aus: Bitte das neue Bild als Vorlage nehmen. In `FIGUREN.md` sind die Zahlen für H.09 veraltet (`yaw 15, turn .25, x 520, y 1230, h 1000`).
- **5.30** (Brille und leere Handschuhe am Faden): `onTheTable()` und `lightHands()` in `lib/hook2_parts.mjs` zeigen, wie die beiden jetzt aussehen.
- `doorOn()` hat eine neue Option `lever` (Größe der Klinke, Standard 1), und das Türblatt blendet sich beim Herauswachsen über drei Bilder ein. `darkness()` kann jetzt `by: 'multiply'` und `except`.
- Verträglich mit dem, was schon gebaut ist: Das Diff geht glatt in den heutigen Filmordner. 91 Momente aus 1a, 1b und 2a sind mit und ohne Diff pixelgleich. Einzige Änderung dort: In 1.01 (64,07 bis 64,13 s) wächst die Tür jetzt weich heraus, vorher war sie in einem Bild da. Angesehen, besser.

### Fallen im Bausatz
- `sh()` mit halber Deckkraft zieht eine Haarlinie, wenn die Startlinie in der Form liegt: Startlinie nach außen legen.
- `destination-out` schneidet auf dieser Leinwand falsch ab, wenn dazu ein gedrehtes `sh()` oder ein `clip()` auf derselben Seite kommt: Maske auf einer eigenen Seite malen.
- `giant(… mode: 'flat')` zeichnet nicht, was er hält.
- `castShadow()` wird zum dünnen Strich, wenn das Licht von der Seite kommt.
- `freeze()` auf einer Seite, die je Bild nur einmal gezeichnet wird, kostet nur Zeit (100 bis 150 ms).
- Der Schlüssel von `pixels()` und `memo()` darf nichts enthalten, was sich mit der Kamera ändert, sonst wird das Bild für jedes Bild neu gemalt. Mir ist das in H.01 passiert (700 statt 270 ms), behoben.
- Ein Lauf über weit verstreute Einzelbilder aus vielen Szenen wuchs bei mir auf 14 GB und wurde vom System beendet. Höchstens etwa zehn solcher Bilder je Lauf, und nie zwei Läufe zugleich.

Bildzeit in 1080p bei freiem Rechner, 32 Momente: im Mittel 253 ms, Original 224 ms. Über 250 ms liegen fast dieselben Stellen wie im Original, neu dazu kommen die Hände aus Licht (34,5 s). Am längsten braucht 37,2 s mit 541 ms (Original 461 ms).
