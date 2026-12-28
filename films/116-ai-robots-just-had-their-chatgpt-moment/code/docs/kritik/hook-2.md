# Motion-Kritik · Hook · Runde 2

H.01 bis H.30, 0:00 bis 1:47, dazu der Übergang H.30 → 1.01. Alles am 28.12. neu gerendert, mit `CHUNKS=hook,s1`. Die Noten standen fest, bevor der Bericht der ersten Runde geöffnet wurde.

## Noten (Stand vor dem Umbau dieser Runde)

| | Note | Warum |
|---|---|---|
| Bild zeigt den Satz | 8,5 | Fast jeder Satz ist ohne Ton zu erraten: Popcorn, “Never.” mit Tasse, Fragezeichen aus Zutaten, falsche Schubladen, goldene Linie in den Arm. In H.21 fällt der Kaffee aber nicht neben die Tasse, sondern neben den Tisch ins Leere |
| Stil | 8 | Ein Licht je Bild, Korn, große und kleine Formen. H.23 bis H.25 fällt ab: eine Scheibe auf einem Verlauf, ohne Raum. In H.28 steckt ein eckiger Stumpf in der Linse des Auges |
| Eigene Motive | 9 | Kein Treffer in der Motivliste. Die Schubladen von oben kommen zweimal, so will es der Plan |
| Bewegung und Kamera | 7,5 | Gewicht und Nachschwingen sitzen, die Hände greifen. Die ersten 1,9 s des Films sind aber fast ein Standbild (Stillstand 0 bis 12 s: 15,6 %), und in H.06 greift der Arm hinter der Brotdose durch |
| Übergänge | 7,5 | Meist sichtbare Verwandlungen. In H.28 → H.29 erscheint die Karte in zwei Bildern und schwebt in der Luft, bevor der Tisch da ist |
| Abwechslung | 8,5 | Ort, Maßstab und Blickwinkel wechseln ständig |
| **Gesamt** | **7,5** | **Nicht frei.** Fünf Muss-Punkte, zwei davon in den wichtigsten Bildern des Hooks (H.01, H.28) |

## Werkzeuge
- `pruefen.mjs`: im Hook kein Sprung, Schrift lesbar. Eine KANTE bei 1:48,48 am Ende von H.30 → 1.01 (siehe „Offen“).
- `pruefen.py`: 21 SPRUNG-Meldungen, alle gemeldeten im gezeichneten Teil am Ausschnitt oder im Bogen angesehen. Echt, aber klein ist 0:48,17 (Mantelsaum der Frau in H.13 wechselt in einem Bild das Licht). Der Rest sind schnelle Bewegungen und der echte Clip.
- KURZ: H.04 0,9 s, H.12 1,1 s, H.14 1,3 s, H.15 0,5 s, H.16 1,2 s, H.17 1,0 s frei. Die Sätze sind 1,3 bis 2,5 s lang, mehr gibt nur H.04 her.

## Die fünf schwächsten Szenen
1. **H.23 bis H.25, 1:21,6 bis 1:30:** Die Tafel klebt auf einem Verlauf, oben links glüht Licht ohne Lampe. Stattdessen: Sie hängt an einer Schnur in einer Werkstatt mit Lampe, Regal und Werkbank. `lib/hook-mind.mjs`, `wall`, `chart`.
2. **H.01, 0:00 bis 0:01,9:** Zwei Sekunden lang geschieht fast nichts. Stattdessen: Die Kamera kommt vom ersten Bild an heran, und der dunkle Riese hebt die Pfanne auf den Herd. `lib/hook-kitchen.mjs`, `homeCamera`, `atTheStove`.
3. **H.28 mit H.29, 1:37,4 bis 1:40,5:** Der Strahl beginnt mit einem eckigen Stumpf mitten in der Linse, danach springt die Karte ins Bild. Stattdessen: Das Licht löst sich vom Rand des Glases, und die Karte kommt von oben in dieses Licht. `lib/hook-now.mjs`, `beam`, `theirs.out`.
4. **H.03, 0:08,1 bis 0:10,4:** Ein einzelner Kegel zieht die Schublade auf, ein Fremder sieht einen Holzpflock. Stattdessen: zwei Finger nebeneinander, dann ist es eine Hand. `lib/hook-kitchen.mjs`, `theDrawer`.
5. **H.21, 1:15,8 bis 1:17,6:** Der Strahl endet links vom Tisch in der Luft, die Pfütze liegt woanders. Stattdessen: Er trifft die Tischplatte deutlich neben der Tasse, dort wächst die Pfütze. `lib/hook-lesson.mjs`, `lesson`.

## Muss
1. H.01, 0:00 bis 0:01,9: Bewegung ab dem ersten Bild.
2. H.07, 0:21,3 bis 0:22,5: Der Helm des Bauarbeiters sieht aus wie ein Schnabel.
3. H.21, 1:15,8 bis 1:17,6: Der Kaffee landet auf dem Tisch, dort, wo die Pfütze ist.
4. H.28, 1:37,4 bis 1:39,7: Der Strahl kommt aus der ganzen Linse, kein eckiger Stumpf im Auge.
5. H.28 → H.29, 1:40,0 bis 1:40,5: Die Karte springt nicht mehr ins Bild und schwebt nicht vor dem Tisch.

**Zurückgenommen:** Zuerst stand hier ein sechster Punkt, die Brotdose in H.06 gehe durch die Tischplatte. Das war falsch gesehen. Im Bild in voller Größe und im Code geht er vor dem Tisch vorbei, die Dose vor ihm. Übrig blieb nur ein kleiner Fehler: Bei 0:18,7 griff der Unterarm hinter der Dose durch. Die Noten sind deshalb nicht geändert.

## Kann
1. H.23 bis H.25: ein Raum um die Tafel.
2. H.03: zwei Finger statt einem.
3. H.22, 1:19,3: Die goldene Linie läuft dem Roboter quer über das Auge. Besser hinter dem Kopf vorbei in die Schulter.
4. H.04, 0:12,7: etwas mehr freie Zeit.
5. H.13, 0:48,17: Mantelsaum ohne Lichtwechsel.

## Bleibt so
H.02 · H.05 mit den sieben Abenden · H.08 die offene Hand mit der Pfanne · H.09 · H.10 · H.11 · H.12 · H.13 · H.14 · H.15 · H.16 · H.19 · H.20 · H.26 · H.27 · H.30 mit Maßband und Dose · die Übergänge H.06 → H.07, H.12 → H.13, H.27 → H.28.

## Für eine Note mehr
Die ersten zwei Sekunden müssen ziehen, und die Tafel braucht einen Ort. Danach fehlt vor allem Zeit: Zwischen 0:49 und 0:58 wechseln vier Bilder in neun Sekunden.

## Umbau
Vom selben Kritiker gebaut. **Die neue Note gibt jemand anderes.**

| Punkt | Was jetzt zu sehen ist | Datei |
|---|---|---|
| Muss 1, H.01 | Die Kamera fährt vom ersten Bild an heran, er senkt die Pfanne bis 0:01,2 über den Brenner. Stillstand 0 bis 24 s: 0 % | `hook-kitchen.mjs` |
| Muss 2, H.07 | Schutzhelm mit Kuppel und kurzem Schirm | `hook-trades.mjs` |
| Muss 3, H.21 | Der Tisch reicht weiter nach links, der Strahl trifft die Platte, dort wächst die Pfütze und tropft über die Kante | `hook-lesson.mjs` |
| Muss 4, H.28 | Der Strahl beginnt am Rand der Linse und folgt ihrer Rundung, auch wenn der Kopf hochfährt | `hook-now.mjs` |
| Muss 5, H.29 | Die Karte kommt von oben ins Bild und steht bei 1:40,6 auf dem Tisch | `hook-now.mjs` |
| Kann 1, H.23 bis H.25 | Werkstatt: Bretterwand, Lampe über dem Lichtfleck, Werkbank mit Werkzeug, Regal mit einem Ersatzkopf | `hook-mind.mjs` |
| Kann 2, H.03 | Zwei Finger haken den Griff, einer tippt die Ecke gerade | `hook-kitchen.mjs` |
| Kann 3, H.22 | Die goldene Linie läuft unter dem Kinn in die Schulter und genau durch Oberarm, Ellbogen und Hand | `hook-lesson.mjs` |
| Kann 4, H.04 | 1,3 s frei statt 0,9 s | `hook-evenings.mjs` |
| H.06 | Die Hand kommt von oben an den Henkel | `hook-evenings.mjs` |

Geprüft: beide Prüfer über alle geänderten Stellen, dazu 9.16 und 10.23 bis 10.25, die Teile aus `hook-lesson.mjs` benutzen. Kein neuer Sprung. In `docs/geraeusche/hook.md` sind H.01 (Pfanne) und H.29 (Karte) nachgezogen.

## Offen
- **KANTE bei 1:48,48, Ende von H.30 → 1.01:** In den Ecken verschwinden zwei dünne Streifen des Cyan-Rings in einem Bild. Der Übergang selbst sitzt in `lib/s1-measure.mjs`, also bei Station 1.
- H.13, 0:48,17: Der Mantelsaum wechselt in einem Bild das Licht. Klein, nicht angefasst.
- H.18: Das Schild am Clip sagt „Demo film, 2026“ und „17 Dec 2026“ (`lib/footage.mjs`), in `docs/MOTION.md` steht „PHYSICAL INTELLIGENCE · π1 FILM · 2026“. Eins von beiden angleichen.
- H.12 bis H.17 haben weiter nur 0,5 bis 1,3 s frei, die Sätze sind so kurz.
- Bilder in voller Größe brauchen 120 bis 190 ms, im Übergang H.28 → H.29 rund 350 ms (gemessen, während andere mitrechneten). Dort stehen Kopf und Tisch gleichzeitig im Bild.
