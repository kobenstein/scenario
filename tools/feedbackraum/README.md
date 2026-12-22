# Feedbackraum (seit 22.12.2026)

Artefakt „Feedbackraum · The Good Takeoff“: https://claude.ai/artifact/GELx2GMinbcByuwhrK4KQT (slug `7b560aee-9b1c-41c2-85f7-544011180410`). Ersetzt den alten Vorschau-Raum (Jakob 22.12.2026).

## Material einstellen (jeder Film-Thread, an jedem Stopp)
1. Satz-Zeiten (Hörfassung oder Film): `python3 -I woerter.py <datei> w.json` (faster-whisper base.en), bei vorhandenem Skript `python3 -I skript_abgleich.py skript.md w.json a.json` (Sätze im Wortlaut des Skripts).
2. `python3 -I feedback_room.py media <datei> --kind audio|video|thumb --film fNN --v N [--variant A|B|C] [--words a.json] [--note "…"] --out /home/user/frmedia > m.json` (Ausgabe unter /home/user, nicht /tmp).
3. Dateien aus `files` per `upload_asset` (slug oben) hochladen; im `doc` jede `parts[].file` durch `{url: "/_blob/<id>", bytes}` ersetzen, `poster` ebenso.
4. `db_write` / `db_write_files`: `media/fNN-<kind><variant>-vN` = doc; `films/fNN` mergen: `no`, `title`, `stage` (stop1–stop4, live), `step` (1–11), `stepAt`, `updated`, `note`, `thread` (eigene Thread-id), `wait: "jakob"`, `need` (idea, title, script, thumbs, film). Antwortet Jakob, Schritt aus `need` nehmen; nichts offen → `wait`/`need` löschen.

## Feedback lesen
`db_query` collection `feedback` mit `film == fNN` (Felder `kind`, `media`, `t`, `x`, `y`, `s`, `quote`, `tags`, `text`, `scope` one|all, `status`). Eingearbeitet: `status: done`, `doneV`, `reply`; Scope `all` zusätzlich in REGELN.md/Skill, Feld `skill`. Knöpfe im Raum (Einarbeiten, Freigabe, Claude wecken) schreiben `jobs/<id>` und wecken den Feedbackraum-Thread, der sie an den Film-Thread weitergibt.
