# Film 117 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "high"`. Deine Station steht im Aufruf und unten unter „Die Stationen“.

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie kann älter sein): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz (Leitbild, feste Zeichen, Mäntel, Farbwelt, Übergangskarte, Genauigkeit) und deinen Teil von `docs/shots.md`. REGELN §13.
5. `lib/signs.mjs` und die Dateien in `lib/signs/` (Kommentar über jeder Funktion): die festen Zeichen dieses Films, fertig gezeichnet. Benutze sie, zeichne sie nicht neu.

## Maßstab
Ein echter Motion-Design-Film, keine animierte Illustration und keine Diashow. Jeder Satz hat sein eigenes, für diesen Film komponiertes Bild, das **wörtlich zeigt, was gesagt wird**.
Ein Fremder ohne Ton muss das Standbild verstehen.

- **Verboten:** Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung, wiederkehrende fliegende Punkte, Gesichter, Rot, Logos, Porträts.
- **Gewollt:** große gestaltete Formen, ein Licht, das zur Geschichte gehört, echte Tiefe (3 bis 6 Ebenen), extreme Maßstäbe, Anschnitt, wechselnde Perspektiven (Schnitt, Draufsicht, ganz nah, Untersicht, über die Schulter), Material und Korn.
- **Daran sind andere Filme hängen geblieben:** ein Bild, das nur aus Dingen auf einem Verlauf besteht · drei Bilder hintereinander mit dem Ding in der Mitte · Figuren, die schweben oder deren Hände neben dem Gegenstand greifen · eine Wand ohne Material · Übergänge, die am Ende um ein paar Pixel springen · ein großer Moment, der nach einer halben Sekunde vorbei ist.

Die Bildliste sagt, **was** zu sehen ist. Aufteilung, Blickwinkel, Tiefe und Vordergrund komponierst du. Findest du für einen Satz ein klareres Bild aus derselben Welt, nimm es, prüfe es gegen `films/MOTIVE.md`
und melde die Zeile bei der Abgabe. `docs/pictures.tsv` ändert nur die Hauptsitzung.

## Technik
- Gezeichnet wird in Canvas 2D mit dem gemeinsamen Bausatz: aus `scenes/` und `lib/` heraus `import { … } from '../../../../bausatz/index.mjs'`. Keine eigene Engine, kein 3D, kein Code und kein Motiv aus früheren Filmen, auch nicht als Vorlage lesen. Dazu gehört die alte Fassung dieses Films in der Git-Geschichte. `@napi-rs/canvas` nicht selbst installieren.
- Nur deine Dateien ändern. Fehlt im Bausatz oder in `lib/signs.mjs` etwas, schreibst du es in `lib/<deine Datei>_parts.mjs` und meldest es bei der Abgabe.
- Code und Kommentare auf Englisch, knapp, wie in `bausatz/`: sprechende Namen, eine Funktion je Ding, Angaben als Kommentar darüber. Keine Reste, keine auskommentierten Versuche.
- Jedes Bild ist eine reine Funktion von `t`. Kein `Math.random`, kein `Date`. `ctx.globalAlpha` nur multiplizieren.
- Bilder hängen an Zeilen und gesprochenen Wörtern, nie an Sekunden. In der Bildliste stehen die Wörter in „…“, das Bild dahinter kommt auf dieses Wort. Zeilen mit Marke B sind Beats im laufenden Bild und brauchen kein neues.
- Übergänge stehen in der Übergangskarte: welches Ding aus A wird welche Form in B. Baue sie als `out: { k: 'fn', … }`, 1,2 bis 1,5 s, Landung auf dem Wort. Kommt zwischen zwei kurzen Sätzen keine Zeit dafür zusammen, darf es auch 0,8 s dauern, aber nie ein harter Schnitt sein.
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als unter „Genauigkeit“ in `docs/MOTION.md`.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts unter `y = 885`.
- Unter 250 ms je Bild in 1080p.
- Echte Clips brauchen ihre Einzelbilder: vor jedem Aufruf `export CLIP_FRAMES=/tmp/claude-0/f117/clipframes`. Bis die Clips da sind, steht dort „frames missing“, das ist in Ordnung.
- Nichts ins Netz schreiben, nichts einchecken, keine weiteren Agenten starten, nichts unter `/mnt/project-files` ändern. Arbeitsbilder nach `/tmp/claude-0/f117/<station>/`.
- Befehle kürzer als neun Minuten halten, lange Vorschauen in Stücken rendern.

## Ablauf
1. Drei Zeilen je Bild vorab: Wo ist das Licht, was ist riesig, was sieht man ohne Ton? Dazu der Blickwinkel, damit er nicht zweimal hintereinander gleich ist. Erst dann Code.
2. Bauen, dann Bogen ansehen (aus `code/`): `node ../../../bausatz/render.mjs --snap S.01,S.02,… --scale .4 --sheet /tmp/claude-0/f117/<station>/bogen.jpg`. Jeden Übergang als Streifen: `--snap 12.0,12.1,12.2,…`. Einzelne Bilder auch in voller Größe ansehen.
3. **Neben die Referenzbilder legen** und nur Licht, Schatten, Form, Maßstab und Tiefe vergleichen. Die schwächsten Bilder neu komponieren, nicht nachbessern. Wieder ansehen.
4. `CHUNKS=<deine Dateien> node --expose-gc ../../../bausatz/pruefen.mjs`, Vorschau rendern (`--scale .5 --jobs 2 --from … --to …`), `python3 ../../../bausatz/pruefen.py vorschau.mp4 --start …`. Alle Funde beheben.
5. Abgeben, wenn du jedes Standbild als Plakat aufhängen würdest.

**Abgabe:** Dateien, Pfad von Bogen und Vorschau, Messwerte, bekannte Schwächen, geänderte Bilder mit Zeile, was in den Bausatz gehört, neue starke Bilder für die Motivliste. Keine Selbstbenotung, das macht der Kritiker.

## Die Stationen

Die Nummern gelten für die Fassung `vo-v13` (279 Zeilen). Wow-Momente, Pausen, Fäden und Genauigkeit stehen in `docs/MOTION.md`.

### A · Hook, Uhr und Blut · H.01 bis 2.15 · 0:00 bis 2:21 · `scenes/hook.mjs`, `scenes/s1.mjs`, `scenes/s2a.mjs`, `lib/chandelier.mjs`
- **H.01 bis H.18 stehen schon** (`scenes/hook.mjs`, `lib/hook_parts.mjs`), gezeichnet zur alten Stimme und noch nie geprüft. Alle Wörter und Übergänge gegen die neue Stimme prüfen, Schwächen beheben, Gutes stehen lassen.
- **H.08 neu:** Der alte Shot spielt in einer Flugzeugkabine. Das Motiv ist gesperrt. Shot, Hilfen (`BIN`, `binInside`, `cabin` …) und die Übergänge H.07 → H.08 → H.09 ganz entfernen und als Treppenhaus von oben neu zeichnen. Der Zettel mit dem Koffer zeigt ihn auf einer Treppe.
- H.19 bis H.22 sind neu und gehören noch zum Hook. Viele Formen dort sind rund: Nur **ein** Übergang darf eine runde Öffnung sein (H.06 → H.07).
- Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei. Es ist Thumbnail B ohne Schrift: `/mnt/project-files/film-117/thumbnails/f117-b-rewind-koerper-1280.jpg`. Auch A (Spiegel) und C (goldener Schatten) kommen im Hook vor. Nach vier Sekunden muss jeder verstanden haben: KI, dein Körper, rückwärts.
- Baut den Leuchter mit elf Armen in `lib/chandelier.mjs`, für den ganzen Film: einzelne Flammen mit eigener Höhe, Halter in Organform, Stamm als Röhrchen mit Bernstein, von der Seite, von unten und klein im Rücken eines Menschen. Das zuerst, Station C und E brauchen ihn.
- Ende: 2.15, Praxis mit leerem Haken, fern das Labor mit dem Leuchter, `out: joins['2.15']`.

### B · Foto, Buch, Maus · 2.16 bis 3.27 · 2:21 bis 4:42 · `scenes/s2b.mjs`, `scenes/s3a.mjs`
- Schreibt `joins['2.15']` und `joins['3.27']` (aus dem Clip C4 heraus geht `closeInto`, 3.28 nennt `screen`; nur prüfen, ob es passt).
- 2.18 (Clip C7) ist nur Ton: eigenes Bild und Stimm-Platte `ALEX ZHAVORONKOV · INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026`. Sein Satz läuft Wort für Wort mit, Zeiten in `audio/clips_cfg.json`, Feld `word_t` (Sekunden ab Beginn des Clips, `T.clip('C7').start`). Die Platte ist vom ersten bis zum letzten Wort lesbar.
- Harter Schnitt nach 2.25 (Pause 1).
- 3.04 bis 3.17 erklären den wichtigsten Gedanken des Films. Wer den Ton nicht hört, muss sehen: Das Buch ist vollständig, nur die offene Seite ist die falsche.
- Die Maus ist ein Tier mit Gewicht, Fell und Haltung, keine Comicfigur, ohne Gesicht im menschlichen Sinn (Auge als dunkler Glanz ist erlaubt). Sie altert an Fell, Haltung und Tempo. Danach wird nur ihr Gewebe wieder jung, das Fell bleibt grau.
- Clip C4 in 3.27: 3.26 öffnet mit `openInto(rechteck)`. Das Rechteck ist 16:9 und steht im Bild davor schon da. Kein Name einer Person.

### C · Schalter und Tablette · 3.28 bis 4.21 · 4:42 bis 8:10 · `scenes/s3b.mjs` (bis 3.46), `scenes/s3c.mjs` (3.47 bis 3.52), `scenes/s4a.mjs` (ab 4.01)
- 3.28 nennt `screen: [x, y, breite]`, in das sich Clip C4 schließt. Clip C3 in 3.40: 3.39 öffnet mit `openInto`, 3.41 nennt `screen`.
- Simon trägt Orange, Schild `SIMON · LIFE UNLIMITED` (3.31). In 3.31 bis 3.33 ist sein Video „How to Recharge Your Cells“ im Bild zu sehen, auf einem Bildschirm im Raum als Vorschaukarte in unserem Stil, darunter `VIDEO IN THE DESCRIPTION` (Lino 29.12.). Yamanaka nur von hinten.
- Harter Schnitt nach 3.46 (Pause 2).
- Die Studie in 4.11 bis 4.17 war klein und mit kranken Menschen. **Sechs** Uhren, davon bewegen sich **vier** gemeinsam. Alle Zahlen stehen im Satz und auf dem Bild gleich, Quelle klein dabei.
- Der kleine Leuchter in 4.20 kommt aus `lib/chandelier.mjs`.
- Ende: 4.21, die liegende Acht läuft rund, `out: joins['4.21']`.

### D · Alle, dann die Straße · 4.22 bis 5.23 · 8:10 bis 9:58 · `scenes/s4b.mjs` (bis 4.32), `scenes/s5a.mjs`
- Schreibt `joins['4.21']` und `joins['5.23']`.
- 4.25 ist der einzige große SUBSCRIBE-Moment der Mitte, 4.28 der Kanalzettel mit Nadel.
- Harter Schnitt nach 4.32 (Pause 3).
- Die Straße mit den vier Halteschildern ist das dritte Hauptbild. Baut sie in `lib/road.mjs`, Station E, F und G benutzen sie wieder. Hat Station E sie schon angelegt, dort weiterbauen.
- Hier wird vieles versprochen. Was gemessen ist und was noch Hoffnung ist, muss man unterscheiden können: Gemessenes fest gezeichnet, Erhofftes als goldener Umriss.
- Keine Nadel im Auge, kein Blut.

### E · Muskel, Wann, Kritiker · 5.24 bis 6.15 · 9:58 bis 12:45 · `scenes/s5b.mjs` (bis 5.50), `scenes/s6.mjs`
- Legt `lib/road.mjs` (Straße mit den vier Halteschildern Auge, Hand, Brust, Arm und dem kleinen Wagen) und `lib/rope.mjs` (Muskel als Seil: Stränge einzeln, schlaff bis straff, grau bis golden) für den ganzen Film an. Beide mit Kommentar über jeder Funktion.
- 5.37 (Clip C6) ist nur Ton, wie 2.18.
- Harter Schnitt nach 5.50 (Pause 4).
- Clip C14 in 6.12: 6.11 öffnet mit `openInto`, 6.13 nennt `screen`. Kaeberlein trägt Pflaume und hat seinen alten Hund dabei.
- Ende: 6.15, neun Schatten mit ihren Zahlen, `out: joins['6.15']`.

### F · Beweise · 6.16 bis S.38 · 12:45 bis 15:27 · `scenes/s6b.mjs` (bis 6.20), `scenes/s7.mjs`
- Schreibt `joins['6.15']` und `joins['S.38']`.
- Harter Schnitt nach S.07 (Pause 5).
- S.08 bis S.31 sind vier echte Studien. Jede hat ihren Ort und ihr Licht: Reisterrassen, Papierstraße, Pflegeheim 1990, Turnhalle. Würde bei den Alten: aufrecht im Bild, nie bemitleidet.
- S.33 ist die Antwort des ganzen Films. Sie bekommt Platz und Ruhe.
- S.28 bis S.31 dürfen ruhig stehen, nur Beats im laufenden Bild.

### G · Diese Woche, Schluss · S.39 bis Endbild · 15:27 bis 17:25 · `scenes/end.mjs`
- S.39 bis S.52: Alltag zum Nachmachen. Jede Übung muss man aus dem Bild nachmachen können: aufstehen ohne Hände, etwas Schweres halten, Taschen tragen.
- S.51, S.52: Simon in Orange, `SIMON · LIFE UNLIMITED`. Sein Video ist im Bild zu sehen, auf einem Bildschirm im Raum als Vorschaukarte in unserem Stil (kein Standbild von YouTube): „If You Can Pass These 5 Tests, You're Aging Well“, darunter `VIDEO IN THE DESCRIPTION`. Lesbar mindestens 3 s. Gesprochen wird der Titel nicht (Lino 29.12.).
- S.53 bis S.59 greifen das Bad aus dem Hook auf (`scenes/hook.mjs` nur lesen), gleicher Ort, anderer Ausgang.
- S.62 bis S.69: Leitbild 4. S.66 SUBSCRIBE aus den Dreiecken der Taste, S.69 der Kanalzettel.
- S.70 bis S.73: Bahnhof, Leitbild 5, dann ohne Schnitt ins Endbild, 1030,4 bis 1045,4 s: ruhig, der Himmel links bleibt frei für zwei Elemente von YouTube (Flächen x 90 bis 700 / y 130 bis 480 und x 90 bis 700 / y 520 bis 860), nichts Wichtiges darunter.
