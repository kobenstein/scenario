# Film 126 · Stand zum Fortsetzen

**31. Dezember 2026, 20:15 Wien: IM BAU, der ganze Film steht in einer ersten Fassung.** #120 und #131 sind eingeplant, der Koordinator hat um 04:06 das Startzeichen gegeben. Termin fest: **Di 5. Jänner 2027, 17:00 Wien**. Der Film gehört Konto A, Branch `claude/project-thread-2yv8ye`.

Lesen in dieser Reihenfolge: diese Seite, `BAUBRIEF.md`, `FIGUREN.md`, `MOTION.md`, `shots.md`. Was jeder Agent zusätzlich bekommt: `AUFTRAG-BAU.md`, `AUFTRAG-KRITIK.md`. Agenten immer mit `model: "opus"`: Animation mit `effort: "high"`, Skript und Kritik mit `effort: "max"`. Im Bericht die Modell-ID nennen lassen.

## Fertig
- **Skript Fassung 8** (`skript/vo-v8.txt`), geprüft. Faktencheck in `skript/faktencheck.md`.
- **Stimme und Zeitachse** auf Fassung 8: 17:41 (1061,0 s mit Endbild), 2874 Wörter, 7 Clips, 27 Aufnahmen, alle amerikanisch. `audio/timing.json`, `slots.json`, `segments.json`.
- **Bildliste und Bewegungsplan** auf Fassung 8: 351 Zeilen, 190 gezeichnete Bilder, im Mittel 5,1 s, 196 Übergänge, 5 Werbepausen.
- **Thumbnails und Titel** (`verpackung/titel.md`), von Jakob am 30.12. freigegeben. A HUMAN INSIDE mit „Humanoid Robots Coming to Your Home in 2027“ kommt beim Upload.
- **Studio-Schritte** nach dem Upload: von Jakob am 30.12. per Karte freigegeben.
- **Feste Figuren, Räume, Hände** (`code/lib/`), Anleitung in `FIGUREN.md`.
- **Musik:** neun Stücke, `audio/music/prompts.json` (Briefe, Längen, Einsatzzeilen). Die Tondateien liegen unter `/mnt/project-files/scenario/film-126-home-robots/musik/`, geprüft auf Stimmen (gemessen, nicht gehört).
- **Alle Stationen und das Endbild** gebaut (siehe Tabelle).
- **Mischung und Untertitel** für den ganzen Film, Geräusche bis 4.47. Ein Aufruf in `audio/README.md`.

## Bau
| Teil | Zeilen | Zeit im Film | Stand |
|---|---|---|---|
| hook, hook2 | H.01 bis H.23 | 0:00 bis 1:02 | **frei.** Runde 3: 7,5, einziger Abzug (falscher Name unter der Reporterin) behoben |
| s1a | 1.01 bis 1.34 | 1:02 bis 2:31 | Runde 1: 6, eingebaut. Runde 2 läuft |
| s1b | 1.35 bis 1.68 | 2:31 bis 4:34 | Runde 1: 7, eingebaut. Runde 2 läuft |
| s2a | 2.01 bis 2.28 | 4:34 bis 6:17 | Runde 1: 7, eingebaut. Runde 2 läuft |
| s2b | 2.29 bis 2.69 | 6:17 bis 8:05 | Runde 1: 7,5, eingebaut. Runde 2 offen |
| s3 | 3.01 bis 3.48 | 8:05 bis 10:11 | Runde 1: 7,5, eingebaut. Runde 2 offen |
| s4a | 4.01 bis 4.47 | 10:11 bis 12:33 | Runde 1: 7, eingebaut. Runde 2 offen |
| s4b | 4.48 bis 4.82 | 12:33 bis 14:37 | gebaut, Runde 1 läuft |
| s5a | 5.01 bis 5.29 | 14:37 bis 16:00 | gebaut, Runde 1 läuft |
| s5b | 5.30 bis 5.61 und Endbild | 16:00 bis 17:41 | gebaut, Runde 1 läuft |
| Ton | Geräusche, Mischung, Untertitel | ganzer Film | Mischung und Untertitel fertig. Geräusche für 4b, 5a, 5b fehlen, die für 2b, 3, 4a noch einmal gegen die ausgebesserten Bilder prüfen |

Höchstens drei Bau-Agenten zugleich und höchstens sechs Agenten insgesamt (mit acht startete die Umgebung dreimal neu), jeder Teil mit eigener Kritik (frei ab 8 ohne offenen Muss-Punkt, höchstens drei Runden). Die Noten stehen in `motion-kritik.md`, die Berichte in `kritik/`. Kritiker öffnen beides erst, wenn ihre eigenen Noten stehen.

**So geht es weiter, wenn hier jemand neu einsteigt:** Kritiker arbeiten in Kopien unter `/tmp/claude-0/f126/kritik/<teil>-r<runde>/` und geben ein Diff ab, das in `code/` eingespielt wird (`patch -p1`, vorher `--dry-run`). Bauer schreiben direkt in `scenes/` und `lib/`. Was sie an Bausteinen und Fallen gefunden haben, steht in `FIGUREN.md`, Abschnitte F, G und H.

## Danach
Einmal `blitz.py` über den ganzen Film, Renderzeit je Bild messen, dann 1080p auf den GitHub-Rechnern (`bausatz/README.md`), Vergleich mit den letzten zehn Filmen (REGELN §16.8), privat hochladen, Urheberrechts-Prüfung, einplanen, Studio-Schritte, Master sichern, Archiv.

**Google Drive ist voll** (31.12.: 73 von 60 GB belegt, über 75 GB wird das Konto schreibgeschützt). Den Master nicht nach Drive laden, bis Jakob den Speicher erweitert hat, sondern auf dem MacBook ablegen, nie nur in `/tmp`.

Werbepausen in Studio-Zeit: 2:31:03 · 4:34:17 · 8:05:07 · 10:11:18 · 13:07:12 (Minuten:Sekunden:Bilder, genau auf dem Bildschnitt, davor ist es still. Vor dem Einstellen beide Bilder im fertigen Film ansehen).

## Kurz vor dem Release neu prüfen
Neo (Auslieferung), Tau (Einladung, Preis), Roborock, UBTECH U1, ISO 13482, Samsung (Pressetermin 5.1., 4:00 Wien) und **LG: Pressetermin am 5.1. um 17:00 Wien, genau zur Sendezeit.** `lgnewsroom.com` nie verlinken.

## Wo was liegt
- Planquellen und Werkzeuge: `/mnt/project-files/scenario/film-126-home-robots/plan/` (`v8/`, `remap.py`, `merge.py`, `motion.py`, `motion-head.md`).
- Clips, Stimme (`stimme/v8-final/`), Vorschauen: `/mnt/project-files/scenario/film-126-home-robots/{clips,stimme,bau}/`. Einzelbilder der Clips macht `code/audio/clip_frames.sh` neu.
