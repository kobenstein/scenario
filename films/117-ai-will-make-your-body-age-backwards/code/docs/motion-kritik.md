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

## Station B, Runde 1

Geprüft: 2:21 bis 4:42, Zeilen 2.16 bis 3.27. Grundlage: selbst gerenderte Vorschau (halbe Größe, 2:20.8 bis 4:24.4), Bögen mit einem Bild alle 0,5 s, Streifen der Übergänge, `audio/timing.json`, `docs/shots.md`, `docs/MOTION.md`. Der Clip C4 (3.27) fehlt noch, 4:24 bis 4:40 ist darum nicht beurteilt.
Werkzeuge vor dem Ausbessern: `pruefen.mjs` ohne Fund außer dem fehlenden C4, zu kurz steht 2.16 (1,5 s) · `pruefen.py` 48 Sprünge, keine Blitze, 0,4 harte Schnitte/min (nur die Werbepause 3:06), Bewegung Median 0,63 und p90 5,11, Helligkeit 104.
Danach: 8 Sprünge, Bewegung 0,74 und 5,30, Stillstand 0,2 %, Helligkeit 110. Vier der acht waren die Lichtpunkte am Reifenturm, die sind inzwischen auch weg. Der Rest ist harmlos: zweimal der Schriftwischer 3:20.7 und 3:20.9, ein kleiner Sprung 4:18.5 (höchstens 20 von 255), der Clip-Platzhalter 4:24.
Alle Akzente sitzen auf ihrem Wort. Zwei taten es nicht und sind behoben: CHEMICAL MARKS (3.08) kam gut 2 s zu spät, „identical copies“ (3.06) hatte keinen.

| | Note |
|---|---|
| Bild zeigt den Satz | 6,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 |
| Bewegung und Kamera | 7 |
| Übergänge | 7 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

Es tragen die Ideen und die Verwandlungen: Das Loch hinter dem Gemälde wird die erste Zelle, das Leseband wird der Rand der Schale, die Seite der Hand kippt und wird der Boden der Maus. Unter der 8 hielt die Station vor allem ihr wichtigstes Ding: Das Buch sah aus wie ein Rollo mit Lampen, dazu kamen angeschnittene Schilder. Schwächer gezeichnet als die Referenz waren Rad und Rost (3.01) und die Hand (3.17).
Die Noten gelten für den Stand **vor** dem Ausbessern. Den neuen Stand benotet Runde 2.

**Ohne Ton, 3.04 bis 3.17:** Vorher nein, das Buch war nicht als Buch zu erkennen. Jetzt hat es einen runden Rücken, „your DNA“ steht auf beiden Kopien, die offenen Stellen sind Spalten zwischen Seiten. „Das Buch ist heil, nur die falsche Seite ist offen“ sagen 3.10 (Baumseite klappt im Buch der Hautzelle auf), 3.11 (die Handseite geht zu) und 3.16 (Seite falsch einsortiert). Am schwersten ohne Ton bleibt 3.12.

**Zu viele Sprünge?** Zwischen den Bildern nein: ein harter Schnitt, sonst entsteht jedes Bild aus einem Ding des vorigen, im Mittel rund 9 s je Bild. Bei den Gedanken ist 3.12 bis 3.17 am dichtesten: heiles Buch, Schale, Fächer und Hand in elf Sekunden. Band, Schalenrand und Seite halten sie zusammen, darum lassen.

**Jahrmarkt 2.17 und 2.18:** An der Grenze, aber in Ordnung. Zu viel war der leuchtende Turm, der dem kleinen Automaten das Licht nahm. Er wird jetzt nach dem Tuchzug dunkel.

**Helligkeit:** 3.17 bis 3.23 bleibt der hellste Teil (3:53 bis 4:00 im Mittel 133, #123 liegt bei 79 bis 90). Das Abendlicht ist schon dunkler gestellt. Als Morgen nach dem dunklen Buch vertretbar, dunkler sollte es niemand mehr brauchen, heller darf es nicht werden.

### Motiv-Abgleich
Alle Bilder eigen, kein Treffer.

### Die fünf schwächsten Szenen
**1. 3.05 bis 3.13 Das Buch · 3:20 bis 3:47**
Was stört: Ohne Rücken und mit gewölbten Spalten wirkte es wie ein Rollo mit Hängelampen.
Stattdessen: runder Buchrücken mit Kapitalband und Goldlinien, flache Spalten, schwächere Lichtkegel, Titel auf beiden Büchern. Erledigt.
Code: `lib/b_tome.mjs`, `spine`, `LIFT` · `scenes/s3a.mjs`, `worldsPicture`

**2. 3.01 bis 3.03 Das Rad im Gras · 3:06 bis 3:16**
Was stört: Der Rost sah aus wie Lava, und nichts sagte Kinderrad.
Stattdessen: dunkelbrauner Rost mit Schuppen, abplatzendem Lack und Laufspuren, dazu Wimpel und bunte Bänder am Griff. Die Flammenform bleibt als Reim auf 2.25. Erledigt.
Code: `lib/b_bike.mjs`

**3. 3.06 bis 3.08 Schilder · 3:22 bis 3:36**
Was stört: NERVE CELL und SKIN CELL lagen unleserlich über Ästen und Zellen, CHEMICAL MARKS kam zu spät und wurde oben angeschnitten.
Stattdessen: hängende Tafeln, CHEMICAL MARKS fest am Bildrand und auf dem Wort. Erledigt.
Code: `lib/b_halls.mjs` · `scenes/s3a.mjs`, `cliffPicture`

**4. 3.17 Die Hand auf der Seite · 3:53 bis 3:58**
Was stört: ein leerer Umriss, ein oranger Fleck wanderte über die Zeilen, dein Mantel war orange statt gelb.
Stattdessen: Handrücken mit Nägeln, Gelenken, Knöcheln und Schatten, passend zum Schnitt auf dem Handrücken in H.06. Erledigt.
Code: `lib/b_fan.mjs`, `handPage`, `creases`

**5. 2.20 und 2.23 Urkunde und Rauch · 2:42 bis 2:46 und 2:55 bis 2:59**
Was stört: Die Urkunde war links angeschnitten. Beim Kronleuchter sah man nicht, dass die Lunge am tiefsten brennt.
Stattdessen: Urkunde ganz im Bild. Lungenkerze deutlich kürzer, die Kamera fährt auf „the lungs“ hin. Erledigt.
Code: `lib/b_clocks.mjs` · `lib/b_smoke.mjs` · `scenes/s2b.mjs`, `smokePicture`

### Muss
Offen: keins. Nachzuholen, sobald die Bilder von C4 da sind: 4:23.5 bis 4:42 (Fahrt in die Leinwand, Clip, Übergang zu 3.28) mit `pruefen.mjs` und Streifen prüfen.

### Kann
- 2.16 steht nur 1,5 s ohne Übergang. Mehr gibt der Satz nicht her.
- 2.22: „40,000+ PEOPLE“ ist vor dem hellen Himmel etwas blass.
- 3.02: Die Ölkanne schwebt ohne Hand. Eine Hand am Griff würde „the best you can do“ zeigen (`lib/b_bike.mjs`).
- 3.05 → 3.06, 3:22.0 bis 3:22.4: Die beiden Welten gehen hinter den Büchern als gerade Streifen auf, etwas mechanisch (`split`).
- 3.13 → 3.14, 3:47.5: Für drei Bilder ist die Form zwischen Band und Schale unruhig (`ribbonToRim`).
- 3.16 → 3.17, 3:53.5: Die Seite kommt für zwei Bilder als Vieleck aus dem Fächer.
- 3.17 → 3.18, 3:58.3 bis 3:58.9: Du kippst mit der Seite nach hinten und wirst kurz durchsichtig. Besser gehst du vorher aus dem Bild (`tipBack`).
- 3.26: Die Leinwand ist 2 s leer, der Strahl trifft ihre Kanten nicht genau (`lib/b_archive.mjs`).

### Bleibt so
Kamerablende öffnet sich zum Jahrmarkt · Fotostreifen wird Zahlenband · Kerze neben steinerner Urkunde · Hang mit kleinen Leuchtern · Rauch um den Kronleuchter, Anhänger LINK und leeres PROOF · Flamme mit dunklem Kern, danach Rost in derselben Form · Gemälde fällt, Loch wird Zelle · Seite klappt wie eine Zugbrücke auf · Leseband fällt · Fächer mit falsch einsortierter Seite · Maus, Laufrad und Kerze · „They ran backwards“ · Zelle wird Filmspule

### Selbst ausgebessert
Direkt in den Dateien der Station B. Vorher-Stand in `/tmp/claude-0/f117/kritik-B/vorher/`, Änderungen in `/tmp/claude-0/f117/kritik-B/kritik-B.diff`. `lib/joins.mjs` ist nicht angefasst.
Danach: `pruefen.mjs` über 2:19 bis 4:43 ohne Fund außer dem fehlenden C4, die Stellen der letzten drei Änderungen (Turm, Hand, Maus → Zellen) danach noch einmal: Hand und Maus mit beiden Werkzeugen, der Turm nur mit `pruefen.py`.

| Datei | was | Bild für Bild ansehen |
|---|---|---|
| `lib/b_fair.mjs` | Turm wird nach dem Tuchzug dunkel, Lichtpunkte gehen weich an und aus | 2:24 bis 2:33 |
| `lib/b_kit.mjs` | Glühbirnen gehen weich an und aus | 2:24 bis 2:38 |
| `lib/b_clocks.mjs`, `scenes/s2b.mjs` | Urkunde ganz im Bild | 2:42 bis 2:46 |
| `lib/b_smoke.mjs`, `scenes/s2b.mjs` | Rauch fließt ohne Sprünge, Lunge am tiefsten, Fahrt auf die Lunge | 2:55 bis 3:01 |
| `lib/b_bike.mjs` | Rost, Kinderrad, Schatten von dir blendet auf | 3:06 bis 3:16.4 |
| `lib/b_tome.mjs` | Buchrücken, Spalten, Lichtkegel, Titel | 3:19.4 bis 3:47 |
| `lib/b_halls.mjs`, `scenes/s3a.mjs` | Schilder, Glanz auf „identical“, Titel auf beiden Büchern, Übergang 3.04 → 3.05, Tageslicht macht die Gewichte nicht mehr glasig | 3:19.4 bis 3:36 |
| `lib/b_fan.mjs`, `scenes/s3a.mjs` | Handrücken, kein oranger Fleck, gelber Mantel, dunkleres Abendlicht | 3:53.5 bis 3:59 |
| `lib/b_mice.mjs` | Laufrad geschlossen, Muskel und Niere erkennbar | 4:06 bis 4:16 |
| `scenes/s3a.mjs` | in die Zellen geht es durch ein rundes Loch, vorher stand kurz ein Rechteck auf der Maus | 4:15.8 bis 4:16.5 |
| `lib/b_archive.mjs` | Schatten hinter der Schrift als Verlauf statt dunkler Fleck | 4:18.5 bis 4:20.3 |

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 2.16 | blood isn't the only way in | neben dem Röhrchen öffnet sich eine Kamerablende | sitzt, kurz |
| 2.17 | machines … insultingly simple | Riesenturm aus Licht, unter dem Tuch nur ein Fotoautomat | sitzt, jetzt mit Licht auf dem Automaten |
| 2.18 | [Clip C7] | Automat und Ausrufer raten dein Alter, 60 gegen 47 | sitzt, voll |
| 2.19 | aging clocks | Kerzen mit Zahlenband, Schrift „aging clocks“ | sitzt |
| 2.20 | unlike your birth certificate, a clock can move | Datum in Stein, daneben sinkt und steigt die Kerze | sitzt, jetzt ganz im Bild |
| 2.21 | listen to how you live | große Flamme neigt sich zu dir auf dem Hang | verständlich |
| 2.22 | forty thousand … younger organs | Menschen mit Leuchtern laufen und essen, 40,000+ | sitzt |
| 2.23 | In smokers … the lungs most of all | Rauch zieht um den Leuchter, die Lungenkerze ist am kürzesten | sitzt jetzt |
| 2.24 | a link, not proof | Faden mit Schleife, LINK, dann leeres PROOF | sitzt |
| 2.25 | what is actually moving | in der Flamme bewegt sich etwas Dunkles | sitzt |
| 3.01 | aging as rust | altes Kinderrad mit Rostfleck im Gras | sitzt jetzt |
| 3.02 | worn out … slow it down | Rad sackt ein, Öl tropft auf den Fleck | sitzt, Kanne ohne Hand |
| 3.03 | that picture may be wrong | alles war nur ein Gemälde, es fällt, dahinter Licht | starkes Bild |
| 3.04 | Every cell … the same book | du aus Zellen, in jeder ein Buch | starkes Bild |
| 3.05 | The book is your DNA | Buch groß wie ein Haus, „your DNA“ | sitzt jetzt |
| 3.06 | identical copies | Nervenzelle und Hautzelle mit demselben Buch | sitzt jetzt |
| 3.07 | which pages they keep open | in jedem Buch leuchten andere Spalten | sitzt |
| 3.08 | chemical marks hold … press shut | goldene Klammern halten offen, schwarze Gewichte drücken zu | sitzt jetzt |
| 3.09 | those marks drift | Tageslicht wandert, Klammern und Gewichte rutschen | sitzt |
| 3.10 | should stay closed falls open | Seite mit einem Baum klappt herunter | sitzt |
| 3.11 | badly needs gets pressed shut | Gewicht drückt die Handseite zu, du stemmst dich dagegen | sitzt |
| 3.12 | The book itself is mostly fine | das ganze Buch, unversehrt | verständlich mit Ton |
| 3.13 | lost its place | das Leseband gleitet heraus und liegt vor dir | sitzt |
| 3.14 | those skin cells could remember | in der Schale gehen die Zellen wieder an | sitzt mit dem Hook |
| 3.15 | Nothing … torn out | alle Seiten stehen als Fächer | sitzt |
| 3.16 | only been misfiled | Finger stecken eine Seite an ihren Platz | starkes Bild |
| 3.17 | closing that cut on your hand | Handrücken mit Schnitt, der sich zusammenzieht | sitzt jetzt |
| 3.18 | In mice | Maus auf der Buchseite | sitzt |
| 3.19 | scrambled the marks … code itself | Finger verschieben die Klammern, die Zeilen bleiben gleich | sitzt |
| 3.20 | aged faster | Maus im Rad, die Kerze brennt schnell herunter | sitzt |
| 3.21 | fur greyed | das Fell wird hell | sitzt |
| 3.22 | bodies weakened | die Maus wird schmal, das Rad steht | sitzt |
| 3.23 | set the marks back … looked young again | Klammern springen zurück, der Reif zeigt Muskel und Niere golden | sitzt, das Fell bleibt richtig grau |
| 3.24 | clocks didn't just stop | in jeder Zelle eine Kerze, alle still | sitzt |
| 3.25 | They ran backwards | das Wachs steigt überall, Schrift | starkes Bild |
| 3.26 | The Harvard lab | Projektor, HARVARD MEDICAL SCHOOL | sitzt |
| 3.27 | [Clip C4] | Platzhalter | offen, Bilder fehlen |

## Station E, Runde 1

Geprüft: 9:58 bis 12:45, Zeilen 5.24 bis 6.15. Grundlage: Vorschau in halber Größe, Bogen mit einem Bild alle 0,5 s, alle 27 Übergänge als Streifen mit 12 Bildern. Nicht beurteilt: Clip C14 (6.12, Bilder fehlen noch).
Werkzeuge (vor dem Ausbessern): `pruefen.mjs` keine Kante, Schrift lesbar, Tempo im Mittel 3,7 bis 6,6 s je Bild, zu kurz nur 5.49 (1,5 s ohne Übergang) · `pruefen.py` 4 Sprünge (alle angesehen, harmlos), 1 harter Schnitt (0,4/min, gewollt), Bewegung 0,48 im Median und 3,63 im p90, Stillstand 10,3 % (rund 15 s davon sind der fehlende Clip), Helligkeit 148,6 ohne Clip.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 6 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 7 |
| **Gesamt** | **6** |

Die Noten gelten für den Stand **vor** dem Ausbessern; der neue Stand braucht eine zweite Runde durch jemanden, der ihn nicht selbst geändert hat. Es tragen die Ideen: Koffer am Muskelseil, Leuchter aus Organen, Welt auf der Kerze, Wände, die von zwanzig Stühlen zwei übrig lassen. Von der 8 hielt die Station das Licht ab: fast überall helle, leere Verläufe ohne dunkle Ränder, am deutlichsten in 6.11, das schwächer gezeichnet war als jedes Referenzbild.

### Motiv-Abgleich
Alle Bilder eigen. Stadtplan (5.27), Bücherwand (6.04) und Aktenschrank (5.46) haben entfernte Verwandte, bedeuten hier aber etwas anderes.

### Die fünf schwächsten Szenen
Alle fünf sind umgebaut oder ausgebessert, siehe unten.

**1. 6.11 Neun Röhrchen, neun Umschläge · 12:18 bis 12:23**
Was stört: Röhrchen und Briefe schweben vor einer leeren hellen Wand, kein Ort.
Stattdessen (umgesetzt): Abend am Gartenzaun. Die Röhrchen stehen in einem Holzgestell auf der Mauer und gleiten in die Umschläge darunter.
Code: `lib/e_test.mjs` `garden`, `nineLetters`

**2. 6.10 Der Tropfen · 12:16 bis 12:18**
Was stört: Hand vor reinem Verlauf.
Stattdessen (umgesetzt): dasselbe Schlafzimmer unscharf, mit seiner Lampe.
Code: `lib/e_test.mjs` `hisDrop`

**3. 5.44/5.45 Der Ausdruck · 11:18 bis 11:28**
Was stört: helles Blatt ohne Licht, rund 310 ms je Bild.
Stattdessen (umgesetzt): nur die Kerzen beleuchten das Blatt, das Licht geht mit zu den Worten.
Code: `lib/e_report.mjs` `report`, `waxPicture`

**4. 5.38 bis 5.41 Der Weg · 10:55 bis 11:14**
Was stört: Feuer wie Törtchen, Gedränge am Schild 50, das helle Wegstück endet mit einer harten Kante, die große Nahsicht ist blass.
Stattdessen (umgesetzt): echte Lagerfeuer mit Auge und Lunge, weicher Weg, Feuer und Brücke bleiben im Nebel zurück.
Code: `lib/e_path.mjs` `shapedFire`, `brightStretch`

**5. 6.13 bis 6.15 Neun Schatten · 12:38 bis 12:45**
Was stört: Schatten auf heller Wand, Zahlen kaum davon getrennt.
Stattdessen (umgesetzt): dunkle Wand mit einem Lichtfeld hinter den Schatten, 43 und 61 golden.
Code: `lib/e_nine.mjs` `wall`

### Muss
Offen: keines, das ich am jetzigen Stand sehe. Noch nicht prüfbar ist 6.12: Sobald die Bilder von C14 da sind, den Weg hinein (12:22,5) und heraus (12:38,2) ansehen.

Gefunden und erledigt:
- Ganze Station zu hell und ausgewaschen.
- 5.24: Schild zeigte MUSCLE vor dem gesprochenen Wort.
- 5.26: Gestalt ohne Kopf im Bild; das braune Seilstück am Arm verschwand fast auf einen Schlag.
- 5.32: Decke verdeckte das Gesicht, Teekanne nicht zu erkennen.
- 5.33: „Which“ lief über den Mondrand.
- 5.47: „YOUR FILE“ erschien im Übergang, verschwand und erschien wieder.
- 5.48: im Übergang zwei Reifen gleichzeitig.
- 6.02: „20“ kam rund 0,4 s vor „twenty“.
- 6.07: im Übergang zwei versetzte helle Rechtecke.

### Kann
- Bewegung: Median 0,49 (Vorbild #123: 0,8 bis 1,8), p90 3,37 (4 bis 8). Am ruhigsten sind 5.33 bis 5.35, 5.37 und das Ende von 6.15.
- Kurze Bilder: 5.49 (1,5 s ohne Übergang), 6.09 (0,8 s), 6.10 (1,1 s). 6.09 und 6.10 sind eine Handlung und lesen sich auch so. Beim Klagepunkt „zu viele Sprünge“ zuerst hier ansetzen, etwa 6.10 als bloße Kamerafahrt aus 6.09.
- 5.44/5.45 (133 und 147) und 5.48 (138) sind noch die hellsten Bilder. Dunkler wird die Schrift auf dem Papier schlecht lesbar.
- 5.36: Das Namensschild berührt den Mantel.
- 6.03: Die Pflanzen neben der Tür wirken wie Spieße.

### Bleibt so
5.25 Koffer am Seil · 5.28 Warten mit Baum · 5.31 Antwort des Körpers · 5.33 bis 5.35 Mond · 5.43 Leuchter · 5.49 Winterfenster · 5.50 Welt auf der Kerze · 6.02 Wände fahren zu · 6.04/6.05 Bücherwand · 6.06 Rollladen · 6.08 Zitat im Deckel

### Selbst ausgebessert
Diff: `/tmp/claude-0/f117/kritik-E/aenderungen.diff`, alte Dateien in `/tmp/claude-0/f117/kritik-E/vorher/`. Geändert: `scenes/s5b.mjs`, `scenes/s6.mjs` und in `lib/` `e_drawer`, `e_kit`, `e_lab`, `e_map`, `e_mirror`, `e_moon`, `e_nine`, `e_path`, `e_practice`, `e_report`, `e_room`, `e_test`, `e_valley`, `e_wait`, `e_winter`. `lib/road.mjs` und `lib/rope.mjs` sind unverändert.

- **Licht:** neue Funktion `lamplight()` in `lib/e_kit.mjs`. Sie lässt alles bisher Gezeichnete außerhalb einer Lampe in Indigo sinken; was danach kommt, steht im vollen Licht. Bestehende Funktionen dieser Datei sind gleich geblieben, Station D und G benutzen sie mit.
- **Umgebaut:** 6.10, 6.11, Feuer und Weg in 5.38 bis 5.41, Übergang 6.06 → 6.07, Licht in 6.13 bis 6.15.
- **Nahsicht 5.40/5.41:** Kamera 70 px tiefer, damit der Kopf im Bild bleibt. Die wandernde Sonne nach 5.42 liegt jetzt genau auf dem Licht.
- **Zeit:** 5.44 rund 140 ms je Bild statt 310, gemessen in voller Größe von 11:23 bis 11:27. 5.39 liegt bei rund 245 ms.

Nachgeprüft: Vorschau neu gerendert (`/tmp/claude-0/f117/kritik-E/vorschau.mp4`). Helligkeit **111,6** ohne Clip (vorher 148,6), Ziel 95 bis 115. `pruefen.mjs`: keine Kante mehr, gemeldet wird nur C14. Eine Kante, die ich selbst in 6.02 → 6.03 erzeugt hatte, ist behoben. `pruefen.py`: 1 Sprung (vorher 4), 10:18,44: Die Schilder von 5.28 gehen in die Zettel über und werden dabei kurz blasser. Bild für Bild angesehen, harmlos. Bewegung und Stillstand sind praktisch unverändert (0,49 · 3,37 · 10,2 %). Alle Übergänge als Streifen angesehen. Dicht angesehen (alle 0,06 bis 0,25 s, nicht jedes einzelne Bild): 5.24, 5.40/5.41, 5.47, 6.07, 6.11, 6.13 bis 6.15. Die übrigen Bilder, in denen sich nur das Licht geändert hat, als Standbild und im Bogen mit einem Bild je Sekunde.

### Satz für Satz
Urteil nach dem Ausbessern.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 5.24 | …at the very end of the list, muscle. | letztes Schild geht auf dem Wort an, Seil quer durchs Tal | gut nach Ausbessern |
| 5.25 | …the suitcase won't go up. | Seil verliert Fasern, Koffer bleibt auf der Treppe hängen | sehr gut |
| 5.26 | Muscles are everywhere… | Riese aus Muskelsträngen wird nach und nach golden | gut nach Ausbessern |
| 5.27 | …stop planning trips around the stairs. | Umwege um Treppen ziehen sich zur geraden Linie | gut |
| 5.28 | …the longest wait of all. | Tage gehen vorbei, ein Baum wächst | sehr gut |
| 5.29 | Notice what that list leaves out. | vier Zettel neben dem Spiegel | gut |
| 5.30 | None of it is about looking thirty. | der Spiegel wird zu Holz, kein Gesicht mehr | gut |
| 5.31 | …a body that answers… | du winkst, der Riese winkt zurück | sehr gut |
| 5.32 | …looked after and still looking after someone… | erst bekommst du die Decke, dann gibst du sie | gut nach Ausbessern |
| 5.33 | Which part comes back first… | halber Mond, „Which part“ | gut, ruhig |
| 5.34 | The other half is when. | andere Mondhälfte, „when“ | gut |
| 5.35 | Not today. | Wolke schiebt sich davor | gut |
| 5.36 | Even the man whose machines designed rentosertib… | Mann mit Namensschild dreht sich vom Fenster um | verständlich |
| 5.37 | [CLIP C6] | Zitat neben Kerze und Maß, „one year of life“ golden | gut, still |
| 5.38 | …a realistic range, not a promise. | nur ein Stück des Wegs leuchtet | gut nach Ausbessern |
| 5.39 | If you're fifty… an eye, a lung… if the trials hold. | du am Schild 50, zwei Feuer, Brücke nur aus Kreide | gut nach Ausbessern |
| 5.40 | …is further out. | an den Feuern vorbei zu einem fernen Licht | gut |
| 5.41 | Think of your late sixties… | du mit weißem Haar und Stock auf dem Weg | gut |
| 5.42 | The late twenty-thirties. | grüne Stadt, „LATE 2030s“ | gut |
| 5.43 | A routine checkup. | Praxis, Leuchter mit elf Organen | sehr gut |
| 5.44 | …eleven organ ages, and one line is flagged. | elf Kerzen, eine niedriger, Fähnchen | gut, eher hell |
| 5.45 | …nine years older than the rest of you. | neun Striche bis zur Linie der anderen | sehr gut |
| 5.46 | …doesn't just sit in your file. | Schublade will zugehen und springt wieder auf | gut |
| 5.47 | It comes with a treatment… | Akte wird zum Koffer mit Tabletten und Molekül | gut nach Ausbessern |
| 5.48 | Six months later… the flagged line has moved. | Tropfen durch den Reif, Flamme steigt, Fähnchen fällt | gut nach Ausbessern |
| 5.49 | That winter, the cold doesn't stay. | Schnee draußen, Wärme unter der Decke | gut, kurz |
| 5.50 | …that whole future rests on one thing. | kleine Welt auf einer Kerzenflamme | sehr gut |
| 6.01 | The readings have to be trustworthy. | Wasserwaage am Maß, die Blase kommt zur Ruhe | gut |
| 6.02 | …two years instead of twenty. | Wände lassen von zwanzig Stühlen zwei übrig | sehr gut |
| 6.03 | …one stubborn critic comes in. | Tür geht auf, Mann mit Hund | gut |
| 6.04 | Matt Kaeberlein has spent his career… | er geht an einer langen Bücherwand entlang | gut |
| 6.05 | He is not against the science. | er rückt ein schiefes Buch gerade | sehr gut |
| 6.06 | …against selling it before it works. | er zieht den Rollladen vor dem Stand herunter | sehr gut |
| 6.07 | …the age tests you can order online… | Paket wird zum Testkasten auf der Fußmatte | gut nach Ausbessern |
| 6.08 | …statistically meaningless. | die Worte stehen im Deckel | gut |
| 6.09 | He didn't just say it. | er schiebt den Ärmel hoch | gut, kurz |
| 6.10 | He tested it on himself. | Tropfen an seiner Fingerspitze | gut nach Umbau, kurz |
| 6.11 | …his own sample to several test makers. | ein Tropfen wird neun Röhrchen, dann neun Briefe | gut nach Umbau |
| 6.12 | [CLIP C14] | Platzhalter | nicht beurteilt |
| 6.13 | One body. | ein Mann vor der Wand | gut |
| 6.14 | One day. | die Sonne zieht einmal über ihn | gut |
| 6.15 | A spread of almost twenty years. | neun Schatten von 43 bis 61, Klammer darüber | sehr gut |

## Station D, Runde 1

Geprüft: 8:10 bis 9:58, Zeilen 4.22 bis 5.23. Grundlage: Vorschau der Baustufe (halbe Größe), Bögen mit einem Bild alle 0,5 s, Streifen aller 18 Übergänge, Wörter gegen Akzente im Code, `docs/shots.md`. Nach dem Ausbessern eigene Vorschau über dieselbe Strecke.
Werkzeuge vor dem Ausbessern: `pruefen.mjs` 1 Fund (KANTE 8:09.94, siehe Muss 8), zu kurz stehen 4.24 (1,2 s), 5.03 (1,3 s), 5.14 (0,6 s) · `pruefen.py` 4 Sprünge, alle angesehen und harmlos, keine Blitze, 0,5 harte Schnitte/min (der eine bei 8:44.33 ist gewollt), Bewegung Median 0,92 und p90 3,93, Stillstand 0,8 %, Helligkeit 115.
Die Akzente sitzen auf ihrem Wort. Einzige Lücke: 5.11 hat nichts auf „outside“.

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 6,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

Es tragen die Einfälle: die festgefahrene Sonne, der Spiegel von hinten, das Auge als Sonnenaufgang, die Fahrt im Dunkeln, die neun Männer vor dem Fenster. Unter der 8 hielt die Station das dritte Hauptbild: Der Körper in 5.01/5.02 sah aus wie eine nackte Puppe und war klar schwächer gezeichnet als die Referenz, ebenso die dunkle Hand in 5.13.
Die Noten gelten für den Stand **vor** dem Ausbessern. Den neuen Stand benotet Runde 2, und zwar jemand anderes: 5.01/5.02 und 5.15 bis 5.19 sind neu gezeichnet, und zwar von mir.

**Zu viele Sprünge?** Nein. Von 4.22 bis 5.23 entsteht jedes Bild aus einem Ding des vorigen, ein harter Schnitt in 108 s. Die Reise Auge, Haut, Thymus ist durch die Halteschilder angekündigt. Eng ist nur 5.12 bis 5.15 (vier Orte in zwölf Sekunden). Weniger geht dort nicht, weil die Sätze selbst springen.

### Motiv-Abgleich
Alle Bilder eigen.

### Die fünf schwächsten Szenen
**1. 5.01/5.02 Der Körper als Land · 8:44 bis 8:49**
Was stört: nackte, starre Puppe, die auch als Leiche lesbar war. Keine Einladung, kein Staunen, obwohl drittes Hauptbild.
Stattdessen: Du liegst in der Morgensonne als Land, von oben gesehen: Haar aus silbernem Wald, Mantel aus gelben Weizenfeldern mit Hecken und runden Feldern als Knöpfen, im Gesicht ein See als Auge, die Tannen am Ufer sind die Wimpern. Erledigt.
Code: `lib/d_body.mjs:162`, `scenes/s5a.mjs:32`

**2. 5.15 bis 5.19 Der Brustkorb · 9:24 bis 9:42**
Was stört: Die Rippen lasen sich als Tunnel. In 5.18 verschwand der Thymus ganz, obwohl der Satz nur „much of it“ sagt und 5.19 Hoffnung macht.
Stattdessen: Blick von innen auf Brustbein und Rippen, darunter ein offener Bogen mit Abendlicht. Der dünne Goldrand bleibt im Sturm hängen. Durch den Bogen geht es zu den neun Männern. Erledigt.
Code: `lib/d_nave.mjs:111` und `:100`, `scenes/s5a.mjs:242`

**3. 5.13 Der Schnitt in der Hand · 9:18 bis 9:23**
Was stört: Hand dunkel und verschrumpelt, dabei erzählt der Satz von Heilung wie bei einem Kind. Der Sturz drückte das Kind samt Kopf platt.
Stattdessen: dein Handrücken im selben Hautton wie im Spiegelbild, mit gelbem Ärmel. Beim Sturz kippt das Rad, der Kopf bleibt rund. Erledigt.
Code: `lib/d_skin.mjs:117` und `:181`

**4. 5.20/5.21 Neun Männer, neun Aufnahmen · 9:42 bis 9:54**
Was stört: Fläschchen und Kreideumrisse standen vor der unteren Reihe der Aufnahmen.
Stattdessen: Die Fläschchen gehen mit dem Tageslicht, die Kreide wird leiser, sobald die Männer sitzen, und im Dunkeln fast unsichtbar. Erledigt. Ohne Ton verständlich: leere Plätze, neun Männer, Mittel, ein Jahr, neun Bilder, sieben werden golden.
Code: `lib/d_nine.mjs`, `nineMen`

**5. 5.05/5.06 Der Tropfen · 8:54 bis 9:01**
Was stört: rotbraun, wirkte im Auge wie Blut.
Stattdessen: bernsteinfarben wie im ganzen Film. Erledigt.
Code: `lib/d_eye.mjs:142`

### Muss
Offen: keins.

Erledigt: 1. 5.01/5.02 neu · 2. 5.13 Hand und Sturz · 3. 5.05/5.06 Farbe · 4. 5.18 Goldrand bleibt · 5. 5.15 Brustkorb · 6. 5.20/5.21 freie Sicht auf die Aufnahmen · 7. 4.28 → 4.29 und 5.12 → 5.13 hatten je etwa zwei fast schwarze Bilder, jetzt weich überblendet.
8. KANTE 8:09.94 ist ein Fehlalarm und bleibt in der Ausgabe stehen: Das laufende Licht auf der Acht (4.20, Station C) rückt in Stufen. Gegenprobe an neun weiteren Zeitpunkten ringsum: dieselben Unterschiede, auch dort, wo kein Übergang beginnt.

### Kann
- 5.11, 9:11.5: Akzent auf „outside“, zum Beispiel ein Lichtsaum, der über die Hügel der Haut läuft.
- 5.02 → 5.03, 8:49.50 bis 8:49.57: zwei bis drei Bilder lang liegen Kopf und Straße durchsichtig übereinander.
- 5.11 → 5.12: Die Kiste wird als hartes Rechteck zum Bild im Bild.
- 4.24 → 4.25: Die Sonne ist beim Anheben kurz unten abgeschnitten.
- 4.22: Die drei Menschen bei „a lucky few“ sind blass.
- 5.01: Das helle Ende des rechten Ärmels etwas dunkler, es sieht fast wie ein Verband aus.
- Mehrere Übergänge gehen in etwas Rundes hinein (See, Tropfen, Knopf). Mit dem Bogen in 5.19 ist es einer weniger.

### Bleibt so
4.22/4.23 Menge in der Dämmerung · 4.24 Sonne schieben · 4.25 bis 4.28 Blister und Warteliste · 4.30 bis 4.32 Spiegel von hinten mit Ringen · 5.03 Straße · 5.04 Sonnenaufgang als Iris · 5.07 bis 5.09 Fahrt · 5.12 Schminktisch · 5.14 Mantel · 5.21 große Aufnahme · 5.22 Tür aus den zwei Blatthälften.

### Selbst ausgebessert
Direkt in den Dateien der Station D. Vorher-Stand in `/tmp/claude-0/f117/kritik-D/vorher/`, Änderungen in `ausgebessert.diff` daneben. In `lib/joins.mjs` habe ich nichts geändert, der Unterschied dort (S.38) stammt von Station F.

| Datei | was | Bild für Bild angesehen |
|---|---|---|
| `lib/d_body.mjs` | Land neu, neue Route und Schildplätze. Weg sind die Exporte `EYE2`, `routeSpine`, `SPINE`, niemand benutzt sie | 8:44.3 bis 8:45.6 |
| `scenes/s5a.mjs` | 5.02 → 5.03, 5.12 → 5.13, 5.19 → 5.20 neu, Goldrand bleibt | 8:49.0 bis 8:50.2 · 9:17.4 bis 9:18.4 · 9:41.9 bis 9:43.1 |
| `lib/d_skin.mjs` | Hand, Schnitt, Sturz | 9:21.0 bis 9:22.0 |
| `lib/d_eye.mjs` | Farbe des Tropfens | Standbilder 8:57, 9:00 |
| `lib/d_nave.mjs` | Brustkorb, Goldrand, schnelleres Füllen des Blatts | 9:24.0 bis 9:25.0 · 9:37.3 bis 9:40.5 |
| `lib/d_nine.mjs` | Fläschchen und Kreide | 9:49.0 bis 9:50.2 |
| `lib/d_door.mjs` | Drehung ohne durchsichtige Beine, Licht in der Brust statt Flammen-Aufkleber, schmalerer Schal | Standbilder 9:55.8 bis 9:59 |
| `lib/d_glass.mjs` | Ringe mit einer Kopie der Seite statt vier | Standbilder 8:42.6 bis 8:44.2 |
| `scenes/s4b.mjs` | 4.28 → 4.29 | Standbilder 8:31.3 bis 8:32.2 |

Danach: `pruefen.mjs` über 8:09 bis 10:00 nur der Fehlalarm. Nach den letzten Änderungen an 5.02 → 5.03 und 5.23 liefen 8:44 bis 8:54 und 9:50 bis 10:00 noch einmal, ohne Fund. `pruefen.py` 5 Sprünge (neu: 9:55.73, drei Felder an der Tür), Median 0,91, p90 3,99, Stillstand 0,8 %, Helligkeit 123. Die Helligkeit liegt über #123 (79 bis 90), weil die Station im Morgenlicht spielt.
In `docs/shots.md` nachziehen: 5.01 (Mantel aus Weizenfeldern, See als Auge), 5.15 (Bogen unter dem Brustbein), 5.20 (Übergang durch den Bogen).

**Rechenzeit** je Bild in 1080p, ein Prozess, andere Stationen rechneten zugleich (Werte eher zu hoch):

| Stelle | vorher | jetzt |
|---|---|---|
| 5.21 große Aufnahme, 9:52 bis 9:54 | 680 bis 710 ms | 140 bis 200 ms |
| 5.01 bis 5.20 sonst, ohne Übergänge | nicht einzeln gemessen | 70 bis 180 ms |
| 4.30 bis 4.32 Kronleuchter und Spiegel, 8:36 bis 8:44 | 250 bis 425 ms | 250 bis 415 ms, **weiter über 250** |
| 4.24 Sonne schieben, etwa 2 s | rund 350 ms | unverändert, **weiter über 250** |
| 4.22 zweite Hälfte | 200 bis 280 ms | unverändert, knapp darüber |
| Übergänge 4.22 → 4.25 und 5.21 → 5.22 | 300 bis 580 ms | unverändert |

In 4.30 bis 4.32 kostet der kleine Kronleuchter allein 100 bis 200 ms und deine große Figur etwa 100 bis 140 ms. Schneller ginge es nur ohne Korn oder ohne flackernde Flammen, das sähe man. Bei 20 s Film ist der Mehraufwand im Endrender rund eine Minute, darum so gelassen.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 4.22/4.23 | every patient, not just a lucky few | Erst drei im Licht, dann geht die Sonne für alle auf | gut |
| 4.24 | help push for? | Viele schieben eine festsitzende Sonne den Hang hinauf | sehr gut |
| 4.25 bis 4.28 | Subscribe, waitlist | Blister, Zeichnung, Zettel WAITLIST | gut |
| 4.29/4.30 | closes that loop, one part at a time | Goldene Acht in deiner Brust, darin geht Kerze für Kerze an | sehr gut |
| 4.31/4.32 | question from the mirror | Du von hinter dem Spiegel, Hand am Glas, drei Zettel | sehr gut |
| 5.01/5.02 | delivered, place by place | vorher: Puppe mit Leitungen · jetzt: du als Land, Kisten fahren von Schild zu Schild | behoben |
| 5.03 | easiest to reach comes first | Straße, vorn das Schild EYE | gut |
| 5.04 bis 5.06 | eyes, one injection, three switches | Auge als Sonnenaufgang, ein Tropfen mit drei Schaltern, einer bleibt draußen | gut, Farbe behoben |
| 5.07 bis 5.09 | drive home, curb, cyclist | Nachtfahrt, Bordstein und Radfahrer tauchen auf | sehr gut |
| 5.10/5.11 | your skin, on the outside | Haut als Hügel, Kisten haben es nicht weit | gut, „outside“ ohne Akzent |
| 5.12 | isn't vanity | Schminktisch geht aus, du gehst weg | sehr gut |
| 5.13 | cut closing, fell off your bike | Schnitt schließt sich, Kind fällt und fährt weiter | behoben |
| 5.14/5.15 | deeper, behind your breastbone | Mantel geht auf, Brustkorb mit goldenem Blatt | behoben |
| 5.16/5.17 | trains cells, turned to fat | Zellen kommen leuchtend heraus, Blatt schrumpft und wird blass | gut |
| 5.18/5.19 | a cold can sit, may not be permanent | Schneesturm in der Brust, Goldrand bleibt, eine Flocke steigt | behoben |
| 5.20/5.21 | nine men, a year, scans | Kreideplätze, neun Männer, Jahreszeiten, sieben von neun werden golden | gut, Sicht jetzt frei |
| 5.22/5.23 | winter comes, you stay well | Blatt wird Tür, du gehst warm durch den Schnee | gut |

## G · Ende, Runde 1

Geprüft: 15:27 bis 17:25, Zeilen S.39 bis S.73 mit dem Endbild. Grundlage der Noten: die Vorschau des Baus, Bögen alle 0,5 s, Streifen aller Übergänge, Einzelbilder aus dem Code. **Die Noten gelten dem Stand vor meinen Ausbesserungen.** Eine neue Note braucht einen frischen Blick (Runde 2).
Werkzeuge, vorher: `pruefen.mjs` ohne Fund, Tempo je Stück 3,0 / 4,3 / 2,4 / 3,1 / 6,9 s je Bild, unter 1,5 s ohne Übergang S.40, S.46, S.55, S.56, S.57, S.66, S.72 · `pruefen.py` 2 Sprünge (15:29,65 und 17:08,48, beide angesehen: schnelle Fläche im Übergang, harmlos), keine Blitze, Bewegung 0,57 (#123: 0,8 bis 1,8), obere Bewegung 3,78 (4 bis 8), Stillstand 2,4 %, Helligkeit 112 (79 bis 90).
Werkzeuge, nachher: `pruefen.mjs` ohne Fund, dieselben kurzen Bilder · `pruefen.py` dieselben 2 Stellen (15:29,63 und 17:08,60), keine Blitze, 1 harter Schnitt gemeldet bei 17:08,37 (schnelle Fahrt vom Griff zurück, 0,5 je Minute, erlaubt 0,9), Bewegung 0,57, obere Bewegung 3,83, Stillstand 3,15 % (Grenze 2,7, liegt am ruhigen Endbild), Helligkeit 112.

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 |
| Bewegung und Kamera | 6 |
| Übergänge | 6,5 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

Es tragen die eigene Bildwelt (Notizbuch mit der Strecke, Zettel am Spiegel, Buch, Riese) und der Aufgang in S.62 bis S.64. Von der 8 hielten die Station das Schlussbild ab (Koffer über Kopf geworfen, Riese zwischen den Stufen wie ein Fehler), die Taste, die in S.67 bis S.69 vorwärts zeigte, und flache Papierformen in den Übergängen. Schwächer gezeichnet als die Referenz bleiben der Arm von Simon (16:12,8) und der Hinterkopf des Riesen in S.64.

### Motiv-Abgleich
Alle Bilder eigen.

### Die fünf schwächsten Szenen
**1. S.73 Der Koffer geht hinauf · 17:09**
Was stört: Der Koffer flog fast über den Kopf, die Figur beugte sich, der Riese tauchte in Stücken zwischen den Stufen auf. Ohne Ton: jemand wirft Gepäck.
Stattdessen: Du gehst aufrecht Stufe für Stufe, der Koffer hängt an deiner Seite, oben stellst du ihn ab. Der Riese liegt gebeugt hinter der Treppe und richtet sich mit jedem deiner Schritte ein Stück auf.
Code: `lib/g_station.mjs` (`walking`, `risen`), `lib/g_climb.mjs`, `scenes/end.mjs` (`stairState`). **Gebaut.**

**2. S.67 bis S.69 Ihr zwei · 16:54**
Was stört: Von der anderen Seite zeigte die Taste ▷▷, also Vorlauf, das Gegenteil des Films. Bei 16:54,5 standen zwei Tasten nebeneinander.
Stattdessen: Dieselbe Rückspul-Taste wie im ganzen Film, breiter, dem Betrachter zugedreht. Die fliegende Taste landet genau auf der in der Brust.
Code: `lib/g_side.mjs` (neu), `scenes/end.mjs` (`keyToKey`). **Gebaut.**

**3. S.69 → S.70 Hinunter zum Bahnhof · 17:01**
Was stört: Der Arm wurde zu einem flachen blauen Paddel und dann zur Treppe.
Stattdessen: Der Riese setzt sich hinter die Treppe, du steigst von seiner Hand auf den Bahnsteig.
Code: `scenes/end.mjs` (`downToStation`), `lib/g_station.mjs` (`stepDown`). **Gebaut.**

**4. S.63 Es hat nur seine Stelle verloren · 16:40**
Was stört: Die Taste war von der Seite ein schmaler Strich, der Reif fuhr beim Aufleuchten durch den Kopf, das Leseband sah aus wie ein Gehstock.
Stattdessen: breite Taste, die beim Aufleuchten kurz größer wird, größerer Schein, der Reif verlischt, das Band liegt weich über dem Bein.
Code: `lib/g_giant.mjs` (`oldGiant`). **Gebaut.**

**5. S.42 → S.43 und S.47 → S.48 · 15:38, 15:53**
Was stört: ein blauer Klecks und ein grauer Block ziehen durchs Bild.
Stattdessen: Die blaue Mappe ist der liegende Koffer und stellt sich auf. Die Tasche mit dem Lauch wird vor dem Marktstand abgestellt.
Code: `scenes/end.mjs` (`folderToCase`, `bagToStall`). **Gebaut.**

### Muss
Offen: keine. Erledigt sind die fünf oben und dazu:
- Endbild: der Wartende, der Zug und Wolken lagen in den freien Feldern. Jetzt ist beides von 17:10,4 bis 17:25,4 leer (75 Bilder gemessen, keine Kante, nur schwebender Staub).
- S.50: `118 / 76` statt `124 / 78`. „58 m“ bleibt.
- S.49, S.50: angeschnittene Wörter im Notizbuch, „40 m“ war verdeckt.

### Kann
- S.59 und S.60 rechnen weiter etwas über dem Ziel von 250 ms je Bild (Zahlen unten).
- S.39 → S.40: Der Lichtstreifen wird als glatte beige Fläche zum Tisch (15:29,6). Nicht angefasst, weil Station F gerade in S.39 hineinbaut.
- S.43 „Then lift“ (15:39,1) hat keinen eigenen Schlag, der Koffer steht schon.
- S.52: Simons Arme wirken gummiartig (16:12,8).
- S.64: Hinterkopf des Riesen mit heller V-Kante. S.63 → S.64 bei 16:43,2 kurz doppelt belichtet.
- S.66: Der Knopf verdeckt deine Schulter.
- S.55 bis S.57 stehen je rund 1 s. Das ist eine Aufzählung an derselben Wand und kein Sprung im Gedanken, darf so bleiben.
- S.63: Das volle Licht steht rund 2 s, mehr gibt der Ton nicht her.

### Bleibt so
Die drei Zettel am Spiegel mit der Kerzen-60, der Zettel, der vom Spiegel fällt, das Buch mit den Zeichnungen auf den Blättern, die Menge der Riesen und die Lichtwelle, Hand am Griff in S.72, das erste Bild S.39.

### Selbst ausgebessert
Diff: `/tmp/claude-0/f117/kritik-G/aenderungen.diff`, alte Dateien in `/tmp/claude-0/f117/kritik-G/vorher/`. Vorschau in halber Größe mit allen Änderungen: `/tmp/claude-0/f117/kritik-G/vorschau-nachher.mp4` (beginnt bei 15:28).
Neben den Punkten oben:
- S.66: Die beiden Dreiecke wurden auf dem Weg zum Knopf für einige Bilder zu Scherben. Jetzt öffnen sie sich gleichmäßig.
- S.60, S.61: 5 statt 7 Blätter zugleich. Mit 4 meldete `pruefen.py` Blitze, deshalb nicht weniger.
- S.58, S.59: Glas, Lichtstreifen und Strahlen werden nur einmal gemalt, in S.63 auch die Strahlen.

Rechenzeit je 1080p-Bild (Median, der Rechner war unterschiedlich belastet, Streuung rund 10 %): S.59 302 → 275 ms, S.60 309 → 264 ms, S.63 276 → 223 ms, Endbild rund 235 ms. S.59 und S.60 liegen damit noch über 250. Am teuersten ist in S.59 dein Spiegelbild (etwa 55 ms), das soll nicht schlechter werden.

Nach dem Einbau Bild für Bild angesehen oder in dichten Schritten: 15:38,4 bis 15:39,6 · 15:53,2 bis 15:54,3 · 16:01,9 bis 16:03,8 · 16:29,9 bis 16:31,2 · 16:40,0 bis 16:42,0 · 16:52,1 bis 16:55,0 · 17:00,7 bis 17:02,3 · 17:08,1 bis 17:15,3 · Endbild alle 1 bis 2 s. Nicht in voller Größe bewegt angesehen, das bleibt für Runde 2.

### Satz für Satz
Urteil nach dem Ausbessern. „neu“ = von mir geändert.

| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| S.39 | So start this week. | Du ziehst an der Kordel, der Vorhang geht auf, Morgenlicht (am Anfang liegt noch die Tafel des Clips darüber, bekannt) | gut |
| S.40 | Have your blood pressure taken. | Manschette am Arm, Zeiger steigt, Ärztin gegenüber | gut, kurz |
| S.41 | If it's high, get it treated … | Der Zeiger steht im Roten, Wasserglas und Rezept auf dem Tisch, draußen gehen die Lichter eines Festes an | gut |
| S.42 | Same with any health condition. | Mappen auf dem Tisch | gut |
| S.43 | Then lift, before a suitcase reminds you. | Du stehst nachts vor einem großen Koffer | gut, „lift“ ohne eigenen Schlag; Übergang neu |
| S.44 | Twice a week, stand up from a chair … | Aufstehen und Hinsetzen, die Hände frei | gut |
| S.45 | Once that's easy, hold something heavy. | Dasselbe mit einer vollen Kanne | gut |
| S.46 | Carry full shopping bags, too. | Du trägst zwei volle Taschen | gut, kurz |
| S.47 | It should feel hard, but under control. | Faust um die Henkel | gut |
| S.48 | Put the capsule money into real food … | Kapseln werden am Stand zu Gemüse, die Packung PRESCRIBED bleibt | gut; Übergang neu |
| S.49 | Then write down your blood pressure … | Notizbuch, du läufst mit dem Koffer über die Zeile | gut; Ausschnitt neu |
| S.50 | They're crude, but they're honest. | 118/76, 20 m, 40 m, 58 m | gut; Zahl neu |
| S.51 | Those plain, honest numbers … | Simon sortiert am Tisch in zwei Kisten | gut |
| S.52 | If you want to begin somewhere … | Simon neben der Tafel mit dem Video | gut, Arme schwach |
| S.53 | Now go back to that morning at sixty … | Du von hinten vor dem Spiegel, Torte mit 60 | gut |
| S.54 | You were reading a list of losses. | Drei Zettel am Spiegel | gut |
| S.55 | The cut. | Hand mit Naht | gut, kurz |
| S.56 | The cold. | Brust mit Eisstern | gut, kurz |
| S.57 | The suitcase. | Koffer auf der Treppe | gut, kurz |
| S.58 | Only this time, you've been lifting. | Ärmel hoch, kräftige Unterarme im Spiegel | gut |
| S.59 | And the suitcase isn't on the list anymore. | Der dritte Zettel leuchtet und fällt | sehr gut |
| S.60 | The other two may be waiting on a page … | Hand und Brust als Zeichnung, dahinter rennen Buchseiten | gut |
| S.61 | … a machine is learning where that page is. | Ein leuchtender Reif sucht über dem Buch und hält an | gut |
| S.62 | Your body never forgot how to be young. | Gebeugter Riese mit dunkler Taste, du an seinem Knie | gut; Band neu |
| S.63 | It only lost its place. | Der Reif kommt herab, die Taste geht an, er richtet sich auf | sehr gut; Taste neu |
| S.64 | A future where that help reaches everyone … | Ein Riese leuchtet, dann alle bis zum Horizont | sehr gut |
| S.65 | Would you like to be part of that? | Du drehst dich zu uns um | gut |
| S.66 | Subscribe. | Die Taste wird zum Knopf | gut; Falten neu |
| S.67 | Want to learn how films like this are made? | Du sitzt auf der Hand deines Riesen | gut, Bild trägt eher Stimmung als den Satz; Taste neu |
| S.68 | I will share my knowledge soon. | Ihr schaut hoch, die Sterne gehen an | gut |
| S.69 | The waitlist is in the pinned comment. | Zettel WAITLIST, PINNED COMMENT mit Stecknadel | gut |
| S.70 | A few weeks later, a staircase … | Du steigst von der Hand auf den Bahnsteig vor eine Treppe | gut, neu |
| S.71 | Someone is waiting behind you. | Jemand mit Aktentasche stellt sich hinter dich | gut |
| S.72 | You take hold of the handle. | Hand schließt sich um den Griff | gut, kurz |
| S.73 | The suitcase goes up. | Du trägst den Koffer mühelos hinauf, der Riese richtet sich mit dir auf | sehr gut, neu |

## Station F, Runde 1

Geprüft: 12:43 bis 15:28, Zeilen 6.16 bis S.38. Grundlage: Vorschau der Station (halbe Größe), Bögen mit einem Bild alle 0,5 s, Streifen mit 12 Bildern je Übergang, `audio/timing.json`, `docs/shots.md`, Referenzbilder.
Werkzeuge vor dem Ausbessern: `pruefen.mjs` ohne Fund, zu kurz stehen 6.16 (1,1 s), S.01 (1,0 s), S.14 (1,5 s), S.15 (1,5 s) · `pruefen.py` 28 Sprünge, keine Blitze, 0,4 harte Schnitte/min, Bewegung Median 0,85 und p90 3,80 (#123: 4 bis 8), Stillstand 1,4 %, Helligkeit 108 (#123: 79 bis 90).
Alle Akzente hängen an ihrem Wort und sitzen. Zwei Ausnahmen: Der Fluss in S.08 stand nur 0,4 s voll da, die Kreidestriche in S.24 wurden erst 0,1 s vor dem Übergang fertig. Beides ist behoben.

| | Note |
|---|---|
| Bild zeigt den Satz | 7 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7 |
| Übergänge | 5,5 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

Es tragen die Ideen: Stille Post, die Flamme als Kompass, die zwei Hänge voller Lampions, die nur gezeichneten Kerzen, das Schild, das nach vorn springt. Unter der 8 hielten die Station Übergänge, die in der Mitte leer liefen, und drei Bilder, die man ohne Ton nicht erkannte: Decke, Muskel, Bizeps.
Die Noten gelten für den Stand **vor** dem Ausbessern. Den neuen Stand benotet Runde 2 durch einen anderen Kritiker.

### Motiv-Abgleich
Alle Bilder eigen, kein Treffer. Nächster Nachbar ist die Handfläche als Landschaft in #126. Hier sind es zwei offene Hände, in denen du sitzt, das ist ein anderes Bild. Leere Stühle (S.26) und Stadtfenster (S.13) gelten als abgenutzt, stehen hier aber für etwas, das der Satz nennt: keine Vergleichsgruppe, derselbe Tisch in jedem Haus.

### Die fünf schwächsten Szenen
**1. Die leeren Übergänge · 12:49, 13:46, 14:00, 14:06, 14:08, 14:40, 15:22**
Was stört: Es waren Löcher, keine Verwandlungen. Das alte Bild versank ganz, dann kam ein einzelnes Ding auf leerem Grund, dann das neue Bild. Dasselbe Rezept steckte auch in S.18 → S.21, S.29 → S.32 und S.35 → S.36.
Stattdessen: Das Ding bringt das neue Bild gleich mit. Es öffnet sich um den Docht, um die Lampe, zwischen den Ufern. Das alte dunkelt höchstens zur Hälfte ab. Erledigt.
Code: `lib/f_kit.mjs`, `bring` und `opened`; `scenes/s6b.mjs`, `scenes/s7.mjs`

**2. S.35 Der Muskel im Ärmel · 15:13 bis 15:18**
Was stört: Er sah aus wie ein Football. Dazu schwebte der gewölbte Ärmel als gelbes Blatt neben dem Arm, solange der Arm noch unten war (15:12.8 bis 15:13.5). Die Faust wurde vom Schein blass.
Stattdessen: Stränge wie im Muskel von S.27, an beiden Enden mit heller Sehne gebunden, erst grau und flach, dann golden und dick. Ärmel und Muskel drehen sich mit dem Arm, der Schein liegt dahinter. Erledigt.
Code: `lib/f_first.mjs`, `armRope`, `flexed`

**3. S.23 Die Decke · 14:35 bis 14:37**
Was stört: Violette Wellen. Ohne Ton war das Wasser oder Nacht.
Stattdessen: Eine genähte Flickendecke mit Fransen, unten bleibt der Boden des Saals zu sehen. Erledigt.
Code: `lib/f_hall.mjs`, `bigBlanket`

**4. S.27/S.28 Der Muskel · 14:48 bis 14:53**
Was stört: Ein Haufen Rohre. Der stärkste Moment der Studie blieb unlesbar.
Stattdessen: Fünf Stränge hängen schlaff und grau im Oberschenkel, der Ruf läuft hindurch, sie werden golden, ziehen an und schwellen zum Muskelbauch. Eine Sehne bindet sie zu dem einen Seil, das hinaus in den Morgen läuft. Erledigt.
Code: `lib/f_muscle.mjs`, `insideMuscle`

**5. S.29 bis S.31 Die Turnhalle · 14:54 bis 15:06**
Was stört: Dreimal dasselbe Gruppenbild. Die gesunkenen Linien der anderen Gruppen waren kaum zu sehen, „vier Jahre später ist die Kraft noch da“ kam nicht an.
Stattdessen: Auf „strength in their legs“ fährt die Kamera an die Knie und die goldene Linie, auf „other groups“ weiter nach rechts. Dort sinkt die Linie deutlich, die alte Höhe bleibt gestrichelt stehen. Erledigt.
Code: `scenes/s7.mjs`, `gymCam`; `lib/f_gym.mjs`

### Muss
Offen: keins.

Erledigt: die fünf oben · S.08: Der Blutfluss sah aus wie Speck, jetzt ein Gefäß, das sich im Kopf verzweigt, „blood pressure“ groß auf dem Wort · S.33: Das EYE-Schild war heller als die Antwort, jetzt tritt alles zurück, nur das letzte Schild leuchtet, größer als zuvor. Das Wort steht rund 1,9 s ruhig · S.24: Die Scheiben waren Speichenräder, jetzt Gusseisen · Sprünge: Ärztin richtet sich auf, Schnee auf den Schultern, Arm beim Abklopfen, Scheibe in S.25, Schein in S.28, Baumringe in S.30, Schein auf den Mänteln in S.31, Schild EYE und Arm in S.34 · Himmel und Wände am Rand tiefer, damit das Licht trägt.

Sprünge, die `pruefen.py` jetzt noch meldet (13 statt 28), kein Muss: 13:54.43 (ein Lampion geht aus) · neun von 14:08.77 bis 14:10.77 (Glühbirnen auf dem Jahrmarkt) · 14:11.07 (die Kapsel zieht durchs Bild) · 15:20.00 (Licht auf den Zetteln wird in Stufen dunkler) · 15:21.67 (Falte im Zettel).

### Kann
- Die Station bleibt heller als #123 (107 statt 79 bis 90). Am hellsten sind Dorf, Fensterbrett und die Straße im Morgenlicht. Die Straße kommt aus `lib/d_body.mjs` und gehört Station D.
- S.38, 15:23 bis 15:24.5: Das Seil steht allein vor einem leeren Verlauf. Ein Arm oder Bein als Schatten dahinter würde „muscle you keep“ sofort zeigen. Muss zum Übergang nach S.39 passen.
- S.29/S.30: Die fünf vorderen Menschen stehen wie Kopien nebeneinander. Verschiedene Größen und Haltungen helfen.
- 15:21.67: Die Falte im Zettel erscheint in einem Bild, besser über drei.
- S.29 → S.32, 15:06.9: Die Straße ist etwa 0,3 s eine flache gelbe Fläche.
- S.01, S.14 und S.15 stehen nur 1,0 bis 1,5 s. Mehr geben die Sätze nicht her.

### Bleibt so
6.17 Stille Post · 6.19 Fluss mit sieben Zelten · S.02/S.03 Kerze vom Sockel, Flamme als Kompass · S.04/S.05 Schale und Weberinnen · S.06 drei Bilder · S.07 → S.08 harter Schnitt in derselben Schale · S.11 zwei Hänge mit Lampions, 17 gegen 20 Punkte · S.12/S.13 Tisch, dann alle Häuser · S.17 Schwarm · S.18 bis S.20 Kerzenreihe, die nur gezeichnet ist · S.21/S.22 Saal · S.25 Bein mit gut zweieinhalb Scheiben · S.34 Sprung des Schilds.

### Selbst ausgebessert
Direkt in den Dateien der Station F. Vorher-Stand in `/tmp/claude-0/f117/kritik-F/vorher/`, Änderungen in `ausgebessert.diff` daneben, neue Vorschau `neu.mp4` (beginnt bei 12:42). `lib/joins.mjs`, `lib/signs`, `lib/road.mjs`, `lib/rope.mjs` und andere Stationen sind unverändert.

| Datei | was | angesehen |
|---|---|---|
| `lib/f_kit.mjs` | `opened`, `bring` neu; `dusk` am Rand tiefer (gilt für alle Himmel und Wände der Station) | Bogen über die ganze Station |
| `scenes/s6b.mjs` | 6.17 → 6.18, 6.18 → 6.19 | 12:49.1 bis 12:50.2 · 12:55.2 bis 12:56.4 |
| `scenes/s7.mjs` | S.08 → S.09, S.11 → S.12, S.12 → S.14, S.14 → S.15, S.18 → S.21, S.24 → S.25, S.29 → S.32, S.35 → S.36, S.36 → S.38; Kamera in der Turnhalle; Schrift in S.09 und S.16 hell; „4 years later“ geht, bevor Menschen darunter stehen | jeder Übergang als Streifen mit 12 Bildern |
| `lib/f_palms.mjs` | Gefäßbaum | 13:43.7 bis 13:45.8 |
| `lib/f_hall.mjs` | Flickendecke, Gusseisen | 14:35.5 bis 14:41.4 |
| `lib/f_muscle.mjs` | fünf Stränge, Sehne, weicher Rand | 14:48.3 bis 14:54 |
| `lib/f_gym.mjs` | Linie sinkt weiter, Ringe und Schein weich | 14:59 bis 15:06.4 |
| `lib/f_first.mjs` | S.33 Licht, S.34 Schild, S.35 Arm und Muskel | 15:09 bis 15:18 |
| `lib/f_rumor.mjs`, `f_three.mjs`, `f_china.mjs`, `f_sill.mjs` | Ärztin; Schnee und Arm; rundes Tor sah aus wie eine Melone; Schüssel schwebte über dem Brett | Standbilder |

Danach: `pruefen.mjs` über 12:42.5 bis 15:28 ohne Fund. Es meldete zuerst drei Kanten aus meinen Übergängen (14:29.9, 14:36.8, 15:18.0), sie sind behoben und nachgeprüft. `pruefen.py`: Median 0,89, p90 4,49, Stillstand 1,9 %, Helligkeit 107, keine Blitze.
In `docs/pictures.tsv` nachziehen: S.08 (Fluss verzweigt sich im Kopf), S.09 und S.16 (Schrift hell), S.23 (Flickendecke), S.27 (fünf Stränge mit Sehne), S.30/S.31 (Kamera an den Knien, dann nach rechts).

**Rechenzeit** je Bild in 1080p, ein Prozess, Median. Andere Stationen rechneten zugleich, die Werte schwanken um etwa 10 %. Schneller geworden ist nichts:

| Stelle | vorher | jetzt |
|---|---|---|
| S.32 bis S.35 ohne Übergang | 160 bis 210 ms | 180 bis 220 ms |
| S.34 → S.35, 15:12.4 bis 15:13.4 | bis 500 ms | bis 510 ms, **über 250** |
| S.04 → S.05 | 300 ms | 300 ms, **über 250** |
| S.08 mit Gefäßbaum | 240 bis 260 ms | 265 bis 330 ms, **über 250** |
| S.23 Decke | 165 bis 200 ms | 220 bis 270 ms |
| S.27 Muskel | 105 bis 120 ms | 170 bis 230 ms |

Teuer sind die Übergänge, weil die Kamera zoomt und jedes Korn neu gerechnet wird. Mit einem eingefrorenen Bild ginge es schneller, das Korn würde dabei unscharf. Es sind nur rund 5 s Film, im Endrender weniger als eine Minute. Darum so gelassen.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 6.16 | target is the mail-in kit | Neun Schatten beugen sich über ein Paket AGE TEST KIT | gut |
| 6.17 | a rumor, not a diagnosis | Stille Post, 43 wird 61, die Ärztin legt den Stift weg | sehr gut |
| 6.18 | the clock can be fooled by a drug | Tablette rollt an die Kerze, die Zahl fällt, der Mensch bleibt gebeugt | sehr gut |
| 6.19 | public money pays seven teams | Goldener Fluss aus tausend Häusern in sieben Zelte | sehr gut |
| S.01 | the verdict | Der Hammer legt sich leise hin | gut, kurz |
| S.02 | the clocks can't prove anything yet | Kerze wird vom Sockel „the proof“ genommen | sehr gut |
| S.03 | a compass | Die Flamme neigt sich, der Reif folgt ihr | gut |
| S.04/S.05 | skin cells, collagen, moved faster | Zellen in der Schale ziehen goldene Fasern, einige gleiten schneller | gut |
| S.06 | a road, a winter, a suitcase | Drei Bilder, eins nach dem anderen im Licht | sehr gut |
| S.07 | already in your hands, bigger than it sounds | Hände groß wie Hügel, du sitzt darin | sehr gut |
| S.08 | the face in that mirror, blood pressure | Spiegel beschlägt; vorher Speckstreifen, jetzt Gefäß bis in den Kopf | behoben |
| S.09/S.10 | hundreds of villages, health workers | Dörfer in Terrassen, eine Helferin misst, die Ärztin schaut zu | gut |
| S.11 | about fifteen percent less dementia | Auf dem einen Hang gehen weniger Lampions aus | sehr gut |
| S.12/S.13 | faces at their own table, could copy that | Familie am Tisch, dann derselbe Tisch in jedem Haus | sehr gut |
| S.14 | only protects what you have | Hände halten den Wind ab, die Flamme bleibt auf dem Strich | gut |
| S.15 | capsules promise younger | Marktschreier am Kapselrad | sehr gut |
| S.16 | dozens of studies through the clocks | Straße aus Papier zwischen riesigen Kerzen, 51 und 16 | gut |
| S.17 | wrong about you, right about a group | Ein Vogel irrt, der Schwarm zieht klar in eine Richtung | sehr gut |
| S.18/S.19 | supplements nothing, food with exercise younger | Flammen über den Fläschchen flach, mit Schüssel und Schuhen steigen sie | gut |
| S.20 | only a reading | Die Kerzen sind nur auf Papier gezeichnet | sehr gut |
| S.21/S.22 | nursing home, around ninety | Langer Saal, alte Menschen im Gegenlicht | gut |
| S.23 | bring them a blanket | vorher: violette Wellen · jetzt: Flickendecke | behoben |
| S.24 | heavy weights, eight weeks | Eisenscheiben, acht Striche | gut |
| S.25 | more than twice as strong | Bein hebt eine, zwei und noch ein Stück Scheibe | sehr gut |
| S.26 | ten people, no comparison group | Zehn im großen Saal, gegenüber leere Stühle, 10 und 0 | sehr gut |
| S.27/S.28 | the muscle still answered, it can last | vorher: Rohre · jetzt: schlaffe Stränge werden zum goldenen Muskel | behoben |
| S.29 | lifted heavy for a single year | Gruppe hebt die Stange, der Baum geht durch das Jahr | gut |
| S.30/S.31 | strength still there, others slipped | vorher: dreimal dasselbe Bild · jetzt: Linie an den Knien bleibt, nebenan sinkt sie | behoben |
| S.32 | what comes back first in you? | Du vor der Straße mit den vier Schildern | gut |
| S.33 | Muscle. | Alles tritt zurück, das letzte Schild leuchtet, das Wort steht groß | behoben |
| S.34 | jumps to the front | Das Schild springt vor deine Füße | sehr gut |
| S.35 | no switch, no pill, no laboratory | vorher: Football im Ärmel · jetzt: goldener Muskel, Schalter, Tablette und Labor gehen weg | behoben |
| S.36/S.37 | may have to wait, the suitcase doesn't | Zwei Zettel im Halbdunkel, der dritte flattert | gut |
| S.38 | muscle you keep, no drug has to rebuild | Ein ganzes Seil, am anderen flickt der Reif | gut, Anfang leer |

## Station A, Runde 2

Geprüft: 0:00 bis 2:21, H.01 bis 2.15, frisch auf der neuen Zeitachse gerendert (0:00 bis 2:24, halbe Größe), dazu Streifen der geänderten Übergänge und die Betonungen im Hook gegen `audio/timing.json`. Die Noten standen fest, bevor ich Runde 1 gelesen habe.
Werkzeuge vor dem Ausbessern: `pruefen.mjs` ohne Fund, zu kurz stehen H.09 (1,1 s), H.17 (0,9 s), 2.08 (1,5 s), 2.10 (1,4 s), 2.14 (1,2 s) · `pruefen.py` 7 Sprünge, keine Blitze, 0,4 harte Schnitte/min, Bewegung Median 0,65 und p90 3,59, Stillstand 2,7 %.

| | Note (Stand vorgefunden) |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil | 8 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

Der Hook trägt: Riese, goldener Schatten, Spiegel aus Zellen und Buch sind ohne Ton verständlich, die geprüften Betonungen H.01 bis H.12 sitzen. Unter der 8 hielten die Station fünf Stellen zwischen 1:17 und 2:21, an denen zwei Bilder oder Menschen durcheinander schienen oder das Bild stehen blieb, und eine unlesbare Quellenzeile.

**Zu viele Sprünge?** Harte Schnitte kaum. Was wie ein Sprung wirkt, sind Überblendungen, in denen zwei Räume gleichzeitig zu sehen sind. Genau die habe ich ersetzt. H.06 bis H.08 bleiben mit drei Orten in zehn Sekunden die dichteste Strecke, die drei Zettel halten sie zusammen.

### Die fünf schwächsten Szenen
1. **2.15 Praxis und Labor (2:16 bis 2:21):** fünf Sekunden fast Standbild (Bewegung 0,25), das Labor klein, der Haken ohne Erklärung, körnige Lichtflecken auf Wand und Boden ohne sichtbare Lampe. Neu gebaut.
2. **2.11 auf 2.12 (2:09.2):** zwei durchsichtige Menschen im Gerichtssaal, die Kerze stand in der Schrift RISK OF DYING. Neu gebaut.
3. **1.02 auf 1.05 (1:26.5):** neun durchsichtige Menschen hinter der Festtafel. Neu gebaut.
4. **1.01 auf 1.02 (1:17.1):** Häuser, Kinderwagen und Leute gekreuzt übereinander. Neu gebaut.
5. **2.11 Wiese (2:03 bis 2:09):** klar und schön, aber nach „less than half" passiert nichts mehr. Kamera etwas kräftiger, mehr nicht.

### Muss
Alle sechs erledigt, offen ist keiner: M1 1.02 → 1.05 · M2 2.11 → 2.12 · M3 2.14 → 2.15 · M4 1.01 → 1.02 · M5 2.15 · M6 Quellenzeile in H.14 stand nur etwa 0,5 s.

Die 7 Sprünge aus `pruefen.py` bleiben und sind harmlos: 0:27.6 und 0:28.4 Blatt hebt und legt sich · 0:34.6 Flüssigkeit wird kühler · 1:02.8 und 1:03.3 Zahlen am Band gehen an · 1:39.0 Briefzeile schreibt sich · 2:01.8 Karte steht auf der Kante.

### Kann (offen)
- 2.15 → 2.16 (2:21.3): Die Ärztin ist für zwei bis drei Bilder halb durchsichtig. Der Übergang (`windowToTube` in `lib/b_fair.mjs`) gehört Station B.
- 2.11: ein dritter Beat auf „in the years they were followed", zum Beispiel wandert die Sonne ein Stück und beide Schatten mit ihr.
- 1.05 (1:27.2 bis 1:27.5): Die Wandschatten sind beim Erscheinen halb durchsichtig. Als Schatten vertretbar.
- H.10 (0:28.5): Der Glanz auf „still written" ist kaum zu sehen.
- H.22 → 1.01 (1:10.7): Torte und Häuser liegen noch rund fünf Bilder übereinander, vorher rund zwölf.
- 2.15: Das Fenster hat abends keine Mittelsprosse, am Morgen in 5.42 schon. Sie stünde sonst mitten im Leuchter.
- Bewegung insgesamt: Median 0,67, am unteren Rand der Nachbarstationen (0,66 bis 0,94).

### Selbst ausgebessert
Vorher-Stand in `/tmp/claude-0/f117/kritik-A2/vorher/`, Änderungen in `ausgebessert.diff`, neuer Stand in `vorschau-nachher.mp4` (gleicher Ordner).

| Datei | was | Zeit |
|---|---|---|
| `scenes/s1.mjs` `hillToBench` | Der Raum mit der Bank schwenkt als Ganzes vor die Straße, nichts scheint durch | 1:16.7 bis 1:17.6 |
| `scenes/s1.mjs` `flamesToLamps`, `longBench` | Die Lichterkette bleibt oben, Bank und Leute sinken unten aus dem Bild, die Tafel steigt auf | 1:26.4 bis 1:27.6 |
| `lib/a_party.mjs` `cakeGlow` | Der Schein der Torte liegt hinter den beiden Gästen, sie sind nicht mehr milchig | 1:27 bis 1:31 |
| `scenes/s2a.mjs` `shadowToHandle` | Die Kamera steigt mit dem Stiel nach oben, die Wiese sinkt in die Nacht | 2:09.2 bis 2:10.2 |
| `scenes/s2a.mjs` `slotToWindow` | Die Kamera fährt durch den Schlitz im Rücken | 2:15.6 bis 2:16.5 |
| `scenes/s2a.mjs` `practice`, `lib/a_places.mjs` | 2.15 in zwei Beats: erst groß das Labor mit Leuchter, Röhrchen und zwei Forschenden, auf „not in" zurück durchs Fenster in die Praxis; unter dem Haken der fehlende Leuchter als gestrichelter Umriss. Licht nur noch vom Fenster | 2:16 bis 2:21 |
| `scenes/s2a.mjs` | Umschlag gleitet von unten herein statt aufzublenden, 2.11 mit mehr Kamerafahrt | 2:12.4, 2:03 bis 2:09 |
| `scenes/hook.mjs` | Quellenzeile in H.14 ab „thirty", etwa 1,3 s lesbar; Torte wird schneller zu Häusern | 0:40.9, 1:10.7 |

Danach: `pruefen.mjs` über 0:38 bis 0:46, 1:08 bis 1:30 und 2:00 bis 2:26 (mit Übergang in 2.16) ohne Fund. Danach kam nur noch ein Schattenstreifen auf dem Praxisboden weg. `pruefen.py` über die ganze Station: dieselben 7 Sprünge, keine neuen, Bewegung Median 0,67, p90 3,79, Stillstand 2,2 %. 5.42 benutzt denselben Praxisraum und sieht aus wie geplant.
`docs/shots.md` und `docs/pictures.tsv` beschreiben 2.15 noch in der alten Reihenfolge (Praxis vorn, Labor fern im Fenster).

### Zweite Gesamtnote, Stand nach den Änderungen: 8
Die durchsichtigen Menschen und die Doppelbilder innerhalb der Station sind weg, und 2.15 erzählt jetzt „im Labor, nicht in der Praxis" mit einer echten Kamerafahrt statt fünf Sekunden Standbild. Mehr als 8 gebe ich nicht, weil 2.11 am Ende steht, der Hook zwischen 0:14 und 0:24 sehr dicht ist und die Bewegung insgesamt am unteren Rand bleibt.

Diese zweite Note vergebe ich auf eigene Umbauten, sie ist nicht unabhängig.

## Station B, Runde 2 (2.16 bis 3.27, 2:21 bis 4:42)

Noten für den vorgefundenen Stand, vergeben vor dem Lesen von Runde 1:

| Bild zeigt den Satz | Stil | Eigene Motive | Bewegung und Kamera | Übergänge | Abwechslung | Gesamt |
|---|---|---|---|---|---|---|
| 8 | 7,5 | 8,5 | 7,5 | 6 | 7,5 | **7** |

Vorgefunden: **nicht frei.** Der Interviewclip C4 (3.27) ist noch ein Platzhalter und nicht bewertet.

**Schwächste Szenen:** 3.17→3.18 (3:58), 3.13→3.15 (3:47 bis 3:50), 3.16→3.17 (3:53), 3.02 (3:11), 3.26 (4:21).

**Muss (alle ausgebessert)**

1. 3:58: Buchseite, Hand und du lagen durchsichtig und schräg über dem Mäuseraum. Jetzt gehst du vorher aus dem Bild, die Seite kippt undurchsichtig und wird zum Boden.
2. 3:47: Die Schale lag durchsichtig über dir und der Leiter, dazu ein Keil in Sanduhrform. Jetzt öffnet sie sich fest im Ring von der Mitte zum Rand.
3. 3:49: Die Schale löste sich auf, das Bild war fast leer. Jetzt kippt sie nach unten weg, während die Seiten schon aufstehen.
4. 3:53: Die Seite kam als verzerrtes Vieleck. Jetzt dreht sich ein Bogen Papier aus dem Fächer nach vorn, du stehst aufrecht darauf.
5. 3:11: Die Ölkanne schwebte. Jetzt hält deine Hand im gelben Ärmel ein Kännchen, die Tropfen laufen über den Rost.
6. 4:21: Die Leinwand war rund zwei Sekunden leer. Jetzt läuft darauf das Experiment rückwärts als alter Film.
7. 3:28.8: Eine lila Bodenplatte lag über den Hautzellen. Jetzt liegt dort nur das Buch, der Saal kommt später.
8. 2:48.4: Die Menge blendete durchsichtig ein. Jetzt kommt jeder hinter einer Falte des Hangs hoch.
9. 3:10.8: Die Rostpunkte standen im ersten Bild jedes Render-Stücks anders, das hätte beim Endrender in Stücken einzelne Sprünge gegeben. Behoben.

**Kann (offen)**

- 3:01.05: zwei bis drei Bilder Doppelbelichtung zwischen Leuchter und großer Kerze (`smokePicture`).
- 3:22.0 bis 3:22.4: Die Welten gehen als gerade Streifen hinter den Büchern auf.
- 4:05: Die Maus dreht um, ihr Kopf ist dabei oben angeschnitten.
- 2:55: Der Nebelübergang ist weicher als der übrige Stil.
- Helligkeit rund 100, bei #123 waren es 79 bis 90.
- Nachzuholen: 4:23.5 bis 4:42 prüfen, sobald die Bilder von C4 da sind.

**Zu viele Sprünge?** Es gibt nur einen harten Schnitt (3:06). Sonst entsteht jedes Bild aus einem Ding des vorigen. Am dichtesten ist 3.12 bis 3.17.

**Ausgebessert in:** `lib/b_hill.mjs`, `b_bike.mjs`, `b_fan.mjs`, `b_mice.mjs`, `b_archive.mjs`, `scenes/s3a.mjs`. Geänderte Stellen Bild für Bild angesehen. `pruefen.mjs` meldet dort nur die fehlenden Bilder von C4. `pruefen.py` meldet noch zwei Sprünge (3:16.97 Beginn der Kreisblende, 3:53.83 schnelle Seite) und den Platzhalter, alles angesehen und harmlos.

**Gesamt nach dem Ausbessern: 8, frei.** Alle Übergänge zeigen jetzt feste Dinge und Menschen ohne leeres Zwischenbild, und Ölkanne und Leinwand erzählen ihren Satz. Höher nicht, weil der Buchteil flächiger bleibt als die Referenz und die Stellen bei 3:01 und 3:22 noch offen sind.
Einschränkung: Diese zweite Note stammt vom selben Kritiker, der ausgebessert hat, sie ist also nicht unabhängig.

## Station C, Runde 2

Geprüft: 4:42 bis 8:10, Zeilen 3.28 bis 4.21, Vorschau von 22:49. Erst ohne Ton ganz angesehen, dann Übergänge im Zehntelsekundenschritt, dann Werkzeuge und Referenzbilder. Die Noten standen fest, bevor ich Runde 1 gelesen habe. 5:30 bis 5:45 ist der Platzhalter für C3 und nicht bewertet.

### Noten

| | vorgefunden |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil | 7,5 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 7,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

**Gesamt nach dem Ausbessern: 8.** Alle fünf Muss-Punkte sind behoben und nachgesehen, und was noch stört, sind kurze Überblendungen (vier bis acht Bilder) und zwei ruhige Stellen, kein falsches Bild. Mehr als 8 gebe ich nicht: Der Stil liegt bei den Körpern (3.50, 4.19) noch knapp unter der Referenz, und ich benote hier meine eigene Arbeit.

### Schwächste
1. **3.50 (6:24 bis 6:27):** Die Fahrt am Körper hinauf blieb nah an der Hüfte hängen, unter den Füßen lag ein Oval als Schatten.
2. **3.52 (6:35 bis 6:38):** Die Hand war hell, fast fotografisch, mit zitronengelbem Ärmel. „Du“ ist braun mit Bernsteinmantel.
3. **4.19 (7:57 bis 8:01):** Schulter, Hals und Hand lasen sich als Klumpen.
4. **4.15 (7:46 bis 7:48):** Die Menschen kamen durchsichtig herein und standen auf Ovalen.
5. **3.30 (4:51 bis 4:52):** „before and after“ lag in zwei Kerzen, die halb aus dem Bild ragten.

### Muss
Die fünf Punkte oben. Alle ausgebessert, **offen: keiner.**

### Kann (offen)
- 4.02: „stranger than reading“ versteht man ohne Ton kaum.
- 4.12: Die Quellenzeile steht klein und nah am oberen Rand.
- Kurze Doppelbilder, etwa vier bis acht Bilder lang: 3.35→3.36 (5:13,0, nur Wand und Himmel), 3.37→3.38 (5:22,5), 3.38→3.39 (5:25,8), 3.52→4.01 (6:37,9), 4.12→4.13 (7:42,2), 4.16→4.17 (7:50,7), 4.10→4.11 (7:26,6), 4.19→4.20 (8:01,6).
- 4.20: Die Acht steht fast vier Sekunden, nur die Reifen und das Licht bewegen sich.
- 3.44: Der Finger ist heller als die übrigen Hände, gehört aber zu einem Laborkittel.
- Knapp: 3.28 (0,9 s frei), 3.34 (1,4 s), 3.41 (1,2 s), 4.08 (1,3 s).

### Ausgebessert
- **3.30:** Bild kleiner gestellt, beide Kerzen ganz zu sehen. Die zweite steigt sichtbar, von 60 auf 53.
- **3.35→3.36:** Die Hand geht aus dem Bild, bevor Kyoto kommt.
- **3.50:** Die Kamera weicht auf halber Höhe zurück, man sieht einen Körper. Zwei Schatten fallen von der Schale weg nach außen.
- **3.52:** Hand und Ärmel in den Farben von „du“, Hand und Tablette kleiner, Grund als indigoblaues Leuchten.
- **4.10:** Das Etikett wird 0,25 s früher aufgehoben. `pruefen.mjs` meldete es je nach Fenster in den Untertiteln, jetzt nicht mehr.
- **4.15:** Die Menschen kommen als dunkle, feste Umrisse aus dem Dunkel und bekommen im Licht ihre Farbe. Schlagschatten von der Kerze weg statt Ovale.
- **4.17→4.18:** Erst wird es dunkel, dann kommt die Tablette. Kein Doppelbild mehr, der Balken trägt hinüber.
- **4.19:** Profil, runde Schulter, Arm mit Ellenbeuge, Hand mit vier Fingern, Schatten unter dem Kiefer.
- **Heller durch Licht, nicht durch Dunst:** 3.38, 3.47, 3.48, 3.50 bis 3.52, 4.13 bis 4.16, 4.20, 4.21. Gemessen danach: 3.38 74 · 3.50 75 · 3.51 69 · 3.52 71 · 4.13 88 · 4.14 86 · 4.15 85 · 4.16 75 · 4.20 86 · 4.21 85. Die Referenzbilder liegen bei 68 bis 92.
- Die liegende Acht (`EIGHTLINE`) ist unverändert.

Geändert: `scenes/s3b.mjs`, `s3c.mjs`, `s4a.mjs`, `lib/c_bay.mjs`, `c_body.mjs`, `c_camera.mjs`, `c_cell.mjs`, `c_clocks.mjs`, `c_land.mjs`, `c_sleeper.mjs`. Alte Dateien in `/tmp/claude-0/f117/kritik-C2/vorher/`, neue Stücke in `teile/`.

`pruefen.mjs` über die Station (ohne den Platzhalter 5:30 bis 5:45): keine Sprünge, keine Schriftfunde. Gemeldet werden nur die fehlenden Clips C3 und C4 und die vier knappen Zeilen oben.

Nachgesehen: die geänderten Übergänge und Bewegungen in 3.30, 3.35, 3.50, 3.52, 4.15, 4.17 bis 4.20 Bild für Bild, die ruhigen Strecken und die nur helleren Bilder in Schritten von 0,1 bis 0,2 s.

## Station D, Runde 2

Geprüft: 8:10 bis 9:58, Zeilen 4.22 bis 5.23. Ganze Station als Bogen (ein Bild pro Sekunde), dann die geänderten Stellen und ihre Übergänge als Streifen, die schwächsten Szenen, die Funde der Werkzeuge. Runde 1 erst gelesen, als die Noten standen.

| | Vorgefunden | nach dem Ausbessern |
|---|---|---|
| Bild zeigt den Satz | 8 | 8,5 |
| Stil | 7,5 | 8 |
| Eigene Motive | 8,5 | 8,5 |
| Bewegung und Kamera | 8 | 8 |
| Übergänge | 7 | 8 |
| Abwechslung | 8 | 8 |
| **Gesamt** | **7,5** | **8** |

**Zur zweiten Note:** Die Stellen, an denen Körper durchsichtig wurden, eine Bildkante im Gesicht stand oder du aus dem Boden hochgeschossen bist, sind weg, und dein Mantel hat jetzt in der ganzen Station eine Farbe. Mehr als 8 ist es nicht: 5.06 bleibt die flachste Szene, 5.12 bis 5.15 sind vier Orte in zwölf Sekunden, und die zweite Note gebe ich auf eigene Änderungen.

**Zu viele Sprünge?** Nein, ein harter Schnitt (die Werbepause), alles andere wächst aus dem Bild davor. Eng bleibt 5.12 bis 5.15.

### Die fünf schwächsten Szenen (vorgefundener Stand)
1. **5.02 auf 5.03, 8:49,5:** Kopf und Straße lagen durchsichtig übereinander, das Gesicht löste sich auf. Erledigt.
2. **5.01, 8:44,7 bis 8:45,0:** Beim Herausfahren aus dem See stand rund acht Bilder lang ein Rechteck mit harter Kante über Gesicht und Haar. In Runde 1 nicht gemeldet. Erledigt.
3. **4.28 auf 4.29 und 4.29 bis 4.32:** Überblendung mit durchsichtigem Körper über WAITLIST. Dazu ein bronzebrauner Mantel, in 4.32 direkt neben dem gelben Ärmel derselben Person. Das Licht erklärt das nicht, es las sich als zweiter Mantel. Erledigt.
4. **5.22, 9:54,8:** Du kamst in fünf Bildern von unten hoch wie mit einem Aufzug. Erledigt.
5. **5.06, 8:56 bis 9:01:** Drei flache Umrisse neben dem Tropfen, das Tablett mit c-MYC schwebt vor zwei von ihnen. Verständlich, aber am wenigsten gezeichnet. Teilweise verbessert.

### Muss
Offen: keins.
Erledigt: Punkte 1 bis 4 oben.
`KANTE 8:09.94` (4.20 auf 4.22) ist ein Fehlalarm. Eigene Gegenprobe an sieben Zeitpunkten ab 8:09,2: Das laufende Licht auf der Acht springt dort in fast jeder Tausendstelsekunde genauso (bis 25 bis 38 von 255), auch ohne Übergang.

### Kann
- 5.06: Jemand hält das Tablett, statt dass es schwebt.
- 5.13: Der Handrücken hat keine erkennbaren Nägel und kann kurz als Handfläche gelesen werden.
- 5.23, 9:55,7: Bei der Drehung sind die Beine zwei bis drei Bilder lang doppelt zu sehen.
- 5.21 auf 5.22: Männer und Flurwand überblenden etwa vier Bilder lang.
- 4.28 auf 4.29: Das Ende der goldenen Linie liegt rund acht Bilder lang über dem P von PINNED, der Zettel stand da schon gut zwei Sekunden frei.
- Helligkeit 124, #123 liegt bei 79 bis 90. Kommt von der Morgenpalette.

### Ausgebessert
Vorher-Stand in `kritik-D2/vorher/`, alles in `kritik-D2/ausgebessert.diff`, neue Vorschau `kritik-D2/vorschau.mp4`.

| Stelle | was | Datei |
|---|---|---|
| 4.28 auf 4.29 | Der Schreibtisch sinkt aus dem Bild, dahinter stehst du. Die Linie bleibt in der Luft, wird golden und fliegt in deine Brust. Keine Überblendung mehr | `scenes/s4b.mjs` |
| 4.29 bis 4.32 | Mantel gelb statt braun | `lib/d_glass.mjs` |
| 5.01 | Die Nahaufnahme läuft an allen vier Rändern weich aus. Der rechte Ärmel hat bis zur Hand Furchen, sein helles Ende sah aus wie ein Verband | `lib/d_body.mjs` |
| 5.02 auf 5.03 | Das Land kippt und sinkt als festes Ding nach unten weg, dahinter liegt die Straße. Die vier Schilder gehen mit, EYE erscheint erst, wenn das Schild steht | `scenes/s5a.mjs`, `lib/d_body.mjs` |
| 5.06 | Die drei Menschen sind vor ihrem Wort nicht mehr durchsichtig | `lib/d_eye.mjs` |
| 5.11 | Akzent auf „outside“: Ein warmer Windstoß läuft über die Härchen | `lib/d_skin.mjs`, `scenes/s5a.mjs` |
| 5.21 auf 5.22 | Das Holz wächst von unten durch das Gold, vorher zwei schmutzig rosa Platten | `lib/d_door.mjs` |
| 5.22 | Du gehst links an der Kamera vorbei durch die Tür | `lib/d_door.mjs` |

**Station F (S.32 bis S.35):** `roadLand` ist unverändert. `roadFront` hat nur einen neuen Schalter `name`, der ohne Angabe dasselbe zeichnet wie vorher. Aus dem Code geschlossen, nicht neu gerendert.

**Nachgeprüft:** `pruefen.mjs` über die ganze Station ohne Fund außer dem Fehlalarm. `pruefen.py`: 5 Sprünge, alle als Ausschnitt oder im Streifen angesehen und harmlos, keine Blitze. Bild für Bild (30 je Sekunde) angesehen: 8:31,2 bis 8:32,4 · 8:44,3 bis 8:45,5 · 8:49,0 bis 8:50,3 · 9:12,0 bis 9:13,2 · 9:53,5 bis 9:55,9. 5.06, der Mantel in 4.30 bis 4.32 und der Ärmel in 5.01 nur als Standbilder und Streifen.
In `docs/shots.md` nachziehen: 4.29 (Übergang: der Schreibtisch sinkt weg).

## Station E, Runde 2 (5.24 bis 6.15, 9:58 bis 12:45)

### Noten für den vorgefundenen Stand (festgelegt vor dem Lesen von Runde 1)

| Bild zeigt den Satz | Stil | Eigene Motive | Bewegung und Kamera | Übergänge | Abwechslung | **Gesamt** |
|---|---|---|---|---|---|---|
| 8 | 7 | 8,5 | 6,5 | 7 | 7,5 | **7** |

Das Gerüst stimmt: Fast jedes Bild entsteht aus einem Ding des vorigen, und die Motive (Seil als Muskel, Leuchter der Organe, Schachtel wird Bettdecke) gehören dem Film. Unter 8 hielten die Station angehobenes Schwarz mit rosa Schleier, eine fast stehende Kamera und Übergänge, in denen zwei Bilder gleich stark übereinander lagen.
Der dunkle Platzhalter für Clip C14 (6.12) ist nicht bewertet.

**Zu viele Sprünge?** Nein, mit einer Ausnahme: 6.09 und 6.10 standen 0,8 s und 1,1 s, das waren zwei neue Bilder für einen Gedanken. Jetzt eine Einstellung.

### Die fünf schwächsten Szenen (vorgefunden)
1. **5.44, 5.45** Befund: nicht als Ausdruck erkennbar, Schrift klein und kontrastarm.
2. **5.37** Zitat, 12,5 s: Bild steht, der Läufer geht hinter das Schild, „individual.“ schwer zu lesen.
3. **6.09, 6.10** Blut am Finger: zu kurz, zwei Bilder für einen Satz.
4. **5.40, 5.41** Rückenansicht auf dem Weg: matschig, wenig Handlung.
5. **5.36, 6.03** Schild klebt am Mantel, Pflanzen an der Tür sehen wie Spieße aus.

### Muss (alle ausgebessert)
1. Schwarz angehoben, wenig Tiefe → Dunkelheiten je Bild vertieft, unscharfe Vordergründe (Gras in 5.26 und 5.39, Zahnputzglas in 5.29).
2. Bewegung Median 0,49 → ein durchgehender Kameraweg über die ganze Station (`lib/e_camera.mjs`). Null am Anfang der 5.24 und ab 6.12, damit die Nachbarn genau anschließen.
3. 5.44, 5.45 → Streifen Endlospapier mit Lochrand auf dunklem Tisch, Schrift größer.
4. 5.37 → langsame Fahrt, Läufer frei vom Schild, dunklerer Grund hinter dem Zitat.
5. Doppelbelichtungen in 5.26, 5.29, 5.32, 5.33, 5.37, 5.38, 5.42, 5.48, 5.49, 6.02, 6.06, 6.09, 6.11 → das neue Bild kommt hinter einer breiten weichen Kante (`sweep`, `swept` in `lib/e_kit.mjs`).
6. 6.09, 6.10 → eine Fahrt vom Bett bis zur Fingerspitze. Der Hund schaut zum Tropfen.

### Kann
Ausgebessert: Schild in 5.36 frei vom Mantel · runde Bäume statt Spieße in 6.03 · „SIX MONTHS LATER“ und „THE REST OF YOU“ in 5.48 mit Abstand zum Rand · Schale in 5.48 füllt sich, statt in einem Bild voll zu sein · die Worte auf dem Deckel gehen in 6.08 weg, bevor er sich löst, der Name kommt 0,25 s früher.
Offen: 5.49 steht nur 1,5 s ohne Übergang (vom Sprechertempo vorgegeben) · 5.45 ist mit 156 das hellste Bild der Station · 5.40, 5.41 bleiben die ruhigste Stelle.

### Werkzeuge
| | vorher | nachher | #123 |
|---|---|---|---|
| Bewegung Median | 0,49 | 0,98 | 0,8 bis 1,8 |
| Bewegung p90 | 3,37 | 4,44 | 4 bis 8 |
| Helligkeit | 103,6 | 89,0 | 79 bis 90 |
| Stillstand | 10,2 % | 9,1 %, fast nur der Platzhalter | 0,3 bis 2,7 |

`pruefen.mjs`: keine Kante, kein Schriftfund, KURZ nur 5.49, dazu die erwartete Meldung zu C14. `pruefen.py`: 4 Sprünge, alle angesehen und gewollt (Nacht fällt in 5.28, Spiegel dreht sich auf die Kante, Fahrt in den Befund, Schachteldeckel geht auf), ein harter Schnitt 11:47.94 (gewollt).
Übergänge aus 5.23 und nach 6.16 mit den Nachbardateien angesehen, ohne Versatz. Einstieg und Ausstieg des Clips erst prüfbar, wenn die Bilder von C14 da sind.

### Zweite Note, Stand nach dem Ausbessern: **8**
Licht, Tiefe und Bewegung liegen jetzt im Bereich der Referenz, und die Übergänge zeigen immer ein Bild, das ein anderes ablöst, statt zwei übereinander. Mehr als 8 ist es nicht, weil 5.40, 5.41 und der lange Halt in 5.37 weiter wenig Handlung haben und der Befund in 5.45 hell und flach bleibt.
Die Note stammt von dem, der auch ausgebessert hat.

## Station F, Runde 2 (12:45 bis 15:27, Reihen 6.16 bis S.38)

**Noten, wie vorgefunden** (festgelegt, bevor ich Runde 1 gelesen habe)
Bild zeigt den Satz 8,5 · Stil 7,5 · Eigene Motive 8,5 · Bewegung/Kamera 8 · Übergänge 7,5 · Abwechslung 8,5 · **Gesamt 7,5**

**Note nach meinen Änderungen: 8.** Die vier Muss-Stellen sind weg, und die Übergänge der zweiten Hälfte zeigen keine durchsichtigen Menschen und keine Löcher mehr. Höher gehe ich nicht: Die Station ist mit 101 noch heller als die Vorlage (79 bis 90), und zwei Übergänge am Anfang (S.01→S.02, S.02→S.03) sind weiter schlichte Überblendungen. (Ich habe selbst ausgebessert, diese Note ist also nicht mehr unabhängig.)

**Schwächste Szenen, wie vorgefunden**
1. S.38 (15:23): Seil allein, kein Körper
2. S.29/S.30 (14:54): fünfmal dieselbe Person an der Stange
3. S.32→S.35 (15:12,6): im Schild endete das Zimmer, Beine hingen heraus
4. S.27→S.29 (14:53): durchsichtige Menschen über dem Seil
5. S.08→S.09 (13:45) Land in Giebelform, und S.35→S.36 (15:18) leerer Spiegel mit doppeltem Rahmen

**Muss:** alle vier behoben (Schwächste 1 bis 4), keiner offen.

**Kann, offen**
- Helligkeit 101 (vorher 107), Vorlage 79 bis 90. Weiter runter nur über die Farben der hellen Szenen (S.09, S.11, S.29, S.32).
- S.01→S.02 (13:11,4) und S.02→S.03 (13:15,3): rund 0,2 s Überblendung mit durchscheinenden Figuren.
- S.01, S.14 und S.15 stehen ohne Übergang nur 1,0 bis 1,5 s.
- Zettel am Spiegel: Licht springt in Stufen (15:20,0), Knick erscheint in einem Bild (15:21,67). Liegt in `lib/signs/mirror.mjs`, nicht in Station F.
- 13:38,8 meldet das Werkzeug einen harten Schnitt: gewollt, die Hände bleiben stehen.
- `docs/pictures.tsv`: S.38 (zwei Beine) und S.29 (fünf verschiedene Personen) nachziehen.

**Ausgebessert**
- S.38 neu gebaut: zwei große Beine als Schatten, dickes Goldseil im starken, dünnes im schwachen mit gestricheltem früherem Umriss. Übergang zu S.39 bleibt am Seil.
- S.29/S.30: fünf einzelne Menschen (Größe, Breite, Kleidung, Handhaltung), auch die Gruppen dahinter verschieden.
- S.32→S.35: Zimmer geht im Schild oben und unten weiter. S.27→S.29: Halle öffnet sich über und unter dem Seil.
- S.33 „Muscle.“ größer (270 → 314) und frei vom Rand.
- S.25: Schnüre der zweiten und dritten Scheibe standen in einem Bild da, jetzt steigen sie mit hoch.
- S.05→S.06: Bilder nur noch in den goldenen Schlaufen statt quer über den Zellen.
- 6.18→6.19: Land geht aus dem Kern der Flamme auf. S.08→S.09: runder Umriss statt Giebel. S.29→S.32: gelbe Fläche kürzer. S.35→S.36: Rahmen außen am Glas.
- Himmel, Wände und Ränder der ganzen Station dunkler, Lampen am Jahrmarkt blinken ruhiger.

**Geprüft:** `pruefen.mjs` über die ganze Station ohne Fund, geänderte Übergänge Bild für Bild angesehen. `pruefen.py`: kein Blitz, 11 Sprünge (die meisten schnelle Bewegung, zwei die Zettel oben), Stillstand 1,3 %, Bewegung 0,89 / 4,54. Ton habe ich nicht gehört.
Vorschau `neu.mp4` (ab 12:42), Unterschiede `ausgebessert.diff`, alte Dateien `vorher/`, alles in `/tmp/claude-0/f117/kritik-F2/`.

## Station G, Runde 2

Geprüft: 15:28 bis 17:25, S.39 bis Endbild, am Stand vom 29.12., 22:15. Ganze Station als Bogen mit einem Bild pro Sekunde, geänderte Stellen und Übergänge als dichte Streifen, Funde der Werkzeuge. Runde 1 erst gelesen, als die Noten standen.

| | Note vor dem Ausbessern |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

**Zweite Gesamtnote, nach meinen Änderungen: 8.** Die Auflösung des Films sitzt jetzt ohne Ton: Der Koffer ist auf seinem Satz groß im Bild und geht Stufe für Stufe hinauf, erst danach öffnet sich der Blick auf die Gestalt, die sich mit dir aufrichtet. Mehr als 8 ist es nicht, weil einige Übergänge noch kurz doppelt belichten und S.39/S.40 sowie S.53 bis S.57 sehr knapp getaktet bleiben.

### Die fünf schwächsten Szenen (Stand davor)
1. **S.73 · 17:08,3:** Der Koffer war nur 150 px hoch, die Kamera stand schon beim ersten Wort in der Totalen, der erste Schritt kam nach „goes“. Der gelbe Mantel lief vor der leuchtenden Taste her. **Neu gebaut.**
2. **S.70 bis S.72 · 17:01:** Die gebeugte Gestalt las sich als Tunnel hinter der Treppe. **Behoben.**
3. **S.49 · 16:01:** Du warst einige Bilder lang durchsichtig, die Hand sprang in 0,1 s über die Seite und schrieb das ganze Wort. **Behoben.**
4. **S.64 · 16:44:** Ein heller Streifen lief quer durch Kopf und Schulter der Gestalt. Das war ein Fehler im Code: Das Kantenlicht zeichnete auch die Schlusslinie der offenen Form. **Behoben.**
5. **S.51, S.52 · 16:06:** Simons Ellenbogen standen weit ab, die Arme wirkten wie Schläuche. **Behoben.**

### Muss
Offen: keine. Erledigt: Punkte 1 bis 4 oben, dazu der Aktenkoffer des Wartenden, der beim Gehen neben der Hand schwebte.

### Kann
- S.63 → S.64 (16:43,1): rund 0,2 s doppelt belichtet, dein Mantel steht dabei sehr groß im Himmel.
- S.39 → S.40 (15:29,6): Der Streifen ist jetzt früher Tisch, bleibt aber gut 0,2 s eine glatte Fläche.
- S.69 → S.70 (17:01,2): Beide Haltungen der Gestalt liegen kurz übereinander.
- S.50 → S.51 (16:05,9): fast nur eine Überblendung, die Linie als Tischkante sieht man kaum.
- S.47 (15:51 bis 15:53): Die Faust steht fast still.
- S.49 (16:01,5): Du wirst von den Schuhen aufwärts gezeichnet, zwei Bilder lang fehlt noch der Kopf.

### Bleibt so
Stuhl mit Schatten an der Wand, Straße von vorn, Zettel am Spiegel, Buch mit Reif, S.62/S.63, Lichtwelle in S.64, SUBSCRIBE aus der Taste, Endbild.

### Ausgebessert
- **S.73:** Die Kamera bleibt nah (2,15-fach) und steigt mit dem Koffer, der erste Schritt liegt vor „goes“. Rückfahrt von 17:09,3 bis 17:10,8, die Taste flammt erst auf, wenn du an ihr vorbei bist. S.72 → S.73: Der Koffer liegt in beiden Bildern an derselben Stelle. `stairCam`, `fromHandle`, `caseAt`.
- **S.70 bis S.72:** Kopf und dunkle Taste schauen von Anfang an über die Stufen (`risen`). Beim Absteigen kommst du hinter dem Koffer an, vorher standest du auf ihm (`stepDown`).
- **S.71, S.73:** Der Aktenkoffer hängt in der Hand und schwingt mit. Der Staub ist in der Nahaufnahme klein.
- **S.43:** Auf „lift“ ziehst du am Griff, der Koffer kommt eine Handbreit hoch und sinkt zurück. S.42 → S.43 landet dafür 0,2 s früher.
- **S.49, S.50:** Zahl, Weg der Hand und zweites Wort haben eigene Zeit, die Schrift steht nicht mehr am Bildrand.
- **S.51, S.52:** kürzere Arme, die Schultern sitzen am Körper. **S.64:** Kantenlicht nur noch außen.
- **S.39 → S.40:** Tisch und Arm kommen früher. Das erste Bild von S.39 und die Kordel sind unverändert.

### Werkzeuge danach
`pruefen.mjs` für alle geänderten Abschnitte ohne Fund (926 bis 945, 957 bis 978, 1002 bis 1022, 1020 bis 1045,4 s). Einmal meldete es einen Sprung bei 15:39,4 durch meine Änderung, der ist behoben.
`pruefen.py`: 3 Sprünge (16:00,8 Hand, 17:06,7 Fahrt zum Griff, 17:09,3 Schritt), alle angesehen und harmlos. 0 harte Schnitte (vorher 1), Stillstand 1,4 % (vorher 3,2), Bewegung 0,56, Helligkeit 112.
Freie Felder im Endbild: in 8 Stichproben ab 17:10,4 keine Figur und keine Schrift, nur Himmel, Hügel und Staub. Die Kamera steht dort ab etwa 17:10,8 still.
Rechenzeit in 1080p unter Last: S.73 nah 256 ms je Bild (Ziel 250), Endbild 217 ms.

Vorschau: `/tmp/claude-0/f117/kritik-G2/vorschau-G2.mp4` (halbe Größe, ab 15:28). Diff: `aenderungen.diff`, alte Dateien: `vorher/`, beide im selben Ordner.
