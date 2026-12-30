# Film 126 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"` (Jakob 30.12.), Kritiker mit `effort: "max"`. Welches Teil deines ist, steht im Aufruf und unten.

## Zuerst laden und lesen
1. Skills, volle Texte **aus dem Repo** (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie ist älter und will noch three.js): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Bilder mit Zahlen dazu der installierte Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md`, `bausatz/beispiel/scenes/licht.mjs` und `bausatz/beispiel/figuren.jpg`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz und deinen Teil von `docs/shots.md`. REGELN §13.
5. Die festen Figuren dieses Films: `lib/look.mjs` (Farben und Leute), `lib/robot.mjs`, `lib/hands.mjs`, `lib/things.mjs`, `lib/home.mjs` und die Bögen `docs/robot.jpg`, `docs/hands.jpg`, `docs/home.jpg`. **Benutze sie, zeichne sie nicht neu.** Der Riese sieht in allen 345 Bildern gleich aus.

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
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues. Die Stimme wird an vier Stellen noch neu aufgenommen, die Zeiten verschieben sich also ein wenig: Mit Zeilen und Wörtern passt es dann von selbst.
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

## Zuerst: die festen Figuren
Drei Agenten gleichzeitig, bevor die erste Szene entsteht. Jeder schreibt seine Datei in `lib/`, dazu ein Skript `sheets/<name>.mjs`, das den Musterbogen `docs/<name>.jpg` zeichnet (unter 1 MB). Muster dafür: `bausatz/beispiel/figuren.mjs`. Unter jedem Bild stehen die Angaben, die es erzeugen, damit neun andere Agenten danach greifen können, ohne den Code zu lesen.

Gemeinsam gilt:
- **Wie die Leute des Bausatzes gebaut:** große ruhige Formen ohne Umriss, von einem Licht geformt, Schatten als Korn, Einheiten 1000 = Höhe, Füße bei `y = 0`, y nach unten, Angaben `t`, `l`, `r` (Licht an der linken und rechten Kante) und `shade` wie dort. Farben aus `lib/look.mjs`.
- **Von jeder Seite dasselbe Ding.** Der Weg dazu ist der des Bausatzes: Körper als Scheiben, aus jedem Winkel gesehen (`bausatz/slices.mjs`, direkt importieren). Eine Drehung läuft ohne Sprung.
- **Muss sich bewegen lassen:** Jede Haltung geht stufenlos in jede andere über. Prüfe Drehung, Gang und Griff als Streifen mit zwölf Bildern.
- **In einer Szene prüfen,** nicht nur auf dem Bogen: einmal groß im Raum mit Licht und Schatten neben einer Figur des Bausatzes. Wer daneben steht, muss von derselben Hand gezeichnet sein.
- Schnell: unter 60 ms je Figur bei 900 px Höhe, sonst fehlt ein `memo` oder `scaled`.
- Höchstens 70 Minuten. Zuerst die Haltungen, die der Hook braucht, dann der Rest.

### A · Die Maschinen · `lib/robot.mjs`, `sheets/robot.mjs`, `docs/robot.jpg`
**Der Riese.** Er ist die Hauptfigur des Films. Vorbild sind die Thumbnails, wirklich ansehen: `/mnt/project-files/scenario/thumbnails/film-126/f126-a-tuer-1280.jpg` und `f126-b-wer-drin-1280.jpg`.
- Aussehen: matt, blass blauviolett (`SHELL`), wenige große runde Teile, kaum Fugen. Breiter runder Helm (etwa 190 breit, 165 hoch, Mitte bei y −905), dunkles Visier rundum, an jeder Seite eine Ohrscheibe. Tonnenförmige Brust (380 breit), Kugelschultern bei (±215, −745), kräftige Unterarme, dunkle Gelenke, gepolsterte Hände mit fünf Fingern. Kurze stämmige Beine auf großen Füßen in creme und blau geringelten Socken. Keinem echten Produkt ähnlich.
- Wesen: schwer, behutsam, ein bisschen ungeschickt. Er holt aus, setzt weich auf, gibt nach. Bedrohlich wird er nur durch Größe und Schatten, nie durch seine Form.
- Im Visier zwei warme Punkte, **nur wenn ein Mensch drin ist**. Beim Nachdenken drei Punkte in Cyan. Sonst dunkel.
- `giant(ctx, x, y, h, { t, yaw, lean, bow, crouch, sit, fours, ph, amp, turn, nod, tilt, left, right, eyes, think, light, l, r, shade, mode, chest })`: `yaw` 0 von vorn, 90 von der Seite, 180 von hinten. `left` und `right` sagen, wohin die Hand soll (Punkt in Figur-Einheiten), wie sie gehalten wird und was sie hält; der Arm löst sich selbst (`joint`). `mode`: `solid`, `flat` (Schattenriss und Schatten), `blueprint` (Gelenke gehen von den Füßen zum Kopf nacheinander an), `glass` (durchsichtig, Cyan steigt als Pegel, darin zeichnet der Aufrufer). `giantAt(…)` mit denselben Angaben liefert Punkte im Bild: Hände, Schultern, Augen, Brustfeld, Füße. Daran hängen Faden, Schild und Tür.
- Haltungen und ihre Zeilen: steht von vorn (H.20, 1.32, 1.63, 2.42, 3.46, 5.29, 5.38) · **Arm mit Bürste erhoben (H.01), das allererste Bild des Films** · dasselbe von ganz unten, stark verkürzt, der Arm riesig gegen das Fenster (H.09, H.10, 4.65) · von hinten mit Lüftungsschlitzen, bildfüllend (H.08) · Hände hinter dem Rücken, gehen leer auf (1.42) · geht von hinten hinaus (2.64) · steht und geht von der Seite, auch mit kleiner Figur auf der Schulter (3.04, 5.13, 5.16) · beugt sich über etwas (1.07, 1.11, 2.21) · bückt sich in einen Türrahmen (5.52) · auf allen vieren (1.14) · sitzt (3.19, 5.40, 5.47), sitzt von hinten auf dem Bordstein (5.55) · wischt in Bögen (1.16, 2.60) · Schattenriss (1.12, 3.08) · Ferse und Füße in Socken, riesig und nah, mit Strickmuster (H.11, 1.28, 3.36) · von hinten an der Spüle (5.45) · Wasserwaage und Hand in der Hüfte (5.46) · grüßt und beugt sich vor (4.67) · drückt eine Klingel (5.56) · kippt als Ganzes um (3.49) · hält ein Klemmbrett (1.40).
- `giantHead(…)`: nur der Helm, bildfüllend, mit Spiegelung im Visier, die der Aufrufer zeichnet (2.07, 2.21, 5.08).
- `chestDoor(ctx, x, y, w, { seam, open, light, shoes, sign, label, inside })`: die kleine Tür in der Brust. Es ist **deine Haustür in klein**: tiefblau, zwei Felder, Spion, Messingklinke. Eine Größe für die Brust, dieselbe Zeichnung bildfüllend (H.21, 1.55, 4.70, 5.27, 5.50). `seam` lässt sie aus der glatten Brust auftauchen, `open` 0 bis 1, `shoes` zwei Schuhschatten im Lichtspalt, `inside` zeichnet der Aufrufer.

**Der Mensch am Steuer.** `pilot(ctx, x, y, h, { pose })`: eine kleine Gestalt aus Bernsteinlicht, ohne Mantel, mit Brille und Handschuhen, weich leuchtend. Haltungen: steuert, steht, geht, klettert eine Leiter, winkt, beugt sich vor, sitzt, legt beide Hände an eine Wand, breitet die Arme aus. Muss mit 40 px noch ein Mensch sein und mit 700 px noch schön.

**Der Faden.** `thread(ctx, von, nach, { slack, t, sway, pulse, glow })`: dünner Bernsteinfaden, hängt durch und schwingt nach, ein Lichtpuls kann darin laufen. Er verbindet immer zwei Dinge.

**Die Stange.** `pole(ctx, x, y, h, { … })`: der Roboter auf Probe, eine sehr dünne Stange auf einem kleinen runden Sockel mit Rädern, ein waagrechter Arm mit weichem Greifer, der hoch und runter und hinaus fährt, oben ein kleiner Bildschirm. Dazu ein Anhänger ON TRIAL, der sich dreht, und Haken für einen Hut. Rührend und schlicht, fast ein Kleiderständer (3.44, 4.07 bis 4.19, 4.38 bis 4.46, 4.75 bis 4.80, 5.04). Kein Firmenzeichen, ähnlich, aber nicht nachgebaut.

### B · Hände und was sie halten · `lib/hands.mjs`, `lib/things.mjs`, `sheets/hands.mjs`, `docs/hands.jpg`
**Eine Hand, vier Häute.** Der Film erzählt in Händen, sie füllen oft das ganze Bild. Darum gibt es genau ein Gerüst: Handteller, vier Finger mit drei Gliedern, Daumen, im Raum gedacht und flach gezeichnet, mit `limb`, `form` und `sh`.
- `hand(ctx, x, y, size, { kind, side, yaw, pitch, roll, pose, sleeve, look, l, r, shade, t, holds })`. `kind`: `human` (Haut und Ärmel aus `WHO`), `robot` (dieselbe Hand gepolstert, `SHELL`, dunkle Gelenke), `glove` (durchsichtiger Handschuh aus Cyan, leer oder über einer Hand), `soft` (helle weiche Hand ohne Gelenke, die nur Gesellschaft leistet). `holds(ctx, griff)` zeichnet das Ding **zwischen** Daumen und Finger: was davor liegt, liegt davor, was dahinter liegt, dahinter. So greift die Hand wirklich.
- `POSE` als Sammlung benannter Haltungen, `mixPose(a, b, u)` dazwischen. `handAt(…)` liefert Fingerspitzen, Handteller und Handgelenk als Punkte.
- **Richtig sind:** fünf Finger, der Daumen auf der richtigen Seite, Längen, bei denen niemand stutzt, Knöchel in einem Bogen. Mensch und Roboter in derselben Haltung liegen deckungsgleich übereinander (H.15, 2.14, 2.19 leben davon).
- Haltungen und ihre Zeilen: Finger drückt Klingel (H.03, 3.18, 5.56) · greift an Fäden (H.15) · hält Mikrofon (H.22) · hält Bürste in der Faust und schrubbt (1.09, 1.10) · hält Becher, Telefon, Koffergriff, nasse Socke (1.22) · Daumen tippt und wischt auf einem Telefon (1.26, 1.41) · zwei Hände gehen leer auf (1.42) · schwebt von oben und weiß nicht weiter (1.64) · offene Hände im Licht mit Handlinien und schmalem Armreif (1.67, 1.68) · falten ein Tuch (2.03, 2.13, 2.14) · **klopft zweimal leicht auf ein Tuch** (2.15 bis 2.17, 5.45) · schneiden eine Mango (2.07, 2.19) · stößt an eine Scheibe (2.21) · nimmt ein Streichholz und zündet es an, tastet mit tauben Kuppen (2.22, 2.23) · Fingerkuppen verlöschen (2.25) · offene Hand als Landschaft (2.26) · winkt, zeigt, schnippst, der Handschuh macht es nach (2.27) · liegt auf einem Katzenrücken (2.28) · nimmt eine Bürste vorsichtig ab (2.30) · weiche Hand öffnet sich, hält deine, lässt Dinge fallen (2.47, 2.51, 2.52) · Finger unter einer Zeile (3.11) · an Kette und Klinke (3.12, 3.50, 5.39) · am Spielecontroller (3.23) · Daumen drückt Spielzeugsockel (3.38) · klopft an (4.10, 5.07, 5.17) · am Mahjongtisch (4.21) · hält Geldschein gegen das Licht (4.22) · zwei riesige offene Hände, schließen sich um nichts (4.31, 4.34) · Stein, Schere, Papier, Taucherhandschuh gegen Greifer (4.40) · flach an Milchglas (5.06) · hält deine Hand und wird leer wie Stoff (5.10, 5.11) · offene Hand mit zwei Buchstaben (5.24) · am Hebel (5.34) · zieht einen Aufkleber ab (5.49).
- Zuerst die Haltungen, die viele Teile brauchen: offen, Faust um einen Stiel, Zeigefinger, Klapsen, Falten, flach an Glas, Hand hält Hand.

**Die Dinge.** `lib/things.mjs`: Klobürste (Kopf sitzt, schief, ab, mit Klebeband), Ringelsocke (einzeln, nass, zum Paar gerollt, stehend), Brille und Handschuhe für die Fernsteuerung (auf dem Tisch, am Nagel, von vorn bildfüllend mit zwei Gläsern als Fenstern), Pillendose aus Bernstein-Kunststoff, Eimer, Klemmbrett. Jedes in jeder Drehung, groß und klein.

### C · Dein Zuhause · `lib/home.mjs`, `sheets/home.mjs`, `docs/home.jpg`
Räume sind Bühnen mit Tiefe: `stage` aus dem Bausatz, jede Fläche mit Material (Kachel, Diele, Putz, Messing), ein Licht. Jeder Raum kommt in zwei Lagen, `back` und `front`, damit der Riese dazwischen stehen kann. Decken in seinem Maß, Möbel in deinem.
- **Deine Haustür von außen** (H.03, H.20, 2.45, 2.63, 4.23, 5.15, 5.21, 5.29, 5.53): tiefblau, zwei Felder, Spion, Messingklingel mit Knopf und breitem Ring daneben, gestreifte Matte, Außenlampe. `open` 0 bis 1 nach innen, Licht dahinter in Farbe und Stärke. Hausnummer 2027 als Angabe, nur für H.20.
- **Von innen** (3.12, 3.50, 5.16, 5.39, 5.41, 5.51, 5.52): Kette in ihrer Schiene, Klinke, Spion mit Lichtstrahl, Spalt. Kette und Klinke bewegen sich in Stufen: vor, zurückgeschoben, hängt und schwingt.
- **Die Klingel ganz nah** (H.03, 2.54, 5.14, 5.26): Messingkuppel mit Spiegelung, Ring, gedrückter Knopf, goldene Ringe laufen über die Wand hinaus.
- **Dein Bad auf Augenhöhe** (H.01, 1.63, 2.14, 2.29, 3.32): hinten bildhoch das Milchglasfenster in Gold, es rahmt den Riesen wie eine Tür. Links große Wandfläche aus Kacheln, auf der zwei Zeilen Titel Platz haben. Wanne mit Duschvorhang, Toilette, Waschbecken mit Ablage. Nasser Boden, der das Fenster spiegelt. Licht als Angabe: kühler Morgen mit Gold, Tag, kaltes Dunkel.
- **Dasselbe Bad vom Boden aus gesehen** (H.09, 4.65): Kacheln laufen riesig auf uns zu, das Fenster hoch oben, der Rand der Wanne angeschnitten.
- **Die Diele von innen** (1.32, 1.34, 3.08, 3.45, 4.28, 5.51): Treppe, Garderobe, helle Tür am Ende. Dazu der lange dunkle Flur mit der angelehnten Kindertür (H.06, H.18).
- **Dein Haus von außen** (2.57, 2.61, 3.46, 3.49, 5.30): schmal, tiefblaue Tür, ein warmes Fenster. Klein im Tal, groß von vorn, schräg von oben.
- **Die Katze** (1.64, 2.28, 2.29): schläft eingerollt, von schräg oben und von der Seite, ein Ohr zuckt, der Rücken hebt sich beim Atmen; sitzt; springt. **Der Hund** (2.37, 2.59, 3.06, 5.14, 5.23): rennt mit sauberem Laufzyklus, schlittert, sitzt und wedelt, schläft. Tiere mit Gewicht und Haltung, keine Comicfiguren, Auge nur als dunkler Glanz.
- **Das Sofa** (1.03, 2.48, 3.22, 5.40) von vorn, von hinten und von Bodenhöhe.

---

## Die Teile
In der Reihenfolge des Films. Zeiten aus der jetzigen Zeitachse, maßgeblich ist `data/rows.json`.

### Hook · H.01 bis H.23 · 0:00 bis 1:04 · `scenes/hook.mjs`
Er wird zuerst gebaut und setzt den Maßstab für alle anderen.
- **Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei.** Es löst Thumbnail A ein: der Riese im Gold, du winzig davor. Der Titel steht schon da: A ROBOT IN YOUR BATHROOM, riesig, als Teil der Kachelwand. Nach fünf Sekunden ohne Ton muss jeder sagen können: Ein Roboter putzt mein Bad, und er ist gerade erstarrt.
- Wow: H.01 · H.14 (durch die Wand, über die Dächer, in das heiße Zimmer) · H.20.
- **Erstarren genau auf „froze“,** von einem Bild aufs andere: Arm, Bürste, fliegende Tropfen, alles. Danach leben nur Staub, Licht und der zitternde Tropfen.
- H.04 und H.05 sind ein Vergleich in zwei Läufen: Man muss ihn lesen können. Drei bis vier große Dinge, jeder Lauf steht mindestens 0,4 s ruhig, das Bett geht auf „make“ kaputt.
- H.12, H.13: Auf „human“ geht das Licht aus, dann rund eine Sekunde Dunkel. Der Faden beginnt erst bei „Somewhere“ zu führen.
- H.15: Die Roboterhände folgen drei bis vier Bilder nach den Menschenhänden, sonst sieht es nach Spiegel aus.
- H.16 bis H.18: Bett, Pillen, Tür sind dieselben wie in H.05 und H.06. Der Blick auf die Kindertür hält am längsten, ein leiser Schreck.
- H.19 trägt die Quelle. Alle vier Angaben sind lesbar, mindestens 2 s.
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
