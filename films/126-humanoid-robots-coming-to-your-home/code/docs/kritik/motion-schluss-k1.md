# Motion-Kritik · Film 126 · Schlusskritik Stück K1

0:00 bis 4:34,5 · hook, hook2, s1a, s1b · H.01 bis 1.68 · 1.1.2027 · Modell: claude-opus-5-6

Grundlage: `master.mp4` in 1080p mit Untertiteln, `film.mp4`, alle Bögen, rund 140 Einzelbilder in voller Größe, jeder Übergang Bild für Bild, die Geräuschliste. Nichts an diesem Film gebaut. Zur Ehrlichkeit: Die Notentabelle der Vorrunden in STAND.md habe ich beim Einlesen gesehen, bevor meine Noten standen. Die Berichte selbst habe ich erst danach geöffnet.

## 1. Noten je Teil

| Teil | Vorrunde | Film, wie er jetzt ist | nach dem Ausbessern | Urteil |
|---|---|---|---|---|
| hook + hook2 (H.01 bis H.22) | 7,5 (R3) | 8,5 | **9** | frei |
| s1a (1.01 bis 1.34) | 7,5 (R2) | 8 | **8,5** | frei, dritte und letzte Runde |
| s1b (1.35 bis 1.68) | 8 (R2) | 8,5 | **9** | frei |

Die Spalte „nach dem Ausbessern“ ist meine eigene Einschätzung, ich habe selbst ausgebessert. Für die Freigabe zählt die mittlere Spalte mit den erledigten Muss-Punkten.

**Film, wie er jetzt ist, im Einzelnen** (festgelegt vor dem Öffnen der alten Berichte, Motive vor den Referenzbildern):

| Teil | Bild zeigt den Satz | Stil | Eigene Motive | Bewegung und Kamera | Übergänge | Abwechslung | Gesamt |
|---|---|---|---|---|---|---|---|
| hook + hook2 | 9 | 8,5 | 9 | 8,5 | 9 | 9 | **8,5** |
| s1a | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 | 8,5 | **8** |
| s1b | 9 | 9 | 9 | 8,5 | 9 | 9 | **8,5** |

Abzüge: im Hook das Typenschild unter dem Untertitel, die messerscharfe Kontur um die unscharfe Dose und springende Tropfen; in s1a die Lücke an der Bürste und die Löcher in der Hand; in s1b die Fäden vor dem Rücken und die leeren Schuhe. Alles davon ist ausgebessert.

## 2. Gesamteindruck in zwei Sätzen
Das Stück ist sendefähig und stellenweise herausragend: Jedes Bild hat eine eigene Idee, ein Licht und einen klaren Maßstab, und die Übergänge führen wirklich von einem Ding ins nächste. Was in 1080p noch störte, waren kleine Handwerksfehler an Nahtstellen (Fäden, Bürste, Hand, Schuhe), keine falschen Bilder.

## 3. Die ersten 30 Sekunden, doppelt so streng
- **Erstes Bild fehlerfrei?** Fast. Zwei fliegende Tropfen standen in Bild 0 wie Kerzenflammen auf der halben Wand und an der Hand der Person. Beide sind jetzt weg. Übrig ist ein blasser Schattenrest neben dem Rumpf, 8 × 35 px, den man nur vergrößert findet.
- **Versteht man ohne Ton, was los ist?** Ja. Riese mit Klobürste im goldenen Fenster, winziger Mensch davor, dazu A ROBOT IN YOUR BATHROOM und nach 3,5 s IT JUST FROZE. Danach Straße im Tropfen, Klingel, geteiltes Schlafzimmer, Pillen und Kinderzimmertür, Typenschild, erstarrter Arm, gerissener Faden: lückenlos lesbar.
- **In jeder Sekunde etwas los, ohne zu hetzen?** Ja. Die einzige Ruhe (3,6 bis 4,4) ist das Einfrieren selbst. Am dichtesten ist 21,0 bis 22,7 (MACHINE ist erst ab 21,65 ganz frei lesbar und ab 22,03 fährt die Kamera hinein), das gesprochene Wort fängt es auf.

## 4. Die fünf schwächsten Stellen (vor dem Ausbessern)
1. **1.65** (261,3 bis 266,4): Der Faden und später alle hundert Fäden endeten 25 px vor seinem Rücken in der Luft.
2. **1.09** (84,0 bis 90,9): Zwischen Stiel und Bürstenkopf klaffte ein Spalt, man sah die Wand hindurch.
3. **1.27** (132,6 bis 133,2): bis zu drei Löcher in der greifenden Hand.
4. **H.08** (21,0 bis 22,1): Die helle Rahmenlinie des Typenschilds lief mitten durch „It's a machine.“
5. **1.47** (187,5 bis 190,0): Joe und Anna standen hinter ihren Schuhen statt darin.

## 5. Muss
Kein Muss-Punkt ist offen. Auch alle Muss-Punkte der Vorrunden sind im Film erledigt (angesehen: 1.05, 1.13/1.14, 1.22 auf 1.23, 1.43, 1.48, 1.50, 1.51, 1.53, 1.57/1.58, 1.60, 1.67, Name in C5).

| Zeile | Sekunden | Was war | Was ist jetzt | Datei |
|---|---|---|---|---|
| H.01 | 0,0–4,9 | zwei „Kerzenflammen“ im allerersten Bild; in jedem Schwung wechselten frische Tropfen in den ersten 0,2 s Größe und Bahn (153 Sprünge bis 95 px) | erstes Bild sauber, jeder Tropfen bleibt auf seiner Bahn | `lib/hook_parts.mjs`, `spray()` |
| H.08 | 21,0–22,7 | Rahmenlinie des Schilds durch den Untertitel | Kamera 7 % weiter zurück, Schild endet bei y ≈ 930, Untertitel beginnt bei 942 | `lib/hook_parts.mjs`, `slits()`, `throughTheScrew()`; gemeinsam: `lib/robot_views.mjs`, `giantBack()` mit neuer Option `more`, Standard 0 = altes Bild |
| 1.09, 1.10 | 84,0–90,9 | Spalt zwischen Stiel und Kopf, Rand des Halters fehlte vor der Bürste | Zapfen immer gezeichnet, vordere Randhälfte liegt davor | `lib/s1a_parts.mjs`, `armBrush()`, `brushCup()` |
| 1.27 | 132,6–133,2 | Löcher in der Hand | Hautschatten hinter den geschlossenen Fingern | `lib/s1a_parts.mjs`, `laundress()` |
| 1.65 | 261,3–266,4 | Fäden enden in der Luft | Fäden laufen in die Lüftungsschlitze im Rücken | `lib/s1b_parts.mjs`, `harp()` |

## 6. Kann
**Erledigt**

| Zeile | Sekunden | Was | Datei |
|---|---|---|---|
| H.06 | 17,5–19,0 | Pillendose und Ablage sind wirklich unscharf, ohne scharfe Kontur | `lib/hook_parts.mjs`, `pillsAndDoor()` |
| 1.45, 1.46 | 185,2–186,5 | Schatten von Rohrzange und Kinderbuch wartet auf der Matte, vorher fiel er mit | `lib/s1b_parts.mjs`, `wrench()`, `pictureBook()` |
| 1.47 | 187,5–190,0 | Joe und Anna stehen in ihren Schuhen (so steht es in der Bildliste), beide 30 bis 50 px weiter links | `lib/s1b_parts.mjs`, `visitors()`, `pair()` |
| 1.51 | 198,2–200,6 | alle drei Denkpunkte im Glas des Visiers, vorher lag der linke halb auf dem Metallrahmen | `lib/s1b_parts.mjs`, `filling()` |

**Offen, mit Absicht gelassen** (klein, oder die Änderung wäre nicht klar besser)
- H.01: blasser Armschatten ragt neben dem Rumpf 8 px auf das Fenster (1224–1232, 375–412). Kommt aus der gemeinsamen Roboterzeichnung.
- H.04, 12,7: zwei gelbe Halbkreise am Mantelsaum (1662 und 1745, 833).
- H.08: Während die Kamera zurückweicht (21,3 bis 21,65), zieht MACHINE noch kurz hinter dem Untertitel vorbei.
- H.13: kleine Kerbe im Schulterschatten (1405, 530), fast unsichtbar.
- 1.27: Glastür ein Bild lang genau von der Kante (132,80 und 133,33 bis 133,37); bei 133,10 15 px Sockenbund zwischen den Fingern.
- 1.52: Arme strecken sich beim Absetzen des Korbs in einem Bild durch (202,90 bis 202,93), in Bewegung nicht zu sehen.
- 1.54: IN 8 HOURS steht nur rund 0,8 s, knapp an der Grenze.
- 1.59: Die Wanderer treten auf der Stelle (238,1 bis 240,2), winzig.
- 1.64: zwei kleine Zacken in der Handplatte (640, 355), zwei goldene Splitter unter der Wanne.
- 1.66: steht nur 1,4 s, ist aber dasselbe Bild wie 1.65.

Nichts davon braucht ein neues Bild.

## 7. Bleibt so
H.01 bis H.03 · H.09 bis H.12 · H.13 bis H.16 · 1.01 bis 1.03 (Thumbnail-Bild) · 1.06 bis 1.08 · 1.10 bis 1.16 · 1.18 bis 1.26 · 1.28 bis 1.43 · 1.48 bis 1.50 · 1.53 bis 1.57 · C4 auf 1.59 (Clip wird Kurve wird Bergkamm) · 1.62 bis 1.64 · 1.66 bis 1.68. Idee, Ausschnitt und Zeit nicht anfassen.

## 8. Geräusche, die nicht zum Bild passen
„Richtig“ = Zeit im Bild. Kein Bild wurde für ein Geräusch verschoben. Alle übrigen Geräusche meines Stücks passen (höchstens 0,1 s).

| Liste | Geräusch | im Bild | richtig | Abweichung |
|---|---|---|---|---|
| 21,93 | letzte Schraube | dreht 21,53 bis 21,75 | 21,60 | 0,3 s zu spät (läge unter „machine“) |
| 34,51 | leere Handschuhe | füllen sich 33,95 bis 34,15, heben sich 34,25 | 34,25 | 0,26 s zu spät (läge unter „overheated“) |
| 47,48 | Klingelringe | starten 46,37 · 46,77 · 47,20 · 47,63 | 47,63 | 0,15 s zu früh |
| 52,55 | Griff der kleinen Tür | unten bei 52,27 | 52,27 | 0,28 s zu spät (läge unter „in?“) |
| 64,06 | Namensschild landet | an der Kante 64,63 | 64,63 | 0,57 s zu früh |
| 64,48 | kleine Tür springt auf | 65,07 | 65,07 | 0,59 s zu früh |
| 96,86 | Bürstenkopf rollt und bleibt liegen | rollt 96,15 bis 96,95 | 96,40, Ende bei 96,95 | 0,46 s zu spät |
| 106,41 | Spülmaschine meldet END | erst ab 106,77 im Bild | 106,77 | 0,36 s zu früh |
| 128,48 | Schiebetür des Vans | öffnet 128,67 bis 128,95 | 128,67 | 0,19 s zu früh |
| 147,82 | Papierkette faltet sich auf | 147,13 bis 147,60 | 147,15 | 0,67 s zu spät |
| 156,54 | Scheinwerfer geht an | 157,47 bis 157,60 | 157,50 | 0,96 s zu früh |
| 185,03 | Rohrzange | schlägt 185,48 auf | 185,48 | 0,45 s zu früh |
| 198,31 | kleine Tür in der Brust | springt 198,60 auf | 198,60 | 0,29 s zu früh |
| 224,45 | Ecke des Notizblocks | Finger ziehen 224,75 bis 225,65 | 224,75 | 0,30 s zu früh |
| 260,91 | drei cyanfarbene Punkte verlöschen | verlöschen 260,40 bis 260,60 | 260,10, Ende bei 260,55 | 0,8 s zu spät |

## 9. Urteil zu jedem Werkzeugfund
**pruefen.txt, 17 Sprünge, alle als Ausschnitt angesehen, alle harmlos:** 10,80 · 22,57 · 22,70 Fahrt durch Schraube und Schulter · 26,00 Beginn der Fahrt in den Rücken · 34,93 · 35,00 Aufsicht fährt auf · 39,63 Brillengläser verschmelzen · 65,10 Schrift leuchtet auf · 69,03 · 69,30 Fahrt in den Prospekt · 80,67 Arm beugt sich · 92,47 Bürstenkopf fällt · 121,17 Vorhang · 129,17 Rampe fährt aus · 135,07 Fuß · 138,40 Zähler · 174,30 Schwenk.

**Harte Schnitte:** 59,10 · 60,43 (im Originalclip C5) · 151,10 (Werbepause) · 230,40 (im Originalclip C4) · 274,57 (Werbepause). Alle gewollt. Beide Werbepausen: letztes Bild ruhig, kein Zwischenbild.

**blitz.txt, 432 Zeilen in rund 85 Gruppen, jede Gruppe mit fünf Bildern angesehen:** ein echter Fund, 185,30 und 186,10 (Schatten fällt mit, ausgebessert). Alle anderen sind durchgehende schnelle Bewegung, harmlos: 5,10 · 7,70 · 8,27 · 10,70 · 11,37 · 15,70 · 15,93 · 21,03 · 21,53 · 22,07 · 22,50 · 22,77 · 24,97 · 25,87 · 27,67 · 27,83 · 28,00 · 29,63 · 30,43 · 31,17 · 31,87 · 32,97 · 34,20 · 34,93 · 35,80 · 37,33 · 37,53 · 37,80 · 39,40 · 40,73 · 41,50 · 53,47 · 69,20 · 72,50 · 74,47 · 76,50 · 85,17 · 87,97 · 90,50 · 92,40 · 95,97 · 99,13 · 100,97 · 106,50 · 109,03 · 121,07 · 123,87 · 127,53 · 133,20 · 135,00 · 135,20 · 137,10 · 138,53 · 140,00 · 147,40 · 152,33 · 154,43 · 160,87 · 167,07 · 174,13 · 176,40 · 178,10 · 182,20 · 183,23 · 183,53 · 184,17 · 187,60 · 187,93 · 190,10 · 190,47 · 197,10 · 197,70 · 203,13 · 203,70 · 207,53 · 223,43 · 235,10 · 241,70 · 242,30 · 246,10 · 254,33 · 260,80 · 261,17 · 261,97.

Die springenden Tropfen in H.01 hat kein Werkzeug gemeldet, sie sind zu klein. Gefunden beim Lesen von `spray()`. Dasselbe Muster (Zufallszahl erst nach einer Bedingung ziehen) habe ich in allen Dateien des Films gesucht: sonst nirgends mit Zeitbezug.

**Über die geänderten Strecken:** `pruefen.mjs` (KANTE, LEER, SCHRIFT, WORT) über 0–8 · 17–24 · 83–92 · 131–136 · 184–191 · 197–203 · 259–268 ohne Fund. `pruefen.py`, `blitz.py` und `zurueck.py` über elf neue Läufe: nur schnelle Bewegung, jede Stelle Bild für Bild gesehen.

## 10. Wie die Änderungen geprüft sind
- Jede Stelle in 1080p gerendert und Bild für Bild angesehen, samt Naht davor und danach, mit den echten Untertiteln darüber.
- Was der Film mit Bewegungsunschärfe rendert, zusätzlich so gerendert: 0,0–5,2 · 18,6–19,6 · 21,9–22,9 · 200,2–201,0 · 260,5–262,0. Sauber.
- Alter gegen neuer Code, rund 120 Standbilder, Bildpunkt für Bildpunkt: An allen Streckenrändern und außerhalb der Strecken ist nichts anders. Auch 1.11 bis 1.15 (gleiche Bürste) ist unverändert.
- Kein hörbares Ereignis ist gewandert: Landezeiten, Schraube und Schnitte sind geblieben.
- `aenderungen.diff` passt mit `patch -p1` auf eine frische Kopie (Ergebnis gleich meiner Kopie) und im Trockenlauf auf das Original.
- Einzige gemeinsame Datei: `lib/robot_views.mjs`. `giantBack()` benutzt im ganzen Film nur der Hook.

- Einbauen: im Ordner `code` des Films `patch -p1 < /tmp/claude-0/f126/kritik/k1-schluss/aenderungen.diff`, danach die Strecken aus `strecken.txt` neu rendern (40 s Film).

## 11. Was erst der ganze Film zeigt
Nähte H.22 auf C5, C5 auf 1.01, 1.57 auf C4, C4 auf 1.59 und beide Werbepausen: sauber. Wiederkehrende Ideen stören nicht: Die kleine Tür in der Brust (1.01, 1.51, 1.55) entwickelt sich weiter, die Schilder an Stangen (1.59 bis 1.63) sind eine gewollte Reihe, der Duschvorhang (1.62 bis 1.64) ist ein durchgehendes Ding, die Massenbilder (1.21, 1.53, 1.56, 1.67) liegen weit genug auseinander.

## 12. Jedes Wort im Bild
Alle Zeichenketten gegen `faktencheck.md` gelesen: Schreibweise, Zahlen, Namen, Orte und Zitate stimmen. Jedes steht mindestens 0,8 s, am knappsten IN 8 HOURS (0,8), TEXTS und BABYSITTER (je 1,0). Nur das Typenschild MACHINE stieß an den Untertitel (ausgebessert).

## 13. Motive, Urteil vor den Referenzbildern
- Hook: Tropfen hält die Zeit an · Klingel als Linse, in der er steht · Schrank gegen Hüfte · Typenschild, dessen Schraube zur Schulter wird · Faden über die Dächer · Handschuhe ohne Hände · Brillengläser werden Flur.
- s1a: Prospekt wird Bühne · Wärmebild kippt in Kacheln · Strichliste aus Schaum · Blick aus der Schüssel · Schaumfigur als Sisyphos · Mosaik aus Kacheln · Sockenkugeln als Zählring · Papierkette als Mannschaft.
- s1b: Blechkragen wird Kuppel in Moskau · Spiegelgang · Vertragsstreifen wickelt sich zum Fremden · Jahre als Schattenstreifen · gläserner Roboter mit Leiter · Handtuchwand · tausend Menschen in der Brust · Hemd wird Duschvorhang · Fäden werden ein Rad aus Händen.
