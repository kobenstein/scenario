# Konkurrenz-Tracker: so läuft ein neuer Snapshot

Skript: `tools/konkurrenz.py` im Repo kobenstein/scenario (Kopie hier: `konkurrenz.py`). Braucht nur die YouTube Data API, den Schlüssel setzt der Proxy.

Monatlicher Ablauf (ca. 9.000 API-Einheiten, Tageskontingent 10.000):

1. `python3 tools/konkurrenz.py discover`
   Sucht mit den Begriffen aus `suche.json` und schreibt `kandidaten-DATUM.csv` mit allen thematisch passenden Kanälen, die weder in `stammdaten.csv` noch auf der Ignorierliste stehen.
2. Kandidaten sichten: passende Kanäle mit `naehe` (direkt / angrenzend / referenz), `stil`, `themen` in `stammdaten.csv` eintragen, alle anderen Channel-IDs in `suche.json` unter `ignorieren` anhängen.
3. `python3 tools/konkurrenz.py snapshot` → `snapshots/DATUM.csv` (Kennzahlen aller Kanäle in `stammdaten.csv` plus unser Kanal, ~300 Einheiten).
4. `python3 tools/konkurrenz.py delta` → `deltas/DATUM.md` (Wachstum absolut und prozentual, Abo-Verluste, neu, eingeschlafen, wieder aktiv, verschwunden, größte KI-Filme der letzten 30 Tage).
5. Kurze `zusammenfassung-DATUM.md` schreiben: was hat sich verändert, wer ist neu, was heißt das für uns.

Nur Zahlen ohne neue Suche: Schritt 3 und 4 reichen (z. B. wöchentlich).

Kennzahlen je Kanal (Spalten im Snapshot): Abos, Gesamtaufrufe, Videos gesamt, Start, letzter Upload, Long-Form und Shorts der letzten 30 Tage, Long-Form pro Woche, Aufrufe der Long-Form-Filme der letzten 30 und 90 Tage, Median der letzten 10 Filme, mittlere Länge, KI-Anteil der Titel, bester Film der letzten 30 und 90 Tage. Long-Form = ab 3 Minuten. Grundlage sind die letzten 50 Uploads je Kanal.
