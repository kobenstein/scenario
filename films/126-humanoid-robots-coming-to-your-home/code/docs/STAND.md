# Film 126 · Stand zum Fortsetzen

**1. Jänner 2027, 12:15 Wien: BILD UND TON FERTIG, Endrender 3 läuft.** Alle Bilder und Töne stehen. Die Schlusskritik über den ganzen Film ist durch (jeder Teil frei, 8,5 bis 9 nach dem Ausbessern), ein Testzuschauer gab Bindung 8, Staunen 9, Neuheit 8, seine Wünsche sind in 17 Bildern umgesetzt. Ein letzter Kritiker hat diese Bilder mit 8,8 benotet, nach seinen Ausbesserungen 9,0, frei. Es fehlen: der Master mit Untertiteln aus Endrender 3, Upload, Einplanen, Studio. Termin: **Mo 4. Jänner 2027, 17:00 Wien** (Koordinator 31.12. abends: am 5.1. steht schon #129 von Konto B. Jakob weiß davon und kann einen anderen Tag sagen. Direkt vor dem Einplanen per API prüfen, ob der Termin frei ist). Ziel für den Upload: spätestens Sa 2.1. abends. Der Film gehört Konto A, Branch `claude/project-thread-2yv8ye`.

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
- **Mischung, Untertitel und Geräusche** für den ganzen Film (218 Geräusche, −14,0 LUFS, gemessen, nicht gehört). Ein Aufruf in `audio/README.md`.
- **Feinschliff vom 1.1.:** 13 Stellen neu gezeichnet (1.27, 2.19 bis 2.21, 2.35, 2.54, 2.58, 3.16, 4.37 bis 4.39, 4.68, 5.17 bis 5.19, 5.30, 5.40, 5.42/5.43, 5.47/5.48), dazu Kleinigkeiten in 1.64, 3.18, 3.31 und 5.56.
- **Faktenblick vom 1.1.** (`skript/faktencheck.md`, letzter Abschnitt): kein Satz muss geändert werden.

## Bau
| Teil | Zeilen | Zeit im Film | Stand |
|---|---|---|---|
| hook, hook2 | H.01 bis H.23 | 0:00 bis 1:02 | **frei**, Schlusskritik 9 |
| s1a | 1.01 bis 1.34 | 1:02 bis 2:31 | **frei**, Schlusskritik 8,5 |
| s1b | 1.35 bis 1.68 | 2:31 bis 4:34 | **frei**, Schlusskritik 9 |
| s2a | 2.01 bis 2.28 | 4:34 bis 6:17 | **frei**, Schlusskritik 8,5 |
| s2b | 2.29 bis 2.69 | 6:17 bis 8:05 | **frei**, Schlusskritik 8,5 |
| s3 | 3.01 bis 3.48 | 8:05 bis 10:11 | **frei**, Schlusskritik 8,5 |
| s4a | 4.01 bis 4.47 | 10:11 bis 12:33 | **frei**, Schlusskritik 9 |
| s4b | 4.48 bis 4.82 | 12:33 bis 14:37 | **frei**, Schlusskritik 8,5 |
| s5a | 5.01 bis 5.29 | 14:37 bis 16:00 | **frei**, Schlusskritik 8,5 |
| s5b | 5.30 bis 5.61 und Endbild | 16:00 bis 17:41 | **frei**, Schlusskritik 8,5 |
| Ton | Geräusche, Mischung, Untertitel | ganzer Film | fertig. Nach jeder Änderung am Bild die Geräusche dieser Stelle gegen das Bild prüfen |
| alles | Schlusskritik über den ganzen Film in 1080p | 0:00 bis 17:41 | fertig. Danach 17 Bilder nach dem Testzuschauer neu (Liste in `motion-kritik.md`), auch sie sind geprüft (8,8, danach 9,0) |

Höchstens drei Bau-Agenten zugleich und höchstens sechs Agenten insgesamt (mit acht startete die Umgebung dreimal neu), jeder Teil mit eigener Kritik (frei ab 8 ohne offenen Muss-Punkt, höchstens drei Runden). Die Noten stehen in `motion-kritik.md`, die Berichte in `kritik/`. Kritiker öffnen beides erst, wenn ihre eigenen Noten stehen.

**So geht es weiter, wenn hier jemand neu einsteigt:** Kritiker arbeiten in Kopien unter `/tmp/claude-0/f126/kritik/<teil>-r<runde>/` und geben ein Diff ab, das in `code/` eingespielt wird (`patch -p1`, vorher `--dry-run`). Bauer schreiben direkt in `scenes/` und `lib/`. Was sie an Bausteinen und Fallen gefunden haben, steht in `FIGUREN.md`, Abschnitte F, G und H.

## Danach
1. Endrender 3 (Notiz in `render-job.json`) auf den GitHub-Rechnern holen: `CLIP_FRAMES=… node tools/cloud_render.mjs fetch <code-Ordner> <aus.mp4>`, darüber `bausatz/pruefen.py`. Solange geholt wird, nichts auf den Branch hochladen.
2. Ändert sich danach noch ein Bild: Notiz in `render-job.json` ändern, hochladen, noch einmal holen. Immer den ganzen Film neu rendern, nicht nur Strecken.
3. `bausatz/master.py film.mp4 ton.m4a untertitel.ass master.mp4 --worte audio/timing.json`, Lautheit messen, drei Bilder mit Untertiteln und beide Bilder an jeder Werbepause ansehen.
4. Privat hochladen, Urheberrechts-Prüfung, einplanen, Studio-Schritte, Master sichern, Archiv. Der Vergleich mit den letzten zehn Filmen steht in `verpackung/letzte-zehn.md`.

**Google Drive ist voll** (31.12.: 73 von 60 GB belegt, über 75 GB wird das Konto schreibgeschützt). Den Master nicht nach Drive laden, bis Jakob den Speicher erweitert hat, sondern auf dem MacBook ablegen, nie nur in `/tmp`.

Werbepausen in Studio-Zeit: 2:31:03 · 4:34:17 · 8:05:07 · 10:11:18 · 13:07:12 (Minuten:Sekunden:Bilder, genau auf dem Bildschnitt, davor ist es still. Vor dem Einstellen beide Bilder im fertigen Film ansehen).

## Kurz vor dem Release neu prüfen
Neo (Auslieferung), Tau (Einladung, Preis), Roborock, UBTECH U1, ISO 13482, Samsung (Pressetermin 5.1., 4:00 Wien) und LG (Pressetermin 5.1., 17:00 Wien): Beide liegen jetzt **nach** dem Erscheinen am 4.1., 17:00. Der Film darf also nichts als gezeigt hinstellen, was erst dort kommt. Danach einmal nachsehen, ob ein Satz im Film überholt ist, und das im angepinnten Kommentar oder in der Beschreibung ergänzen. `lgnewsroom.com` nie verlinken.

## Wo was liegt
- Planquellen und Werkzeuge: `/mnt/project-files/scenario/film-126-home-robots/plan/` (`v8/`, `remap.py`, `merge.py`, `motion.py`, `motion-head.md`).
- Clips, Stimme (`stimme/v8-final/`), Vorschauen: `/mnt/project-files/scenario/film-126-home-robots/{clips,stimme,bau}/`. Einzelbilder der Clips machen `code/audio/clip_frames.sh`, `clip_handles.py` und `frame_c3.mjs` neu, in dieser Reihenfolge (`audio/README.md`).
