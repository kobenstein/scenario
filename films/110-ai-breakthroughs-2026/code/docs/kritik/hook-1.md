# Kritik Hook, Runde 1 · H.01 bis H.13 · 0:00 bis 1:06

Benotet am 27.12. auf dem abgegebenen Stand (Vorschau `/tmp/f110/bau/hook/vorschau-alt.mp4`), bevor eine Zeile Code geändert wurde.

## Werkzeuge
- `pruefen.mjs`: alles in Ordnung, 9 Übergänge ohne Sprung, Schrift lesbar.
- `pruefen.py`: 0 harte Schnitte · Bewegung Median 0,68 (Ziel 0,8 bis 1,8), p90 5,61 · Stillstand 3,03 % (Ziel höchstens 2,7) · Helligkeit 78,8 (Ziel 79 bis 90).
- 13 `SPRUNG`-Meldungen, alle als Ausschnitt angesehen: 7,53 schließende Wand, 13,1 bis 16,2 knitterndes Papier, 30,2 Deckel, 33,4 Licht der Zeile auf der Mappe, 33,5 herausschießendes Blatt, 48,43 Riss am Berg, 55,3 Gras. Kein echter Sprung.

## Ohne Ton: was das Bild allein sagt
| Zeile | Das Bild sagt | trifft den Satz? |
|---|---|---|
| H.01 | Ein Stern aus Lichtern über einem Menschen, in der Mitte ein Scan. 30 AI BREAKTHROUGHS | halb: Dass in der Mitte **etwas fehlt**, sieht man erst mit der zweiten Schrift bei 6 s. Vorher wirkt der Scan wie das Wappen im Stern |
| H.02 | Ein riesiger Scan, aus dir gleitet ein zweiter, beide gleich | ja, sehr stark |
| H.03 | Eine Patientin wartet, der Arzt hat ein Blatt statt eines Gesichts, darauf wird NORMAL lesbar | ja |
| H.04 | NORMAL auf dem Parkplatz, der Schatten jubelt | ja, das beste Bild des Hooks |
| H.05 | Ein Mensch steht im Dunkeln neben einem Scan, eine Mappe schluckt ihn, dann ein Meer von Mappen | ja, aber der Anfang spielt im Nichts |
| H.06 | Ein Lichtstrich sucht, hält, zieht ein Blatt heraus, Gold fällt auf dich | ja |
| H.07 | Zwei Leute vor einem Bullauge | halb: dass sie **genau hinschauen und nichts finden**, zeigt keine Haltung |
| H.08 | Hinter den beiden gehen Lichter auf, sie merken nichts | ja |
| H.09 | Aus einer leuchtenden Mappe rollt ein verkohltes Scheit, A BOOK | ja, aber zu kurz |
| H.10 | Vulkan, der Berg ist innen eine beschriebene Rolle | ja, stärkster Einfall |
| H.11 | Schafe zählen, die goldenen bleiben hinter dir stehen | ja |
| H.12 | Der Scan geht als Planet auf, ein Weg führt hin | ja |
| H.13 | Stiefel auf der 30, Riss, Sturz in die Erde | ja |

## Noten
| | Note | warum |
|---|---|---|
| Bild zeigt den Satz | **8** | Elf von dreizehn Sätzen versteht man ohne Ton. Offen: das Fehlen in H.01, das Hinschauen in H.07 |
| Stil | **8** | Licht, Korn und Maßstab sind auf der Höhe der Referenz, H.04, H.10 und H.13 darüber. Es ziehen herunter: H.05 im leeren Schwarz, die armlosen Glocken in H.03 und H.07 |
| Eigene Motive | **8,5** | Parkplatz, Mappenfeld, Berg als Rolle, Schafe aus Primzahlen gibt es nur hier. H.05 bis 30,5 s ist austauschbar |
| Bewegung und Kamera | **7** | Die ersten sieben Sekunden steht die Kamera fast. Nach 4,2 s passiert in H.01 bis 5,8 s nichts. Zwischen den Papierschüben in H.03 ruht alles |
| Übergänge | **8,5** | Jeder verwandelt ein Ding. Blatt zu Asphalt, O zu Oval, Scheit zu Berg, Zaun zu Weg sind besser als bei #123 |
| Abwechslung | **7,5** | Sprechzimmer, Parkplatz und Vulkan brechen gut. Von 26 bis 46 s dieselbe Nacht mit denselben zwei Leuten von vorn |
| **Gesamt** | **7,5** | Einzelbilder auf 9, aber gerade der Anfang ist zu still, und zwei Szenen sind schwächer als alles darum herum |

## Die fünf schwächsten Szenen
1. **H.05, 26,0 bis 30,6 s: das Nichts.** Du, ein Oval und eine Mappe stehen auf Schwarz. Als der Deckel zufällt (30,2), geht das Licht aus, dein Schatten verschwindet, und du schwebst ohne Boden. Stattdessen: Das Archiv ist von Anfang an da. Hinter dir liegen die Reihen schon im Dunkeln bis zum Horizont, nur ihre Kanten fangen das Licht. Die Nacht deckt sie auf, während der Parkplatz verschwindet. Nach dem Schlag wächst das Feld vorn und läuft als Helligkeit nach hinten durch. `lib/hook_files.mjs`: `archive`, `standUp`, `longShadow`.
2. **H.01, 0 bis 7,2 s: schön, aber still.** Der Scan sitzt als Wappen im Stern. Stattdessen: eine Kamera, die spürbar auf dich und den Stern zugeht (die Schrift bleibt stehen). Die Lichter flammen der Reihe nach groß auf, von jedem läuft Gold nach innen, findet am Rand des Ovals keinen Halt und rieselt als Funken hinter dir ins Wasser. In der Mitte bleibt es grau. `lib/hook_parts.mjs`: `roof`, `lib/star.mjs`.
3. **H.07, 37,2 bis 40,8 s: zwei Schaufensterpuppen.** Mäntel ohne Arme, keine Haltung, nur Köpfe, die sich drehen. Stattdessen: Er kratzt sich beim Hinschauen am Kopf, auf „just like you“ tust du genau dasselbe, spiegelbildlich. Die grauen Organe ziehen deutlicher als Wolken vorbei, damit man sieht, dass wir der Scan sind. `lib/hook_behind.mjs`: `theTwo`, `pane`.
4. **H.09, 45,1 bis 46,0 s: A BOOK ist vorbei, bevor man es gelesen hat.** Der Zettel hängt nach 45,5 s still, der Übergang beginnt 45,97 s. Stattdessen: Flug früher, Klumpen auf „book“ da, und der Berg richtet sich erst nach dem Satz auf. `scenes/hook.mjs`: `leaving`, Übergang H.08.
5. **H.03, 12,7 bis 19,2 s: die Ärztin ist eine Glocke.** Ein Viertel des Bildes ist ein Kittel ohne Arme und Hände. Stattdessen: Sie hält ein Klemmbrett vor dem Bauch, beide Ärmel und Hände sind zu sehen, ein Finger tippt, während du wartest. `lib/clinic.mjs`: `doctor`, `lib/hook_parts.mjs`: `exam`.

## Muss
1. H.01, 0 bis 7,2 s: Die Kamera geht sichtbar näher, das erste Bild (t = 0) bleibt genau so komponiert.
2. H.01, 2 bis 5,8 s: Ohne die zweite Schrift ist zu sehen, dass das dreißigste Licht fehlt.
3. H.02, 10,9 bis 11,5 s: YOURS steht nur rund 0,55 s frei. Mindestens 0,8 s.
4. H.03, 12,7 bis 19,2 s: Die Ärztin hat Arme und Hände.
5. H.05, 26,0 bis 30,6 s: kein leeres Schwarz, das Archiv ist als Ort zu sehen.
6. H.05, 30,1 bis 30,7 s: Du stehst auch ohne die Lampe auf Boden.
7. H.07, 37,5 bis 40,6 s: Das Hinschauen ist eine Haltung, und du machst sie ihm auf „just like you“ nach.
8. H.09, 44,8 bis 46,3 s: Der Klumpen liegt frei da, der Zettel steht mindestens 0,8 s lesbar.
9. H.11, 54,3 bis 55,2 s: Die weiße 5 verdeckt die goldene 3 und bleibt dann auf ihr liegen. Gerade die goldenen Zahlen müssen frei stehen.
10. Stillstand im ganzen Teil höchstens 2,7 %.
11. Rechenzeit: 44,5 s (552 ms), 46 s (732 ms) und 65 s (697 ms) sind weit über der Grenze von 250 ms.

## Kann
- H.07: Wolken der Organe kräftiger (Teil von Punkt 7).
- H.10, 49,5 bis 50,2 s: In der Mitte der Rolle liegen die Buchstaben übereinander, der kleinste Ring liest sich als Fleck.
- H.12, 58,5 bis 61 s: Bis zum Schimmer auf „see“ bewegt sich nur Nebel.
- H.05, 31 bis 32,5 s: Du bist im Feld sehr dunkel und braun, der gelbe Mantel ginge kurz verloren.
- H.01: Die weichen Dinge am unteren Rand links und rechts sind nicht zu erkennen, sie stören aber nicht.

## Bleibt so
- H.01: Komposition des ersten Bilds, Schrift, Stadt, Wasser. Der Flug ins Oval.
- H.02: die Scheibe aus deinem Bauch, der Spiegelboden. Die Fahrt auf den Leuchtkasten.
- H.03: das Blatt mit den zuckenden Zeilen, das Papier der Liege, der Raum. Blatt wird Asphalt.
- H.04 ganz. O wird Oval.
- H.06 ganz: die Zeile vom Horizont, das Gold von der Seite, das Umdrehen des Blatts.
- H.08: dreißig Lichter hinter euch und der Flug darüber.
- H.10 ganz, samt Aufrichten des Klumpens.
- H.11: Bett, Schafe, Himmel voller Primzahlen. Latten werden Platten.
- H.12: Planet, Weg, Schimmer. H.13 ganz, letztes Bild (`SEAM`) unverändert.

## Eine Note höher
Der Hook braucht in den ersten sieben Sekunden eine Geschichte statt eines Plakats, in H.05 einen Ort und in H.07 eine Geste. Alles andere ist schon da.

**Für die anderen Teile:** Ein großer Mantel mit `arms: 'pocket'` ist im Nahen eine Glocke ohne Arme. Wer über etwa 700 px hoch ist, bekommt sichtbare Arme mit einer Aufgabe (`carry` mit einem Ding, eigene Arme mit `hand()`). Geht ein Licht aus, bleibt der Boden unter den Füßen sichtbar. Ein Schild braucht nach dem Ausschwingen noch 0,8 s, bevor der Übergang beginnt.

---

## Umbau nach der Note (Runde 1)
Die Noten oben gelten für den Stand davor und bleiben so. Der umgebaute Stand hat noch keine Note.

### Muss, Punkt für Punkt
1. **H.01 Kamera:** Sie geht von 0 bis 7,2 s stetig auf dich und den Stern zu, die Schrift bleibt stehen. Das erste Bild ist gleich komponiert wie vorher. Der Flug ins Oval startet genau aus der neuen Stellung.
2. **H.01 das Fehlen:** Auf „thirty“ flammen die Lichter der Reihe nach groß auf. Von jedem läuft Gold nach innen, prallt bei rund 4,2 s am Oval ab und rieselt als dreißig Funken ins Wasser. In der Mitte bleibt es grau.
3. **H.02 YOURS:** steht jetzt etwa 1,1 s lesbar (10,6 bis 11,7 s), vorher 0,55 s.
4. **H.03 Ärztin:** Ärmel, zwei Hände, ein Klemmbrett vor dem Bauch. Das Klemmbrett ist auch im Bogen der Dinge (`docs/dinge.jpg`). Der tippende Finger aus dem Vorschlag ist nicht gebaut.
5. **H.05 leeres Schwarz:** Die Reihen des Archivs stehen von Anfang an als dunkle Umrisse bis zum Horizont. Wenn das Feld wächst, läuft das Licht nach hinten durch.
6. **H.05 Boden:** Nach dem Schlag des Deckels bleiben heller Boden und Schatten unter deinen Füßen.
7. **H.07 Haltung:** Er hebt auf „straight at it“ die Hand über die Brauen, du machst es auf „just like you“ spiegelbildlich nach. In H.08 fallen beide Arme.
8. **H.09 A BOOK:** Der Klumpen liegt frei, das Schild hängt etwa 1,0 s still (45,35 bis 46,35 s).
9. **H.11 goldene Zahlen:** Die 3 und die 5 haben eigene Plätze, zwischen 54 und 56,5 s verdeckt sie kein weißes Schaf mehr.
10. **Stillstand:** 1,21 % (vorher 3,03 %, Grenze 2,7 %).
11. **Rechenzeit:** nur zum Teil unter der Grenze von 250 ms, Zahlen unter „Offen“.

### Kann
- H.07: Wolken der Organe kräftiger. **Erledigt.**
- H.10: Die Buchstaben hören vor dem kleinsten Ring auf. **Erledigt.**
- H.12: Die Kamera geht dir langsam nach. **Erledigt.**
- H.05: Du bist im Feld heller. **Erledigt.**
- H.01: weiche Dinge am unteren Rand. **Gelassen**, sie geben Tiefe.

### Prüfungen
- `pruefen.mjs` über den ganzen Teil: alles in Ordnung. Nach den letzten Änderungen an den Armen nur 36 bis 46 s neu geprüft, auch in Ordnung.
- `pruefen.py`: 0 harte Schnitte, Bewegung im Median 0,69 (Ziel 0,8 bis 1,8, vorher 0,68), p90 5,72, Stillstand 1,21 %, Helligkeit 79,23 (vorher 78,76, Ziel ab 79). Dreizehn gemeldete Sprünge: neun Papierknittern, ein Deckelschlag, zwei beim herausschießenden Blatt, alle gewollt; einer bei 55,30 s, siehe unten.

### Offen
- Der Median der Bewegung liegt mit 0,69 unter dem Ziel und hat sich kaum bewegt.
- Rechenzeit: 65,07 bis 65,27 s (wenige Bilder mit Bewegungsunschärfe) 400 bis 660 ms, der rollende Klumpen 44,4 bis 45,1 s 190 bis 300 ms, das Heben des Arms in H.07 rund 300 ms. Bei 46,2 bis 46,9 s werden einmal 29 Wolken gemalt, danach 106 bis 140 ms.
- 55,30 s: ein paar Grashalme vorn tauchen beim Zurückfahren auf. Sehr klein, war vorher schon so.
- 57,0 s: Das weiße Schaf 11 fliegt kurz vor der goldenen 3 und 5 vorbei, schon im Übergang zu H.12.

### Geänderte Bilder
H.01, H.01 → H.02, H.02, H.02 → H.03, H.03, H.03 → H.04, H.04 → H.05, H.05, H.05 → H.06, H.06, H.07, H.08, H.09, H.09 → H.10, H.10, H.11, H.12, H.12 → H.13, H.13 (nur der Sturz bei 65 s, schneller gerechnet). Das letzte Bild von H.13 ist unverändert.

### Geänderte Geräuschstellen
In `docs/geraeusche/hook.md` nachgezogen. Neu: Lichter ab 2,0 s, Abprallen 4,2 s, Funken im Wasser 4,8 bis 5,7 s, Arme 38,1, 39,47 und 41,3 s. Verschoben: Scheibe steht 10,7 s, H.02 → H.03 ab 11,65 s, letztes Licht 42,97 s, Flug ab 43,2 s, Mappe fällt auf 44,67 s, Schild still ab 45,35 s, H.09 → H.10 ab 46,25 s.

### Geteilte Dateien
Alle alten Aufrufe bleiben gültig: `lib/star.mjs` kennt `bold` (Stärke des Glanzes, ohne Angabe 1), `lib/clinic.mjs` gibt `clipboard` heraus.
