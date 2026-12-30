# Film 126 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"` (Jakob 30.12.), Kritiker mit `effort: "max"`. Welches Teil deines ist, steht im Aufruf und unten.

## Zuerst laden und lesen
1. Skills, volle Texte **aus dem Repo** (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie ist älter und will noch three.js): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Bilder mit Zahlen dazu der installierte Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md`, `bausatz/beispiel/scenes/licht.mjs` und `bausatz/beispiel/figuren.jpg`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz und deinen Teil von `docs/shots.md`. REGELN §13.
5. Die festen Figuren dieses Films: **`docs/FIGUREN.md` ganz lesen** (jede Funktion, jede Angabe, jede bekannte Schwäche) und die Bögen `docs/robot.jpg`, `docs/hands.jpg`, `docs/home.jpg` ansehen. Dazu `lib/look.mjs` (Farben und Leute). **Benutze sie, zeichne sie nicht neu.** Der Riese sieht im ganzen Film gleich aus, und zwar so wie auf den drei freigegebenen Thumbnails: `/mnt/project-files/scenario/thumbnails/film-126/vergleich.jpg`.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**. Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Verbraucht (Jakob und Lino, 30.12., REGELN §16.9), auch als Nebensache im Bild:** Küchentisch, Esstisch, Kaffee, Tee, Wasserkessel, Zettel am Kühlschrank, Wecker, Bäckerei, Oma und Enkelin. Eine Küche gibt es nur, wo der Satz sie ausspricht. Dazu alles, was mit Flugzeugen zu tun hat.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.
- **Daran sind andere Filme hängen geblieben:** ein Bild, das nur aus Dingen auf einem Verlauf besteht · drei Bilder hintereinander mit dem Ding in der Mitte · Figuren, die schweben oder deren Hände neben dem Gegenstand greifen · eine Wand ohne Material · Übergänge, die am Ende um ein paar Pixel springen · ein großer Moment, der nach einer halben Sekunde vorbei ist.
- **Größenverhältnis, im ganzen Film:** Der Riese ist gut dreimal so hoch wie du. Räume, Decken und Türen haben sein Maß, Möbel, Klinken und Klingeln deins. Bei der Straße, auf der er geht, sind auch die Häuser klein.

Die Bildliste sagt, **was** zu sehen ist. Aufteilung, Blickwinkel, Tiefe und Vordergrund komponierst du. Findest du für einen Satz ein klareres Bild aus derselben Welt, nimm es, prüfe es gegen `films/MOTIVE.md` und melde die Zeile bei der Abgabe. `docs/pictures.tsv` ändert nur die Hauptsitzung.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: aus `scenes/` und `lib/` heraus `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. Dazu gehört die alte 3D-Fassung dieses Films in der Git-Geschichte. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz oder bei den festen Figuren etwas, schreibst du es in `lib/<deine Datei>_parts.mjs` und meldest es bei der Abgabe.
- Code und Kommentare auf Englisch, knapp, wie in `bausatz/`: sprechende Namen, eine Funktion je Ding, die Angaben als Kommentar direkt darüber. Keine Reste, keine auskommentierten Versuche.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues. Einige Aufnahmen der Stimme werden noch ersetzt, die Zeiten verschieben sich also ein wenig: Mit Zeilen und Wörtern passt es dann von selbst.
- Übergänge stehen in der Bildliste hinter „⇐“ und in der Übergangskarte: welches Ding aus A wird welche Form in B. Baue sie als `out: { k: 'fn', … }`, 0,9 bis 1,5 s, je weiter der Weg, desto länger, Landung auf dem Wort. Danach hat das neue Bild eine halbe Sekunde ohne neue Hauptbewegung. Harte Schnitte gibt es nur an den fünf Werbepausen.
- **Tempo (Jakob 24.12.: „vl minimal zu schnell“):** im Mittel mindestens 4 s je Bild, jedes steht mindestens 1,5 s ohne Übergang. Ist ein Satz dafür zu kurz, wird er ein Beat im laufenden Bild statt eines neuen: zwei Zeilen in einen Shot legen und bei der Abgabe melden. Was mit Absicht schnell ist, nennt der Shot in Sekunden: `fast: (s) => [[s.w('falls'), s.w('falls') + .4]]`.
- Reine Zahlenlisten gehören nach `data/`.
- **Echte Clips:** Der Shot davor bekommt `out: openInto([x, y, breite])`, der Shot danach die Angabe `screen: [x, y, breite]`. Beides ist ein 16:9-Feld, das im gezeichneten Bild schon als helle Fläche da ist. Vor jedem Aufruf `export CLIP_FRAMES=/home/user/f126/clipframes`.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als im Faktencheck: `../skript/faktencheck.md` und `docs/MOTION.md`, Abschnitt Genauigkeit.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts unter `y = 885`.
- Unter 250 ms je Bild in 1080p.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten, nichts unter `/mnt/project-files` ändern. Arbeitsbilder nach `/tmp/claude-0/f126/<teil>/`.
- Der Rechner hat vier Kerne, die sich bis zu drei Agenten teilen: Vorschauen mit `--jobs 1` oder `2`, Befehle kürzer als neun Minuten, lange Vorschauen in Stücken.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Dazu der Blickwinkel, damit er nicht zweimal hintereinander gleich ist. Erst dann Code.
2. Bauen, dann Bogen ansehen (aus `code/`): `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/claude-0/f126/<teil>/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`. Einzelne Bilder auch in voller Größe ansehen.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Datei> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start … --ausschnitte /tmp/claude-0/f126/<teil>/spruenge`. Jeden Ausschnitt ansehen, dazu jeden Übergang Bild für Bild (`python3 ../../../bausatz/streifen.py`). Alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, geänderte Bilder mit Zeile, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

---

## Die Teile
In der Reihenfolge des Films. Zeiten aus der jetzigen Zeitachse, maßgeblich ist `data/rows.json`.

### Hook · H.01 bis H.23 · 0:00 bis 1:02 · `scenes/hook.mjs`
Er wird zuerst gebaut und setzt den Maßstab für alle anderen.
- **Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei.** Es ist der Riese von den Thumbnails, jetzt in deinem Bad: er im Gold des Fensters, du winzig davor. Der Titel steht schon da: A ROBOT IN YOUR BATHROOM, riesig, als Teil der Kachelwand. Nach fünf Sekunden ohne Ton muss jeder sagen können: Ein Roboter putzt mein Bad, und er ist gerade erstarrt.
- Wow: H.01 · H.14 (durch die Wand, über die Dächer, in das heiße Zimmer) · H.15 (Blick an zwei riesigen Lichthänden vorbei hinunter in dein puppenkleines Bad) · H.20.
- **Erstarren genau auf „froze“,** von einem Bild aufs andere: Arm, Bürste, fliegende Tropfen, alles. Danach leben nur Staub, Licht und der zitternde Tropfen.
- H.03: In der gewölbten Messingkuppel spiegelt sich, wer da steht. Das ist der erste ruhige Blick auf ihn, der Finger drückt, die Ringe laufen.
- H.04 und H.05 sind ein Vergleich in zwei Läufen: Man muss ihn lesen können. Drei bis vier große Dinge, jeder Lauf steht mindestens 0,4 s ruhig, das Bett geht auf „make“ kaputt.
- H.07 und H.08 sind **ein** Bild: Die Lamellen gehen zu, dann weicht die Kamera zurück, und es war die ganze Zeit sein Rücken.
- H.11 bis H.13 sind **eine** Kamerafahrt an ihm hinauf, von der Ferse bis zur Brust, wie an einem Turm. Auf „human“ geht das Licht in der Brust aus, dann rund eine Sekunde Dunkel. Der Faden beginnt erst bei „Somewhere“ zu führen.
- H.15: Erst zuckt oben der Finger, vier Bilder später hebt unten der Riese die Hand. Umgekehrt oder gleichzeitig wäre es falsch erzählt.
- H.16 bis H.18: Bett, Pillen, Tür sind dieselben wie in H.05 und H.06. Der Blick auf die Kindertür hält am längsten, ein leiser Schreck.
- H.19 trägt die Quelle. Alle vier Angaben sind lesbar, mindestens 2 s.
- H.20 und H.21 sind **eine** Einstellung von knapp 9 s: das Leitbild, dann die langsame Fahrt auf seine Brust. Die kleine Tür ist zu, ihre Ränder sind dunkel, kein Licht darunter, keine Schuhe. Auf „who“ geht ihre Klinke langsam nach unten. Von innen. Sonst bewegt sich nichts.
- Nur **ein** runder Durchflug: H.01 → H.02 durch den Tropfen. Alle anderen Übergänge bewegen oder verwandeln das Ding selbst.
- Clip C5: `openInto` auf das Lautsprechergitter in H.22. Der Schnitt landet in einer Bewegung, kein Stillstand davor.

### Teil 1a · 1.01 bis 1.34 · 1:04 bis 2:32 · `scenes/s1a.mjs`
- Anfang: 1.01 nennt `screen`, der Clip C5 schließt sich ins weiße Feld des Klebeschilds auf seiner Brust.
- Wow: 1.30 und 1.31 (die Wand aus vierzig Trommeln, die Lawine aus Ringelsocken) · 1.33 (aus seinem Umriss klappt die ganze Mannschaft auf).
- 1.07 bis 1.16 ist ein Witz in drei Anläufen und braucht Timing: Der Bürstenkopf fällt jedes Mal anders, und wir sehen es jedes Mal aus einer anderen Richtung. Sein Bemühen ist rührend, nicht dumm. Die drei Schaumstriche zählen mit.
- 1.24 bis 1.27 ist ein einziger Lieferwagen, vier Stationen, vier Wörter.
- Baut das Produktschild WASHES · FOLDS · SCRUBS (1.05) als eigene Funktion in `lib/s1a_parts.mjs`: In 5.49 wird es abgezogen.
- Ende, Werbepause 1: die Papiergirlande als Reihe von x 180 bis 1740, Köpfe bei y 270, Standlinie y 780. Harter Schnitt.

### Teil 1b · 1.35 bis 1.68 · 2:32 bis 4:36 · `scenes/s1b.mjs`
- Anfang nach dem harten Schnitt: vier Wandschirme in derselben Reihe, x 180 bis 1740, Oberkante y 250, Standlinie y 780.
- Wow: 1.54 (Wand aus 480 Handtüchern, eines leuchtet) · 1.60 (die ganze Landschaft kippt) · 1.65 bis 1.67 (Menschenpyramide, dann das Pfauenrad aus Händen).
- 1.44 bis 1.49 spielt auf einer einzigen Fußmatte, die Schuhe wechseln.
- 1.56: tausend Menschen, die ihm etwas beibringen. Kein Wort wie „Angestellte“.
- Baut den Berggrat mit den Wanderern in `lib/ridge.mjs` (1.59 bis 1.63): In 5.12 und 5.13 wächst er weiter.
- Clip C4: 1.57 `openInto` auf die helle Seite des Reporterblocks, 1.59 nennt `screen` auf der Wandertafel.
- Ende, Werbepause 2: zwei offene Hände im Licht, Mitten (690, 600) und (1230, 600), je rund 360 breit.

### Teil 2a · 2.01 bis 2.28 · 4:36 bis 6:21 · `scenes/s2a.mjs`
- Anfang nach dem harten Schnitt: zwei Sonnenflecken auf dem Boden, dieselben Mitten, dieselbe Größe wie die Hände.
- Wow: 2.05 (Chor aus Roboterarmen) · 2.13 und 2.14 (über dir zwei riesige Hände, dann dieselbe Geste gepolstert) · 2.26 (deine Hand als Landschaft bei Nacht).
- 2.13 bis 2.17 ist das Herz des Films: eine Geste, die niemand programmiert hat. Ruhig, warm, lange Einstellungen. Die zwei Klapse haben überall denselben Takt, sie kommen in 5.45 wieder.
- Die Frau in Chennai und die Ingenieurin sind Könnerinnen bei der Arbeit, würdevoll gezeichnet.
- Baut die Musterwohnung mit ihren Tapeten in `lib/flat.mjs` (2.01, 2.02, 2.06): 2.58 kommt darauf zurück.
- Clip C7: 2.09 `openInto` auf das Schneidebrett mit der Kreideschrift, 2.11 nennt `screen` auf dem ausgebreiteten Badetuch.
- Ende: 2.28 mit der Katze und dem Kamerasucher, letzter Shot `out: joins['2.28']`.

### Teil 2b · 2.29 bis 2.64 · 6:21 bis 8:23 · `scenes/s2b.mjs`
- Schreibt `joins['2.28']`: Die Katze springt aus dem Sucher auf den Wannenrand.
- Wow: 2.34 (alle Teile im Gussrahmen, hoch wie ein Haus) · 2.54 (THE YEAR OF THE DOORBELL) · 2.59 (eine einzige Fahrt durch dein Haus) · 2.61 (die Münzfernrohre drehen sich zu dir).
- 2.31 bis 2.53 ist ein roter Faden: ein Butler in Einzelteilen. Jedes Teil kommt aus dem Gussrahmen und geht in ihn zurück.
- 2.38: WHEN, HOW MUCH und WHAT FOR bleiben sichtbar leer. 2.46: Die Kiste ist leer, NONE YET mit Datum. 2.48 bis 2.51: kein Name, SAYS ITS MAKER an jeder Angabe.
- 2.52 bekommt Stille. Es ist das zärtlichste Bild des Teils.
- Baut den Gussrahmen in `lib/sprue.mjs`: In 5.36 kommt ein fünftes Teil dazu.
- Ende, Werbepause 3: das helle Türfeld x 620 bis 1300, y 40 bis 870.

### Teil 3 · 3.01 bis 3.50 · 8:23 bis 10:59 · `scenes/s3.mjs`
- Anfang nach dem harten Schnitt: die Glastür des Putzdienstes im selben Feld, x 620 bis 1300, y 40 bis 870.
- Wow: 3.15 und 3.16 (alle Klingeln, dann alle Türen) · 3.24 (siebentausend Lichter drehen mit) · 3.32 (der Tropfen vom allerersten Bild fällt) · 3.46 bis 3.49 (das Leitbild wird zur Angst).
- 3.25 ist eine einzige Fahrt auf Fußhöhe, ohne Schnitt, durch lauter fremde Wohnungen.
- 3.38 bis 3.40 muss ohne Ton klar sein: Mit Rädern bleibt er stehen, mit Beinen fällt er um, und zwar auf jemanden.
- Baut in eigenen Dateien, was wiederkommt: `lib/doorwall.mjs` (die endlose Türenwand 3.14 bis 3.19, wieder 5.53 bis 5.57) und `lib/henry.mjs` (Henrys Zimmer mit Bett, graublauer Decke, Fenster und **der kleinen Lampe, die in jedem Bild dieses Zimmers brennt**, 3.37 bis 3.44, wieder 4.71 bis 4.78 und 5.01 bis 5.04).
- Henry liegt aufrecht und würdevoll, nie als Opfer. Die flachen Sauger sind schlicht und ohne Marke.
- Clip C10: 3.34 bekommt ein helles Fenster auf dem Treppenabsatz unten, darauf `openInto`. 3.36 nennt `screen` in der hellen Seite des Spielsteins.
- Ende, Werbepause 4: dunkle Tür, der Spion bei (1180, 430), Radius 26, sein Strahl ist gerade erloschen.

### Teil 4a · 4.01 bis 4.47 · 10:59 bis 13:23 · `scenes/s4a.mjs`
- Anfang nach dem harten Schnitt: alles weiß, an der Stelle des Spions ein einziges warmes Fenster, 90 breit, 110 hoch, Mitte (1180, 430).
- Wow: 4.03 (112 gestanzte Löcher, Licht fällt hindurch) · 4.20 (Out she goes) · 4.39 (das Aquarium, hoch wie eine Kathedrale) · 4.46 (im Spiegelbild steht Georgena).
- Hier wendet sich der Film: Aus dem Haken wird ein Geschenk. Weiß, Creme, Himmel, viel Luft.
- Baut die beiden Rollstühle in `lib/s4a_parts.mjs`: Brendas elektrischen und Georgenas hohen, von hinten und von der Seite, mit Gewicht auf dem Boden.
- 4.03, 4.05: genau 7 Spalten mal 16 Reihen, am Ende leuchten 20.
- Clip C3 ist klein und trägt ein Senderlogo. Er läuft gerahmt im Bildschirm der Stange: Schreib ein kleines Skript `audio/frame_c3.mjs`, das jedes Einzelbild aus `CLIP_FRAMES/C3` in den gezeichneten Rahmen setzt (Clip rund 1240 px breit) und das Ergebnis nach `CLIP_FRAMES/C3` schreibt. Die Originale legst du vorher nach `CLIP_FRAMES/C3-source`. 4.16 `openInto` auf den kleinen Bildschirm, 4.18 nennt `screen` in der Milchglasscheibe.
- Clip C2: 4.46 `openInto` auf das Spiegelbild.

### Teil 4b · 4.48 bis 4.81 · 13:23 bis 15:27 · `scenes/s4b.mjs`
- Anfang: 4.48 nennt `screen`, der Clip schließt sich in das helle Feld der Eintrittskarte.
- Wow: 4.51 (die riesige Laterne) · 4.53 (zwei Ringer, groß wie Berge) · 4.58 (die Augen gehen an) · 4.77 und 4.78 (It was him).
- Der kleine helle Roboter aus Tokio ist eine eigene Form in `lib/tokyo.mjs`: runder Kopf, zwei ovale Augen, kleine Flossenarme, auf der Schulter so groß wie ein Papagei. Kein nachgebautes Gerät. In 5.37 kommen seine Augen wieder.
- 4.56 → 4.57, Werbepause 5: im Regal die Mitte zwischen seinen dunklen Augen bei (960, 460); danach dieselben zwei Augen bildfüllend, Mitten (620, 460) und (1300, 460). Harter Schnitt mitten in deinem Teil.
- 4.65 ist Bild für Bild H.09 aus dem Hook, neu ist nur der Faden.
- 4.71 bis 4.80: Henrys Zimmer kommt aus `lib/henry.mjs`. Die Lampe brennt in jedem Bild, ohne dass jemand darauf zeigt. Baut die Teegesellschaft und die Enkelin in `lib/s4b_parts.mjs`: In 5.04 stehen vier Tässchen da.
- Clip C8: 4.62 `openInto` in das Licht der Augen, 4.64 nennt `screen` im hellen Küchenfenster. Clip C1: 4.80 `openInto` auf den Bildschirm der Stange.

### Teil 5a · 5.01 bis 5.29 · 15:27 bis 16:49 · `scenes/s5a.mjs`
- Anfang: 5.01 nennt `screen: [930, 425, 60]`, der Clip schrumpft auf ein einziges Licht. Es ist die Lampe an Henrys Bett (`lib/henry.mjs`).
- Wow: 5.09 (die Jalousie geht auf) · 5.17 und 5.18 (Tür in Tür bis zur Höhle) · 5.20 (der Körper bleibt, der Mensch reißt davon) · 5.22 (das kleine Wort IN rastet ein).
- 5.09 dreht den Film um: Dieselbe Jalousie wie in H.07, jetzt andersherum.
- 5.12 und 5.13 führen den Berggrat aus `lib/ridge.mjs` weiter.
- 5.18 bis 5.22 ist die These als Schrift: WHO'S THERE? bekommt ein Wort dazu. Jede Bewegung der Buchstaben hat einen Grund.
- Ende: 5.29, das Leitbild in Kalt, die Kette vor dem Spalt. Letzter Shot `out: joins['5.29']`.

### Teil 5b · 5.30 bis 5.59 und Endbild · 16:49 bis 18:27 · `scenes/s5b.mjs`
- Schreibt `joins['5.29']`: Die Kette schwingt zurück, an ihrem Haken hängen Brille und Handschuhe.
- Wow: 5.35 (in ihm stehen überall Menschen) · 5.45 (sie trocknet mit dir ab) · 5.50 bis 5.54 (die kleine Tür, „It's me“, alle Türen).
- 5.45 und 5.52 sind der Grund, warum es diesen Film gibt. Ruhig, warm, ohne Kitsch, mit Zeit.
- Kommt zurück auf: Produktschild (`lib/s1a_parts.mjs`), Gussrahmen (`lib/sprue.mjs`), Augen aus Tokio (`lib/tokyo.mjs`), Türenwand (`lib/doorwall.mjs`).
- Endbild nach 5.59 ohne Schnitt, 15 s, fast still: deine Tür offen, warmes Licht auf der Matte. Links bleibt die Wand ruhig für zwei Elemente von YouTube (x 90 bis 700 / y 130 bis 480 und x 90 bis 700 / y 520 bis 860), nichts Wichtiges darunter.
