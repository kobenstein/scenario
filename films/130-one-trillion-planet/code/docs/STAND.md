# Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

Stand 30.12.2026, Konto B. **Im Bau.** Lino hat v10 am 30.12. freigegeben („passt kannst den klimafilm komplett produzieren“). Gültig ist [vo-v11.txt](../../skript/vo-v11.txt): v10 mit den Korrekturen aus dem [Faktencheck](../../skript/faktencheck-v10.md). Upload von Lino am 30.12. freigegeben (geplant, nicht sofort öffentlich). Grundlagen: [Gerüst](../../skript/GERUEST.md), [Faktenzettel](../../skript/faktenzettel-v10.md). Länge: 15 bis 25 Minuten, so wie es zur Geschichte passt.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Prüfung von Zahlen und Titel ([ZAHLEN.md](ZAHLEN.md)), neun Runden mit drei KIs ([gespraeche/](gespraeche/)), Auswertung mit den stärksten Momenten ([AUSWERTUNG.md](AUSWERTUNG.md)).

**Kosten:** 14,37 Dollar bei fal ([kosten.json](kosten.json)). Die Grenze von 20 Euro gilt laut Lino (30.12.) nur für die Befragung der KIs über fal, nicht für den Bau. Jede bezahlte Anfrage mit `python3 tools/kosten.py add` eintragen. Claude nie über fal, nur über das Abo.

**Stand der Teile (31.12., 1:45):**
- Stimme ✓: 58 Aufnahmen, davon sechs Überleitungen zu den Clips (L1 bis L7) und fünf neue Takes ohne Allerweltsbilder (t11, t12, t26, t35, t43). Dateien im privaten Repo `uebergabe/130/stimme/`. Länge mit Clips 19:29.
- Clips: sechs ausgewählt, [clips_cfg.json](../audio/clips_cfg.json), im Film noch stille Platzhalter. Geschnitten liegen sie auf dem MacBook unter `Downloads/film130-clips/schnitt.zip` (C1a, C3a, C4a, C5a, C6a, C7b), noch ungehört. Wortlaut am Ton prüfen, eng schneiden, als `C1.mp4` usw. ins private Repo, dann `audio/rerun.sh <ordner>`.
- Bildplan ✓: 358 Zeilen in [pictures.tsv](pictures.tsv).
- Alle Stationen gebaut und von der Kritik freigegeben (je 8): Hook, A bis G. Der ganze Film ist am Stück durchgesehen (31.12.), keine groben Fehler. Nach dem Einbau der Clips 7.30 bis 7.32 und die Clip-Übergänge ansehen, dann „Motion-Kritik ✓ – frei zum Render“ in [motion-kritik.md](motion-kritik.md) setzen und rendern.
- Die drei KIs sind Männchen mit Logo-Kopf (Lino, 30.12.): `ki()` und `maschine()` in `lib/zeichen.mjs`, gezeichnet von `bausatz/ai-figures.mjs`. Überall eingesetzt.
- Auftrag Lino, 30.12. 21:02: beide Filme (#129, #130) fertig bauen, hochladen und auf den nächsten freien Termin einplanen. Termin mit #129 abstimmen, danach Lino das Datum sagen.
- Ton ✓ bis auf die Clips: Musik, Geräusche, Untertitel und Probemix, Ablauf in [audio/README.md](../audio/README.md). Mit den echten Clips `bash audio/rerun.sh <ordner>`, dann Bild neu bauen, Render, Upload und Termin.
- Verpackung ✓: Titelbilder, Beschreibung (Kapitelzeiten nach den Clips mit `python3 verpackung/beschreibung.py` neu setzen), Tags, Vergleich mit den letzten zehn in [verpackung/](../../verpackung/).
- **Es fehlt nur noch der Zugriff auf das MacBook** (sechs Clips). Freie Termine am 31.12.: 1.1. und ab 3.1. (2.1. gehört #120).
- Nicht mehr verwenden: Hitzetote „4,5 Millionen im Jahr“ (siehe FOLGEN.md).
