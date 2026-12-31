# Motion-Kritik · Film 126 · Teil 1b, Runde 1

## Teil 1b, Runde 1

Geprüft: 2:31,1 bis 4:34,5, Zeilen 1.35 bis 1.68 (vom Clip C4 nur Einstieg, Ausstieg und Namenszeile). Grundlage: Vorschau 960×540, Standbilder in 1080p, jeder Übergang Bild für Bild als Streifen, ohne Ton.
Werkzeuge vorher: `pruefen.mjs` 2 Funde (KANTE 3:47,36 und 4:25,90), Hinweis KURZ 1.66 · `pruefen.py` 6 Sprünge (alle angesehen, harmlos), keine Blitze, 2 harte Schnitte (einer im Clip, einer ist der Vorhang vor der Linse), Bewegung 0,63 (p90 6,15), Stillstand 1,6 %, Helligkeit 118.
Werkzeuge nach dem Ausbessern: `pruefen.mjs` über den ganzen Teil sauber bis auf KANTE 3:47,36 (1.57 → 1.58: der Clip wechselt in genau diesem Moment sein eigenes Bild, war schon vorher da, harmlos), Hinweis KURZ 1.66 · `pruefen.py` 5 Sprünge (alle angesehen, harmlos), keine Blitze, 1 harter Schnitt (im Clip), Bewegung 0,80 (p90 6,26), Stillstand 0,2 %, Helligkeit 114.
Bearbeitet und benotet von `claude-opus-5-6`.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 8,5 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 6,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7** |

Die Noten gelten für die Vorschau **vor** dem Ausbessern. Die ausgebesserte Fassung muss in Runde 2 ein anderer Kritiker benoten.

Der Teil hat viele eigene, sofort lesbare Bilder: den Menschen aus Vertragstext, den Mann hinter dem Spiegel, das Pfauenrad aus Händen. Unter 8 halten ihn die Nähte (Überblendungen, durchsichtige Menschen, einzelne Bilder zu viel) und drei Stellen, an denen Licht oder Farbe den Satz nicht tragen: 1.50, 1.54 und 1.68.

### Motiv-Abgleich
Kein Bild doppelt. Einmal nah dran: 1.55 (Figur tritt aus einer goldenen Tür in blauer Wand) neben dem Leitbild von #123 (haushohes Tor, drei Leute mit Kartons von vorn). Solange man nicht sah, dass die Tür in der Brust eines Roboters sitzt, war es fast dasselbe Bild. Das ist jetzt behoben, man sieht Körper, Arme und Ellbogen. Bekannter Aufbau, aber eigenes Ding: 1.54 (Wand aus 480 Handtüchern) neben #110 (Wand aus 376 Akten) und #131 (Wand aus Kamerabildern).

### Die fünf schwächsten Szenen
Zeilennummern: Original in `code/`, wie es mir vorlag. Alle fünf sind in der Kopie ausgebessert.

**1. 1.50 „But give it a few years, you think.“ · 3:14,4 bis 3:16,5**
Was stört: Der Riese steht klein in der Mitte, nur weiße Umrisslinien. Die Flicken sind 30 px klein und liegen unter den Untertiteln. Dass Jahre vergehen, sieht man nicht.
Stattdessen: Die Kamera bleibt am Boden bei den Ringelsocken, bildhoch. Das Licht zieht viermal darüber, nach jedem Mal sitzen mehr Flicken darauf, ein Keimling wird ein Baum. **Neu gebaut.**
Code: `lib/s1b_parts.mjs:1069` und `:1133`, `scenes/s1b.mjs:180`

**2. 1.54 „one minute in every eight hours“ · 3:28,0 bis 3:34,5**
Was stört: 480 Tücher sind gleich hell, das eine ist ein blasser Fleck. Den Satz erzählt nur das Schild.
Stattdessen: Auf „a person was in control“ geht das Tageslicht an der Wand aus. Ein Tuch glüht bernsteinfarben und wärmt Nachbarfächer, Boden und dich. Auf „eight“ leuchten acht Fächer nacheinander auf.
Code: `lib/s1b_parts.mjs:1414` und `:1443`

**3. 1.68 „So whose hands are they?“ · 4:31,1 bis 4:34,5**
Was stört: Die Ärmel sind gelb. Gelb heißt in diesem Film „du“, das Bild gibt also die falsche Antwort.
Stattdessen: Es sind die Hände der Frau aus Chennai, die in 2.07 kommt (petrolgrüner Ärmel, Armreif links). Das Licht sitzt zwischen ihnen und trifft die Innenkanten.
Code: `lib/s1b_parts.mjs:2131` und `:2180`

**4. 1.55 „practically out the door“ · 3:34,5 bis 3:37,4**
Was stört: eine Haustür in einer leeren Wand. Dass es die Brust des Roboters ist, erkennt niemand.
Stattdessen: Körperkanten mit Licht, seine Arme und Ellbogen links und rechts, dahinter unscharf die Waschküche.
Code: `lib/s1b_parts.mjs:1567`

**5. 1.62 „now and then, a person takes over“ · 4:06,5 bis 4:11,1**
Was stört: zwei Bernsteinmenschen in zwei Größen, der große schiebt den Roboter an und wird durchsichtig.
Stattdessen: ein einziger Mensch. Er kommt den Hang herunter, beugt sich hinten hinein, und durch die Klappe sieht man Kopf und Hände arbeiten.
Code: `lib/s1b_parts.mjs:1984`

### Muss
Alles erledigt. Zeilennummern: Kopie, Ordner `films/126/code/`.

| Zeile · Zeit | Was | Behoben in |
|---|---|---|
| 1.36 → 1.37 · 157,3 | Die Putzmaschine war von einem Bild aufs andere da. Jetzt steht sie schon im Dunkeln und wird angeleuchtet. | `lib/s1b_parts.mjs:516` |
| 1.40 → 1.41 · 173,7 bis 174,9 | Tafel zwei Bilder lang grau, danach kam das alte Zitat vier Bilder lang zurück, die Finger waren durchsichtig. Jetzt schwenkt die Kamera über deine Schulter, der alte Ort geht unscharf nach links hinaus. Deine offene Hand kommt von unten, der Vertrag wird in ihr zum Telefon, die Finger schließen sich um die Kanten. Das Kästchen ist erst leer, dann sitzt der Haken. | `scenes/s1b.mjs:63`, `lib/s1b_parts.mjs:815`, `lib/s1b_parts.mjs:855`, `lib/s1b_parts.mjs:857` |
| 1.41 → 1.42 · 177,8 bis 177,9 | Das Telefon dreht sich, aber seine weiße Seite stand fünf Bilder lang über und unter der dunklen Rückseite heraus. Jetzt sind beide Seiten genau gleich groß. | `scenes/s1b.mjs:131`, `lib/s1b_parts.mjs:762` |
| 1.44 · 185 bis 187 | Griff der Rohrzange rot, das einzige Rot im Teil. Jetzt petrol. | `lib/s1b_parts.mjs:1027` |
| 1.49 → 1.51 · 194,0 bis 200,5 | Siehe Platz 1, neu gebaut. Keine Überblendung mehr: Die Kante des Lichts ist die Kante zwischen jetzt und später. In 1.51 steigt die Software in ihm hoch, über dem Spiegel ist er noch seine Hülle. | `scenes/s1b.mjs:188`, `lib/s1b_parts.mjs:1379`, `lib/s1b_parts.mjs:1310` |
| 1.51 → 1.52 · 200,2 bis 201,2 | Leiter, Säule und Roboter lagen durchsichtig übereinander. Jetzt geht die Leiter auf wie ein Reißverschluss, dahinter steht der schlanke Roboter. | `scenes/s1b.mjs:204`, `lib/s1b_parts.mjs:1286` |
| 1.52 → 1.53 · 202,8 bis 203,9 | Zwei Roboter gleichzeitig im Bild. Jetzt fahren einer und sein Korb mit der Kamera auf die Straße. | `scenes/s1b.mjs:230`, `lib/s1b_parts.mjs:1586` |
| 1.54 · 208 bis 214,5 | Siehe Platz 2. | `lib/s1b_parts.mjs:1688`, `lib/s1b_parts.mjs:1715` |
| 1.54 → 1.55 · 214,0 bis 215,3 | Tür und Mann blendeten durchsichtig ein, Füße hingen vor der Wand. Jetzt wächst das Tuch im Dunkeln genau zur Türöffnung. Erst schiebt sich der Hut vor das Licht, dann der Mann, immer deckend. | `scenes/s1b.mjs:287`, `scenes/s1b.mjs:659`, `lib/s1b_parts.mjs:1889` |
| 1.55 · 214,5 bis 217,4 | Siehe Platz 4. | `lib/s1b_parts.mjs:1842` |
| 1.55 → 1.56 · 218,5 bis 218,8 | Zwei verschieden große Hallen übereinander. Jetzt fliegt die Kamera an ihm vorbei durch die Tür in dieselbe Halle. | `scenes/s1b.mjs:661` |
| 1.56 → 1.57 · 222,5 bis 223,7 | Trübe Doppelbelichtung. Jetzt ist die Halle die oberste Seite des Notizblocks und wird umgeblättert. | `scenes/s1b.mjs:317`, `lib/s1b_parts.mjs:1904` |
| 1.61 → 1.62 · 245,9 bis 247,4 | Geisterbild aus Säule und Roboter. Jetzt wächst die Scheibe zur Hülse, sie wird abgehoben, darin steht er. | `scenes/s1b.mjs:370` |
| 1.62 · 246,5 bis 251,1 | Siehe Platz 5. | `lib/s1b_parts.mjs:2403` |
| 1.62 → 1.63 · 250,6 bis 250,7 | Das Hemd verblasste vier Bilder lang als Geist auf dem Vorhang. Jetzt dehnt es sich selbst zum Tuch und wächst dabei gleichmäßig, seine Falten werden die des Vorhangs. | `scenes/s1b.mjs:397`, `lib/s1b_parts.mjs:2367` |
| 1.64 und 1.67 · 259,5 bis 260,3 | Das dunkle Gelenk am Roboterhandgelenk sprang in fünf einzelnen Bildern vor den Unterarm. Ursache ist eine Rundung in der gemeinsamen Datei `lib/hands_robot.mjs:81`, hier im Teil umgangen (siehe unten). | `lib/s1b_parts.mjs:2306` |
| 1.64 · 258 bis 261 | Der Handschatten bestand aus einzelnen Ovalen und lief über den Wannenrand. Jetzt ein Stück, in der Wanne. Das Bild ist gespiegelt, weil der Riese im nächsten links steht. | `lib/s1b_parts.mjs:2319`, `lib/s1b_parts.mjs:2297` |
| 1.64 → 1.65 · 260,4 bis 261,9 | Fünf Bilder Doppelbelichtung, der Riese als Geist vor der Wanne. Jetzt eine echte Kamerafahrt: Er hebt die Ente heraus, der Blick sinkt auf Bodenhöhe und fährt zurück, bis der ganze Riese steht. | `scenes/s1b.mjs:456`, `lib/s1b_parts.mjs:2629` |
| 1.65 · 261,9 | Die Gummiente verschwand in einem Bild. Jetzt fällt sie in die Wanne und weckt die Katze. | `lib/s1b_parts.mjs:2486` |
| 1.65 · 262,6 | Aus einem Faden wurden in 0,3 s hundert. Jetzt öffnet sich der Fächer Faden für Faden. | `lib/s1b_parts.mjs:2669` |
| 1.66 · 264,6 | Der Mensch am Steuer wurde durchsichtig eingeblendet. Jetzt sitzt er vorher als Schattenriss da, auf „one“ geht sein Licht an. | `lib/s1b_parts.mjs:2739` |
| 1.67 · 266 bis 271 | Ärmel in Gelb und Orange. Jetzt ohne. | `lib/s1b_parts.mjs:2761` |
| 1.67 → 1.68 · 271,5 bis 274,5 | Siehe Platz 3. Zwei Hände des Rads drehen sich zu uns und wachsen, das Rad wird dunkel statt durchsichtig. Der Tisch mit dem Roboter sinkt als Umriss aus dem Bild, das Licht geht dahinter auf. | `lib/s1b_parts.mjs:2779`, `lib/s1b_parts.mjs:2848` |

### Kann
Erledigt:
- 1.35: Der gehobene Papparm saß neben der Schulter. Die anderen drei schwingen jetzt auch (`lib/s1b_parts.mjs:129`).
- Mehr Kamera, wo das Bild stand, alle Fahrten langsam, kein Schnitt und kein Wort liegt anders: 1.35 `lib/s1b_parts.mjs:268` · 1.39 `lib/s1b_parts.mjs:636` · 1.40 `lib/s1b_parts.mjs:722` · 1.41 `lib/s1b_parts.mjs:760` · 1.44 bis 1.48 `scenes/s1b.mjs:525` · 1.52 `lib/s1b_parts.mjs:1549` · 1.53 `scenes/s1b.mjs:657` · 1.56 `lib/s1b_parts.mjs:1798` · 1.57 `lib/s1b_parts.mjs:1984` · 1.59 und 1.60 `scenes/s1b.mjs:695` · 1.62 `lib/s1b_parts.mjs:2349` · 1.63 `lib/s1b_parts.mjs:2229` · 1.64 `lib/s1b_parts.mjs:2270` · 1.67 `lib/s1b_parts.mjs:2838`.
- 1.39 → 1.40: Die Zeilen kommen früher aus dem Nebel, das leere Blatt ist kürzer (`scenes/s1b.mjs:48`).
- 1.40: Du kommst in kleinen Schritten heraus und siehst zum Vertrag auf, ein Lichtstreif läuft über den Bogen (`lib/s1b_parts.mjs:722`).
- 1.41: „bathroom(s) too.“ stieß an den Rand, BOOK war ein „BOO“ (`lib/s1b_parts.mjs:763`).
- 1.43: Das lose Ende des Streifens flattert (`lib/s1b_parts.mjs:930`).
- 1.53 → 1.54: Statt zweier Stapel übereinander rollt ein Regal vor die Straße, von dort fährt die Kamera zurück (`scenes/s1b.mjs:258`).
- 1.52, 1.53: Zwei Löcher des Geflechts lagen neben dem Wäschekorb in der Luft (`lib/s1b_parts.mjs:1469`).
- 1.59, 1.60: Rucksäcke ohne Gelb und Orange, und bei 238,5 kippt kein Wanderer mehr in einem Bild um (`lib/ridge.mjs:157`, `lib/ridge.mjs:161`). Alle Aufrufe gleich.
- 1.63: zwei Fingerkuppen neben seinem Hals (`lib/s1b_parts.mjs:2253`).
- 1.63 → 1.64: Der Vorhang ging in 5 s zweimal zu und auf, jetzt läuft er einmal durchs Bild (`scenes/s1b.mjs:425`).
- 1.64: Die Katze hat Ohren, Schnurrhaare und eine weiße Schwanzspitze, die Hand zuckt zurück und versucht es noch einmal (`lib/s1b_parts.mjs:2273`).
- 1.64 → 1.65: Wannenrand und Korn springen im letzten Bild nicht mehr um (`lib/s1b_parts.mjs:2562`).
- 1.67: Der Schatten der gefalteten Bluse hängt an ihr, vorher kam er als Balken von unten (`lib/s1b_parts.mjs:2805`).
- 1.66: Die Fäden im Boden endeten an einer senkrechten Kante, jetzt gehen sie wie Wurzeln nach beiden Seiten (`lib/s1b_parts.mjs:2666`).
- 1.61 → 1.62 und 1.66 → 1.67: drei kleine Restnähte geschlossen, `pruefen.mjs` meldet dort nichts mehr (`lib/s1b_parts.mjs:2113`, `lib/s1b_parts.mjs:2722`).

Offen, kein neues Bild nötig:
- **1.58 → 1.59, Ausstieg des Clips · 233,5 bis 234,2:** Das Bild, das in die Wandertafel schrumpft, ist verwischt. Die letzten drei Bilder des Clips gehören schon zur Zoom-Blende des Originalvideos, und das letzte davon friert ein. Abhilfe ohne Code: im Ordner der Clip-Bilder (`CLIP_FRAMES/C4`) `f00194.jpg` bis `f00196.jpg` weglassen, dann hält der Bausatz das letzte scharfe Bild. Ton und Länge bleiben gleich. Ausprobiert, sieht sauber aus (`arbeit/snapc4.jpg`); in `nachher.mp4` noch nicht drin, weil der Ordner allen gehört.
- **1.58, Namenszeile:** „Jesse Orrall“ steht den ganzen Clip neben einem Roboter, der Reporter ist nie zu sehen. Man kann ihn für den Namen des Roboters halten. Vorschlag in `audio/clips_cfg.json` bei C4: `"role": "Reporter (voice), CNET"`.
- 1.57 → 1.58 · 226,6: `openInto` aus dem Bausatz blendet den Clip drei Bilder lang durchsichtig über dem Wort ein. Vorgegebene Naht, nicht angefasst.
- 1.42: „nobody lied“ versteht man nur mit Ton (offene Hände, darin Papier). Bewusst so gelassen, weil 1.43 davon lebt.
- 1.66 steht nur 1,4 s frei. Es ist dasselbe Bild wie 1.65, nur der Faden und der Mensch gehen an. Zu kurz wirkt es nicht.

Kein offener Punkt braucht ein neues Bild.

### Bleibt so
- 1.35: Aufbau und Gegenlicht. 1.36 und 1.37: Kuppel, Hüte, Schachbrett.
- 1.37 → 1.38 → 1.39: durch den Spiegel und zurück. 1.38, 1.39: die Bilder.
- 1.40: Vertrag so hoch wie die Tür. 1.41 → 1.42: Das Telefon dreht sich, seine Rückseite ist der Rücken (die Idee; die Naht ist ausgebessert).
- 1.42, 1.43: der Mensch aus Vertragstext, das stärkste Bild des Teils.
- 1.44 bis 1.49: Fußmatte als Bühne, Schuhe, Ringelsocken, Zettel am Zeh.
- 1.52, 1.53: Vormittagslicht, Straße mit zwanzig Körben.
- 1.55: der Fuß in der Luft. 1.56: die Halle, alle im selben Takt. 1.57: Block und umgeknickte Ecke.
- 1.58 → 1.59: Der Clip schließt sich in die Wandertafel (die Idee; das Standbild ist verwischt, siehe Kann). 1.59, 1.60: Der Grat klappt um.
- 1.61: Staub, Münze, 0 PEOPLE. 1.62 → 1.63: Das Hemd wird der Vorhang (die Idee; die Naht ist ausgebessert).
- 1.63: der Berg aus Handtüchern. 1.65, 1.66: die Harfe aus Fäden. 1.66 → 1.67: die Kamera sinkt ihnen nach.
- 1.67: das Pfauenrad aus Händen. 1.68: Aufbau und Lage der Hände.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| 1.35 | People have been hiding behind robots for a long time. | Vier Roboter von hinten, in jedem steckt der Arm eines Menschen. | trifft |
| 1.36 | Moscow, nineteen fifty-nine. | Goldene Kuppel, Leute mit Hüten, MOSCOW, 1959. | trifft |
| 1.37 | A mechanical maid cleans the floor, all by itself. | Ein altes Putzgerät fährt allein über ein Schachbrett, alle schauen zu. | trifft |
| 1.38 | Behind a mirror, somebody is steering it by radio. | Hinter dem Spiegel sitzt einer am Funkpult. | trifft |
| 1.39 | Back then, the person inside was a secret. | Im Spiegel schimmert er durch, Finger auf den Lippen. | trifft |
| 1.40 | The humanoid robots in San Francisco come with a contract … "A person is controlling it." | Eine Roboterhand hält dir an der Tür einen Vertrag hin, so hoch wie die Tür. | trifft |
| 1.41 | You checked the box for the bathroom, scrolled to the bottom, and agreed. | Du hakst am Telefon das Bad ab, scrollst, tippst BOOK. | trifft |
| 1.42 | So this time, nobody lied. | Er öffnet hinter dem Rücken die Hände, darin nur Papier. | halb: offene Hände, aber „nicht gelogen“ braucht den Ton. So gelassen |
| 1.43 | You had a stranger in your home, in writing. | Das Papier wickelt sich um einen unsichtbaren Menschen. | trifft, stark |
| 1.44 | You've let strangers in before, of course. | Fremde Schuhe auf deiner Matte. | trifft |
| 1.45, 1.46 | The plumber. The babysitter. | Arbeitsschuhe mit Zange, Turnschuhe mit Bilderbuch. | trifft |
| 1.47 | But they came with a face and a name. | Joe und Anna mit Namensschild. | trifft |
| 1.48 | This one comes with a sentence in a contract. | Ringelsocken, Zettel am Zeh. | trifft, witzig |
| 1.49 | The next one may not even have that. | Noch ein Paar, ohne Zettel, im Dunkeln. | trifft |
| 1.50 | But give it a few years, you think. | Vorher: ein Roboter aus Strichen vor einer Bretterwand. Jetzt: Licht zieht viermal über die Socken, sie werden zu Flicken, ein Baum wächst. | daneben, ausgebessert |
| 1.51 | Artificial intelligence gets better, and the person goes home. | Er füllt sich mit blauem Licht, ein Mensch nimmt die Jacke und klettert hinaus. | trifft, Mensch war klein, ausgebessert |
| 1.52 | There's a robot that looks like proof. | Ein schlanker Roboter bringt Wäsche durch die Waschküche. | trifft |
| 1.53 | It rolls on wheels, and it has folded laundry in twenty family homes. | Er faltet sich eine Straße entlang, 20 HOMES. | trifft |
| 1.54 | By the company's own count, a person was in control for about one minute in every eight hours. | Vorher: eine helle Wand mit einem Schild. Jetzt: Die Wand wird Nacht, nur ein Tuch glüht. | halb, ausgebessert |
| 1.55 | So the person is practically out the door. | Ein Mann mit Hut geht zur Tür hinaus. Jetzt sieht man, dass sie in der Brust des Roboters sitzt. | halb, ausgebessert |
| 1.56 | But that same company says it has more than a thousand people just to teach the robot. | Eine Halle mit hunderten Leuten, alle tun dasselbe. | trifft |
| 1.57 | A reporter who tried the cleaning robots has a word for that. | Notizblock, unter der Ecke ein einziges Wort. | trifft |
| 1.58 | [Clip C4] | Der Clip wächst aus der Ecke des Blocks und schließt sich in die Wandertafel. Namenszeile lesbar, steht aber neben dem Roboter. | Einstieg gut, Ausstieg verwischt, Zeile zweideutig (siehe Kann, offen) |
| 1.59 | You'd think the more a robot can do, the fewer people it needs. | Der Grat fällt, immer weniger Leute. | trifft |
| 1.60 | In your home, it's the other way around. | Der Grat klappt um, alle drängen sich oben. | trifft |
| 1.61 | The vacuum under your sofa has one small job, and there's nobody in it. | Im Saugroboter nur Staub und eine Münze. | trifft |
| 1.62 | The laundry robot has a harder one, and now and then, a person takes over. | Vorher: Jemand schiebt ihn an. Jetzt: Jemand beugt sich hinein und greift mit zu. | halb, ausgebessert |
| 1.63 | The one in the bathroom has to deal with whatever it finds there, and a person is steering it. | Der Riese vor einem Berg aus Handtüchern, Faden im Rücken. | trifft |
| 1.64 | Because sooner or later, there's a cat asleep in the bathtub, and the machine runs out of answers. | Katze in der Wanne, die Riesenhand zögert, drei Punkte gehen aus. | trifft, Schatten ausgebessert |
| 1.65 | The bigger the job, the more human it takes. | Er stemmt die Wanne, aus einem Faden werden hundert. | trifft, stark |
| 1.66 | And that's just the one who steers. | Einer sitzt am Faden, alle anderen Fäden gehen in den Boden. | trifft |
| 1.67 | When a robot folds a shirt on its own, it's because human hands showed it how. | Ein Roboterarm faltet, dahinter hunderte Hände. | trifft, stark |
| 1.68 | So whose hands are they? | Vorher: deine, denn die Ärmel sind gelb. Jetzt: die einer Frau, die man noch nicht kennt. | daneben, ausgebessert |

### Vermutungen aus `s1b-verdacht.md` (erst nach allen Noten geöffnet)
| Vermutung | vorher selbst bemerkt? | Ergebnis |
|---|---|---|
| Teil zu ruhig, Median 0,63 | ja | bestätigt. Kamerafahrten verlängert, jetzt 0,80 (Ziel ab 0,8) |
| 1.35: Papparm hängt in der Luft | ja | behoben |
| 1.52: Roboterarme zu lang | nein | im Standbild geprüft: Arme liegen am Korb an, nichts geändert |
| 1.55: Hut ist klein | nein | bestätigt, größer, er kommt jetzt als Erstes ins Bild |
| 1.56 → 1.57 trüb | ja | war eine Doppelbelichtung, neu als umgeblätterte Seite |
| 1.63 → 1.64: Vorhang füllt das Bild 0,4 s | ja | behoben, er läuft einmal durch und lässt immer einen Rand frei |
| 1.57 → 1.58, KANTE 227,4 | nur das Werkzeug | harmlos, der Clip wechselt in diesem Moment sein eigenes Bild |
| 1.66 → 1.67, KANTE 265,9 | nur das Werkzeug | bestätigt (Lichtschein und ein Faden fehlten), geschlossen |
| 1.66 nur 1,4 s | nur das Werkzeug | siehe Kann, offen |
| 238,5: Schrittsprung der Wanderer | nein | bestätigt, behoben in `lib/ridge.mjs` |
| 1.64: Handschatten aus Klecksen | ja | behoben |
| 1.66: Fäden enden an senkrechter Kante | nein | bestätigt, behoben |
| 1.62: Versteht man ohne Ton, dass er hineingreift? | ja | nein, war Platz 5 der schwächsten. Jetzt sieht man durch die Klappe Kopf und Hände |

### Für die Teile danach
- **5.12 und 5.13 (Berggrat):** `ridge`, `crest`, `slope`, `peak`, `sign` haben dieselben Aufrufe. Anders sind nur die Farben der Rucksäcke und die Neigung der Wanderer. Die Vorlage für 5.12 und 5.13 (`HOME`, `lib/ridge.mjs:67`) hat keine Wanderer und sieht aus wie vorher.
- **2.07 bis 2.09, 2.18, 2.19 (Frau in Chennai):** Die zwei Hände in 1.68 sind jetzt ihre: `WHO.chennai`, petrolgrüner Ärmel, Armreif am linken Handgelenk (so steht es in `docs/shots.md`), Gold wie `BANGLE` in Teil 2a. In 2a trägt sie ihn Stand heute in 2.07 und 2.08 links (`lib/s2a_parts.mjs:433`), in 2.09 und 2.18 aber rechts (`:587`, `:1144`). Dort auf links vereinheitlichen, sonst erkennt man sie nicht wieder.
- **Teil 3** benutzt `disc` und `duck` aus `lib/s1b_parts.mjs`. Beide sind Zeile für Zeile gleich geblieben.
- **`lib/hands_robot.mjs:81`, gemeinsame Datei, nicht angefasst:** `if (way[2] < 0)` ist mit der Option `elbow` Zufall, die Tiefe ist dort 0 ± 1e-18. Das dunkle Gelenk springt dann in einzelnen Bildern vor den Unterarm. `if (way[2] < -1e-6)` behebt es für alle. Roboterhände mit `elbow` gibt es auch in `lib/hands_fold.mjs`, `lib/hands_together.mjs`, `lib/hook_parts.mjs`, `lib/s1a_parts.mjs` und `lib/s2a_parts.mjs`.
- Geändert sind nur `scenes/s1b.mjs`, `lib/s1b_parts.mjs` und `lib/ridge.mjs`. Keine der gemeinsamen Dateien aus dem Auftrag.
