# Film 110 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"` (seit 27.12., REGELN §10 „Ausnahme Film #110“; bis dahin max). Welches Teil deines ist, steht im Aufruf und unten.

## Zuerst laden und lesen
1. Skills, volle Texte **aus dem Repo** (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie ist älter): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Bilder mit Zahlen dazu der installierte Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md`, `bausatz/beispiel/scenes/licht.mjs` und `bausatz/beispiel/figuren.jpg`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz und deinen Teil von `docs/shots.md`. REGELN §13.
5. Die gemeinsamen Dinge dieses Films (Abschnitt unten) und ihren Bogen `docs/dinge.jpg`. **Benutze sie, zeichne sie nicht neu.** Das Oval, das Aktenfeld und die Zeile sehen im ganzen Film gleich aus.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**. Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.
- **Daran sind andere Filme hängen geblieben:** ein Bild, das nur aus Dingen auf einem Verlauf besteht · drei Bilder hintereinander mit dem Ding in der Mitte · gleichmäßig helle oder flach blaue Wände ohne Lichtrichtung · Figuren, die schweben, vier Arme haben oder neben den Gegenstand greifen · ein Ärmelstumpf im freien Bild · Übergänge, die am Ende um ein paar Pixel springen · ein Schild, das alles erklären muss · ein großer Moment, der nach einer halben Sekunde vorbei ist.

Die Bildliste sagt, **was** zu sehen ist. Aufteilung, Blickwinkel, Tiefe und Vordergrund komponierst du. Findest du für einen Satz ein klareres Bild aus derselben Welt, nimm es, prüfe es gegen `films/MOTIVE.md` und melde die Zeile bei der Abgabe. `docs/pictures.tsv` ändert nur die Hauptsitzung.

## Tempo
Jakob zum Hook von #113: „vl minimal zu schnell“, „sonst top, nicht zu viel verändern“. Dieser Film ist lang und erzählt ruhig. Die Bildliste ist schon darauf ausgelegt, ein Motiv steht im Mittel 6,4 s. Verdirb das nicht durch zusätzliche Schnitte.
- **Jedes neue Bild steht mindestens 1,5 s frei,** also ohne laufenden Übergang.
- **Übergänge 0,9 bis 1,2 s,** große Fahrten bis 1,5 s. Sie beginnen in der Sprechpause davor und landen auf dem Wort, nicht dahinter.
- **Kurze Zeilen (unter etwa 2,7 s)** bekommen nur eine einzige Sache. Haben sie ein eigenes Bild (1.11, 1.29, 2.33, 2.66, 2.75, A.01, A.03, A.05, A.08, 3.40, 4.46, S.03, E.04), beginnt der Übergang ins nächste erst nach dem letzten Wort (`lead` 0 bis .2) und darf in den nächsten Satz hineinreichen.
- **Zeilen mit Marke B** sind Beats im laufenden Bild. Wechselt dabei der Ort oder der Blick, ist es eine Kamerafahrt von etwa 0,8 s im selben Raum, nie ein Schnitt.
- **Nach der Landung kommt das Auge an:** rund 0,5 s ohne neue Hauptbewegung, nur Licht, Stoff, Dampf, Papier. Nach einem Schlag (Stempel, Stein, Buch) bleibt das Ergebnis einen Moment liegen.
- Ruhig heißt nicht still: Nie länger als 2 s ohne sichtbare Änderung. Ausnahme sind die drei Stillen in `MOTION.md`.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: aus `scenes/` und `lib/` heraus `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. Dazu gehört die alte Fassung dieses Films in der Git-Geschichte. `@napi-rs/canvas` nicht selbst installieren.
- **Zuerst in jeder neuen Shell:** `cd /home/user/scenario/films/110-ai-breakthroughs-2026/code && export CLIP_FRAMES=/tmp/f110/v4/clipframes DISABLE_SYSTEM_FONTS_LOAD=1 CHUNKS=<dein Teil>`. Der Endrender läuft auf Rechnern ohne Systemschriften. Benutze nur Zeichen, die Instrument Serif und Inter haben (š und č nur Instrument Serif). Pfeile, Haken und Sterne zeichnest du als Formen.
- **Nur deine Dateien ändern:** `scenes/<teil>.mjs` und `lib/<teil>_parts.mjs`, dazu die gemeinsamen Dateien, die unten bei deinem Teil stehen. Fehlt anderswo etwas, ergänzt du es in deinem Teilelager und meldest es bei der Abgabe.
- **Code schreibst du mit Write und Edit,** ganze Funktionen am Stück, nicht mit Ketten kleiner Ersetzungen per Skript. Die Modell-Sperre des Projekts liest aus dem Protokoll, woher jede Zeile stammt, und erkennt Stückwerk nicht wieder.
- Code und Kommentare auf Englisch, knapp, wie in `bausatz/`: sprechende Namen, eine Funktion je Ding, die Angaben als Kommentar direkt darüber. Keine Reste, keine auskommentierten Versuche.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren. Hilfsflächen, die mehrmals gezeichnet werden, nach dem Malen mit `freeze` einfrieren, sonst frisst ein einziges Bild Gigabytes. Wer eine Fläche wiederverwendet, leert sie mit `ctx.reset()`, nie mit `clearRect`.
- Malt eine Hilfe direkt ins Bild, gehören `save()` und `restore()` um ihren Aufruf. Sonst wandert eine Verschiebung ins nächste Bild.
- Was aus dem Nichts wächst, beginnt bei mindestens 2 % seiner Größe. Bei fast null platzen die Korn-Kacheln.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Die Sekunden in diesem Brief sind nur Wegweiser, maßgeblich ist `data/rows.json`.
- Übergänge stehen in der Bildliste hinter „⇐“ und in der Übergangskarte: welches Ding aus A wird welche Form in B. Baue sie als `out: { k: 'fn', … }`. Dazwischen nie ein leeres oder einfarbiges Bild, keine Überblendung, keine Kreisblende (die eine im Film gehört dem Hook). Wird ein Bild durch eine Form geschnitten oder verschoben, malst du es zuerst ganz auf ein eigenes Blatt (`canvas()`) und setzt es am Stück ein. Direkt durch eine Maske gemalt bleibt an der Kante eine helle Haarlinie.
- **Werbepausen:** Alle sechs Marken `T.MR(n)` liegen genau 1,4 s vor dem Beginn der nächsten Zeile. Der Shot danach bekommt `pre: 1.4`, sicherer `pre: T.G('<erste Wörter>', 0, T.MR(n)) - T.MR(n)`. Der Shot davor hat kein `out`: harter Schnitt, mit dem Formreim aus `MOTION.md` an derselben Stelle.
- **Weiche Grenzen zwischen zwei Teilen** (H.13 → 1.01, 1.34 → 1.35, 4.24 → 4.25, 4.55 → S.01): Der letzte Shot des früheren Teils sagt nur `out: (next) => next.wayIn`. Der erste Shot des späteren Teils bringt die Verwandlung mit: `wayIn: { k: 'fn', lead, dur, fn }`. In der Vorschau eines einzelnen Teils ist dort ein harter Schnitt, das ist in Ordnung.
- **Echte Clips:** Der Shot davor bekommt `out: openInto([x, y, breite])`, der Shot danach die Angabe `screen: [x, y, breite]`. Beides ist ein 16:9-Feld, das im gezeichneten Bild schon als helle Fläche da ist. Unten links steht der Name des Menschen (Kasten bei 84/706, 142 hoch), oben links die Quelle (80/54): Dort zeichnest du nichts.
- **Clips als Karte (C1, C5, C8):** Diese drei sind klein oder tragen Fremdes am Rand. Du schreibst in deinem Teilelager eine Bühne `stageC1(ctx, t, tile)`, die das ganze Bild zeichnet und den Clip `tile` (ein geladenes Bild, `t` ist die Filmzeit) in eine gerahmte Karte setzt. Die Seitenverhältnisse: C1 1216 × 688, aus einem winzigen Bild vergrößert, darum höchstens 760 px breit zeigen · C5 588 × 804 · C8 800 × 956. `node audio/clip_stage.mjs C1 --every 15` macht daraus Einzelbilder zum Ansehen, ohne `--every` alle. Danach zeigt auch die Vorschau den Clip. Beim Namen bleibt Platz.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen vom ersten Wort an. Behauptet wird nicht mehr als in `../skript/staunen-faktenzettel-v4.md`, `../skript/ampelseite-v4.md` und `docs/MOTION.md`, Abschnitt Genauigkeit.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts Wichtiges unter `y = 885`.
- Unter 250 ms je Bild in 1080p, auch in Übergängen.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten, nichts unter `/mnt/project-files` ändern. Arbeitsbilder nach `/tmp/f110/bau/<teil>/`.
- Der Rechner hat vier Kerne für zwei Agenten: Vorschauen mit `--jobs 1` oder `2`, Befehle kürzer als neun Minuten, lange Vorschauen in Stücken. Von langen Dateien nur lesen, was du brauchst. An den Bildern selbst wird nicht gespart.

## Ablauf
Arbeite in Stücken von acht bis zehn Bildern: bauen, ansehen, verbessern, dann das nächste Stück. Führe nebenbei `/tmp/f110/bau/<teil>/notizen.md` (was fertig ist, was offen ist, was du über den Bausatz gelernt hast), damit du nach einer langen Strecke weißt, wo du stehst.

1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Dazu der Blickwinkel, damit er nicht zweimal hintereinander gleich ist. Erst dann Code.
2. Bauen, dann Bogen ansehen (aus `code/`): `node ../../../bausatz/render.mjs --snap 1.01,1.02,… --scale .4 --sheet /tmp/f110/bau/<teil>/bogen.jpg`. Einzelne Bilder auch in voller Größe (`--snap 1.06+1.2 --out <ordner>`).
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `node --expose-gc ../../../bausatz/pruefen.mjs --from … --to …`, immer in Stücken von höchstens 25 Sekunden, sonst reicht der Speicher nicht. Vorschau rendern (`node --expose-gc ../../../bausatz/render.mjs --out /tmp/f110/bau/<teil>/vorschau.mp4 --scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte <ordner>`. Alle Funde beheben. Jeden `SPRUNG` als Ausschnitt ansehen: In #113 war einer von 94 echt, und den hätte sonst niemand bemerkt.
   `node tools/boegen.mjs vorschau.mp4 --start … --out …` macht aus der Vorschau Bögen mit einem Bild je halber Sekunde und jeden Übergang als Streifen mit zwölf Bildern, `--at 78.2,81` nur einzelne Stellen. **Alle ansehen.** Bewegung sieht man nur dort.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, geänderte Bilder mit Zeile, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Höchstens 40 Zeilen. Die **Geräusch-Momente** kommen in eine eigene Datei `docs/geraeusche/<teil>.md`, eine Tabelle: Zeile, Wort oder Zeit, was man sieht, Material, leise oder kräftig, links, Mitte oder rechts. Daraus macht die Hauptsitzung die Geräusche per Code. Keine Selbstbenotung, das macht der Kritiker.

---

## Gemeinsame Dinge
`lib/look.mjs` und `lib/line.mjs` gibt es schon, sie kommen von der Hauptsitzung. Wer darin etwas vermisst, darf ergänzen, die vorhandenen Aufrufe bleiben, wie sie sind. Alles andere baut der Hook-Agent **zuerst, noch vor seinen Szenen,** weil der Hook es fast alles braucht. Jede Datei hat im Kopf ihre Angaben, und `sheets/dinge.mjs` zeichnet `docs/dinge.jpg` (unter 1 MB): jedes Ding groß und klein, darunter der Aufruf, der es erzeugt. Danach greifen neun andere Agenten danach, ohne den Code zu lesen.

| Datei | Inhalt | braucht |
|---|---|---|
| `lib/look.mjs` ✓ | `WHO`: alle Leute aus MOTION.md, `personF(ctx, x, y, h, { ...WHO.doctor, t })`, dazu `crowd(i)` für alle anderen in eigenen dunklen Tönen. Farben `GOLD` (Fund), `AMBER` (Lampe, Sonne), `LINE` (Cyan), `SCAN` (Grautöne) | alle |
| `lib/scan.mjs` | `scan(ctx, x, y, w, …)`: das Schnittbild, gemalt wie ein beleuchtetes Fenster. `SPOT` ist die Stelle, etwa .64 / .42 der Ovalbox, rund 2,6 % ihrer Breite, einen Hauch dunkler als ihre Umgebung, **von H.01 an in jedem Bild**. Angaben: `gold` 0 bis 1 zieht die feine Linie um die Stelle (nur ab 4.27), `rim` Schimmer um den Rand (H.12), `back` Rückseite des Blatts, `label` ILLUSTRATION, `lit` Helligkeit. `yours: true` ist dein eigener, gesunder Scan aus H.02: gleiche Machart, **ohne** Stelle | Hook, 1b, 2c, 3, 4b, 5 |
| `lib/files.mjs` | `field(ctx, t, …)` das Aktenfeld von der Kante und von oben, `folder(ctx, …)` eine Mappe groß, zu bis offen, mit Inhalt und Licht. Texte der Reiter als Funktion, ein Reiter YOU in Gelb | Hook, 1a, 2c, 5 |
| `lib/line.mjs` ✓ | `line(ctx, punkte, …)`: die Cyan-Zeile, gerade, mit `bow` gebogen, mit `to` als Schrift, die sich schreibt. `lit(ctx, a, b, …)` ist ihr Licht auf dem, worüber sie wandert: zuerst zeichnen, im Ausschnitt des Dings, dann die Zeile darüber | alle |
| `lib/star.mjs` | `starPts` 29 Lichter auf den Kanten eines fünfzackigen Sterns und die Mitte, `star(ctx, …)` mit Helligkeit je Licht | Hook, 4b, 5 |
| `lib/clinic.mjs` | das Sprechzimmer aus zwei Richtungen (von der Liege, von hinter der Liege), Papierbahn auf der Liege mit Falten, Leuchtkasten, die Ärztin mit und ohne Blatt im Gesicht. Das Blatt ist Papier, das weich hängt, mit Zeilen, nie eine Maske | Hook, 4b, 5 |
| `lib/parking.mjs` | der Parkplatz im Abendlicht, genau von oben, mit NORMAL als Straßenschrift, ein Mensch geht, sein Schatten hüpft. Angaben: wer geht, wie hoch der Schatten springt, `gap` lässt in der Mitte des Schattens ein Stück fehlen | Hook, 4b |
| `lib/path.mjs` | die dreißig Steinplatten, vorn 30, hinten 1 | Hook, 4b |
| `lib/coal.mjs` | `lump(ctx, x, y, w, …)`: der verkohlte Klumpen, matt, bröselig, mit einem Stück Rolle am Rand. `open` legt den Blick auf die Windungen frei | Hook, 2c, 3, 4a, 5 |

**Hände ganz nah** kommen fertig aus dem Bausatz, niemand zeichnet eigene:
`import { hand, POSE, mixPose, handAt, aim, makeThing } from '../../../../bausatz/hands.mjs'` (steht absichtlich nicht in `index.mjs`). Zuerst `bausatz/beispiel/haende.jpg` ansehen, dort stehen alle 33 Haltungen mit ihren Angaben, dann den Abschnitt „Hände“ im README.
- Der `look` ist derselbe wie bei der Figur aus `lib/look.mjs`, sonst passen Haut und Ärmel nicht zusammen.
- Was eine Hand hält, baut ihr mit `makeThing`. Es liegt dann von selbst zwischen Daumen und Fingern und bekommt dasselbe Licht. Nichts frei über die Finger malen.
- Handschuh (1.19, 2.23): `plain: true, sleeve: false, girth: 1.05` und eine eigene Farbe in `look.skin`.
- Die durchscheinende Hand (3.09): `handPath` als Ausschnitt, die goldenen Bänder laufen mit `handAt` an den Fingern entlang.
- Nicht langsam vorbeidrehen bei `yaw` 71 (Griff), 230 und 249 (Faust, zeigende Hand), dort springt sie leicht. `handInHand` ist nur in der Ansicht vom Bogen geprüft.
- Eine Kinderhand gibt es nicht. 1.50 (Fäustling) und 4.07 (Kind klein, genau von oben) kommen ohne aus.
- Bisher hat kein Kritiker diese Hände in einer Szene gesehen. Sieht eine falsch aus, ändert ihr Haltung oder Blickwinkel, **nie** die Dateien `hands*.mjs`: Danach wäre der Modell-Nachweis für alle Filme ungültig. Eigene Haltungen stehen in euren Dateien.
- Das Telefon baut Teil 3 in `lib/phone.mjs` (3.29), 2c nimmt es für 2.74, A.03 und A.04.

Vorschläge für die Haltung, 37 Bilder:

| Teil | Bild und Haltung |
|---|---|
| 1a | 1.19 Kapsel `fine` · 1.26 Eisennagel `knife` |
| 1b | 1.42, 1.45 Glas `mug` · 1.51 Linse `pinch3` · 1.53 ihre Hand auf seiner `rest` und `pat` · 1.62 Mobile `pinch`, dann `letGo` |
| 2a | 2.04 außen am Glas `flat` · 2.06 offene Hand `bowl` · 2.10 beide Hände `open`, rechts und `side: 'left'` · 2.11 Pillen auf `bowl` · 2.14 Tablette `fine`, darin klein `thumb` in einer Farbe · 2.15 tastet mit `hover`, dann `bottle` · 2.22 Schieber `pinch` · 2.23 `rest` · 2.29 Maßband `pinch` |
| 2b | 2.46 tippt ans Glas `press` mit `aim` · 2.49 am Blechrand `hook` · 2.56 am Türgriff `grip` |
| 2c | 2.59 am Bettgitter `grip` · 2.60 Fingerkuppe `point` mit `aim` · 2.62 `rest` · 2.74 `reach`, dann `phone` · A.03, A.04 `phoneUp`, der Daumen drückt · A.08 Mappe `pinch` |
| 3 | 3.09 Zahnbürste `grip`, dann `open` · 3.18 ziehen am Knoten `pinch`, vier verschiedene Ärmel · 3.29 `phone` · 3.44 das Blatt landet auf `bowl` · 3.45 `rest` und `pat` |
| 4a | 4.15 Klavier `hover` und `press` |
| 4b | 4.40 Papierkugel `mug` · 4.50 Stift `knife` · 4.55 Würfel `pinch3` |
| 5 | S.13 auf dem Papier `spread`, dann `rest` · E.05 Pinsel `reach`, dann `knife` |

**Vereinbart ist außerdem:**
- Jeder Teil exportiert seine Platzzahlen in ihrem Stoff als `numbers = { 29: (ctx, x, y, h) => … }`. In S.02 stehen alle dreißig zusammen, darum lesbar von 60 bis 700 px Höhe. Die 30 gehört dem Hook.
- Drei Teile exportieren kleine Andenken als `keepsakes = { stone: (ctx, x, y, h) => … }`: 1a Schallplatte, Papagei, Stein · 1b Dia · 2a Würfel, Flasche, Pflaster. Sie stehen in 2.45 auf dem Fensterbrett, die aus 1a hängen schon in 1.62 als Papier am Mobile.

## Reihenfolge
Immer zwei Teile zugleich, nie Nachbarn:

| Runde | Teile | warum so |
|---|---|---|
| 1 | Hook und 3 | Der Hook baut die gemeinsamen Dinge. Teil 3 braucht davon nur Kohle und Scan, beide erst in 3.46: Dieses Bild baut er zuletzt. Er baut `lib/phone.mjs` für 2c. Nach dieser Runde kommt die Kritik allein, was sie findet, steht danach in diesem Brief |
| 2 | 1a und 2a | bringen die ersten Andenken und Zahlen |
| 3 | 1b und 4a | 1b braucht die Andenken aus 1a |
| 4 | 2c und 4b | 2c braucht das Telefon aus 3, 4b das Dach, den Parkplatz und den Weg aus dem Hook |
| 5 | 2b und 5 | 2b braucht die Andenken aus 1a, 1b und 2a, 5 braucht alles. Darum schreibt 2b seine drei Zahlen (`numbers`) als Allererstes |

---

## Die Teile

### Hook · H.01 bis H.13 · 0:00 bis 1:06 · `scenes/hook.mjs`
Er setzt den Maßstab für alle anderen. Dazu gehören alle gemeinsamen Dinge aus der Tabelle oben, die noch kein ✓ haben. Neben dir arbeitet der Agent für Teil 3, er wartet auf `lib/coal.mjs` und `lib/scan.mjs`: Baue diese beiden zuerst.
- **Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei.** Es löst Thumbnail A ein, wirklich ansehen: `/mnt/project-files/scenario/thumbnails/uebersicht-2026-12-24/2 30 Breakthroughs.jpg`, oberstes Bild (in Konto B: Thumbnail A in Google Drive, Ordner des Films). H.01 ist seit dem 25.12. gebaut. Du von hinten auf einem flachen Dach, kleine Nachtstadt, ein Streifen Wasser, darüber der Stern. Die Schrift steht schon da: 30 AI BREAKTHROUGHS, die 30 in Gold. Nach fünf Sekunden ohne Ton muss jeder sagen können: Dreißig Dinge, und in der Mitte fehlt eins.
- YOU CAN'T SEE THIS ONE YET kommt erst auf „can't see it“.
- H.01 steht als eigene Funktion `roof(ctx, t, { gold })` in `lib/hook_parts.mjs`: 4b zeichnet in 4.30 genau dasselbe Bild noch einmal, nur mit der goldenen Linie.
- Wow: H.01 · H.06 (die Zeile hält an) · H.11 (Schafe, die in der Luft bleiben) · H.12 (der Weg).
- **Die Stelle ist im Oval schon gezeichnet, und nichts zeigt darauf.** Kein Licht, keine Zeile, kein Blick. In H.06 sehen wir nur die Rückseite des Blatts, das Gold fällt auf „saw“ von vorn auf deinen Mantel. In H.12 läuft nur ein Schimmer um den Rand.
- H.05: Der Pappdeckel fällt zu, auf dem Reiter steht NORMAL. Der Schlag kommt bei 30,2 s, gleich nach „file“, und die geschlossene Mappe steht einen Moment da, bevor das Feld entsteht. Kein Stempel.
- H.08 und H.09 sind eine einzige Fahrt.
- Höchstens **eine** runde Blende im ganzen Hook. Alle anderen Übergänge bewegen oder verwandeln das Ding selbst.
- Ende: der Riss in der ersten Platte vor deinen Stiefeln. Letzter Shot `out: (next) => next.wayIn`.

### Teil 1a · 1.01 bis 1.34 · 1:06 bis 3:31 · `scenes/s1a.mjs`
- Bringt `wayIn` für 1.01 mit: Der Riss in der Platte wird die Fuge zwischen den beiden Gesteinsplatten.
- Wow: 1.06 (der Wal) · 1.12 (das Gruppenfoto) · 1.16 („a“) · 1.27 (der Stein passt) · 1.33 und 1.34 (die Körner).
- 1.02 bis 1.05: Von den fünf Beben hatten drei die Vorzeichen, nur L'Aquila, Iquique und Kahramanmaraş leuchten golden.
- Clip C1 (1.10) ist eine kleine gerahmte Karte rechts der Mitte auf tiefem Blau mit zwei Walen, genau dort und so groß wie das helle Rechteck, das CLICKS in 1.09 hinterlässt. Der Weg hinein ist darum ein eigenes `out`. 1.11 nennt `screen` und steht bis in 1.12 hinein.
- **Werbepause 1 liegt mitten in deinem Teil,** nach 1.26: Der Stein von oben, Mitte (960, 480), rund 1200 breit, alle Linien fertig gekratzt. 1.27 zeigt denselben Stein am selben Ort, `pre: 1.4`. Auf „fit“ decken sich die Spuren mit den blanken Stellen, gleich nach dem letzten Wort (184,2 s) sind sie ganz golden.
- 1.23: Der Füllstand stimmt zur Skala, 725 zu 1.
- Baut in eigenen Dateien, was wiederkommt: `lib/whale.mjs` (1.06 bis 1.16, wieder S.04) und `lib/stone.mjs` (1.25 bis 1.28, wieder 2.45, S.06). Zahlen 29, 28, 27, 26, 25.
- Ende: 1.34, letzter Shot `out: (next) => next.wayIn`.

### Teil 1b · 1.35 bis 1.63 · 3:31 bis 5:36 · `scenes/s1b.mjs`
- Bringt `wayIn` für 1.35 mit.
- Wow: 1.41 (die Dias als Kirchenfenster) · 1.44 (der Strudel) · 1.54 (die Straßen im Chip) · 1.58 (die Hupe) · 1.62 (das Mobile).
- 1.47 bis 1.62 ist das Herz des ersten Drittels: Platz 21 ist ruhig und warm. Samuel und Penelope sehen wir nur von hinten, das halb gestrichene Zimmer erzählt für sie. Kein Bild zeigt ihr Kind.
- 1.55: Auf „eight“ sind genau acht goldene Punkte zu zählen, der achte geht bei 309,2 s an.
- 1.58: ohne Schnitt, die Kamera gleitet rückwärts durch die Heckscheibe hinaus.
- Baut das halb gestrichene Zimmer in `lib/s1b_parts.mjs`. Zahlen 24, 23, 22, 21, Andenken Dia.
- Ende, Werbepause 2: der Ring des Mobiles von unten, Mitte (960, 400), Radius 210.

### Teil 2a · 2.01 bis 2.30 · 5:38 bis 7:45 · `scenes/s2a.mjs`
- Anfang nach dem harten Schnitt: der zwanzigflächige Würfel, Mitte (960, 400), Radius 210.
- Wow: 2.05 (der Türsteher) · 2.08 (in deinem Mund) · 2.17 (NOT ME) · 2.25 (46 Milliarden Körner) · 2.28 (der Fuß geht hoch).
- Das Maßband wird durch deinen Teil hindurch kürzer: 30 FEET (2.07), auf der Zunge (2.08), am Bett (2.28), unter der Haut (2.30). Der Zuschauer soll es merken, ohne dass jemand darauf zeigt.
- 2.21 bis 2.24, Platz 17, ist leise: Klinikflur bei Nacht, der Mensch im Bett klein und würdevoll.
- Zahlen 20, 19, 18, 17, 16, Andenken Würfel, Flasche, Pflaster.
- Ende, Werbepause 3: das runde Pflaster auf dem Oberarm, Mitte (1120, 470), Radius 150.

### Teil 2b · 2.31 bis 2.56 · 7:46 bis 9:43 · `scenes/s2b.mjs`
- Anfang nach dem harten Schnitt: die erste stachlige Kugel im Sessel, Mitte (1120, 470), Radius 150.
- Wow: 2.34 (NEXT TEST) · 2.37 (drei Uhr nachts) · 2.43 (neunzig Türen in Echtzeit) · 2.51 (die Trichter) · 2.53 (die Stelzen).
- 2.43 läuft in echter Zeit: alle 0,667 s schlägt eine Autotür zu, mehr nicht. Die Regelmäßigkeit ist der Witz.
- Clip C4: 2.42 `openInto` durch das Seitenfenster des Wagens, 2.43 nennt `screen`.
- 2.45 zeigt dein Fensterbrett mit den Andenken aus `keepsakes`.
- Keine Marke, kein nachgebauter Roboter, kein nachgebautes Auto, keine Firmennamen.
- Zahlen 15, 14, 13.
- Ende, Werbepause 4: das runde Fenster in der Schwingtür, Mitte (960, 330), Radius 190.

### Teil 2c · 2.57 bis 2.79 und A.01 bis A.10 · 9:44 bis 11:56 · `scenes/s2c.mjs`
- Anfang nach dem harten Schnitt: die runde Deckenlampe, Mitte (960, 330), Radius 190.
- Wow: 2.60 (die Erbse) · 2.65 (UNKNOWN) · 2.74 (das Telefon) · 2.75 (THE DOG SAW THE CAT) · A.02 (der Ballon) · A.10 (die letzten drei).
- Kyra ist die wichtigste Person des Films neben dir. Aufrecht, ruhig, mit eigenem Willen. Der Rollstuhl bleibt, geheilt wird niemand, ihr Alter kommt nicht vor.
- 2.74 ist der Moment, auf den das ganze Kapitel wartet. Alles andere im Bild ruht: Nur das Telefon brummt, wandert auf die Kante zu, und ihre Hand fängt es auf.
- Clip C2: 2.70 `openInto` auf die umgedrehte Karte, 2.71 nennt `screen`.
- 2.76 ist eine einzige Mappe, ganz nah, nicht das Feld. In 2.77 steht die Kamera weiter hinten, die Mappe liegt auf ihren Knien.
- A.03 und A.04 sind die Bitte ums Abo, A.05 bis A.07 der Kurs: dieselbe Welt, kein Werbebanner. SUBSCRIBE steht als Teil des Bildes.
- Baut `lib/kyra.mjs` (Kyra und der Rollstuhl, von vorn, hinten und der Seite, mit Gewicht auf dem Boden; wieder S.05) und `lib/balloon.mjs` (A.02, wieder E.01 bis E.03 und im Schlussbild). Zahlen 12, 11.
- Ende, Werbepause 5: das fahle Oval im Spalt der letzten Mappe, Mitte (1240, 380), 260 breit, 190 hoch.

### Teil 3 · 3.01 bis 3.46 · 11:58 bis 15:24 · `scenes/s3.mjs`
Der längste Teil. Neben dir arbeitet der Hook-Agent und baut `lib/coal.mjs` und `lib/scan.mjs`: 3.46 kommt darum bei dir zuletzt, die Bögen dieser Dinge siehst du dann in `docs/dinge.jpg`. Das Telefon (`lib/phone.mjs`) kommt von dir.
- Anfang nach dem harten Schnitt: die ovale Loipe um die Tanne, Mitte (1240, 380), 260 mal 190. Die 1 ist eine Skispur bei x um 1000. Auf „ten“ (718,3 s) sind die beiden so tief wie die Unterkante der Schlaufe, damit Spur und Loipe als 10 zu lesen sind.
- Wow: 3.02 (die Bindung) · 3.07 (der leere Mantel) · 3.10 und 3.11 (IT HOLDS) · 3.14 (der Sturm passt) · 3.21 (11 DAYS) · 3.36 (Wörter wie Möbel) · 3.45 (der Satz hinter dem Vorhang).
- 3.03 bis 3.05: genau hundert Frauen, 80 und 74 zum Nachzählen.
- 3.35 und 3.36 gehören zusammen: Die Wörter aller anderen wiegen nichts, Marys Wörter sind Möbel, schwer und schön. Mary ist nie ein Opfer.
- Clip C5: 3.23 als Karte in Hochformat, 3.24 nennt `screen`. Clip C6: 3.42 im ganzen Bild, 3.43 nennt `screen`. Das Datum steht im Quellenkasten, dafür zeichnest du nichts. Bei 3.41 steht MARY, SPEAKING THROUGH THE CHIP.
- Zahlen 10, 9, 8, 7, 6, 5, 4.
- Ende, Werbepause 6: das Stück Kohle auf dem Couchtisch, Mitte (700, 560), rund 360 breit.

### Teil 4a · 4.01 bis 4.24 · 15:26 bis 17:25 · `scenes/s4a.mjs`
- Anfang nach dem harten Schnitt: derselbe Brocken oben auf der Schaufel, Mitte (700, 560), rund 360 breit.
- Wow: 4.04 (die Gasse, 944,1 s) · 4.06 (der letzte Schatten) · 4.08 (der gehobene Schulhof) · 4.13 (die Stufe, 989,8 s) · 4.18 (der Elefant) · 4.24 (YES.).
- 4.07 bis 4.24 ist das schwerste Stück des Films: Ein Laie muss ohne Ton verstehen, dass es unter dem Schulhof eine Treppe gibt, dass eine einzige Stufe fehlte und dass sie jetzt trägt, obwohl keiner sagen kann, warum. Schulhof, Klappe, Treppe und Sparschwein werden **einmal** gebaut und kommen dann aus immer neuen Richtungen vor: genau von oben, vom Rand hinein, von ganz unten hinauf, auf Fußhöhe.
- Wir schauen immer unter die Decke hinein, nie auf einen Schnitt durch die Erde. Auf keiner Stufe steht eine Jahreszahl.
- 4.21, Clip C7: Bridson ist nie im Bild. Es ist eine gezeichnete Zitatkarte zu seinem Originalton, die Szene lebt darum herum. Zeiten aus `T.clip('C7')`, Wortlaut mit allen Wiederholungen: “We have a Lean verification that says the, the Riemann hypothesis is, is solved, is true, but we don't have a human understanding of, of why that is yet.”
- Zahlen 3, 2.
- Ende: 4.24, letzter Shot `out: (next) => next.wayIn`.

### Teil 4b · 4.25 bis 4.55 · 17:25 bis 19:40 · `scenes/s4b.mjs`
- Bringt `wayIn` für 4.25 mit: Das Tor geht auf.
- Wow: 4.27 (die feine Linie) · 4.30 (das erste Bild) · 4.35 (drei Manteltaschen) · 4.37 bis 4.39 (hundert Vögel) · 4.43 (das Ohr am Scan) · 4.48 (die Zelte).
- **4.27 ist der Höhepunkt.** Bei 1052,1 s zieht sich die goldene Linie um die Stelle, die seit dem ersten Bild da ist. Danach bewegt sich 2,4 s nichts außer Korn und Atem. Die Linie kommt von uns, nicht von der Cyan-Zeile.
- 4.30 ist Bild für Bild H.01 aus dem Hook, neu ist nur die Linie. Der Übergang aus 4.29 beginnt früh (`lead` um .7), das Bild steht mindestens 1,5 s frei, 4.31 beginnt mit `lead` 0.
- 4.31 ist der Parkplatz aus dem Hook mit dem anderen Mann (Rauchgrau). In der Mitte seines hüpfenden Schattens fehlt ein Stück (`gap`).
- 4.37 bis 4.39: genau hundert Vögel, 3 bleiben, früh gefunden 44. Wer nicht zurückkommt, wird nicht gezeigt.
- Clip C8 (4.44) als Karte, 4.45 nennt `screen`.
- Zahl 1.
- Ende: 4.55, du hebst die Hand. Letzter Shot `out: (next) => next.wayIn`.

### Teil 5 · S.01 bis S.15, E.01 bis E.06 und Schlussbild · 19:40 bis 21:16 · `scenes/s5.mjs`
- Bringt `wayIn` für S.01 mit.
- Wow: S.09 (der Cursor kippt) · S.13 (das Papier wird still) · S.15 (EARLY, 1242,3 s) · E.04 (der Himmel ist Papier).
- S.09 trägt den Kernsatz des Films und bekommt den größten Maßstab: Der blinkende Cursor hört auf zu blinken, kippt um und **ist** die Zeile. Aus dreißig Lichtern wird der Stern, und er hat seine Mitte.
- Zwei Stillen: nach S.08 von 1206,9 bis 1209,3 s, nach S.13 von 1232,4 bis 1233,9 s. Nichts klingt dort hinein aus.
- S.11 bis S.15 nehmen H.03 wieder auf: derselbe Raum, dieselbe Liege, dasselbe Blatt. Diesmal wird das Papier glatt, und statt NORMAL steht dort EARLY.
- E.03 ist die Bitte ums Abo, E.04 bis E.06 der Kurs.
- Kommt zurück auf: alle Platzzahlen (`numbers`), `lib/whale.mjs`, `lib/stone.mjs`, `lib/coal.mjs`, `lib/kyra.mjs`, `lib/clinic.mjs`, `lib/balloon.mjs`.
- **Schlussbild** nach E.06 ohne Schnitt, 15 s, fast still: das Aktenfeld mit dreißig warmen Lichtern unter dem Ballon. Für die Kacheln von YouTube bleiben x 90 bis 700 und x 1220 bis 1830, jeweils y 250 bis 600, ruhig. Der Ballon hängt dazwischen, x 760 bis 1160.
