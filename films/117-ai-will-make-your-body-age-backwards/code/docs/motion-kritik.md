# Motion-Kritik · Film 117

<!-- Schreibt der Motion-Kritiker, ein eigener Agent mit frischem Kontext. Ablauf und Maßstab: bausatz/PRUEFPUNKTE.md, Form: template/film/code/docs/motion-kritik.md. Je Station und Runde ein Abschnitt. -->

## Station A, Runde 1

Geprüft: 0:00 bis 2:21, Zeilen H.01 bis 2.15. Grundlage: selbst gerenderte Vorschau (halbe Größe, 0:00 bis 2:23), Bögen mit einem Bild alle 0,5 s, Streifen aller 25 Übergänge und des Kartenkippers, `audio/timing.json`, `docs/shots.md`, `docs/MOTION.md`.
Werkzeuge vor dem Ausbessern: `pruefen.mjs` ohne Fund, zu kurz stehen H.09 (1,1 s), H.17 (0,7 s), 2.08 (1,5 s), 2.10 (1,4 s), 2.14 (1,2 s) · `pruefen.py` 8 Sprünge, keine Blitze, 0,4 harte Schnitte/min, Bewegung Median 0,66 und p90 3,60 (beides unter #123), Stillstand 2,8 %, Helligkeit 85.
Alle geprüften Akzente sitzen nach dem Neubau der Zeitleiste auf ihrem Wort.

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 8 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8 |
| Bewegung und Kamera | 7 |
| Übergänge | 7 |
| Abwechslung | 9 |
| **Gesamt** | **7** |

Es tragen das Licht, die Größenverhältnisse und die Verwandlungen: Taste wird Sonne, Leuchter genau von unten, Bild als Spielkarte. Unter der 8 hielten die Station doppelt belichtete Übergänge, die unlesbare Pointe in H.14, die zu schnellen Zahlen in H.22 und die „junge“ Person in 2.11, die grauhaarig aussah. Sie war auch das einzige Bild, das schwächer gezeichnet war als die Referenz.
Die Noten gelten für den Stand **vor** dem Ausbessern. Den neuen Stand benotet Runde 2.

**Der Anfang:** Nach vier Sekunden hat ein Fremder Körper, rückwärts und Maschine verstanden. Der Riese, die Rückspul-Taste und der Cyan-Reif sagen es ohne Ton. Knapp war nur die Auflösung: Riese und du waren erst bei 0:04.5 aufgerichtet, als schon der Übergang begann. Jetzt stehen beide ab etwa 0:04.2.

**Zu viele Sprünge?** Zwischen den Bildern nein: Fast jedes entsteht aus einem Ding des vorigen, nur H.10 → H.12 zählt das Werkzeug als harten Schnitt. Dicht ist der Hook trotzdem, 4,0 s je Bild in den ersten 24 s. H.06, H.07 und H.08 sind drei Orte in zehn Sekunden. Die drei Zettel halten sie zusammen, darum lassen.

### Motiv-Abgleich
Alle Bilder eigen, kein Treffer. Ein Ding stand auf der Liste „Abgenutzt“ und wird im Satz nicht genannt:

| Zeile | Bild | steht schon bei | Muss: neu als |
|---|---|---|---|
| H.22 | du mit Laterne in der Hand vor etwas Riesigem | Abgenutzt | erledigt: du hältst eine kleine Kerze auf einem Teller, das Zeichen dieses Films |

`docs/shots.md` H.22 nennt noch die Laterne und die Zahlen 47, 53, 66. Beides nachziehen.

### Die fünf schwächsten Szenen
**1. 2.11 Zwei Menschen auf der Wiese · 2:03 bis 2:09**
Was stört: Der Schein machte das Haar grau und lag wie eine gelbe Maske am Hals, die Abwehrzellen sahen aus wie Punkte auf dem Mantel. „Young brain“ zeigte einen alten Kopf.
Stattdessen: Haar bleibt dunkel, das Gehirn sitzt im Kopf, das Licht steht hinter der Person. Erledigt. Noch besser: Statt loser Zellen brennt in der Brust ihr kleiner Leuchter aus 2.09 mit zwei hohen Flammen.
Code: `scenes/s2a.mjs`, `meadow`

**2. H.14 About thirty years younger · 0:40.4 bis 0:42**
Was stört: „About“ und „thirty“ standen dunkelblau auf dunklem Violett, lesbar erst ab 0:41.3. „younger“ stieg durch die Quellenzeile.
Stattdessen: Schrift hell, solange die Wand dunkel ist, und dunkel, sobald die Flamme sie erhellt. Erledigt.
Code: `scenes/hook.mjs`, `labType`

**3. H.22 Die Torte · 1:07.9 bis 1:10**
Was stört: Der Schatten wechselte dreimal in zwei Sekunden, die 53 stand rund 0,2 s.
Stattdessen: nur 60 → 47 → 66. Erledigt, 47 steht jetzt etwa 0,9 s.
Code: `scenes/hook.mjs`, `castAt`

**4. H.19 Der Schatten als Karte · 0:55 bis 0:58**
Was stört: Drei Sekunden fast Stillstand, kein Akzent auf „coming back“ und „without any laboratory“.
Stattdessen: Licht läuft von der Brust in die Hand, je eins auf „start“, „coming back“, „without“, „laboratory“. Erledigt. Größerer Umbau, wenn gewünscht: Auf „without any laboratory“ schließt der Schatten von allein die Faust und öffnet sie wieder.
Code: `scenes/hook.mjs`, `returning`

**5. 2.15 Praxis und Labor · 2:17 bis 2:21**
Was stört: 4,5 s, in denen nur das Fenster heller wird, die Köpfe sich heben und der Haken schwingt.
Stattdessen: Auf „doctor's office“ fällt der Schein des fernen Leuchters durchs Fenster als elf kleine Lichtflecken an die Praxiswand. Sie bleiben unter dem leeren Haken stehen, der Leuchter selbst kommt nicht. Nicht gebaut.
Code: `scenes/s2a.mjs`, `practice`

### Muss
Offen (inzwischen vom Film-Thread eingebaut):
1. **H.02, 0:05.4 bis 0:06.5:** Der Schatten des Stocks liegt frei auf dem Boden und berührt den Stock nicht. Die Lösung braucht einen neuen, freiwilligen Parameter in `lib/signs/golden.mjs`. Die Datei gehört allen Stationen, darum nicht eingebaut. Fertig und an der Vorschau geprüft in `stock-schatten.diff` (drei Zeilen). Die Haltung `crooked` benutzt sonst niemand, ohne den Parameter bleibt alles gleich.

Erledigt (siehe „Selbst ausgebessert“): H.14 Schrift · H.22 Zahlen und Laterne · 2.11 junge Person · H.19 Stillstand · H.05 junges Spiegelbild nur 0,25 s klar · Doppelbilder in H.01 → H.02, H.10 → H.12, H.17 → H.18, H.22 → 1.01, 1.02 → 1.05, 2.14 → 2.15 · harte senkrechte Goldkante im Schatten bei 0:06.5.

Sprünge, die `pruefen.py` jetzt noch meldet, alle als Ausschnitt angesehen, kein Muss: 0:27.6 und 0:28.4 (Blatt hebt und legt sich) · 0:34.6 und 0:34.7 (Flüssigkeit wird in Stufen kühler, höchstens 17 von 255) · 1:02.8 (Zahl am Band geht an) · 1:39.0 (Briefzeile schreibt sich) · 2:01.8 (Karte steht auf der Kante).

### Kann
- H.17 steht jetzt 0,9 statt 0,7 s, H.09 1,1 s, 2.14 1,2 s. Mehr geben die Sätze nicht her, außer H.16 und H.17 teilen sich ein Bild.
- 0:09.20: Beim Auftauchen des Spiegelbilds sieht man zwei bis drei Bilder lang die Beine durch den Mantel (`leapToMirror`, Spiegelbild als eine Ebene zeichnen).
- H.07: Der Mantel wirkt klumpig, die Schulter hat keine klare Kante (`december`).
- H.10, 0:28.5 bis 0:30.8: Der Glanz auf „still written“ ist kaum zu sehen (`readAt`).
- 0:34.6: Die Farbe der Flüssigkeit weicher abstufen (`dish`, gemeinsames Zeichen).
- 1:05.2: Für wenige Bilder steht der Mantel ohne Kopf über den Flammen (`gateToCake`).
- 1.01, 1:13.5 bis 1:16.5: wenig Bewegung. Die Kinderwagen gehen auf „a thousand“ plötzlich an, besser Reihe für Reihe den Hang hinauf.
- 1.05, 1:27.3 und 1:28.9: Die Wandschatten sind beim Erscheinen und beim Haltungswechsel halb durchsichtig (`party`, `changing`).
- 1.02 → 1.05, 2.11 → 2.12 und 2.14 → 2.15: Für vier bis acht Bilder stehen alte Menschen durchsichtig im neuen Raum. Jetzt kürzer, aber noch da. Sauber wäre eine Kamerafahrt an der Flammenlinie hoch, bis die Leute unten aus dem Bild sind.
- 2.09: „five“ steht halb auf dem Haar der vierten Person, die Schrift 40 px höher setzen.

### Bleibt so
H.01 Riese mit Taste und Reif · H.02/H.03 goldener Schatten springt davon · Lichtbogen wird Spiegel · Schnitt wird Fenster, Fenster wird Treppenhaus · Spiegel aus Zellen und das Buch im Kern · Kerze wird Fingerkuppe · Schatten von Nerv und Knochen auf der Haut · Figur aus Flammen im Reif · Torte von unten · Bank mit Flammenlinie 28 bis 61 · Festtafel mit den zwei Schatten · Röhrchen als Turm · Feld aus Röhrchen mit dem Reif als Mond · Leuchter im Aufbau und genau von unten · fünf Rücken · Bild kippt als Karte · Hammer hält über der Kerze · Brief im Schlitz.

### Selbst ausgebessert
Direkt in den Dateien der Station A. Vorher-Stand in `vorher/`, Änderungen in `ausgebessert.diff`.
Danach: `pruefen.mjs` über 0:00 bis 1:36 und 2:00 bis 2:23 ohne offenen Fund. Es meldete erst eine Kante bei 0:32.72, nach deren Reparatur lief nur 0:28 bis 0:36 noch einmal. 1:36 bis 2:00 ist unverändert und lief nur vorher.

| Datei | was | Bild für Bild ansehen |
|---|---|---|
| `scenes/hook.mjs` | Riese und du früher aufgerichtet | 0:03.9 bis 0:04.6 |
| | Schatten vor der Landung ausgewachsen, Goldkante als Licht | 0:05.2 bis 0:06.7 |
| | junges Spiegelbild rund 0,5 s klar | 0:11.2 bis 0:12.5 |
| | Schale landet ohne Doppelbild auf „isn't“ | 0:32.3 bis 0:32.9 |
| | Schriftfarbe folgt dem Licht, Quelle nach „younger“ | 0:40.4 bis 0:42 |
| | Buch schließt später, Übergang beginnt 0,18 s später | 0:47.5 bis 0:48.7 |
| | Licht läuft durch den Arm | 0:55.4 bis 0:58 |
| | nur 47 und 66, Kerze statt Laterne | 1:05 bis 1:10 |
| | Reif und du starten später, die 66 geht vor der Straße | 1:10 bis 1:11.3 |
| `scenes/s1.mjs` | Tafel geht sauber nach oben, Überblendung kürzer | 1:26.4 bis 1:27.6 |
| | Nierenbild verdeckt den Kopf des Untersuchten nicht mehr. Es streift jetzt die Person links daneben, die gerade nicht dran ist | 1:20 bis 1:22.4 |
| `scenes/s2a.mjs` | junge Person mit dunklem Haar und Licht dahinter | 2:03 bis 2:09 |
| | Fenster der Praxis nicht mehr deutlich doppelt | 2:15.6 bis 2:16.6 |
| `lib/a_seam.mjs` | Option `tail: false`, sonst unverändert | |

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| H.01 | Artificial intelligence … backwards | Ein Reif tastet einen Riesen ab, die Rückspul-Taste geht an, er richtet sich auf | sitzt |
| H.02 | Not slower aging | alte Frau mit Stock, langer krummer Schatten | sitzt, Stockschatten offen |
| H.03 | Reverse aging | der Schatten wird jung und springt davon | sitzt |
| H.04 | the morning you turn sixty | Bad, Kuchen mit 60, du vor dem Spiegel | sitzt |
| H.05 | body has been leaving you notes | junges Spiegelbild, Riesenhand klebt den dritten Zettel an | sitzt |
| H.06 | A cut … still open | Schnitt auf dem Handrücken glimmt, altes Pflaster fällt | sitzt |
| H.07 | A December cold … chest | Schneesturm in der Brust | sitzt |
| H.08 | The suitcase … stairs | Koffer rutscht im Treppenhaus zurück | sitzt |
| H.09 | what the mirror doesn't show | das Spiegelbild zerfällt in Zellen | sitzt |
| H.10 | still written inside them | riesiges Buch in einer Zelle | sitzt |
| H.11 | stopped reading most of it | das Licht schrumpft auf einen Fleck | sitzt |
| H.12 | That isn't a hope | Schale wird hart hingestellt | sitzt mit Ton |
| H.13 | took skin cells … measured again | Pipette, Scheibe dreht dreizehnmal zurück, Zahlenband | sitzt, 13 Tage in einer Schale stimmt |
| H.14 | About thirty years younger | Kerze wächst am Band von 50 auf 20 | jetzt lesbar, Fakt stimmt |
| H.15 | still skin | Kerze wird Fingerkuppe | sitzt |
| H.16 | hadn't turned into something else | fremde Schatten ziehen vorbei und gehen | verständlich |
| H.17 | They had simply remembered | alle Zeilen leuchten wieder, das Leseband liegt | sitzt, kurz |
| H.18 | what would come back first in you | die Zettel fliegen in deinen Schatten | sitzt |
| H.19 | a likely order … without any laboratory | Nummern 1 bis 4, der Arm leuchtet allein weiter | sitzt, jetzt mit Bewegung |
| H.20 | can't turn back a clock you can't read | Kerze vor einem Zifferblatt ohne Zahlen | sitzt |
| H.21 | a machine has to work out how old | der Reif macht aus dir viele Flammen, ein Zeiger sucht | sitzt |
| H.22 | number on your cake … least honest | 60 auf der Torte, der Schatten zeigt 47, dann 66 | sitzt jetzt |
| 1.01 | small city in New Zealand | steile Straße, Schild DUNEDIN, viele Kinderwagen | sitzt |
| 1.02 | At thirty-eight … kidneys to gums | Reihe mit Schildern 38 und Geräten | sitzt |
| 1.03 | under thirty | hohe Kerzen, 28 und 29 | sitzt |
| 1.04 | over sixty | ein Stummel, 61 | sitzt, 28 bis 61 stimmt |
| 1.05 | a birthday party … a generation apart | zwei gleich alte Gäste, ein junger und ein alter Schatten | stärkstes Bild in Teil 1 |
| 2.01 | that gap in a single tube | junger und alter Schatten im Röhrchen | sitzt |
| 2.02 | proteins, tiny messages from your organs | Briefe im Bernstein, Organe darunter | sitzt |
| 2.03 | trained on blood … each organ | Feld aus Röhrchen, der Reif geht auf, ein Leuchter entsteht | sitzt |
| 2.04 bis 2.06 | heart, liver, brain | drei Kerzen in Organform gehen nacheinander an | sitzt genau |
| 2.07 | Eleven separate readings | elf Flammen, der Saal wird golden | sitzt, elf stimmt |
| 2.08 | something unsettling | von unten: eine Flamme faucht | sitzt |
| 2.09 | one in five … one organ | fünf Rücken, ein Leuchter mit überdrehter Kerze | sitzt, Nature 2023 stimmt |
| 2.10 | Now flip it | das Bild kippt wie eine Karte | sitzt |
| 2.11 | brain and immune system … less than half | leuchtendes Gehirn, der Schatten schrumpft auf 44 Prozent | sitzt jetzt, „during the study“ steht da |
| 2.12 | isn't a sentence | Richterhammer hält über der Kerze | sitzt |
| 2.13 | It's an address | Umschlag „Your kidneys“ | sitzt |
| 2.14 | where to look first | Brief im Schlitz, die Nieren leuchten | sitzt |
| 2.15 | research labs, not … office | leerer Haken in der Praxis, Leuchter fern auf dem Hügel | verständlich, ruhig |

## Station C, Runde 1

Geprüft: 4:42 bis 8:10, Zeilen 3.28 bis 4.21. Grundlage: selbst gerenderte Vorschau (`--scale .5`, ohne Ton), Bogen mit einem Bild alle 0,5 s, jeder der 34 Übergänge als Streifen mit 12 Bildern. Die Clips C3 und C4 fehlen noch, dort steht der Platzhalter.
Werkzeuge vor der Kritik: `pruefen.mjs` ohne Kanten-, Leer- und Schriftfunde, im Mittel 4,4 bis 6,9 s je Bild, frei zu kurz 3.28 (0,9 s), 3.34 (1,4 s), 3.41 (1,2 s), 4.08 (1,3 s) · `pruefen.py` 16 Sprünge (davon 7 echt), keine Blitze, 0,6 harte Schnitte/min, Bewegung 0,34 (#123: 0,8 bis 1,8), p90 2,27 (4 bis 8), Stillstand 11,6 % (0,3 bis 2,7, gut die Hälfte davon Platzhalter C3), Helligkeit 71,0 (79 bis 90).

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 6,5 |
| Übergänge | 6,5 |
| Abwechslung | 7 |
| **Gesamt** | **7** |

Die Noten gelten dem Stand vor dem Ausbessern und sind danach nicht angehoben worden. Den neuen Stand muss Runde 2 benoten, nicht ich.

Es tragen die eigenen Bilder (Beutelklammern am Buchschnitt, Klingel mit Spinnennetz, Lunge als Segel, das nicht aufgeklebte Etikett). Von der 8 ab halten zu wenig Bewegung, viele frontale, mittige Bilder in einem einzigen dunklen Ton und Übergänge, in denen das wandernde Ding doppelt zu sehen war. Schwächer gezeichnet als die Referenz ist vor allem der Tisch mit den Schalen (3.49) neben `08-refused`: dort ein starkes Licht mit langen Schatten aus schräger Sicht, hier flache Kreise von oben.

### Motiv-Abgleich
Alle Bilder eigen. In der Nähe, aber anders erzählt: Golden Gate im Nebel (3.48) zu #123 „Brücke im Nebel“, Empfangsklingel (3.41) zu #126 „Türklingeln“, Mondphasen (4.12) zu #118 „Mehrfachbelichtung“.

### Die fünf schwächsten Szenen
**1. 4.04 Das Korn · 6:56,8 bis 7:00**
Was stört: Das goldene Korn stand mittig auf leerem Verlauf mit dem Schlagwort darunter (verbotenes Bild). Beim Drehen löste sich die Kante als zweite Scheibe ab.
Stattdessen: Es bleibt zwischen den Papieren liegen, links im Bild, zwei Zinken des Kamms stehen als Licht daneben, das Wort rechts auf ruhigem Grund. **Ausgebessert.**
Code: `lib/c_facade.mjs` (`nest`, `protein`, `GRAINPLACE`)

**2. 3.37 Der Kittel · 5:16,5 bis 5:19,6**
Was stört: Der Kittel hing drei Sekunden lang vor seinem Kopf, man sah einen kopflosen Mann.
Stattdessen: Erst er, dann kommt der Kittel auf „father's urging“ in 0,9 s herunter und liegt auf den Schultern, der Kopf bleibt frei. **Ausgebessert.**
Code: `lib/c_kyoto.mjs` (`COLLAR`, `clinic`), `scenes/s3b.mjs` (`clinicPicture`)

**3. 3.49 Zweihundert Schalen · 6:18 bis 6:22,5**
Was stört: Senkrecht von oben, ohne Lichtrichtung, die Kamera steht.
Stattdessen: Der Tisch schräg von vorn, eine Lampe links oben, 200 Schalen werfen lange Schatten in die Tiefe; die vier heben sich aus der Reihe und kommen nach vorn. **Nur Licht und Schatten ausgebessert, der Umbau steht aus.**
Code: `lib/c_bay.mjs` (`dishes`), `scenes/s3c.mjs` (`dishPicture`, `dishToFeet`)

**4. 4.18, 4.19 Die Tablette und der Körper · 7:55 bis 8:01,4**
Was stört: Fast schwarz und still bis „shaped“. Der liegende Körper liest sich als Gebirge, nicht als Mensch: Kopf, Brust und Füße sind gleich hohe Hügel.
Stattdessen: Der Umriss wird deutlich ein Mensch auf dem Rücken (Gesichtsprofil mit Nase und Kinn, Hände auf dem Bauch, aufgestellte Füße), das Gold zeigt ihn zuerst als Linie.
Code: `lib/c_land.mjs` (`RANGE`, `RIVERS`, `LAKES`, `tableAndRange`)

**5. 4.11, 4.12 Die Uhren · 7:26 bis 7:42**
Was stört: Das Steigen kam erst nach „same way“ und wurde sofort vom Übergang verschluckt. Es zeigte sechs Jahre, die Studie nennt rund drei. Die drei Striche klebten wie ein Menüsymbol auf dem Mond.
Stattdessen: Steigen auf „all moved“ mit aufflammendem Licht, drei Jahre; die drei Striche liegen auf ihrer wahren Höhe zwischen beiden Skalen, der Mond steht darüber. **Ausgebessert.**
Code: `scenes/s4a.mjs` (`sixPicture`, `monthPicture`), `lib/c_clocks.mjs` (`sixClocks`, `twoClocks`)

### Muss
Ausgebessert:
- 3.33 (5:00): Kerze und Strich waren erst nach „number“ da, das Steigen auf „move“ ging unter. Jetzt steht die Zeichnung vor „number“, die Flamme steigt auf „move“, der Mensch erscheint auf „did the person“.
- 3.37, 4.04, 4.11, 4.12: siehe oben.
- Doppelte Dinge in Übergängen: goldene Linie 4.03→04, Segel 4.08→09, Kerzen 4.10→11 und 4.11→12, zwei Flammen 4.13→17, dritter Balken und fast schwarze Bilder 4.17→18, doppelte Acht 4.19→20.
- 3.30 (4:45,6 bis 4:48,7): drei Sekunden dunkel und still vor „sleep“.
- 3.48 (6:15,0): der Nebel sprang.
- 4.01 (6:39,3): das Röntgenbild flackerte in zwei Bildern hart.
- 3.50 (6:23,2): blasses Trapez zwischen den Füßen über der Schale.
- Reif: der Lichtpunkt sprang zwischen hinterer und vorderer Hälfte.

Offen, weil Umbau:
- 3.49: Tisch schräg statt senkrecht (Szene 3).
- 4.19: der Körper muss als Mensch erkennbar sein (Szene 4).
- Bewegung der ganzen Station: Median 0,34 ist weniger als die Hälfte von #123. In 3.35 (5:07,7 bis 5:08,9), 3.49, 4.12 und 4.18 braucht es einen echten Kameraweg oder eine Handlung im Vordergrund, nicht nur einen langsamen Zoom.

### Kann
- 4.17 (7:51): Die Kerze steigt von 57 auf 36. Der Satz bleibt allgemein, aber die Skala stammt aus der Studie mit rund drei Jahren. Wer streng nach „Genauigkeit“ geht, nimmt 57 auf 45 oder lässt die Skala weg (`scenes/s4a.mjs`, `questionPicture`, `mix(57, 36, …)`).
- 4.01: Ärztin nur flacher Umriss. Ein schmales Kantenlicht vom Leuchtbild an Stirn und Hand gäbe ihr Form.
- 3.35→36 (5:12,5 bis 5:12,9): die leere Seite deckt dich zu.
- 4.08: Tablette mittig und nur 1,3 s frei. Schräg liegend und angeschnitten wäre sie stärker.
- 3.33→34 (5:04,5): zwei Bilder lang liegen Blatt und Buch durchscheinend übereinander.
- 3.28: 0,9 s frei, für zwei Schatten knapp.

### Bleibt so
3.28→29 Lücke wird Buchschnitt · 3.39 das Brett · 3.41 Klingel mit Spinnennetz · 3.45 der Berg der Hebel · harter Schnitt 3.46→3.47 · 4.06, 4.07 Brücke gegen Straße · 4.09 Lunge als Segel · 4.10 das Etikett · 4.13 Rückzug in den Saal · 4.16 das Blinzeln · 4.20 die Acht.
Zu den „zu vielen Sprüngen“: Nur ein harter Schnitt, jeder Wechsel hat ein Ding, das ihn trägt. Dicht wird es bei 3.41 bis 3.43 und 4.08 bis 4.10. Dort keine weiteren Bilder dazunehmen.

### Selbst ausgebessert
Diff: `/tmp/claude-0/f117/kritik-C/aenderungen.diff`, alte Dateien in `/tmp/claude-0/f117/kritik-C/vorher/`. Geändert: `scenes/s3b.mjs`, `scenes/s4a.mjs`, `lib/c_simon.mjs`, `c_kyoto.mjs`, `c_bay.mjs`, `c_body.mjs`, `c_facade.mjs`, `c_land.mjs`, `c_lungs.mjs`, `c_clocks.mjs`, `lib/signs/hoop.mjs`. `scenes/s3c.mjs` ist unverändert.

- **Auftrag 1, Simons Video (3.31, 3.32):** Bildschirm an der Wand mit gezeichneter Karte (Zelle, die sich wie ein Akku mit Licht füllt), „How to Recharge Your Cells“, Abspielpfeil, `VIDEO IN THE DESCRIPTION`. Ganz lesbar von 4:53,3 bis 4:59,3, also 6 s. Dafür hängen Blatt und Glühbirne weiter links, das Schild über seinem Kopf, das Studiolicht weiter rechts.
- **Auftrag 2, Reif:** Beide Hälften teilen sich den Lichtpunkt um die Enden herum, er blendet über statt zu springen. Schnittstelle gleich. Das gilt auch in den anderen Stationen.
- Heller: 3.30, 3.49, 3.50, 4.01, 4.13 bis 4.16 (Mondlicht als Strahl und Fleck auf dem Boden).
- Übergänge: Die ersten Bilder liegen altes und wanderndes Ding aufeinander, dann fehlt es im alten Bild; im neuen erscheint es erst bei der Landung (`leaving`, `waiting` in `s4a.mjs`).

Nachgeprüft: `pruefen.mjs` über die ganze Station ohne Kante; offen gemeldet werden nur die fehlenden Clips. `pruefen.py`: 8 Sprünge statt 16, alle acht schon vorher als harmlos angesehen (schnelle Übergänge). Helligkeit 72,6 (vorher 71,0), Stillstand 10,0 % (vorher 11,6), Bewegung unverändert 0,34. Geänderte Stellen als Streifen und Bögen mit 6 bis 10 Bildern je Sekunde angesehen, den Reif Bild für Bild.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 3.28 | Mice, not people. | Maus im Licht, weit weg dein Schatten | gut, kurz |
| 3.29 | …the drift runs in both directions. | Klammern treiben auf Buchseiten hin und zurück | gut |
| 3.30 | …sleep, training and food, and a reading before and after. | drei Bilder, zwei Kerzen; jedes auf seinem Wort | gut nach Ausbessern |
| 3.31 | Simon follows exactly that… | Mann misst und filmt sich, sein Video an der Wand | gut, jetzt mit Karte |
| 3.32 | …the unglamorous one. | Studiolicht aus, nackte Birne | gut |
| 3.33 | Did the number move…? | Flamme steigt, Haken; Mensch vor Treppe, Fragezeichen | gut nach Ausbessern |
| 3.34 | But habits can only nudge. | Finger stupst Klammer, sie rutscht zurück | gut |
| 3.35 | …reach inside the cell… | Hand greift in den Saal und blättert | gut, Anfang dunkel und still |
| 3.36 | …twenty years ago, in Kyoto. | Dächer, Pagode, ein helles Fenster | gut |
| 3.37 | Shinya Yamanaka… left the clinic… | Kittel wird aufgelegt, er geht ohne ihn hinaus | gut nach Ausbessern |
| 3.38 | …the switches that keep an embryo young. | kleiner Mensch vor Schalterwand, Embryo als Lampion | gut |
| 3.39 | …an unusual promise. | zwei auf schmalem Brett, Hand ausgestreckt | sehr gut |
| 3.40 | [CLIP C3] | Platzhalter | nicht beurteilt |
| 3.41 | …never needed that job. | Klingel mit Spinnennetz | sehr gut, kurz |
| 3.42 | The switches were real. | vier Schalter klappen um | gut |
| 3.43 | …all the way back to the beginning. | vier Namen, Zelle gleitet zurück | gut |
| 3.44 | …pressed only briefly… | Finger drückt kurz, Haut wird hell und bleibt Haut | gut |
| 3.45 | …trial and error. | Hebel passen nicht, der Berg wächst | sehr gut |
| 3.46 | Could a machine do better? | der Reif geht hinter dem Berg auf | gut |
| 3.47 | Software can search wider. | der Reif weitet sich über Hebel wie Sterne | sehr gut |
| 3.48 | In a San Francisco lab… | Brücke im Nebel, Kurve aus Hebeln, müde Schale | gut |
| 3.49 | …two hundred candidates… | viele Schalen, vier werden groß und golden | verständlich, flach |
| 3.50 | …a cell in a lab isn't a body… | winzige Schale zwischen Riesenfüßen, Schnee in der Brust | gut nach Ausbessern |
| 3.51 | …reach every organ you own. | Fäden zu elf Organen, die meisten reißen ab | gut |
| 3.52 | …something you could swallow? | Schalter gehen aus, Tablette auf der Hand | gut |
| 4.01 | …to treat sick lungs. | Röntgenbild, unten trüb, Ärztin beugt sich vor | gut, Ärztin flach |
| 4.02 | …stranger than reading. | Reif im runden Fenster dreht sich nach oben | verständlich |
| 4.03 | It invents. | goldene Linie zeichnet sich ins Freie | gut |
| 4.04 | …a single protein… | Kamm durch Papierberge, ein Korn mit Narbe und Kerze | gut nach Ausbessern |
| 4.05 | …candidate after candidate… | Moleküle werden gezeichnet, probiert, verworfen | gut |
| 4.06 | …about a year and a half. | kurze Brücke vom leeren Blatt zum Molekül | sehr gut |
| 4.07 | …two and a half to four years. | lange alte Straße, kriechender Wagen | sehr gut |
| 4.08 | The drug is called rentosertib. | Tablette mit Namen | klar, brav |
| 4.09 | …stiffens like an old scar. | Lungensegel werden zu Leder | sehr gut |
| 4.10 | …never set up to test reverse aging. | Etikett liegt unbenutzt daneben | sehr gut |
| 4.11 | …the four… all moved the same way. | vier Kerzen flammen auf und steigen, zwei flackern | gut nach Ausbessern |
| 4.12 | …around three years younger… | Mond läuft einmal um, drei Striche zwischen den Skalen | gut nach Ausbessern |
| 4.13 | The honest limit… | zwei winzige Lichter im Saal | gut |
| 4.14 | The other two clocks didn't clearly move. | zwei abseits, zitternd | gut |
| 4.15 | About ten people in each group. | zwei kleine Kreise Menschen | gut |
| 4.16 | Four weeks is a blink. | das Bild blinzelt | sehr gut |
| 4.17 | …still needs a real answer. | hohe Kerze, gebeugter Mensch, Gleichheitszeichen kippt | gut, 21 Jahre sind viel |
| 4.18 | But look at what they tested. | Tablette im Dunkeln | klar, still |
| 4.19 | …carried by the blood to everything. | Gold in einem Gebirge | Körper nicht erkennbar |
| 4.20 | One machine could read… | zwei Reifen auf einer Acht, Licht läuft zurück | gut |
| 4.21 | A loop. | Licht läuft einmal herum | gut |
