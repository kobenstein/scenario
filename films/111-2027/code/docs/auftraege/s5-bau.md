# Persönlicher Auftrag: Station 5 bauen, „One year that landed“

Zuerst vollständig lesen: `docs/auftraege/bau-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`), danach alles, was dort unter „Zuerst lesen“ steht. Hier steht nur, was für deine Station dazukommt.

## Dein Teil
- Zeilen 5.01 bis 5.37, 770,34 bis 914,71 s im Film (12:50,3 bis 15:14,7), 144 Sekunden, 37 Zeilen. `CHUNKS=s5`.
- Dateien: `scenes/s5.mjs`, `lib/s5_*.mjs` (eine Datei je Bildgruppe), `docs/geraeusche-s5.md`. Ablage: `/tmp/claude-0/s5/`. Sichern: `bash /tmp/claude-0/sichern.sh s5 "5.01 bis 5.12 stehen"`.
- Davor und danach liegt je eine Werbepause, also harter Schnitt. Zeile 5.01 bekommt `pre: 1.4`: Dein erstes Bild beginnt bei 770,34 s, das erste Wort kommt bei 771,74 s.
- Farbwelt: Klinik bei Nacht, tiefes Nachtblau mit genau einem warmen Fenster. Ab 5.23 wird es Morgen, 5.26 bis 5.35 sind warmer Vormittag und Baustellenlicht, 5.36 und 5.37 wieder Abend.

Worum es geht: Zum ersten Mal landet eins der zehn Jahre wirklich. Ein Baby bekommt eine Medizin, die es vorher nicht gab, in einem halben Jahr statt in fast zehn. Und am Ende entscheiden nicht die Maschine und nicht die Behörde, sondern zwei Eltern in der Nacht. Das ist die wärmste Station des Films, die einzige mit einer echten Familie. Danach dreht sich alles zu dir: „But what if something's been waiting for you, too?“

## Der erste und der letzte Schnitt
- **4.51 → 5.01.** Das letzte Bild vor der Werbung (770,30 s, volle Größe 1920 × 1080): hinter Milchglas der Schatten des Babys x 850 bis 1055, y 465 bis 600, sein Kopf um (1025, 555) mit Radius 32, die kleine Hand (950, 480), Kyles Fingerspitze (925, 475), Wanne des Betts x 830 bis 1080, y 595 bis 680, dahinter rundes warmes Licht um (950, 540). Dein erstes Bild ist dasselbe von oben: Das cremefarbene Bündel liegt an genau dieser Stelle, gleich groß, mit dem Licht um (950, 540). Sieh dir den Schatten an: `CHUNKS=s4`, Sekunde `770.301`, oder das Ende von `/tmp/claude-0/krit/s4/arbeit/neu/station4.mp4` (beginnt bei 580,49 s).
- **5.37 → S.01.** Den Schluss baut gleichzeitig ein anderer Agent. Damit beide zusammenpassen, liegt das Licht im letzten Bild von 5.37 (914,68 s) genau so: Der Strahl kommt von oben aus (960, 90), dort rund 110 px breit, und trifft unten einen Lichtfleck um (960, 800) mit den Halbachsen 430 × 120. Du stehst in seiner Mitte. Im Schluss ist es der Lichtkegel deiner Küchenlampe auf dem Tisch.

## Wow-Momente
Größter Maßstab, meistes Licht, Zeit zum Schauen: **5.12** (827,64 s, die Landung), **5.17** (849,39 s, zwei Menschen in der Kanzel), **5.24** (877,21 s, das YES). Auch 5.35 bis 5.37 müssen sitzen: Der Tower, um den es den ganzen Film ging, ist in Wirklichkeit der Neubau dieser Klinik.

## Echte Clips
- 5.05 (C7, 791,82 bis 802,22 s) und 5.22 (C8, 865,55 bis 874,87 s) zeigt `film.mjs`. Du baust nur, woraus sie sich öffnen (das Trikot, das Glas der Kanzel) und wohin sie sich schließen (`openInto`, `closeInto`, `screen`, eigener Weg mit `fromClip`). Vorbilder: `lib/s3_crew.mjs`, `lib/s2_bulb.mjs`, `lib/s4_bouquet.mjs`.
- Die Zeile nach jedem Clip bekommt `pre: 0.76` (5.06 und 5.23).
- Kyle Muldoon spricht in beiden Clips. Im Bild steht ORIGINAL FOOTAGE · KYLE MULDOON, KJ'S FATHER.

## Gemeinsame Teile, die auf dich warten
`lib/ampoule.mjs` (`ampouleToBe` = leerer Umriss für 5.07 und 5.08, füllt sich in 5.10) · `lib/switch.mjs` (Kupferschalter für 5.11, 5.16, 5.20, 5.24) · `lib/runway.mjs` (5.12, 5.24, bei KJ `number: null`, denn das war 2025) · `lib/plane.mjs` (5.12, 5.13, 5.14) · `lib/tower.mjs` mit `CAB` (5.17 bis 5.20, 5.35) · `lib/ring.mjs` (5.09, 5.10, 5.37) · `lib/people.mjs` (`CAST`) · `fullArm` und Hände aus `lib/s3_teile.mjs`. Drei Schatten mit Babybett im Milchglas: `lib/s4_shadows.mjs`, nur lesen, damit 5.17 zu 4.51 passt.
Der Griff eines Schalters auf vollem YES liegt in 3,4 m Höhe, von der Stufe aus reicht man bis 2,3 m: In 5.11 und 5.24 springt der Hebel das letzte Stück von selbst hinauf.

## Menschen
- **KJ ist ein echtes Kind.** Als Baby nur ein cremefarbenes Bündel, später ein kleiner Junge im grünen Trikot mit der 1, nie von vorn, kein Gesicht, kein Logo. Nichts Klinisches, das Angst macht: keine Nadel, kein Blut, keine Schläuche am Körper.
- **Kyle** = Orange, kurze Arbeitsjacke, ein großer, breiter Mann. **Rebecca Ahrens-Nicklas** = hellblaue Klinikkleidung. **KJs Mutter** dunkel, gleich groß im Bild wie Kyle und gleich wichtig: 5.17 bis 5.24 gehört beiden. **Du** = Gelb, erst in 5.36 und 5.37.
- 5.03 (die Hälfte der Babys stirbt in der ersten Woche) ist der ernsteste Satz des Films. Fünf Lichter gehen aus, still, eins nach dem anderen. Kein Effekt, kein Zucken, nichts anderes bewegt sich.
- Diese Station hat viele große Figuren mit Händen am Ding (Trikot halten, tippen, Griff umlegen, Rohr tragen, Finger halten). Genau daran haben Hook, Station 1 und Station 3 Noten verloren. Bei jeder großen Figur zuerst den Punkt festlegen, an dem die Hand das Ding berührt, dann den Arm von dort zurück rechnen.

## Genauigkeit
- 5.02: Die Krankheit ist so gezeigt, wie der Satz sie sagt: Der Körper wird ein Gift nicht los, das er selbst macht, weil ein Buchstabe falsch ist. ONE WRONG LETTER.
- 5.09: USUALLY: MOST OF A DECADE, also fast zehn Ringe, nicht zehn. 5.10: HALF A YEAR.
- 5.11: FDA · YES · IN A WEEK. 5.12: TEN YEARS IN ONE. 5.14: 2 YEARS OF PRACTICE und ONE CHILD.
- 5.19: Das Zitat Wort für Wort mit Namen, die erste Hälfte blass, ab PROMISE hell.
- 5.25: NOT CURED. Der Beutel hängt weiter da.
- 5.33 bis 5.35: Der Neubau hat 26 Stockwerke und ist noch im Bau.

## Wo es eng wird
5.25 bis 5.35 sind elf Sätze in 28 Sekunden. Bau daraus vier bis fünf Bilder, in denen etwas geschieht, statt elf kurzer: Klinikflur mit Beutel, Schuhen und Trikot (5.25 bis 5.29), Rohr, Gerüst und Spielfeld (5.30, 5.31), Klinik und Baustelle nebeneinander, die zum Tower wächst (5.32 bis 5.35). 5.28 (TOO SMALL, 1 s) ist ein Lacher und braucht genau eine klare Bewegung.
5.13 bis 5.15 sind verspielt (Beine unter dem Flugzeug, Eierlauf). Nicht zu albern: Die Leute auf den Beinen sind die, die das Kind gerettet haben.

## Nicht wiederholen
- Aus diesem Film: die Lampen, die eine nach der anderen angehen (2.17), Kopfkino durchs Fenster (H.05), Hände auf dem Tisch (4.39), die Stadt von oben (H.11), das Papier aus der Kanzel (4.37), sieben Landungen am Fenster (2.40). Eine Landung wie 5.12 gibt es vorher noch nicht von vorn und ganz groß, das ist deine Chance.
- Aus anderen Filmen: siehe `films/MOTIVE.md`. 5.14 zeigt Beine von der Seite, keine Bahn von oben, 5.15 läuft auf uns zu (#123 hat eine Rennbahn von oben).
- Station 4 endet mit drei Schatten im Milchglas. 5.17 zeigt dieselbe Kanzel jetzt mit klarem Blick hinein.
