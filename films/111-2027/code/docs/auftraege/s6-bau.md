# Persönlicher Auftrag: den Schluss bauen, „Your line“

Zuerst vollständig lesen: `docs/auftraege/bau-station.md` (im Ordner `/home/user/scenario/films/111-2027/code`), danach alles, was dort unter „Zuerst lesen“ steht. Hier steht nur, was für deinen Teil dazukommt.

## Dein Teil
- Zeilen S.01 bis S.38, 914,71 bis 1.055,7 s im Film (15:14,7 bis 17:35,7), 141 Sekunden, 38 Zeilen. `CHUNKS=s6`.
- Dateien: `scenes/s6.mjs`, `lib/s6_*.mjs` (eine Datei je Bildgruppe), `docs/geraeusche-s6.md`. Ablage: `/tmp/claude-0/s6/`. Sichern: `bash /tmp/claude-0/sichern.sh s6 "S.01 bis S.12 stehen"`.
- Davor liegt eine Werbepause, also harter Schnitt. Zeile S.01 bekommt `pre: 1.4`: Dein erstes Bild beginnt bei 914,71 s, das erste Wort kommt bei 916,11 s.
- Farbwelt: Bernsteinlicht am Küchentisch → warme Morgendämmerung im Tower → Silvester in Mitternachtsblau und Gold → Bernsteinlicht der Spielküche → ruhige Landebahn in der Nacht.

Worum es geht: Jetzt bist du dran. Die kleinen Jas, die auf dich warten, gehören dir. Dann vergeht das Jahr so langsam wie jedes, es wird Silvester, und der Mann, der uns alle ins Bett geschickt hat, verbringt sein Wochenende mit einem kranken Kind an einer Spielküche. Das letzte Bild löst das Leitbild auf: Aus dem Ring um dein Bett wird die Landebahn, und die neun Jahre landen.

## Der erste Schnitt
**5.37 → S.01.** Station 5 baut gleichzeitig ein anderer Agent. Damit beide zusammenpassen, liegt das Licht im letzten Bild von 5.37 so: Der Strahl kommt von oben aus (960, 90), dort rund 110 px breit, und trifft unten einen Lichtfleck um (960, 800) mit den Halbachsen 430 × 120, darin stehst du. Dein erstes Bild hat denselben Kegel an derselben Stelle: Deine Hängelampe hängt bei (960, 90), ihr Licht liegt als Fleck um (960, 800) auf dem Küchentisch, und in seiner Mitte liegt dein Telefon.

## Wow-Momente
Größter Maßstab, meistes Licht, Zeit zum Schauen: **S.22 mit S.23** (987,08 bis 994,6 s, zehn Ringe zählen herunter, Mitternacht) und **S.38** (1.036,66 s, neun Landungen).

## Der Abspann
Das letzte Wort fällt bei 1.040,67 s, dann laufen 15 Sekunden Bild und Musik ohne Stimme bis 1.055,67 s. YouTube legt dort Karten darüber: links ein Film, rechts eine Playlist, dazu der Knopf zum Abonnieren.
- **Frei für die Karten** und darum nur ruhiger Nachthimmel: links x 100 bis 740 und rechts x 1180 bis 1820, beide y 170 bis 530. Dort keine Schrift, keine Lichter mit Bedeutung, kein Flugzeug. Der Knopf zum Abonnieren sitzt oben in der Mitte um (960, 150), etwa 150 px groß.
- **In der Mitte** und unten geschieht das Eigentliche: Landebahn 27 führt auf uns zu, die neun Flugzeuge landen langsam, eins nach dem anderen, das letzte setzt rund 2 s vor dem Ende auf. Es bleibt immer etwas in Bewegung, aber nichts wird hektisch.
- Das Bild muss am Ende so schön sein, dass man sitzen bleibt. Das allerletzte Bild (1.055,6 s) ist ruhig und ganz.

## Gemeinsame Teile, die auf dich warten
`lib/waiting.mjs` (S.05, die Ärztin wartet mit dem Kinn in der Hand, genau die Haltung aus 4.14) · `lib/two_rings.mjs` (S.10, S.11, zwei gleiche Ringe) · `lib/clarks_house.mjs` (S.17, S.25, S.26, S.30, auch der Blick hinein) · `lib/pinned_note.mjs` (S.20) · `lib/bed.mjs`, `lib/home.mjs` (S.16, S.32, S.35 bis S.37) · `lib/ring.mjs` (S.22, S.23, S.30, S.32, S.36, S.37) · `lib/runway.mjs` und `lib/plane.mjs` (S.02, S.09, S.13, S.21, S.38) · `lib/tower.mjs` mit `CAB` (S.07, S.08 von innen: fehlt, ergänze sie in deiner Datei) · `lib/switch.mjs` (S.06) · `lib/people.mjs` (`CAST`, die Erstklässlerin) · `lib/city.mjs` (S.22) · `lib/s1_teile.mjs` (`clarkS`, Jack Clark mit Mütze und Schal; zu Hause trägt er sie nicht) · `fullArm` und Hände aus `lib/s3_teile.mjs`.

## Menschen
- **Du** = Gelb, von hinten oder von der Seite. **Kyle** = Orange, kurze Arbeitsjacke. **Rebecca Ahrens-Nicklas** = Hellblau. **Jack Clark** = Petrol. **Deine Erstklässlerin** = Mintgrün mit riesigem rundem Ranzen. **KJ** (S.33) = ein Junge von hinten im grünen Trikot mit der 1, mit Schultasche, ohne Logo. Dein Vater (S.04) von hinten in einer dunklen Strickjacke. Niemand sonst trägt Gelb oder Orange.
- KJ und Clarks Kind sind echte Kinder: nie ein Gesicht, nichts, was krank oder ängstlich aussieht. Clarks Kind ist ein Bündel aus Decken, nur der Haarschopf schaut heraus.
- Viele Hände tun hier etwas Kleines (pusten, tippen, eine Schablone abheben, eine winzige Tasse halten, Eis reichen). Bei jeder großen Figur zuerst den Punkt festlegen, an dem die Hand das Ding berührt, dann den Arm von dort zurück rechnen.

## Genauigkeit
- S.26 bis S.29: wörtlich belegt sind ein Kind mit Fieber, das ganze Wochenende, eine Spielküche, mehrere Teepartys und immer neue Eis am Stiel. Mehr zeigen wir nicht. JACK CLARK · DECEMBER 2026.
- S.13: FOR EVERYBODY · SUPERINTELLIGENCE. Das große Flugzeug ist weit weg und ruhig, keine Drohung.
- S.15 SUBSCRIBE steht an der Sprechtaste des Mikrofons, nicht als YouTube-Knopf. S.19 SOON. S.20 WAITLIST · PINNED COMMENT, genau der Zettel aus 3.18.
- S.22: Die Zahlen 10 bis 1 kommen von uns, gesprochen werden nur „ten“ und „one“. Jede Zahl gehört zu genau einem Ring, der fällt. Wenn „one“ gesprochen wird, steht die 1.
- S.33, S.34: Das ist die Zukunft, wie der Vater sie sich wünscht.

## Wo es eng wird
- S.14 bis S.20 sind sieben kurze Sätze in 13 Sekunden. Plane daraus drei Bilder: Mikrofon mit Sprechtaste (S.14, S.15), dein Bett und der Weg zu Clarks Haus (S.16, S.17), die Schablone mit Zaun und Zettel (S.18 bis S.20).
- S.22 und S.23: Zehn Zahlen in rund fünf Sekunden sind zwei in der Sekunde. Der Blick bleibt an einer Stelle, die Ringe fallen im gleichen Takt, erst bei Mitternacht wird es weit.
- S.35 bis S.38 antworten auf den allerersten Satz des Films (H.01, H.02). Sieh dir den Hook dafür genau an: gleiches Bett, gleicher Lichtkreis, gleiche gelbe Decke, aber jetzt bleibt der Rand ruhig stehen.
- Der Abspann ist auch die letzte Gelegenheit, dass jemand sagt: Den schau ich mir noch einmal an.

## Nicht wiederholen
- Aus diesem Film: die Ringe vor dir auf der Ebene (H.02), die Stadt im Flugzeugfenster (H.11), Lampen, die im Takt angehen (2.17), zwei Ringe aus dem Gras (2.39, hier steigt dein Ruf hinauf), sieben Landungen am Fenster (2.40), der Lichtkegel mit Schalter (4.49).
- Aus anderen Filmen: siehe `films/MOTIVE.md`. Schatten vor einem Küchentisch gehört #118 und #123, S.01 hat darum kreisende Flugzeuge über einem Telefon. Ein Lampenschalter als SUBSCRIBE-Knopf gehört #123.
