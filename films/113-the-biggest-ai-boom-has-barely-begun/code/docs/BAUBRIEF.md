# Film 113 · Brief für jeden Bau-Agenten

**Zuerst lesen (volle Texte):** `/home/user/scenario/regeln/skills/scenario-motion/SKILL.md` (Kanalstil), `/home/user/scenario/regeln/skills/motion-director-gates/SKILL.md`, dazu mit dem Skill-Werkzeug `anthropic-skills:fluid-motion-design` und `anthropic-skills:world-class-motion-design`. Die installierte Fassung von scenario-motion ist veraltet, es gilt die im Repo.
**Danach wirst du benotet:** `/home/user/scenario/bausatz/PRUEFPUNKTE.md`. Ein unabhängiger Kritiker gibt zuerst eine Note für eigene Motive (gegen `/home/user/scenario/films/MOTIVE.md`), dann eine für den Stil. Gesamt ist nie höher als eine der beiden, frei ist ein Abschnitt ab 8.
**Dann lesen:** `docs/MOTION.md` ganz, deinen Teil von `docs/shots.md` (eine Zeile = ein Satz = ein Bild), `lib/kit.mjs` (Kopf und alle Signaturen), `lib/props.mjs` (die gemeinsamen Dinge, Bilder davon in `/tmp/claude-0/b/props/`), den Kopf von `film.mjs` und REGELN §13 (`/home/user/scenario/regeln/REGELN.md`).
**Dann ansehen, das ist der Maßstab:** Film 123, von Jakob am 24.12. zum besten Stil erklärt: Bögen `/tmp/claude-0/s/a1.jpg` bis `a4.jpg`, große Bilder `/tmp/claude-0/s/big/`, Bewegung `/tmp/claude-0/s/f123.mp4` (Ausschnitte mit ffmpeg als Bildstreifen holen).
**Und das ist unser eigener Film bisher (0:00 bis 6:30),** dein Abschnitt muss daneben bestehen und dazu passen: Bögen `/tmp/claude-0/r/h1.jpg`, `h2.jpg`, `s1a.jpg`, `s1b.jpg`, `s2aa.jpg`, `s2ab.jpg`. Wie solche Szenen gebaut sind: `scenes/s1.mjs` und `scenes/s2a.mjs` mit ihren Teilelagern (Machart lernen, Bilder nicht wiederholen).

## Maßstab
Ein echter Motion-Design-Film in flacher Editorial-Illustration, keine Diashow und keine bewegte Illustration. Jeder Satz hat ein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**. Ein Fremder ohne Ton versteht das Standbild. Jedes Standbild könnte als Plakat hängen.
- **Gewollt:** große gestaltete Formen, 3 bis 6 Tiefenebenen mit Parallaxe, EINE Lichtquelle mit langen Schatten, Korn, extreme Maßstäbe, mutiger Anschnitt, wechselnde Perspektiven (Schnitt, genau von oben, extrem nah, Untersicht, Totale, isometrisch). Zwei Bilder hintereinander haben nie dieselbe Perspektive und nie dieselbe Aufteilung.
- **Verboten:** Icon mit Schlagwort in der Mitte, Schrift auf leerem Verlauf, fliegende Kleinobjekte als Träger, Kreisblende als Standardlösung, Überblendung, dasselbe Bild mit anderem Zoom als „neues“ Bild, Computerspiel- oder 3D-Flug-Look, Kleinteiliges, das man am Handy nicht erkennt.
- Die Beschreibung in `shots.md` ist der Kern des Bildes. Komposition, Licht, Nebenhandlung und Bewegung entwirfst du. Findest du etwas, das den Satz klarer oder schöner zeigt, bau das und schreib die neue Zeile (id, Typ, Bild, Marke, mit Tabulatoren wie in `docs/pictures.tsv`) nach `/tmp/claude-0/b/<name>/plan.tsv`. In `docs/` änderst du nichts, dort arbeiten mehrere gleichzeitig.

## Bewegung
- Akzent auf das gesprochene Wort, ±2 Bilder. Anker sind Satz-ids und gesprochene Wörter (`s.r`, `s.w`, `s.we`, `spoken()`), nie Sekunden. Jedes Schlüsselwort löst sichtbar etwas aus.
- Kamera: `q4`, `glide` (ein Weg durch alle Punkte). Landungen `xo`, Überschwingen nur bei Schlössern, Hebeln, Stempeln. Papier ist weich, Gold ist schwer, Cyan ist Licht. Große Rückzüge 1,2 bis 1,5 s, Landung auf dem Wort.
- Nichts steht länger als 2 s ohne sichtbare Änderung: Nebenbewegung in jeder Fläche (Licht, Stoff, Dampf, Wasser, Papier), Vorbereitung vor und Nachklang nach jeder Hauptbewegung. Höchstens ein bis zwei Hauptbewegungen gleichzeitig, der Rest ruht.
- Übergänge: eine Form aus Bild A wird zu einer Form in Bild B (`out: { k: 'fn', fn, lead, dur }`), Träger kommt aus der Szene. Harte Schnitte nur an den Werbepausen (MR). Zeilen mit Marke B sind Beats im laufenden Shot, dafür kein neuer Shot.
- Schnelle Stellen als `fast: (s) => [[t0, t1]]` melden, dann rendert der Endrender echte Bewegungsunschärfe (Übergänge haben sie immer).

## Tempo (Jakob am 24.12. zum Hook: „vl is sie minimal zu schnell“, dann „sonst war animation top also auch nicht zu viel verändern“)
Der Hook ist das Maß, um eine Spur ruhiger: im Mittel 4,7 s je Bild, davon 3,4 s frei, also ohne laufenden Übergang (Film 123: 4,0 und 3,2 s). Station 1 war in der ersten Fassung mit 3,4 und 2,5 s zu hastig. `node tools/check.mjs tempo VON BIS` misst es und nennt zu kurze Bilder.
- **Im Mittel 4 bis 4,7 s je Bild, jedes Bild steht mindestens 1,5 s frei.** Kurze Sätze (unter 2 s) bekommen in der Regel kein neues Bild, sie sind ein Beat im laufenden: Das Ding im Bild tut auf dem Wort, was der Satz sagt. Aus einer Marke N in `shots.md` darf dafür ein B werden; nimm die Bildidee als Verwandlung mit oder lass sie weg. Lieber 30 starke Bilder als 40 hastige.
- **Übergänge 0,9 bis 1,2 s,** große Fahrten bis 1,5 s. Sie beginnen in der Sprechpause davor und landen auf dem Wort, nicht dahinter.
- **Nach der Landung kommt das Auge an:** etwa 0,5 s ohne neue Hauptbewegung, nur Licht, Stoff, Dampf, Papier. Danach die Handlung des Bildes. Nach einem Schlag (Buch fällt zu, Stempel) bleibt das Ergebnis einen Moment liegen, bevor es weitergeht.
- Ruhiger heißt nicht stiller und nicht langsamer erzählt: Es bleibt immer etwas in Bewegung (höchstens 2 s ohne sichtbare Änderung), nur nicht alles auf einmal.

## Schrift
Instrument Serif für Zahlen, Zitate, Titel; Inter 500/600 für Beschriftung. Zahlen und Kernwörter mindestens 90 px, gern 200 bis 500, Beschriftung mindestens 26 px, 54 px Abstand zum Rand. **Unter y 885 keine Schrift und nichts Wichtiges** (Untertitel). Schrift ist Teil des Bildes (steht im Raum, wird beschienen, geschnitten, verdeckt), kommt Wort für Wort auf der Stimme. Kein Wort doppelt, das der Untertitel ohnehin zeigt, außer es ist der Kern.

## Technik
- Canvas 2D mit `@napi-rs/canvas`. Alles ist eine reine Funktion von t, kein `Math.random`, kein `Date`. `globalAlpha` nur multiplizieren. Nichts per `if` voll einschalten: wachsen, bauen, aus einer Form entstehen lassen.
- Hilfsflächen, die jedes Bild neu bemalt werden, mit `canvas()` anlegen (in `memo`) und vor jedem Gebrauch ganz mit `clearRect` leeren, sonst wächst der Speicher.
- Eine neu bemalte Hilfsfläche, die danach **mehrmals** gezeichnet wird (in Streifen verzerrt, gekachelt, mit Schatten und noch einmal), nach dem Malen mit `freeze(c)` einfrieren. Sonst kopiert jedes `drawImage` die ganze Fläche: 270 Streifen haben im Hook 7,5 GB für ein einziges Bild gebraucht und den Render still abgeschossen. Einmal pro Bild zeichnen geht ohne.
- Teure feste Flächen einmal malen (`plate`, `art`, `soft`, `pixels` in `memo`), Ziel unter 250 ms pro Bild in 1080p, auch in Übergängen.
- Dateien: nur deine Szene `scenes/<name>.mjs` (`export default (T, R) => [shots]`) und dein Teilelager `lib/<name>_parts.mjs`. `lib/kit.mjs`, `lib/props.mjs`, `film.mjs`, `engine.mjs`, `render.mjs`, `tools/`, `audio/` liest du nur. Orte, die ein anderer Abschnitt baut, importierst du aus dessen Teilelager (Tabelle unten).
- Der Code wird eingecheckt: lesbar, knapp, englische Kommentare, kein toter Code. Für dich baut niemand nach.
- Stein, Riss (`slit`), Schuhschachtel, Kalenderblatt, Wochenbrot, Backblech, Eis am Stiel, Uhr, Märchenseite, Handy, große Hände und die festen Menschen kommen immer aus `lib/props.mjs`, nie selbst gezeichnet. Fehlt dort eine Haltung oder ein Parameter, bau eine Ergänzung in deinem Teilelager und nenne sie in der Abgabe.
- Kein Code, kein Bausatz und kein Motiv aus anderen Filmen (`films/*`), kein `git`, keine Uploads, keine weiteren Agenten, keine Änderung außerhalb von `code/` und `/tmp/claude-0/`.
- Der Rechner hat 4 Kerne und 15 GB für bis zu acht Leute. Vor jeden `node`- und `ffmpeg`-Aufruf kommt `/tmp/claude-0/turn` (`/tmp/claude-0/turn node render.mjs …`), das wartet auf einen freien von vier Plätzen; gib dem Befehl darum 5 bis 10 Minuten Zeitlimit. Bögen klein halten (`--w 480`, höchstens 40 Bilder je Aufruf), höchstens zwei Aufrufe gleichzeitig, keine ganzen Filme rendern.
- Sparsam lesen: große Einzelbilder nur für Zweifelsfälle, von langen Dateien nur die Stellen, die du brauchst (`grep -n`, `sed -n`, `cut -c`). An den Bildern selbst wird nicht gespart.

**Geteilte Orte.** Sie sind fertig, importiere sie aus dem Teilelager (genaue Parameter im Kopfkommentar der Funktion). Fremde Teilelager nie ändern, eine fehlende Variante baust du in deinem eigenen.
| Datei | Funktionen | benutzt von |
|---|---|---|
| `lib/sH_parts.mjs` | `harbour(ctx, t, { sun, day, cam, boat })` ganzes Hafenbild, `sun` 0 bis 1 = wie weit die Sonne aufgegangen ist, `day` 0 Nacht bis 1 goldener Morgen · `rowboat(ctx, x, y, s, { t, row, view })` du im Boot · `planet(ctx, x, y, r, { t, light })` `light` .2 = nur das eine Fünftel, 1 = ganz hell · `beach(ctx, t, { towers: (i) => 0…1, wave, wash })` die zwölf Sandtürme und die cyan Welle · `note(ctx, x, y, w, { age, gold })` die Notiz „IDEA: …“ | s1, s2c, sS |
| `lib/s1_parts.mjs` | `street(ctx, t, { cam, mood, lit })` deine Straße: Bäckerei, Gasse mit Lieferwagen, Apotheke mit Büro im ersten Stock, Baum, Laterne. `mood` 'evening', 'night', 'rain', 'winter', 'dawn', 'day' · `bakery(ctx, t, { mood, cam })` innen mit Theke und dem einen Stuhl · `chair(ctx, x, y, s)` · `bubbleCake(ctx, x, y, s, { grow, flags, lit })` Torte aus Sprechblasen | s2a, s2c, s3a, s3b, sS |
| `lib/s2a_parts.mjs` | `office(ctx, t, { mood, cam, lamp })` das kleine Büro über der Apotheke · `ledger(ctx, x, y, w, { ticks, tint })` Rechnungsbuch · `ropeBridge(ctx, t, { planks: (i) => 0…1, cam })` | s2c, s3a, s3b, sS |

Kleinere Helfer, die es schon gibt (Kopfkommentar lesen, bevor du etwas Ähnliches neu schreibst): `kit.mjs` `aura` (Licht, das einem Umriss folgt), `halo`, `castShadow`, `seen` · `sH_parts.mjs` `stars`, `water`, `tear` (eine Seite reißt), `mic` (Mikrofon-Rakete), `doer` (Figur, die etwas greift), `sound` · `s1_parts.mjs` `workHand`, `busy` (Mensch bei der Arbeit) · `s2a_parts.mjs` `fall` (Schnee, Blüten, Regen), `rays`, `motes`, `tick`, `pencil`, `tag`, `robed`, `pistons` (die Säulen aus 2.02), `growth` (Türrahmen), `breath`.

## Prüfen (Pflicht, in dieser Reihenfolge)
1. `node render.mjs --sheet /tmp/claude-0/b/<name>/a.jpg --from 1.01 --to 1.09 --every .5` und **den Bogen selbst ansehen**, dazu jeden Übergang alle 0,1 s (`--at`). Einzelne Bilder groß: `--snap 1.04+1.2 --out /tmp/claude-0/b/<name>`.
2. Nach dem ersten Durchgang die zehn schwächsten Bilder ehrlich benennen und neu komponieren, dann die nächsten fünf.
3. `/tmp/claude-0/par.sh jumps VON BIS 4 /tmp/claude-0/b/<name>/jumps.log` (`tools/check.mjs jumps` in vier Teilen nebeneinander, rund 3 s je Filmsekunde: Dinge, die in einem einzigen Bild da, weg oder größer sind, der häufigste Fehler), `node tools/check.mjs type VON BIS` (Schrift im Untertitelband oder am Rand), `speed`.
4. `node --expose-gc tools/check.mjs memory VON BIS` darf nichts melden (Bilder, die allein mehr als 0,5 GB brauchen).
5. Ein Stück als Video in halber Größe (`--scale .5 --vorschau`), `python3 tools/smooth.py`, `python3 tools/calm.py`.
6. Die Prüfer des Kritikers selbst laufen lassen, jeder echte Fund ist später ein Muss-Punkt: `node --expose-gc ../../../bausatz/pruefen.mjs --film film.mjs --from VON --to BIS` (`KANTE`: der Übergang trifft bei u = 0 oder u = 1 nicht genau das alte oder neue Bild; `LEER`: ein fast einfarbiges Bild; in Stücken von höchstens 40 s, sonst reicht der Speicher nicht) und `python3 ../../../bausatz/pruefen.py <video>` (`SPRUNG`, `BLITZ`). `SCHRIFT` von dort gilt für uns nicht, dafür ist `check.mjs type` da.

## Lehren aus der Kritik an Film 123 (gleich richtig machen)
- Keine Doppelbilder, wenn eine Fläche über Dinge ausblendet. Kein Licht durch Wände im ersten Bild. Schatten müssen als Schatten lesbar sein.
- Das wichtigste neue Wort ist nie das kleinste. Schilder und Etiketten ganz im Bild. Keine halb angeschnittenen Köpfe.
- Menschen gehen auf sichtbarem, durchgehendem Boden, Füße rutschen nicht (`ph = Weg / (STRIDE * Höhe)`), Profil und Front klappen nie wie eine Karte um (`personT`), Unterarme und Hände sind echte Formen und berühren, was sie halten.
- Rennen, Diagramme und Skalen lesen sich als das, was sie sind (Start, Bahnen, Achsen, Zahlen). Teilchen liegen hinter der Schrift. Zitate nie nur als Schrift auf leerer Fläche: die Szene reagiert auf die Wörter.

## Lehren aus der Kritik an unserem eigenen Film (Runde 1: Hook 7,5 · Station 1 7 · Station 2a 6)
Jeder dieser Punkte war mehrmals ein Muss-Punkt. Wer sie beim ersten Bauen einhält, spart eine Runde.
1. **Übergänge.** Bei u = 0 steht genau das alte Bild da, bei u = 1 genau das neue: alles, was der Träger bewegt, beginnt und endet dort, wo der Shot selbst es zeichnet, gleiche Stelle, gleiche Größe, gleiche Farbe. Dazwischen nie ein leeres oder einfarbiges Bild (Schleier, Nebel, Blitz höchstens .5, etwas Erkennbares bleibt immer stehen), keine Kreisblende, kein hartes Rechteck und kein Bild im Bild, kein Sturz in eine Farbfläche. Nichts bleibt am Rand hängen, was der Träger wegschiebt.
2. **Nichts springt.** Was kommt oder geht, braucht mindestens 3 Bilder: Schrift und Etiketten blenden oder schreiben sich, Dinge wachsen, fallen, klappen. Zwischenwerte einer Zahl, die nicht im Faktencheck stehen, gibt es nicht.
3. **Arme.** Jeder Arm geht bis zur Schulter oder aus dem Bild. Zeichnet die Szene eigene Arme, bekommt die Figur `arms: 'none'`, hebt sie beide, `arms: 'up'`. Nie vier Arme, nie ein Ärmelstumpf im freien Bild (`palm`, `grip`, `pinch` haben `long`), der Ärmel hat die Jackenfarbe der Figur.
4. **Ein Licht, das man sieht.** Jedes Bild hat eine erkennbare Lichtrichtung und lange Schlagschatten, auch auf Wänden und Tischen. Gleichmäßig helle oder flach blaue Wände waren jedes Mal ein Fund. Horizont oder Boden stehen vom ersten Bild an.
5. **Der Sinn vor der Form.** Zuerst fragen: Was sieht ein Fremder ohne Ton? Ein Zeichen auf leerer Fläche, ein Diagramm ohne Ding oder ein Schild, das alles erklären muss, ist durchgefallen. Menschen, die etwas tun, und Dinge, die sich verwandeln, haben immer gewonnen.
6. **Eigene Motive.** Verbotene Dinge (`docs/MOTION.md`, „Eigene Motive“, und `films/MOTIVE.md`) schleichen sich als Nebensache ein: Schloss, Lupe, Preisschild, leerer Stuhl, Säulenhalle mit Goldriss. Auch innerhalb des Films kein Ding zweimal in derselben Rolle; die Bögen der fertigen Stationen ansehen.
7. **Tempo.** Höchstens drei Wechsel je Sekunde in Feeds, Reihen, Zählern und Blättern, sonst flackert es. Höchstens drei Blitze je Sekunde.
8. **Gesichter und Köpfe** bleiben frei: keine Sprosse, kein Schild, kein Rahmen darüber.
9. **Ein Mensch, eine Farbe.** Wer in der Szene wiederkommt, behält Mantel und Größe. Gelb und Orange trägt niemand außer dir (der Dachdecker hat seine orangebraune Latzhose).
10. **Der Riss** (`slit`) ist eine Öffnung in Papier: waagrecht, nie als Auge, nie hochkant. `view(c)` zeichnet einen Ort dahinter, `slitPts` gibt den Umriss für Verwandlungen (nicht für Lichtflecken auf dem Boden, die sind weiche Ellipsen).

## Abgabe
Erst abgeben, wenn du jedes Standbild als Plakat aufhängen würdest. Dann kurz: Dateien, bekannte Schwächen, Messwerte (jumps, type, speed, calm, smooth), Pfade der Bögen. Keine Selbstbenotung, das macht ein unabhängiger Kritiker.
