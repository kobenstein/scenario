---
name: "scenario-motion"
description: "Bild- und Bewegungsstil von The Good Takeoff (früher Scenario): flache Editorial-Nacht-Animation im Stil von Film #123 mit dem gemeinsamen Zeichen-Bausatz im Repo. Verwenden, sobald Szenen oder Filme animiert, geprüft oder gerendert werden."
---

# Scenario Motion

Regeln für jede animierte Szene des Kanals **The Good Takeoff** (früher Scenario; cineastische Dokus über Superintelligenz und die gesellschaftliche Transformation, Englisch, Ziel 15–17 Min. seit 28.12.2026).
Grundlage: die allgemeinen Prinzipien des Skills `world-class-motion-design` (Träger, Übergabe, Tempo-Kontrast, ein Wow-Moment, Review per Einzelbild). Dieser Skill legt fest, wie sie bei uns konkret aussehen. Bei Widerspruch gilt dieser Skill, vor allem gegen zwei Punkte der allgemeinen Skills: die Pflicht zur 3D-Kamera (Three.js, Blender) und die Prozent-Ähnlichkeit zur Referenz.

**Der Stil-Standard ist Film #123**, „AI Insiders Are Quitting to Warn You“ (Jakob 24.12.2026: „f123 strich is der beste stil“). Er steckt im gemeinsamen Zeichen-Bausatz `bausatz/` im Repo `kobenstein/scenario`, und jeder Film wird damit gebaut. Vor der ersten Szene lesen und ansehen:

| Wo | Was |
|---|---|
| `bausatz/README.md` | Bauweise, alle Bausteine, Befehle |
| `bausatz/beispiel/` | ein fertiger Zwölf-Sekunden-Film, dazu `figuren.jpg` mit allen Haltungen der Figuren |
| `bausatz/referenz/` | 18 Bilder aus #123: Maßstab für Licht, Schatten, Formen, Größenverhältnisse, Tiefe und Bewegung, **nie eine Vorlage für Motive** |
| `bausatz/PRUEFPUNKTE.md` | wonach der Bau-Agent baut und der Motion-Kritiker benotet |
| `films/MOTIVE.md` | welche Bilder schon anderen Filmen gehören |

Herkunft des Stils: `stil/STIL-editorial-nacht.md`. Kanal-Bibel (Claude Doc): https://claude.ai/code/artifact/86da6481-04aa-4837-9935-afebf5e5a281

## 1. Bildsprache (fix)

**Editorial-Nacht**: flache Illustration mit Korn, wie in Film #123 (Wurzeln: Brian Stauffer, Risograph).
- **Ein Licht ist der Held** jedes Bildes, am besten ein Ding aus der Geschichte (Mond, Fenster, Feuer, Bildschirm, Lampe). Wand, Boden, Kanten und Schatten gehorchen ihm. Alles andere bleibt dunkel und reduziert.
- **Große flache Formen ohne Konturlinie.** Rund wird ein Körper nur durch Korn: Grundton, helle Seite zum Licht, dunkle Seite davon weg (`form` mit `sh` und `orb`). Keine glatten Verläufe, kein weicher Blur als Schatten.
- **Maßstab-Kontrast**: Etwas ist riesig, etwas winzig, etwas angeschnitten. Ein winziger Mensch vor etwas Riesigem ist die Kernmetapher des Kanals.
- **Jeder Satz hat seinen eigenen Ort**, und der Blickwinkel wechselt: frontal, von oben, von unten, im Schnitt, ganz nah, über die Schulter. Dieselbe Aufteilung nie zweimal hintereinander.
- **Warm gegen kalt**: 2–3 Farben pro Bild plus Neutraltöne. Die Farbwelt wechselt je Station, immer innerhalb der Palette.
- **Korn mit Zurückhaltung.** Es ist Textur, nie Effekt, und soll erst auf den zweiten Blick auffallen. Die Dosis steckt im Bausatz und wird nicht je Film verstellt: Korn sitzt in Schatten und Lichtabfällen, auch auf Mantel und Kopf der Figuren, nie auf großen ruhigen Flächen und nie als Muster auf Schrift. Größe nur mit `scaled`, `layer` oder `stage().on` ändern, sonst wird das Korn grob. Prüfen auf einem Handy-Screenshot: Wirkt das Bild verrauscht oder komprimiert, ist es zu viel. Jakob fand das Grain im letzten arireef-Video deutlich zu stark; das ist die Obergrenze, die wir klar unterschreiten.

### Farbcode (bedeutungstragend, nie verletzen)
| Bedeutung | Farbe (Palette `P` im Bausatz) | Einsatz |
|---|---|---|
| Mensch, Licht, Wärme, Geld | Gold `#fffbe2` → `#d79f38` → `#4a3019`, Amber `#ffb35c` (Schatten `#7a3b17`) | die Figur, ihr Licht, Lösungen |
| Maschine, KI, Daten | Cyan `#8fe6ff` / Weißcyan `#ecfcff` (Tiefe `#0a4a66`) | Auge, Bildschirme, Strahlen, Ringe |
| Nacht, Welt, Unklarheit | Tinte `#070a22` → Nacht `#0a1136` → Blau `#2450b8`, Violett `#3b2f6e` | Himmel, Städte, Hintergründe |
| Papier, Text | Creme `#f3efe2`, Papier `#efe6cf`, Sekundär `#a49fc4` | Schrift, Zettel, Beschriftung |

Kein Rot, keine fremden Logos, keine gezeichneten Porträts echter Menschen.

Kippt eine Szene in Richtung „gutes Ende“ (Lösungsteil), darf die Gesamtpalette wärmer und heller werden (Morgengrauen statt Nacht). Das ist ein bewusstes dramaturgisches Mittel und bleibt dem Lösungsteil vorbehalten.

## 2. Wiederkehrende Elemente (die Marke)

1. **Die Figur („Du“)**: gesichtslos, in der gelben Regenjacke, aus dem Bausatz (`personF` von vorn und hinten, `personS` von der Seite, `personT` im Drehen). Meist klein im Bild, manchmal ganz nah. Keine Piktogramm- oder Verkehrsschild-Figur: Sie hat Haltung, Gliedmaßen mit Volumen, steht auf sichtbarem Boden und hält wirklich, was sie hält. Sie bekommt nie Gesicht, Mimik oder Dialog. Sie steht für die Zuschauerin, für den Zuschauer, für die Menschheit. Gesten bleiben klein und klar (aufschauen, Licht ausschalten, einen Schritt gehen).
   **Eine Mantelfarbe je Person, den ganzen Film.** Gelb heißt „du“. Hat der Film eine echte Hauptperson, legt `docs/MOTION.md` fest, wer Gelb trägt, die andere trägt Orange. Alle übrigen tragen dunkle Töne (Indigo, Pflaume, Schiefer), jede mit eigener Haut und Frisur. Niemand sonst trägt Gelb oder Orange.
2. **Die Maschine als Kreis**: Scheibe, Ringe und Iris. Superintelligenz wird nie als Roboter oder Gehirn gezeigt (Roboter nur, wenn der Satz von echten Robotern handelt), sondern als Lichtscheibe, Auge, Ringmuster oder Strahl. Ringe pulsieren nach innen, wenn sie „denkt“.
3. **Der Szenario-Stempel**: die Jahreszahl rollt zu Beginn jedes Szenarios groß ein (Ziffern-Roll, Instrument Serif), landet auf dem gesprochenen Jahr und schrumpft dann als Stempel nach oben links, mit dem Ort darunter (Inter, Versalien, Sperrung 0.32em). Bei einem Zeit- oder Ortssprung rollt der Stempel weiter.
4. **Labels**: Linie plus zweizeiliges Label (Name / Ort), an ein Ding im Bild geheftet, Wipe-in von unten.

**Schrift gehört zur Szene.** Sie steht auf etwas (Wand, Schild, Tafel, Papier, Bildschirm, Boden), nicht auf leerem Grund, und kommt Wort für Wort im Takt der Stimme (`words` mit `spoken`). Instrument Serif für Zahlen, Zitate und Titel ab 64 px, Inter gesperrt für Beschriftung ab 26 px, sparsam die leuchtende Handschrift (`scrawl`). Nichts liegt unter `y = 885`, dort laufen die Untertitel.
Text im Bild nur für Jahr, Ort, Namen, Zahlen, Schlüsselwörter, Quellen und **echte Zitate**: Wort für Wort, in Anführungszeichen, der Name vom ersten Wort an lesbar. Sonst keine ganzen Sätze, und nie ein erfundener Satz neben einem Zitat.

## 3. Die 12 Prinzipien der Animation (immer anwenden)

Jede Bewegung wird gegen die 12 Prinzipien geprüft, angepasst an flache Formen:
1. **Squash & Stretch**: nur sehr dezent bei Licht und Formen (eine Scheibe „atmet“ beim Aufgehen), nie bei der Figur.
2. **Anticipation**: vor jedem Akzent eine kleine Gegenbewegung oder Vorahnung (der Bildschirm flackert, bevor er ausgeht; ein Lichtspalt, bevor sich das Auge öffnet).
3. **Staging**: pro Moment genau ein Fokus; Licht, Kontrast und Kamera zeigen darauf.
4. **Straight Ahead / Pose to Pose**: Kamera und Hauptformen per Keyposes; Schwärme, Ringe und Partikel prozedural.
5. **Follow Through & Overlapping Action**: Teile einer Gruppe landen versetzt (Ebenen, Ringe, Fasern), Labels ziehen nach.
6. **Slow In & Slow Out**: keine linearen Bewegungen außer konstanter Rotation; schneller Start, langes Ausklingen.
7. **Arcs**: Formen und Kamerafahrten bewegen sich auf Bögen, nicht auf Geraden.
8. **Secondary Action**: in jedem Halt eine kleine Nebenbewegung (Riesenrad dreht sich, Iris-Fasern rotieren).
9. **Timing**: Dauer passt zu Größe und Gewicht. Große Formen sind langsam, kleine schnell.
10. **Exaggeration**: nur beim Wow-Moment, sonst ruhig und präzise.
11. **Solid Drawing**: klare Silhouetten, die auch als Standbild lesbar sind; Tiefe durch Ebenen und Licht.
12. **Appeal**: jedes Standbild ist ein Poster, das man aufhängen würde.

## 4. Kontrast (der Motor jeder Szene)

Jeder Beat nutzt mindestens zwei der drei Kontraste, und der Wow-Moment alle drei:
- **Tempo**: lange ruhige Fahrten gegen wenige harte Akzente.
- **Farbe**: Amber gegen Cyan, Hell gegen Dunkel. Das Helden-Licht ist immer das Hellste im Bild.
- **Komposition**: Groß gegen Klein (Figur gegen Maschine), Leere gegen Dichte, Ruhe gegen Bewegung.

## 5. Raum und Kamera

- **Flache Ebenen mit echter Tiefe, gezeichnet in Canvas 2D** mit der Kamera des Bausatzes: `stage` (Boden in Metern), `orbitStage`, `layer` (Parallaxe), `zoomTo`. **Kein three.js, kein WebGL, kein Blender und keine eigene Engine je Film** (Jakob 24.12.2026). Jedes Bild hat 3–6 Tiefenebenen, vorn gern etwas Dunkles direkt vor der Linse (`soft`). Schatten fallen vom Helden-Licht weg über den Boden (`castShadow`).
- Kamerabewegungen sind **langsame Gleitfahrten** (`q4` für eine Fahrt, `glide` für einen Weg über mehrere Punkte). Keine Whip-Pans, keine Wackelkamera.
- Jede Bewegung hat einen Grund und gehört zu einer von vier Arten:
  1. **Abstieg/Annäherung** zum Helden-Licht (Einstieg in eine Geschichte),
  2. **Atmender Halt** (minimaler Push während der Erzähler spricht),
  3. **Rückzug** zum Maßstab-Kontrast (winzige Figur, riesige Sache), meist der Wow-Moment,
  4. **Match-Cut über eine Form** (Kreis wird Kreis: Mond → Pupille → Lampe), wenn die Szene wechselt.
- **Jeder Szenenwechsel hat ein Träger-Element**, ohne Ausnahme. Ein Element aus Szene A trägt den Blick in Szene B: eine Form wird zur nächsten (Mond → Pupille → Lampe), eine Linie läuft weiter, die Kamera fliegt in ein Objekt und die nächste Szene liegt darin. Vor dem Bauen wird für jeden Übergang notiert: Träger, Position im Bild, Richtung. Er dauert 0,9–1,5 s, je weiter der Weg, desto länger, und landet auf dem Wort, ohne Blende und ohne leeres Bild dazwischen. Harte Schnitte gibt es nur an Werbepausen und bei echten Clips, und auch dort reimt sich ein Träger über den Schnitt hinweg (gleiche Form, gleiche Position, gleiche Bewegungsrichtung). **Der Träger ist jedes Mal ein anderes Element aus der Szene davor, nie ein erfundenes Objekt, das immer wieder durchs Bild fliegt** (kein wandernder Lichtpunkt, Funke, Papierflieger; Jakob 2.12., REGELN §13.5a). Das gilt auch gegen Gate 4 in `motion-director-gates`.

## 6. Timing

- **Zuerst wird das Voice-over geschnitten, dann animiert.** Das VO wird vorab so geschnitten, dass es schon ohne Bild das perfekte Hör-Timing hat: Pausen nach wichtigen Sätzen (0.4–1.2 s), Luft vor Pointen, keine gehetzten Übergänge, Tempo-Wechsel zwischen Erzählung und Erklärung. Erst dieser geschnittene VO-Track ist die Taktvorgabe. Werkzeug: Wort-Timestamps von ElevenLabs (fal `elevenlabs/tts/eleven-v4`, `timestamps: true`), Schnitt per ffmpeg an den Wortgrenzen, danach eine aktualisierte Timing-Datei.
- **Die Stimme bestimmt das Bild.** Jeder Akzent liegt auf einem Wort, Toleranz ±2 Frames bei 30 fps. Die Stimme startet bei VO = 0.6 s (Bild zuerst).
- **Tempo-Kontrast**: lange, ruhige Gleitfahrten (2–4 s) gegen wenige harte Akzente (3–6 Frames, zum Beispiel ein Bildschirm, der ausgeht; nie in einem einzelnen Frame, das sieht wie ein Fehler aus). Pro 30 s höchstens 2 harte Akzente.
- **Ein Wow-Moment pro Szene** (Szene = ein Szenario-Beat, etwa 30–90 s). Er bekommt den größten Maßstab-Sprung, das meiste Licht und den Musik-Höhepunkt.
- Nach jedem Akzent mindestens 0.8 s ruhiger Halt, damit er wirkt.
- **Nichts steht je still (harte Regel).** Weder die Kamera noch irgendein Objekt kommt jemals komplett zum Stillstand. Alles bewegt sich immer minimal, mal schneller, mal langsamer, aber die Geschwindigkeit ist nie null. Umsetzung: `createFilm` lässt die Kamera atmen, `osc` hält alles andere in Bewegung. Ebenen driften seitlich, Wolken und Sterne ziehen, Lichter atmen oder flackern minimal, Ringe und Iris drehen sich, die Figur atmet und bewegt den Kopf. Auch ein „Halt“ ist ein langsamer Push. Im Review per Frame-Differenz prüfen: Kein Abschnitt darf zwei identische aufeinanderfolgende Frames haben.

## 7. Ablauf pro Szene

0. **VO schneiden** (siehe Timing) und Timing-Datei erzeugen.
1. **Beat Sheet** aus dem geschnittenen VO: Wort → Zeit → was passiert im Bild. Wow-Moment markieren.
2. **Motiv-Skizze und Übergangskarte**: Helden-Licht, Ebenen, Farbpalette, Position der Figur und für jeden Szenenwechsel das Träger-Element festlegen.
3. **Bauen** mit dem Bausatz: jede Szene ist eine reine Funktion der Zeit (`draw(ctx, t, s)`) und hängt an gesprochenen Wörtern (`s.w('million')`), nie an Sekunden. Zufall nur aus `prng`, kein `Math.random`, kein `Date`. Reihenfolge je Bild: Licht, Maßstab, Form, Schrift.
4. **Review per Einzelbild**: `bausatz/render.mjs --snap … --sheet bogen.jpg` (alle 0,5 s plus jeder Akzent, jeder Übergang als Streifen), dann `bausatz/pruefen.mjs` (Übergänge, leere Bilder, Schrift) und auf der Vorschau `bausatz/pruefen.py` (Sprünge, Flackern, Stillstand). Prüfen:
   - Versteht ein Fremder den Satz aus dem Standbild, ohne Ton?
   - Ist die Helden-Lichtquelle zu jeder Zeit klar, und gehorchen ihr Wand, Boden und Schatten?
   - Ist jedes Standbild ein gutes Poster?
   - Verdeckt nichts das Auge oder die Figur im Wow-Moment?
   - Ist die Körnung dezent genug (siehe Grenzen oben)?
   - Hat jeder Übergang ein sichtbares Träger-Element?
   - Bewegt sich in jedem Frame etwas (keine eingefrorenen Abschnitte)?
   - Sind die 12 Prinzipien eingehalten, vor allem Anticipation, Slow In/Out, Arcs und Follow Through?
   - Sitzen die Akzente auf den Wörtern?
5. **Render** in 1080p30 auf den GitHub-Rechnern (`bausatz/README.md`, „Endrender und Master“), erst nach dem Render-Tor (§9.6).
6. **Musik**: Score pro Folge mit fal `fal-ai/elevenlabs/music` und `composition_plan` (Abschnitte an Szenen und VO ausgerichtet, `respect_sections_durations: true`, negative Styles „vocals“). Wow-Momente fallen framegenau auf einen Abschnittswechsel, kleine Versätze werden per ffmpeg korrigiert. Ein wiederkehrendes Kanal-Motiv erklingt am Anfang und im Wow-Moment. Lösungsteil musikalisch wärmer und heller.
7. **Ton** (eigener Schritt): Geräusche per Code statt Mirelo (Jakob 24.12., REGELN §14.2). Jedes Geräusch kommt aus dem Material im Bild und sitzt framegenau auf seinem Moment, Räume bekommen eine leise eigene Atmosphäre, Musik darunter, Mix auf −14 LUFS.

## 8. Verboten

- Roboter, Gehirne, Matrix-Code, blaue Platinen und andere Stock-KI-Klischees.
- Gesichter, Lippenbewegung, Figuren mit Mimik; Piktogramm-Figuren mit Strichgliedern.
- Glatte Verläufe ohne Grain, Drop-Shadows, glänzende 3D-Materialien, 3D-Engines.
- Symbol mit Schlagwort in der Mitte, Text auf leerem Verlauf, immer gleiche Bildaufteilung.
- Motive aus den Referenzbildern, aus früheren Filmen oder aus einem Film, der gerade gebaut wird (`films/MOTIVE.md`).
- Crossfades als Standard-Übergang, Elemente, die aus dem Nichts aufploppen.
- Eingefrorene Frames: Kamera oder Objekte im kompletten Stillstand.
- Mehr als ein Wow-Moment pro Szene; zwei Lichthelden gleicher Stärke im selben Bild.
- Angst-Ästhetik als Selbstzweck: Bedrohliche Bilder brauchen im selben Szenario einen sichtbaren Gegenpol (Mission: aufklären und Wege zeigen).

## 9. Bau-Ablauf pro Film (Pflicht, keine stillen Ausnahmen)

Lehre aus #115 (22.12., Jakob: Animation „extrem schlecht“): Ein einziger Bau-Agent hat 147 Szenen in einem Durchgang gebaut, auf der Engine und den Bausätzen früherer Filme (#10, #13, #16, #95, #103), ohne Kritikrunde und ohne Überarbeitung, weil die Credits knapp waren. Jakob wurde nicht gefragt. Das darf nicht mehr still passieren. Gilt auch im Autonom-Modus.

1. **Bauplan zuerst**, aus den Vorlagen in `template/film/code/docs/` (`MOTION.md`, `BAUBRIEF.md`). Die Bildliste `docs/shots.md` erzeugt `bausatz/shotliste.py`: eine Zeile je Satz mit Typ und Bild, Anteil Erklärgrafik 60–70 % (REGELN §13). Pro Station Beat Sheet, Übergangskarte (welches Element aus A wird welche Form in B) und der eine Wow-Moment. **Vor der ersten Szene** die ganze Bildliste gegen `films/MOTIVE.md` prüfen, vergebene Bilder neu planen, dann Leitbild, feste Zeichen und die stärksten Einzelbilder dieses Films dort eintragen.
2. **Ein Bausatz für alle, Motive nie.** Gebaut wird mit `bausatz/` (Jakob 24.12.: Stil von #123). Keine eigene Engine, kein 3D und nichts aus früheren Filmen: keine `engine.mjs`, kein `fNN_kit`, keine Szene, kein Motiv, auch nicht abgeschrieben. Jedes Motiv wird für diesen Film neu komponiert. Fehlt ein Baustein, den mehrere Filme brauchen, kommt er per eigenem Pull Request in den Bausatz, sonst nach `code/lib/` des Films. Ausnahme sind nur #113 und #123, deren Bau vor dem Bausatz begonnen hat.
3. **Ein Bau-Agent pro Station** (höchstens ~55 Zeilen der Bildliste je Agent, bei rund 300 Zeilen also fünf bis sieben nacheinander; höchstens zwei gleichzeitig, mehr nur mit Freigabe für den Film, und nie zwei Nachbarn, damit die Übergabe schon steht). Sein Auftrag ist die ausgefüllte Vorlage `docs/BAUBRIEF.md`. Agent-Aufruf mit den Parametern `model: "opus"` und `effort: "max"` (Pflicht, Jakob 24.12.: aller Animationscode auf Opus 5.6 max; „max“ nur im Brief-Text zählt nicht; nur #110 und #116 laufen auf `effort: "high"`, REGELN §10 „Ausnahme Film #110“ und „#116“). Gleiches gilt für Motion-Kritiker und jeden Hilfs-Agenten beim Bau; Eintrag in `verbrauch.md`; vor dem ersten Bau-Agenten steht die Hauptsitzung nachweislich auf claude-opus-5-6 max (#110 und #116: high), nach ihm wird das tatsächlich gelaufene Modell in den Verbrauchsdaten geprüft (REGELN §10). Nach jeder fertigen Station läuft die Modell-Sperre (`tools/modell_sperre.py`, `--schritt render`, REGELN §10), damit ein falsches Modell nach einer Station auffällt und nicht erst beim Endrender. Jeder liest zuerst diesen Skill, `motion-director-gates`, `fluid-motion-design` und `world-class-motion-design` in der Fassung aus dem Repo (`regeln/skills/`; die installierte Kopie kann älter sein), dann `bausatz/README.md` und `bausatz/PRUEFPUNKTE.md`, und sieht sich die Bilder in `bausatz/referenz/` wirklich an.
4. **5-Sekunden-Test:** der Hook (erste ~20 s) wird zuerst fertig gebaut und vom Motion-Kritiker abgenommen, bevor der Rest im gleichen System entsteht.
5. **Motion-Kritiker pro Station** (eigener Agent, frischer Kontext, baut nicht selbst). Ablauf und Maßstab stehen in `bausatz/PRUEFPUNKTE.md`. Er bekommt die Vorschau, einen Kontaktbogen (alle 0,5 s), jeden Übergang als Streifen, Skript-Abschnitt, `docs/shots.md`, `docs/MOTION.md`, die geprüften Fakten, `films/MOTIVE.md` und `bausatz/referenz/`. Zuerst laufen `pruefen.mjs` und `pruefen.py`, jeder Fund, der bleibt, ist ein Muss-Punkt.
   **Stil und Motiv sind zwei getrennte Urteile** (Jakob 24.12.: Der Kritiker darf nicht glauben, es müssten dieselben Bilder sein, sonst wiederholt sich alles):
   - **Eigene Motive** benotet er zuerst, gegen die Motivliste und bevor er die Referenzbilder öffnet. Ein Bild, das ein anderer Film schon hat, ist ein Muss-Punkt, und die Note bleibt bei höchstens 6, bis es neu gezeichnet ist.
   - **Stil** benotet er danach neben den Referenzbildern und vergleicht nur Licht, Schatten, Form, Maßstab, Tiefe und Bewegung. Was darauf zu sehen ist, zählt nicht.

   Dazu kommen Noten für: Bild zeigt den Satz, Bewegung und Kamera, Übergänge, Abwechslung. Die Gesamtnote ist nie höher als Stil oder Eigene Motive. Er nennt die 5 schwächsten Szenen; die werden neu gebaut. Schluss bei Gesamtnote ≥ 8 ohne offenen Muss-Punkt, höchstens 3 Runden. Die zweite Runde ist kleiner, die erste bleibt vollständig (REGELN §10 „Sparsam arbeiten“, Punkt 3; bei #110 gilt dessen eigene Ausnahme, #116 läuft noch mit voller zweiter Runde).
6. **Render-Tor:** Gerendert wird erst, wenn in `docs/motion-kritik.md` für jede Station die letzte Gesamtnote ≥ 8 ohne offenen Muss-Punkt steht, dazu die Zeile „Motion-Kritik ✓ – frei zum Render“, und wenn die Modell-Sperre FREI meldet. Fehlt eines davon, rendert niemand. Löst die Sperre aus, stellt sich der Thread selbst um und lässt die genannten Szenen neu bauen. Kopieren, Umbenennen oder Abschreiben erkennt sie als alten Code.
7. **Knappe Credits oder Zeit = Jakob fragen, vorher.** Reichen Credits oder Zeit nicht für Schritt 3–5, schickt der Thread Jakob eine Entscheidungskarte: was wegfällt (z. B. „nur 1 Kritikrunde“, „Station 3 einfacher“), was es spart, Alternative „Release einen Tag später“. Ohne Jakobs Antwort wird nicht vereinfacht. Jede Abweichung steht zusätzlich in der Stopp-4-Nachricht.
8. **Stopp-4-Nachricht** trägt die Zeile „Motion: N Bau-Agenten, Kritik-Noten S1 x / S2 y / …, Abweichungen: keine | …“.
