# Feedbackraum (seit 22.12.2026)

Artefakt „Feedbackraum · The Good Takeoff“: https://claude.ai/artifact/GELx2GMinbcByuwhrK4KQT (slug `7b560aee-9b1c-41c2-85f7-544011180410`). Ersetzt den alten Vorschau-Raum (Jakob 22.12.2026).

## Material einstellen (jeder Film-Thread, an jedem Stopp)
1. Satz-Zeiten (Hörfassung oder Film): `python3 -I woerter.py <datei> w.json` (faster-whisper base.en), bei vorhandenem Skript `python3 -I skript_abgleich.py skript.md w.json a.json` (Sätze im Wortlaut des Skripts).
2. `python3 -I feedback_room.py media <datei> --kind audio|video|thumb --film fNN --v N [--variant A|B|C] [--words a.json] [--note "…"] --out /home/user/frmedia > m.json` (Ausgabe unter /home/user, nicht /tmp).
   **Platz:** Der Raum fasst 1 GB und war am 26.12.2026 voll. Vor einem ganzen Film `list_assets` mit `limit: 1` aufrufen und `usage` lesen. Ein Film braucht so 180 bis 240 MB, mit `--mb 90` nur 90 MB (zwei Durchgänge, 720p, rund 10 Minuten). Löschen nur eigenes Material, auf das kein `media`-Eintrag mehr zeigt. Alte Fassungen anderer Filme nur mit Jakobs Okay.
   **Aufräumen nach dem Start (30.12.2026):** Ist der Film live und liegt sein Master mit genau passender Größe in Google Drive, löscht der Film-Thread seine ganzen Film-Vorschauen selbst: zuerst den Eintrag `media/fNN-video-vN`, dann dessen Teile und Poster mit `delete_asset` (endgültig). Vorher prüfen, dass kein anderer Eintrag auf die Teile zeigt. Hörfassungen, Thumbnails, Jakobs Feedback und der Idea Dump bleiben. Danach `films/fNN` auf `live` mit `yt` stellen.
3. Dateien aus `files` per `upload_asset` (slug oben) hochladen; im `doc` jede `parts[].file` durch `{url: "/_blob/<id>", bytes}` ersetzen, `poster` ebenso.
4. `db_write` / `db_write_files`: `media/fNN-<kind><variant>-vN` = doc; `films/fNN` mergen: `no`, `title`, `stage` (stop1–stop4, live), `step` (1–11), `stepAt`, `updated`, `note`, `thread` (eigene Thread-id), `wait: "jakob"`, `need` (idea, title, script, thumbs, film). Antwortet Jakob, Schritt aus `need` nehmen; nichts offen → `wait`/`need` löschen.

## Leitgedanken an Stopp 1 (sonst bleibt der Schritt „Idee“ leer)
Pro Film ein Eintrag `ideas/fNN-vN`: `film`, `v`, `at` (ISO), `note` (ein Satz, worum es geht) und `options`, eine Liste mit `id` („1“, „2“ …), `angle` (Leitgedanke), `titles` (Liste), `pitch` (ein bis zwei Sätze), wahlweise `thumb` (Bildtext-Idee) und `rec: true` bei der Empfehlung. Erst eintragen, dann in `films/fNN` `need: ["idea"]` und `wait: "jakob"` setzen.

## Übersicht „Titel & Thumbnails“ (Jakob 30.12.2026)

Startseite des Raums. Rot umrandet ist nur, wo Jakobs Reaktion auf die neueste Fassung fehlt. Sobald er „Passt“ oder „Ändern“ drückt, geht das Rot weg.

- **Thumbnails:** Jeder Film, der nicht `live` ist, erscheint von selbst, sobald `media/fNN-thumb<A|B|C>-vN` da ist. Eine neue Fassung (höheres `v`) wird wieder rot. `note` enthält „Titel: …“, das ist der gezeigte Paartitel.
- **Titelwahl:** Rot, solange `films/fNN` `wait: "jakob"` und `need` mit `title` oder `idea` hat, `ideas/fNN-vN` existiert und Jakob noch nicht reagiert hat.
- **Steuerung:** `config/overview`, Feld `films.fNN`: `title` (überschreibt), `slot` (Termin), `order`, `msg` (kurzer Hinweis), `done: true` (Jakob hat im Chat abgenommen, nie rot), `fin: true` (fertig, unten, nur ansehen), `after` (Zeit; nur neuere Fassungen zählen), `lino: true` (nur ansehen), `label` (eigener Status, zum Beispiel „Zurückgestellt“), `skip: true` (ausblenden). Vor dem Schreiben lesen und nur den eigenen Film ändern (`merge`).
- **Reaktionen:** landen in `feedback` und wecken wie bisher den Feedbackraum-Thread. „Passt“ trägt `tags: ["hooked"]`. Ein Wunsch zum Titel hat `kind: "idea"` und `media: "fNN-title"`.

## Feedback lesen
`db_query` collection `feedback` mit `film == fNN` (Felder `kind`, `media`, `t`, `x`, `y`, `s`, `quote`, `tags`, `text`, `scope` one|all, `status`). Eingearbeitet: `status: done`, `doneV`, `reply`; Scope `all` zusätzlich in REGELN.md/Skill, Feld `skill`. Knöpfe im Raum (Einarbeiten, Freigabe, Claude wecken) schreiben `jobs/<id>` und wecken den Feedbackraum-Thread, der sie an den Film-Thread weitergibt.

## Idea Dump (Jakob 22.12.2026)

Tab „Idea Dump“ im Feedbackraum (Knopf oben rechts). Alle 3 Tage legt die Routine „Idea Dump: 10 neue Themen“ 10 recherchierte Themen hinein; Jakob und jeder Thread können jederzeit eigene Ideen dazulegen („gib das in den Idea Dump“).

**Eintrag schreiben** (db_write, slug `7b560aee-9b1c-41c2-85f7-544011180410`, op `set`, Pfad `dump/<id>`, id z. B. `d` + Zeitstempel):

| Feld | Pflicht | Inhalt |
|---|---|---|
| `title` | ja | Arbeitstitel (englisch) oder die Idee in einem Satz |
| `status` | ja | `new` (Seite setzt später `taken` / `dropped` + `reason`) |
| `src` | ja | `research` (Routine), `claude` (eigene Idee eines Threads), `jakob` (von Jakob diktiert) |
| `at` | ja | ISO-Zeit |
| `text`, `link` | nein | Jakobs genauer Wortlaut, Link zu Reel/Video/Artikel |
| `angle` | nein | Dreh auf Deutsch, 1–2 Sätze |
| `why` | nein | Warum jetzt / Beleg (Ausreißer mit Zahl, Kommentar, Datum), Abstand zu eigenen Filmen |
| `score` | nein | 0–10 nach Schritt 3 von `good-takeoff-thema-titel` |
| `keyword`, `vol` | nein | Haupt-Suchbegriff + Volumen |
| `thumb` | nein | Bildtext-Idee, 2–4 Wörter |
| `len` | nein | trägt ~NN Min mit welchen Stationen |
| `batch` | nein | Datum der Recherche-Runde |
| `tags` | nein | max. 4 kurze Schlagworte |
| `sources` | nein | `[{t, u}]`, nur echte, geprüfte Links |

**Übernehmen:** Der Knopf setzt `status: taken` und schreibt `jobs/<id>` mit `type: take`, `dump`, `text`. Der Feedbackraum-Thread wird geweckt („IDEA DUMP TAKEN …“) und gibt Jakobs Wahl per `message_coordinator` weiter; der Koordinator startet den Film-Thread mit Stopp 1 (Skill `good-takeoff-thema-titel`, Dump-Eintrag als Startpunkt). Job danach `state: done`, `takenAt`.

**Verwerfen:** `status: dropped`, `reason` = Jakobs Grund. Die Routine liest alle Gründe vor jeder Runde und lernt daraus.

**Herz und neu:** ♥ setzt `liked: true` + `likedAt` (Filter „♥ Gemocht“). Die Routine wertet gemochte Ideen als stärkstes Signal für Jakobs Geschmack (ähnliche Themen höher bewerten). Ideen ohne `seenAt` sind grün umrandet („neu“); die Seite setzt `seenAt`, sobald eine Karte 1,5 s sichtbar war, der Rand bleibt bis zum Verlassen des Tabs.

### Recherche-Runde (alle 3 Tage)
1. `python3 tools/idea_dump.py [--playlist <Jakobs Inspirations-Playlist>]` → `analyse/ideen/rohdaten-DATUM.md`: eigene Treffer, letzte 14 Filme, Ausreißer der Konkurrenz (30 Tage, ≥3× Median), Zuschauer-Fragen, Playlist, Suchvorschläge. ~400 API-Einheiten, keine vidIQ-Credits.
2. Dump lesen: `dropped`-Gründe (was Jakob nicht will), `liked` und `taken` (was ihm gefällt), offene Jakob-Ideen (`src: jakob`) mit Links → diese zuerst ausarbeiten und mit Feldern anreichern.
3. Nachrichten und Paper der letzten 3 Tage (WebSearch, datierte Quellen), Termine der nächsten 2–4 Wochen.
4. Projekt-Gedächtnis: Themen-Speicher, offene Stopp-1-Filme (nicht doppeln, sondern „mit #NN zusammenlegen“ vermerken), `analyse-schwache-filme`, `kommentar-tiefenanalyse`, REGELN §16.
5. 10 Ideen nach Treffer-Tor und Bewertung aus `good-takeoff-thema-titel` (Schritt 2–3), jede mit einer Antwort auf die Leitfrage „Wie kann Superintelligenz zu einer besseren Welt führen?“ (dort am Anfang, REGELN §2.1a), Mischung: mind. 2 Jobs/Geld/Du-Fragen, mind. 1 Termin/News, mind. 1 Evergreen mit Suchvolumen, mind. 1 Zuschauerwunsch, keine Reihe doppelt, Format-Mix (REGELN §16.2). Keine Idee, die ein Film der letzten 3 Wochen schon hatte.
6. Als `dump/<id>` schreiben (`src: research`, `batch`), Rohdaten-Datei ins Repo (PR, selbst mergen). Jakob eine Zeile: „10 neue Themen im Idea Dump, Top 3: …“.
