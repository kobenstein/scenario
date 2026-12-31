# Ton-Auftrag für Film #126 (31.12.)

Du machst Geräusche, Musikmischung und Untertitel für den Film „Humanoid Robots Coming to Your Home in 2027“ (YouTube-Kanal The Good Takeoff). Film-Ordner: `/home/user/scenario/films/126-humanoid-robots-coming-to-your-home` (hier „film/“), 17:41 Minuten, 1061,01 s. Du kannst nicht hören, du misst und siehst dir Spektren an. Kein Dienst im Netz, alles wird gerechnet.

## Lesen
`/home/user/scenario/regeln/REGELN.md` §14 (Ton, Untertitel, Lautheit) · `film/code/docs/MOTION.md` · `film/code/docs/shots.md` · `film/code/docs/BAUBRIEF.md` · `film/code/audio/music/prompts.json` · `film/skript/vo-v8.txt`.
**Diese Ton-Skripte darfst du übernehmen und anpassen** (Ton ist die einzige Ausnahme von der Regel „kein Code aus anderen Filmen“): `films/131-…/code/audio/mix.py`, `subs.py`, `sfx/{all,kit,level,render,synth}.py` und die Listen `sfx/*.json` als Muster; `films/120-…/code/audio/sfx/{README.md,klang.py,pruefen.py,spektro.py}` für Klänge und für die Prüfung im fertigen Ton. Pfade, Zeilen, Pegel und Texte sind alle auf diesen Film umzustellen: Nichts aus dem alten Film darf stehen bleiben.

## Material
- Stimme: `/home/user/f126/stimme/v8wav/vo_only.wav` (nur Erzähler) und `vo_master.wav` (mit den Clips). Zeiten: `film/code/data/rows.json` (Zeilen mit `id`, `start`, `dur`, `text`), `film/code/audio/timing.json` (Wörter, Clips, Werbepausen, Kanalaufrufe, Endbild; **es gibt dort kein `lines`**, nimm die Zeilen aus `rows.json`), `film/code/audio/slots.json`.
- Musik: `/home/user/f126/musik/M0.mp3` bis `M8.mp3`, Längen und Einsatzzeilen in `prompts.json`.
- Bilder: Bögen mit einem Bild alle 1,5 s und Vorschauen: Hook, 1a, 1b, 2a in `/tmp/claude-0/f126/kritik/{hook-r2,s1a-r1,s1b-r1,s2a-r1}/nachher-bogen15.jpg` und `nachher.mp4`; 2b, 3, 4a in `/tmp/claude-0/f126/{s2b,s3,s4a}/bogen.jpg` und `vorschau.mp4`. Beginn der Teile in Filmsekunden: Hook 0 · 1a 62,64 · 1b 151,08 · 2a 274,54 · 2b 377,75 · 3 485,23 · 4a 611,58. Die Teile 4b, 5a, 5b (ab 753,44) werden gerade gebaut und kommen später.
- Wann genau etwas aufschlägt, steht im Code der Szenen (`film/code/scenes/*.mjs`, `film/code/lib/<teil>_parts.mjs`) und im Vorschaubild. Für 2a stehen Zeiten in `film/code/docs/kritik/motion-s2a-r1.md`.

## Musik
- Ein Stück je Abschnitt: M0 ab H.01 · M1 1.01 · M2 1.35 · M3 2.01 · M4 2.29 · M5 3.01 · M6 4.01 · M7 4.57 · M8 5.01, jeweils bis zum nächsten.
- An den fünf Werbepausen (vor 1.35, 2.01, 3.01, 4.01, 4.57) stirbt das Stück nach dem letzten Wort in rund 1,5 s ab, kurz ist es ganz still, das neue beginnt genau mit dem neuen Bild. An den anderen Wechseln gehen sie weich ineinander.
- **Unter den sieben Clips keine Musik.** Das Stück hält davor an und läuft danach dort weiter, wo es war. So reichen M6 (161 s) und M4 (105 s). Reicht ein Stück trotzdem nicht, darf das vorige ein paar Zeilen länger laufen oder das Ende mit einem weichen Übergang verlängert werden; keine hörbare Schleife. M8 trägt bis in das Endbild und klingt dort aus.
- Pegel wie in 131: Musik 12 dB unter der Stimme, 7 dB leiser, solange gesprochen wird, nie näher als 14 dB an einem Satz.
- Fast oder ganz still, damit der Moment wirkt: H.01/H.02 (er erstarrt mitten in der Bewegung), H.09/H.10, 2.15 bis 2.17 (die zwei Klapse), 2.55 bis 2.57 (die Hand drückt nicht zurück), 3.34 (alles steht still), 4.75 (der Ball liegt da), 5.07 (das Klopfen), 5.18 und 5.22 (WHO'S THERE, WHO'S IN THERE), 5.46 (die Klapse der Mutter), 5.53 („It's me“). Lies die Sätze und ergänze, wo es passt.

## Geräusche
- Jedes gehört zu etwas, das man im selben Moment sieht, und klingt nach dessen Material: Wasser und Kachel im Bad, Stoff, Stahl, Holz, Schaum, Motoren in den Gelenken, Klingel. Sie leben in den Pausen zwischen den Sätzen, unter Sätzen treten sie zurück (mindestens 15 dB darunter, bei zarten Sätzen 22 dB). Unter Clips und genau auf den Werbeschnitten ist nichts.
- **Die Klingel ist das Zeichen des Films** (H.03, das Leitbild H.20, 5.14, 5.52, 5.57/5.58): immer dieselbe, zwei Töne, aus Messing, nah oder fern. Der **Klaps auf das Handtuch** (2.15, 2.16 und wieder 5.46) klingt beide Male genau gleich. Der **Tropfen** (H.01, H.09, 3.32/3.33) ebenso.
- Seine Bewegungen: weiche Motoren und Polster, nie metallisch oder bedrohlich. Keine Schläge, Riser, Explosionen, Whooshes aus der Dose, kein Herzklopfen, kein Ticken.
- Rund acht bis zehn Geräusche je Minute, lieber eins weglassen als eins zu viel. Ein leiser Raumton je Ort ist erlaubt.
- Eine Liste je Teil: `film/code/audio/sfx/<teil>.json` (hook, s1a, s1b, s2a, dann s2b, s3, s4a), Zeiten immer als Zeile plus Versatz, damit sie mitwandern, dazu `see`: was man im Bild sieht. 2b, 3 und 4a gehen gerade durch die Kritik, dort können sich einzelne Bilder noch ändern: Nimm Momente, die am Wort hängen.

## Untertitel
`film/code/audio/subs.py` → `subtitles.ass` und `subtitles.srt` nach REGELN §14.4: eine Zeile, höchstens 34 Zeichen, FontSize 19, Outline 1.4, MarginV 20, Zahlen als Ziffern. Kein Umbruch mitten in einer Wortgruppe: Geh alle Sätze durch und setze Umbrüche von Hand, wo es nötig ist. Während Clip C7 (308,51 bis 322,01) keine eigenen Untertitel, dort sind welche eingebrannt; in den übrigen Clips der gesprochene Wortlaut mit seinen Zeiten, soweit er in `film/code/audio/` oder in den Clip-Notizen vorliegt, sonst melden. Das goldene Wort setzt später `bausatz/master.py`: Prüfe, dass deine Datei und `timing.json` dazu passen (`python3 /home/user/scenario/bausatz/master.py`, Kopf der Datei lesen).

## Mischung
`film/code/audio/mix.py` → `mix.wav` und `ton.m4a`: −14 LUFS, höchstens −1 dBTP im fertigen AAC (AAC legt rund 0,2 dB drauf). Baue die Mischung so, dass fehlende Listen (4b, 5a, 5b) einfach übersprungen werden und später ein einziger Aufruf alles neu macht. Schreib diesen Aufruf in `film/code/audio/README.md`.
Eine Prüfung wie `pruefen.py` aus 120: jedes Geräusch im fertigen Ton gemessen (hörbar, aber unter der Grenze), Musik unter jedem Satz, Stille unter den Clips und an den Schnitten, Lautheit, Spitzen. Fehler brechen ab.

## Rechner und Ordnung
- Vier Kerne und 15 GB Speicher für acht Agenten. Kein Befehl länger als acht Minuten. Den ganzen Film in Blöcken rechnen, nie alles auf einmal im Speicher.
- Tondateien nur nach `/tmp/claude-0/f126/ton/`, nie ins Repo: Das Repo ist öffentlich. Ins Repo gehören nur Skripte und Listen unter `film/code/audio/`, nichts anderes anfassen.
- Nichts ins Netz, nichts nach `/mnt/project-files` schreiben, kein git, keine weiteren Agenten.
- Alle 30 Minuten zwei, drei Zeilen Stand nach `/tmp/claude-0/f126/ton/stand.md`.

## Abgabe (deine letzte Nachricht, knapp, auf Deutsch)
Dateien · der eine Aufruf für alles · Messwerte (Lautheit, Spitze, Abstand Musik und Geräusche zur Stimme) · wie viele Geräusche je Teil · welche Momente du bewusst still gelassen hast · was für 4b, 5a, 5b noch fehlt · was du nur gemessen und nicht beurteilen konntest · Sätze, bei denen der Untertitel unsicher ist · deine genaue Modell-ID.
