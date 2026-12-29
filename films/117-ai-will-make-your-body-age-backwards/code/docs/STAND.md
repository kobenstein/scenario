# Stand Film #117 · 29.12.2026 (Konto B)

**Beste Skriptfassung: `skript/vo-v12.txt`** (2.716 Wörter, rund 17 min). Die vertonte alte Fassung ist `vo-v6.txt`.

- Auftrag Lino 29.12.: „gezielt überarbeiten“. Neu: Lösungsteil „heute tun“, Flugzeug raus (gesperrtes Motiv), Wiederholungen aus #20 ersetzt.
- Zuschauer-Kritik v11: Bindung 7,5, Staunen 8, Neuheit 8 (fünfte und letzte Runde, Ziel über 8 nicht erreicht). v12 ist kleiner Feinschliff danach, ohne neue Kritik. Neuer Satz zu Kollagen und Tempo der Hautzellen: Gill u. a., eLife 2022 (PMC9023058); Tempo nur im Median besser, darum „tended to“.
- `regel_check.py` 0 HART, `ueberschneidung.py` 0,0 % gegen #20, 22, 25, 73, 98, 110, 111, 113, 118, 123.
- Kein Modellcheck mehr nötig (Lino 29.12., REGELN §10). Fassung 12 bleibt, der alte Wortlaut darf stehen.
- Offen aus der Kritik: Pflegeheim ohne einzelne Person; Suche mit 200 Kandidaten eher kurz; Blutdruck steht vor der Muskel-Pointe; Hauptfrage erst bei rund 0:54.

## Danach
1. Hörfassung v12 (Kokoro, normal und 1,5-fach) liegt bei Lino, warten auf Okay zum Text. Danach Stimme neu, Mix, Untertitel (`code/audio/README.md`).
2. Bildplan an das neue Skript anpassen: Gepäckfach und Kabine raus (H.08, 5.23, S.06, Übergang 5.24 in `pictures.tsv`, `MOTION.md`, Hook auf Branch `claude/project-thread-b289ni`, nur hereinholen, nie ändern).
3. Szenen bauen, je Station Kritik, Geräusche, Render. Endstand Lino zeigen, erst danach hochladen.

## Was Konto B für den Ton fehlt (29.12.)
- Erledigt: fal-Konto ist seit 29.12. 14:37 wieder nutzbar. Aufgenommen wird erst nach Linos Okay zum Text (rund 1,30 $, plus Wiederholungen).
- Erledigt: alte Takes und Musik sind geladen, Sicherung im Projektordner von Konto B unter `film-117/ton-alt/`.
- Die fünf Clip-Schnitte liegen nur im Projektordner von Konto A (`film-117-aging/clips-schnitt/`), nötig als `uebergabe/117` im privaten Repo wie bei #116.
- Vorbereitet: `code/audio/segments-v12.json` (44 Takes, 16.064 Zeichen, rund 1,29 $). Nach Linos Okay nur noch erzeugen, dann als `segments.json` übernehmen. `make_segments.py` und `vo_from_skript.py` stehen schon auf v12, `segments.json`, `timing.json` und `fal_urls.txt` noch auf v6.
- fal-Grenze 20 Euro pro Film (Lino 29.12.), Liste in `verbrauch.md`.
