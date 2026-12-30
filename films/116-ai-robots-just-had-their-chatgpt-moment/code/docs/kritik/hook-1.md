# Kritik Hook, Runde 1 (H.01 bis H.30, 0:00 bis 1:47)

Geprüft: Abgabestand des Bau-Agenten, `pruefen.mjs` und `pruefen.py` in Stücken, Bögen und Streifen aller 29 Übergänge, 53 bis 80 s neu gerendert mit dem echten Clip C1, große Einzelbilder. Zeiten in Filmsekunden.

## 1. Noten vor dem Umbau

| Punkt | Note | Begründung |
|---|---|---|
| Bild zeigt den Satz | 7 | Bis H.23 errät ein Fremder fast jeden Satz. Ab H.24 zeigt das Bild nur noch das Stichwort: Der Körper „kann alles“ und steht mit Händen in den Hüften (84,7 bis 87), der Raum ist „fremd“ und sieht aus wie H.04 (90 bis 94), am „Maß“ ist nichts, was gemessen wird (102,5 bis 107). |
| Stil | 8 | Licht, Korn und Maßstab halten neben den Referenzen, H.01, H.08, H.11, H.17 und H.28 stehen daneben ohne Abstrich. Zurück fallen H.27 und H.30: ein Ding auf dunklem Verlauf, kein Ort. |
| Eigene Motive | 8 | Kein Bild gehört einem anderen Film. Wiederholt wird nur, was `MOTION.md` will (Schubladen, Kaffee, Tisch). Eine Doppelung: Kopf und Ring groß rechts in H.27 und gleich noch einmal in H.28. |
| Bewegung und Kamera | 7 | Küche, Popcorn und Fernseher haben Gewicht. Fehler im Körperbau stören: Finger falten sich falsch (30,0 bis 31,0), Ellbogen klappen in einem Bild um (86,x und 87,67), ein Finger verschwindet (9,37). |
| Übergänge | 7 | Meist echte Verwandlungen. Drei brechen: H.06→07 ist fast schwarz (20,84 bis 21,2), H.17→18 zeigt schwarze Balken im Teller (57,95 bis 58,45), H.27→28 flackert mit einem Strich quer durch den Ring (97,6 bis 97,8). |
| Abwechslung | 7 | Bis 1:20 wechselt jede Station Ort und Blick. Die letzten 13 Sekunden sind dreimal Dunkelblau mit einem Ding darauf. |
| **Gesamt** | **7** | Die erste Minute ist besser als sendefähig. Der Schluss, der in den Film hineinziehen soll, ist der schwächste Abschnitt. |

Werkzeuge: `pruefen.mjs` ohne Fehler. Echte Funde aus `pruefen.py`: 9,37 · 20,47 · 32,80 bis 32,87 · 86,80 · 87,67 · 97,7. Unecht: 33,17 und 39,17 (gewollte Schläge), Sprünge und Blitz 59,1 bis 62,4 (Schnitte im Clip selbst), 8,53 (Ruck der Schublade).

Kurze Einblendungen: NEW MIX steht ≈1,35 s, NOBODY STEERING ≈1,0 s, ONE TAKE ≈1,8 s voll lesbar. Die Regel verlangt 0,8 s. Kein Umbau nötig, aber NEW MIX ist braun auf braun (Kann 2).

Rechenzeit in 1080p: H.05→06 bis 430 ms (18,3 bis 18,65), H.09→10 bis 450 ms (36,2 bis 36,6). Beides nur je eine halbe Sekunde.

## 2. Die fünf schwächsten Szenen

1. **H.30, 102,5 bis 107** (`lib/hook-now.mjs`, `measured`): Du kommst seitlich an eine leere dunkle Kante, 103 bis 103,5 ist das Bild leer. Wogegen gemessen wird, sieht man nicht. Stattdessen: Blick über die Tafel in die Tiefe, vorn riesig deine Brotdose und deine Hand, ganz hinten klein im Licht der eine Teller mit “? MIN”, dazwischen die Striche des Maßes.
2. **H.27, 94 bis 96,7** (`lib/hook-now.mjs`, `chatbots`): Sprechblase mit Wörtern auf Verlauf, Lehrbuchgrafik. Stattdessen: ein Zimmer bei Nacht, du davor, die Blase ein Körper, der über dem Tisch hängt, der Ring darin zündet und wirft sein Licht auf dich, Tisch und Boden.
3. **H.24, 84,7 bis 87** (`lib/hook-mind.mjs`, `backwards`/`chart`): Der Satz sagt, der Körper war nie das Problem, das Bild zeigt ihn beim Herumstehen. Stattdessen: Er stemmt mühelos etwas Schweres, auf einem Bein, ohne Zittern.
4. **H.26, 90 bis 94** (`lib/hook-mind.mjs`, `strange`): Man hält das Raster für H.04. Zwei Sekunden Stillstand, dann halb schwarz. Stattdessen: Jede Schublade, die die Hand öffnet, enthält das Falsche, und jede falsche bleibt offen stehen.
5. **H.08, 29,8 bis 32** (`lib/hook-wave.mjs`, `openHand`/`PALM`): Beim Öffnen knicken die Finger nach außen, die Pfanne schwebt vor dem Handgelenk. Stattdessen: Die Hand rollt sich ruhig auf, die Pfanne steht in der Handfläche, die Finger tragen sie.

## 3. Muss

1. H.06→07, 20,84 bis 21,2: kein schwarzes Bild, der Abend bleibt unter dem Balken sichtbar.
2. H.27→28, 97,6 bis 97,8: Ring bleibt gleich hell, kein Strich.
3. H.24→25, 86,x und 87,67: kein Ellbogen klappt in einem Bild um. Der Pfeil THE MIND fährt herein, statt da zu sein (86,80).
4. H.08, 30,0 bis 31,0: Finger öffnen natürlich, die Pfanne wird gehalten.
5. H.06, 18,9 bis 20,5: Die Brotdose ist breiter als sein Rumpf, hängt auf dem Boden und nicht am Griff. Kleiner, Griff in der Hand, frei über dem Boden.
6. H.17→18, 57,9 bis 58,45: Der Clip füllt den Teller ganz, keine schwarzen Balken.
7. H.24: Der Körper zeigt, was er kann (Szene 3).
8. H.27: ein Ort statt eines Verlaufs (Szene 2).
9. H.30: Man sieht, was gemessen wird und woran, kein leeres Bild (Szene 1). Ende genau auf dem Tellerrand (960, 470), Radius 150.
10. H.26: Der fremde Raum ist auf den ersten Blick falsch, die Hand sucht (Szene 4).
11. H.03, 9,37: Finger zieht sich zurück, statt zu verschwinden.
12. H.08→09, 32,80 bis 32,87: keine gerade Schnittkante durch Pfanne und dich.

## Kann

1. H.07, 21 bis 25: dreimal dieselbe ruhende Hand. Sie könnte schrauben, die Tasse schieben, am Rad drehen.
2. H.14 NEW MIX (50,8) und H.13 A HOME IT HAD NEVER SEEN (49): zu wenig Kontrast, auf Creme heben.
3. H.18→19, 65,8 bis 66,05: Der Clip schrumpft in 0,23 s quer über dein Gesicht.
4. H.06, 20,47: Der Tisch wechselt in einem Bild von hell auf dunkel.
5. H.05→06 und H.09→10: Rechenzeit unter 250 ms.
6. H.28: Der Hals besteht aus zwei schwebenden Linien.
7. H.13, 47 bis 48: Der blonde Kopf verschwindet im Lampenschein.

## Bleibt so

H.01 und H.02 (Flamme, Auge, Schatten, Maßstab) · H.03 der Ruck der Schublade · H.05 der Tag als Teller mit sieben Abenden · H.08 der Aufbau: Kamera hoch, Hand über dir · H.09 Popcorn · H.10 Wozniak drückt die Karte um · H.11 Hindernislauf · H.12 “Never.” · H.14 das Fragezeichen aus Zutaten · H.15 · H.16 die Schale mit Zeitcode · H.20 bis H.22 die Lehrstunde am Fernseher · H.23 die Tafel auf dem Kopf · H.28 Kopf und Strahl · H.28→29 · H.29 das Gedeck.

## 4. Für eine Note mehr

Der Schluss ab H.24 braucht dieselbe Dichte wie die Küche am Anfang: ein Ort, eine Handlung, ein Ding mit Gewicht. Kein Bild darf nur das Stichwort tragen, das daneben steht.

**Für die anderen Teile:** Ein Ding auf dunklem Verlauf fällt neben den gebauten Räumen sofort ab, auch wenn es sauber gezeichnet ist. Gelenke, deren Knickrichtung an einer Bedingung hängt (`bend: x > .3 ? -1 : 1`), klappen immer in einem Bild um: Richtung fest wählen oder den Arm über gestreckt führen. Abdunkeln und Aufhellen nacheinander ergibt Schwarz: immer überlappen.

Außerhalb meiner Dateien: Clip C1 steht im Original bei 14:08 still (≈64,2 bis 65,7), und die Einblendung im Clip nennt „Demo film · 17 Dec 2026“ statt „π1 FILM · 2026“ aus `MOTION.md`.

## 5. Umbau

Die Noten oben gelten für den Stand davor und bleiben stehen.

### Muss, 12 von 12

1. **H.06→07:** Kein schwarzes Bild mehr. In der offenen Tür steht schon die Baustelle, der Türsturz wird der Träger, die Öffnung wächst auf das ganze Bild (`hook-evenings.mjs`).
2. **H.27→28:** Ring und Blase bleiben ganz, bis das Gesicht sie vom Ring her überdeckt. Kein Strich, kein Einbruch im Licht (`hook-now.mjs`).
3. **H.24→25:** Ellbogen wechseln die Richtung nur am gestreckten Arm. THE MIND fährt von links herein (`hook-mind.mjs`).
4. **H.08:** Finger rollen ruhig auf. Die Pfanne fällt von oben in die Hand, landet auf „ChatGPT“, die Hand federt nach (`hook-wave.mjs`).
5. **H.06:** Brotdose ein Viertel kleiner, am Griff in seiner Hand, frei über dem Boden (`hook-evenings.mjs`).
6. **H.17→18:** Der Clip füllt den Teller von Anfang an, geprüft mit dem echten Clip (`hook-proof.mjs`).
7. **H.24:** Er fängt das Schild THE PROBLEM, stemmt es über den Kopf, hält es mit einer Hand auf einem Bein und wirft es auf „problem“ weg.
8. **H.27:** Ein Zimmer bei Nacht. Du sitzt am Laptop, die Blase wächst aus dem Bildschirm, der Ring zündet und beleuchtet Wand, Tisch und dich.
9. **H.30:** Blick die lange Tafel hinunter: hinten der eine Teller mit „? MIN“, links das Maß, vorn stellst du deine Brotdose ab. Ein Licht läuft das Maß entlang bis zu dir, der Rückflug endet auf dem Tellerrand (960, 470), Radius 150. Der Übergang zu 1.01 passt.
10. **H.26:** Glühbirnen, Socken, Schlüssel. Drei falsche Schubladen gehen auf und bleiben offen, die goldene Linie folgt den Fingerspitzen und verheddert sich.
11. **H.03:** Der Finger fährt ganz aus dem Bild (`hook-kitchen.mjs`).
12. **H.08→09:** Die Pfanne blendet auf, keine gerade Schnittkante mehr.

### Kann, 7 von 7

1. **H.07:** An der Theke schiebt die Hand die Tasse zum Gast. Auf der Baustelle und in der Werkstatt ruht sie weiter: Dieselbe Hand in drei Welten ist die Idee der Szene.
2. **H.14, H.13:** Schrift auf Creme, in H.13 dazu Schatten unter der Decke.
3. **H.18→19:** Der Blick tritt zurück, der Clip hängt als Bild an deiner Wand. Er geht nicht mehr über dein Gesicht.
4. **H.06:** Das Tischlicht wechselt in vier Stufen statt in einem Bild.
5. **Rechenzeit:** H.09→10 vorher 250 bis 360 ms, jetzt um 95 ms (eingefrorenes Popcorn). H.05→06 meist 130 bis 200 ms, einzelne Bilder an den Farbstufen darüber.
6. **H.28:** Der Hals besteht aus gestapelten Ringen.
7. **H.13:** Die Gastgeberin hat dunkles Haar und hebt sich von der Lampe ab.

Dazu in H.21: Der Kaffee läuft über die Tischkante, statt fertig dazuhängen (76,3).

### Prüfung danach

`pruefen.mjs`: alle Übergänge ohne Sprung, Schrift lesbar. `pruefen.py`: 80 bis 107,8 ohne Sprung und ohne Blitz. Was es davor noch meldet, sind Schläge und neue Dinge am Bildrand (8,53 · 25,37 · 33,17 · 39,17 · 48,17 · 53,73 · 68,87), das Ende des Schneebilds (78,73) und Schnitte im Clip (58,3 bis 63,1). Der Blitz bei 59,1 liegt im Clip selbst. 9,37 (Griff der Schublade) meldet es weiter mit 4 Feldern, der Finger verschwindet dort nicht mehr.

### Offen

- Einzelne Bilder über 250 ms, meist beim ersten Aufbau: 18,0 (≈1 s), 97,2 (≈0,5 s), 10,9 · 12,9 (≈0,35 s), 69,7 (0,3 s).
- H.20 bis H.23 sind langsam, der Median der Bewegung liegt von 53 bis 80 bei 0,7. Das ist der Clip und die Lehrstunde, beides bleibt so.
- `robotF` mit `crouch` drückt die Knie nach innen (`lib/robot.mjs`, gemeinsame Datei, nicht angefasst). Bis dahin statt `crouch` die ganze Figur stauchen.
- Clip C1: Standbild ab 14:08 und die Einblendung im Clip, siehe Abschnitt 4.

### Geänderte Geräusch-Momente

Alle stehen in `docs/geraeusche/hook.md`: 20,6 Baustelle in der Tür · 23,0 Tasse schleift · 30,7 Pfanne fällt in die Hand · 65,3 Schritt zurück vom Clip · 84,8 bis 86,9 fangen, stemmen, werfen, THE MIND · 90,3 / 90,9 / 91,5 drei Schubladen · 93,7 Laptop · 94,3 Blase · 96,7 Gesicht · 102,2 bis 107,1 Schritte, Maß, Brotdose, Flug zurück.
