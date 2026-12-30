# Hook · Kritik Runde 3 (Schlussnote)

H.01 bis H.30, 0:00 bis 1:47,6. Benotet wurde der abgegebene Stand (Vorschau `kritik-hook-2/hook-umbau.mp4`, dazu Einzelbilder in voller Größe). Die Noten standen fest, bevor `hook-1.md` und `hook-2.md` gelesen wurden.

## Noten

| Was | Note | Warum |
|---|---|---|
| Bild zeigt den Satz | 8,5 | Fast jeder Satz ist ohne Ton zu erraten. Am stärksten: H.05 sieben Abendstücke, H.09 Popcorn, H.21 und H.22 daneben und getroffen, H.26 falsche Schubladen |
| Stil | 8,5 | Ein Licht je Bild, Körper mit heller und dunkler Seite, extreme Maßstäbe. Schwächer als die Referenz: Lichthof mit sichtbaren Ringen in H.22 (1:19 bis 1:21) |
| Eigene Motive | 9 | Nichts aus der Motivliste anderer Filme. Schubladen, Herd und Tasse kehren wieder, weil der Plan es so will |
| Bewegung und Kamera | 8 | Gewicht und Nachschwingen stimmen. Der Mantel schaltet in H.13 in einem Bild um, H.22 und H.11 stehen kurz still |
| Übergänge | 7,5 | Die Ideen sind sehr gut. Zwei Übergänge haben aber ein Bild, in dem etwas aufspringt: H.11 → H.12 (0:43,77) und H.19 → H.20 (1:08,87) |
| Abwechslung | 8,5 | Schnitt, Draufsicht, ganz nah, Untersicht, Seitenansicht wechseln ständig |
| **Gesamt** | **8** | Sendefähig. Die Muss-Punkte unten sind klein und werden in dieser Runde behoben |

Runde 2 gab 7,5.

## Die fünf schwächsten Szenen
| Szene | Was stört | Was stattdessen | Wo |
|---|---|---|---|
| H.11 → H.12, 0:43,77 | Die Tischplatte steht in einem Bild 240 px hoch da, Dampf und Schatten der Tasse sind im selben Bild weg | Die Platte klappt aus der Kante der Theke auf, Dampf und Schatten gehen vorher | `hook-house.mjs`, `flat.out` |
| H.22, 1:19 bis 1:21 | Lichtringe um die goldene Linie, danach steht das Bild | Körniger Schein, die Linie zieht gleichmäßig in den Arm, der Blick kriecht weiter | `hook-lesson.mjs`, `armLight` · `hook-coffee.mjs`, `watching` |
| H.19 → H.20, 1:08,87 | Der Fernseher ist nach drei Bildern einfach da, am Rand der Röhre blaue Sicheln | Das Gehäuse schiebt sich von den Rändern herein, das Bild wölbt sich zur Röhre | `hook-coffee.mjs`, `glassWindow` |
| H.29, 1:40 | Die Karte „? MIN“ verdeckt Glas und Messer | Sie steht weiter rechts, das ganze Gedeck ist frei | `hook-now.mjs`, `question` |
| H.15, 0:52,3 | Nur 0,5 s frei, Brett, Gemüse, Batterien und Fernbedienung zugleich | Nur mit mehr Sprechzeit zu lösen, so gelassen | `hook-proof.mjs` |

## Muss
1. **H.13, 0:48,17:** Der Mantelsaum wechselt in einem Bild das Licht.
2. **H.30, 1:44,2:** Derselbe Fehler an deinem Mantel, dazu ein Knick an der Hüfte.
3. **H.11 → H.12, 0:43,77:** Die Tischplatte springt auf.
4. **H.19 → H.20, 1:08,87:** Der Fernseher springt auf.
5. **H.28 → H.29:** 200 bis 350 ms je Bild, dazu einzelne Spitzen.

## Kann
1. H.22: Lichtringe weg.
2. Stillstand in H.11, H.20, H.22.
3. H.29: Karte weiter nach rechts.
4. H.14 → H.15, 0:52,2: Die Fernbedienung blendet durchsichtig über dem Lauch ein.
5. H.26, 1:33,0 bis 1:33,7: Nach dem Lichtausfall steht das Bild 0,7 s. Hier passt es zum Satz.

## Bleibt so
H.01 bis H.10 mit Pfanne, sieben Abenden und Popcorn · H.12 „Never.“ · H.14 · H.16 · H.17 · Clip mit Aufschrift · H.21 · H.23 bis H.25 Werkstatt · H.26 falsche Schubladen · H.27 → H.28 · H.30 Maßband · H.06 → H.07 · H.12 → H.13.

## Für eine Note mehr
Zwischen 0:49 und 0:58 wechseln vier Bilder in neun Sekunden, dort fehlt Zeit zum Hinsehen. Das löst nur der Text oder ein Bild weniger. Danach wären die Helligkeit (78, Ziel ab 79) und mehr Ruhe nach den großen Bildern dran.

## Für die anderen Teile
- `personS`: `bow` darf nie bei 0 beginnen. Sobald es nicht mehr 0 ist, wird der Mantel anders zugeschnitten und springt in einem Bild. Für ein Vorbeugen `lean` nehmen oder `bow` von Anfang an fest setzen.
- `sh()` und `orb()`: Eine Farbe oder Härte, die sich mit der Zeit ändert, malt in jedem Bild ein neues Kornbild (rund 100 ms). Deckkraft und Ort dürfen sich ändern, Farbe und Härte nur in wenigen Stufen.
- `trail()` aus `things.mjs` zeigt ganz nah oder sehr breit sichtbare Ringe. Dann lieber `halo`-Punkte entlang der Linie, wie `armLight`.
- Ein Bild im Bild (`nested`): Das Fenster darf nie größer sein als das innere Bild, sonst ragen dessen Figuren über den Rand.

## Umbau
Vom selben Kritiker gebaut. **Die Noten oben gelten für den Stand davor, der neue Stand hat keine neue Note.**

| Punkt | Was jetzt zu sehen ist | Datei |
|---|---|---|
| Muss 1, H.13 | Sie neigt sich als Ganzes, der Mantel bleibt ein Stück | `hook-house.mjs` |
| Muss 2, H.30 | Du beugst dich als Ganzes, kein Knick, kein Lichtwechsel | `hook-now.mjs` |
| Muss 3, H.11 → H.12 | Die Platte klappt ab 0:43,73 aus der Kante auf, die Tasse steht darauf und springt dann ab | `hook-house.mjs`, `hook-flat.mjs` (neu: `haze`, ohne Angabe wie bisher) |
| Muss 4, H.19 → H.20 | Zuerst ist das Fenster genau das Bild, dann kommen die Seiten herein und wölben sich zur Röhre. Keine Sicheln mehr | `hook-coffee.mjs`, `hook-lesson.mjs` (Bildbreite 744 statt 700) |
| Muss 5, H.28 → H.29 | Sieht gleich aus. Der Kopf wird einmal gemalt, der Tisch erst, wenn er im Bild ist, die Farbe des Strahls geht in vier Stufen über. Zeit je Bild 55 bis 210 ms, Median 113 statt 234 | `hook-now.mjs` |
| Kann 1, H.22 | Körniger Schein ohne Ringe. Das Ende der Linie läuft ab 1:19,3 nach und ist bei 1:19,7 im Arm, vorher war es in zwei Bildern weg | `hook-lesson.mjs`, `hook-coffee.mjs` |
| Kann 2 | Der Blick kriecht in H.11, H.20, H.21 und H.22 weiter. Stillstand im ganzen Hook 2,0 % statt 3,8 % | `hook-house.mjs`, `hook-coffee.mjs` |
| Kann 3, H.29 | Glas und Messer sind frei | `hook-now.mjs` |

Geprüft: `pruefen.mjs` über 0:40 bis 0:58, 1:06 bis 1:30 und 1:36 bis 1:49, dazu 16:23 bis 16:40 (10.22 und 10.24 benutzen die Wohnung und den Fernseher): kein Sprung, Schrift lesbar. `pruefen.py` über den ganzen Hook: 0:43,77, 0:48,17 und 1:08,87 sind weg. Neu gemeldet wird 1:46,37, das ist die schnelle Fahrt am Mantel vorbei. Die übrigen Meldungen sind schnelle Bewegung oder Schnitte im echten Clip.

## Offen
- 1:48,48, Ende von H.30 → 1.01 (`lib/s1-measure.mjs`, nicht von mir geändert): Die Kante am rechten Rand meldet der Prüfer nicht mehr.
- **H.19 → H.20** rechnet rund 250 ms je Bild, dazu ein einzelnes Bild mit mehreren Sekunden, in dem der Fernseher sein Programm neu malt. Zwei volle Szenen stehen zugleich im Bild. Gemessen, während andere mitrechneten.
- H.28 → H.29 hat noch sechs bis acht einzelne Bilder mit 230 bis 580 ms, in denen Kornbilder zum ersten Mal gemalt werden.
- H.12 bis H.17 haben weiter nur 0,5 bis 1,3 s frei, H.28 1,5 s.

## Geräusche
Nur H.22 nachgezogen: Die goldene Linie läuft von 78,7 bis 79,7, ab 79,3 zieht ihr Ende nach. Alle anderen Momente liegen, wo sie lagen.
