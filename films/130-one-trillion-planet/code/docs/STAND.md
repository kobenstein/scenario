# Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

**Stand 31.12.2026, Konto B: fertig, hochgeladen und eingeplant.** Video `gdw8_MwWLrk`, Fr 1.1.2027, 17:00 Uhr Wien, 19:32 lang. Studio ist eingestellt ([studio-auftrag.md](../../verpackung/studio-auftrag.md)). Offen: Kurs-Kommentar und Prüfung nach dem Start. Master `f130-one-trillion-planet-master-2026-12-31.mp4`, 4.276.226.036 Bytes, sha256 `19c684fcd468a5e4f8e7970d105a9bb131a3000a7df821c4ed5fcda0390196ab`. Sicherung: Der Film liegt im Drive-Ordner „#130 …/1 Film“ am MacBook, wird aber nicht hochgeladen, weil der Google-Speicher voll ist (31.12., 20:20 Uhr). Zweite Kopie in Stücken im Projektordner von Konto B, `film-130/drive-teile/`.

**Gelernt beim Endrender:** Liegt der Vorlauf eines Clips (`NEAR`) über dem Rand in `tools/cloud_render.mjs`, bricht der Render mit „no frames of clip“ ab. Nach dem Einsetzen von Clips immer zuerst `python3 bausatz/shotliste.py`, sonst laufen die Bilder bis zu 2,8 Sekunden zu früh.

**Vorgeschichte:** Lino hat v10 am 30.12. freigegeben („passt kannst den klimafilm komplett produzieren“). Gültig ist [vo-v11.txt](../../skript/vo-v11.txt): v10 mit den Korrekturen aus dem [Faktencheck](../../skript/faktencheck-v10.md). Upload von Lino am 30.12. freigegeben (geplant, nicht sofort öffentlich). Grundlagen: [Gerüst](../../skript/GERUEST.md), [Faktenzettel](../../skript/faktenzettel-v10.md). Länge: 15 bis 25 Minuten, so wie es zur Geschichte passt.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Prüfung von Zahlen und Titel ([ZAHLEN.md](ZAHLEN.md)), neun Runden mit drei KIs ([gespraeche/](gespraeche/)), Auswertung mit den stärksten Momenten ([AUSWERTUNG.md](AUSWERTUNG.md)).

**Kosten:** 14,37 Dollar bei fal ([kosten.json](kosten.json)). Die Grenze von 20 Euro gilt laut Lino (30.12.) nur für die Befragung der KIs über fal, nicht für den Bau. Jede bezahlte Anfrage mit `python3 tools/kosten.py add` eintragen. Claude nie über fal, nur über das Abo.

**Stand der Teile (31.12., 1:45):**
- Stimme ✓: 58 Aufnahmen, davon sechs Überleitungen zu den Clips (L1 bis L7) und fünf neue Takes ohne Allerweltsbilder (t11, t12, t26, t35, t43). Dateien im privaten Repo `uebergabe/130/stimme/`. Länge mit Clips 19:29.
- Clips ✓: sechs, zugeschnitten im privaten Repo `uebergabe/130/clips/`, Anfang und Ende in [clips_cfg.json](../audio/clips_cfg.json). Wortlaut am Ton geprüft.
- Bildplan ✓: 358 Zeilen in [pictures.tsv](pictures.tsv).
- Alle Stationen und Clips angesehen, Motion-Kritik ✓. Endrender ✓.
- Die drei KIs sind Männchen mit Logo-Kopf (Lino, 30.12.): `ki()` und `maschine()` in `lib/zeichen.mjs`, gezeichnet von `bausatz/ai-figures.mjs`. Überall eingesetzt.
- Auftrag Lino, 30.12. 21:02: beide Filme (#129, #130) fertig bauen, hochladen und auf den nächsten freien Termin einplanen. Termin mit #129 abstimmen, danach Lino das Datum sagen.
- Ton ✓ mit Clips: −14,0 LUFS, −1,2 dBTP. Neu bauen mit `bash audio/rerun.sh <Clipordner>`.
- Verpackung ✓: Titelbilder, Beschreibung (Kapitelzeiten nach den Clips mit `python3 verpackung/beschreibung.py` neu setzen), Tags, Vergleich mit den letzten zehn in [verpackung/](../../verpackung/).
- Master, Upload, Termin und Studio-Schritte ✓ (31.12.).
- Nicht mehr verwenden: Hitzetote „4,5 Millionen im Jahr“ (siehe FOLGEN.md).
