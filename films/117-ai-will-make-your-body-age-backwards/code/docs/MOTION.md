# Film 117 · AI Will Make Your Body Age Backwards · MOTION-Plan (Gate 2)

Gate-2-Plan (motion-director-gates) für die Code-Animation. Shotliste: `docs/shots.md` (eine Zeile = ein Satz aus `skript/vo-v6.txt`,
erzeugt von `tools/shots117.py` aus `audio/timing.json` vom 23.12.; Zeilen-IDs = die Satz-IDs des Ton-Agenten (H, 1–6, S); Film 17:29 inkl.
Endbild; **Erklär-Anteil 67,2 %**, Ziel 60–70 %). Engine = die von #105: Canvas 2D (@napi-rs/canvas), jedes Bild
eine reine Funktion von `t`, eine Master-Zeitleiste aus Shots (`film.mjs`), Träger zwischen den Shots, Kamera-Atem `cameraFloat`,
Editorial-Finish PRINT117 (Vignette + Grain). Kit: `lib/f117_kit.mjs` (alle wiederkehrenden Bausteine, Index im Kopf der Datei).
Bauanleitung und Aufteilung der Builder: `README.md`.

## Leitgedanke

**Die Rückwärts-Taste.** Dein Körper hat die Baupläne von 30 noch. Er liest sie nur nicht mehr. KI hat den Schalter gefunden, der sie
wieder liest. Kernsatz (S.25–S.26): *Your body never forgot how to be young. It only lost its place.* Jede Kapitel-Welt zahlt auf diesen
Satz ein: erst messen (wie alt bist du wirklich, Organ für Organ), dann verstehen (das Buch, das Lesebändchen), dann zurückstellen
(Schalter, Maschinen, Tablette), dann ehrlich prüfen (Vertrauen in die Messung).

## Leitbild und Anker (REGELN §13: wenige Anker)

**Leitbild = DIE RÜCKSPUL-TASTE** (Thumbnail B `/mnt/project-files/scenario/thumbnails/film-117/f117-b-rewind-2560.png`). Das Thumbnail
hat die Überschrift eingebrannt; `tools/plate117.py` malt sie per Membran-Füllung heraus (Ergebnis ohne Nähte geprüft) und schreibt die
Plate nach `/tmp/claude-0/f117/plate/plate-1920.jpg` (nicht im Repo; `K.loadPlate()` erzeugt sie bei Bedarf selbst, ~25 s). Ohne Plate
zeichnet `K.leitCode` eine Code-Version, damit jeder Build rendert. Geometrie gemessen in `K.LEIT` (Dreiecke, neun Platinenspuren, fünf
Knoten, deine Hand am Glas, der leere Himmel links für die Schrift).

Nur **drei Anker**:

| Anker | Zeilen | Was passiert |
|---|---|---|
| 1 Hook | H.01–H.03 | Frame 0 = Thumbnail ohne Schrift. Auf „Artificial intelligence“ laufen Lichtimpulse die Spuren entlang IN die Taste; im linken Himmel steigt YOUR BODY · Age backwards; SLOWER AGING wird durchgestrichen; auf „Reverse“ drückt die Hand: Blitz über das Glas, Ring aus der Hand, der Staub im Licht kehrt die Richtung um (R). Iris aus dem Licht deiner Hand in die Lampe über dem Spiegel. |
| 2 Kapitel 3 | 3.47–3.48 | Die von der Maschine neu entworfenen Schalter werden zur Taste: >50× STRONGER, das Glas flutet (Wow Kap. 3); 3.48 ehrliche Einschränkung ONLY IN CELLS IN A LAB, das Licht sinkt auf Normalmaß. |
| 3 Schluss | S.25–S.33 + END | Kernsatz Zeile für Zeile im linken Himmel; das Licht erreicht dich, Menschen kommen dazu (`o.people`), Abo/Kurs ruhig darunter, dann 15 s ruhiges Endbild (Platz für den Endscreen rechts unten frei lassen). |

Overlays (`K.leitbild`): `pulses`/`pulseDir`, `breath`, `press`, `flip` (Staub kehrt um), `touch`, `people`, `flood`, `after(ctx)`;
Kamera = Zoom auf die Plate (`cam {z, fx, fy}`). Die Platinenspuren sind die einzige Brücke vom Leitbild in die Erklärwelt: die Schleife
der Maschinen (4.21) und die Schaltung auf der Tablette sind dieselbe Spur (`K.pcbTrace`), kein neu erfundenes Symbol.

## Durchgangslinien (wiederkehrende Elemente)

1. **Das Badezimmer mit 60 und die drei Zettel** (`K.bathroom`, `K.note`): Schnitt an der Hand (`cut`), Erkältung in der Brust (`cold`),
   Koffer (`case`). H.04–H.09 → H.18 (Zettel glimmen) → 4.38–4.39 (zurück zur Frage) → Kap. 5 (der Schnitt schließt sich 5.08, der Husten
   geht 5.13, der Koffer geht hoch 5.23, die Liste auf dem beschlagenen Spiegel 5.24–5.26 über `o.fog`/`o.write`) → S.16–S.21 (Zettel
   lösen sich, `peel`; AGE rollt 60 → 30 = R).
2. **Das Buch deiner DNA** (`K.book`, `K.miniBook`, `K.cell`): offene Blätter stehen und leuchten (gelesen), geschlossene liegen kurz und
   dunkel; goldene Klammern halten offen, graue Gewichte drücken zu, das Lesebändchen (amber) verrutscht. H.10–H.11/H.17 (winzig in den
   Hautzellen) → 3.04–3.16 (die Zelle als runder Lesesaal; 3.13 LOST ITS PLACE = Kernsatz gepflanzt) → 3.33 → S.22–S.24 (die Maschine
   findet die Stelle und blättert genau so weit zurück) → S.26.
3. **Der Ausdruck mit elf Organ-Altern** (`K.printout`, `K.organIcon`, `K.paperRuler`): ein cremefarbenes Papier, je Zeile Icon · Name ·
   Lineal, Cyan-Strich = Kalenderalter. 2.05–2.09 (Wow Kap. 2) → 2.15/2.19 (Zeile im Fokus `sel`) → 5.01 (die Zeilen fliegen als Punkte an
   die Organe der Körperkarte) → 5.42–5.46 (Arzttermin Ende der 2030er: LIVER +9 markiert) → S.04 (das Lineal wird zum Kompass).
4. **Alter als Lineal und Zählwerk, nie als Uhr** (`K.ageRuler`, `K.ageStamp`, `K.ageTag`): AGE 60 / 38 / 45 / 70 / 30, Marker gleiten,
   Geister-Spur + ‹‹ wenn es rückwärts geht. `K.dial` wirft absichtlich einen Fehler (Uhr = Film #20).
5. **Zwei Maschinen und eine Spur** (`K.ai` = ruhige Cyan-Scheibe ohne Pupille, `K.scanLine`, `K.pcbTrace`): eine misst, eine entwirft,
   die erste misst wieder (Rentosertib-Schleife 4.21 als rechteckige Platinenspur, kein Ring).
6. **Du in der gelben Jacke** (`K.du`): in jeder Kapitel-Welt einmal klein im Bild; ab Kap. 5 aufrechter (Badezimmer `o.age`).

## Bewegungs-DNA

| | |
|---|---|
| Energie / Tempo | ruhig, editorial, VO-geführt; ein Bild pro Satz, neuer Beat alle 1,5–5 s; max. 1–2 bewegte Elemente gleichzeitig |
| Easing | quart in-out für Kamera, expo-out für Landungen, `back`-Überschwinger nur für Stempel, Klammern, Zettel, Marker-Landung |
| Signatur „R“ | **die Bewegung läuft sichtbar rückwärts**: Marker gleitet zurück (Geister-Spur), Schnitt zieht sich zu, Seiten blättern zurück, Staubdrift kehrt um, Zählwerk rollt nach unten. Nur an den mit R markierten Zeilen der Shotliste (H.03, H.14, H.17, 3.16, 3.22, 3.24, 5.03, 5.08, 5.16, 5.23, S.18–S.21, S.24), damit sie selten und stark bleibt |
| Geschwindigkeits-Kontrast | lange atmende Pushes (2–7 s) gegen wenige harte Akzente (Tastendruck, 11 READINGS, >50×, Zählwerk 60 → 30) |
| Physik | Papier und Zettel haben Gewicht (kleben mit Überschwinger, fallen beim Lösen), Licht ist schwerelos, Gewichte fallen schwer |
| Formsprache | flache Editorial-Formen, Grain statt Detail, eine kleine Figur gegen eine große Form (Taste, Spiegel, Buch, Ausdruck) |
| Kamera | 2.5D; der globale Atem steht nie; Push-ins und Rückzüge; Kamerafahrten in EINER Welt statt Schnitt; keine Reißschwenks |
| Übergänge | portal · pull · iris · slide · `K.pageTurn` (nur Kap. 3 und Schluss); harte Schnitte NUR an den 5 Werbepausen (mit Formreim) und an Clips |
| Textur | PRINT117 (grain 11, floor 3, vig .5); Leitbild = gemalte Plate, alles andere flache Vektoren + Grain |
| Schrift | Satz-Echo links (x 110–760), Serif groß + Caps-Zeile darunter in Gold; Grundlinien y ≤ 820, Untertitelband y > 860 frei |

## Farben (streng)

Nacht-Indigo (Welt) · **Gold** `K.GOLD` (die Rückspulung, der junge Zustand, gelesene Seiten, Klammern) · **Amber** `K.AMBER` (der Mensch:
Blut, Haut, Lampenlicht, Lesebändchen; Blut ist NIE rot) · **Cyan** `K.CY` (die Maschinen, Kalender-Strich, Leselinie) · **Asche** `K.ASH`
(älterer Messwert, Gewichte, falsch gelesene Seite) · Creme (Schrift, Papier) · **Morgen** `K.DAWN` (Kapitel 5 und der Schluss:
`K.night(ctx, t, { dawn })`). Kein Rot, keine Logos, keine Gesichter (Figuren ohne Gesicht, Personen nur als Namenskarte oder im Clip).

## Kapitel-Welten (eine durchgehende Welt je Kapitel, REGELN §13)

| Kapitel | Zeilen | Welt | Wow |
|---|---|---|---|
| Hook | H.01–H.18 | Leitbild → **Badezimmer im ersten Licht** (Spiegel, Lampe, drei Zettel) → durch das Spiegelglas in die **runde Mikroskopscheibe** (Hautzellen, winzige Bücher) → zurück an den Spiegel | H.01–H.03 Tastendruck; H.13–H.14 das Alters-Lineal gleitet 30 Jahre zurück |
| 1 | 1.01–1.16 | **eine Kleinstadt bei Nacht** (Dunedin): eine Straße, ein Boden; Geburtstagstorte 60, AGE 38, Figuren mit Alters-Tags 28 … 61; die Ärztin in derselben Straße | 1.13 dieselbe Geburtstagsreihe, Tags von 28 bis 61 |
| 2 | 2.01–2.40 | **dunkle Laborbank**: das amberfarbene Röhrchen, Proteine mit Handschrift, der Ausdruck; dann das zweite Fenster: Augenhintergrund (`K.fundus`), Optiker; Uhren = Lineale | 2.09 ELF Zeilen aus EINER Probe |
| 3 | 3.01–3.53 | Rost blättert ab → **die Zelle als runder Lesesaal** mit dem Buch; Mäuse (`K.mouse`), Kyoto 2006 mit den vier Schaltern (`K.switches`) | 3.47 Leitbild-Anker 2 (>50×) |
| 4 | 4.01–4.39 | **Halle der Maschinen**: zwei Cyan-Scheiben, das Molekül, die Tablette (`K.tablet`, flach und rund), vier Lineale, die Schleife als Platinenspur | 4.21 die Schleife schließt sich, 4.12 vier Lineale gleiten gemeinsam ≈3 Jahre zurück |
| 5 | 5.01–5.51 | **Morgendämmerung**: Körperkarte (`K.bodyMap`, `K.thymus`), Badezimmer am Morgen, Winterstraße, Flugzeuggang, Treppe mit 70, Arztpraxis Ende der 2030er | 5.16 der Thymus füllt sich zurück; 5.23 der Koffer geht hoch |
| 6 | 6.01–6.25 | **die Nacht kehrt zurück**: ein Lineal mit einem Messpunkt (Vertrauen), Kaeberlein, eine Probe in neun Umschlägen, die neun Messwerte 43 … 61 über neun Figuren, RUMOR, eine Uhr lässt sich täuschen | 6.16 die Spannweite von fast 20 Jahren an EINEM Körper |
| Schluss | S.01–S.33 | Urteil, Lineal → Kompass, dann **Morgen**: deine Hände, Badezimmer mit 60 → 30, das Buch, Leitbild | S.04 Kompass; S.21 Zählwerk 60 → 30; S.25 Kernsatz am Leitbild |

## Übergangskarte (Kapitelgrenzen und Builder-Grenzen; innen legt jeder Builder seine Träger selbst fest und schreibt sie in den Kopf seiner Datei)

| von → nach | Träger |
|---|---|
| H.03 → H.04 | Iris aus dem Licht deiner Hand (Blitz) → die Lampe über dem Spiegel |
| H.08 → H.09 → H.10 | Kamera gleitet an den Zetteln vorbei ins Glas; das Spiegel-Oval wird zur runden Mikroskopscheibe (Portal/Morph) |
| H.18 → 1.01 | das Fragezeichen über dir wird zum Hals eines Glaskolbens im Laborfenster bei Nacht |
| 1.16 → 2.01 | **HARTER SCHNITT** (Werbepause 1): die senkrechte Cyan-Leselinie → das Röhrchen steht genau dort |
| 2.27 → 2.28 | das Röhrchenlicht sinkt, ein zweites rundes Fenster öffnet sich (Iris) |
| 2.40 → 3.01 | **HARTER SCHNITT** (Werbepause 2): der goldene Markerbalken → der rostige Bolzen |
| 3.53 → 4.01 | **HARTER SCHNITT** (Werbepause 3): die Tablette im Profil (dünner Balken, `tablet({side:1})`) → das waagrechte Fensterband |
| 4.39 → 5.01 | **HARTER SCHNITT** (Werbepause 4): das Spiegel-Oval → der Körperumriss steht genau darin |
| 5.20 → 5.21 | Portal in deinen Jackenärmel (dein Oberarm in der Winterstraße) → Muskelfasern füllen das Bild |
| 5.51 → 6.01 | **HARTER SCHNITT** (Werbepause 5): alles schrumpft auf einen Punkt → ein einzelner Messpunkt auf einem Lineal |
| S.24 → S.25 | die Cyan-Scheibe blättert die letzte Seite zurück; die Seite wird zum Licht der Taste (Pull in die Taste des Leitbilds) |

Werbepausen-Shots: `pre = R[id] − T.MR(i)`, damit der Schnitt exakt auf der Studio-Zeit sitzt (in den Stubs schon so verdrahtet).
Die Builder-Grenzen liegen auf harten Schnitten: B1 → B2 auf Werbepause 2 (2.40 → 3.01), B2 → B3 auf Werbepause 4 (4.39 → 5.01).
Die Builder sind dort unabhängig; nur der Formreim (Balken → Bolzen, Oval → Körperumriss) muss an derselben Bildstelle sitzen:
**MR2** Markerbalken/Bolzen-Mitte bei (960, 540), waagrecht, ~520 × 40 px · **MR4** Spiegel-Oval = `K.BATH.mirror` (1180, 410, rx 236, ry 300),
der Körperumriss in 5.01 steht genau darin (`K.bodyMap(ctx, t, 1180, 710, 600)` füllt das Oval).

## Clip-Rahmen (ohne Blende, mit Bauchbinde)

`C7` Zhavoronkov (nach 2.34), `C4` Harvard Medical School (nach 3.25), `C3` Yamanaka (nach 3.37), `C6` Zhavoronkov (nach 5.31), `C14`
Kaeberlein (nach 6.13) sind Slots in der Timing-Datei. Ohne Schnitt zeigt der Slot eine stille **Zitat-Platte** in Endqualität (Worte
im Lesetempo, Namenskarte, `CLIP SLOT` in der Bauchbinde; `scenes/clips117.mjs`, Wortlaut aus `audio/clips_cfg.json`). Mit Schnitt
(`clips/<id>.mp4` → `audio/rerun.sh` → `tools/clipframes.py` nach `$F117CLIPS/<id>/`) dasselbe Bild vollformatig mit der Bauchbinde
unten links über y 860: **ORIGINAL FOOTAGE** (Gold) · NAME (Serif groß) · ROLLE · QUELLE · DATUM (Creme) über einem weichen dunklen Oval.
**Keine Blende**: rein per Portal in ein Objekt des Shots davor (Namenskarten-Rahmen, Laborfenster, der gefaltete Versprechens-Zettel,
Umschlag; setzt der Builder des Shots davor), raus per Pull in ein Objekt des Shots danach (`into` in `clips117.mjs`, Rechteck stellt
der Builder des Shots danach ein und zeichnet dort zu Beginn das passende Objekt). Der Quellen-Tag oben links versteckt sich unter echtem
Material. C4: Sprecher unbestätigt → nur HARVARD MEDICAL SCHOOL · 2023, kein Name.

## Aufmerksamkeits-Reihenfolge (jeder Shot)

1. das Heldenobjekt bewegt sich auf dem Schlüsselwort (±0,1 s, `s.w(phrase)`); 2. das Satz-Echo steigt 0,15–0,3 s später; 3. Quelle
zuletzt (HUD-Tag oben links, `scenes/hud.mjs`, steht solange eine Zahl oder Studie im Bild ist).

## Nicht wiederholen (Welten früherer Filme)

#115 goldene Exponentialkurve über der Stadt, vier Schlösser, DNA-Helix, Glasvitrine, Laptop-Zimmer · #89 goldene Kugel-Stadt, Kuppeln ·
#98 Kapsel-Mond, Ankunftstafel, Kapsel (darum ist die Tablette flach und rund) · #102 Erde, Messingwaage · #105 Banktempel mit goldenem
Riss, Straße der drei Banken, Kassenbuch, Schild-Kuppel, Kapitelkarten „1 OF 3“ · #118 Riesenblatt mit Häkchen, Hochsprunglatte,
Küchentisch · #103 Lichtarm, Ring als Schleife (darum ist unsere Schleife eine eckige Platinenspur), Jahres-Treppe · #13 Sanduhr ·
#20 Uhr. Außerdem: keine Roboter, keine leuchtenden Gehirne, keine Matrix, keine Stock- oder KI-Videos.

## Pflicht-Kritik Motion (Gate vor dem Render)

Jede Station (ein Shot oder eine Shot-Folge, ~20–40 s) durchläuft: Kontaktbogen (Schlüsselbilder + jeder Übergang, `tools/sheet.py`),
5-Sekunden-Test (Ton aus: versteht man, worum es geht?), Motion-Kritiker (Subagent mit den vier Skills, Note ≥ 8/10, höchstens 3 Runden),
`tools/smooth.py` (Ruckler/Pops), `tools/seam.mjs` (schwarz / eingefroren / Sprung an Shotgrenzen), `tools/calm.py` (≤ ~1 harter Schnitt
pro Minute, ruhige Bewegung). Ergebnis je Chunk in `docs/motion-kritik.md`; erst die Zeile **„Motion-Kritik ✓ – frei zum Render“** für
alle 16 Chunks gibt den Gesamtrender frei.

**Selbstkritik der Referenz-Shots (Bild-Lead, Kontaktbogen v1):**
- H.01–H.03 (c01): trägt; Thumbnail-Treue gut, Text sitzt im leeren Himmel. Offen für B1: Tastendruck noch als Puls ausprobieren
  (Blitz .38 ist an der Grenze zu flach), Lichtteppich am Boden „schießt nach vorn“ fehlt noch.
- H.04–H.08 (c02): Raum liest sich, Zettel kleben gut. Offen: Spiegelbild fast verdeckt, Wand noch zu gleichförmig blau (mehr
  Lampenlicht-Abfall, Fliesen), beim Push auf Zettel 1 läuft das Satz-Echo über den Spiegelrahmen (Rahmen dort abdunkeln oder Echo höher).
- 2.06–2.09 (c05): klarster Frame; Papier groß genug, 11 READINGS sitzt. Offen: Ruhe-Leere links unten, Proteine/Handschrift (2.03–2.05)
  müssen in die erste Zeile münden (Träger).
- 3.08–3.13 (c07): Zustände lesbar (offen / zu / falsch offen / Bändchen verrutscht). Offen: Blätter wirken noch wie Fächer/Blütenblätter;
  B2 soll dem Buch einen sichtbaren Buchrücken/Deckel geben (3.05 YOUR DNA), das Satz-Echo mit Wärme zeigt einen feinen Glow-Kasten
  (warm-Layer in `maskLine` → für warme Segmente `glow: false` + Farbe statt warm nutzen).

## Render und Zusammenbau

- Stills: `node render.mjs --snap 5.6,17.5 --dir /tmp/claude-0/f117/snap --scale .5` (nur eigene Chunks: `CHUNK=c07,c08 node render.mjs …`).
- Kontaktbogen: `python3 tools/sheet.py /tmp/claude-0/f117/snap /tmp/claude-0/f117/snap/sheet.jpg 2`.
- Ganzes Bild: `bash tools/shards.sh /tmp/claude-0/f117/picture.mp4` (1080p30, Scherben, `JOBS=3`).
- `bash tools/final.sh /tmp/claude-0/f117/picture.mp4`: Master mit Mix + eingebrannten Untertiteln, Untertitel-Check (`tools/subcheck.py`),
  Vorschau 1280 px.
