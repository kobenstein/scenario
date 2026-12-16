# Film 101 · „Spirituality in 2050 If We Get AI Right" · MOTION-Plan (kurz, bindend)

Skills: `scenario-motion` (gewinnt bei Konflikt) · `world-class-motion-design` · `fluid-motion-design` · `motion-director-gates` ·
`dataviz` für jede Zahl. REGELN §13 + §14. Schnittliste: `docs/shots.md` (eine Zeile = ein Satz = ein Bild, aus `tools/shots101.py`).

## 1 · Absicht
Ein Sonntag 2050, an dem alles gut gegangen ist, und die Frage eines Kindes: „Why are we here?" Die Maschine könnte antworten. Sie tut es nicht:
**sie reicht die Frage zurück.** Der Film zeigt, was wir schützen müssten, damit es so kommt (vier Dinge, jedes mit Preis), und endet auf dem
Hügel unter den Sternen, wo das Kind selbst zu antworten beginnt. Gefühl am Ende: *Die Frage gehört uns, und wir haben endlich Zeit für sie.*
Erklärgrafik geplant **69,5 %** (§13.8, Ziel 60–70 %).

## 2 · Leitbilder (die Thumbnails) und ihre Abkömmlinge
- **A · Der Hügel unter den Sternen** (Thumbnail A): zwei gelbe Regenmäntel von hinten auf einem dunklen Hügel (du, Kapuze auf; die Enkelin,
  Kapuze ab, lange Haare), unten die Stadt mit warmen Fenstern und einer Lichterlinie am Fluss, darüber die **goldene Sprechblase mit „?"**.
  Besuche: H.01–H.02 (Einstieg, Wow) · 14.07–END (die Sterne sind zurück, Kernsatz, Ende). `K.hillScene`.
- **B · Kerze neben Chip** (Thumbnail B): links eine große goldene Kerze (Traditionen), rechts ein ruhiger Cyan-Chip (KI), klein dazwischen
  die gelbe Figur: *miteinander, nicht gegeneinander*. Ein Besuch: 6.01–6.05 („That is the good 2050"). `K.candleChip`.
  Der Chip ist ein **quadratischer Die mit kurzen Pins**, aufrecht wie eine Tafel, nie eine schwarze Monolith-Platte, nie eine Platine.
- Abkömmlinge (keine Leitbild-Besuche): **der Sonntagstisch** (H.06–H.27 und 14.01–14.04, Morgenlicht, `K.sundayTable`) ·
  **die goldene Frage** (Sprechblase mit „?" oder Text, `K.bubble`: das Heldenlicht des Films, wandert durch alle Kapitel) ·
  **die Familien-KI** (kleine Cyan-Scheibe auf einem Ständer, `K.familyAI`) · **Bibliothek statt Orakel** (5.13–5.15, `K.library`,
  `K.oracle`) · **vier Laternen** um die Frage (6.10 ff.: die vier Wege; jede Kapitelkarte zeigt sie als Zählleiste).

## 3 · Die Uhr des Films = KALENDER-MARKE (HUD oben rechts, gehört dem Lead)
`scenes/hud.mjs` → `CLOCK`: 2050 · SUNDAY (ab H.05) → TODAY (2.01, Tausch, kein Rücklauf) → 2030 · KEYNES (3.08, ein Tick, dann zurück zu
TODAY über die nächste Zeile) → WAY n OF 4 erscheint während der vier Wege als Pip-Leiste unter TODAY (7.01–10.10) → TODAY (11.01)
→ SCENARIO 2030 / 2035 / 2040 (12.02 / 12.04 / 12.06, rollt nur vorwärts) → TODAY · THE NEXT 12 MONTHS (13.01) → 2050 · SUNDAY (14.01).
Keynes' 2030 ist der eine Uhr-Haken des Skripts (3.08 und 12.02 reimen sich). Belege von heute sind **TAGS** oben links mit Datum/Ort.

## 4 · Farbcode (nie verletzen)
Nacht-Blau/Indigo (Welt) · **Gold** = die Frage, das Menschliche, Kerze, Schlüsselwort · **nur du und deine Enkelin tragt Gelb** (Regenmäntel,
wie Thumbnail A) · **Cyan** = KI (Scheibe mit Ringen, Chip; nie Roboter, nie Auge mit Pupille, nie Gesicht) · Creme = Typo ·
Kapitelfarben: WAY 1 Cyan · WAY 2 Gold · WAY 3 Sternweiß (#cfe0ff) · WAY 4 Violett. **Kein Rot, keine Logos, keine Flaggen, keine Gesichter,
keine Roboter, niemand kniet oder verbeugt sich, kein religiöses Symbol einer einzelnen Religion als Schlüsselbild** (Traditionen = Schrift).

## 5 · Bewegungs-DNA
- Flaches Editorial-Grain, 2.5D-Parallaxe (`K.view`, 3–5 Ebenen), alles atmet minimal (kein Standbild, `cameraFloat`).
- **Die Frage schwebt, die Maschine dreht sich.** Goldene Blase: weich, mit Überschwingen, leichtes Pendeln. Cyan-Scheibe: ruhige
  Ringrotation, nie hektisch. Hände nehmen die Blase an (Antizipation, dann sanftes Einrasten) = der Schlüssel-Moment H.27.
- Zahlen nach dataviz: eine Farbe pro Grafik, Nulllinie, direkte Labels, Quelle unten links (`source`, y 838), jede Zahl ≥ 1,5 s stehen lassen.
- Zitate = **Quote Cards** (`K.quoteCard101`): Wörter steigen auf die gesprochenen Zeiten, Name + Rolle + Quelle, kein Gesicht, kein Logo.
  Die zwei **Bildkarten** (Q3 Altman in 5.09/5.10, Q7 Dalai Lama in 8.12) stehen still lesbar mit markiertem Kernwort, ohne Wortanimation.
- Clips = volles Bild mit ORIGINAL FOOTAGE + Bauchbinde (`scenes/clips101.mjs`), Einstieg über Portal aus der Namenskarte, Ausstieg „pull".

## 6 · Übergänge an den großen Nähten
| Naht | Träger |
|---|---|
| H.27 → 2.01 (c01 → c02) | die goldene Blase in deinen Händen (Portal, `C01_BUBBLE`) → schrumpft in die Nacht von heute |
| 3.12 → 4.01 | Cyan-Leuchten im leeren Paket → Leuchten hinter dem Beichtstuhlgitter (Luzern) |
| MR 1 nach 4.05 (harter Schnitt) | große goldene Frageblase (960,470) → gleich große YES-Blase auf der Waage |
| 5.15 → 6.01 (c04 → c05) | runde Leselampe der Bibliothek (520,300) → Kerzenflamme an derselben Stelle (Iris) |
| MR 2 nach 7.12 (harter Schnitt) | goldene Blase (960,430) → runde Cyan-Lampe über dem Konferenztisch an derselben Stelle |
| 9.12 → 10.01 (c07 → c08) | goldenes Zeitband y 600 (x 300–1620) → Weltstreifen BHUTAN … CALIFORNIA |
| MR 3 nach 10.10 (harter Schnitt) | vier Laternen auf der Bodenlinie y 760 → nächste Grafik auf derselben Bodenlinie |
| 13.08 → 14.01 (c09 → c10) | runde geteilte Blase „I don't know either." (Iris, Mittelpunkt 960,380) → Blase über dem Sonntagstisch 2050 |

Mid-Rolls = harte Schnitte, immer mit Form-Reim (gleiche Form, gleiche Position). Sonst jede Grenze mit Träger (§13.5a). Keine Überblendungen.

## 7 · Nicht wiederholen
Nicht die Bilder von #95 (Straße, Weichenhebel, Weichenkarten, Preisschilder, Jahreszähler-Leiste, Küchentisch am Abend) · nicht #79 (Nachtstraße,
Turm, Leiter) · nicht #74 (Dorfszenen) · nicht #63/#70 (Papst, Vatikan, Kathedralen-Innenraum, Art.-50-Blatt) · nicht #15 (15-Stunden-Woche).
Kein Uhren-Zifferblatt, keine Riesenhand, kein Auge als Hauptobjekt. Vollständige Liste: `docs/shots.md` §4.

## 8 · Gates (vor jedem Bericht)
Kontaktbogen + jede Grenze ansehen · `tools/calm.py`, `tools/smooth.py`, ffmpeg freezedetect, `tools/seam.mjs` · Bild-Check §13.14: Figuren
aufrecht, keine überlappenden Labels/Wege, Palette streng, nichts Wichtiges unter y 860 (Untertitel), HUD-Zonen frei (Tag oben links x<1160 y<100,
Uhr oben rechts x>1500 y<170). Wows: H.01, H.09, H.27 (Kernbild), 2.05, 3.08, 4.02, 5.15, 6.01, 6.10, 7.04, Q8, 9.04/9.05, 9.08, 11.12,
13.02, 14.07, 14.12, 14.21.
