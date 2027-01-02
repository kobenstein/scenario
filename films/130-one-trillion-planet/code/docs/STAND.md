# Film #130 „I Gave 3 AIs $1 Trillion a Year to Fix the Planet“

**Stand 31.12.2026, 23:45 Uhr, Konto B: zweite Fassung fertig und hochgeladen. Seit Fr 1.1.2027, 17:00 Uhr Wien, öffentlich (geprüft 17:03 Uhr).** Video `2pI7jup3izE`, Fr 1.1.2027, 17:00 Uhr Wien, 19:38 lang. Studio ist eingestellt ([studio-auftrag.md](../../verpackung/studio-auftrag.md)). Die erste Fassung `gdw8_MwWLrk` gibt es auf dem Kanal nicht mehr (am 1.1. nicht mehr gefunden, nicht von Konto B gelöscht). Master der zweiten Fassung: 4.270.212.262 Bytes, sha256 `0ee330e4572a9485ed87bebdcd9ed231e49fb9b87ee6478b0d9ae6353362d93f`, liegt noch nicht im Drive (Speicher voll). Kurs-Kommentar steht seit 1.1., 17:05 Uhr (nicht von diesem Thread gesetzt, Liste zeigt ihn ganz oben): keinen zweiten setzen. Nach 24 Stunden 4.073 Aufrufe, Platz 8 der letzten 10 Filme im selben Alter. Kritik in den Kommentaren: Stimme wirkt unecht und zu fröhlich, „Claude“ klinge wie „clode“, Tonfehler und holprige Sätze. Offen: Klickrate, Thumbnail-Test, Werbestatus im Studio ablesen und Filmtabelle Zeile 95 auf online, sobald Chrome verbunden ist.

**Geändert nach Feedback von Lino (31.12.):**
- Einstieg neu ([vo-v12.txt](../../skript/vo-v12.txt)): erster Satz und erstes Bild sind das Experiment und das Titelbild. Dann Los Angeles, Texas und in einem Satz die Hitzetoten, dann Essen und Flucht, dann der Kanalgedanke. Bauteile in `lib/einstieg_teile.mjs`.
- „Public Cool Room“ ist weg. Jetzt: Sturmwarnung am Telefon, die Schule am Hügel ist nachts offen.
- Hände: bei 15:00 (`skepsisVorn`, `regenhand`) zeigen die Daumen richtig, bei 18:38 liegt die Hand auf dem Bett (`kindArm`).
- Alles ab 1:41 ist gegenüber der ersten Fassung um 6,69 Sekunden verschoben.

**Cloud-Render:** Die Teile liegen je Lauf auf einem anderen GitHub-Speicher (`productionresultssaN…`). Ist er in der Umgebung gesperrt, den Host erlauben lassen und nur die Teile neu holen, nicht neu rendern.

**Gelernt beim Endrender:** Liegt der Vorlauf eines Clips (`NEAR`) über dem Rand in `tools/cloud_render.mjs`, bricht der Render mit „no frames of clip“ ab. Nach dem Einsetzen von Clips immer zuerst `python3 bausatz/shotliste.py`, sonst laufen die Bilder bis zu 2,8 Sekunden zu früh.

**Vorgeschichte:** Lino hat v10 am 30.12. freigegeben („passt kannst den klimafilm komplett produzieren“). Gültig ist vo-v12.txt (siehe oben). Davor [vo-v11.txt](../../skript/vo-v11.txt): v10 mit den Korrekturen aus dem [Faktencheck](../../skript/faktencheck-v10.md). Upload von Lino am 30.12. freigegeben (geplant, nicht sofort öffentlich). Grundlagen: [Gerüst](../../skript/GERUEST.md), [Faktenzettel](../../skript/faktenzettel-v10.md). Länge: 15 bis 25 Minuten, so wie es zur Geschichte passt.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Prüfung von Zahlen und Titel ([ZAHLEN.md](ZAHLEN.md)), neun Runden mit drei KIs ([gespraeche/](gespraeche/)), Auswertung mit den stärksten Momenten ([AUSWERTUNG.md](AUSWERTUNG.md)).

**Kosten:** 15,71 Dollar bei fal ([kosten.json](kosten.json)). Die Grenze von 20 Euro gilt laut Lino (30.12.) nur für die Befragung der KIs über fal, nicht für den Bau. Jede bezahlte Anfrage mit `python3 tools/kosten.py add` eintragen. Claude nie über fal, nur über das Abo.

**Stand der Teile (31.12., 1:45):**
- Stimme ✓: 58 Aufnahmen, davon sechs Überleitungen zu den Clips (L1 bis L7) und fünf neue Takes ohne Allerweltsbilder (t11, t12, t26, t35, t43). Dateien im privaten Repo `uebergabe/130/stimme/`. Länge mit Clips 19:29.
- Clips ✓: sechs, zugeschnitten im privaten Repo `uebergabe/130/clips/`, Anfang und Ende in [clips_cfg.json](../audio/clips_cfg.json). Wortlaut am Ton geprüft.
- Bildplan ✓: 358 Zeilen in [pictures.tsv](pictures.tsv).
- Alle Stationen und Clips angesehen, Motion-Kritik ✓. Endrender ✓.
- Die drei KIs sind Männchen mit Logo-Kopf (Lino, 30.12.): `ki()` und `maschine()` in `lib/zeichen.mjs`, gezeichnet von `bausatz/ai-figures.mjs`. Überall eingesetzt.
- Auftrag Lino, 30.12. 21:02: beide Filme (#129, #130) fertig bauen, hochladen und auf den nächsten freien Termin einplanen. Termin mit #129 abstimmen, danach Lino das Datum sagen.
- Ton ✓ mit Clips: −14,0 LUFS, −1,4 dBTP. Neu bauen mit `bash audio/rerun.sh <Clipordner>`.
- Verpackung ✓: Titelbilder, Beschreibung (Kapitelzeiten nach den Clips mit `python3 verpackung/beschreibung.py` neu setzen), Tags, Vergleich mit den letzten zehn in [verpackung/](../../verpackung/).
- Master, Upload, Termin und Studio-Schritte ✓ (31.12.).
- Nicht mehr verwenden: Hitzetote „4,5 Millionen im Jahr“ (siehe FOLGEN.md).
