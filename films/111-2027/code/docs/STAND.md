# Film 111 · Stand des Baus

Stand 27.12.2026, 06:05 Wien. Text, Stimme, Clips, Musik und Untertitel sind fertig (1.055,7 s). **Alle sieben Teile des Bilds stehen.** Alle Teile sind einmal kritisiert, und alle Muss-Punkte daraus sind behoben. Jetzt läuft die zweite Benotung mit neuen Kritikern (Konto B, Branch `claude/project-thread-ib2j2q`). Wer weiterbaut, steht in `films/belegung/111.json` auf main.

| Teil | Sekunden | Datei | Gebaut | Kritik | Geräusche |
|---|---|---|---|---|---|
| Hook | 0,6 bis 61,0 | `scenes/hook.mjs` | ja | Runde 2: 8, danach ausgebessert | `audio/sfx/hook.json` fertig |
| Station 1 | 61,0 bis 221,0 | `scenes/s1.mjs` | ja | 7,5, danach alle Muss-Punkte ausgebessert | `audio/sfx/s1.json` fertig |
| Station 2 | 221,0 bis 382,85 | `scenes/s2.mjs` | ja | 6,5, danach alle Muss-Punkte ausgebessert | `audio/sfx/s2.json` fertig, an die ausgebesserten Bilder angepasst |
| Station 3 | 382,85 bis 580,49 | `scenes/s3.mjs` | ja | 7, danach alle Muss-Punkte ausgebessert | `audio/sfx/s3.json` fertig |
| Station 4 | 580,49 bis 770,34 | `scenes/s4.mjs` | ja | 7,5, danach alle Muss-Punkte ausgebessert | `audio/sfx/s4.json` fertig |
| Station 5 | 770,34 bis 914,71 | `scenes/s5.mjs` | ja | 7,5, danach alle Muss-Punkte ausgebessert | `audio/sfx/s5.json` fertig |
| Schluss | 914,71 bis 1.055,7 | `scenes/s6.mjs` | ja | 7,5, danach alle Muss-Punkte ausgebessert | `audio/sfx/s6.json` fertig |

## Reihenfolge ab hier
1. ✓ Kritik mit Ausbesserung an Station 2 und 4, jede geänderte Stelle angesehen.
2. ✓ Abweichungen in `pictures.tsv`, `shots.md` und `MOTION.md` nachgetragen, neue Motive in `films/MOTIVE.md`, Lehren in `BAUBRIEF.md`.
3. ✓ Station 5 und Schluss gebaut, kritisiert, ausgebessert und jede geänderte Stelle angesehen.
4. **Läuft:** Neue Kritiker benoten alle Teile noch einmal (`auftraege/zweite-benotung.md`, in den Paaren Station 2 und 4, 3 und 5, 1 und Schluss, der Hook hat seine 8). Frei ab 8 ohne offenen Muss-Punkt, Zeile „Motion-Kritik ✓ – frei zum Render“ in `motion-kritik.md`.
5. Geräusche: alle sieben Listen sind geschrieben (1.732 Klänge), Probe-Mischung mit −14,0 LUFS und −1,4 dBTP in Ordnung. Verschiebt die zweite Benotung noch Bilder, danach `sfx/moments.py` laufen lassen, die Listen nachziehen, `sfx/all.py` und `audio/mix.py` neu.
6. main holen, Modell-Sperre für Film und Bausatz (siehe unten), Endrender auf den GitHub-Rechnern, Vergleich mit der Vorschau, `bausatz/master.py`, drei Standbilder mit Untertiteln ansehen.
7. Upload, Studio-Schritte, Archiv.

## Bekannte Schwächen für die zweite Benotung
**Station 2:** 2.13, 2.28 und 2.34 sind sehr kurz. STARS in 2.43 steht nur rund 0,85 s ganz frei vor der Werbung. Zeichenzeit der neuen Übergänge nicht gemessen, dort werden kurz zwei Welten zugleich gezeichnet. Bei 229,8 s ein Bild lang ein schmaler Bandstreifen.
**Station 4:** 4.07 und 4.49 stehen nur 1,5 und 1,2 s. 4.45 bis 4.48 liegen bei Helligkeit 105. „+ 1 DAY“ steht fünfmal, das sind die fünf Hände.
**Noch im Faktencheck mitzulesen, weil es als Schrift neu ist:** BY JUNE 28 (2.04, 2.18), 9 DAYS LATER (2.23), WITH IT / WITHOUT IT und AFTER HALF A YEAR: NO DIFFERENCE (2.29, 2.30), RUNNING THE FDA, APRIL 2026 (2.35), 45% DEAD TIME · MARTY MAKARY'S FIGURE (2.37).

## Anschluss 4.51 → 5.01
Letztes Bild von 4.51 (770,30 s, volle Größe): Schatten des Babys x 850 bis 1055, y 465 bis 600, Kopf um (1025, 555) mit Radius 32, kleine Hand (950, 480), Kyles Fingerspitze (925, 475), Bettwanne x 830 bis 1080, y 595 bis 680, warmes rundes Licht um (950, 540). 5.01 beginnt nach der Werbung mit dem Bündel an derselben Stelle.

## Übergabe 5.37 → S.01 und Abspann
Letztes Bild von 5.37 und erstes Bild von S.01 haben denselben Lichtkegel: Strahl von oben aus (960, 90), dort rund 110 px breit, Lichtfleck unten um (960, 800) mit den Halbachsen 430 × 120. Im Abspann (1.040,67 bis 1.055,67 s) bleiben links x 100 bis 740 und rechts x 1180 bis 1820, beide y 170 bis 530, nur ruhiger Nachthimmel für die Karten von YouTube, dazu ein Kreis von rund 150 px um (960, 150).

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
- Beschreibung und Schlagwörter in `verpackung/` stammen aus einer früheren Fassung und müssen an den Text v7 angepasst werden (Kapitel aus `audio/timing.json`, Clips aus `audio/clips.json`, Quellen aus `skript/ampelseite-v7.md`).
- Werbung von Hand (Minuten:Sekunden:Bilder): 3:41:00, 6:22:26, 9:40:15, 12:50:10, 15:14:21. Der Abspann beginnt bei 17:20,7.
- Vorher frisch prüfen: FDA-Entscheidung zum Impfstoff, Gesetzentwurf in Delaware, Termin des Fusionsofens, neue Messung von METR, Zahl der Maschinen bei NEC. Die Zeitangaben im Text („this winter“, „just before Christmas“, „next Christmas“) passen bis Anfang Jänner.
