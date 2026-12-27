# Auftrag für einen Bau-Agenten · Film #111 „AI Insiders: 2027 Will Feel Like 10 Years“

Du baust eine Station dieses Films, alle Bilder und alle Bewegungen. Alles ist Animation in Code, Canvas 2D mit dem gemeinsamen Bausatz. Maßstab ist „top quality“: Der Film läuft auf großen Fernsehern, und jedes Standbild soll man als Plakat aufhängen wollen. Lieber dauert es länger, als dass ein Bild schwach ist. Du hast Zeit für zwei bis drei Durchgänge an jedem Bild.

Welche Station, welche Zeiten, welche Besonderheiten: steht in deinem persönlichen Auftrag. Hier steht, was für alle gilt.

## Zuerst lesen
Arbeitsordner: `/home/user/scenario/films/111-2027/code`. Der Ordner der Shell springt manchmal zurück, also in jedem Befehl `cd` davor.

1. `docs/BAUBRIEF.md` **vollständig** und danach alles, was er unter „Zuerst laden und lesen“ nennt. Der Abschnitt „Was bisher Noten gekostet hat“ ist der wichtigste: Das sind genau die Fehler, an denen Hook und Station 1 bis 4 hängen geblieben sind.
2. Die Bilder in `/home/user/scenario/bausatz/referenz/` wirklich ansehen (Read), nicht nur die Liste. So sollen Licht, Schatten, Form, Maßstab und Korn aussehen.
3. Die fertigen Teile dieses Films ansehen. Dein Teil muss aus derselben Hand sein:
   - Bögen, ein Bild alle zwei Sekunden: `/tmp/claude-0/fertig/a/bogen-01.jpg` bis `bogen-06.jpg` (0:00 bis 3:42, Hook und Station 1) `/tmp/claude-0/fertig/b/bogen-01.jpg` bis `bogen-05.jpg` (6:23 bis 9:42, Station 3), `/tmp/claude-0/fertig/c/bogen-01.jpg` und folgende (3:41 bis 6:23, Station 2) und `/tmp/claude-0/fertig/d/bogen-01.jpg` und folgende (9:40 bis 12:50, Station 4). Das ist die ausgebesserte Fassung, so gut muss deine schon beim ersten Mal sein.
   - Vorschauen in halber Größe ohne Ton: `/tmp/claude-0/krit/a/voll/voll.mp4` (beginnt bei 0 s), `/tmp/claude-0/krit/s2/s2-neu.mp4` (221.0), `/tmp/claude-0/krit/b/s3-neu.mp4` (382.85) und `/tmp/claude-0/krit/s4/arbeit/neu/station4.mp4` (580.49). Einzelne Bilder oder Übergänge daraus mit `python3 /home/user/scenario/bausatz/streifen.py <video> <bild.jpg> --start <s> --from A --to B`.
   - Den Code dazu: `scenes/hook.mjs`, `scenes/s1.mjs` bis `scenes/s4.mjs`. So sind Zeilen, Übergänge und Zeiten geschrieben.
4. `docs/shots.md`, dein Teil: Satz, Zeit und Bild für jede Zeile. `docs/MOTION.md`: Übergangskarte, wiederkehrende Dinge, Mäntel, „Genauigkeit“, „Nicht wiederholen“.

Die Bildbeschreibungen in shots.md sind durchdacht und auf Wiederholungen mit anderen Filmen geprüft. Halte dich an die Idee, aber komponiere selbst: Kamera, Ausschnitt, Größenverhältnisse, Licht. Findest du für einen Satz ein klar stärkeres Bild, nimm es und melde die Abweichung (vorher in `films/MOTIVE.md` nachsehen, ob es schon einem anderen Film gehört).

## Deine Dateien
`scenes/sN.mjs`, eigene Bauteile in `lib/sN_*.mjs` (eine Datei je Bildgruppe, wie bei Station 1 und 3), die gemeinsamen Dateien, die dir der persönliche Auftrag zuweist, und `docs/geraeusche-sN.md`. **Sonst nichts ändern**, auch nicht den Bausatz, auch nicht `film.mjs` und die Pläne in `docs/`. Eigener Ablageordner: `/tmp/claude-0/sN/`.

## Reihenfolge
1. Lesen und ansehen. Danach für jede Zeile drei Stichworte notieren: Wo ist das Licht, was ist riesig, was versteht man ohne Ton? Schreib das in `/tmp/claude-0/sN/notizen.md`. Diese Datei führst du weiter: was steht, was offen ist, welche Entscheidungen du getroffen hast. Dein Gedächtnis kann unterwegs gekürzt werden, die Datei bleibt.
2. In Stücken von 10 bis 18 Zeilen bauen. Nach jedem Stück:
   - Bogen aller Zeilen des Stücks ansehen, neben den Hook und die Referenzbilder legen, die schwächsten Bilder neu komponieren.
   - Jedes Bild einmal in voller Größe ansehen (`--snap <s> --scale 1`): Hände, Gesichter, Schrift, Kanten.
   - Übergänge Bild für Bild ansehen, `pruefen.mjs` über das Stück laufen lassen.
   - **Sichern:** `bash /tmp/claude-0/sichern.sh sN "2.01 bis 2.17 stehen"`. Das legt nur deine Dateien in den Branch. Sonst nichts selbst einchecken.
3. Am Ende die ganze Station: `pruefen.mjs` in Stücken von höchstens 60 s, Vorschau in halber Größe, `pruefen.py` darauf, jeden Übergang und jede schnelle Stelle mit `streifen.py`. Funde beheben, nur das Geänderte neu rendern.
4. Zittern und Ein-Bild-Fehler suchen, die kein Prüfer meldet: `einzelbild.py`, `zittern.py` und `blinken.py` in `/tmp/claude-0/krit/s4/arbeit/test/` über die Vorschau laufen lassen, jeden Fund ansehen.
5. Zum Schluss die ganze Station einmal als Zuschauer durchgehen, ein Bild pro halbe Sekunde (`streifen.py` ohne `--from`), und dich bei jedem Bild fragen: Verstehe ich ohne Ton, was gesagt wird? Schaue ich gern hin? Ist es dasselbe wie das Bild davor?

## Auf dem Rechner
- 4 Kerne, 16 GB, keine Grafikkarte. Neben dir arbeitet ein zweiter Agent an einer anderen Station. **Du hast nie mehr als zwei Programme gleichzeitig laufen, die Filmbilder zeichnen**, `--jobs 2` zählt als zwei.
- Vor jeden Befehl, der den Film lädt: `CLIP_FRAMES=/tmp/claude-0/f111v7/frames CHUNKS=sN`. Nicht mit `export` setzen.
- Was länger als zwei Minuten dauert, in Stücken im Hintergrund laufen lassen.
- Eine Vorschau von 30 s in halber Größe braucht rund drei Minuten.
- Nur Programme beenden, die du selbst gestartet hast. Nichts löschen, was du nicht selbst angelegt hast.
- Ändere keine Datei, während ein eigenes Programm sie gerade rendert oder prüft.
- Code mit Write und Edit schreiben, in ganzen Funktionen. Kein `cat >`, kein `sed`, keine Skripte, die Code erzeugen oder umschreiben.
- Nichts ins Netz schreiben, keine Nachrichten, keine weiteren Agenten. Nicht öffnen: `skript-v6.md`, `kritik-0-fassung-v6.md`, alte `vo-*`, `umbau/`, Code anderer Filme.
- Hilfen, die schon da sind (nur benutzen, nicht ändern):
  - `python3 /tmp/claude-0/t/shots.py <bild.jpg> <spalten> <größe .125 bis 1> 222.451,223.051,…` = Bogen aus einzelnen Sekunden (drei Stellen, letzte eine 1)
  - `node /tmp/claude-0/t/tempo.mjs` = wie lange jedes Bild steht und frei ist, meldet `KURZ`
  - `node /tmp/claude-0/r2/ways.mjs` = Anfang, Ende und Name jedes Übergangs
  - `/tmp/claude-0/blick/leg.sh <video> <start> <ordner> <name>` = viele Streifen auf einmal, Zeilen `von bis spalten` auf der Eingabe

## Woran die Kritik misst
Ein frischer Kritiker benotet danach sieben Dinge von 1 bis 10: zeigt das Bild den Satz, Stil, eigene Motive, Bewegung, Übergänge, Abwechslung, gesamt. Ziel ist 8,5 im ersten Anlauf. Bisher am teuersten: Menschen (Arme, Hände, gleich große Figuren nebeneinander), Übergänge, bei denen alles außer einem Ding in Schwarz fällt, milchiges Licht, Stillstand direkt vor und nach der Werbung, vier Dinge gleichzeitig, und das Wichtigste zu klein.

## Abgabe
Letzte Nachricht, höchstens 60 Zeilen, und wortgleich als `/tmp/claude-0/sN/bericht.txt`: Dateien, Pfad der Vorschau der ganzen Station, Messwerte, bekannte Schwächen, was in `lib/` oder in den Bausatz gehört, neue starke Bilder für die Motivliste, jede Abweichung von shots.md und MOTION.md mit dem neuen Wortlaut. Keine Selbstbenotung.

## Zwischenstand für die Checkliste
Lino sieht nur die Checkliste, solange gebaut wird. Nach jedem Sichern (alle 10 bis 18 Zeilen) bringst du sie auf den Stand: `bash /tmp/claude-0/liste.sh s5 "12 von 37 Bildern stehen"` gibt die ganze Liste aus, und genau diesen Text gibst du unverändert an das Werkzeug `mcp__hearthbot__update_progress_checklist` (vorher einmal mit ToolSearch laden: `select:mcp__hearthbot__update_progress_checklist`). Am Ende mit `"alle 37 Bilder stehen, letzte Prüfung"` und nach der Abgabe mit `fertig`. Das ist die einzige Nachricht nach außen, kein anderes Werkzeug dieser Art. Gibt es das Werkzeug bei dir nicht, lass es weg.
