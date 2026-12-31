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
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues. Die Zeitachse steht fest.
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

### Teil 1a · 1.01 bis 1.34 · 1:02 bis 2:31 · `scenes/s1a.mjs`
- Die Pixel an beiden Enden stehen in `docs/MOTION.md`, Tabelle „Nähte“. Das gilt für jeden Teil.
- **1.01 bis 1.03 ist Thumbnail A**, das erste Bild nach dem Hook und der Grund, warum jemand geklickt hat. `f126-a-human-inside` daneben legen und nachstellen: Er steht hinter einer dunklen Kante, unten abgeschnitten, bildbreit. Richtwerte: Kopf (960, 215), kleine Tür Mitte (960, 640), 130 breit, Schwelle y 752, Kante y 905, Leiter bis y 985, du (960, 1000) mit h 170 von hinten. Der Mensch in der Tür ist hier ein dunkler Umriss mit Kopfhörern (kleiner Bügel, zeichnest du selbst). Ab „steering“ steht das Bild mindestens 1,5 s.
- Das Namensschild HELLO, MY NAME IS TURING baust du als eigene Funktion `nameTag(ctx, x, y, w, { name })` in `lib/s1a_parts.mjs`: Es kommt in 2.48, 4.68 und 4.70 wieder. Dort liegen auch das Produktschild WASHES · FOLDS · SCRUBS (1.05, wird in 5.50 abgezogen) und die Papiergirlande (1.33, 1.34, wieder in 2.42).
- Wow: 1.02 (die Brust geht auf) · 1.30 und 1.31 (die Wand aus vierzig Trommeln, die Lawine aus Ringelsocken) · 1.33 und 1.34 (aus seinem Umriss klappt die ganze Mannschaft auf).
- 1.07 bis 1.14 ist ein Witz in drei Anläufen und braucht Timing: Der Bürstenkopf fällt jedes Mal anders, und wir sehen es jedes Mal aus einer anderen Richtung (nah, aus der Schüssel, vom Boden). Sein Bemühen ist rührend, nicht dumm. Die drei Schaumstriche zählen mit.
- 1.15 und 1.16 zeigen nur eine dunkle Steinfläche unter dem Tuch. Kein Herd, kein Schrank, kein Tisch, keine Lampe darüber. Erst Faust, dann die langsame, weiche Bahn: Der Gegensatz ist das Bild.
- 1.24 bis 1.27 ist ein einziger Lieferwagen, vier Stationen, vier Wörter.
- 1.32 ist das kühle Gegenstück zu 2.60, dieselbe Tür: hier leer und sachlich, ohne Augen, ohne Gold.

### Teil 1b · 1.35 bis 1.68 · 2:31 bis 4:34 · `scenes/s1b.mjs`
- Wow: 1.38 (durch den Spiegel) · 1.54 (Wand aus 480 Handtüchern, eines leuchtet) · 1.60 (die ganze Landschaft kippt) · 1.65 bis 1.67 (aus einem Faden werden hundert, dann das Pfauenrad aus Händen).
- 1.36 und 1.37 sind ein Ort: erst die Kuppel über den Hüten, dann der Scheinwerfer auf dem Schachbrettboden. Der große Spiegel hinten muss schon da sein.
- 1.42 und 1.43 sind eine Einstellung: links der Riese von hinten, rechts Platz für den Menschen aus Vertragszeilen.
- 1.44 bis 1.49 spielt auf einer einzigen Fußmatte, die Schuhe wechseln, sechs Beats auf ihr Wort.
- 1.50 bleibt an seinen Füßen: Das Licht läuft über die Socken, die Flicken zählen die Jahre. Kein Kalender, keine Jahreszahlen. 1.51 fährt an ihm hinauf, die Leiter ist die aus 1.02.
- 1.56: tausend Menschen, die ihm etwas beibringen. Kein Wort wie „Angestellte“.
- 1.65: Am Ende sind es Fäden, keine Menschen übereinander. In 1.66 läuft nur einer zu einem Menschen, alle anderen in den Boden.
- Baut den Berggrat mit den Wanderern in `lib/ridge.mjs` (1.59 bis 1.63): In 5.12 und 5.13 wächst er weiter.
- Clip C4: 1.57 `openInto` auf die helle Seite des Reporterblocks, 1.59 nennt `screen` auf der Wandertafel.

### Teil 2a · 2.01 bis 2.28 · 4:34 bis 6:17 · `scenes/s2a.mjs`
- Wow: 2.04 (durch die Flügel des Ventilators) · 2.05 (Chor aus Roboterarmen) · 2.13 und 2.14 (über dir zwei riesige Hände, dann dieselbe Geste gepolstert) · 2.26 und 2.27 (deine Hand läutet).
- 2.13 bis 2.17 ist das Herz des Films: eine Geste, die niemand programmiert hat. Ruhig, warm, lange Einstellungen. Die zwei Klapse haben überall denselben Takt, sie kommen in 5.46 wieder. Das goldene Milchglasfenster auch (5.45): in `lib/s2a_parts.mjs`.
- 2.07 bis 2.10: Die Frau in Chennai und die Ingenieurin sind Könnerinnen bei der Arbeit, würdevoll gezeichnet. 2.08 ist eine Frage mit der Hand, kein Achselzucken und kein Spott.
- 2.21: Die Hand schließt sich um die Mango und hält nichts. Das gelbe Licht auf dem Handteller muss gut lesbar sein, daraus wird die Reibefläche.
- 2.26, 2.27: Deine Hand ist voller kleiner Messingklingeln, ihre hat fünf. Beide machen dieselbe Bewegung, nur deine läutet.
- Baut die Musterwohnung mit ihren Tapeten in `lib/flat.mjs` (2.01, 2.02, 2.06): 2.63 kommt darauf zurück.
- Baut das Kinderhandtuch mit Kapuze und Ohren als eigene Funktion in `lib/s2a_parts.mjs` (2.11): Das Mädchen trägt es in 4.72 und 4.76, in 5.04 ist es ein Vorhang.
- Clip C7: 2.09 `openInto` auf das Schneidebrett mit der Kreideschrift, 2.11 nennt `screen` auf dem ausgebreiteten Badetuch.
- Ende: letzter Shot `out: joins['2.28']`.

### Teil 2b · 2.29 bis 2.69 · 6:17 bis 8:05 · `scenes/s2b.mjs`
- Schreibt `joins['2.28']`: Die Katze springt aus dem Sucher auf den Wannenrand.
- Wow: 2.34 (alle Teile im Gussrahmen, hoch wie ein Haus) · 2.46 (zwei Koffer) · 2.60 (die Tür geht auf) · 2.64 (eine einzige Fahrt durch dein Haus) · 2.66 (die Münzfernrohre drehen sich zu dir).
- 2.31 bis 2.58 ist ein roter Faden: ein Butler in Einzelteilen. Jedes Teil kommt aus dem Gussrahmen.
- 2.38: ANNOUNCED IN DECEMBER steht da, nur die Schiene hinter IN YOUR HOME: bleibt leer.
- **2.46 bis 2.49 ist Thumbnail C.** `f126-c-roommate` nachstellen mit `homeStreet({ view: 'street', light: 'night', open: 1 })`: Riese (591, 876, h 842) mit `yaw: 180`, zwei braune Koffer auf Höhe der Knie, du klein in der hellen Tür (1309, 652). Das Bild steht ganz, bevor der Anhänger sich dreht. Danach passiert auf jeden Satz genau eine Sache: Kopf, Aufkleber und Faden, Cyan.
- 2.49: SAYS THE COMPANY steht im selben Moment da wie NOBODY STEERING.
- 2.50, 2.51: Die Lampen sind keine Zahl. Du sitzt auf deiner Stufe und wartest.
- 2.55 bis 2.57 ist das zärtlichste Bild des Teils und bekommt Stille. Die Schlange sind Lichtpunkte, keine Menschen. In 2.57 bewegt sich ihre Hand nicht, auch nicht ein bisschen. `layInto` aus `lib/hands_together.mjs`.
- **2.59 und 2.60 ist Thumbnail B.** `f126-b-at-your-door` nachstellen mit `hall({ view: 'hall' })`: Tür x 706 bis 1118, y 154 bis 866; er steht draußen auf dem Weg, darum kleiner als in 'hall' vorgesehen: etwa (912, 850, h 690), dann passt der Helm mit den Augen unter den Sturz. Du davor von hinten. Rechts an der ruhigen Wand (x 1180 bis 1860, y 60 bis 560) groß 2027, darunter THE YEAR OF THE DOORBELL. Nach „answer“ steht das Bild mindestens 1,5 s.
- 2.61 ist der Gegenschuss dazu: dieselbe Tür, jetzt von draußen. Alle Roboter des Teils sind wiederzuerkennen, auch als Umriss.
- Baut den Gussrahmen in `lib/sprue.mjs`: In 5.36 kommt ein fünftes Teil dazu.

### Teil 3 · 3.01 bis 3.48 · 8:05 bis 10:11 · `scenes/s3.mjs`
- Wow: 3.02 (die Tafel dreht sich im Regen) · 3.15 und 3.16 (alle Klingeln, dann alle Türen) · 3.24 (siebentausend Lichter drehen mit) · 3.32 bis 3.35 (der Tropfen vom allerersten Bild fällt, dann du, dann er) · 3.45 bis 3.47 (das Leitbild wird zur Angst).
- 3.01 bis 3.03 ist eine Einstellung: Reklametafeln, Sommer, Regen, Drehung. Vorn ohne Anführungszeichen, hinten wörtlich mit.
- 3.08 und 3.09 spielen in deiner Diele, von der Treppe herunter gesehen. Die Spur draußen vor der Tür muss auf den ersten Blick zu sehen sein.
- 3.27 bis 3.29: eine Faust, eine Tür, drei Zustände: heil, offen, zu. Kein Einbruch.
- 3.32 bis 3.35 ist ein Sturz in vier Sätzen. 3.32 und 3.33 sind **eine** Fahrt senkrecht hinunter, mit dem Tropfen von der Bürste bis auf die Kachel. In 3.34 steht alles still, von einem Bild aufs andere wie in H.01, nur Staub und Licht leben. 3.35 ist dieselbe Haltung, dasselbe Fenster, nur riesig: erst lacht man, dann sieht man den Schatten.
- 3.37 und 3.38 müssen ohne Ton klar sein: Mit Rädern bleibt er stehen, mit Beinen fällt er um, und zwar auf jemanden.
- 3.39 und 3.40 sehen wir mit Henrys Augen vom Kissen aus, 3.41 bis 3.43 von der Seite. Nie von oben auf sein Bett.
- Baut in eigenen Dateien, was wiederkommt: `lib/doorwall.mjs` (die endlose Türenwand 3.14 bis 3.19, wieder 5.54 bis 5.58) und `lib/henry.mjs` (Henrys Zimmer mit Bett, graublauer Decke, Fenster und **der kleinen Lampe, die in jedem Bild dieses Zimmers brennt**, 3.39 bis 3.43, wieder 4.72 bis 4.79 und 5.01 bis 5.04). Links neben dem Bett muss Platz bleiben für die Höhle aus Decken in 5.04.
- Henry liegt aufrecht und würdevoll, nie als Opfer. Die flachen Sauger sind schlicht und ohne Marke.

### Teil 4a · 4.01 bis 4.47 · 10:11 bis 12:33 · `scenes/s4a.mjs`
- Wow: 4.03 (112 Papierhelfer im Gegenlicht) · 4.05 (sie klappen wieder flach) · 4.20 (Out she goes) · 4.31 (Landschaft zwischen zwei Händen) · 4.40 (das Aquarium, hoch wie eine Kathedrale) · 4.46 (im Spiegelbild steht Georgena).
- Hier wendet sich der Film: Aus dem Haken wird ein Geschenk. Weiß, Creme, Himmel, viel Luft.
- 4.03, 4.05: genau 7 Reihen mal 16 Figuren, am Ende stehen 20. Gezeichnet werden die langen Schatten, sie erzählen es.
- 4.13 bis 4.16 ist eine Fahrt mit der Stange: Die Kamera sitzt auf ihrem Greifer. 4.13 und 4.14 zusammen dauern 3 s, also zwei klare Halte.
- 4.20 dauert 1,1 s: Das Rad ist vorher schon groß im Bild (4.19), die Welt dreht sich nur einmal.
- Baut die beiden Rollstühle in `lib/s4a_parts.mjs`: Brendas elektrischen und Georgenas hohen, von hinten und von der Seite, mit Gewicht auf dem Boden. In 4.39 sitzt ihre Frau daneben (`WHO.wife`, dunkles Tannengrün).
- Clip C3 ist klein und trägt ein Senderlogo. Er läuft gerahmt im Bildschirm der Stange: Schreib ein kleines Skript `audio/frame_c3.mjs`, das jedes Einzelbild aus `CLIP_FRAMES/C3` in den gezeichneten Rahmen setzt (Clip rund 1240 px breit) und das Ergebnis nach `CLIP_FRAMES/C3` schreibt. Die Originale legst du vorher nach `CLIP_FRAMES/C3-source`. 4.16 `openInto` auf den kleinen Bildschirm, 4.18 nennt `screen` in der Milchglasscheibe.
- Clip C2: 4.46 `openInto` auf das Spiegelbild.

### Teil 4b · 4.48 bis 4.82 · 12:33 bis 14:37 · `scenes/s4b.mjs`
- Wow: 4.51 (die riesige Laterne) · 4.53 (zwei Ringer, groß wie Berge) · 4.58 (die Augen gehen an) · 4.78 und 4.79 (It was him).
- Der kleine helle Roboter aus Tokio ist eine eigene Form in `lib/tokyo.mjs`: runder Kopf, zwei ovale Augen, kleine Flossenarme, auf der Schulter so groß wie ein Papagei. Kein nachgebautes Gerät. In 5.37 kommen seine Augen wieder.
- 4.56 → 4.57, Werbepause 5: harter Schnitt mitten in deinem Teil, die Pixel stehen in MOTION.md, „Werbepausen“.
- 4.64 → 4.65: 4.65 ist Bild für Bild H.09 aus dem Hook, neu ist nur der Faden. Kein Wochentag.
- 4.66 bis 4.69: links der Riese, rechts der Kleine, bis zum Schluss. Der rechte grüßt und bekommt ein Schild mit Namen, der linke hat an derselben Stelle ein leeres und tritt ins Dunkel. Das Schild ist `nameTag` aus `lib/s1a_parts.mjs`.
- 4.72 bis 4.81: Henrys Zimmer kommt aus `lib/henry.mjs`. Die Lampe brennt in jedem Bild, ohne dass jemand darauf zeigt. Das Mädchen (Flieder), die drei Stofftiere und der Ball liegen in `lib/s4b_parts.mjs`, das Tuch mit den Ohren kommt aus `lib/s2a_parts.mjs`; 5.04 braucht alles wieder. Kein gedeckter Tisch, keine Tassen, und nirgends steht, wie die beiden verwandt sind.
- 4.73 bis 4.77 liegt die Kamera auf ihrer Höhe. 4.75 ist Stille: Der Ball liegt da.
- Clip C8: 4.62 `openInto` in das Licht der Augen, 4.64 nennt `screen` im hellen Dachfenster. Clip C1 (Zeile 4.82): 4.81 `openInto` auf den Bildschirm der Stange.

### Teil 5a · 5.01 bis 5.29 · 14:37 bis 16:00 · `scenes/s5a.mjs`
- Wow: 5.03 (es war die Lampe) · 5.09 (die Jalousie geht auf) · 5.17 und 5.18 (Tür in Tür bis zur Höhle) · 5.20 (der Körper bleibt, der Mensch reißt davon) · 5.22 (das kleine Wort IN rastet ein).
- 5.01 bis 5.04 ist ein Zimmer ohne Schnitt: Licht, Gehäuse, Lampe, Höhle aus Decken neben dem Bett.
- 5.08 zeigt den Moment aus H.09 und H.10 von der anderen Seite: vorn du und das Bett, hinten durch die Tür der erstarrte Riese. Kein Wochentag. 5.09 dreht den Film um: dieselbe Jalousie wie in H.07, jetzt andersherum.
- 5.10 und 5.11: die weiche Hand aus 2.55 bis 2.57, gleiche Haltung, gleicher Blickwinkel, damit man den Unterschied sieht. Erst drückt sie zurück, dann ist sie leer.
- 5.12 und 5.13 führen den Berggrat aus `lib/ridge.mjs` weiter.
- 5.14 und 5.15: dieselbe Einstellung genau von oben, `doorAbove({ view: 'mat' })`.
- 5.18 bis 5.22 ist die These als Schrift: WHO'S THERE? bekommt ein Wort dazu. Jede Bewegung der Buchstaben hat einen Grund.
- 5.26 bis 5.28 ist eine Einstellung auf Höhe seiner Brust: zehn Finger, das Schild, drei Antworten.
- Ende: 5.29, das Leitbild in Kalt, die Kette vor dem Spalt. Letzter Shot `out: joins['5.29']`.

### Teil 5b · 5.30 bis 5.61 und Endbild · 16:00 bis 17:41 · `scenes/s5b.mjs`
- Schreibt `joins['5.29']`: Die Kette schwingt zurück und wird der Faden, an dem Brille und Handschuhe hängen.
- Wow: 5.31 (du klopfst an den großen Zeh) · 5.35 (in ihm stehen überall Menschen) · 5.39 (du regelst den Verkehr) · 5.45 und 5.46 (sie klopft auf das Tuch) · 5.51 bis 5.56 (die kleine Tür, „It's me“, alle Türen).
- 5.46 und 5.53 sind der Grund, warum es diesen Film gibt. Ruhig, warm, ohne Kitsch, mit Zeit. Die Klapse in 5.46 sind Bild für Bild die aus 2.15 (`patTowel`), gleiches Fensterlicht. Danach halten deine Hände mindestens 1 s still.
- 5.38 und 5.39 sind ein Bild: Die Ampel geht aus, du trittst in die Mitte, der Riese hält.
- 5.48: Girlande, Partyhut, Papiertröte. Kein Kuchen, kein gedeckter Tisch.
- 5.52: Du sprichst nicht sichtbar. Stirn und Hand an der Tür, die drei Wörter glimmen.
- 5.59 bis 5.61: Die Brust sieht aus wie in 1.02, dieselbe Leiter, dasselbe Gold. Neu ist nur, wer darin sitzt. Nicht die Rückseite der Türenwand aus 3.19 wiederholen.
- Kommt zurück auf: Produktschild (`lib/s1a_parts.mjs`), Milchglasfenster (`lib/s2a_parts.mjs`), Gussrahmen (`lib/sprue.mjs`), Augen aus Tokio (`lib/tokyo.mjs`), Türenwand (`lib/doorwall.mjs`).
- Endbild nach 5.61 ohne Schnitt, 15 s, fast still: Die kleine Tür ist gewachsen und ist deine, offen, warmes Licht auf der Matte. Links bleibt die Wand ruhig für zwei Videos von YouTube (x 90 bis 700 / y 140 bis 483 und x 90 bis 700 / y 520 bis 863). Dazu ein ruhiger runder Platz von 300 px für den Abo-Knopf, Mitte nicht über y 290 und nicht unter y 760, zum Beispiel (900, 640) oder rechts neben der Tür. Unter allen dreien liegt nichts Wichtiges, keine Schrift, kein Gesicht. YouTube lässt nichts außerhalb von x 40 bis 1880 und y 137 bis 915 zu.
