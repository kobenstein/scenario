# Motion-Kritik · Film 113 „The Biggest AI Boom Has Barely Begun“

Acht Abschnitte, jeder von einem eigenen Kritiker mit frischem Kontext geprüft (Opus 5.6, Denkstufe max, Maßstab `bausatz/PRUEFPUNKTE.md` und `KRITIKBRIEF.md`). Die vollen Berichte stehen in `kritik/`.

## Letzte Note je Abschnitt

| Abschnitt | Zeit | Runden | Letzte Gesamtnote | Offene Muss-Punkte | Bericht |
|---|---|---|---|---|---|
| Hook | 0:00 bis 1:42 | 2 | 8,5 | keiner, die sechs aus Runde 2 sind eingebaut | `kritik/hook-r2.md` |
| Station 1 | 1:42 bis 4:06 | 3 | 8, mit den Änderungen des Kritikers 8,5 | keiner, zwei eingebaut | `kritik/s1-r3.md` |
| Station 2, Teil a | 4:06 bis 6:31 | 3 | 8,5 | keiner, einer eingebaut | `kritik/s2a-r3.md` |
| Station 2, Teil b | 6:31 bis 8:30 | 2 | 8,5 | keiner, drei eingebaut | `kritik/s2b-r2.md` |
| Station 2, Teil c | 8:30 bis 10:57 | 2 | 8,5 | keiner, drei eingebaut | `kritik/s2c-r2.md` |
| Station 3, Teil a | 10:57 bis 13:12 | 2 | 7,5, mit den Änderungen des Kritikers 8 | keiner, sechs eingebaut | `kritik/s3a-r2.md` |
| Station 3, Teil b | 13:12 bis 15:55 | 2 | 7,5, mit den Änderungen des Kritikers 8,5 | keiner, alle eingebaut | `kritik/s3b-r2.md` |
| Schluss | 15:55 bis 18:30 | 2 | 8, mit den Änderungen des Kritikers 8,5 | keiner, alle eingebaut | `kritik/sS-r2.md` |

Die Noten „mit den Änderungen“ hat der Kritiker am selbst gebauten und gerenderten Stand vergeben. Diese Änderungen sind unverändert im Film. Nach dem Einbau hat kein Kritiker den Film noch einmal gesehen, nur die Prüfung unten.

## Prüfung nach der letzten Runde

Grundlage ist die Vorschau 5, der ganze Film mit Bewegungsunschärfe in halber Größe.

- Alle geänderten Stellen in Bewegung angesehen, dazu 94 Ausschnitte, die `pruefen.py` als Sprung meldet. Echt war einer: Das Buch „IN AND OUT“ stand bei 14:22,6 in einem einzigen Bild da. Es steigt jetzt von unten auf.
- Doppeltes Bild des Kopfes bei 11:16,2: eine Verschiebung lief in das nächste Bild hinüber. Behoben in allen Hilfen, die direkt ins Bild malen.
- Helle Haarlinien an den Kanten von Übergängen: Beide Bilder werden jetzt am Stück eingesetzt. 214 Übergänge an je drei Stellen verglichen (642 Bilder), 504 gleich, die größten Abweichungen in Folge angesehen.
- Bewegungsunschärfe: 183 schnelle Stellen, an der Vorschau neu gemessen, zwei fehlende ergänzt.
- Blitze gibt es nur in Station 2a (4:33 bis 4:36, 5:06 bis 5:08, 5:44 bis 5:47), höchstens zwei je Sekunde, erlaubt sind drei.

| Abschnitt | Bewegung, Median | Bewegung, 90 % | Stillstand |
|---|---|---|---|
| Hook | 1,26 | 5,41 | 1,2 % |
| 1 | 1,51 | 6,21 | 0,9 % |
| 2a | 1,65 | 5,98 | 0,9 % |
| 2b | 1,25 | 5,61 | 2,4 % |
| 2c | 0,83 | 4,90 | 0,8 % |
| 3a | 1,07 | 4,09 | 0,8 % |
| 3b | 1,23 | 5,29 | 0,1 % |
| Schluss | 0,91 | 4,73 | 1,4 % |

Tempo nach Jakobs Hinweis vom 24.12. (minimal ruhiger, sonst so lassen): im Hook sieben Übergänge 10 bis 35 % länger, in den Stationen 4 bis 4,7 s je Bild.

Modell-Sperre am 25.12. um 11:36 Wien: FREI (`modell-nachweis.json`).

Motion-Kritik ✓ – frei zum Render
