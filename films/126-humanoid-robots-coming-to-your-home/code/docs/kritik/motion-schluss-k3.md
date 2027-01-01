# Schlusskritik K3 · Film #126 · 8:05,2 bis 12:33,4 (s3 und s4a, 3.01 bis 4.47, Clips C3 und C2)

Kritiker: claude-opus-5-6, frischer Kontext, nichts daran gebaut. Grundlage: `film1/master.mp4` (1080p, Untertitel, Ton), `film1/film.mp4`, `ton/tabelle.md`, `funde/`. Noten vergeben am 1.1.2027, bevor ein alter Bericht offen war.

## 1. Noten je Teil

| | s3 (485,2 bis 611,6) vorher | nachher | s4a (611,6 bis 753,4) vorher | nachher |
|---|---|---|---|---|
| Bild zeigt den Satz | 8,5 | 8,5 | 8,5 | 9,0 |
| Stil | 8,5 | 9,0 | 9,0 | 9,0 |
| Eigene Motive | 9,0 | 9,0 | 9,0 | 9,0 |
| Bewegung und Kamera | 7,5 | 8,5 | 8,5 | 9,0 |
| Übergänge | 9,0 | 9,0 | 9,5 | 9,5 |
| Abwechslung | 9,0 | 9,0 | 9,0 | 9,0 |
| **Gesamt** | **8,0** | **8,5** | **8,5** | **9,0** |

**Beide Teile sind nach dem Ausbessern frei** (kein offener Muss-Punkt). „Nachher" ist mein eigenes Urteil über meine eigenen Änderungen, kein fremder Blick. Was Bild und Ton angeht, bleiben 16 Geräusche neben ihrem Bild (Abschnitt 7), sie sind in den Noten nicht enthalten.

**Eigene Motive, vor den Referenzbildern (gegen `films/MOTIVE.md`):** Kein Bild steht bei einem anderen Film. Nächste Nachbarn: 4.31 bis 4.33 (Land zwischen zwei Händen) neben #117 „Hände als Hügel", dort sind Hände das Gelände, hier liegen sie auf dem Land; 3.14 bis 3.18 (Türwand) gehört laut Liste #126; 3.21 (Zettel mit Nadel) ist Handschrift des Kanals. Abzug je 1,0, weil Haustür und kleine Tür in beiden Teilen oft wiederkommen (festes Zeichen, gewollt).
**Stil, neben den Referenzbildern (21 Bilder je Teil daneben gelegt):** Licht aus einer Quelle, Kornschatten, Größenunterschiede, Tiefe: auf Höhe der Referenz. s4a hat dazu die hellen Winter-, Land- und Wasserbilder, die der Referenz fehlen.

## 2. Gesamteindruck
Fast jeder Satz hat ein eigenes, sofort lesbares Bild, und die Übergänge, in denen ein Ding zum nächsten wird, sind das Beste am ganzen Stück (4.25 bis 4.31, 4.34 bis 4.36, 4.43 bis 4.46). Was störte, waren keine schwachen Ideen, sondern einzelne Handwerksfehler: ein Haus, das in einem Bild verschwindet, eine Überschrift unter dem Untertitel, ein Rollstuhl, der über dich hinwegrollt.

## 3. Die fünf schwächsten Stellen (im Film, wie er war; alle fünf behoben)
1. **3.44/3.45 und 3.47 (600,93 und 605,67):** großes Haus verschwindet in einem Bild und springt wieder herein.
2. **3.11 (512,8 bis 515,0):** „13. HOW LONG WE KEEP IT" liegt genau unter dem Untertitel, Doppelschrift.
3. **4.24 (689,0 bis 689,9):** Brendas Rollstuhl rollt 0,8 s lang über „dich".
4. **3.37/3.38 (578,6 bis 584,8):** unlesbares blaues Dreieck auf der Brust der laufenden Puppe.
5. **4.12 (648,6 bis 649,1):** die fertige „27" steht nur 0,15 s; gleich dahinter 4.15, „WASH?" sprengt den kleinen Bildschirm.

Die schwächsten Stellen danach: Füße der gelben Figur im Untertitel (3.44, 599,5) · der Finger zeigt auf die kleine Tür, statt zu klopfen (4.10) · unterster Stern unter dem Untertitel (3.30).

## 4. Muss

| Zeile | Sekunden | was war | was jetzt | Datei |
|---|---|---|---|---|
| 3.44 bis 3.47 | 600,93 bis 601,37 und 605,43 bis 605,63 | Haus rechts unten (rund 450 mal 450 px) verschwand von einem Bild zum nächsten, 4,7 s später sprang es wieder herein. Ursache: es wurde nur gezeichnet, solange der Rasen im Bild war | es gleitet rechts unten aus dem Bild und kommt ebenso zurück. **Erledigt** | `lib/s3_parts.mjs`, `fullOfStrangers` |
| 3.11 | 511,5 bis 515,57 | Überschrift „13. HOW LONG WE KEEP IT" unter dem Untertitel „Next time, read that part first." | Absatz 13 und 14 sechs Zeilen kürzer und tiefer, unter dem Untertitel liegt leeres Papier. Absatz 1 bis 12, 15, 16 und „By booking, you agree." gleich. **Erledigt** | `lib/s3_parts.mjs`, `LAID`, `SHORTER` |
| 4.24 | 688,37 bis 690,73 | Rollstuhl rollt über die gelbe Figur, die erst danach zur Seite tritt | „du" trittst mit „robot" zur Seite und stehst, bevor der Rollstuhl deine Höhe erreicht (689,18). Rollstuhl, Schlange und Geräusch 691,16 unverändert. **Erledigt** | `lib/s4a_parts.mjs`, `doorFromAbove` (neue Angabe `aside`), `scenes/s4a.mjs`, `queueAt` |

**Offen: nichts.** Kein falscher Fakt im Bild: jede Zahl, jeder Name und jeder Ort meines Stücks gegen `film/skript/faktencheck.md` geprüft.

## 5. Kann

### Erledigt

| Zeile | Sekunden | was war | was jetzt | Datei |
|---|---|---|---|---|
| 3.01 bis 3.03 | 485,23 bis 498,03 | runde Baumkronen rechts gerade abgeschnitten | Bäume werden nach dem nächsten näheren Haus gezeichnet, Kronen rund | `s3_parts`, `hillStreet` |
| 3.07 | 503,7 bis 506,2 | Stiel der Zahnbürste vor dem Becher | steht im Becher | `s3_parts`, `smallHome` |
| 3.10/3.11 | 509,73 bis 515,57 | schräge Papierkanten mit 2-px-Treppen | glatte Kanten, Druck und Schatten gleich | `s3_parts`, `dispenser` |
| 3.35 | 571,57 bis 571,67 | Stiefel des Umrisses stand von einem Bild zum nächsten zwischen deinen Beinen | er wächst in vier Bildern heraus | `s3_parts`, `outlineGrows` |
| 3.36 | 575,37 bis 578,15 | HENRY EVANS füllte das Schild bis auf 6 px | rund 20 px Luft | `s3_parts`, `atTheFoot` |
| 3.37/3.38 | 578,45 bis 587,8 | blaues Dreieck auf der Brust der Puppe | Brusttür weg (der Riese, aus dem sie entsteht, hat auch keine), Kornschatten neben dem Arm | `s3_parts`, `leggedToy` |
| 3.41/3.42 | 592,2 bis 596,87 | Räder des Roboters im Untertitel, der sie nennt | das ganze Bild liegt 57 px höher, die Räder stehen frei über dem Untertitel | `s3_parts`, `BESIDE` |
| 3.41/3.42 | 593,9 bis 596,0 | dünne dunkle Linie quer über das Mondlicht am Boden, blinkt 14-mal in 1,8 s (bis 26 Stufen) | weg (bleibt unter dem Korn, 0-mal) | `lib/henry.mjs`, neue Angabe `evenMoon`, sonst unverändert |
| 3.45/3.46 | 600,9 bis 605,7 | helle Haarstriche zwischen den Fingern | geschlossener Rand | `s3_parts`, `glassRim` |
| 4.07 | 633,8 bis 636,4 | dünne graue Linie am linken Türrahmen, blinkt 15-mal in 2,5 s (bis 25 Stufen) | weg | `s4a_parts`, `entrance` |
| 4.08/4.09 | 636,53 bis 639,8 | helle Haarlinie über die ganze Bildbreite zwischen Plakat und Sims, blinkt (bis 50 Stufen) | weg | `s4a_parts`, `posterWall` |
| 4.11/4.12 | 642,4 bis 649,5 | dunkle Linie an der Decken- und Bodenkante der Rückwand, blinkt rund 30-mal in sieben Sekunden (bis 38 Stufen), auch an den Ecken | weg | `s4a_parts`, `planRoom` |
| 4.12 | 647,5 bis 648,93 | fertige „27" nur 0,15 s scharf | zählt mit „twenty-seven" fertig, steht rund 0,7 s. Lichter unverändert | `scenes/s4a.mjs`, 4.11 |
| 4.14 | 652,03 bis 652,13 | Licht auf Brians Ärmel sprang in einem Bild an | kommt in fünf Bildern | `s4a_parts`, `takesLunch` |
| 4.15 | 654,6 bis 656,1 | „WASH?" stieß an den Rahmen des kleinen Bildschirms | 44 auf 39, steht frei | `s4a_parts`, `bathroom` |
| 4.15 | 653,67 bis 657,8 | Korn der ganzen rechten Wand wechselte bei 654,233 in einem Bild von fein zu grob | bleibt von Anfang an fein. Nebenbei die kaum sichtbare Fuge zwischen Flurwand und Bodenlicht geschlossen | `s4a_parts`, `bathroom` |
| 4.21 | 678,33 bis 680,8 | Zeichen liefen über die Unterkante der Mahjongsteine auf den Tisch; die Hand mit dem letzten Stein stand in einem Bild da | Zeichen liegen perspektivisch auf den Steinen; die Hand kommt in fünf Bildern herein und setzt unverändert bei 679,70 auf | `s4a_parts`, `engraved`, `block`, `mahjongStreet`; `scenes/s4a.mjs`, `tilesAt` |

### Offen, nur gemeldet (keines davon hält den Film auf)
- **3.44 (599,5):** Die kleine gelbe Figur „du" steht mit den Füßen im Untertitel (y 880 bis 955). Bräuchte eine andere Kamera für das ganze Bild.
- **3.30 (559,5):** Der unterste der zwölf Sterne liegt unter dem Untertitel (y 960).
- **4.10 (640,7):** Der Finger zeigt auf die kleine Tür, statt zu klopfen: die zwei Klopfer liegen im Code bei 640,35 und 640,59, da kommt die Hand gerade erst herein. Zu „this one?" liest sich das richtig, ein sichtbares Klopfen bräuchte ein Geräusch.
- **4.14 (652,033 auf 652,067):** Beim Wechsel der Figur von Dreiviertel zu Seite erscheint am Hals ein kleines dunkles Stück Kapuze (Bibliothek).
- **3.35 (573,0):** zweite, graue Schattenkante rechts neben dem Umriss. Liest sich als Halbschatten.
- **3.16 (525,40):** In einer einzelnen Tür (x 235 bis 315, y 75 bis 320) wechselt das Korn in einem Bild. Nur mit Werkzeug gefunden.
- **Ganzer Film, Bausatz:** Flächen mit Schraffur haben ungeglättete Kanten und wandern bei langsamen Fahrten in ganzen Bildpunkten. Für den nächsten Film.
- **Gehört zu s4b (753,3):** Auf der Eintrittskarte läuft vor dem Abriss schon eine feine treppenförmige Haarlinie (x 1320, y 165 bis x 1550, y 395): die spätere Risskante.

## 6. Bleibt so
- **3.16** Sonne hinter dem Ende der Türwand (neu) · **3.18** SUBSCRIBE (neu, Fingerkuppe trifft den Knopf auf 528,5) · **3.24** 7.000 Sauger · **3.31** AMERICA (neu) · **3.32 bis 3.34** Tropfen, Schuh, Schwebe.
- **4.01** nach der Werbepause (611,58): letztes Bild dunkel, erstes weiß, sitzt auf den Pixel · **4.02**, **4.18**, **4.36** Rollstühle, Hände und Blick von hinten: richtig und würdig · **4.03** Papierleute mit ihren Schatten.
- **4.25 bis 4.31**, **4.34 bis 4.36**, **4.43 bis 4.46**: die stärksten Übergangsketten des Teils.
- **4.37 bis 4.40** (neu): Portland oben links, San Francisco unten rechts, Faden dazwischen, sofort zu verstehen; der Weg ins Aquarium ist sauber.
- **Clips C3 und C2**: hinein und heraus ohne Sprung, Haarlinie oder doppelte Kante, Bauchbinden richtig.
- Gesehen und gewollt gelassen: 3.39 Tür ohne Namensschild · 4.32 feiner Strich am Hörer (nur im Zoom) · 4.43 dunkler Fisch hinter dem Kopf (0,3 s) · Faden auf dem Ärmel der Frau ab 727,7 · 587,9 zwei Köpfe für drei Bilder · 590,13 bis 590,2 sehr dunkel für drei Bilder · 4.14 Hand greift um das Brot (652,27) · 590,6 bis 591,5 Lampen drehen sich an der Decke.

## 7. Bild und Ton (38 Geräusche, Bild für Bild geprüft)
Zeit = Beginn in der Geräuschliste. „hörbar" = Beginn plus Anlauf aus `ton/effects/*.report.json`.
Muster: Die Geräusche sitzen in den Sprechpausen (Cue „$" = Satzende), das Bild handelt oft auf dem Wort davor. Deshalb kommen viele zu spät.

**Passen (21):** 493,60 · 497,20 · 506,65 · 512,23 · 517,25 · 542,80 · 555,58 · 557,88 · 566,40 · 578,28 · 607,43 · 619,03 · 641,22 · 652,43 · 673,57 · 677,91 · 691,16 · 699,08 · 728,94 · 731,98 (drei Schläge 732,07 / 732,53 / 732,97 genau auf den Fäusten) · 736,20

**Passen nicht (ab 0,08 s), Bild nicht verschoben, nur gemeldet:**

| Geräusch | jetzt | im Bild | Abstand | richtige Zeit |
|---|---|---|---|---|
| bell 3.14, eine Klingel | 520,82 | Finger drückt 519,47, Ring ab 519,50, um 520,87 schon verschwunden | 1,35 s zu spät | **519,48** |
| latch 3.44, Brusttür | 600,49 | Tür geht 599,02 bis 599,20 auf | 1,47 s zu spät | **599,02** |
| latch 4.38, kleine Tür im Museum | 726,51 | Tür geht 725,12 bis 725,40 auf | 1,39 s zu spät | **725,12** |
| limb 3.22, Sauger wacht auf | 538,08 | rollt ab 536,40 unter dem Sofa vor, steht 538,0; bei 538,1 wird es dunkel | 1,7 s zu spät | **536,40** |
| lock 3.30, Sternenring | 560,20 | Sterne fahren 559,27 bis 559,50 in die Löcher | 0,95 s zu spät | **559,20** (Höhepunkt dann 559,50) |
| switch 3.20, Werkstattlampe | 532,58 | Lampe geht 531,75 an | 0,83 s zu spät | **531,75** |
| tile 4.21, Mahjongsteine | 680,39 | Steine stehen ab 679,50, die Hand setzt den letzten 679,70; bei 680,50 kommt Schaum | 0,7 s zu spät | **679,37** (dritter Schlag dann 679,70) |
| latch 3.31, Vorhängeschloss | 562,61 | Bügel springt 562,17 bis 562,23 hoch | 0,41 s zu spät | **562,20** |
| door 3.12, Haustür | 516,14 (hörbar 516,22) | Tür geht 515,87 auf, steht 516,45 | 0,3 s zu spät | **515,87** |
| cloth 4.09, Hut | 639,47 (hörbar 639,51) | Hut hängt 639,23 bis 639,33 | 0,25 s zu spät | **639,20** |
| latch 3.18, Messingknopf | 528,49 | Ring ab 528,28 | 0,21 s zu spät | **528,28** |
| tap 4.15, Wasser | 655,36 (hörbar 655,39) | Strahl ab 655,17 | 0,22 s zu spät | **655,15** |
| pin 3.21, Nadel | 533,57 | Nadel trifft 533,85 | 0,28 s zu früh | **533,85** |
| creak 3.27, Tür gibt nach | 554,29 (hörbar 554,32) | Tür bewegt sich ab 554,56 | 0,24 s zu früh | **554,53** |
| knock 3.42, Schirmständer | 596,63 | Ständer schwenkt herein, steht 596,87 | 0,24 s zu früh | **596,87** |
| door 4.07, Wohnungstür | 636,14 | keine Tür bewegt sich; die Tür geht 632,80 bis 633,25 auf (Sprechpause davor ist frei) | ohne Bild | **632,80** |

**Grenzfall (1):** relay 4.12, 649,20. Laut Beschreibung gehören die drei Klicks zu den angehenden Zeichen, die laufen aber 647,49 bis 648,97. Im Bild geht bei 649,20 das runde goldene Fenster auf, das tragen die Klicks auch. Wer es genau will: **648,72** (dann fallen sie auf die letzten drei Zeichen 648,74 / 648,85 / 648,96), liegen dort aber unter „things for him".

Meine Änderungen verschieben kein einziges hörbares Ereignis.

## 8. Urteil zu jedem Werkzeugfund (alle angesehen)
| Fund | Urteil |
|---|---|
| Sprung 574,63 (Weg 3.35 zu 3.36) | harmlos: der Schatten schluckt einen Tropfen |
| Sprung 614,53 (Weg in 4.02) | harmlos: Kante des Vorhangs kommt herein |
| Sprung 639,87 (4.09 zu 4.10) | harmlos: der Hut wächst ins Bild |
| Sprung 680,47 (4.21 zu 4.22) | harmlos: der Schaum kommt |
| Sprung 700,07 (4.28 zu 4.29) | harmlos: der Hügel schiebt sich davor |
| „harter Schnitt" 485,23 und 611,60 | gewollt: Werbepausen |
| „harter Schnitt" 640,23 / 640,27 | kein Schnitt: der Hut fährt schnell nach oben weg, darunter steht schon der Mast. 14 Bilder einzeln angesehen |
| „harter Schnitt" 745,80 · 749,27 · 751,27 · 752,07 | Schnitte im Clip C2 (Original) |
| Blitz, 496 Zeilen in rund 105 Gruppen | 36 Gruppen außerhalb der Übergänge als Ausschnitte angesehen, der Rest liegt in Übergängen, die ich Bild für Bild kenne. **Eine echte: 605,67 (Haus springt herein, siehe 3.44 zu 3.45)**, alle anderen harmlos: schnelle Dinge (Blatt, Tropfen, Schuh, Kette, Stein) oder Kamerafahrten |
| Tempo | Mitte 1,00, Spitze (p90) 5,14, Stillstand 1,69 %, Helligkeit 107: unauffällig |

Eigene Suchen über alle 8 046 Bilder meines Stücks, weil Standbilder manches nicht zeigen:
- **„Was ist in einem Bild da und hat davor oder danach kein Gegenstück"** (mit Bewegungsausgleich, rund 120 Gruppen): außerhalb gewollter Schnitte die zwei Haussprünge 600,93 und 605,67, das Ärmellicht 652,033 und die Hand mit dem Mahjongstein 679,467. Alle vier behoben.
- **`zurueck.py`** (ein bis fünf Bilder anders, danach wie vorher): 114 Stellen, alle als Ausschnitte angesehen, alle schnelle Dinge (fallender Hausschuh, Reißzwecke, Schlüssel, Blätter, Hände, Figuren nah an der Kamera). Kein ganzer Gegenstand flackert.
- **Korn, das in einem Bild wechselt:** 654,233 (4.15, behoben) und 525,40 (3.16, eine Tür, belassen).
- **Linien von ein bis zwei Bildpunkten, die blinken:** 53 Gruppen, alle angesehen. Echt und behoben: 3.42 (593,9), 4.07 (634), 4.09 (638,7), 4.11/4.12 (642,4). Alles andere sind Buchstaben, Regen, Papierleute, Figuren oder Kanten, die wirklich wandern, dazu drei sehr blasse Fugen unter 21 Stufen (4.01 Hauswand, 4.15 Beckenrand, 4.36 Fensterrahmen), die man im Film nicht sieht.
- **`pruefen.mjs` über alle geänderten Strecken, nach dem Ausbessern:** überall „Alles in Ordnung, Übergänge ohne Sprung, Schrift lesbar". Nur die bekannten Hinweise: kurz sind 3.39 (1,4 s), 3.43 (0,8 s), 4.10 (1,2 s), 4.25 (1,2 s).

## 9. Hinweis für das Einsetzen der Strecken (betrifft alle Kritiker)
**Wie ein Raum aussieht, hängt davon ab, wo ein Renderlauf beginnt.** `painting()` und `standing()` in `lib/home_stage.mjs` und `lib/home_house.mjs`, Zeile 321, malen Räume einmal und merken sie sich, und zwar mit `withUnit(1, …)`. Das multipliziert, es setzt nicht zurück (die Bibliothek hat dafür `atUnitOne`). Wird ein Raum zum ersten Mal mitten in einer Zoomfahrt gemalt, behält er für den ganzen Lauf anderes Korn und feinere Linien. Beweis: Ein Lauf ab 508,5 zeigt in 508,5 bis 509,4 ein anderes Treppengeländer (gestrichelt) als der Film, ein Lauf ab 503 nicht.
Deshalb: **jede Strecke in einem einzigen Lauf mit `--jobs 1`, der genau auf der Sekunde aus `strecken.txt` beginnt.** So habe ich jede meiner neun Strecken gerendert (1080p, `--blur`) und Bild für Bild gegen `film.mp4` gehalten: Anfang und Ende sind gleich, dazwischen ändert sich nur, was in Abschnitt 4 und 5 steht. Bei einem Lauf nur mit einzelnen Teilen braucht 485 bis 499 `CHUNKS=s2b,s3`, sonst fehlt das Bild vor der Werbepause. Für die Strecken der anderen Kritiker lohnt ein Blick auf die erste Sekunde jeder Naht. Der Code selbst ist gemeinsam und bleibt für diesen Film, wie er ist.

**Angefasste gemeinsame Datei:** nur `lib/henry.mjs` (benutzt von s3, s4b, s5a): neue Angabe `evenMoon` in `henryRoom`, Standard aus, also altes Verhalten. Auch aus `s3_parts.mjs` und `s4a_parts.mjs` holen sich spätere Teile etwas (s4b: `box`, `faded`, `placed`, `rr`, `within`; s5a: `rain`, `into`, `SHAPES`; s5b: `youInside`). Nichts davon habe ich angefasst, auch nichts, was diese Funktionen aufrufen. Gegengeprüft an Standbildern alt gegen neu, alle gleich: s4b 753,8 bis 870 (acht Bilder, dazu Henrys Zimmer 839,5 bis 861,5), s5a 878,5 bis 882,0 und 931,3 bis 960,2, s5b 1030,5 bis 1036,0. Außerhalb meiner Strecken muss also nichts neu gerendert werden.
**`aenderungen.diff`** ist auf einer frischen Kopie ausprobiert (`patch -p1`, Ergebnis gleich meiner Arbeitskopie, alle vier Dateien laden) und passt auf das unveränderte Original.

## 10. Abgleich mit den alten Berichten (erst nach den Noten geöffnet)
Runde 2 gab s3 7,5 (nach dem Ausbessern geschätzt 8 bis 8,5) und s4a 7 (danach geschätzt 8). Meine Noten für die jetzige Fassung: 8,0 und 8,5. Die alten Muss-Punkte sind alle behoben, mir ist keiner davon wieder begegnet.
Keiner meiner fünf schwächsten Punkte steht in den alten Berichten; das Haus (600,93 / 605,67) und die Überschrift unter dem Untertitel sind neu gefunden.
3.01 bis 3.08, 3.10 bis 3.12 und 3.44 bis 3.48 stehen dort unter „Bleibt so". Ich behebe darin nur Zeichenfehler, Ausschnitt, Ablauf und Zeit bleiben gleich.
„WASH?" (4.15) wurde in Runde 2 absichtlich größer gemacht. Ich nehme nur so viel zurück, dass die Schrift den Rahmen nicht mehr berührt.
Der Himmel in 3.16 ist inzwischen so gebaut, wie Runde 2 ihn vorgeschlagen hat (Sonne hinter dem Ende der Wand).

## Anhang: Notizen beim ersten Durchsehen, in der Reihenfolge des Films
Stand vor dem Ausbessern, unverändert. Was davon erledigt ist, steht in Abschnitt 4 und 5.

- 485,2 Schnitt nach der Pause: Türfeld wird Tafel, sitzt auf den Pixel. Gut.
- 487 bis 499: Die runden Baumkronen in der Straße sind rechts gerade abgeschnitten (flache Kante, rund 100 px hoch). Kann, leicht.
- 498 bis 499, 505 bis 506,5, 509 bis 510,3: Übergänge Bild für Bild angesehen, sauber.
- 503,9 bis 505: Der Stiel der Zahnbürste liegt vor dem Becher statt darin. Kann, leicht.
- 513 bis 515: Untertitel liegt auf der dichten Schrift der Papierbahn („13. HOW LONG WE KEEP IT“). Prüfen.

- **3.11, 512,8 bis 515,0 s (stärkster Fund bisher):** Der Untertitel „Next time, read that part first." liegt genau auf der Überschrift „13. HOW LONG WE KEEP IT" der Papierrolle. 513,3 s: Überschrift bei y 955 bis 995 unter dem Untertitel, Doppelschrift, beides schwer zu lesen. 514,3 s: Überschrift bei y 1003 bis 1048, berührt den Untertitel von unten. Auftrag Punkt 4 („liegt nicht auf dem Untertitel") verletzt. Beheben: Überschrift 13 aus der Untertitelzone nehmen.
- 3.10/3.11: schräge Papierkanten im 1080p fein gezackt (1 px, ohne Glättung). Nur im Zoom zu sehen. Kann.
- 515,9 / 517,2 / 517,9 / 519,5: sauber. Kette, Hand, Klingel, Licht stimmen.
- **3.18 SUBSCRIBE (neu):** Schild, Knopf, Ring und Finger sitzen, Wort steht von etwa 527,3 bis 529 s, gut lesbar. Fingerkuppe trifft den Knopf genau auf 528,5.
- **3.19 bis 3.21:** Lampe, Regal, Zettel sauber. WAITLIST / PINNED COMMENT lesbar, rund 1,7 s.
- **3.21 zu 3.22 (535,2 bis 536,5):** Lampenkegel wird Mondfenster, sehr schöner Übergang, nie ganz schwarz.
- **3.22 zu 3.23 (538,1 bis 539,3):** derselbe Sauger bleibt stehen, Ente fällt darauf. Sauber.
- **3.24:** 7.000 Sauger, Zahl auf dem Horizont. Stark.
- **3.25 (546,1 bis 547,3):** Böden öffnen sich in Lichtkreisen, 546,5 etwas unruhig (Kreise über Kreisen), aber nach 0,3 s klar. LIVE-Schilder gut lesbar.
- **3.27 bis 3.29:** Faust, Tür, Blätter klar. 3.27 steht ab 553,9 ruhig, also 0,65 s bis die Tür nachgibt.
- **3.30:** EUROPE / LOCKED BY LAW klar. Der unterste der zwölf Sterne liegt unter dem Untertitel (559,5 s, y 960). Kann.
- **3.31 AMERICA (neu):** Schild groß, ganz im Bild, 561,0 bis 562,8 s lesbar. Rest der Tresorschrift „D B" am linken Rand nur 2 Bilder (560,97 bis 561,03). In Ordnung.
- **3.32 bis 3.34:** Tropfen, Schuh auf nasser Kachel, Schwebe. Sehr klar. HALF A SECOND steht 569,2 bis 571,3 s.
- **3.35:** Umriss wächst zum Roboter, stark. Der Bodenschatten hat rechts eine zweite, graue Kante neben der schwarzen (573,0 s, x 1460 bis 1495). Kann.
- **3.36 HENRY EVANS:** Die Schrift füllt das Türschild fast bis an den Rahmen (575,6 s: nur 6 px Luft links und rechts). Kann, leicht: Schrift 10 % kleiner.
- **3.37 / 3.38:** Drückfiguren, Zitat Wort für Wort richtig, Quelle dabei. Die Figur auf Beinen hat ein schwer lesbares blaues Dreieck auf der Brust (Brusttür hinter gleichfarbigem Arm), 578,6 bis 585 s. Prüfen.
- **3.36 zu 3.37 (577,4 bis 578,6):** Riese schrumpft auf den Druckknopf. Schön. 578,40 bis 578,53 wird er zur Holzfigur, 4 Bilder, unauffällig.
- **3.38:** Brusttür der Figur auf Beinen: gleichfarbiger Arm liegt über der dunkelblauen Klappe, es bleibt ein blaues Dreieck stehen, das wie ein Loch wirkt (578,6 bis 584,8 s, 6 s lang). Kann, klare Verbesserung: Klappe dort weglassen oder Arm absetzen.
- **3.38 zu 3.39 (587,3 bis 588,3):** hinein in die Decke. 587,9 kurz zwei Köpfe an zwei Orten, 3 Bilder. In Ordnung.
- **3.39 zu 3.40 (589,7 bis 590,6):** Blick wandert hoch. 590,13 bis 590,2 sehr dunkel, 3 Bilder. In Ordnung.
- **3.40 zu 3.41 (592,0 bis 593,0):** Blick wandert runter. Sauber. Henry mit Brille, ruhig, würdig.
- **3.39 (588,3 bis 589,9):** Schatten der fallenden Maschine über der Decke, stark und würdig. Tür ohne Schild, in 3.36 hing darüber HENRY EVANS. Kleiner Anschlussfehler, fällt kaum auf. Bleibt.
- **3.42:** Räder des Roboters bei y 900 bis 955 berühren den Untertitel „The robot he uses" (595,3 s). Gerade die Räder sind hier die Aussage. Kann.
- **3.43 Schirmständer:** sauber, sofort zu lesen.
- **3.44 (599,5):** kleine gelbe Figur „du" steht mit den Füßen im Untertitel (y 880 bis 955). Kann.
- **3.46 (603,0 bis 605,2):** zwischen den Fingern feine helle Haarstriche, wo die helle Handkante ausläuft (603,5 s, x 105 / y 720 und x 1800 / y 720). Kann.
- **3.47 zu 3.48 (607,6 bis 608,7):** ins schwarze Gesicht, daraus der Türspion. Schwarz für 2 Bilder mit hellem Punkt. Gut.
- **3.48 zu 4.01 (Werbepause 611,58):** Türspion wird warmes Fenster an derselben Stelle. Letztes Bild dunkel, erstes weiß, hält allein. NEW HAMPSHIRE im Schnee ab 612,2 s lesbar. Sehr gut.
- **4.02 Brenda und Brian:** E-Rollstuhl stimmt (Motorblock, Rücklichter, Greifgriffe, Stützräder), beide von hinten, würdig. Namen lesbar. 619,0 s Schrift in der Bewegung mit Mehrfachkonturen, 0,2 s, normal.
- **4.03:** 112 HOURS A WEEK, ON PAPER. Zahl zählt mit, lesbar ab 623,5 s. Schatten laufen vom Licht weg. Vorderste Papierreihe steht unter dem Untertitel, unwichtig.
- **4.01 bis 4.07, vier Übergänge (613,7 · 619,0 · 630,0 · 632,8):** Bild für Bild angesehen, alle sauber. Fensterkreuz, Blatt, Papierfigur, Tür: immer derselbe Gegenstand auf beiden Seiten.
- **4.07 bis 4.10 (636,1 · 639,5 · 641,8):** drei Übergänge Bild für Bild: sauber. ON TRIAL steht 2,5 s. Brian hängt den Hut auf, Hand trifft den Haken, Hut bleibt hängen. COMING SOON liegt teils im Schatten, bleibt lesbar.
- **4.10:** Finger klopft knapp rechts neben die kleine Tür auf den Mast (640,7 s, Spitze x 1100, Türrahmen endet x 1080). Kann.
- **4.11/4.12:** BRIAN'S PLAN, Streifen, Roboter fährt den Plan entlang. Rollstuhl seitlich stimmt.
- **4.12 „27 THINGS":** Die Zahl zählt bis 649,0 s, ab 649,1 s fährt die Kamera schon los. Die fertige 27 steht nur rund 0,15 s scharf (Regel: mindestens 0,8 s). Kann, leicht: früher fertig zählen, auf „things" (rund 648,5 s).
- **4.14 (652,27 zu 652,30):** Hand springt in einem Bild von vor dem Brot hinter das Brot. Im Tempo liest es sich als Zugreifen. Kann.
- **4.15 „WASH?" (654,6 bis 656,2):** Die Schrift füllt den kleinen Bildschirm ganz aus, W stößt links an, das Fragezeichen liegt rechts auf dem Rahmen. Beheben: Schrift rund 20 % kleiner.
- **Clip C3 hinein (657,55 bis 658,3) und heraus (672,0 bis 673,4):** der kleine Bildschirm des Roboters wird der Cliprahmen und umgekehrt. Kein Sprung, keine doppelte Kante, Bauchbinde „Brian Marquis, New Hampshire, 2026" ab 658,4 s lesbar. Sehr gut.
- **4.18 zu 4.19 (673,7 bis 674,7):** Vorderrad dreht sich von der Kante in die Seitenansicht. Sauber.
- **4.20 (676,9 bis 678,2):** Kamera auf dem Rad, die Welt dreht sich. Eigenwillig, 1,2 s, liest sich durch das Rad in der Mitte. Gut.
- **4.18 (673,57):** Brenda an der Tür, Hand am Griff, Rollstuhl von hinten richtig. Würdig.
- **4.21 Mahjong (679,5 bis 680,6):** Auf den vordersten Steinen links laufen die Zeichen über die untere Kante des Steins hinaus auf den Tisch (680,4 s: blauer Stab bei x 287, y 720 bis 780; grüner Kreis bei x 65, y 850 bis 910). Steht groß im Vordergrund. Kann, beheben, wenn sauber.
- **4.22 A FEW HOURS:** lesbar, ruhig, schön.
- **4.23/4.24 von oben:** klar. 689,5 s: der Rollstuhl deckt „dich" halb zu, als führe sie über dich hinweg. Prüfen.
- **4.24 (689,0 bis 689,9), Regiefehler:** Brendas Rollstuhl rollt von unten ins Bild, aber „du" trittst erst zur Seite, als sie schon auf dir steht. Rund 0,8 s liegt der Rollstuhl über der gelben Figur, es sieht aus, als überfahre sie dich. Beheben: „du" rund 0,5 s früher zur Seite, Rollstuhl bleibt auf seinem Weg (Geräusch 691,16).
- **4.21 zu 4.22 (680,4 bis 681,7), 4.22 zu 4.23 (685,0 bis 686,1), 4.24 zu 4.25 (691,3 bis 692,4):** Schaum, Helme, Schatten. Bild für Bild sauber, jedes Mal wird ein Ding zum nächsten.
- **4.25 bis 4.31, vier Übergänge (694,0 · 699,2 · 700,0 · 703,1):** Hand wird Handabdruck, gemalte Figur wirst du, Hügel, zwei Hände schieben die Nacht auf. Bild für Bild sauber. Stärkste Übergangskette des Teils.
- **WEDDING** 701,20 bis 702,10 (0,9 s), **GOODBYE** 702,27 bis 703,07 (0,8 s): lesbar, gerade lang genug.
- **4.31 bis 4.34:** Land zwischen zwei Händen, VOICE (707,9 bis 709,1 s), FACE (710,0 bis 710,8 s), Fäuste auf „home". Sehr eigen. Hörer: ein feiner hautfarbener Strich quer über den Griff und Korn über die Fingerkante (708,8 s, x 160 bis 190, y 740). Nur im Zoom. Bleibt.
- **4.34 zu 4.35 (712,4 bis 713,8), 4.35 zu 4.36 (715,6 bis 716,7):** Hand setzt das Haus ab, durchs Fenster zu Georgena. Bild für Bild sauber. Sehr stark.
- **4.36 GEORGENA MORAN:** hoher Rollstuhl mit Kopfstütze, Arme auf den Lehnen, von hinten, würdig. Name ab 716,95 s, rund 3 s.
- **4.37 bis 4.39 (neu), 719,6 bis 728,6 s:** Küste, Fenster Portland oben links, Museum San Francisco unten rechts, Faden dazwischen. Sofort zu verstehen. SAN FRANCISCO 720,95 bis 722,15 s und wieder ab 724,9 s, PORTLAND ab 722,55 s. Schwestern drehen sich erst zum Fenster, beugen sich dann zum Roboter, Hände liegen an Mast und Bildschirm. Schatten alle nach rechts unten. Körper ohne Löcher, Hände richtig. Frau von Georgena dunkelgrün, sitzt neben ihr, im Türchen sind beide. Keine Muss-Punkte.
- **4.37 Kleinigkeit:** der Faden beginnt ab 727,7 s auf dem Ärmel der Frau (x 325, y 318). Passt zum Satz („her wife gets a turn"). Bleibt so.
- **Geräusch 726,51 „the small door opens":** im Bild geht das Türchen schon 725,10 bis 725,50 s auf. Genau prüfen.
- **4.39 zu 4.40 (728,55 bis 730,1), neuer Weg ins Aquarium:** Bild für Bild. Schwestern treten zur Seite, Roboter fährt voraus durchs Tor, derselbe Faden, derselbe Mast. 729,2 s rund 4 Bilder mit starker Bewegungsunschärfe, Taucher sinkt währenddessen herab. Sauber, kein Doppelbild, keine Kante.
- **4.40 bis 4.42:** Fäuste, Schere gegen Papier (offener Greifer), Kopf des Roboters sinkt, Taucher kopfüber, Blasen. Spiel richtig herum: Roboter verliert mit Papier gegen Schere. Hände richtig (Schere: zwei Finger).
- **4.43 bis 4.46:** drei Spiegelbilder, mittleres verschwommen, dann cyan Maschine, dann Georgena im Rollstuhl. Der Höhepunkt des Teils. 738,5 s: ein dunkler Fisch schaut genau hinter dem Kopf des Umrisses heraus, 0,3 s. Bleibt so.
- **Clip C2 hinein (743,97 bis 744,6) und heraus (752,63 bis 753,2):** Im Glas geht ein Fenster auf und wächst zum Clip; heraus wird der Clip zum Bild auf der Eintrittskarte. Kein Sprung, keine Haarlinie am Cliprand. Sehr gut. Bauchbinde „Georgena Moran, Portland, Oregon (voice), 2026" richtig, ORIGINAL FOOTAGE / Hello Robot richtig.
- **Naht zu s4b (753,0 bis 754,0), gehört zu s4b:** Auf der Eintrittskarte läuft rechts oben schon vor dem Abriss eine feine treppenförmige Haarlinie (753,3 s, von x 1320, y 165 bis x 1550, y 395): die spätere Risskante. Nur melden.

- **3.16 (522,3 bis 526,7), neu:** Die Sonne steht hinter dem Ende der Türwand, die Strahlen laufen auf den Fluchtlinien der Türreihen, mit „good day" wird es in jeder Tür hell und der Himmel wird Tag. Vier Vollbilder und 16 Streifenbilder angesehen: keine Kante, kein Loch, Sonne sitzt sauber hinter der Wandkante. Stark, bleibt so.
- **3.26 (551,8 bis 553,2):** 24 Böden (6 mal 4), „24 COUNTRIES" rund 1,0 s lesbar. Richtig.
- **3.44 zu 3.45 (600,90 auf 600,93), FEHLER, neu gefunden über die Werkzeugfunde:** Das große Haus rechts mit dem hellen Fenster (rund 450 mal 450 px sichtbar, x 1480 bis 1920, y 590 bis 1080) **verschwindet von einem Bild zum nächsten**, während die Kamera ruhig auf ihn zufährt. Auf dem Rückweg (605,63 auf 605,67) springt es genauso plötzlich wieder herein (x 1470 bis 1920, y 650 bis 1080). Ursache: `fullOfStrangers()` in `lib/s3_parts.mjs` zeichnet das Haus nur, solange der Rasen im Bild ist (`if (ground < H)`), das Dach reicht aber 450 px höher. Muss, leicht zu beheben.

## Vergleichsbilder
Alt oben, neu unten: 3.01 · 3.07 · 3.10 (Papierkanten) · 3.11 (Überschrift) · 3.35 · 3.36 · 3.38 · 3.42 (Räder) · 3.42-boden (Linie) · 3.44 · 3.46 · 4.07 · 4.09 · 4.11 · 4.12 · 4.14 · 4.15 · 4.15-wand · 4.21 · 4.24, jeweils `<zeile>-vergleich.jpg`.
