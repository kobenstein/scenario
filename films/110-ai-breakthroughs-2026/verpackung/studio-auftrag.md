# Upload und Studio, Film 110: erledigt am 28.12.2026

**Video `C2HUlOHkq6o`** (zweite Fassung), **online seit Di 29.12.2026, 17:00 Wien**. Lino hat am 28.12. um 18:08 freigegeben: „ok passt so, kannst hochladen“. Konto B hat danach alles gesetzt, neu geladen und abgelesen. **Bitte nichts davon noch einmal setzen.** Original liegt seit 29.12. in Drive „1 Film“. **Seit 31.12.2026, 18:04:** Thumbnail C ist festgelegt, statt des Thumbnail-Tests läuft ein Titel-Test bis etwa 14.1.2027 (`nach-dem-start.md`). Bis dahin Titel und Thumbnail nicht ändern.

Die erste Fassung `7GOc4KleYNQ` geht nicht online: kein Termin mehr, nicht in der Playlist, privat, im Titel „(OLD VERSION)“. Gemacht mit `upload110.py retire`.

| Schritt | So steht es im Studio |
|---|---|
| Upload | 3.439.101.402 Bytes, Zahl gleich wie beim Original, HD fertig verarbeitet, 21:16 |
| Beschreibung | gleich wie `beschreibung.txt` |
| Playlist | AI Singularity Explained (`PLKfmvJ6WBdJE`) |
| Untertitel | Englisch, `code/audio/subtitles.vtt`, veröffentlicht. YouTube setzt sie nur in Zeilen von rund 7 % der Bildhöhe: 84 % deckt die eingebrannten zum größten Teil zu, 82 % steht schon doppelt darüber (ausprobiert). Die Datei trägt die Stelle im Bild mit, damit die YouTube-Untertitel über den eingebrannten liegen und nicht auf der Leiste |
| Monetarisierung | an, Eignung „Nichts davon“, seit dem 29.12. „Aktiviert“ |
| Werbepausen | automatisch aus, 2:56:26 · 5:36:11 · 7:45:01 · 9:43:07 · 11:56:18 · 15:24:12, am Master Bild für Bild nachgesehen, kein Warnsymbol |
| Thumbnail-Test | A/B-Test mit A, B und C läuft seit dem 29.12., 17:00 („Wird ausgeführt“) |
| Endscreen | Über „Aus Video importieren“ von der ersten Fassung übernommen. **21:02:00** bis 21:15:23, links `X4yjVDYR8LU`, rechts die Playlist, Abo-Kreis auf dem Ballon. Geplant war 21:00:23, da hängt aber noch die Tafel „WAITLIST, PINNED COMMENT“ im Bild und wäre verdeckt gewesen |
| Angaben | „Bezahlte Werbung“ ist nach dem Upload leer und muss von Hand auf Nein. KI-Kennzeichnung Ja, nicht für Kinder, bezahlte Werbung Nein |
| Urheberrecht | kein Anspruch |
| Filmtabelle | Zeile 90, „online“ |
| Kurs-Kommentar | um 17:04 Uhr als @thegoodtakeoff gesetzt und angepinnt, ohne Anmeldung nachgelesen: genau einer. Text wie in Abschnitt 4 |

Der Auftrag, wie er geplant war:

„The 30 Biggest AI Breakthroughs of 2026“, Kanal The Good Takeoff, 21:15,8 lang. Geplant: **Di 29.12.2026, 17:00 Wien** (`publishAt` `2026-12-29T16:00:00Z`).

## Termin (am 28.12. über die YouTube-API gelesen, alle 78 Videos des Kanals)

| Tag, 17:00 | Film |
|---|---|
| Di 22.12. | #115 Model 7 Just Made AI Discovery Exponential, online |
| So 27.12. | #118 AGI, Explained in 20 Minutes, online |
| Mo 28.12. | #111 AI Insiders: 2027 Will Feel Like 10 Years, eingeplant |
| **Di 29.12.** | **frei, hierhin #110** |
| Mi 30.12. bis Sa 2.1. | nichts eingeplant |

#110 liegt damit nicht neben #118 (#111 dazwischen) und sieben Tage nach #115. #116, #117 und #126 sind laut `films/belegung/` pausiert. Kurz vor dem Upload noch einmal nachsehen: Ein Film, den Konto A erst plant, steht nicht in der API.
**Nicht in den Januar rutschen:** „this year“ und „One week in December“ stimmen nur 2026. Reserve ist also Mi 30.12. oder Do 31.12.

## 1. Vor dem Upload
1. **Freigabe von Lino** für den fertigen Film.
2. Master: 1920 × 1080, 30 Bilder je Sekunde, −14 LUFS, 1275,8 s. Untertitel eingebrannt, an drei Stellen angesehen. Größe mit `stat -L`, sha256 notieren.
3. `code/audio/timing.json` seit dem 28.12. geändert? Dann `python3 films/110-ai-breakthroughs-2026/verpackung/beschreibung.py` und die Werbepausen neu rechnen.
4. Werbepausen am Master nachsehen (`anzeigen.md`).
5. `python3 tools/clip_check.py` bestanden, `regeln/sponsoren-aktiv.md` für den 29.12. gelesen.
6. Die drei Punkte am Ende von `faktenstand.md` ansehen (Blindsight, Clay-Institut, Riemann).
7. **Thumbnails A, B und C holen.** Sie liegen nur in Google Drive im Ordner des Films, „2 Thumbnails“ (2560er PNG und 1280er JPG). Die drei 1280er JPG gehören nach `verpackung/thumbs/`, dann kommen sie wie bei #111 ohne Auswahlfenster ins Studio. Ansehen, ob ein Teil der Schrift in B und C Goldgelb ist (Regel vom 16. und 24.12., die Bilder sind vom 17.12.).
8. Original nach Drive „1 Film“, sha256 vergleichen. Weg: `gedaechtnis-konto-b/film-sichern-macbook.md` im privaten Repo.

## 2. Upload über die API
Vorlage: `films/111-2027/code/tools/upload111.py` und `yt.py`. Als `upload110.py` nach `films/110-ai-breakthroughs-2026/code/tools/` kopieren und vier Stellen ändern: `TITLE`, `PUBLISH`, `LOG` (Ordner muss es geben) und den Text oben. `verpackung/` findet das Skript dann von selbst.

1. `upload110.py check`: richtiger Kanal, Termin frei.
2. `upload110.py upload <Master>`: privat mit Termin, Kategorie 27, Sprache Englisch, KI-Kennzeichnung ja, nicht für Kinder. Bytezahl im Log vergleichen.
3. `upload110.py thumb <ID> <Thumbnail A>` (Sternbild, „30 AI BREAKTHROUGHS / 2026“).
4. `upload110.py add PLKfmvJ6WBdJE <ID>` (Playlist).
5. `upload110.py show <ID>` und `python3 tools/check_descriptions.py`.
6. Untertitel gehen nicht über die API, dem Token fehlt das Recht. Sie kommen in Studio dazu.

## 3. Studio-Schritte
Braucht Chrome mit der Claude-Erweiterung und dem Kanal The Good Takeoff. **Oben im Studio zuerst den Kanalnamen lesen.** Pro Film eine Karte an Lino oder Jakob im Film-Thread, alles Freizugebende in den kurzen Text der Karte.

```
Studio-Schritte für Film #110, Video <ID> „The 30 Biggest AI Breakthroughs of 2026“, Kanal The Good Takeoff. Titel, Beschreibung, Termin und Sichtbarkeit nicht ändern, nichts löschen.
Niemals Schlüsselbund, Browser-Cookies oder Passwörter lesen. Ist Chrome nicht verbunden, sofort abbrechen und melden.
1) Monetarisierung AN. Anzeigeneignung ehrlich nach anzeigen.md: „Nichts davon“.
2) Werbepausen: „Automatisch platzieren“ AUS, genau diese sechs (Minuten:Sekunden:Bilder):
   2:56:26 · 5:36:11 · 7:45:01 · 9:43:07 · 11:56:18 · 15:24:12
   Warnsymbol melden, nichts verschieben.
3) Test & Compare, A/B-Test, nur Thumbnails: A Sternbild, B Schriftrolle, C Planet.
4) Endscreen von 21:02:00 bis zum Schluss (vorher ist die Tafel „WAITLIST“ im Bild), bei 1920 × 1080:
   links Video X4yjVDYR8LU, im Feld x 90 bis 700, y 250 bis 600
   rechts Playlist PLKfmvJ6WBdJE, im Feld x 1220 bis 1830, y 250 bis 600
   Abonnieren, Mitte x 955, y 360 (auf dem Ballon, FOR EVERYBODY bleibt frei)
5) Untertitel Englisch, Datei code/audio/subtitles.vtt „Mit Zeitangaben“, 704 Einträge, veröffentlichen.
6) Nachsehen: KI-Kennzeichnung Ja, nicht für Kinder, bezahlte Werbung Nein.
Danach die Seite neu laden, jeden Punkt ablesen, dazu Urheberrecht, Eignung und Termin melden.
```

- Untertitel: sha256 der VTT beginnt am 28.12. mit `a900cc3f3657fb55`. Nach einer Änderung am Ton neu rechnen.
- Wird ein Film ersetzt: Untertitel, Eignung, Werbestellen, Thumbnail-Test, Endscreen und „Bezahlte Werbung“ kommen nicht mit, alles neu setzen.
- Der Thumbnail-Test zeigt „Nicht berechtigt“, solange der Film privat ist. Er startet mit der Veröffentlichung.
- Urheberrecht: auf 13:36, 17:00 und 18:42 achten. Bei einem Anspruch, der den Film sperrt oder die Werbung nimmt, erst Lino fragen.
- Speichern in Studio schreibt die Beschreibung zurück, die beim Laden der Seite galt. Darum vorher neu laden und danach `python3 tools/check_descriptions.py`.

## 4. Pin-Kommentar (Pflicht)
Kurz nach 17:00 als @thegoodtakeoff posten und oben anpinnen, genau so:

> Want to learn how to make films like this? It's actually easy when you know how 😊 Join the waitlist: https://aistronauts.at/film-course

Der Film sagt zweimal „The waitlist is in the pinned comment“ (11:32 und 20:53). Konto B setzt und pinnt ihn um 17:01 Uhr selbst (Lino 27.12.: „du pinnst alle kommentare“), Wortlaut wie bei #111. Vorher nachsehen, ob die Aufgabe von Konto A schneller war, nie einen zweiten schreiben.

## 5. Nach dem Release
1. 17:20: öffentlich, Beschreibung mit Kapiteln (32), Untertitel, Werbung an, Thumbnail-Test läuft, Pin sitzt.
2. Video-ID eintragen: `films/filme.json`, `kanalanalyse/familien.json` (`wissenschaft`), Filmtabelle „Filme und Ideen“.
3. `films/belegung/110.json` löschen, sobald nichts mehr offen ist. Archivzeile melden.
4. Nach 24 Stunden die Klickrate lesen. Unter 6 % ein Vorschlag an Lino, solange der Test läuft nichts ändern.
