# Film 113 · Hook (H.01 bis H.35, 0:00 bis 1:41,6) · Motion-Kritik Runde 2

Stand 24.12.2026. Grundlage: `hook_v5.mp4` (960 × 540, ohne Ton, ohne Untertitel), alle 3048 Einzelbilder, alle Bögen und Übergangsstreifen, rund 70 eigene Standbilder in 1080p.
Grenzen: Beurteilt nach Bildern in Folge, nicht im laufenden Abspielen. Ton nicht gehört, Akzente gegen `audio/timing.json` geprüft. Die Zahlen in den Vorschlägen sind aus dem Code gelesen und nachgerechnet, nicht probeweise gerendert.
Die Noten standen fest, bevor ich Runde 1 gelesen habe. Eine Ausnahme: „Übergänge“ habe ich danach von 9 auf 8,5 gesenkt, weil ich den Sprung bei 0:48,25 erst beim Nachprüfen von Runde 1 gefunden habe.
Zeilennummern: `sH` = `scenes/sH.mjs`, `parts` = `lib/sH_parts.mjs`, `kit` = `lib/kit.mjs`.

## 1. Noten

| Note | Wert | Runde 1 | Warum |
|---|---|---|---|
| Bild zeigt den Satz | **9** | 8,5 | Fast jeder Satz ist stumm zu erraten, am stärksten H.06 (Planet als Eisberg), H.18 (+1 DAY), H.20 (Welle über den Sandtürmen), H.27 (umgedrehter Schirm) und H.32 (Notizen schieben die Idee weg). |
| Stil | **8,5** | 8 | Licht, Korn, Maßstab und Tiefe auf der Höhe von Film 123, dazu mehr Farbwelten. Darunter liegen nur Einzelteile: Krallen-Ecken am Buch, geknickte Tachonadel, gekappte Sandhaufen, ein Arm ohne Hand. |
| Eigene Motive | **9** | 8,5 | Kein Treffer in der Motivliste, kein ungewolltes Doppel. EARLY als Loch in der Wolkendecke (H.16) ersetzt das einzige abgenutzte Motiv. |
| Bewegung und Kamera | **8** | 7,5 | Nahezu jeder Akzent sitzt auf seinem Wort. Dagegen stehen vier Stellen, an denen das Auge nicht nachkommt (Muss 2 bis 5), und Arme, die nichts halten (Muss 6). |
| Übergänge | **8,5** | 7 | Fast alle sind echte Verwandlungen eines Dings, vorbildlich H.28 auf H.29, H.30 auf H.31 und neu H.33 auf H.34. Ein harter Sprung bei 0:48,25 (Muss 1). |
| Abwechslung | **9** | 7,5 | Ort, Maßstab, Blickrichtung und Farbe wechseln mit fast jedem Satz, jetzt auch mit Draufsicht (H.16). |
| **Gesamt** | **8,5** | 7,5 | Auf der Höhe des Hooks von Film 123. **Noch nicht frei:** sechs Muss-Punkte offen, alle klein. |

## 2. Die fünf schwächsten Szenen

**1. H.18 auf H.19 · 0:48,25 · `add('H.19')` (sH 219 bis 222)**
Stört: „DAY“, beide Datumsstriche und „MAY 2026“ verschwinden von einem Bild aufs nächste, obwohl sie noch breit links im Bild stehen (x 100 bis 780).
Stattdessen: Das Wort fährt auf derselben Wasserlinie links hinaus, während du von rechts mit LATE? im Schlepp hereinruderst. Von 0:48,4 bis 0:48,65 sind beide da: Der eine Tag geht, die Frage kommt.

**2. H.24 · 1:05,5 bis 1:06,9 · `pose24` (sH 251)**
Stört: Der goldene Turm wird zur Karte, und die Karte dreht sich, ohne vorher zu liegen. „45 oben“ ruht rund 0,05 s, darum hat „opposite“ kein Vorher.
Stattdessen: Die Karte landet und liegt still, 45 oben, YOUNG kopfüber unten. Erst auf „opposite“ dreht sie sich einmal wie von einer Hand auf dem Tisch und liegt auf „story“ wieder. Dann fällt die Krone auf „told“, wie jetzt.

**3. H.14 · 0:34,9 bis 0:35,7 · `inHall` (sH 156, 158), `podium` (parts 442)**
Stört: Fünf Bewegungen zugleich (du und Kordel sinken, Besen raus, Sieger drehen und kippen, Kabeltrupp und Hebelmann rein, Mikrofon hoch). Dass die Sieger aus Pappe sind, sieht man nur 0,2 s.
Stattdessen: In der Pause nach „picked“ drehen sich die drei Sieger zur Seite, man sieht braune Pappe und Stütze, sie bleiben kurz so stehen. Auf „look“ kippen sie nacheinander um. Erst dann gehen Klappe, Mikrofon und Kabeltrupp los.

**4. H.22 · 0:57,05 bis 0:58,7 · `add('H.20')` (sH 237, 243), `gauge`, `heap` (parts 533, 535)**
Stört: Du stehst groß im Bild, beide Arme in der Luft neben der Fahnenstange. Dazu eine Tachonadel, die geknickt aussieht, und Sandhaufen mit gerader Unterkante.
Stattdessen: Die Fahne steckt, die Arme hängen, der Kopf ist zur Welle gehoben, du stehst klein und still in ihrem Schatten. Die Nadel ist ein Stück und steht am Anschlag, die Haufen laufen flach in den Strand aus.

**5. H.02 · 0:05,4 bis 0:06,85 · Zeitplan in `add('H.02')` (sH 36)**
Stört: Farbe und Schild kommen zu spät. STUDENT ist rund 0,25 s zu lesen, alle fünf zusammen stehen nur rund 0,15 s in Farbe, dann beginnt schon der Übergang.
Stattdessen: Die Farbwelle startet auf „see“. Bei „people you know“ stehen alle fünf farbig und beschriftet nebeneinander, bevor ihre Mäntel zu Streifen werden.

## 3. Muss, Kann, Bleibt so

### Muss (6, alles Zeitwerte oder wenige Zeilen)

1. **0:48,25 · H.18 auf H.19 · sH 219 bis 222, Schrift in sH 210 und 212.** Die Naht hat kein `out`, und H.19 zeichnet die Schrift nicht. „+1 DAY“, beide Striche und „MAY 2026“ in H.19 mit demselben `pan` weiterzeichnen (x0 = 1230 − pan), bis sie bei 0:48,67 links draußen sind. Fertig, wenn der cremefarbene Strich bei 48,20 · 48,27 · 48,33 · 48,47 s bei x rund 790 · 680 · 570 · 310 steht und die Schrift mitfährt.
2. **1:05,5 bis 1:06,9 · H.23 auf H.24 · `pose24` (sH 251), `fast` (sH 273).** An beiden Stellen `lin(op - .34, op + .42, t)` durch `lin(op, op + .72, t)` ersetzen, das erste `fast`-Fenster auf `op + .1` bis `op + .65`. Fertig, wenn die Karte von 1:06,23 bis 1:06,51 still liegt, sich auf „opposite“ dreht und bei 1:07,2 landet.
3. **0:34,93 bis 0:35,70 · H.14 · sH 156 und 158, parts 442.** `fall` von `lin(k - .06, k + .5)` auf `lin(k - .56, k + .42)`, in `podium()` `v = s2(lin(0, .30, u))` und `over = c3i(lin(.72, 1, u))`. Der Kabeltrupp startet mit `lin(k + .2, fast - .04)` und kürzerem Weg (−160 statt −420). Fertig, wenn jeder Sieger rund 0,3 s gedreht steht, alle drei ab „look“ (0:35,01) nacheinander kippen, bei 0:35,40 weg sind und der Stecker weiter auf „fast“ (0:36,04) sitzt.
4. **0:06,65 bis 0:06,95 · H.02 · sH 36.** Farbe `at(t, see - .05 + i * .22, .5, s2)`, Schild `lin(see + .12 + i * .22, see + .5 + i * .22, t)` mit `see = s.w('see')`. Fertig, wenn STUDENT ab 0:06,4 zu lesen ist und alle fünf vor 0:06,65 in Farbe stehen.
5. **1:16,70 bis 1:16,83 · H.27 · `turn` und `wide` (sH 289), `fast` (sH 298).** Der Schirm kippt in vier Bildern, das erste springt um rund 70 Grad, ohne Bewegungsunschärfe. Das ist die Pointe des Bildes, und man verpasst sie. `turn` auf `bk(s2(lin(right - .30, right + .28, t)), 1.1)`, `wide` ab `right - .36`, dazu ein `fast`-Fenster `[right - .30, right + .28]`. Fertig, wenn kein Bild mehr als rund 30 Grad weiterdreht und der Schirm weiter auf „right“ (1:16,84) offen nach oben steht.
6. **0:53,6 bis 0:58,7 · H.20 bis H.22 · sH 237.** Fünf Sekunden lang enden beide Hände 18 bis 30 px neben der Fahnenstange, in H.22 vergrößert rund 45 px. Heranrücken reicht nicht: Von der Schulter bis zur Stange sind es rund 145 px, der Arm ist 103 px lang. Nach dem Aufstecken (ab etwa 0:53,2) lässt du los und die Arme sinken in 0,45 s an den Körper. Fertig, wenn ab 0:53,8 keine Hand mehr in der Luft steht.

### Kann (nach Wert sortiert)

1. **1:35,2 bis 1:37,4 · H.33 · `farArm` in `personS` (kit 301).** Dein hinterer Arm endet ohne Hand, dreimal rund 0,4 s, einmal vor dem hellen Schaufenster, Figur rund 640 px hoch. Im Zweig `arms === 'down'` fehlt `handShape`. Eine Zeile, wirkt im ganzen Film.
2. **1:34,40 bis 1:34,63 · H.32 auf H.33 · sH 350.** Zwischen den Lamellen blitzt schon der fertige Laden mit dir und der Schlange durch, dann geht der Rollladen zu, dann wieder auf. Bis alle Lamellen zu sind (d < .30) dahinter nur warmes Licht malen, den Laden erst beim Hochgehen zeigen.
3. **0:21,07 bis 0:21,80 · H.08 auf H.09 · sH 99.** `lead` .44 auf .64, `dur` 1.08 auf 1.28. Die Presse steht dann rund 0,5 statt 0,3 s, BILLIONS bleibt 1,1 s lesbar.
4. **0:56,4 bis 0:57,05 · H.21 auf H.22 · sH 232 und 241.** Schwenk nach oben 0,12 s später, `near` und das `fast`-Fenster gleich mit. ONE CLUE steht dann rund 0,9 statt 0,75 s.
5. **0:57,05 bis 0:58,7 · H.22 · parts 533, 535.** Teilstrich unter der Nadel weglassen (gleiche Farbe, leicht versetzt, darum der Knick). Sandhaufen unten weich auslaufen lassen (gerade Kante bei y rund 924).
6. **0:49,93 bis 0:50,3 · H.19 auf H.20 · parts 554.** Der Rumpf taucht rechts auf (x 960 bis 1900), dein Boot lag links (x 20 bis 480). `mix(1680, 40, …)` auf `mix(620, -380, …)`.
7. **1:09,3 und 1:20,8 bis 1:21,4 · H.25, H.28 · `cover()` (parts 604).** Die Eckbeschläge sehen wie Krallen aus. Besser schlichte Viertelkreis-Bleche.
8. **0:59,9 bis 1:03,5 · H.23 · `ages` (parts 566).** Die Zahlen am Lineal enden bei y 905, 20 px höher setzen.
9. **1:21,7 bis 1:23,6 · H.29 · `carrying` (parts 686).** Die nahe Hand liegt vor deinem Gesicht. Rund 45 px weiter vorn an die Buchkante.
10. **1:33,3 bis 1:34,4 · H.32.** Sobald die Untertitel drin sind, ansehen: Die graue Zeile „IDEA:“ rutscht durch das Untertitelband.

### Bleibt so (nicht mit umbauen)

- **H.01** erstes Bild und der volle Kreis auf „biggest“ (0:00,8 bis 0:03,2). **H.02 auf H.03** Mäntel werden Farbstreifen. **H.03** Zählen bis 5, **H.04 auf H.05** Kachel wird Planet.
- **H.06, H.07** Eisberg und „4 IN 5“. **H.09 auf H.10** Tag wird Nacht, der Planet steigt auf. **H.10** STILL TO COME. **H.11 auf H.12** Goldrand wird Kaikante. **H.12 auf H.13** Kai als Vorhang.
- **H.15** Start der Rakete, **H.16** EARLY, **H.17** SPOTIFY-Rumpf und der Abzug in die Dämmerung, **H.18** +1 DAY, **H.19** LATE? im Schlepp.
- **H.20** zwölf Türme und die Welle „1 DAY“, der Höhepunkt des Hooks. **H.22 auf H.23** Lineal über dem Wasser, **H.23** die 45.
- **H.24** Krone auf „told“, **H.26** Pop-up-Stadt und ONE MOMENT, **H.27** der volle Schirm, den drei halten und wegtragen.
- **H.28 auf H.29** Buch landet auf deinem Rücken, **H.30** Buch als Schranke, **H.30 auf H.31** Sonne wird Funke und Buch wird Schreibtisch, **H.31** Maschine aus einer Lichtlinie, **H.31 auf H.32** Linie läuft ins Handy, **H.32** Notizen schieben die Idee weg.
- **H.33** Schaufenster mit Spiegelbild, **H.33 auf H.34** das neue Papierrollo (1:37,33 bis 1:37,97, sauber, ein Ding), **H.34** Goldstriche, **H.35** Riss zum Hafen auf „ending“.

## 4. Was für eine Note höher fehlt

Zuerst die sechs Muss-Punkte, dann ist der Hook frei. Für die 9 braucht jedes neue Bild mindestens 0,3 s Ruhe, bevor darin das Nächste passiert. Dazu saubere Hände und Requisiten (Kann 1, 5, 7, 9), denn Ideen, Farbwelten und Verwandlungen liegen schon auf diesem Niveau.

## 5. Tempo

„Minimal zu schnell“ stimmt, und die Ursache ist klar: Zwischen den Sätzen liegen nur 0,2 bis 0,8 s Pause, die Übergänge dauern 0,74 bis 1,32 s. An vier Stellen bewegt sich das neue Bild schon weiter, bevor man es gelesen hat.

| Rang | Zeit | Satz | Was | Abhilfe |
|---|---|---|---|---|
| 1 | 1:05,5 bis 1:06,9 | H.23 auf H.24 | Turm, Karte, Drehung ohne Halt | Muss 2 |
| 2 | 0:34,9 bis 0:35,7 | H.14 | fünf Bewegungen zugleich | Muss 3 |
| 3 | 0:06,65 bis 0:06,95 | H.02 | STUDENT 0,25 s lesbar | Muss 4 |
| 4 | 1:16,70 bis 1:16,83 | H.27 | Schirm kippt in vier Bildern | Muss 5 |
| 5 | 1:34,40 bis 1:34,60 | H.32 auf H.33 | Handy, Lamellen und Laden gleichzeitig | Kann 2 |
| 6 | 0:21,07 bis 0:21,80 | H.08 auf H.09 | Auftauchen, Presse und Zeitungsbahn in 0,7 s, Beginn der längsten schnellen Strecke (0:20,8 bis 0:24,4) | Kann 3 |
| 7 | 0:55,4 bis 0:57,05 | H.21, H.22 | zwei Schwenks in 1,6 s | Kann 4 |
| 8 | 0:43,4 bis 0:44,05 | H.17 | Zeitachse steht 0,65 s | lassen |
| 9 | 1:08,95 bis 1:10,05 | H.25 | THE STORY 0,45 s lesbar, kommt bei 1:20,8 wieder | lassen |

Ruhig genug, nicht dehnen: 0:08 bis 0:12 · 0:13,3 bis 0:17,9 · 0:51 bis 0:55,3 · 0:59,6 bis 1:05,4 · 1:12 bis 1:16,6 · 1:27 bis 1:34,3 · 1:38,2 bis 1:40,2.
Falls es danach noch zu schnell wirkt: je 0,25 s mehr Pause in der Sprecherspur vor H.09, H.14, H.22 und H.24, zusammen 1,0 s. Die Bilder hängen an den Wortzeiten, es müsste nichts neu gezeichnet werden. Nicht geprüft: was das für Musik, Geräusche und die festen Zeiten späterer Teile heißt.

## 6. Muss-Punkte aus Runde 1: 16 erledigt, 1 teilweise, 0 offen

| Nr. | Satz | Stand | Beleg |
|---|---|---|---|
| 1 | H.01 schwebender Kasten, Mast durch Laterne | erledigt | 0:00,0, Kasten weg, Laterne frei |
| 2 | H.04, H.23 gekappte Rollziffern | erledigt | 0:11,73 bis 0:11,80 klappt 5 auf 1 um; 0:59,5 bis 1:04 weiche Wechsel |
| 3 | H.03 auf H.05 Farbflecken | erledigt | 0:12,2 bis 0:13,0, Kachel bleibt cyan und wird direkt Planet |
| 4 | H.17 Datum | erledigt | 0:44,4 bis 0:45,4, JUNE 2025 weg, MAY 2026 unter SPOTIFY |
| 5 | H.17 auf H.18 Wolkenwand | erledigt | 0:45,4 bis 0:46,1, Rakete und Spur immer vorn, Wolken höchstens untere Hälfte |
| 6 | H.19 „I ATE?“ | erledigt | L ab 0:48,4 vollständig, ganzes Wort ab 0:49,05. Dabei gefunden: Muss 1 |
| 7 | H.19 auf H.20 leeres Blau | erledigt | 0:49,9 bis 0:50,5, Rumpf zieht über uns weg (Seite: Kann 6) |
| 8 | H.20 Fahne | erledigt | 0:50,8 bis 0:55, creme, weht nach links, steckt zwischen den Zinnen |
| 9 | H.20 bis H.22 Hände | **teilweise** | 0:53,6 bis 0:58,7, zielen auf die Stange, erreichen sie nicht (Muss 6) |
| 10 | hinterer Arm wie ein Brett | erledigt | 0:54,9 und 1:22,8, Korn und Schatten |
| 11 | H.22 auf H.23 Lineal | erledigt | ab 0:58,8 im Bild, Striche voran, steht 0:59,45 |
| 12 | H.23 45 ohne Einheit | erledigt | Zeile ab 1:03,35, 2,1 s lesbar |
| 13 | H.27 niemand hält den Schirm | erledigt | 1:17,4, Hände am Rand wie bei einem Sprungtuch |
| 14 | H.29 Schatten springt | erledigt | 1:21,6 bis 1:22,0 und 1:23,5 bis 1:23,9 ohne Sprung |
| 15 | H.32 auf H.33 Rollladen | erledigt | 1:34,40 bis 1:34,83, nur noch vier Bilder ganz zu, dann Füße der Schlange (Rest: Kann 2) |
| 16 | H.34 Blitzen | erledigt | kein BLITZ gemeldet, 1:38,3 bis 1:40,0 ruhige Striche |
| 17 | H.34 Schrift zu tief | erledigt | letzte Zeile endet bei y rund 855; „The end.“ quert das Band nur 1:40,37 bis 1:40,72 in der Bewegung |

## 7. Werkzeuge

- SPRUNG 0:06,10 · 0:18,00 · 0:44,13 · 1:02,63 · 1:03,17 · 1:30,60: Fehlalarm oder gewollt. Harter Schnitt 0:10,37: schneller Schwenk. BLITZ: keiner. SCHRIFT: echt nur die Linealzahlen in H.23. RUHE: Buchschlag, Notizstöße, Rollladen, gewollt. Bewegung im Rahmen von Film 123.
- Eigene Suche über alle 3048 Bilder nach Dingen, die in einem Bild erscheinen oder verschwinden: nur 0:48,25. Alle Zahlen im Bild stehen im Faktencheck.
- **Lücke im Werkzeug:** KANTE prüft nur Nähte mit `out`. Im ganzen Film gibt es 27 ohne, ich habe sie gemessen. Nachmessen: `node /tmp/claude-0/kr2hook/seams.mjs H. measure` (nur Hook) oder `"" measure` (ganzer Film), das Skript liest nur.
- Angesehen und echt, außerhalb des Hooks, um 22:29 UTC am aktuellen Code noch vorhanden: **2:59,73** (1.26 auf 1.27, `scenes/s1.mjs`, Tafel CAKES springt von halb durchsichtig auf voll), **6:07,08** (2.44 auf 2.46, `scenes/s2a.mjs`, Fensterladen MON ist in einem Bild halb offen, deine Arme springen), **16:00,88** (S.01 auf S.03, `scenes/sS.mjs`, Schild SCENARIO verschwindet in einem Bild).
- Nur gemessen, nicht angesehen, und vor den letzten Änderungen an diesen Abschnitten: 2:01,43 · 2:25,65 · 2:49,86 (kleinere Abweichungen) und die ganzen Bildwechsel 4:05,93 · 6:30,66 · 8:01,18 · 13:11,95 · 13:44,24 · 15:54,47 · 16:06,17, die gewollt sein können.
