# Film 116 · Motion-Kritik ganzer Film · Runde 1

0:00 bis 17:30,57, als ein Stück gesehen: 287 Zeilen mit je einem Bild, alle 199 Übergänge in je vier Bildern, die sieben Nähte Bild für Bild, dazu die 17 genannten Stellen. Nicht in Echtzeit mit Ton gesehen.

## 1. Noten

| | Note | Warum |
|---|---|---|
| Bild zeigt den Satz | 8,5 | Fast jede Zeile ist ohne Ton zu erraten. Kein falsches Wort, keine falsche Zahl gegen `faktencheck-v7.md` gefunden. |
| Stil | 8,5 | Korn, Licht und Körper halten vom Hook bis zum Endbild. Station 6 und 7 sind lange sehr hell und flieder. |
| Eigene Motive | 9 | Teller als Uhr, gelbe Brotdose, „Never.“, der Riese und der lange Tisch gehören nur diesem Film und kommen mit Sinn wieder. |
| Bewegung und Kamera | 8 | Landungen auf dem Wort, Stillstand 2,3 %. Zwischen 7:30 und 8:14 bewegt sich wenig. |
| Übergänge | 8,5 | Rund 88 von 199 gehen durch einen Gegenstand, das ist die Handschrift des Films. Vier runde Öffnungen in 18 Sekunden waren zu viel, drei sind ersetzt. |
| Abwechslung | 8 | Orte und Ausschnitte wechseln ständig. Zweimal fällt die Wiederholung auf: die beiden Zeitstreifen (7:30 bis 8:14) und das Spinnennetz (8.31, 9.04). |
| **Gesamt** | **8** | Sendefähig. Zur 9 fehlt ein Mittelteil, der so überrascht wie Hook, Station 8 und Schluss. |

## 2. Die fünf schwächsten Szenen

1. **4.17, 7:50 bis 8:14**: Mit 24 Sekunden das längste Bild des Films, dunkelblau, zwei Streifen, fast immer derselbe Aufbau. Hier hängt der Film durch. Vorschlag: bei „different work“ kurz an einen echten Tisch mit Hemd und Teller gehen, dann zurück auf den Streifen.
2. **Station 6 und 7 als Strecke, 9:30 bis 12:09**: Mittlere Helligkeit 160, davor 79 und danach 101. Jedes Bild trägt, zusammen wirkt es gleichförmig. Vorschlag: ein bis zwei Bilder in der Mitte in Abendlicht.
3. **6.14 und 6.16, 10:17,5 und 10:21,1**: ohne Übergang nur 0,8 und 0,7 s zu sehen. „A DEMO“ ist lesbar, aber knapp.
4. **10.08, 15:37,9**: ebenso 0,7 s. Als schnelle Aufzählung gewollt.
5. **9.04, 14:22**: Das Spinnennetz kam 20 Sekunden vorher schon in 8.31.

## 3. Muss (alles behoben)

1. **8.30, 13:59,03** (`lib/s8-pan.mjs`, `mishaps`): Zwei Zuschauer standen von einem Bild aufs nächste rechts unten. Die Menge wurde zu spät eingeschaltet, jetzt kommt sie vom Rand herein.
2. **10.01 und 10.07, 15:20 und 15:36** (`lib/s10.mjs`, `thumb`): Deine Fingerkuppen waren viel heller als deine Hände in 6.13, 8.26 und 10.37. Jetzt ist es dieselbe Haut.
3. **Endbild** (`lib/s10-street.mjs`, `LAST`, `RESTS`, `cameraAt`): SOON, Zettel und Tuch ragten in die Kachelstreifen, die Kamera stand erst ab 1036,6 still. Jetzt weiter hinten und ab 1035,9 ruhig.
4. **6.13→6.14, 6.15→6.16, 6.16→6.17** (`lib/s6-speed.mjs`, `oneToStage`; `lib/s6-weight.mjs`, `footToIron`, `footToBoards`): Kreis und Oval um Socke und Fuß. Das neue Bild öffnet sich jetzt in der Form des Gegenstands.

## 4. Kann

- 8.12, 12:53,4: Die Nadel springt beim Zeilenwechsel in einem Bild von „A“ zu „T“.
- 9.04: anderer Gag statt des zweiten Spinnennetzes.
- 4.17 und die helle Strecke, siehe Vorschläge oben. Beides wäre ein größerer Umbau.

## 5. Bleibt so

Die sieben Nähte (1:47 · 4:33 · 6:42,7 · 9:28,4 · 12:09,1 · 14:12 · 15:16,3) sind sauber. 10:04,7 bleibt rund, das ist der Lichtkegel der Arena. 2.04, 5:08, 5:55, 10:34, 11:18, 11:40, 11:50, 12:26 bis 12:39, 13:29, 14:22, 14:50, 10.13 und 16:55 bis 17:10: kein Fehler gefunden. „Du“ wird in 2.01 zum Röntgenbild, das ist gewollt.

## 6. Endbild, 1035,56 bis 1050,56

Geprüft in x 110 bis 770 und 1150 bis 1810, y 230 bis 924. **Beide Höhen sind ruhig.** Im Film-Plan (y 230 bis 600) liegen Hauswände mit stehenden Fenstern, bei der Studio-Lage (y 564 bis 924) Pflaster. Es bewegen sich nur Staub, zwei kleine Spatzen im Anflug (um 1037 und 1040) und 3 % Zoom über die ganze Zeit. In den Streifen liegt keine Schrift: SOON endet bei x 1149, nur das leere Ende des Schildes reicht etwa 8 px weiter. Am inneren Rand stehen außerdem die Schultern der beiden vordersten Gäste. Die Kacheln am besten erst ab 1036 zeigen, bis 1035,9 fährt die Kamera noch.

## 7. Prüfer

- `pruefen.py` über den ganzen Film: Bewegung im Median 0,83, p90 6,08, Stillstand 2,28 %, Helligkeit 103 (#123: 79 bis 90, wegen der hellen Stationen 6 und 7). 50 „harte Schnitte“ gemeldet, vier davon sind geplante Nähte, die übrigen fallen auf schnelle Übergänge und Schnitte in Clips (nicht jede Meldung einzeln nachgesehen, alle Übergänge aber im Bogen).
- 134 `SPRUNG`: 122 als Ausschnitt angesehen. Die übrigen zwölf liegen in Gruppen, deren Nachbarn geprüft sind (Clip ab 1:01, Zeitstreifen ab 7:50). Echt war 13:59,03 (behoben), klein ist 12:53,37 (Kann).
- `BLITZ` 0:59,1 bis 1:00,1 auf 22 % des Bildes: Schnitte im gezeigten Originalvideo, schon aus dem Hook bekannt. Vor dem Hochladen bewusst abnicken.
- `pruefen.mjs` über alle geänderten Stücke: kein Sprung, Schrift lesbar.
- Jedes zwölfte Bild der Vorschau mit dem heutigen Code verglichen. Sieben Stellen der Vorschau waren älter als der Code (H.23, 6.21, 6.29, 7.10, 8.19, 9.21, 10.24) und sind neu gerendert.

## 8. Was die Note hebt

4.17 einmal aus dem Streifen herausführen und die helle Strecke in Station 6 und 7 mit einem Abendbild brechen. Dann wäre der Mittelteil so stark wie Anfang und Schluss.

## 9. Für den Ton

Die Rückfahrt zum Endbild liegt jetzt auf 1034,7 bis 1035,9 statt 1035,0 bis 1036,4. `docs/geraeusche/s10.md` ist nachgezogen. Alle anderen Momente sind gleich geblieben.
