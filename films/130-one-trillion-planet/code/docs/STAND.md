# Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

Stand 30.12.2026, Konto B. **Im Bau.** Lino hat v10 am 30.12. freigegeben („passt kannst den klimafilm komplett produzieren“). Gültig ist [vo-v11.txt](../../skript/vo-v11.txt): v10 mit den Korrekturen aus dem [Faktencheck](../../skript/faktencheck-v10.md). Upload von Lino am 30.12. freigegeben (geplant, nicht sofort öffentlich). Grundlagen: [Gerüst](../../skript/GERUEST.md), [Faktenzettel](../../skript/faktenzettel-v10.md). Länge: 15 bis 25 Minuten, so wie es zur Geschichte passt.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Prüfung von Zahlen und Titel ([ZAHLEN.md](ZAHLEN.md)), neun Runden mit drei KIs ([gespraeche/](gespraeche/)), Auswertung mit den stärksten Momenten ([AUSWERTUNG.md](AUSWERTUNG.md)).

**Kosten:** 14,37 Dollar bei fal ([kosten.json](kosten.json)). Die Grenze von 20 Euro gilt laut Lino (30.12.) nur für die Befragung der KIs über fal, nicht für den Bau. Jede bezahlte Anfrage mit `python3 tools/kosten.py add` eintragen. Claude nie über fal, nur über das Abo.

**Stand der Teile (30.12., 22:00):**
- Stimme ✓: 58 Aufnahmen, davon sechs Überleitungen zu den Clips (L1 bis L7) und fünf neue Takes ohne Allerweltsbilder (t11, t12, t26, t35, t43). Dateien im privaten Repo `uebergabe/130/stimme/`. Länge mit Clips 19:29.
- Clips: sechs ausgewählt, [clips_cfg.json](../audio/clips_cfg.json), im Film noch stille Platzhalter. Geschnitten liegen sie auf dem MacBook unter `Downloads/film130-clips/schnitt.zip` (C1a, C3a, C4a, C5a, C6a, C7b), noch ungehört. Wortlaut am Ton prüfen, eng schneiden, als `C1.mp4` usw. ins private Repo, dann `audio/rerun.sh <ordner>`.
- Bildplan ✓: 358 Zeilen in [pictures.tsv](pictures.tsv).
- Freigegeben von der Kritik (je 8): Hook, B, D, E, F. Stationen A (1.01 bis 1.38) und C (2.01 bis 2.51) gebaut, Kritik steht aus. Station G (Akt 7 und Schluss, `s7.mjs`, `ss.mjs`) im Bau. Kein Render ohne „Motion-Kritik ✓“ in [motion-kritik.md](motion-kritik.md).
- Die drei KIs sind Männchen mit Logo-Kopf (Lino, 30.12.): `ki()` und `maschine()` in `lib/zeichen.mjs`, gezeichnet von `bausatz/ai-figures.mjs`. Eingesetzt in A, B, C, D, E. Offen: Hook (H.09 bis H.14) und 5.31 bis 5.33.
- Auftrag Lino, 30.12. 21:02: beide Filme (#129, #130) fertig bauen, hochladen und auf den nächsten freien Termin einplanen. Termin mit #129 abstimmen, danach Lino das Datum sagen.
- Danach: Ton (`mix.py`, `subs.py` tragen noch Werte von #117), Musik in anderer Reihenfolge als #117, Render, Thumbnails, Upload und Termin.
- Nicht mehr verwenden: Hitzetote „4,5 Millionen im Jahr“ (siehe FOLGEN.md).
