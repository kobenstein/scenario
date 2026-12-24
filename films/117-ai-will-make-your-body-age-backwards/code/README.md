# Film 117 · AI Will Make Your Body Age Backwards · Bild (Code-Animation)

> **Pausiert seit 24.12.2026, 11:46 Wien (Jakob). Diese Bild-Fassung ist die ALTE Fassung und wird nicht veröffentlicht.**
> Jakob will den ganzen Animationscode mit Opus 5.6 auf Denkstufe max, auch den aus älteren Filmen übernommenen. Die Pipeline dafür
> wird zuerst an #113 getestet, danach wird #117 neu gebaut. Bis dahin hier nichts weiterbauen und nichts rendern.
>
> - **Neu zu schreiben** (alle Bau- und Kritik-Agenten liefen auf Stufe high, nicht max): `scenes/c01…c16`, `scenes/hud.mjs`,
>   `scenes/clips117.mjs`, `film.mjs`, `lib/f117_kit.mjs` und die unverändert übernommenen `lib/f10_editorial.mjs` (Film 10),
>   `lib/base_kit.mjs` (Film 88), `lib/kit.mjs`, `lib/type.mjs` (Filme 13/16) und `engine.mjs` (aus Film 5,
>   unverändert über #105). Die neue gemeinsame Engine entsteht im Test an #113.
> - **Bleibt:** Skript (`../skript/vo-v6.txt`), Stimme, Musik, Mix und Untertitel (`audio/`), die fünf Interview-Clips, `render.mjs`.
> - Stand der alten Fassung: alle 16 Chunks gebaut, unabhängige Motion-Kritik je ≥ 8, Bild in 1080p komplett gerendert (17:17).
>   Der Master mit Ton und Untertiteln wurde beim Stopp abgebrochen und ist nicht verwendbar.

Gerüst vom Bild-Lead (23.12.2026). Plan: **`docs/MOTION.md`** (Leitbild + Anker, Durchgangslinien, Bewegungs-DNA, Kapitel-Welten,
Übergänge, Clip-Rahmen, Pflicht-Kritik). Shotliste: **`docs/shots.md`** (ein Satz = ein Bild, mit Typ, Marke, Chunk). Ton: `audio/`
(gehört dem Ton-Agenten, nicht anfassen). Vorlage für Engine, Kit-Aufbau und Tools: Film #105.

## Dateien

| Datei | Inhalt |
|---|---|
| `film.mjs` | Master-Zeitleiste: lädt `scenes/c01…c16.mjs` + `scenes/clips117.mjs`, setzt jeden Shot auf seine Zeilen-ID, Träger zwischen Shots, Kamera-Atem, Finish |
| `engine.mjs`, `render.mjs` | von #105 unverändert (Film-Klasse, ffmpeg-Pipe, `--snap`) |
| `lib/f117_kit.mjs` | **alle wiederkehrenden Bausteine** (Index im Dateikopf): Paletten, `night`, Leitbild (`leitbild`, `LEIT`, `crowd`), Badezimmer (`bathroom`, `note`, `BATH`), `ageStamp`, `ageRuler`, `ageTag`, `organIcon`/`ORGANS`, `printout`, `tube`, `fundus`, `ai`, `scanLine`, `pcbTrace`, `book`/`miniBook`/`cell`/`dish`, `tablet`, `switches`, `mouse`, `bodyMap`/`thymus`, `suitcase`, `pageTurn`, `stubShot` |
| `lib/base_kit.mjs`, `lib/kit.mjs`, `lib/f10_editorial.mjs`, `lib/type.mjs` | Basis von #105 (Schrift `big`/`caps`, Träger `portal`/`pull`/`iris`/`slide`, `doc`, `nameCard`, `quoteCard`, Figuren `du`/`person`, Timing) |
| `scenes/c01…c16.mjs` | die 16 Chunks. Kopf = Zeilen mit Bild-Notiz, IN/OUT-Träger, Builder. **c01 (H.01–H.03), c02 (H.04–H.08), c05 (2.06–2.09), c07 (3.08–3.13) enthalten Referenz-Shots**, alles andere sind Storyboard-Stubs |
| `scenes/clips117.mjs` | die fünf Clip-Shots (Zitat-Platte als Platzhalter, echtes Material mit Bauchbinde) |
| `scenes/hud.mjs` | Quellen-Tag oben links, an Zeilen-IDs (aus `skript/faktencheck.md`) |
| `tools/shots117.py` | erzeugt `data/rows.json` + `docs/shots.md` aus `audio/timing.json` (ohne Timing: Schätzung 150 wpm → `data/timing-est.json`); Bilder aus `docs/pictures.tsv` |
| `tools/plate117.py` | Leitbild-Plate aus Thumbnail B ohne Überschrift → `/tmp/claude-0/f117/plate/` |
| `tools/sheet.py`, `smooth.py`, `seam.mjs`, `calm.py`, `clipframes.py`, `shards.sh`, `final.sh`, `subcheck.py` | Prüf- und Render-Werkzeuge von #105 (Pfade auf f117) |

## Bauen

```bash
cd films/117-ai-will-make-your-body-age-backwards/code
npm install                                  # @napi-rs/canvas
python3 tools/shots117.py                    # nach JEDEM neuen audio/timing.json (film.mjs warnt, wenn rows.json älter ist)
node render.mjs --snap 6,16.7 --dir /tmp/claude-0/f117/snap --scale .5          # Stills (Plate entsteht beim ersten Lauf selbst)
CHUNK=c07,c08 node render.mjs --snap 300,320 --dir /tmp/claude-0/f117/b2 --scale .5   # nur eigene Chunks laden (schneller)
python3 tools/sheet.py /tmp/claude-0/f117/snap /tmp/claude-0/f117/snap/sheet.jpg 2   # Kontaktbogen
node render.mjs --out /tmp/claude-0/f117/c07.mp4 --from 270 --to 320 --scale .5      # Vorschau-Video eines Abschnitts
bash tools/shards.sh /tmp/claude-0/f117/picture.mp4 && bash tools/final.sh /tmp/claude-0/f117/picture.mp4   # erst nach dem Render-Gate
```

Timing-Stand: `audio/timing.json` vom 24.12. (Master: Film **17:16,8** inkl. 15 s Endbild ab 1021,78 s), alle fünf Clips echt (C7 8,56 s ·
C4 14,98 · C3 13,26 · C6 11,44 · C14 14,22), Mid-Roll 1 hinter 2.09. Zeilen-IDs = die Satz-IDs des Ton-Agenten (H, 1–6, S). Jeder Anker ist eine
Zeilen-ID oder ein Wort (`s.w('phrase')`), nie eine Sekunde: nach einem neuen Schnitt `audio/rerun.sh ../../clips`, dann `python3 tools/shots117.py`
und `python3 -I tools/clipframes.py` (Frames inkl. 1,2 s Nachlauf, C4 mit `pic_in`/`pic_file` aus clips_cfg.json).

## Aufteilung der Builder

Alle drei Grenzen liegen auf **harten Schnitten** (Werbepausen), die Builder sind also unabhängig. Nur die Formreime an den Grenzen
müssen an derselben Bildstelle sitzen (Maße in `docs/MOTION.md` „Übergangskarte“).

| Builder | Chunks | Zeilen | Zeit (timing.json) | Kapitel-Welten | Wow | Referenz-Shots |
|---|---|---|---|---|---|---|
| **B1** | c01–c06 | H.01–2.40 + C7 (75 Zeilen) | 0:00–4:30 | Leitbild-Anker 1, Badezimmer mit 60, Mikroskopscheibe, Kleinstadt (Dunedin), Laborbank (Röhrchen, Ausdruck), Augenhintergrund | H.01–H.03, H.13–H.14, 1.13, 2.09 | c01 S1, c02 S2, c05 S5 |
| **B2** | c07–c11 | 3.01–4.39 + C4, C3 (94 Zeilen) | 4:30–10:14 | Rost → Zelle als Lesesaal mit dem Buch, Mäuse, Kyoto/Schalter, Leitbild-Anker 2, Halle der Maschinen (Tablette, Schleife), zurück zum Spiegel | 3.13, 3.47, 4.12, 4.21 | c07 S7 |
| **B3** | c12–c16 | 5.01–S.33 + C6, C14 + END (111 Zeilen) | 10:14–17:29 | Morgen: Körperkarte, Thymus, Winter, Koffer, Spiegel-Liste, 70 auf der Treppe, Arzttermin; Nacht: Vertrauen, Kaeberlein, neun Messwerte; Morgen: Hände, Spiegel 60 → 30, Buch, Leitbild-Anker 3 + Endbild | 5.16, 5.23, 6.16, S.04, S.21, S.25 | – (nutzt Badezimmer, Ausdruck, Buch, Leitbild aus dem Kit) |

Reihenfolge: **B1 zuerst mit dem Hook** (c01–c03): Hook bauen → 5-Sekunden-Test → Motion-Kritiker ≥ 8 (max. 3 Runden). Steht der Hook,
laufen B2 und B3 (höchstens zwei Builder gleichzeitig; B1 macht danach c04–c06 weiter, wenn ein Platz frei ist). Builder: Opus 5.6,
maximales Denken, höchstens ~40 Shots je Builder (ein Shot trägt meist 2–4 Zeilen).

## Regeln für jeden Builder (vor der ersten Zeile Code)

1. Die vier Skills komplett lesen: `regeln/skills/scenario-motion`, `motion-director-gates`, `fluid-motion-design`,
   `world-class-motion-design`; dazu REGELN §9 und §13 und `docs/MOTION.md`.
2. Nur `lib/f117_kit.mjs` importieren (`import * as K from '../lib/f117_kit.mjs'`). Fehlt ein Baustein, der in mehr als einem Chunk
   vorkommt: ins Kit (mit Kommentar), sonst lokal in der Szene. Kit-Änderungen nie still umbauen – andere Chunks hängen daran.
3. Shot-Form: `{ id, pre, draw(ctx, t, s), out }` (siehe Kopf von `film.mjs`). Anker nur `s.r(id)`, `s.e(id)`, `s.w('phrase')`;
   Werbepausen-Shots `pre: (R, T) => R[id] - T.MR(i)` (in den Stubs schon so). `globalAlpha` immer multiplizieren, nie setzen;
   nie `setTransform` in einem Shot (die Träger transformieren den ganzen Shot).
4. Eine Welt pro Kapitel, Kamerafahrten statt Schnitte, max. 1–2 bewegte Elemente; harte Schnitte nur an den Werbepausen und Clips;
   Clips nur per Portal rein / Pull raus (keine Blende), Rechteck des Pulls in `scenes/clips117.mjs` setzt der Builder des Shots danach.
5. Schrift: Satz-Echo links (x 110–760), Grundlinien y ≤ 820, Band y > 860 bleibt frei (Untertitel). Keine Uhren (`K.dial` wirft),
   kein Rot, keine Kapsel, keine Helix, keine Gesichter. Rückwärts-Geste „R“ nur an den markierten Zeilen.
6. Kopfkommentar der Szene aktuell halten (Shots, Träger, Wow, Status). Den Quellen-Tag in `scenes/hud.mjs` nur zeilenweise verschieben.
7. Gate je Station: Kontaktbogen → 5-Sekunden-Test → Motion-Kritiker ≥ 8 → `tools/smooth.py`, `tools/seam.mjs`, `tools/calm.py` →
   Eintrag in `docs/motion-kritik.md`. Gesamtrender erst, wenn alle 16 Chunks „Motion-Kritik ✓ – frei zum Render“ haben und `film.mjs`
   **0 storyboard stub shots** meldet.

## Stand Master (24.12.2026)

- Echte Clips C7, C3, C14 eingesetzt (Wortlaut aus dem Ton, `audio/README.md`), C6 auf „…optimized individual.“ gekürzt (C7 + C6 aus
  derselben Quelle = 20,0 s), C4 Bild-In 0,4 s später (Fremdschnitt Maus → Sprecher). Stimm-Platten C7 (c06) / C6 (c13) zeigen jedes Wort
  auf seiner gesprochenen Zeit (`clips_cfg.json` `word_t`), größere Schrift (74 px) für die kürzeren Zitate.
- Mid-Roll 1 hinter 2.09: c05 P3 startet auf dem MR-Schnitt (Ausdruck an derselben Stelle), c04 → c05 läuft als 0,7-s-Überblendung auf
  derselben Cyan-Linie; die Stadt wird nach dem Absinken nicht mehr gezeichnet (sonst schien der Raum durch die Überblendung).
- Clip-Enden: `tools/clipframes.py` zieht 1,2 s Bild über den Out-Punkt, damit das Material beim Pull weiterläuft statt 0,3 s zu stehen.
- Master, Prüfungen und Zeiten: `/mnt/project-files/scenario/film-117-aging/final/` (zeiten.md), Render siehe `tools/shards.sh` + `tools/final.sh`.

## Was die Builder noch brauchten (Stand 23.12., erledigt 24.12.: siehe „Stand Master“)

- **Echte Clip-Schnitte C7, C3, C14** (Jakobs Rechner; heute stille Platzhalter): danach Ton-Agent `audio/rerun.sh`, Bild
  `python3 tools/shots117.py` und `python3 tools/clipframes.py` (Frames nach `/tmp/claude-0/f117/clipframes/<id>/`). C4 und C6 sind
  geschnitten: `tools/clipframes.py` einmal laufen lassen, sonst zeigen auch sie die Zitat-Platte.
- **C14 Wortlaut prüfen** (er sagt „eight tests“, nennt neun Zahlen – der Ton-Agent prüft am Schnitt; die neun Werte 43 · 45 · 48 · 56 ·
  57 · 57 · 60 · 61 · 61 auf dem Bild bleiben so). C4: Sprecher unbestätigt → Bauchbinde ohne Namen.
- Die Leitbild-Plate liegt nur in `/tmp` (wird bei Bedarf neu erzeugt, ~25 s, braucht das Thumbnail unter `/mnt/project-files/…`).
- Referenz-Shots sind Startpunkte, nicht fertig: die offenen Punkte stehen in `docs/MOTION.md` unter „Selbstkritik der Referenz-Shots“.
