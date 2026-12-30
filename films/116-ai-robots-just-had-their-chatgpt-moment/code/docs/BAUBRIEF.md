# Film 116 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"` (seit 27.12., REGELN §10 „Ausnahme Film #116“; bis dahin max). Deine Station steht im Aufruf und unten unter „Die Stationen“.

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie ist älter und verlangt noch 3D): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz (Leitbild, zweites Hauptbild, feste Zeichen, Mäntel, Farbwelt, Übergangskarte, Genauigkeit, Einblendungen) und deinen Teil von `docs/shots.md`. REGELN §13.
5. **Die Zeichen dieses Films:** `docs/signs.jpg` wirklich ansehen, dann `lib/signs.mjs` und die Dateien dahinter (`matter` `hands` `robot` `giant` `table` `kitchen` `things` `cast` `lettering`). Über jeder Funktion steht, was sie kann. Roboter, Hände, Tisch, Teller, Pfanne, Dose, Tasse und alle Personen kommen von dort, zeichne sie nicht neu.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**. Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn. Und Humor: Dieser Film darf an vielen Stellen lachen (Soufflé, Toaster, Socke, Hühner).
- **Daran sind andere Filme hängen geblieben:** ein Bild, das nur aus Dingen auf einem Verlauf besteht · drei Bilder hintereinander mit dem Ding in der Mitte · Figuren, die schweben oder deren Hände neben dem Gegenstand greifen · eine Wand ohne Material · Übergänge, die am Ende um ein paar Pixel springen · ein großer Moment, der nach einer halben Sekunde vorbei ist.

Die Bildliste sagt, **was** zu sehen ist. Aufteilung, Blickwinkel, Tiefe und Vordergrund komponierst du. Findest du für einen Satz ein klareres Bild aus derselben Welt, nimm es, prüfe es gegen `films/MOTIVE.md` und melde die Zeile bei der Abgabe. `docs/pictures.tsv` ändert nur die Hauptsitzung.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: aus `scenes/` und `lib/` heraus `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. Dazu gehört die alte Fassung dieses Films in der Git-Geschichte und unter `/tmp/alt-116/`. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz oder in `lib/signs.mjs` etwas, schreibst du es in `lib/<deine Station>.mjs` und meldest es bei der Abgabe. Ist an einem Zeichen selbst etwas falsch, melde es ebenso.
- **Neue Dinge baust du aus `matter` und `part`** (`lib/matter.mjs`): ein Umriss aus Punkten, ein Stoff, eine Lampe. Dann haben sie dasselbe Licht und dasselbe Korn wie die Roboter und Teller daneben. `lamp` ist immer eine Stelle im Bild, dieselbe für alles in einem Bild.
- **≈ und π:** Instrument Serif hat beide nicht (leeres Kästchen). Jede Serifenzeile mit ≈ oder π schreibst du mit `label()` statt `type()`. Inter hat beide auch nicht, `label()` hilft dort nicht: Eine Zeile mit ≈ oder π steht immer in der Serife (Muster `sourceWithSign` in `lib/s4*.mjs`).
- Code und Kommentare auf Englisch, knapp, wie in `bausatz/`: sprechende Namen, eine Funktion je Ding, Angaben als Kommentar darüber. Keine Reste, keine auskommentierten Versuche.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues. Zeilen über 5 s haben zwei bis drei Beats.
- Übergänge stehen in der Übergangskarte: welches Ding aus A wird welche Form in B. Baue sie als `out: { k: 'fn', … }`, 1,2 bis 1,5 s, Landung auf dem Wort. Kommt zwischen zwei kurzen Sätzen keine Zeit dafür zusammen, darf es auch 0,8 s dauern, aber nie ein harter Schnitt sein.
- **Zählbares wird gezählt.** Ein Teller sind acht Sekunden: 1, 5 und 51 Teller stimmen in jedem Bild. Dasselbe gilt für ×10, 5 ×, vier Küchen, fünf Schichten, sieben Tage.
- Zitate wortgetreu wie in `docs/shots.md`, Einblendungen genau wie in `docs/MOTION.md`, sie stehen mindestens 2,5 s. Behauptet wird nicht mehr als im Faktencheck: `../skript/faktencheck-v7.md`.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts unter `y = 885`.
- Unter 250 ms je Bild in 1080p.
- **Zuerst in jeder neuen Shell:** `cd /home/user/scenario/films/116-ai-robots-just-had-their-chatgpt-moment/code && export CLIP_FRAMES=/tmp/claude-0/f116/clipframes DISABLE_SYSTEM_FONTS_LOAD=1 CHUNKS=<deine Dateien>`. Der Endrender läuft auf Rechnern ohne Systemschriften. Die echten Clips laufen bei jedem `CHUNKS` von allein mit. Fehlen ihre Einzelbilder noch, steht dort ein Hinweis statt des Bildes, das ist in Ordnung.
- **Code schreibst du mit Write und Edit,** ganze Funktionen am Stück, nicht mit Ketten kleiner Ersetzungen per Skript. Die Modell-Sperre liest aus dem Protokoll, woher jede Zeile stammt, und erkennt Stückwerk nicht wieder.
- Hilfsflächen, die mehrmals gezeichnet werden, nach dem Malen mit `freeze` einfrieren, sonst frisst ein einziges Bild Gigabytes. Wer eine Fläche wiederverwendet, leert sie mit `ctx.reset()`, nie mit `clearRect`. Was aus dem Nichts wächst, beginnt bei mindestens 2 % seiner Größe.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten, nichts unter `/mnt/project-files` ändern. Arbeitsbilder nach `/tmp/claude-0/f116/<station>/`.
- Befehle kürzer als neun Minuten halten, lange Vorschauen in Stücken rendern. Es laufen bis zu zwei Agenten zugleich, darum höchstens `--jobs 2`.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Dazu der Blickwinkel, damit er nicht zweimal hintereinander gleich ist. Erst dann Code.
2. Bauen, dann Bogen ansehen (aus `code/`): `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/claude-0/f116/<station>/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`. Einzelne Bilder auch in voller Größe ansehen.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Dateien> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start …`. Alle Funde beheben. `pruefen.mjs` und lange Vorschauen in Stücken von höchstens 25 Sekunden, sonst reicht der Speicher nicht.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Die Geräusch-Momente kommen nach `docs/geraeusche/<station>.md`, eine Tabelle: Zeile, Wort oder Zeit, was man sieht, Material, leise oder kräftig, links, Mitte oder rechts. In deine letzte Nachricht: Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, geänderte Bilder mit Zeile, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Die Stationen

### Hook · H.01 bis H.30 · 0:00 bis 1:47 · `scenes/hook.mjs`
- Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei: Thumbnail A ohne Schrift, noch fast dunkel. Die drei Thumbnails ansehen, aber selbst zeichnen: `/tmp/claude-0/f116/thumbs/f116-a-work-1280.png` (H.01), `f116-b-hands-1280.png` (H.08), `f116-c-woke-1280.png` (H.28). Fehlen sie noch, gilt die Beschreibung in `docs/MOTION.md`.
- Nach vier Sekunden muss jeder verstanden haben: ein Roboter kocht in deiner Küche.
- Diese Dinge zeichnest du als Erste, spätere Stationen benutzen sie wieder: das Wort “Never.” auf der Tischplatte mit der Tasse (6.30, 10.25), die Apfelschale mit Zeitcode (3.x, 10.08), die Schublade von oben, die fremde Wohnung von H.11 (10.22). Sie stehen als Funktionen mit Angaben in `lib/hook.mjs`, nicht in der Szene.
- Wow: H.01 das Auge geht auf · H.08 die fremden Hände gehören zu einer riesigen · H.09 das Popcorn füllt das Bild · H.28 der Ring der Sprechblase wird die Ohrscheibe.
- H.12: “Never.” muss sitzen wie ein Schlag. Das Wort steht einen Atemzug allein, dann landet die Tasse als Punkt.
- Clip C1 in H.18: mit `openInto` aus dem Teller hinein, danach nennt H.19 `screen`. Die fünf Clips samt Einblendung sind fertig (`lib/footage.mjs`), du baust nur den Weg hinein und hinaus.
- H.20 bis H.22 erklären, wie Roboter lernen. Ohne Ton muss man sehen: Er schaut zu, er scheitert, dann läuft die Bewegung aus dem Schirm in seinen Arm.
- H.29 ist der Beginn des zweiten Hauptbilds. Genau **ein** Teller, danach leeres Tuch bis ins Dunkel.
- Ende: H.30, der helle Tellerrand steht im Dunkel bei (960, 470), Radius 150, `out: joins['H.30']`.

### Die Zahl und die Bibliothek · 1.01 bis 2.21 · 1:47 bis 4:32 · `scenes/s1.mjs`, `scenes/s2.mjs`
- Schreibt den Übergang vom Hook in `lib/joins.mjs`: Der Tellerrand wird zum Ring der Ohrscheibe, wir fahren hindurch.
- Der Tisch der Chatbots ist derselbe Tisch mit `page` statt `place` (siehe Musterblatt). 4.16 bis 4.22 zeigt beide wieder.
- Wow: 1.07 der Tisch schießt aus der Küche · 1.19 der zweite Tisch klappt auf · 2.09 die Buchstabensuppe bis zum Horizont · 2.11 du liest, und die Eiszeit zieht vorbei · 2.20 die Spuren leuchten nur in den Menschen.
- 1.04 erklärt die Messung. Wer den Ton nicht hört, muss sehen: Die längste Aufgabe, bei der er mindestens die Hälfte allein schafft, bekommt die Zahl.
- 1.12: Levine in Pflaume, seine Karte EXPECTED ist gestrichelt. Der Tisch wächst daran vorbei, er dreht den Kopf mit.
- Harter Schnitt nach 1.20 (Pause 1): der Arm von (640, 860) schräg hinauf, Hand bei (1085, 468), die Tasse bei (1225, 392) auf der Tischkante. In 2.01 hält deine Hand an derselben Stelle die Schlaufe.
- 2.01 bis 2.04 sind vier kleine Wunder des Alltags. Gold zeichnet, was der Körper von allein tut. Die goldenen Spuren in 2.14 bis 2.16 stehen am Ende als Schleifen in der Luft, in 2.19 verblassen sie.
- Clip C3 in 2.18 aus der runden Topföffnung, er ist kurz (3,1 s). Seine Kachel steht als Bild auf dem Tisch, 800 × 800 bei (1016, 74), nachts.
- Ende: 2.21, der vierte Zähler springt auf DAY 1, seine Ziffernrolle sieht man, `out: joins['2.21']`.

### Zwei Spuren und der erste Chat · 4.01 bis 5.17 · 6:44 bis 9:28 · `scenes/s4.mjs`, `scenes/s5.mjs`
- Beginnt nach dem harten Schnitt mit zwei aufgesprungenen Körnern bei (700, 600) und (1220, 600), je rund 300 breit.
- Wow: 4.03 die Fabrik als Kuckucksuhr · 4.11 das Klappbilderbuch · 4.21 ein einziger Streifen Mondlicht · 4.23 die Trittleiter vor dem turmhohen Schrank · 5.12 der Riese dreht den Kopf · 5.16 der Teller.
- 4.16 bis 4.22 ist die wichtigste Grafik des Films. Beide Tische liegen auf demselben Maß: ein Platz sind acht Sekunden, 36 s sind viereinhalb Blätter, 40 s fünf Teller. Das Mondlicht trifft beide. DIFFERENT WORK · DIFFERENT TESTS steht gut lesbar dazwischen.
- 4.27 und 10.35 zeigen, wie dieser Film entsteht (die Pfeffermühle zeichnest du in `lib/s4.mjs`, Station 10 benutzt sie wieder): Eine graue flache Form bekommt durch gemahlenes Korn Licht und Schatten. Das Korn ist echtes Korn aus dem Bausatz, kein Filter.
- 5.01 bis 5.03: Die Sprechblase ist ein Gast mit Körpersprache. Sie hat kein Gesicht, nur ihren Cyan-Ring, sie neigt sich, sie wartet, sie rückt näher.
- Ende: harter Schnitt nach 5.17 (Pause 3). Drei dunkle Türsteher auf einer Linie, Fuß bei y = 760: Toaster x = 620, Socke x = 960, Eisenfuß x = 1300.

### Der Trick · 3.01 bis 3.35 · 4:33 bis 6:42 · `scenes/s3.mjs`
- Beginnt damit, dass die Ziffernrolle aus 2.21 zur Walze der Spieluhr wird (die Walze zeichnest du in `lib/s3.mjs`, 8.05 benutzt sie wieder). Den Übergang schreibst du in `lib/joins.mjs`, der Nachbar steht schon.
- Wow: 3.10 unter dem Tuch hocken die Puppenspieler · 3.14 die Roboter im Gänsemarsch · 3.24 neunzigtausend Bleche · 3.28 Leitbild in der Fabrik.
- 3.09 und 3.10: Die Roboter an der Bar stehen, sie laufen nicht. Ferngesteuert waren Getränke und Gespräche.
- 3.11 bis 3.13 erklären den Kern: Der Körper kann es, der Kopf war geliehen. Warmes Menschenlicht in der Ohrscheibe statt Cyan.
- Clip C13 in 3.17: Brooks steht rechts, links ist der Raum dunkel und leer, dort steht seine Einblendung.
- BMW: immer mehrere Humanoide. Keine Marke, kein Logo, nur der Text.
- Ende: harter Schnitt nach 3.35 (Pause 2). Am goldenen Fragezeichen hängen dein Abendstück bei (700, 600) und deine Dose bei (1220, 600), je rund 300 breit.

### Skeptiker und der Test · 6.01 bis 7.14 · 9:30 bis 12:09 · `scenes/s6.mjs`, `scenes/s7.mjs`
- Beginnt nach dem harten Schnitt: zwei zusammengefallene Soufflés bei x = 620 und x = 960, das warme Ofenfenster bei x = 1300, Fuß bei y = 760.
- Wow: 6.01 das Soufflé · 6.03 ein perfekter Toast und der Berg verkohlter · 6.17 der Sturz · 6.25 der Tellerturm · 7.01 das Tandem · 7.14 vier Dosen springen auf.
- Die drei Überschriften 1 · RELIABILITY, 2 · SPEED, 3 · WEIGHT sind volle Szenen, keine Titelkarten. Die Schrift steht auf dem Ding: am Toaster eingeprägt, als Schneckenspur auf dem Tisch, im Eisen des Fußes.
- Brooks ist klug und ruhig, nie die Witzfigur. Er behält am Ende recht, was das Datum angeht (6.28).
- Clip C5 in 6.23: ihre Kachel steht als Bild auf dem Tisch, 800 × 800 bei (1016, 74), heller Tag. Links steht ihre Einblendung, beides ist fertig.
- 6.29, 6.30: Zwei Figuren streiten über das Wann, keiner schiebt die Karte über die Kante NEVER.
- 7.01 bis 7.14 ist die Lösung des Films und bekommt das ruhigste, hellste Licht. 7.05 bis 7.07 erklären den wichtigsten Gedanken: Die Zahl misst, wie viele Überraschungen er hintereinander allein schafft.
- 7.10, 7.11: die goldene Schraube aus `GOLD` in `lib/s7.mjs` so zeichnen, dass Station 8 sie wieder benutzt.
- Ende: harter Schnitt nach 7.14 (Pause 4). Vorn die ruhige Dose bei (640, 620), die zitternde bei (1280, 620), je 340 breit.

### Gleicher Job, anderes Schicksal · 8.01 bis 8.33 · 12:10 bis 14:12 · `scenes/s8.mjs`
- Beginnt nach dem harten Schnitt mit denselben zwei Dosen, jetzt unter zwei gleichen Kochmützen mit gleichem Namensschild COOK.
- Wow: 8.09 der Hühnerstall kippt · 8.12 das Stickbild entsteht · 8.22 die Rückseite ist ein Dschungel · 8.29 der Boden ist der Deckel einer Feder · 8.33 das Popcorn wird Schnee.
- Respekt vor jedem Beruf: Niemand ist dumm oder überflüssig. 8.07 zeigt, dass die Arbeit hart ist.
- 8.12 bis 8.23 ist **ein** Bild, das weitererzählt: echte Kreuzstiche im Raster, Garn mit Dicke und Schatten, dann Pixel, dann die Rückseite. Der goldene Faden ist dein Rat.
- 8.25: Der Roboter wechselt oben die Räder, du liegst unten mit dem Ohr am Blech. Beide arbeiten gut.
- Clip C8 in 8.28 aus dem runden Pfannendeckel.
- Ende: 8.33, Popcorn wird Schnee über einem Lagerhaus, `out: joins['8.33']`.

### Eine Zahl und der Schluss · 10.01 bis Endbild · 15:17 bis 17:30 · `scenes/s10.mjs`
- Beginnt nach dem harten Schnitt: du von vorn bei x = 760, Füße y = 800, 460 hoch; rechts vorn ein runder Teller bei (1330, 560).
- Wow: 10.13 der Tisch bis zum Horizont · 10.19 die Roboterhand läuft auf den Fingern bis zu deiner Dose · 10.25 das N fällt in die Tasse · 10.31 die Hände werden hell · 10.32 alle setzen sich.
- 10.07 bis 10.12 sind eine Anleitung, die man sich merken soll: drei Prüfungen, dann die Uhr. Jede Prüfung ist das Bild aus dem Hook wieder, nur größer und schneller.
- 10.22 benutzt Kulisse und Kamera aus H.11 (in `scenes/hook.mjs` nachsehen, als Funktion in `lib/hook.mjs`). Jetzt geht er hindurch.
- 10.26 bis 10.29 ist der stillste Moment des Films: deine Hand, eine klemmende Schublade, ein kleiner Ruck.
- 10.30, 10.31: die letzte Stufe des Leitbilds. Das Cyan läuft langsam die Arme hinunter. Lass dir Zeit, das ist der Satz des Films.
- 10.33 geht ohne Schnitt ins Endbild über, 1035,56 bis 1050,56 s: ruhig, der Tisch läuft in der Mitte bis zur Sonne, links und rechts große ruhige Hauswände. Dort liegen zwei Elemente von YouTube (x 110 bis 770 und x 1150 bis 1810, y 230 bis 600), nichts Wichtiges darunter.

### Die Nachtschicht · 9.01 bis 9.21 · 14:13 bis 15:14 · `scenes/s9.mjs`
- Schreibt den Übergang von 8.33 in `lib/joins.mjs`: Das Popcorn wird kleiner und weißer und fällt als Schnee.
- Wow: 9.03 die Gänge sind ein Webstuhl · 9.12 der gerissene Karton, Tischtennisbälle rollen ins Dunkel · 9.14 der Blick durch alle Hallen · 9.19 zwei Stühle an einem Tisch für hundert.
- Ruhig, still, schön. Diese Zukunft ist kein Schrecken und kein Paradies. Die zwei Menschen arbeiten gern.
- 9.13, 9.14 erklären den gemeinsamen Kopf: einmal gezeigt, überall gekonnt. Die goldene Linie kommt von ihrer Hand.
- 9.20 läuft dieselbe Verwandlung wie 8.33 rückwärts, mit demselben Code.
- Ende: harter Schnitt nach 9.21 (Pause 5): du von hinten am Fenster, x = 760, Füße y = 800, 460 hoch, rechts der runde Pfannendeckel bei (1330, 560).

## Stand der Nachbarn und fertige Helfer (28.12.)
- Fertig gebaut: Hook, Stationen 4 und 5. Wer wissen will, wie ein Shot mit Beats und Ausgang aufgebaut ist, liest `lib/s4-tables.mjs`.
- Zum Wiederbenutzen: `lib/hook.mjs` (“Never.”, Apfelschale, Schublade von oben, fremde Wohnung, Fernsehzimmer), `lib/s4.mjs` (`pepperMill`, `flight`, `wander`, `platter`, `falling`, `boulder`), `lib/hook-parts.mjs` (`settled` für Übergänge ohne Sprung an den Rändern).
- **Nach einem harten Schnitt an einer Werbepause** bekommt der erste Shot ein `pre` bis zur Marke `T.MR(n)`, sonst läuft das alte Bild weiter. 6.01: `pre` ab `T.MR(3)`.
- Jeder Zeile mit einem Bild über 250 ms (1080p) früh nachgehen: ruhende Ebenen einmal malen und einfrieren.
- Fertig gebaut ist jetzt auch: Station 1, 2, 6, 7. Weitere Helfer: `eye`/`eyeBetween` (Kamera mit Blickwechsel) und `roundJoin` (rundes Ding wird rundes Ding) aus `lib/s1.mjs` · `creeping`/`crept` (langsame Fahrt) aus `lib/s2.mjs` · `flight` aus `lib/s6-fly.mjs` (sauberer als das in `lib/s4.mjs`) · `withLegs`, `armTo`, `layFlat`, `nameTag`, `puffs`, `dateEgg` aus `lib/s6.mjs` · `GOLD`, `screw`, `springOf` aus `lib/s7.mjs`.

## Lehren aus den ersten Kritiken (28.12.)
- Jede Szene braucht einen Ort, eine Handlung und ein Ding mit Gewicht. Ein Ding auf einem Verlauf fällt neben den gebauten Räumen sofort ab.
- Kein Standbild: Eine sehr langsame Fahrt oder wanderndes Licht löst Stillstand, ohne dass etwas zappelt. Stillstand laut `pruefen.py` höchstens 2,7 %.
- Ein Schild kommt mit seinem Wort und hängt nie vorher leer. Arme immer bis über den Bildrand zeichnen. Was zerbricht, bricht aus seinem eigenen Umriss. Dinge landen auf etwas, statt zu schweben.
- Zusammengesetzte Figuren nicht über `globalAlpha` einblenden (Nähte), sondern mit einer wachsenden Maske. `globalAlpha` innerhalb von `form(..., fn)` wirkt nicht auf die Farbe, vorher setzen.
- Ein Ellbogen wechselt die Knickrichtung nur am gestreckten Arm. Abdunkeln und Aufhellen überlappen, sonst entsteht ein schwarzes Bild.
- Farben, die sich in jedem Bild ändern, bauen jedes Mal neues Korn: in wenigen Stufen wechseln, ruhende Flächen mit `art` einfrieren. Nichts nach Bildposition weglassen, solange die Kamera fährt.
- An den übernommenen Dateien am 28.12. behoben: Ohr am Kopf wandert jetzt ohne Sprung mit, `robotF` geht mit den Knien nach außen in die Hocke, der Griff der `lunchbox` geht mit dem Deckel mit. Weiter bekannt: `robotT` kennt 'hover' nicht, `robotS` kennt 'grab' nicht · `nod` ist bei Personen positiv = hoch, beim Roboter positiv = runter · der Schatten von `dish`, `cutlery`, `place` ist schon hoch in der Luft voll da · `personF` mit `sit: 1` sieht von vorn aus wie ein Kleid (`personS` nehmen).
- Geht es ums Scheitern, muss erst etwas sichtbar schiefgehen, dann kommt die Zahl. Zahlen erst mit ihrem gesprochenen Wort zeigen.
- Jeden Flug messen: Fast alle Übergänge lagen zuerst über 250 ms je Bild. `calm`/`calmed` aus `lib/s1.mjs` um den Übergang bringt meist das Zwei- bis Dreifache. `outside()` und `once()` aus `lib/s3.mjs` lassen weg, was nicht zu sehen ist.
- Bildränder im letzten Bild vor dem Tausch prüfen, vor allem wenn die Kamera herausfährt. Eine Armhaltung nie von einem Bild aufs nächste umschalten. Dieselbe Person nicht in beiden Bildern eines Übergangs.
- `orb` und `halo` über 800 px Radius geben fleckiges Korn, dort `sh` nehmen. Licht hinter die Figur, sonst wird dunkles Haar grau.
- Weitere Helfer: `popFill`, `POPS`, `backWall`, `turnRound` aus `lib/s8.mjs` · `drum`, `backdrop`, `pool`, `sparks` aus `lib/s3.mjs` · `ledge` aus `lib/s6.mjs` · `morning`-Landschaft in `lib/s7-land.mjs`.
