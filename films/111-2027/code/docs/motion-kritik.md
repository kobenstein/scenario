# Motion-Kritik · Film 111 · AI Insiders: 2027 Will Feel Like 10 Years

<!-- Schreibt der Motion-Kritiker, ein eigener Agent mit frischem Kontext. Ablauf und Maßstab: bausatz/PRUEFPUNKTE.md. Je Station und Runde ein Abschnitt. -->

## Hook, Runde 1

Geprüft: 0:00 bis 1:01, Zeilen H.01 bis H.17. Grundlage: Vorschau `vorschau4.mp4`, sieben Bögen, alle Übergangsstreifen, dazu frisch gezeichnete Standbilder der beanstandeten Stellen.
Werkzeuge: `pruefen.mjs` alles in Ordnung, 6 Übergänge ohne Sprung, Schrift lesbar · `pruefen.py` 0 Sprünge, 0 Blitze, 0 harte Schnitte, Bewegung 1,34 (Spitzen 7,64), Stillstand 0,82 %.
Der Fehler bei 0:32.13 (Muss 10) deckt zwei Bilder lang ein Drittel des Bildes zu. Kein Werkzeug hat ihn gemeldet.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe (neben den Referenzbildern, ohne Blick auf das Motiv) | 7,5 |
| Eigene Motive (gegen `films/MOTIVE.md`, vor den Referenzbildern benotet) | 6 |
| Bewegung und Kamera | 8 |
| Übergänge | 7,5 |
| Abwechslung | 7,5 |
| **Gesamt** | **6** |

**Eigene Motive** hatte ich vor den Referenzbildern mit 9 benotet. Dann lag das Referenzbild 10 (Winter, aus #123) neben H.03, und es ist dasselbe Bild. Damit gilt die Regel: höchstens 6, bis es neu gezeichnet ist.
**Gesamt** ist dadurch auf 6 gedeckelt. Ohne H.03 wäre es eine 7,5: Der Hook hat eine starke Idee und eine starke Kamera, aber zu viele einzelne Zeichenfehler für „so senden wir das“.

Was trägt: Das Leitbild sagt den Titel ohne Ton, die Fahrt von H.06 bis H.12 ist aus einem Guss, und fast jedes Wort landet genau.
Was von der 8 abhält: das Rad im Schnee, die vier Jahreszeiten in 1,3 s und die Zeichenfehler an Lampe, Flugzeug, Armen und Stadt. Schwächer gezeichnet als die Referenz ist vor allem das Flugzeug von der Seite (0:30.3).

### Der erste Eindruck
- **Staunt er in den ersten 8 Sekunden?** Ja, aber erst ab 0:02.4. Vorher liegt ein ruhiges Bett mit einer missglückten Lampe da, dann ist das Bild fast schwarz. Der goldene Ring mit den zehn Cyan-Reifen holt ihn: 2027, TEN YEARS, IN ONE. Den Satz versteht er ohne Ton.
- **Das will man noch einmal sehen:** 0:12.0 bis 0:13.2, der Kranz wird der Kühler des Autos. 0:26.5 bis 0:27.1, die Kamera taucht unter den Ringstapel. 0:35.1, die runde Stadt von oben.
- **Hier wird es brav:** 0:08 bis 0:11.5, ein Rad steht frontal da, und ein Mann geht hin. 0:20 bis 0:22, das Schlafzimmer. 0:52 bis 0:54.8, der Schalter.

### Motiv-Abgleich
Verglichen mit der Motivliste, den Bildlisten der Nachbarfilme und den 14 Referenzbildern. Ein Treffer, alle anderen Bilder sind eigen.

| Zeile | Bild | steht schon bei | Muss: neu als |
|---|---|---|---|
| H.03, 0:07.7 bis 0:12.0 | Schneefeld bei Nacht, riesiges Cyan-Rad rechts der Mitte auf zwei schrägen Füßen, links ein kleiner Mensch mit langem Schatten nach links vorn, Flocken, ein Mann in Petrol | #123, Referenzbild 10 (Winter), geplant für den 26.12. und damit vor uns | ganz nah am Kranz, siehe Muss 1 |

Neu sind bei uns nur Kranz, Schleife, Anhänger und die kleinen Räder am Horizont. Ort, Blick, Licht und Aufteilung sind gleich.
In der Motivliste fehlt das Winterrad bei #123, dort steht nur „Maschine mit Ringen“. Darum konnte es beim Planen niemand merken. Bitte nachtragen.
Knapp daneben, kein Treffer: #118 4.27 (Bürosaal, Blätter strömen zu einem Stift) neben H.17. #118 sollte nach uns nicht denselben Blick in den Saal zeigen.

### Die fünf schwächsten Szenen
**1. H.03 Das Rad im Schnee · 0:07.7 bis 0:12.0**
Was stört: Das Bild gehört #123. Dazu ist es das dritte große Kreisbild von vorn in Folge (H.02, H.03, H.04), immer der Kreis rechts und etwas Kleines links.
Stattdessen: Die Kamera steht dicht am Kranz, schräg von der Seite, über deiner Schulter. Der Mann in Petrol beugt sich groß hinter der Maschine hervor und knotet den Anhänger an die Schleife.
Code: `lib/hook_year.mjs:236–281, 284–365, 385–458`

**2. H.04 Vier Jahreszeiten und das Kind · 0:14.2 bis 0:18.7**
Was stört: Von APRIL sieht man 3 ganze Bilder, von JULY 2. Und das Kind am Steuer hat die kurzen Haare des Vaters, niemand liest „she“.
Stattdessen: Januar, ein ganzer Sommer, Dezember auf sein Wort. Am Steuer sitzt erkennbar dasselbe Mädchen wie am Bett.
Code: `lib/hook_car.mjs:84–98, 217–250, 318–323`, `lib/people.mjs:47–77`

**3. H.01 Die Lampe und das schwarze Bild · 0:00 bis 0:02.2**
Was stört: Das allererste Bild hat einen Fehler, und in Sekunde 2 ist fast nichts zu sehen.
Stattdessen: Eine Lampe als Körper, genau in der Mitte ihres Lichtkreises. Der Reif kippt, ohne je zur Linie zu werden.
Code: `lib/home.mjs:7–8, 172–184`, `lib/hook_year.mjs:179–233`

**4. H.10 und H.11 Vom Flugzeug durch die Scheibe · 0:30.2 bis 0:34.9**
Was stört: Der Flügel endet als Brett vor dem Rumpf, die Wolken haben eine gerade Kante, zwei Bilder lang deckt die Turbine das Bild zu, danach stehst du als Geist über der Stadt.
Stattdessen: Ein Flugzeug aus einem Stück über geschlossenen Wolken. Du bleibst fest, und die Kamera fährt an deiner Schulter vorbei ins Glas.
Code: `lib/plane.mjs:112–156`, `lib/sky.mjs:22–62`, `lib/hook_city.mjs:99–139`

**5. H.05 Das Aufwachen · 0:18.9 bis 0:22.4**
Was stört: Der Weg hinein ist ein cremefarbenes Bild mit Dreiecken als Strahlen. Dann hängen die Arme auf der Brust, und der Rumpf ist ein Kasten.
Stattdessen: Das Fensterkreuz steht schon vor der Scheibe des Scheinwerfers. Du streckst dich als eine einzige dunkle Gestalt vor der Sonne.
Code: `lib/hook_morning.mjs:128–155, 340–384`

### Muss
**1. H.03 neu zeichnen · 0:07.7 bis 0:12.0**
Stört: Motiv-Treffer mit #123, siehe oben. Außerdem blendet die Maschine von 0:07.90 bis 0:08.35 nur über die Ringe, ihre Füße sind dabei durchsichtig. Der Schneehaufen davor hat eine gerade abgeschnittene Unterkante.
Stattdessen: Ganz nah, schräg von rechts. Der Ring aus H.02 wird an Ort und Stelle zum Kranz und füllt das Bild, oben und unten ist er angeschnitten. Die Scheibe sieht man nur durch den Kranz hindurch. Es gibt keine Füße, kein Schneefeld und keine Reihe von Rädern dahinter. Der Mann in Petrol beugt sich groß hinter dem Rand der Maschine hervor, das ist „behind these machines“. Er knotet den Anhänger GET SOME SLEEP an die Schleife, das Cyan-Licht aus der Nabe liegt auf Gesicht und Händen. Von dir sieht man vorn links nur Schulter und Kapuze. Der Weg in den Kühlergrill bleibt, wie er ist.
Code: `lib/hook_year.mjs:236–240` (Maße), `:243–247` (Kamera), `:253–281` (Schneefeld, Räder, Füße, Schneehaufen), `:284–334` (der Mann), `:350–365` (Bild), `:385–458` (Übergang, Einblenden bei `:408–418`)

**2. Die Lampe im allerersten Bild · 0:00.0 bis 0:01.4**
Stört: Die Lampe ist eine cremefarbene Scheibe mit weißem Kern auf dem leeren Kissen. Sie ist so hell wie der Stoff darunter, wirft keinen Schatten und hat keine Höhe. Man liest ein Spiegelei auf dem Kissen. Ihr Lichtkreis hat seine Mitte 390 px daneben auf der Bettdecke und stößt fast an den oberen Bildrand.
Stattdessen: Die Lampe steht auf dem Nachttisch, ein Stoffschirm von oben, innen hell, mit Schatten auf der Tischplatte. Sie ist genau die Mitte des Kreises. Du liegst direkt daneben, Kopf und Schulter im Licht, die Füße in der blauen Nacht. Kleinste Lösung: Lampe weglassen. Dann fällt das Licht senkrecht von dort, wo wir sind, und der Kreis stimmt.
Code: `lib/home.mjs:7` (Kreis bei 978/486) gegen `:8` (Lampe bei 1158/138), Zeichnung `:172–184`, Aufruf `:243–249`

**3. Fast schwarzes Bild in Sekunde 2 · 0:01.73 bis 0:02.20**
Stört: Der Reif steht genau auf der Kante und ist nur noch ein Strich, drum herum ist es fast schwarz. Es sind die dunkelsten Bilder des ganzen Hooks. Kurz davor sieht man das Bett doppelt, gestaucht im Reif und blass dahinter.
Stattdessen: Der Reif wird nie schmaler als ein Fünftel seiner Breite. Während er kippt, wird das Zimmer in ihm zur Nacht. Sein Gold liegt schon auf dem Boden, und am Horizont glimmt schon die kleine Cyan-Scheibe.
Code: `lib/hook_year.mjs:195` und `:221` (kleinste Breite 0.012), `:193` (Licht der Ebene kommt erst ab u 0.36), `:202–218` (zweites Bett)

**4. Vier Jahreszeiten in 1,3 s · 0:16.1 bis 0:17.4**
Stört: APRIL ist 3 Bilder lang ganz zu sehen, JULY 2, OCTOBER 3. Beim Wischen läuft eine harte waagerechte Naht durchs Bild, der Baum ist oben rosa und unten grün. Bei 0:16.77 und 0:17.07 geht eine farbige Linie über die volle Breite. Bei 0:16.50 ist das Kind doppelt, bei 0:17.00 sitzt der Kopf des Vaters auf der grünen Jacke. DECEMBER steht erst 0,44 s nach seinem Wort.
Stattdessen: Nur zwei Wischer, denn der Satz nennt nur Januar und Dezember. JANUARY bis 0:16.1, dann ein ganzer Sommer mit dem Mädchen auf dem Vordersitz, der von etwa 0:16.45 bis 0:16.75 steht. Er ist nur Durchgang, zu lesen gibt es dort nichts, also auch kein Schild. Der zweite Wischer landet um 0:17.0 im Dezember, und sie sitzt am Steuer. Die Kante zwischen den Welten ist eine einzige schräge Linie, ihr Drehpunkt liegt weit unter dem Bild.
Code: `lib/hook_car.mjs:217–228` (Takt 0.33), `:240–250` (schneidet auf beiden Seiten der Nabe, daher die Naht), `:318–323`, Plätze `:84–90`

**5. Das Mädchen ist kein Mädchen · 0:14.2 bis 0:18.7**
Stört: Das Kind im Auto hat dieselbe kurze, graubraune Frisur wie der Vater. Die Zöpfe liegen hinter dem Hals und lesen sich als Rucksack, die hellblauen Haargummis als Ohrringe. In H.05 ist es von hinten sofort ein Mädchen.
Stattdessen: Scheitel und Pony um das Gesicht. Zwei Zöpfe liegen vor den Schultern, die hellblauen Bänder sitzen auf Kinnhöhe. Das Haar ist so braun wie in H.05, mit nur einer schmalen hellen Kante.
Code: `lib/people.mjs:75` (Frisur `'short'`), `:74` und `:47–53` (Zöpfe hinter dem Kopf), `lib/hook_car.mjs:98`

**6. Vom Scheinwerfer zur Sonne · 0:18.87 bis 0:19.43**
Stört: Das Bild ist fast einfarbig creme, der Schleier deckt 94 Prozent. Die Strahlen sind helle Dreiecke wie aus einem Clipart-Heft, und im nächsten Bild hat die Sonne keine mehr.
Stattdessen: Keine Strahlen. Fensterkreuz und Vorhangkanten stehen schon dunkel vor der Scheibe, solange sie noch der Scheinwerfer ist. Dann fahren wir zurück und sind im Zimmer. Der Schleier deckt höchstens die Hälfte.
Code: `lib/hook_morning.mjs:359–372`

**7. Arme und Schatten am Bett · 0:20.4 bis 0:22.4**
Stört: Die runden Enden der Oberarme liegen sichtbar auf der Brust, statt an den Schultern zu sitzen. Der Rumpf ist ein gerader Kasten. Das Mädchen hat nur einen ovalen Fleck unter den Füßen, obwohl die Sonne hinter ihr steht.
Stattdessen: Du streckst dich als eine Gestalt vor der Sonne, jeder Arm ist eine Linie aus der Schulter heraus. Der Schatten des Mädchens fällt lang über die Dielen auf uns zu, mit Zöpfen und Ranzen.
Code: `lib/hook_morning.mjs:133–146` (Schulterpunkt 0.165, Schulterbreite 0.205, Arme vor dem Rumpf), `:306` (Fleck)

**8. Zehn und neun stimmen nicht · 0:23.9 bis 0:26.6**
Stört: Neben der 10 sieht man neun Ringe, neben der 9 nur acht. Der vierte Ring von unten liegt genau auf Augenhöhe und verschwindet, am siebten Strich von oben ist eine Lücke. Und unter der 9 steht weiter YEARS FOR THE MACHINES. Die Stimme hat gerade gesagt: „The machines get ten years.“
Stattdessen: Die Kamera steht gut einen Meter höher, dann liegt kein Ring mehr genau auf Augenhöhe. Reicht das nicht, bekommt das Band der Ringe eine sichtbare Dicke. Das Etikett gehört zur 10 und verschwindet, sobald der eine Ring fällt. Übrig bleibt nur die 9, und „the other nine“ gibt ihr gleich darauf den Namen.
Code: `lib/ring.mjs:217` (Augenhöhe 17 m, der Ring liegt nach `:209` auf 16,95 m; 18,2 m liegt mitten zwischen zwei Ringen), `lib/hook_stack.mjs:264` (Etikett)

**9. Das Flugzeug von der Seite · 0:30.2 bis 0:31.6**
Stört: Der Flügel endet als abgesägtes Brett vor dem Rumpf und hängt an nichts, das Triebwerk hängt frei darunter. Zwischen Abendrot und Wolken klafft ein schwarzer Streifen. Die vordere Wolkenbank hat eine schnurgerade Oberkante über die volle Breite.
Stattdessen: Der Flügel verschwindet mit einer runden Wurzel im Rumpf, das Triebwerk hängt an einem Arm unter ihm. Das Abendlicht reicht bis hinter die Wolken, und keine Kuppe ist abgeschnitten.
Code: `lib/plane.mjs:112–136` und `:268–272` (Flügel nach dem Rumpf), `:141` (Arm des Triebwerks), `lib/sky.mjs:25–27` (unter dem Horizont fast schwarz), `:55` (Kuppen ragen über ihren Streifen hinaus)

**10. Grüner Keil vor deinem Fenster · 0:32.13 und 0:32.17**
Stört: Zwei Bilder lang deckt ein dunkelgrüner, gestreifter Keil rechts unten ein Drittel des Bildes zu. Es ist die Turbine des nahen Triebwerks, an der die Kamera gerade vorbeifliegt. Ich habe es nachgerechnet.
Stattdessen: Nur Rumpf und Fenster. Turbine und Schein sind ausgeblendet, bevor ihre Mitte die Linse erreicht.
Code: `lib/plane.mjs:146–149` (`turbineInto` ohne Prüfung der Tiefe)

**11. Du als Geist über der Stadt · 0:34.2 bis 0:34.93**
Stört: Du wirst durchsichtig, und Häuser stehen in deinem Kopf. Das ist eine Doppelbelichtung. Schon ab 0:32.3 liegen Häuser als Muster auf deinem Mantel.
Stattdessen: Du bleibst undurchsichtig, die Stadt steht nur neben dir im Glas. Die Kamera fährt an deiner Schulter vorbei, du rutschst rechts aus dem Bild. Erst dann füllt die Scheibe mit der Stadt das Bild.
Code: `lib/hook_city.mjs:136–137` (Überblendung), `:118` (Mantel spiegelt zu viel), Kamera `lib/hook_stack.mjs:137–138`

**12. Quadrate um die Laternen · 0:36.8 bis 0:37.23**
Stört: Beim Flug über die Dächer hat jede Straßenlampe ein graues Quadrat um sich.
Stattdessen: Ein runder Schein, der weich auf null ausläuft.
Code: `lib/city.mjs:262–263` (`fillRect`)

**13. SKIN CANCER ist nicht zu lesen · 0:43.70 bis 0:44.07**
Stört: Die beiden wichtigsten Wörter stehen 0,37 s ganz da, dann fährt die Kamera los und schneidet sie ab. Das S liegt halb auf der Rumpfkante.
Stattdessen: Die Kamera fährt erst bei etwa 0:44.1 los. SKIN und CANCER stehen untereinander, etwas kleiner und frei neben dem Rumpf. So bleiben sie auch am sanften Anfang der Fahrt ganz im Bild, zusammen gut 0,8 s. Die Fahrt selbst darf nicht kürzer werden als heute (1,27 s): Sie wächst schon jetzt um 12 % je Bild, das ist die Grenze zum harten Schnitt. Sie kommt dann mit PERSON an.
Code: `lib/hook_runway.mjs:20` (`dives` = 0,14 s nach „cancer“, `close` um dasselbe Stück mitverschieben), `:140–142` (Lage der Wörter)

**14. Mann ohne Schatten am Schalter · 0:51.7 bis 0:54.8**
Stört: Der Mann wirft gar keinen Schatten. Das Kabel läuft als gerader dunkler Strich von seinen Füßen nach links vorn und sieht aus wie einer. Der Schatten der Tafel fällt nach rechts. Das wirkt wie zwei Lichter.
Stattdessen: Sein Schatten fällt wie der der Tafel nach rechts über die Stufe des Sockels, weg von der Cyan-Reihe. Das Kabel liegt in sichtbaren Schlingen mit heller Kante im Schnee.
Code: `lib/hook_lever.mjs:69` (Kabel), `:75` (der Mann), `lib/switch.mjs:42` (Schatten der Tafel), `:124–132` (Kabel)

**15. Zettel vor dem Wort · 0:59.5 bis 1:00.7**
Stört: Zettel fliegen fünfmal in gut einer Sekunde vor das Schild, mal fehlt CO, mal LAI. Das Wort ist die Pointe des Bildes.
Stattdessen: Die Zettel gehen von oben in den Schlitz oder fallen links und rechts neben den Kasten. Über das Schild fliegt keiner.
Code: `lib/hook_office.mjs:35` (Landeplätze vor dem Kasten), `:64` (Reihenfolge)

### Kann
- 0:39.6 bis 0:40.9: Beide Lampenreihen brennen warm. Laut MOTION.md ist links immer Cyan, acht Sekunden später auch im Bild. Die linke Reihe gleich in Cyan angehen lassen (`lib/hook_city.mjs:73`).
- 0:52.0 bis 0:54.8: Der Hebel zeigt fast auf uns und schwenkt nur um 8 Grad, auf dem Fernseher antwortet nur die Schrift. Tafel weiter wegdrehen, Ausschlag auf gut 20 Grad (`lib/hook_lever.mjs:11, 64`).
- 0:50.13 bis 0:50.87: MISSING ist nur 0,74 s ganz zu sehen. Die Fahrt zum Schalter eine Zehntelsekunde später beginnen (`lib/hook_lever.mjs:20`).
- 0:56.9 bis 0:58.8: Das Büro steht fast 2 s still. Ein erster Zettel könnte schon bei „the machines“ aus der vordersten Scheibe kommen (`lib/hook_office.mjs:36`).
- 0:55.80 bis 0:56.17: Der Deckel ist ein braunes Rechteck auf leerem Blau. Lichtkegel und Schatten auf dem Boden würden ihm einen Ort geben (`lib/office.mjs:150`).
- 0:34.8 bis 0:35.6: Bei „keeps turning“ dreht sich die Stadt kaum sichtbar. Etwas schneller drehen (`lib/hook_city.mjs:32`).
- 0:28.10 bis 0:28.45: Die neun Flugzeuge werden aus dem Nichts sichtbar. Besser fliegen sie hinter den Tannenspitzen hervor (`lib/hook_stack.mjs:175, 187`).
- 0:22.5 bis 0:23.1: Drinnen ist sonniger Morgen, draußen Sternennacht. Das Licht im Fenster könnte beim Hinausfliegen zu Lampenlicht werden (`lib/hook_stack.mjs:92–96`).
- 0:02.63 bis 0:02.83: Du wächst von den Füßen her, kurz steht ein halber Mensch im Bild. Besser aus dem Dunkel hell werden (`lib/hook_year.mjs:222–230`).
- 0:24 und 0:35: Dein Haus steht erst allein zwischen Hügeln, dann mitten in der Stadt. Die Lichter der Stadt gleich hinter den Hügel legen (`lib/hook_stack.mjs:50–56`).
- 0:29 bis 0:31: Die Wolken lesen sich als Seifenblasen, denn jede Kuppe ist ein ganzer Kreis mit eigenem Licht (`lib/sky.mjs:58–60`).
- 0:02.4 bis 0:07.4: Ring mit Zeichen, blauer Schimmer und ein kleiner Mensch davor erinnern Männer um die 40 an Stargate. Kein Regelbruch, nur gut zu wissen.
- Motivliste: Winterrad bei #123 nachtragen.

### Bleibt so
- 0:02.4 bis 0:07.4: das Leitbild. Genau zehn Reifen, nachgezählt. 2027, TEN YEARS und IN ONE landen auf ihr Wort.
- 0:12.0 bis 0:13.2: Kranz, Nabe, Kühlergrill. Der beste Übergang des Hooks.
- 0:13.2 bis 0:16.1: das verschneite Auto, der Wischer deckt die beiden auf, JANUARY leuchtet auf sein Wort, Kennzeichen 2027.
- 0:21.3: die Falten der Decke in ihrem Griff, der Ranzen mit der 1.
- 0:23.9 und 0:25.2: die 10 und 1 YEAR FOR YOU landen genau auf ihr Wort, der Ring wird im Fallen golden.
- 0:26.5 bis 0:27.1: das Abtauchen unter den Ringstapel, danach die 9 im Brunnen.
- 0:30.5: die zwölf großen Fenster, du sitzt im letzten.
- 0:35.1 bis 0:36.1: die Stadt von oben. Das schönste Bild des Hooks, und der Flügel gibt ihm den Maßstab.
- 0:37.7 bis 0:40.0: der Tower, CLEARED, TO, LAND auf der Stimme, dann springen die Lampen an.
- 0:40.2 bis 0:41.9: ein Zug am Tower vorbei in die Draufsicht, das Dach öffnet sich.
- 0:44.6 bis 0:46.1: die angeschnallte Ampulle, MADE FOR one PERSON.
- 0:47.7 bis 0:50.8: DONE in Cyan, OURS flackert zweimal, MISSING. Sofort klar. Schön auch, dass die Tafel aus H.16 schon ab 0:47.4 winzig am Rand steht.
- 0:55.0 bis 0:55.7: Der Spalt im Kupfer wird der Schlitz des Kastens.
- 0:57.9 und 0:59.1: Die Scheiben glimmen auf „machines“ auf, COMPLAINTS erscheint auf „complain“.

### Tempo
Maßstab: 0,8 s zum Lesen nach jeder Landung. Insgesamt ist der Hook nicht zu schnell. Zu eilig sind genau zwei Stellen, die ersten beiden der Liste unten.

| Landung | freie Lesezeit | Urteil |
|---|---|---|
| 2027 · TEN YEARS · IN ONE | 0,8 s und mehr | reicht |
| GET SOME SLEEP | 2,4 s | reicht |
| JANUARY | ab 0:13.4 gedimmt zu lesen, leuchtet auf sein Wort | reicht |
| APRIL · JULY · OCTOBER | 0,1 s · 0,07 s · 0,1 s | viel zu kurz |
| DECEMBER | 1,3 s | reicht |
| 10 · 9 und 1 · 9 im Brunnen | 0,96 s · 1,27 s · 0,93 s | reicht |
| Flugzeuge auf den Ringen | 0,75 s | knapp |
| Stadt im Fenster | 1,7 s | reicht |
| CLEARED TO LAND | 0,7 bis 0,8 s | knapp |
| SKIN CANCER | 0,37 s | zu kurz |
| MADE FOR one PERSON | 0,77 s | knapp |
| THE MACHINES DONE | 1,3 s | reicht |
| OURS MISSING | 0,74 s | knapp |
| BY JUNE 28 | 2,0 s | reicht |
| TOKYO | 1,9 s | reicht |
| COMPLAINTS | 0,4 s frei, dann fliegen Zettel davor | knapp |

**Am hektischsten:**
1. 0:16.1 bis 0:17.4, vier Jahreszeiten in 1,3 s.
2. 0:43.7 bis 0:45.1, SKIN CANCER 0,37 s und gleich der Sturz zur Ampulle.
3. 0:46.1 bis 0:47.9, von der Ampulle hinter das Flugzeug bis zum Schild DONE. Weiter Weg in 1,8 s, aber eine einzige Bewegung. Das darf bleiben.

**Zu lang gleich:** 0:56.9 bis 0:58.8 das Büro · 0:42.3 bis 0:43.7 das Flugzeug von oben, nur Wörter kommen dazu · 0:52.0 bis 0:53.7 der Schalter vor dem YES.

### Satz für Satz
| Zeile | Satz | was das Bild ohne Ton sagt | Urteil |
|---|---|---|---|
| H.01 | Get some sleep. | Einer schläft in der Nacht. | Stimmt. Lampe falsch gezeichnet (Muss 2). |
| H.02 | Artificial intelligence in twenty twenty-seven is going to feel like ten years packed into one. | 2027: Zehn Jahre stecken in einem. | Trifft genau. Vorher fast schwarz (Muss 3). |
| H.03 | That advice came just before Christmas, from one of the people behind these machines. | Zu Weihnachten hängt jemand an die riesige Maschine: Schlaf mal. | Satz stimmt, Bild gehört #123 (Muss 1). |
| H.04 | If he's right, that's like dropping your first grader off at school in January, and in December she drives herself there. | Von Januar bis Dezember 2027 wird das Kind vor der Schule vom Beifahrer zum Fahrer. | Idee stark. Zu schnell, und das Kind ist kein Mädchen (Muss 4, 5). |
| H.05 | So you sleep, you wake up, but she's still in first grade. | Morgens zieht das Schulkind dem Vater die Decke weg. | Stimmt. Übergang und Arme schwach (Muss 6, 7). |
| H.06 | The machines get ten years. | Für die Maschinen sind es zehn Jahre. | Stimmt, aber nur neun Ringe zu sehen (Muss 8). |
| H.07 | You get one. | Für dich ist es ein Jahr. | Stimmt. Das Etikett unter der 9 widerspricht (Muss 8). |
| H.08 | Where do the other nine go? | Neun Ringe hängen über dir. | Trifft genau. |
| H.09 | They're circling. | Auf jedem Ring kreist ein Flugzeug, eine Warteschleife. | Trifft genau. |
| H.10 | Like your flight home at night. | In einem davon sitzt du. | Stimmt. Flugzeug schwach gezeichnet (Muss 9). |
| H.11 | You can see the lights of your own city, but the plane keeps turning, waiting for three words from the tower. | Du siehst dein Haus, kommst aber nicht hinunter. Da sind eine Landebahn und ein Tower. | Stimmt und ist schön. Keil, Geist, Quadrate (Muss 10, 11, 12). |
| H.12 | Cleared to land. | Jemand gibt die Landung frei. | Trifft genau. |
| H.13 | One of those planes is carrying a vaccine against skin cancer, made for one person at a time. | An Bord ist nur eine Impfung gegen Hautkrebs, gemacht für einen Menschen. | Trifft genau. SKIN CANCER zu kurz (Muss 13). |
| H.14 | The machines have done their part. | Die Seite der Maschinen ist fertig, das Flugzeug muss durchstarten. | Trifft genau. |
| H.15 | Ours is still missing. | Unsere Seite fehlt. | Trifft genau. |
| H.16 | By June twenty-eighth, somebody is supposed to say yes or no. | Bis zum 28. Juni entscheidet jemand Ja oder Nein. | Stimmt. Mann ohne Schatten (Muss 14). |
| H.17 | Meanwhile, in an office in Tokyo, the machines have started to complain. | In einem Büro in Tokio sitzen Maschinen statt Menschen, der Beschwerdekasten läuft über. | Trifft genau und ist witzig. Wort verdeckt (Muss 15). |

**Stand nach Runde 1:** nicht frei. Offen sind 15 Muss-Punkte. H.03 braucht ein neues Bild, H.01, H.04 und der Weg durch das Fenster (H.11) einen Umbau, der Rest sind einzelne Korrekturen.

## Hook, nach Runde 1 eingearbeitet

Alle 15 Muss-Punkte, danach neu gemessen (0:00 bis 1:01): `pruefen.mjs` in Ordnung, `pruefen.py` 0 Sprünge, 0 Blitze, 0 harte Schnitte, Bewegung 1,37 (Spitzen 7,42), Stillstand 0,44 %. Benotet ist diese Fassung noch nicht.

| Punkt | jetzt |
|---|---|
| 1 | Kranz und Maschine ganz nah über deine Schulter, der Mann in Petrol beugt sich von hinten herum und hängt den Anhänger an |
| 2, 3 | Lampe mit Stoffschirm genau in der Mitte ihres Lichtkreises. Der Reif bleibt offen, durch ihn sieht man schon den Horizont mit der kleinen Scheibe |
| 4, 5 | zwei Wischer schieben ganze Jahreszeiten aus dem Bild: Januar, Sommer, Dezember. Mädchen mit Pony, Zöpfen und hellblauen Bändern |
| 6, 7 | Die Sonne steht als Scheibe hinter dem geschlossenen Vorhang, der auf „wake up“ aufgeht. Du streckst dich als eine Gestalt, Schatten lang über die Dielen |
| 8 | Augenhöhe zwischen zwei Ringen, zehn sind zählbar. Das Etikett geht mit dem einen Ring |
| 9, 10 | Flügelwurzel und Arm des Triebwerks, Abendlicht bis hinter die Wolken. Was neben der Linse liegt, blendet vorher aus |
| 11, 12 | Du bleibst undurchsichtig, die Kamera fährt an deiner Schulter vorbei ins Glas. Laternen mit rundem Schein |
| 13 | AGAINST, SKIN und CANCER stehen untereinander, die Fahrt beginnt später |
| 14 | Der Mann steht auf Stufen, sein Schatten fällt wie der der Tafel. Der Hebel schwingt sichtbar |
| 15 | Ein erster Zettel allein, alle weiteren fallen neben oder in den Kasten, vor dem Wort fliegt keiner |

Von der Kann-Liste dazu: Lampen links von Anfang an cyan, Stadt dreht schneller, Zettel schon bei „the machines“, Flugzeuge kommen hinter den Tannen hervor, Winterrad steht in der Motivliste bei #123.

## Hook, Runde 2

Neuer Kritiker, geprüft 0:00 bis 1:01. Alle 15 Punkte aus Runde 1 sind behoben. Die Noten gelten für den Stand vor seinen eigenen Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 9 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8,5 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8 |
| Abwechslung | 9 |
| **Gesamt** | **8** |

Es trägt: eine einzige Erzählung vom Bett über den Jahresring bis zur Warteschleife, fast jeder Satz ist ohne Ton lesbar, und die Übergänge gehen durch Dinge statt durch Blenden.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · H.17 → 1.01 | 210 kleine helle Blätter taumelten einzeln und blitzten (BLITZ auf 22 % des Bildes) | rund hundert große Blätter gleiten gemeinsam, im Schatten dunkler |
| 2 · H.12 | LAND stand nur 0,6 s, dann stürzte die Kamera | steht 0,8 s frei, längerer und weicherer Bogen |
| 3 · H.04 | der Sommer stand nur 0,5 s | erster Wischer früher, zweiter genau auf „December“ |
| 4 · H.16 | NO leuchtete nur 0,25 s | Fahrt in den Spalt beginnt später |
| 5 · H.02 | harte Schnittkante quer durch alle zehn Reife, ausgefranste Bogenenden | Licht läuft auf jedem Reif weich aus |
| 6 · H.13 | die Klappenlinie strich VACCINE und CANCER durch | Wörter stehen zwischen Vorderkante und Klappenlinie |

Von den Kann-Punkten dazu: Schlag auf „one“ (Welle aus Licht durch alle zehn Reife), Hände am Anhänger, Bettfront im Gegenlicht dunkel.
**Bleibt so:** H.01 erstes Bild und Kippen · H.02 als Leitbild · H.04 Kranz wird Kühler, Wischer als Zeiger · H.05 → H.06 · H.07 bis H.11 · H.13 Ampulle · H.14 · H.16 → H.17.

## Station 1, Runde 1

Geprüft 1:01 bis 3:42, Zeilen 1.01 bis 1.40 mit C1. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

Es trägt: Einfälle, die es so noch nicht gab (Kartenkreise, Drachen wird Segel, Fragezeichen wird Ton, Preis wird Triebwerk). Unter der 8 hielten die Station zwei Wow-Bilder, das falsche Licht der Küche und ein Stich, der erst kam, als der Finger schon weg war.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · 1.21 | neun Sekunden flaches Violett, der Schatten des Banners war nicht als Schatten zu lesen, du nur 40 px groß | Schatten geschnitten wie das Tuch, davor und dahinter Sonne, erste Reihe groß im Vordergrund |
| 2 · 1.28 | der Wächter lag wie ein Brett auf dem Stuhl, das Bein kam aus dem Bauch | runder Rücken, Kopf auf den verschränkten Armen, Mütze rutscht |
| 3 · 1.13 | der Funke kam erst, als der Finger weg war, danach stand die Hand 1,5 s still | Stich genau auf der Berührung, dann zuckt die Hand zurück und schüttelt sich |
| 4 · 1.14 bis 1.16 | die Sonne stand im Fenster, ihr Lichtfleck aber auf derselben Wand | Licht fällt zu uns, auf Boden und Tischtuch |
| 5 · 1.37 | Körper verschwanden im Dunkeln, Hände und Schöße blieben hell stehen | wer fern sitzt, wird als Ganzes dunkler |
| 6 · 1.07 | stand nur 1,2 s frei | über 1,5 s |
| 7 · 1.06 → 1.07 | der alte Tisch stand vier Bilder lang halb durchsichtig hinter dem neuen | er verschwindet erst ganz im Nebel |
| 8 · 1.11 | vier helle Striche schwebten im Glas (Rahen ohne Mast) | der umgelegte Mast ist ganz zu sehen |
| 9 · 1.20 | A MORNING und A WORK WEEK so weit gesperrt, dass die Wörter zerfielen | normal gesetzt, der Rest des Tuchs zeigt die Zeit |

Alle elf Kann-Punkte sind bearbeitet, Einzelheiten stehen in den Bildtexten von shots.md.
**Bleibt so:** 1.01 HIS LIVING · 1.03 bis 1.06 · 1.08 bis 1.10 · 1.12 · 1.15 und 1.16 „same“ · 1.17 bis 1.19 · 1.22 bis 1.27 · 1.27 → 1.28 · 1.29 · 1.30 · 1.32 · 1.34 · 1.36 · 1.38 bis 1.40.

## Station 3, Runde 1

Geprüft 6:23 bis 9:42, Zeilen 3.01 bis 3.53. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7 |
| Übergänge | 7,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7** |

Es trägt: Fast jeder Satz hat ein eigenes Bild, das man ohne Ton versteht, und die Verwandlungen kommen aus der Sache. Unter der 8 hielten die Station Menschen und Licht: Arme wie Schläuche und Hände wie Kartoffeln in fünf Szenen, milchige Strecken und fast stehende Bilder direkt nach und direkt vor der Werbung.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · 3.13 → 3.14 | der Lichtkegel öffnete sich weiter als 180°, neun Bilder lang stand ein Keil mit dem alten Bild oben | klappt auf wie ein Fächer, das Flugzeug zieht hinaus und nimmt das Licht mit |
| 2 · 3.02 | nach der Werbung 4,3 s fast still, dunkel auf dunkel, Schrift lange vor ihrem Wort | Scheinwerfer geht mit dem Stück mit, Frau weist es mit beiden Armen ein, Schrift auf ihr Wort |
| 3 · 3.10 und 3.12 | Oberarme wie Kissen, das Schulterzucken war nicht zu lesen | Arme aus zwei Stücken mit Ellbogen, beide Schultern, Kopfschütteln |
| 4 · 3.19 | der Arm lag wie ein Schal über der Brust | holt aus wie beim Krocket, beide Hände am Stiel |
| 5 · 3.32 | Hände wie Kartoffeln mit Daumen, ohne Arm | Manschette, Ärmel, Finger, die das Ding halten |
| 6 · 3.42 | kein Klopfen, kein Lachen zu sehen | Kopf zurück, Hand auf dem Bauch, drei Schläge auf die Haube |
| 7 · 3.50 | Hosenbeine durchsichtig | deckend, eine Hand tastet über die Scheiben |
| 8 · 3.53 | 5,4 s fast ein Standbild, dann Werbung | Schild geht hoch, Kamera fährt auf die leere Linie zu |
| 9 · 3.29 | vier Dinge gleichzeitig, Kugeln quer durch die Überschrift | eins nach dem anderen |
| 10 · 3.08 | zwei leuchtende Balken schwebten im Nichts wie eine Benutzeroberfläche | Stahlregal mit Spielkarten oben und Bolzen unten |
| 11 · 3.09, 3.27 | standen nur 1,0 s frei | über 1,5 s |
| 12 · 3.36 | ein Griff lag quer über einem Gesicht, beide Gesichter vom Rand halbiert | beide ganz und frei hinter dem Tisch |
| 13 · 3.37 | NO HUMAN HELP stand als Schattenschrift da, bevor es gesagt wurde | jedes Wort erst, wenn es gesagt wird |
| 14 · 7:44 bis 8:31, 9:07 bis 9:35 | milchig: helle Flächen ohne tiefe Schatten | dunkle, farbige Wände und Böden, ein klares Licht je Bild |

Elf von zwölf Kann-Punkten sind erledigt. Offen mit Absicht: In 3.28 haben die Schatten der Buchstaben am Glas keine Buchstaben (sie stünden dort auf dem Kopf), und BOSS steht in 3.23 zweimal (Schild = Platz, Anhänger = Name).
**Bleibt so:** 3.01 · 3.03 (Wow) · 3.04 bis 3.07 · 3.10 → 3.11 · 3.13 bis 3.18 · Tower als Schlagturm · 3.21 · 3.24 bis 3.26 · 3.28 · 3.30 · 3.33 → 3.34 · 3.35 · 3.39 · 3.43 bis 3.45 · 3.47 → 3.49 · 3.50 → 3.52.

**Stand nach dieser Runde:** alle 29 Muss-Punkte behoben, jede geänderte Stelle Bild für Bild angesehen (Hauptsitzung, 25.12.). `pruefen.mjs` in Ordnung, `pruefen.py` keine Sprünge, keine Blitze, keine harten Schnitte. Hook und Station 1: Bewegung 1,31 (Spitzen 5,80), Stillstand 0,71 %, Helligkeit 89. Station 3: 0,98 (6,78), 0,70 %, Helligkeit 97. Noch nicht neu benotet.

## Station 2, Runde 1

Geprüft 3:41 bis 6:23, Zeilen 2.01 bis 2.43 mit C2 und C3. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7 |
| Eigene Motive | 7 |
| Bewegung und Kamera | 7 |
| Übergänge | 6 |
| Abwechslung | 8 |
| **Gesamt** | **6,5** |

Es tragen die eigenen Einfälle: das Schiffstau, die überwachsene Lampenreihe, das X, das zum Schatten wird, die Schirme von oben, die zwei Ringe, das leere Fach STARS. Unter der 8 hielten die Station Dr. Weber (dreimal falsch gezeigt), sein zu kleiner Wow-Moment, das unsaubere erste Bild nach der Werbung und neun Übergänge mit demselben Trick: ein Ding bleibt, alles andere fällt in Schwarz.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · 2.01 | Ringe aus der Nähe kaputt gezeichnet, unten leer | Flug am Tower hinauf in neun saubere Ringe über dem Abendland |
| 2 · 2.02 | eine Lupe verdeckte den Fleck, dazu abgenutzt | Lichtkreis direkt auf der Haut, darin die Buchstaben, dann zurück zum ganzen Menschen |
| 3 · 2.03 | Band zerschnitten, Glas auf leerem Blau | Band läuft sauber ums Glas, beleuchteter Boden |
| 4 · 2.04 | Hand griff daneben | sie kommt bis dicht vor den Griff |
| 5 · 2.06 | AGO stand nur 0,4 s frei | knapp 0,9 s |
| 6 · 2.08 | Scheinwerfer leuchteten nach oben, ALL AT ONCE stand 0,55 s | Licht zu uns und zum Boden, Schrift 0,8 s |
| 7 · 2.10 | Finger steckten in der Birne | die Birne liegt in den Fingern |
| 8, 10, 11 · 2.11, 2.13, 2.14 | Dr. Weber von vorn ohne Kopf, leerer Stuhl, Schaufensterpuppe | nur noch von hinten: über seine Schulter auf den Monitor, Monitor und Lampe gehen aus, am Fenster zieht er den Kittel über das Patientenhemd |
| 9 · 2.12, 2.36 | Beschriftung der echten Clips lag auf den Gesichtern | die Schilder stehen je Clip dort, wo Platz ist (`film.mjs`, auch bei C4) |
| 12 · 2.15 | er glitt und wurde durchsichtig | er geht ruhig und steht dann still vor der Sonne |
| 13 · 2.17 (Wow) | Lampenreihe zu klein, schon vor „yes“ fertig | die Kamera steigt über die Reihe, Lampe um Lampe bis zum Horizont |
| 14 · 2.18 | die Kiste verschwand in einem Bild | sie bleibt stehen |
| 15 · 2.26 | der Arm erschien in einem Bild | er wächst aus der Hocke heraus |
| 16 · 2.18 → 2.19 | Fuß und Tower halb durchsichtig | dichtes Gras schließt sich ganz und geht wieder auf |
| 17 · 2.23 (Wow) | acht Lampen neben 9 DAYS LATER | alle neun |
| 18 · 2.37 | alles gleich klein, Tuch wie ein Weihnachtsbaum | große leere Liege, dann großes Mikroskop, beide Lichter gehen aus |
| 19 · 2.38 | Papier fiel alle 0,13 s, Stempel obenauf | vier schwere Packen, der Schatten wächst ruhig |
| 20 · 2.39 → 2.40 | Blatt fiel durchs Dach, Haus im Schnitt | es segelt über die Tischkante auf den Stapel |
| 21 · 2.40 → 2.41 | Flugzeug klein von der Seite | Anflug von schräg vorn unten, der Ring läuft groß durchs Bild |
| 22 · neun Übergänge | alles außer einem Ding fiel in Schwarz | acht sind neu: Die alte Welt bleibt stehen, bis die neue da ist. 2.42 → 2.43 bleibt dunkel, so steht es im Bewegungsplan |

Neun Kann-Punkte sind mit erledigt. Offen: die Zeichenzeit der neuen Übergänge, ein schmaler Bandstreifen bei 229,8 s in einem Bild.
**Bleibt so:** 2.03 Leuchtturm · 2.04 Wandschrank · 2.07 Tau · 2.09 · 2.10 Birne vor der Sonne · 2.16 der eine Tag · 2.18 Schalter · 2.19 Tritt · 2.20 bis 2.30 im Kern · 2.32 bis 2.35 · 2.36 → 2.37 · 2.38 Hochhausschatten · 2.39 zwei Ringe · 2.40 Tisch · 2.41 und 2.42 Halterung · 2.43 Fach STARS.

## Station 4, Runde 1

Geprüft 9:40 bis 12:50, Zeilen 4.01 bis 4.51 mit C6. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 7,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 8 |
| Abwechslung | 8 |
| **Gesamt** | **7,5** |

Es tragen die lange Fahrt durch alle Zeiten, der Garten, der SLOW schreibt, die Wartenden vor der Flugzeugschlange, das Karussell und die Schattenprofile. Unter der 8 hielten die Station zwölf Sekunden mit fünf Papierpuppen nebeneinander, das verstopfte Loch in der Wand und Hecken, die im Wow-Moment wie gerechnete Buchstaben aussahen.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · 4.33 bis 4.36 | fünf gleich große Figuren nebeneinander, 12 s derselbe Ausschnitt | die Kette kommt aus der Tiefe bis ganz nach vorn, die Sonne geht mit, die Frau im Kittel steht groß vor dem X |
| 2 · 4.17 | eine Flugzeugnase steckte im Loch | das Loch ist voller Abendlicht, ein heller Mensch liegt auf dem Boden |
| 3 · 4.18 | NEEDED FOR: und SAYING YES klebten aneinander | mit Luft dazwischen |
| 4 · 4.25, 4.26 (Wow) | Hecken und Beet wie gerechnete Schrift | Laubkissen mit ausgefranster Kante, Beete aus einzelnen Blüten |
| 5 · 4.11 | die Frage schien von der Maschine zu kommen | NOVEMBER reißt ab, der kleine Mensch wirft eine Papierrolle hinauf |
| 6 · 4.02 | Röhren statt Arme | Ellbogen außen, der Strauß fällt in die Hände |
| 7 · 4.27 | Tasse unsichtbar, Kärtchen an der Ente | blaue Tasse, richtiger Flügelspiegel |
| 8 · 4.22 | die Kinderhand war kaum zu finden | sie hängt hell und allein im Mondlicht, deine Hand kommt hoch und nimmt sie |
| 9 · 4.21 → 4.22 | 0,7 s gelber Klumpen auf Schwarz | die goldene Tischkante zieht das Kinderzimmer wie ein Rollo herunter |
| 10 · 4.13 → 4.14 | fünf einfarbige Bilder | die Mappe trägt das Bild des Felsens |
| 11 · 4.05 | Schuhregal flach von vorn | schräg und tief im Lampenlicht, dicke Holzbuchstaben |
| 12 · 4.38 | lose Oberarme | Schultern, die sich zum Zucken heben |

Vier von fünf Kann-Punkten sind erledigt, 4.49 bleibt kurz, weil der Satz so kurz ist. Dazu zwei Fehler, die kein Werkzeug meldet: ein zitternder Manschettenrand in 4.22 und 4.23 und blinkende Schlitze in den Hecken.
**Bleibt so:** 4.01 · 4.04 · Flug in 4.05 · 4.06 bis 4.10 · 4.12 bis 4.16 · 4.19 bis 4.21 · 4.28, 4.29 · 4.31, 4.32 · 4.37 · 4.39 bis 4.49 · 4.51.

**Stand nach dieser Runde:** alle 34 Muss-Punkte behoben, jede geänderte Stelle mit zehn Bildern je Sekunde angesehen (Hauptsitzung, 26.12.). `pruefen.mjs` in Ordnung, `pruefen.py` keine Blitze, keine harten Schnitte. Station 2: Bewegung 1,22 (Spitzen 5,07), Stillstand 0,91 %, Helligkeit 88,7 ohne die Clips. Station 4: 1,61 (5,89), 0,84 %, 88,6. Noch nicht neu benotet.

## Station 5, Runde 1

Geprüft 12:50 bis 15:14, Zeilen 5.01 bis 5.37 mit C7 und C8. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 8 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8 |
| Eigene Motive | 9 |
| Bewegung und Kamera | 7,5 |
| Übergänge | 6,5 |
| Abwechslung | 8,5 |
| **Gesamt** | **7,5** |

Es tragen die Landung, das Flugzeug auf Beinen, die Eltern in der Kanzel und der Neubau, der der Tower ist, für den Kritiker die stärkste Kette des Films. Unter der 8 hielten die Station neun Übergänge mit derselben weichen Scheibe, ein Vater, der dem Kind scheinbar den Rücken zudreht, und zwei zu schnelle Fahrten.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · 5.15 → 5.16 | Geist des Läufers, das Ei als zweites Fenster im Tower | Schwenk am Ende der Tribüne vorbei, Wimpel und Ziellinie, dahinter das Flugfeld |
| 2 · 5.31 → 5.32 | zwei Blasen, die Mutter auf den Beinen des Trainers | zwischen zwei Häuser zurück, wo der Trainer stand, steht die Mutter, Buschreihen decken das Spielfeld zu |
| 3 · 5.24 → 5.25 | eine Blase vom Rand frisst das YES | Gang am Schalter und am Wandende vorbei, dahinter der Morgen und sein Beutel |
| 4 · 5.22 → 5.23 | violetter Ball im Haar der echten Mutter | zwei Fensterflügel gleiten mit dem echten Bild auseinander, die Teilung geht durch niemanden |
| 5 · 5.26 bis 5.29 | Hinterkopf und Nacken, als kehre der Vater dem Kind den Rücken zu | er schaut im Profil auf das Trikot hinunter |
| 6 · 5.27 | die Blase wurde ein grüner Lappen | erst Hemd, dann Grün, dann die 1 |
| 7 · 5.36 | der ganze Bau stand 0,3 s | er ruht eine halbe Sekunde, dann kippt der Blick. Beide Häuser verlassen das Bild jetzt oben, statt zu verschwinden |
| 8 · 5.08 | der Flug an der Ventilwand flimmerte | die Bürowand geht hinter einem Pfosten weiter, nur der Schein der Ampulle macht Licht, halber Weg |
| 9 · 5.20 | Ärztin und Mutter wurden ein Körper mit zwei Köpfen | die Ärztin geht nach links hinaus |
| 10 · 5.06 | Frau vor einer Leuchtröhre, die E-Mail fehlte | ein Briefumschlag aus Licht, den der Cursor beim Schreiben in Zeilen verwandelt |
| 11 · 5.31 | durchsichtiger Rohrmonteur | scharfe Lichtkante |
| 12 · 5.32 | Kyle wirkte barfuß | Arbeitsstiefel |

Dazu alle Kann-Punkte bis auf einen: Milchglas wird Scheibe für Scheibe klar (5.16 → 5.17), das Kabinenlicht geht aus und das Mützchen ist ein Ei (5.14 → 5.15), Läuferarm und Publikum (5.15), Arm in der Tüte (5.04), Kante am Rohr (5.29 → 5.30).
**Bleibt so:** 5.01 bis 5.05 · 5.07 · 5.09 bis 5.14 · 5.17 bis 5.19 · 5.24 · 5.25 · 5.26 mit den Kringeln · die Pointe mit den zwei Trikots · 5.30 · 5.33 bis 5.35 · 5.36 von oben · 5.37.
**Hektischste Stellen jetzt:** 839,3 · 844,6 · 879,1 s.

## Schluss, Runde 1

Geprüft 15:14 bis 17:36, Zeilen S.01 bis S.38 und Abspann. Noten vor den Korrekturen.

| | Note |
|---|---|
| Bild zeigt den Satz | 8,5 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 7,5 |
| Eigene Motive | 8,5 |
| Bewegung und Kamera | 8 |
| Übergänge | 6,5 |
| Abwechslung | 8 |
| **Gesamt** | **7,5** |

Es tragen der Küchentisch mit den kreisenden Fliegern, die Lampen von zu Hause, der Silvester-Lichterbaum, das Zimmer von Jack Clark, KJ vor der Sonne und das Bett in der Mitte der zehn Ringe. Unter der 8 hielten den Schluss zehn von achtzehn Übergängen als weiche Kreisblende und das letzte Bild, in dem es Morgen wird, ohne dass davon Licht auf Bett, Beton und Flugzeuge fällt.

| Muss | was störte | jetzt |
|---|---|---|
| 1 · S.38 mit Abspann | kein Licht, Flugzeuge ohne Räder und Schatten, kein Schlusspunkt | genau am Ende der Bahn geht die Sonne auf, das neunte Flugzeug kommt aus ihr, ihr Licht läuft die Bahn herunter und löscht Paar für Paar die Lampen, nur die an deinem Bett bleiben an |
| 2 · S.11 → S.12 | zwei Häuser halb durchsichtig übereinander | eine Fahrt mit dem Blatt vom Ring hinunter in deinen Garten |
| 3 · S.15 → S.16 | halbes Wort SUB in der Kreisblende | dein Finger geht am Wandende vorbei ins dunkle Zimmer und drückt den Lampenschalter |
| 4 · S.05 → S.06 | Kreisblende um den Hörer | die Kamera geht zurück, bis die Praxis ein helles Fenster ist, der Hörer landet in deiner Hand |
| 5 · S.03 → S.04 | Kopf des Vaters durchsichtig über dem Bus | die Falttür geht zu, der Bus fährt an seinem Fenster vorbei |
| 6 · S.02 → S.03 | wieder derselbe Kreis | Buntstiftstriche machen den gemalten Bus zum echten |
| 7 · S.13 | SUPERINTELLIGENCE sah aus wie eine Glühbirne | genau von vorn, über unsere Köpfe herein, breiter als das Bild |
| 8 · S.10 | WHAT ARE YOU WAITING FOR? stand 0,33 s | 0,8 s, erst dann steigt die Kamera |

Vier Kann-Punkte sind erledigt: Schuhe und kahle Bäume vor dem Nachthimmel (S.21), Fenster in der Hauswand (S.04 → S.05), Buchstaben ohne Überdeckung und gemähte Streifen (S.09). Offen und klein: Du und Kyle von hinten ähnlich (S.07), S.16 nur 0,7 s, weil der Satz so kurz ist, ein Kinderkopf am Rand der Morgenblende (S.32 → S.33).
**Bleibt so:** S.01 · S.02 · S.04 mit der Schachtel · S.06 · S.09 → S.10 · S.11 · S.12 · S.12 → S.13 · FOR EVERYBODY · S.16 bis S.18 · SOON und WAITLIST · S.21 bis S.31 · S.33 bis S.37 · der Rhythmus der neun Landungen · die 27.
**Hektischste Stellen jetzt:** 966,9 bis 971,9 (vier neue Dinge in 5 s, der Text verlangt es) · 956,9 bis 957,8 s.

**Stand nach dieser Runde:** alle 20 Muss-Punkte behoben, jede geänderte Stelle Bild für Bild angesehen (Hauptsitzung, 27.12.). `pruefen.mjs` in Ordnung, `pruefen.py` keine Blitze, keine harten Schnitte außerhalb der Clips und der Werbung. Schluss: Bewegung 0,92 (Spitzen 5,55), Stillstand 0,24 %, Helligkeit 81,1. Noch nicht neu benotet.

# Zweite Benotung aller übrigen Teile, 27.12.2026

Sechs neue Kritiker, jeder nur für einen Teil und ohne die alten Noten zu kennen (`auftraege/zweite-benotung.md`). Die Noten standen fest, bevor sie die frühere Runde gelesen und etwas geändert haben. Der Hook hatte seine 8 schon.

| | Station 1 | Station 2 | Station 3 | Station 4 | Station 5 | Schluss |
|---|---|---|---|---|---|---|
| Bild zeigt den Satz | 9 | 9 | 9 | 9 | 9 | 9 |
| Stil: Licht, Schatten, Form, Maßstab, Tiefe | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 |
| Eigene Motive | 9 | 9 | 9 | 9 | 9 | 9 |
| Bewegung und Kamera | 8,5 | 8 | 8 | 8 | 8 | 8,5 |
| Übergänge | 9 | 8,5 | 8,5 | 8 | 8 | 8 |
| Abwechslung | 9 | 9 | 9 | 9 | 8,5 | 9 |
| **Gesamt** | **8,5** | **8** | **8,5** | **8** | **8** | **8,5** |
| Muss-Punkte der ersten Runde noch offen | 0 von 9 | 0 von 22 | 0 von 14 | 0 von 12 | 0 von 12 | 0 von 8 |

| Muss, alle behoben | was störte | jetzt |
|---|---|---|
| 1.06 | die Karten schwebten über der Faust, und es waren fünf statt zwei | König Herz und König Pik stecken in der Faust, dieselben zwei stehen an der Wand |
| 2.19 | die Oberkante des Mantels kam als gerader Schnitt ins Bild, der Oberschenkel stand davor | der Mantel liegt über dem Bein und reicht über den Bildrand |
| 2.39 → 2.40 | der Aufdruck des Blatts wechselte in zwei Bildern | dasselbe Blatt löst sich, der Aufdruck deiner Papiere kommt erst im Flug |
| 4.50 | unter der Wolke hing ein hartes graues Trapez statt eines Strahls | die Wolke glüht, der Strahl kommt weich aus ihr heraus |
| 4.26 | die 7 von 2027 kippte und las sich wie eine 1 | die Beete fächern sich auf, jede Ziffer steht aufrecht |
| 4.33 | ein Halm machte aus „+ 1 DAY“ ein „÷ 1 DAY“ | der Halm ist weg |
| 5.27 | fünf Dinge in einer Dreiviertelsekunde, der Vater kniete mit einem Ruck | Hemd, Grün und die 1 nacheinander, er kniet sich in Ruhe hin |
| S.06 → S.07 | ein Kupferpfosten deckte fünf Bilder lang fast das ganze Bild | so breit wie das halbe Bild, links noch die Hand, rechts schon die Kanzel |
| Lesezeit: 2.18, 2.30, 2.32, 2.40, 4.26, 4.40, 4.41, 5.03, S.09, S.10, S.13, S.15, S.35 | dreizehn Texte standen 0,5 bis 0,75 s ganz da | alle 0,8 bis 0,95 s |

Dazu 3.02 (2027 stand matt in der Bildecke, jetzt leuchtet es am Kranbalken) und die Haarfarbe von Kyle, jetzt rötlich wie in den echten Aufnahmen daneben.
Offen und klein, bleibt so: READY?, 1 OF 20 und SECONDS in Station 4 stehen 0,67 bis 0,73 s, weil sie mit der Stimme kommen · 4.17 Scheiben im Loch sehr dunkel · 4.48 → 4.49 kurz fast schwarz · 1.37 das S von „subsequently“ links angeschnitten · beim Rohr von 5.30 steht Kyle sechs Bilder lang doppelt da.
Alle Teile haben jetzt eine Liste ihrer schnellen Stellen (`lib/*_quick.mjs`), der Endrender gibt ihnen Bewegungsunschärfe.

Motion-Kritik ✓ – frei zum Render
