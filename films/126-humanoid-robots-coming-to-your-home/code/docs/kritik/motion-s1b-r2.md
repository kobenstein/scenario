# Motion-Kritik · Film 126 · Teil 1b, Runde 2

## Teil 1b, Runde 2

Geprüft: 2:31,1 bis 4:34,5 (Filmsekunden 151,08 bis 274,54), Zeilen 1.35 bis 1.68, dazu die Nähte zu 1.34 und 2.01. Grundlage: Vorschau 960×540, Bogen mit einem Bild alle 1,5 s, jeder Übergang Bild für Bild als Streifen, 27 Standbilder in 1080p vor und rund 120 nach dem Ausbessern, alles ohne Ton.
Werkzeuge vorher: `pruefen.mjs` 3 Funde (SCHRIFT 3:10,5 in 1.48, SCHRIFT 3:19,0 in 1.50, KANTE 3:47,36 in 1.57 → 1.58), Hinweis KURZ 1.66 · `pruefen.py` 7 Sprünge, keine Blitze, 2 harte Schnitte (der Anfang des Teils und einer im Clip), Bewegung 0,80 (p90 6,37), Stillstand 0,2 %, Helligkeit 114. Vier der sieben Sprünge sind schnelle Bewegung (2:54,21 und 2:54,31 der Schwenk zum Telefon, 3:07,58 die fallenden Beine, 4:20,75 der Beginn eines Übergangs). Drei waren echte Fehler: 3:17,05 das Bein in 1.51, 4:30,15 und 4:30,25 die Hände in 1.67. Ich hatte zuerst alle sieben für harmlos gehalten und die drei erst beim Gegenlesen erkannt, als die Noten schon feststanden.
Werkzeuge nach dem Ausbessern: `pruefen.mjs` über den ganzen Teil und beide Nähte **ohne Fund**, nur der Hinweis KURZ 1.66 · `pruefen.py` 2 Sprünge (beide der schnelle Schwenk zum Telefon bei 2:54, Bild für Bild angesehen), keine Blitze, dieselben 2 harten Schnitte, Bewegung 0,78 (p90 6,22), Stillstand 0,5 %, Helligkeit 114 · `blitz`, `zurueck`, `einmal`, `plopp` Fund für Fund durchgesehen: nur gewollte Bewegung · eigene Suche nach umspringendem Korn (siehe „Vorschlag für den Bausatz“): nichts mehr, was man sieht.
Bearbeitet und benotet von `claude-opus-5-6`.

| | Note vor dem Ausbessern | Einschätzung danach |
|---|---|---|
| Bild zeigt den Satz | 8,5 | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 8,5 | 8,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 9 | 9 |
| Bewegung und Kamera | 7,5 | 8,5 |
| Übergänge | 8 | 8,5 |
| Abwechslung | 9 | 9 |
| **Gesamt** | **8** (nicht frei, Muss-Punkte offen) | **8,5, frei** |

Die linke Spalte stand fest, bevor ich die Vorrunde und die Vermutungsliste geöffnet habe. Die rechte ist meine eigene Einschätzung nach dem Ausbessern.

Den Teil tragen eigene, sofort lesbare Bilder, die auseinander herauswachsen: der Mensch aus Vertragstext, die Schuhe, die auf ihre Menschen warten, der Riese mit der Wanne samt Katze, das Rad aus Händen. Von einer glatten Freigabe hielten ihn kleine Zeitfehler ab (die Figur in 1.43 war erst fertig, als die Kamera schon ging, der Zettel in 1.48 ploppte auf und weg, die Umkehr in 1.60 stand nur eine halbe Sekunde) und Schrift im Untertitel; schwächer gezeichnet als die Referenz war nur 1.51, der Glasriese mit der flach abgeschnittenen Baumkrone. Beim Gegenlesen kamen noch zwei Muss-Punkte dazu: ein Bein, das in 1.51 von einem Bild aufs andere verschwand, und die Hände in 1.67, die sich in Stufen bewegten. Beide sind behoben, die Noten links habe ich deshalb nicht angefasst.

Anfang und Ende tragen: 1.35 holt mit vier Schau-Robotern im Gegenlicht sofort zurück, 1.68 endet auf zwei offenen Händen ohne Antwort.

### Motiv-Abgleich
Alle Bilder eigen. Die nächsten Nachbarn, keiner ein Treffer:
- 1.64, 1.65 Wanne neben dem Leitbild von #130 (weiße Wanne auf Löwenfüßen als Gebirge): bei uns ein Alltagsding mit schlafender Katze, vom Satz verlangt.
- 1.56 Halle neben den Sälen in #111, #118 und #123: bei uns falten Menschen dasselbe Hemd, und man kommt durch die Tür im Roboter hinein.
- 1.54, 1.63 Handtücher neben #118: bei uns Fachwand und Berg im Bad.
- 1.67 „viele Hände“ steht im Verzeichnis unter #126 selbst.

### Die fünf schwächsten Szenen
Zeilennummern: Original in `code/`, wie es mir vorlag. Stand der Benotung. Alle fünf sind in der Kopie ausgebessert, keine braucht ein neues Bild.

**1. 1.43 „You had a stranger in your home, in writing.“ · 3:00,0 bis 3:02,6**
Was stört: Das stärkste Bild des Teils ist erst bei 182,40 fertig, bei 182,58 taucht die Kamera schon ab. Der Streifen endet als lose Schnittkante neben der Figur, und auf dem Band stehen Striche von wenigen Pixeln neben großen Buchstaben.
Stattdessen: Die Figur steht auf „in your home“, dann hält das Bild. Der Streifen trägt überall denselben Satz, sein Ende verschwindet hinter ihr, lässt los und pendelt an der offenen Hand aus.
Code: `scenes/s1b.mjs:507`, `lib/s1b_parts.mjs:883`, `lib/s1b_parts.mjs:967`

**2. 1.48, 1.49 Zettel an der Socke · 3:10,4 bis 3:13,0**
Was stört: Der Zettel ist bei 190,38 von einem Bild aufs andere da und bei 192,98 ebenso wieder weg. Seine zweite Zeile liegt im Untertitel.
Stattdessen: Er hängt von Anfang an mit leerer Rückseite an der Schnur und dreht sich auf „sentence“ um.
Code: `lib/s1b_parts.mjs:1071`, `scenes/s1b.mjs:562`

**3. 1.51 „the person goes home“ · 3:18,0 bis 3:20,5**
Was stört: Die Baumkrone hat oben eine gerade Kante und nur an zwei Seiten Blätter. In der rechten Glashand steht ein heller Splitter, das ist der Stamm dahinter.
Stattdessen: runde, volle Krone, abends dunkler Stamm.
Code: `lib/s1b_parts.mjs:1208`

**4. 1.60 „it's the other way around“ · 4:00,2 bis 4:01,8**
Was stört: Das Land kippt bis 241,2, ab 241,75 kommt schon der Stein. Der neue Zustand, also der ganze Satz, steht eine halbe Sekunde.
Stattdessen: früher fertig kippen, später gehen.
Code: `scenes/s1b.mjs:701`, `scenes/s1b.mjs:338`

**5. 1.36 „Moscow, nineteen fifty-nine.“ · 2:33,8 bis 2:37,0**
Was stört: Die Schrift läuft auf dem Banner von Kante zu Kante, das Tuch berührt den Spiegelrahmen. Davor zerfällt der Kragen 0,3 s lang in Splitter mit hellen Löchern.
Stattdessen: Tuch breiter, Schrift etwas kleiner, Luft zum Rahmen; feine Fugen an kleinen Platten.
Code: `lib/s1b_parts.mjs:549`, `scenes/s1b.mjs:637`, `lib/s1b_parts.mjs:500`

### Muss
Alles erledigt. Zeilennummern ab hier: Kopie, Ordner `films/126/code/`.

| Zeile · Zeit | Was | Behoben in |
|---|---|---|
| 1.43 · 179,7 bis 183,7 | Siehe Platz 1. Der Streifen geht bei 179,66 hinüber, wickelt bis 181,75, die ganze Figur steht jetzt rund 0,75 s, bevor die Kamera geht. Die Matte am Ende des Übergangs sitzt auf dem Boden der neuen Einstellung. | `scenes/s1b.mjs:508`, `scenes/s1b.mjs:163`, `scenes/s1b.mjs:176`, `lib/s1b_parts.mjs:902`, `lib/s1b_parts.mjs:961`, `lib/s1b_parts.mjs:1002` |
| 1.48, 1.49 · 190,2 bis 194 | Siehe Platz 2. Der Zettel dreht sich um, schwingt nach und bleibt hängen, bis die Kamera weitergeht. | `lib/s1b_parts.mjs:1117`, `scenes/s1b.mjs:561` |
| 1.48 · 190,5 | Zweite Zeile des Zettels lag im Untertitel (Werkzeugfund). Der Zettel hängt höher. | `lib/s1b_parts.mjs:1117` |
| 1.50 · 199,0 | Werkzeugfund: PLUMBER und BABYSITTER wurden links außerhalb des Bildes weiter gezeichnet, 17 px hoch. Jetzt nur noch, solange sie im Bild sind. | `lib/s1b_parts.mjs:1215` |
| 1.51 · 197,03 | Werkzeugfund SPRUNG 3:17,05: Als sich die Einstellung öffnete, stand am linken Rand noch ein Bein des ersten Roboters (rund 105×290 px) und war im nächsten Bild weg. Jetzt nimmt ihn die erste Lichtbahn von 1.50 mit (194,23 bis 194,33), danach steht der zweite allein. | `lib/s1b_parts.mjs:1226` |
| 1.53 · 206 bis 208 | 20 HOMES reichte bis y 900, also in den Untertitel. Jetzt darüber. | `lib/s1b_parts.mjs:1707` |
| 1.57 → 1.58 · 227,36 | Werkzeugfund KANTE, schon in Runde 1 da: Der Übergang endete genau in dem Bild, in dem der Clip selbst schneidet. Jetzt endet er zwischen zwei Clip-Bildern. | `scenes/s1b.mjs:329` |
| 1.60 · 240,2 bis 242,6 | Siehe Platz 4. Kippt 240,15 bis 241,08, der Stein kommt 0,13 s später, der neue Zustand steht rund 0,8 s. | `scenes/s1b.mjs:706`, `scenes/s1b.mjs:339` |
| 1.67 · 267,4 bis 270,5 | Werkzeugfund SPRUNG 4:30,15 und 4:30,25: Die Hände des Rads schlossen sich in sieben Stufen, jede stand zwei bis vier Bilder, das Rad ruckte. Jetzt dreizehn Stufen, die Geste läuft weich. | `lib/s1b_parts.mjs:2850` |

### Kann
Erledigt:
- 1.35: Die Arme der Menschen. Der Arm im Rücken des Roboters endete als heller Stumpf vor dem Loch, jetzt verschwindet er im Dunkeln. Der andere bog sich wie ein Schlauch nach vorn, jetzt hängt der Ellbogen und die Hand liegt auf dem Knie. Die Hand am Kopf schwebte daneben, jetzt kratzt sie, und der Schwung setzt weich ein (`lib/s1b_parts.mjs:249`, `scenes/s1b.mjs:13`).
- 1.35 → 1.36: Der Splitterball ist ruhiger, kleine Platten haben feine Fugen (`lib/s1b_parts.mjs:511`).
- 1.36: Banner mit Rand ringsum, berührt den Spiegelrahmen nicht mehr (`lib/s1b_parts.mjs:560`, `scenes/s1b.mjs:642`).
- 1.37 bis 1.39: Die Bürste unter der Maschine flackerte. Ihre Borsten sprangen je Bild um mehr als einen halben Abstand weiter, das Auge fand keine Richtung. Jetzt rollt sie mit dem Weg der Maschine (`lib/s1b_parts.mjs:415`).
- 1.40: Der Schatten der Vertragstafel lag als flaches Rechteck über Wand, Boden und Pfosten. Jetzt knickt er an der Bodenkante und liegt hinter Pfosten und Geländer; geht die Tafel, bleibt er an der Wand und verblasst (`lib/s1b_parts.mjs:740`, `scenes/s1b.mjs:76`).
- 1.44 bis 1.46: Der linke Stiefel war vom Bildrand angeschnitten (`scenes/s1b.mjs:534`).
- 1.49: Im Dunkeln standen harte senkrechte Kanten, der zweite Roboter war kaum zu sehen (`lib/s1b_parts.mjs:1177`, `lib/s1b_parts.mjs:1228`).
- 1.51: Krone rund und voll, kein heller Splitter mehr in der Glashand (`lib/s1b_parts.mjs:1276`).
- 1.52 → 1.53: Der Wäschekorb schwebte 0,3 s neben dem Türpfosten, jetzt rutscht er über den Boden. Die Schatten von Korb, Körben und Bäumen fielen zur Sonne hin, jetzt von ihr weg (`scenes/s1b.mjs:245`, `lib/s1b_parts.mjs:1660`, `lib/s1b_parts.mjs:1669`, `lib/s1b_parts.mjs:1701`).
- 1.55: Der Arm mit dem Hut hing wie ein Schlauch vor dem Mann. Jetzt hängt der Ellbogen am Körper und die Hand hält die Krempe (`lib/s1b_parts.mjs:1958`).
- 1.61: Das Schild 0 PEOPLE kam schon auf „job“, jetzt auf „there's nobody“ (`scenes/s1b.mjs:719`). Am linken Rand lag ein verirrtes dunkles Dreieck, die Spitze eines Beinschattens (`lib/s1b_parts.mjs:2193`).
- 1.63: Die Ente und der Kopf des Riesen stießen ab 254,0 oben an (`lib/s1b_parts.mjs:2315`, `lib/s1b_parts.mjs:2332`).
- 1.65: Alle hundert Fäden lagen vom ersten Bild an voll auf dem einen, er wurde schlagartig dicker. Jetzt kommen sie in fünf Bildern dazu (`lib/s1b_parts.mjs:2801`).
- 1.67: Haarlinie im Tisch (`lib/s1b_parts.mjs:2979`).
- 1.35, 1.48, 1.63, 1.64: Bei langsamer Kamerafahrt sprang das Korn ganzer Flächen von einem Bild aufs andere um: Bühne 152,07 bis 153,03, Vorderkante der Matte 191,37 und 192,53, Ente 252,23, Katze 258,50. Behoben (`lib/s1b_parts.mjs:19`, `:282`, `:1214`, `:2315`, `:2413`). Woher es kommt, steht unter „Vorschlag für den Bausatz“.

Die Arme in 1.35 und 1.55, die Bürste, die Fäden und das Korn habe ich erst beim Gegenlesen gefunden, nach den Noten.

Offen, kein neues Bild nötig, für die Freigabe ohne Bedeutung:
- 1.64: Am rechten Wannenrand bei (1880, 482) liegt eine 20 px lange, 2 px hohe Linie, etwa 10 von 255 dunkler als der Rand. Man sieht sie nur vergrößert. Sie kommt aus der gemeinsamen Zeichnung `lib/home_tub.mjs` (`tubAbove`), deshalb nicht angefasst.
- 1.59: Die Wanderer stehen von 238,5 bis 240,1 still. Die Zeit braucht man zum Lesen der zwei Schilder, die Kamera zieht weiter.
- 1.66: steht nur 1,4 s frei, ist aber dasselbe Bild wie 1.65. Zu kurz wirkt es nicht.

Kein offener Punkt braucht ein neues Bild.

### Bleibt so
- 1.35: Aufbau und Gegenlicht. 1.36 und 1.37: Kuppel, Hüte, Schachbrett, die saubere Spur.
- 1.37 → 1.38 → 1.39: durch den Spiegel und zurück. 1.38, 1.39: die Bilder.
- 1.40: Vertrag so hoch wie die Tür. 1.41 → 1.42: Das Telefon dreht sich, seine Rückseite ist sein Rücken.
- 1.42, 1.43: der Mensch aus Vertragstext.
- 1.44 bis 1.49: Matte als Bühne, Schuhe, in die die Beine von oben fallen, Ringelsocken, Zettel.
- 1.50: Lichtbahnen, Flicken, Pflanze. 1.51: Die Software steigt in ihm hoch, Tür und Leiter. 1.51 → 1.52: Die Leiter geht auf wie ein Reißverschluss.
- 1.52, 1.53: Vormittagslicht, Straße mit zwanzig Türen.
- 1.54 → 1.55: Das eine glühende Handtuch wird die Tür in der Brust. 1.56: die Halle, alle im selben Takt. 1.57: Block und umgeknickte Ecke.
- 1.58 → 1.59: Der Clip schließt sich in die Wandertafel, aus der Kurve wird der Grat. 1.60: Der Grat klappt um.
- 1.61: Staub, Münze, 0 PEOPLE. 1.62 → 1.63: Das Hemd wird der Vorhang. 1.63: der Berg aus Handtüchern.
- 1.64: Katze, zögernde Hand, Ente. 1.64 → 1.65: Der Blick sinkt, bis der ganze Riese mit der Wanne steht.
- 1.65, 1.66: die Harfe aus Fäden. 1.67: das Rad aus Händen. 1.68: zwei offene Hände vor dem Licht.

### Selbst ausgebessert
`aenderungen.diff` in diesem Ordner, nur `lib/s1b_parts.mjs` und `scenes/s1b.mjs`. Einbau im Ordner `code/` des Films: `patch -p1 < aenderungen.diff`, geht am heutigen Stand des Originals glatt durch. **Gemeinsame Dateien in `lib/`: keine angefasst.** `disc` und `duck`, die Teil 3 aus `lib/s1b_parts.mjs` holt, sind unverändert. `tape` wird nicht mehr nach außen gegeben, sie wurde nur in dieser Datei gebraucht.

`nachher.mp4` ist der ganze Teil in der neuen Fassung. Neu gerendert: 151,08 bis 175,4 · 178,2 bis 209,2 · 213,9 bis 219,2 · 226,4 bis 227,6 · 239,6 bis 247,4 · 250,2 bis 263,6 · 265,8 bis 272,6. Der Rest ist aus der Vorschau übernommen, an den Stößen gibt es keinen Unterschied außer dem der Kompression.

Nach dem Einbau Bild für Bild ansehen: 152,0 bis 152,5 · 153,6 bis 154,9 · 161,6 bis 162,2 · 173,8 bis 174,1 · 179,6 bis 183,8 · 189,9 bis 191,4 · 192,4 bis 194,4 · 196,9 bis 197,1 · 203,0 bis 203,9 · 214,1 bis 215,6 · 226,5 bis 227,6 · 240,0 bis 242,7 · 244,5 bis 245,3 · 250,2 bis 256,8 · 262,6 bis 263,0 · 266,4 bis 268,2 · 269,7 bis 270,5.

### Vorschlag für den Bausatz
Nicht angefasst, weil gemeinsame Datei: `sh()` in `bausatz/light.mjs` wählt den Kornstreifen nach der Länge der Fläche auf dem Bildschirm (Stufen bei 60, 120, 240, 480 und 960 px). Fährt die Kamera langsam heran, wächst eine Fläche über eine Stufe, und ihr ganzes Korn springt in einem Bild um. Das betrifft vermutlich auch andere Teile. Zwei Wege: in `sh()` nahe der Stufe zwei Streifen ineinanderblenden, oder langsame Fahrten wie hier mit `withUnit(1 / size, …)` zeichnen (Helfer `pushed`, `lib/s1b_parts.mjs:19`). Zum Suchen: `python3 /tmp/claude-0/f126/kritik/s1b-r2/tools/kornsprung.py <video> <Startsekunde> [von bis]`.

### Neue Zeitpunkte für den Ton
Nur was sich verschoben hat, in Filmsekunden. `audio/sfx/s1b.json` ist unberührt.

| Zeile | Was man sieht | alt | neu | Geräusch in der Liste |
|---|---|---|---|---|
| 1.42 → 1.43 | Der Streifen fliegt aus seiner Hand hinüber | 180,01 bis 180,30 | 179,66 bis 179,97 | `1.42 $ -0.06` liegt bei 179,59 und passt jetzt genau. Nichts zu tun |
| 1.43 | Der Streifen wickelt die Figur ein | 180,01 bis 182,62 | 179,91 bis 181,75 | `1.43 in#1 -0.37` liegt bei 181,57, also auf der letzten Windung statt mitten im Wickeln |
| 1.43 | Der Streifen lässt los, fällt, pendelt an der Hand aus | 182,41 bis 182,62 | 181,85 bis 182,23, Pendeln bis etwa 182,9 | Vorschlag: denselben Eintrag auf `1.43 in#1 -0.09` (181,85), dann raschelt genau das Fallen |
| 1.43 → 1.44 | Die Bänder fallen ab · die Türkante mit der gerollten Matte kommt | ab 182,41 · 182,79 | ab 182,49 · 182,85 | kein Eintrag. Schuhe und Rohrzange liegen wie vorher |
| 1.48 | Der Zettel zeigt den Satz | plötzlich da bei 190,36 | dreht sich 190,23 bis 190,69, schwingt bis 191,31 | kein Eintrag |
| 1.49 | Der Zettel ist weg | plötzlich bei 192,97 | entfällt, er gleitet mit der Kamera bis etwa 193,9 links hinaus | kein Eintrag |
| 1.60 | Das Land kippt | 240,22 bis 241,33 | 240,15 bis 241,08 | kein Eintrag |
| 1.60 → 1.61 | Der Stein löst sich · trifft auf den Staubsauger | 241,29 · 242,23 | 241,42 · 242,27 | `1.60 $ -0.02` liegt bei 241,33. Vorschlag: `1.60 $ 0.10` (241,45) |
| 1.61 | Das Schild 0 PEOPLE steigt auf | 244,17 bis 244,72 | 244,63 bis 245,18 | kein Eintrag |

### Vermutungen (erst nach den Noten geöffnet)
| Vermutung | Befund |
|---|---|
| 1.58 → 1.59: Das Standbild des Clips verwischt in die Wandertafel | Erledigt. Der Clip endet auf einem scharfen Bild, der Ausstieg ist Bild für Bild sauber |
| 1.66 nur 1,4 s | Kein Problem, es ist dasselbe Bild wie 1.65, nur Faden und Mensch gehen an |
| 1.42 „nobody lied“ versteht man nur mit Ton | Besser. Auf dem Streifen in seinen offenen Händen steht jetzt lesbar A PERSON IS CONTROLLING IT, keine gekreuzten Finger |
| „Jesse Orrall · Reporter (voice), CNET, 2026“ unter C4 | Gut lesbar und richtig zugeordnet, niemand hält ihn mehr für den Namen des Roboters |
| `typeGlides: true` | Schrift gleitet bei langsamer Kamera sauber mit, kein Ticken |

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 1.35 | People have been hiding behind robots for a long time. | Vier Schau-Roboter von hinten auf einer Bühne, in jedem Rücken steckt der Arm eines hockenden Menschen. | trifft, starker Wiedereinstieg; Arme ausgebessert |
| 1.36 | Moscow, nineteen fifty-nine. | Goldene Facettenkuppel, Hüte und Kopftücher, MOSCOW, 1959. | trifft, Banner ausgebessert |
| 1.37 | A mechanical maid cleans the floor, all by itself. | Ein flaches Putzgerät fährt allein über das Schachbrett und lässt eine saubere Spur. | trifft, Bürste ausgebessert |
| 1.38 | Behind a mirror, somebody is steering it by radio. | Hinter dem Spiegel sitzt einer am Funkpult, Wellen gehen von der Antenne aus. | trifft genau |
| 1.39 | Back then, the person inside was a secret. | Im Spiegel leuchtet der Mensch auf, Finger auf den Lippen. | trifft |
| 1.40 | The humanoid robots in San Francisco come with a contract … "A person is controlling it." | Eine Roboterhand hält dir an der Tür eine Tafel hin, so hoch wie die Tür, der Satz leuchtet Wort für Wort auf. | trifft, Schatten ausgebessert |
| 1.41 | You checked the box for the bathroom, scrolled to the bottom, and agreed. | Am Telefon in deiner Hand: Haken, Scrollen, BOOK. | trifft |
| 1.42 | So this time, nobody lied. | Sein Rücken, die Hände gehen auf, darin nur ein Papierstreifen mit dem Satz. | trifft, jetzt auch ohne Ton |
| 1.43 | You had a stranger in your home, in writing. | Der Streifen wickelt sich neben deinem Mantel um einen Menschen, den man nicht sieht. | trifft, stark; war zu spät fertig, behoben |
| 1.44 | You've let strangers in before, of course. | Deine Matte rollt aus, fremde Stiefel und Turnschuhe werden abgestellt. | trifft |
| 1.45 | The plumber. | Rohrzange neben den Stiefeln, PLUMBER. | trifft |
| 1.46 | The babysitter. | Bilderbuch mit Bär, BABYSITTER. | trifft |
| 1.47 | But they came with a face and a name. | Beine fallen in die Schuhe: Joe und Anna mit Namensschild. | trifft, witzig |
| 1.48 | This one comes with a sentence in a contract. | Riesige Ringelsocken, der Zettel daran dreht sich um: A PERSON IS CONTROLLING IT. | trifft, behoben |
| 1.49 | The next one may not even have that. | Das nächste Paar Socken im Dunkeln, ohne Zettel. | trifft, behoben |
| 1.50 | But give it a few years, you think. | Licht zieht in Bahnen über die Socken, Flicken kommen dazu, eine Pflanze wächst. | trifft |
| 1.51 | Artificial intelligence gets better, and the person goes home. | Cyan steigt in ihm hoch, die Tür in der Brust geht auf, ein Mann klettert hinunter. | trifft; Bein, das verschwand, und Krone behoben |
| 1.52 | There's a robot that looks like proof. | Aus der Leiter wird ein schlanker Roboter mit Wäschekorb im Vormittagslicht. | trifft |
| 1.53 | It rolls on wheels, and it has folded laundry in twenty family homes. | Straße mit Türen bis zum Horizont, vor jeder ein Korb mit gefalteter Wäsche, 20 HOMES. | trifft, Schrift und Schatten behoben |
| 1.54 | By the company's own count, a person was in control for about one minute in every eight hours. | Eine Wand aus Handtüchern, ein einziges glüht: 1 MINUTE IN 8 HOURS, COMPANY'S OWN COUNT. | trifft |
| 1.55 | So the person is practically out the door. | Das Tuch wird die Tür in der Brust, ein Mann tritt mit dem Hut in der Hand auf die Schwelle. | trifft, Hand am Hut ausgebessert |
| 1.56 | But that same company says it has more than a thousand people just to teach the robot. | Hinter der Tür eine Halle bis zum Horizont, alle falten dasselbe Hemd: MORE THAN 1,000 PEOPLE TEACHING, COMPANY FIGURE. | trifft, groß |
| 1.57 | A reporter who tried the cleaning robots has a word for that. | Zwei Finger schlagen die Ecke eines Notizblocks um, darunter „oodles“. | trifft |
| 1.58 | Clip C4 | Ein echter Roboter wischt und saugt, Name und Quelle stehen daneben. | sauber hinein und hinaus |
| 1.59 | You'd think the more a robot can do, the fewer people it needs. | Aus der Tafel wird ein Berggrat, nach rechts immer weniger Wanderer, zwei Schilder. | trifft |
| 1.60 | In your home, it's the other way around. | Das Land kippt, alle drängen sich rechts am Gipfel. | trifft, steht jetzt lang genug |
| 1.61 | The vacuum under your sofa has one small job, and there's nobody in it. | Ein Stein rollt unter das Sofa, der Deckel des Saugers geht auf: Staub, eine Münze, 0 PEOPLE. | trifft, witzig |
| 1.62 | The laundry robot has a harder one, and now and then, a person takes over. | Ein Mensch kommt den Hang herunter und beugt sich hinein, NOW AND THEN. | trifft |
| 1.63 | The one in the bathroom has to deal with whatever it finds there, and a person is steering it. | Berg aus Handtüchern, Ente obenauf, ein leuchtender Faden im Rücken des Riesen, A PERSON STEERS. | trifft |
| 1.64 | Because sooner or later, there's a cat asleep in the bathtub, and the machine runs out of answers. | Wanne von oben, Katze, die Hand zögert, drei Punkte im Visier gehen aus, sie nimmt die Ente. | trifft, eines der besten Bilder |
| 1.65 | The bigger the job, the more human it takes. | Der Riese trägt die Wanne samt Katze, aus einem Faden werden hundert. | trifft, Fäden kommen jetzt weich |
| 1.66 | And that's just the one who steers. | Der eine kleine Mensch am Faden leuchtet auf. | trifft, kurz |
| 1.67 | When a robot folds a shirt on its own, it's because human hands showed it how. | Ein Arm faltet das Hemd, dahinter ein Rad aus Hunderten Händen. | trifft, großartig; das Rad ruckte, behoben |
| 1.68 | So whose hands are they? | Alle Hände werden dunkel, zwei offene bleiben vor dem Licht stehen. | trifft, offener Schluss vor der Pause |
