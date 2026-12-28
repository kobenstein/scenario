# Ganzer Film · ein Durchgang vor dem Hauptrender (0:00 bis 21:16)

Stand: 28.12.2026, 11:15, Code bis `c08c9f4`. Bildnummer = Sekunde × 30.

**Kurz:** Die zehn Teile gehören zusammen. Alle neun Nähte, alle sechs Clips und alle dreißig Platzzahlen stimmen, kein Wort und keine Zahl im Bild widerspricht dem Gesprochenen. Fünf Stellen müssen vor dem Hauptrender noch geändert werden. Drei davon sieht man erst, wenn die Untertitel darüberliegen.

## Wie geprüft

- Jeder Teil aus seiner aktuellen Vorschau, ein Bild je Sekunde, zweimal: ohne und mit eingebrannten Untertiteln. Zweifelsfälle als enge Streifen und als große Standbilder aus dem jetzigen Code.
- Nähte neu gerendert, immer beide Teile geladen, 1,5 s davor bis 1,5 s danach. Die Nähte 6 und 9 nach den letzten Änderungen an 2c und 5 noch einmal.
- **Nicht geprüft:** der Ton, und die Übergänge innerhalb der Teile Bild für Bild (nur im Sekundenraster und im Zweifel als Streifen). Die Änderungen von heute 10:56 bis 11:03 an 10:28, 11:20 bis 11:28, 19:43 bis 19:47, 20:20 bis 20:24 und am Schlussbild ab 20:54 sind hier nicht bewertet.

## Muss

1. **1.37, 3:43,4 bis 3:46,0 (Bild 6702 bis 6780), `lib/s1b_bed.mjs` (`WORDS`): Der Untertitel liegt auf den Krankheiten.** ATTACK, CANCER und PARKINSON'S stehen bei y 870 bis 1040, „heart attacks or prostate cancer.“ läuft mitten darüber. Beides ist nicht zu lesen. PARKINSON'S steht bei 3:45,5 außerdem nur rund 30 px vom linken Rand. *Vorschlag:* Kamera tiefer richten, bis die Decke höher im Bild liegt und alle Wörter über y 885 stehen. Oben ist Platz, wenn YEARS AHEAD kleiner wird.
2. **2.28, 7:36,9 bis 7:39,2 (13707 bis 13776), `lib/s2a_ward.mjs` (`footUp`, `FOOT`, `GROUND`): Das Maßband liegt genau hinter dem Untertitel.** Helles Band, helle Schrift, beide bei y 970. Das Band trägt den Witz des Satzes und ist kaum zu erkennen. *Vorschlag:* Boden, Bett, Figur und Band zusammen um etwa 110 px anheben. `reelAt` muss mit, sonst springt der Übergang zu 2.29.
3. **2.52, 9:21,0 bis 9:24,6 (16830 bis 16938), `lib/s2b_carpet.mjs` (`carpetPage`): IS HERE reicht bis y 960**, der Untertitel liegt auf der unteren Hälfte. *Vorschlag:* die drei Zeilen auf dem Teppich nach hinten schieben (Start 800 und Abstand 640 kleiner), bis IS HERE über y 885 endet.
4. **2.44, 8:42,0 bis 8:46,8 (15660 bis 15804), `lib/s2b_doors.mjs` (die zwei letzten `blob` vor „you: bent forward“): Am Lenkrad sitzt scheinbar jemand.** Lehne und Kopfstütze sind eine geschlossene Form mit Kopf und Schultern, genau wie unsere Figuren mit Kapuze. Kurz davor hieß es, dass niemand am Steuer sitzt. *Vorschlag:* Kopfstütze flach und eckig, auf zwei Stangen, mit sichtbarem Spalt zur Lehne, wie in 2.40. Lehne breiter, mit Naht.
5. **2.13, 6:34,0 bis 6:37,5 (11820 bis 11925), `lib/s2a_bar.mjs`, Zeile 234: 4 NEW REACTIONS klebt am oberen Rand**, 4 bis 16 px statt 54. Es sieht abgeschnitten aus. *Vorschlag:* Tafel oder Schrift um rund 60 px tiefer, zwischen Tafel und Gläsern ist genug Wand.

## Kann

Die ersten fünf lohnen sich am meisten.

1. **A.01 auf A.02, 11:19,30 bis 11:19,77 (20379 bis 20393), `lib/s2c_meadow.mjs` (`farFromTheHouse`).** Das Haus schrumpft als Rechteck mit eigenem Himmel, harter linker Kante und einem Rest Laub oben. Rund 14 Bilder lang sieht man eine Karte auf der Wiese. *Vorschlag:* den Himmel über dem Dach wegschneiden, linke Kante weich oder hinter die Bäume.
2. **2.53 und 3.07: „NEARLY 100 %“, „63 %“, „1 %“ mit Leerzeichen**, `lib/s2b_stilts.mjs` 171 und 177, `lib/s3_force.mjs` 381. Im Englischen steht das Zeichen direkt an der Zahl, so auch im Untertitel. *Vorschlag:* Leerzeichen streichen.
3. **3.29, 14:08 (um 25440), und A.03/A.04 ab 11:28, `lib/phone.mjs`: dieselbe Hand mit Telefon,** gleiche Haltung, gleicher Daumendruck, zweieinhalb Minuten auseinander. Kein gewollter Rückgriff. *Vorschlag:* in 3.29 das Telefon auf dem Tisch oder schräg von der Seite.
4. **1.12, 1:56,9 bis 1:57,35 (3507 bis 3520), `lib/s1a_photo.mjs` 136: 90 MILLION YEARS AGO steht nur 0,45 s ganz da.** Ebenso knapp: 175 MEN TESTED, 5:20,8 bis 5:21,4 (9624 bis 9642), `lib/s1b_road.mjs` 227, und GOOD MOOORNING, 0,7 s, `lib/s1a_heads.mjs` 134. *Vorschlag:* Einsatz etwas früher oder Übergang 0,3 s später.
5. **2.54, 9:32 bis 9:40, `lib/s2b_chip.mjs` 45 und 49: Die blinde Frau ist dieselbe Figur wie die Frau mit dem Gehstock** in A.02 und E.02 (`WHO.withStick`: indigoblauer Mantel, weißer Dutt). *Vorschlag:* andere Mantelfarbe und Frisur.

Weitere:

- **4.53, 19:29,1 bis 19:30,1 (35073 bis 35103), `lib/s4b_sugar.mjs` 145:** SUGAR ist rechts angeschnitten, man liest „SUGA“, dann „SUG“. Tüte 120 px nach links.
- **2.75, 11:04,5 bis 11:05,8 (19935 bis 19974), `lib/s2c_letters.mjs`:** Das T von THE steht zuletzt nur etwa 40 px vom linken Rand.
- **S.04, 19:52 (35760 bis 35775), `lib/s5_sea.mjs` 20:** Das oberste CLICK wandert auf etwa 50 px an den Rand.
- **1.16, 2:10 (um 3900):** Die Sprechblase „a“ berührt den rechten Rand. **4.30 und H.01:** Titel oben nur 36 bis 40 px vom Rand.
- **1.38, 3:46,5 (6795), `lib/s1b_bed.mjs`:** YEARS AHEAD rutscht im Übergang kurz unter den Untertitel. **2.39, 8:17,5 (14925):** Das Schild UNDER $1,500 kreuzt kurz PHOENIX.
- **2.57, 9:47,2 bis 9:47,6 (17616 bis 17628), `lib/s2c_ceiling.mjs`:** Die Lampe schiebt sich vor RHYS HIBBERT, 48, bevor man die 48 gelesen hat. **2.51:** Papierfetzen fliegen durch NOT ON THIS LIST.
- **3.29, 14:06 (25380), `lib/s3_badge.mjs`:** Der Untertitel liegt auf THIS IS YOUR BANK im Hintergrund.
- **4.43 und 4.44, 18:42,5 und 18:53,5 (33675 und 34005):** kurz nur leere helle Wand. **4.55, 19:37 bis 19:40 (35310 bis 35400):** Die Faust mit dem Würfel ist plump, der Zucker wirkt blau.
- **Ruhig:** 3.32/3.33 sechs Sekunden dieselbe Einstellung, 3.45 sieben Sekunden fast ohne Bewegung, H.05 bis H.08 lange dieselbe blaue Nacht.
- **Arztkittel mit Kapuze** lesen sich als Regenmantel (4.40, 4.49, 4.55, S.14).

## Nähte: alle neun in Ordnung

| Naht | Zeit | Ergebnis |
|---|---|---|
| Hook → 1a | 1:06 | sauber |
| 1a → 1b | 3:31 | sauber |
| 1b → 2a | 5:36 | sauber |
| 2a → 2b | 7:45 | sauber |
| 2b → 2c | 9:43 | sauber |
| 2c → 3 | 11:56,6 | sauber, Schnitt an der Werbepause, Scan und Ring an derselben Stelle |
| 3 → 4a | 15:24,4 | sauber |
| 4a → 4b | 17:25 | sauber |
| 4b → 5 | 19:40 | sauber |

Kein Sprung, kein doppeltes, kein leeres Bild. „frames missing“ kommt nirgends vor. In der Vorschau eines einzelnen Teils steht es an vier Nähten (5:36,5 · 9:43,5 · 15:24,5 · 17:25,5), weil dort der Nachbarteil fehlt. Mit beiden Teilen ist es weg.

## Clips: alle sechs in Ordnung

C1 (128 Bilder), C2 (245), C4 (191), C5 (167), C6 (149), C8 (315): lückenlos, lesbar, 1920×1080, an der richtigen Stelle, kein Platzhalter. Je drei Standbilder angesehen. Namen und Rollen stimmen mit `skript/belege-v4.md` überein: Gašper Beguš, Tekedra Mawakana, Catherine Brownstein, Kevin Buzzard, Mary, Ajit Goenka. C7 ist absichtlich nur Ton, das Zitat im Bild stimmt Wort für Wort. Zur Kenntnis: In C6 ist im echten Material kurz ein kleines Markenzeichen auf einem Ärmel zu sehen.

## Schrift, Zahlen, Marken

- **Platzzahlen 30 bis 1:** alle da, jede am richtigen Platz und ganz zu sehen, jede aus dem Material ihrer Szene.
- **Zahlen und Wörter im Bild:** alle gegen den Text gelesen, kein Widerspruch und kein Schreibfehler außer dem Leerzeichen vor %.
- **Marken:** keine gezeichneten Firmenlogos, Firmen nur als Wort.

## Wiederholungen über die Teile hinweg

Gewollt und gut: Mappenfeld, goldenes Licht, Ballon, Wal, Kyra, Rückbank 1.53/1.57.

Nicht gewollt:

- Hand mit Telefon (Kann 3).
- „Feld bis zum Horizont“ außerhalb der Mappen: Töpfe 2.48, Ausweise 3.29, Maschinen 3.31, Zelte 4.48. Das schwächt das Mappenfeld ein wenig, für diesen Film so lassen.
- Gelber Ärmel greift Glas oder Flasche: 1.42, 2.14, 2.15, 2.20.
- Dritte Rückbank in 2.40 und 2.44.

## Linie

Die gelbe Figur, Farben, Licht und Korn sind über alle Teile gleich. Kyra ist in 2c und S.05 dieselbe: hellblauer Mantel, braunes Haar, Rollstuhl, aufrecht. Von hinten (2.64, 2.66) wirkt ihr Haar kürzer als von der Seite, das fällt kaum auf. Kein Teil fällt ganz ab. Am ehesten sinkt es bei den Arztzimmern in 4b (4.40 bis 4.55): helle leere Wände, steife Kittel, große Fäuste.
