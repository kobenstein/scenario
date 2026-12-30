# Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

Stand 30.12.2026, Konto B. **Im Bau.** Lino hat v10 am 30.12. freigegeben („passt kannst den klimafilm komplett produzieren“). Gültig ist [vo-v11.txt](../../skript/vo-v11.txt): v10 mit den Korrekturen aus dem [Faktencheck](../../skript/faktencheck-v10.md). Kein Upload ohne eigenes Okay von Lino zum fertigen Film. Grundlagen: [Gerüst](../../skript/GERUEST.md), [Faktenzettel](../../skript/faktenzettel-v10.md). Länge: 15 bis 25 Minuten, so wie es zur Geschichte passt.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Prüfung von Zahlen und Titel ([ZAHLEN.md](ZAHLEN.md)), neun Runden mit drei KIs ([gespraeche/](gespraeche/)), Auswertung mit den stärksten Momenten ([AUSWERTUNG.md](AUSWERTUNG.md)).

**Kosten:** 14,37 Dollar bei fal ([kosten.json](kosten.json)). Die Grenze von 20 Euro gilt laut Lino (30.12.) nur für die Befragung der KIs über fal, nicht für den Bau. Jede bezahlte Anfrage mit `python3 tools/kosten.py add` eintragen. Claude nie über fal, nur über das Abo.

**Stand der Teile (30.12., 15:30):**
- Stimme ✓: 58 Aufnahmen, davon sechs Überleitungen zu den Clips (L1 bis L7) und fünf neue Takes ohne Allerweltsbilder (t11, t12, t26, t35, t43). Dateien im privaten Repo `uebergabe/130/stimme/`. Länge mit Clips 19:29.
- Clips: sechs ausgewählt, [clips_cfg.json](../audio/clips_cfg.json), im Film noch stille Platzhalter. Geschnitten liegen sie auf dem MacBook unter `Downloads/film130-clips/schnitt.zip` (C1a, C3a, C4a, C5a, C6a, C7b), noch ungehört. Wortlaut am Ton prüfen, eng schneiden, als `C1.mp4` usw. ins private Repo, dann `audio/rerun.sh <ordner>`.
- Bildplan ✓: 358 Zeilen in [pictures.tsv](pictures.tsv).
- Hook ✓ (Kritik Runde 2: 8). Station E (4.24 bis 5.20) gebaut, Kritik ✓ (8). Station F (5.21 bis Ende Akt 6) Kritik ✓ (8). Station B (1.39 bis 1.80) und D (3.01 bis 4.23) gebaut, Kritik steht aus. Danach A, C, G. Kein Render ohne „Motion-Kritik ✓“ in [motion-kritik.md](motion-kritik.md).
- Stationen A bis G: Reihenfolge in [MOTION.md](MOTION.md). Zuerst die Teile ohne KIs (D, G, E, F).
- Aussehen der drei KIs offen: Lino will sie als Claude, Gemini und ChatGPT erkennen. Lino hat am 30.12. Männchen mit Logo-Kopf gewählt, das Bauteil ist `bausatz/ai-figures.mjs`. Danach `maschine()` in `lib/zeichen.mjs` tauschen und die Szenen mit KIs bauen.
- Danach: Ton (`mix.py`, `subs.py` tragen noch Werte von #117), Musik in anderer Reihenfolge als #117, Render, Thumbnails, Lino zeigen.
- Nicht mehr verwenden: Hitzetote „4,5 Millionen im Jahr“ (siehe FOLGEN.md).
