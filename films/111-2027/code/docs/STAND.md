# Film 111 · Stand des Baus

Stand 29.12.2026, 18:30 Wien. **ONLINE seit Mo 28.12.2026, 17:00 Wien: `peieDTZ0MlU`** (Lino, 27.12. auf der Karte: „Ja, so einplanen“). Am Release-Tag nachgesehen: öffentlich, Beschreibung gleich wie `verpackung/beschreibung.txt`, Untertitel da, Werbung an, Thumbnail-Test läuft („Wird ausgeführt“), Kurs-Kommentar um 17:04 Uhr gesetzt und angepinnt, Filmtabelle auf „online“. Alle Studio-Schritte stehen in `verpackung/studio-auftrag.md`, das Original liegt in Drive („#111 …/1 Film“, Prüfsumme gleich). **Offen:** die Kopie auf „Jakob - 6A“ (hängt am iMac) und die Messpunkte (Aufrufe und Haltekurve nach 7 Tagen, Ergebnis des Thumbnail-Tests). Nach 24 Stunden: 12.255 Aufrufe, Klickrate 7,4 %, alle Zahlen und die Kritik der Zuschauer in `verpackung/nach-dem-start.md`. Bis der Test endet, Titel und Thumbnail nicht ändern. Text, Stimme, Clips, Musik und Untertitel sind fertig (1.055,7 s). **Alle sieben Teile sind abgenommen:** Jeder hat bei einem neuen Kritiker mindestens eine 8, kein Muss-Punkt ist offen („Motion-Kritik ✓ – frei zum Render“ in `motion-kritik.md`). Nahtprobe: 103 Nähte, alle gleich (drei ausgebessert). Modell-Sperre für Film und Bausatz: FREI, Nachweise eingecheckt. Der Endrender ist fertig (GitHub-Lauf 52073674151, 31.670 Bilder), der Master auch: 17:36, Untertitel eingebrannt, −14,0 LUFS, Spitze −1,1 dBTP. Vergleich mit der Vorschau: keine Blitze, sieben harte Schnitte, alle Abweichungen sind die gewollten letzten Ausbesserungen. Der fertige Film liegt in Teilen im Projektordner von Konto B (`film-111/master/`, mit Anleitung), Mischung und Untertitel in good-takeoff-intern (`uebergabe/111/`). Die Belegung ist nach dem Release gelöscht.

| Teil | Sekunden | Datei | Erste Note | Zweite Note | Geräusche |
|---|---|---|---|---|---|
| Hook | 0,6 bis 61,0 | `scenes/hook.mjs` | 6 | **8** | `audio/sfx/hook.json` |
| Station 1 | 61,0 bis 221,0 | `scenes/s1.mjs` | 7,5 | **8,5** | `audio/sfx/s1.json` |
| Station 2 | 221,0 bis 382,85 | `scenes/s2.mjs` | 6,5 | **8** | `audio/sfx/s2.json` |
| Station 3 | 382,85 bis 580,49 | `scenes/s3.mjs` | 7 | **8,5** | `audio/sfx/s3.json` |
| Station 4 | 580,49 bis 770,34 | `scenes/s4.mjs` | 7,5 | **8** | `audio/sfx/s4.json` |
| Station 5 | 770,34 bis 914,71 | `scenes/s5.mjs` | 7,5 | **8** | `audio/sfx/s5.json` |
| Schluss | 914,71 bis 1.055,7 | `scenes/s6.mjs` | 7,5 | **8,5** | `audio/sfx/s6.json` |

## Reihenfolge ab hier
1. ✓ Kritik mit Ausbesserung an Station 2 und 4, jede geänderte Stelle angesehen.
2. ✓ Abweichungen in `pictures.tsv`, `shots.md` und `MOTION.md` nachgetragen, neue Motive in `films/MOTIVE.md`, Lehren in `BAUBRIEF.md`.
3. ✓ Station 5 und Schluss gebaut, kritisiert, ausgebessert und jede geänderte Stelle angesehen.
4. ✓ Neue Kritiker haben alle Teile noch einmal benotet, alle Teile bei 8 oder 8,5, ihre Muss-Punkte sind behoben und jede geänderte Stelle ist angesehen.
5. ✓ Geräusche: alle sieben Listen (1.732 Klänge) an die letzten Bildänderungen angepasst, Mischung neu gerechnet. Texte im Bild gegen beide Faktenprüfungen verglichen, eine Stelle berichtigt (5.02: A WRONG LETTER, es sind zwei).
6. ✓ main geholt, Modell-Sperre für Film und Bausatz (siehe unten), Endrender auf den GitHub-Rechnern, Vergleich mit der Vorschau, `bausatz/master.py`, Standbilder mit Untertiteln angesehen. AAC hob eine einzige Stelle (13:53,9) auf −0,4 dBTP, `audio/mix.py` senkt solche Stellen jetzt von selbst ab.
7. ✓ Upload, Termin, alle Studio-Schritte, die Zeile in der Filmtabelle und das Original in Drive.
8. ✓ Release am 28.12., 17:00 Uhr: Kurs-Kommentar angepinnt, Kontrolle, Filmtabelle und Archiv. Offen: Kopie auf „Jakob - 6A“ und die Messpunkte.

## Anschluss 4.51 → 5.01
Letztes Bild von 4.51 (770,30 s, volle Größe): Schatten des Babys x 850 bis 1055, y 465 bis 600, Kopf um (1025, 555) mit Radius 32, kleine Hand (950, 480), Kyles Fingerspitze (925, 475), Bettwanne x 830 bis 1080, y 595 bis 680, warmes rundes Licht um (950, 540). 5.01 beginnt nach der Werbung mit dem Bündel an derselben Stelle.

## Übergabe 5.37 → S.01 und Abspann
Letztes Bild von 5.37 und erstes Bild von S.01 haben denselben Lichtkegel: Strahl von oben aus (960, 90), dort rund 110 px breit, Lichtfleck unten um (960, 800) mit den Halbachsen 430 × 120. Im Abspann (1.040,67 bis 1.055,67 s) bleiben links x 100 bis 740 und rechts x 1180 bis 1820, beide y 170 bis 530, nur ruhiger Nachthimmel für die Karten von YouTube, dazu der runde Abo-Knopf. Geplant war er um (960, 180). Studio lässt ihn so hoch nicht zu, er sitzt jetzt um (961, 289): Dahinter liegt Himmel, am Ende der obere Teil der Sonne.

## Einrichten auf einem anderen Rechner
Alle Befehle und Aufträge rechnen mit diesen Orten: Repo in `/home/user/scenario`, Arbeitsordner `/tmp/claude-0/f111v7/` mit `audio/`, `clips/` und `frames/`, Hilfswerkzeuge in `/tmp/claude-0/` (`t/`, `r2/`, `blick/`, `s4/werkzeug/`, `listen/`). Ton, Musik, Clips und Hilfswerkzeuge liegen im gesicherten Arbeitsstand, nicht in diesem Repo.

0. **Bausatz:** einmal `npm ci --prefix bausatz` im Repo.
1. **Bilder der Clips** (ohne sie bleiben die Clip-Plätze schwarz, geprüft: gibt genau dieselben Bilder):
   ```
   for x in "C2 0.76 8.20" "C3 6.80 14.40" "C4 3.80 8.35" "C6 4.36 9.23" "C7 7.28 17.03" "C8 10.47 18.9"; do set -- $x; mkdir -p /tmp/claude-0/f111v7/frames/$1; ffmpeg -v error -y -ss $2 -to $3 -i /tmp/claude-0/f111v7/clips/$1.mp4 -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -q:v 2 /tmp/claude-0/f111v7/frames/$1/f%05d.jpg </dev/null; done
   ```
   C1 hat kein Bild, nur Ton. Danach bei jedem Zeichenbefehl `CLIP_FRAMES=/tmp/claude-0/f111v7/frames` davorsetzen.
2. **Stimme:** `python3 audio/timeline.py /tmp/claude-0/f111v7/audio` baut `vo_only.wav` und `vo_master.wav` aus den Aufnahmen in `dl/` und `clipwav/`. `timing.json` darf sich dabei nicht ändern (`git diff` muss leer bleiben).
3. **Vorschauen** von Station 2 und 4 frisch rendern, weil die alten nur auf dem ersten Rechner liegen: `CLIP_FRAMES=… CHUNKS=s2 node --expose-gc ../../../bausatz/render.mjs --out s2.mp4 --scale .5 --jobs 3 --from 221 --to 382.85`, für Station 4 `CHUNKS=s4` von 580.49 bis 770.34. In Stücken von höchstens 60 s, `t/join.py` setzt sie zusammen. `r2/material.sh` macht daraus Bögen, jeden Übergang Bild für Bild und die Messwerte.
4. **Aufträge für Agenten:** `auftraege/bau-station.md` und `auftraege/kritik-station.md`. Dazu kommt jeweils nur der Teil, der für die Station gilt: Zeiten, Dateien, fertige Teile aus `lib/`, Wow-Momente aus MOTION.md, Pfade zum Material.

## Modell-Sperre
Der Nachweis vom 26.12. deckt alle 207 Dateien des Bilds und den Bausatz (21 Dateien) ab. Unveränderter Code gilt damit überall als frei, auch ohne das Protokoll der ersten Sitzung (geprüft). Was neu dazukommt oder sich ändert, belegt die Sitzung, die es schreibt. Die Kritik darf fertige Dateien also ändern, braucht danach aber einen neuen Lauf.
Protokollseiten sparsam holen: Ein Aufruf von `list_events` mit `kinds: ["keep_alive"]` und `limit: 97` nennt nur die nächste Grenze, derselbe Aufruf ohne `kinds` und mit `limit: 100` legt die volle Seite ab. So braucht jede Seite nur eine Runde, und benachbarte Seiten überlappen um drei Ereignisse.

## Bausatz
Er ist auf diesem Branch erweitert: `moments` in `createFilm` (so viele Augenblicke mischt die Bewegungsunschärfe, dieser Film nimmt elf), Speichergrenzen, `pruefen.mjs`, `streifen.py`, gleitende Schrift (`typeGlides`) und der eigene Weg aus einem Clip (`fromClip`). Der Film braucht diese Fassung. Auf main kommt sie als eigener Pull Request samt `bausatz/modell-nachweis.json`, danach läuft die Sperre in jedem anderen Film im Bau einmal neu.

## Für den Upload
- Titel: „AI Insiders: 2027 Will Feel Like 10 Years“. Thumbnails sind freigegeben: A „AI IN 2027: 10X FASTER“ hochladen, B „WILDEST AI YEAR“ und C „2027 WILL BE CRAZY“ in Test & Compare (`verpackung/thumbs/`).
- Auftrag vom 24.12.: durchbauen ohne weitere Abnahme und in den nächsten freien Termin um 17:00 Wien einplanen, nicht direkt neben #126. Den fertigen Film trotzdem in den Feedbackraum legen und den Termin melden. Lieber einen Tag später als schwächer.
- Beschreibung, Kapitel und Schlagwörter sind am 27.12. auf den Text v7 umgeschrieben (`verpackung/beschreibung.py` rechnet die Kapitel aus `audio/timing.json` und prüft Länge und Suchbegriff). Hochgeladen mit `code/tools/upload111.py`, was in YouTube Studio gesetzt ist, steht in `verpackung/studio-auftrag.md`.
- Werbung von Hand (Minuten:Sekunden:Bilder): 3:41:00, 6:22:26, 9:40:15, 12:50:11, 15:14:22. Der Abspann beginnt bei 17:20,7.
- Fakten am 27.12. frisch geprüft, alles stimmt noch (`verpackung/faktenstand.md`). „This winter“ und „just before Christmas“ passen bis Anfang Jänner.
- Der Feedbackraum gehört zu Konto A und ist von Konto B aus nicht erreichbar (27.12. versucht: „not found“). Der fertige Film liegt darum für Lino im Projektordner von Konto B, in den Feedbackraum muss ihn Konto A legen.
