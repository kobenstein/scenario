# Film 117 · Brief für jeden Bau-Agenten

Aufruf jedes Agenten mit den Parametern `model: "opus"` und `effort: "max"`. Deine Station steht im Aufruf und unten unter „Die Stationen“.

## Zuerst laden und lesen
1. Skills, volle Texte aus dem Repo (`regeln/skills/<Name>/SKILL.md`, die installierte Kopie kann älter sein): `scenario-motion` (Kanalstil, gilt bei Widerspruch), `motion-director-gates`, `fluid-motion-design`, `world-class-motion-design`. Für Zahlen-Grafiken dazu der Skill `dataviz`.
2. `bausatz/README.md`, `bausatz/PRUEFPUNKTE.md` und `bausatz/beispiel/scenes/licht.mjs`. **Die Bilder in `bausatz/referenz/` wirklich ansehen:** So soll dein Teil gemacht sein, bei Licht, Schatten, Formen, Maßstab und Bewegung. Was darauf zu sehen ist, gehört Film #123 und kommt bei dir nicht vor.
3. `films/MOTIVE.md`: welche Bilder schon anderen Filmen gehören. Der Kritiker gibt dafür eine eigene Note.
4. `docs/MOTION.md` ganz (Leitbild, feste Zeichen, Mäntel, Farbwelt, Übergangskarte, Genauigkeit) und deinen Teil von `docs/shots.md`. REGELN §13.
5. `lib/signs.mjs` und `docs/signs.jpg`: die festen Zeichen dieses Films, fertig gezeichnet. Benutze sie, zeichne sie nicht neu.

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
- Zitate wortgetreu wie in `docs/shots.md`, mit Namen. Behauptet wird nicht mehr als im Faktencheck: `/mnt/project-files/scenario/film-117-aging/faktencheck.md`.
- Schrift im Film ist englisch. Zahlen und Zitate Instrument Serif ab 64 px, Beschriftung Inter ab 26 px, 54 px Rand, nichts unter `y = 885`.
- Unter 250 ms je Bild in 1080p.
- Echte Clips brauchen ihre Einzelbilder: vor jedem Aufruf `export CLIP_FRAMES=/home/user/f-aging/clipframes`.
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

### Hook · H.01 bis H.18 · 0:00 bis 0:54 · `scenes/hook.mjs`, `lib/signs.mjs`
- Baut zuerst die festen Zeichen in `lib/signs.mjs`, die der ganze Film benutzt: Kerzenuhr, Flamme, Reif (vordere und hintere Hälfte getrennt, damit Dinge hindurchgehen), Gestalt mit Rückspul-Taste und Adern, Spiegel mit eigenem Inhalt, Zettel, Buch mit Lichtkegel und Leseband, Glasschale und **du** in jedem Alter (30, 60, 70) von vorn, von hinten und von der Seite. Jedes Zeichen in allen Zuständen, die `docs/MOTION.md` nennt, stufenlos dazwischen. Dazu ein Musterbogen `docs/signs.jpg`, der jeden Zustand zeigt.
- Das allererste Bild (t = 0) ist fertig komponiert und fehlerfrei. Es ist Thumbnail B ohne Schrift: `/mnt/project-files/scenario/thumbnails/film-117/f117-b-rewind-koerper-1280.jpg`. Auch A (Spiegel) und C (goldener Schatten) kommen im Hook vor, ansehen, aber selbst zeichnen.
- Nach vier Sekunden muss jeder verstanden haben: KI, dein Körper, rückwärts.
- Wow: H.03 der goldene Schatten springt davon · H.14 das Wachs läuft hinauf, das Bild wird hell.
- Viele Formen im Hook sind rund. Nur **ein** Übergang darf eine runde Öffnung sein (H.06 → H.07). Alle anderen bewegen oder verwandeln das Ding selbst.
- Ende: H.18 endet in der Totale im Bad, der Goldrahmen des Spiegels gut sichtbar. Letzter Shot `out: joins['H.17']` oder wie dein letztes Bild heißt.

### Uhr und Blut · 1.01 bis 2.20 · 0:54 bis 2:56 · `scenes/s1.mjs`, `scenes/s2a.mjs`, `lib/chandelier.mjs`
- Schreibt den Übergang vom Hook in `lib/joins.mjs`: Der Goldrahmen des Spiegels wächst und wird zum Rand des größten Glaskolbens.
- Baut den Leuchter mit elf Armen in `lib/chandelier.mjs`, für den ganzen Film: einzelne Flammen mit eigener Höhe, Halter in Organform, Stamm als Röhrchen mit Bernstein, von der Seite, von unten und klein im Rücken eines Menschen. Musterbogen `docs/chandelier.jpg`.
- Wow: 1.13 zwei gleich alte Leute, zwei verschiedene Schatten · 2.09 alle elf Flammen brennen.
- Harter Schnitt nach 2.09 (Pause 1): der leuchtende Stamm senkrecht bei x = 960, y 150 bis 620, an derselben Stelle das Röhrchen in der Hand der Ärztin.
- Übergang 1.16 → 2.01 baust du selbst. Ende: 2.20, alle drei Lampen auf den Nieren, `out: joins[…]`.

### Auge und Buch · 2.21 bis 3.16 · 2:56 bis 5:15 · `scenes/s2b.mjs`, `scenes/s3a.mjs`
- Beginnt damit, dass das letzte Bild von 2.20 wie eine Spielkarte kippt, und endet damit, dass zwischen zwei Seiten die Maus hervorkommt. Beide Übergänge schreibst du in `lib/joins.mjs`, die Nachbarn stehen schon.
- Wow: 2.29 innen im Auge.
- 2.35 (Clip C7) ist nur Ton: eigenes Bild und Stimm-Platte `ALEX ZHAVORONKOV · INSILICO MEDICINE · ORIGINAL AUDIO · BIOCENTURY 2026`. Sein Satz läuft Wort für Wort mit, Zeiten in `audio/clips_cfg.json`, Feld `word_t` (Sekunden ab Beginn des Clips, `T.clip('C7').start`). Die Platte ist vom ersten bis zum letzten Wort lesbar.
- Harter Schnitt nach 2.41 (Pause 2): orange Flamme, Mitte (960, 460), rund 520 hoch. In 3.01 sitzt dort der Rostfleck in derselben Form.
- 3.04 bis 3.16 erklären den wichtigsten Gedanken des Films. Wer den Ton nicht hört, muss sehen: Das Buch ist vollständig, nur die offene Seite ist die falsche.

### Maus und Schalter · 3.17 bis 3.55 · 5:15 bis 7:55 · `scenes/s3b.mjs`
- Wow: 3.24 das Laufrad dreht sich rückwärts · 3.49 Leitbild 2, ein Flämmchen gegen fünfzig.
- Die Maus ist ein Tier mit Gewicht, Fell und Haltung, keine Comicfigur, ohne Gesicht im menschlichen Sinn (Auge als dunkler Glanz ist erlaubt). Sie altert und wird wieder jung, am Fell, an der Haltung, am Tempo.
- Zwei echte Clips: 3.25 → C4 mit `openInto(rechteck)`, danach nennt 3.27 `screen: [x, y, breite]`. 3.38 → C3 ebenso, danach 3.40. Das Rechteck ist 16:9 und steht im Bild davor schon da. C4 steht ohne Namen einer Person da.
- Simon trägt Orange, Schild `SIMON · LIFE UNLIMITED` (3.30). Yamanaka nur von hinten.
- 3.42 bis 3.45 brauchen `personS` oder nur die Hand, gut geführt.
- Harter Schnitt nach 3.55 (Pause 3): runde helle Tablette, Mitte (960, 460), Radius 130.

### Die Tablette · 4.01 bis 4.39 · 7:55 bis 10:09 · `scenes/s4.mjs`
- Beginnt nach dem harten Schnitt mit dem runden Fenster an der Stelle der Tablette, Mitte (960, 460), Radius 130.
- Wow: 4.04, 4.11 und 4.17 (die Gestalt liegt als blaues Gebirge, Gold fließt durch ihre Täler).
- Die Studie war klein und mit kranken Menschen. Alle Zahlen stehen im Satz und auf dem Bild gleich, Quelle klein dabei.
- Harter Schnitt nach 4.39 (Pause 4): hochovaler Ring im Spiegel, Mitte (960, 450), 560 breit und 720 hoch.

### Körperreise · 5.01 bis 5.32 · 10:09 bis 12:13 · `scenes/s5a.mjs`
- Beginnt mit dem Bernsteintropfen auf Papier im selben Oval, Mitte (960, 450), 560 × 720.
- Wow: 5.01 die Karte des Körpers · 5.18 · 5.26 Leitbild 3, die Gestalt antwortet.
- **Du** wirst hier Schritt für Schritt jünger: Haar, Haltung, Gang. Das muss man ohne Ton sehen.
- Hier wird vieles versprochen. Was heute gemessen ist und was noch Hoffnung ist, muss man im Bild unterscheiden können: Gemessenes fest gezeichnet, Erhofftes als goldener Umriss.
- 5.32 (Clip C6) ist nur Ton, wie 2.35. Zeiten in `audio/clips_cfg.json`, Feld `word_t`.
- Ende: die goldene Marke knapp über der Flamme, `out: joins['5.32']`.

### Schluss · S.01 bis Endbild · 15:11 bis 17:17 · `scenes/end.mjs`
- Wow: S.04 die Flamme neigt sich wie eine Kompassnadel · S.21 dein Ich mit dreißig im Spiegel · S.27 die Taste flammt auf, die Gestalt richtet sich auf.
- S.05 greift Bilder aus dem Hook und aus Station 5 auf (Straße, Winter, Koffer), gleicher Ort, anderer Ausgang.
- S.14: Simon in Orange, `SIMON · LIFE UNLIMITED`.
- S.33 geht ohne Schnitt ins Endbild über, 1021,8 bis 1036,8 s: ruhig, der Himmel links bleibt frei für zwei Elemente von YouTube (Flächen x 90 bis 700 / y 130 bis 480 und x 90 bis 700 / y 520 bis 860), nichts Wichtiges darunter.

### Wann und Haken · 5.33 bis 6.26 · 12:13 bis 15:11 · `scenes/s5b.mjs`, `scenes/s6.mjs`
- Schreibt beide Übergänge zu den Nachbarn in `lib/joins.mjs`: die goldene Marke legt sich hin und wird zum Weg · das letzte trübe Röhrchen liegt als Hammerkopf da.
- Wow: 5.39 · 5.42 der Leuchter hängt jetzt in der Praxis · 6.04 · 6.17 neun Kerzen von einem Tag · 6.24.
- Harter Schnitt nach 5.52 (Pause 5): eine Kerze, Docht bei (960, 520), darauf die ganze kleine Welt. In 6.01 steht dieselbe Kerze an derselben Stelle allein.
- Clip C14 in 6.14 mit `openInto`, danach nennt das nächste Bild `screen`. Kaeberlein trägt Pflaume und hat seinen alten Hund dabei.
