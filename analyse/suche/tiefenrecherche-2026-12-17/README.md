# Suchbegriff-Tiefenrecherche 17.12.2026: Einstieg

Ziel (Jakob): Begriffe finden, die über die nächsten 12 Monate die meisten Suchanfragen bringen, und Begriffe, die jetzt am besten sind, mit einer wiederholbaren Methode.

## Zuerst lesen
| Datei | Inhalt |
|---|---|
| `ERGEBNIS.md` | Kernaussagen, beide Top-15-Listen (jetzt / 12 Monate) mit Volumen, Trend, Konkurrenz, Haltbarkeit, Sicherheit, unserem Platz, Titel nach REGELN §8.15 und passendem Film; Personen-Liste; Aufsteiger; wo wir schon ranken; Fallen |
| `METHODIK.md` | Methode v2 Schritt für Schritt, Formeln, Kritiker-Korrekturen, Grenzen, Anleitung zum Wiederholen |

## Daten
| Datei | Inhalt |
|---|---|
| `begriffe-bewertet.csv` | 264 Kandidaten voll bewertet: Familie, Cluster, Passung, Typ, Volumen, Konkurrenz, Trend, Märkte, Absicht I, Frische/Alter der Top-10, Nachrichtenanteil, Median Aufrufe/Tag, unser Platz, Wert jetzt (`now`), Wert 12 M (`s12`), Sicherheit, Film, erwartete Suchaufrufe (`exp`) |
| `alle-vidiq-begriffe.csv` | alle 7.175 gemessenen Begriffe mit Suchen/Monat, Konkurrenz, Trend %, Märkten und Saat (nicht bewertet; Filter siehe METHODIK §3) |
| `curated.tsv` | Handauswahl der 264 Kandidaten mit Passung, Typ, Cluster, vorhandenem Film |
| `familien.json` | Themenfamilien (Varianten eines Begriffs) |
| `heads.txt`, `comp.txt` | Kopf-Begriffe für die Suchvorschläge, Konkurrenz-Kanäle |

## Rohdaten (`rohdaten/`)
| Datei | Inhalt |
|---|---|
| `vidiq/*.md` | 151 unveränderte vidIQ-Antworten (research, `mt-*` matching terms, `q-*` Fragen, `_rising`) |
| `serp.jsonl`, `serp2.jsonl` | YouTube-Suchseite: Top 20 je Kandidat (Titel, Aufrufe, Alter, Länge, Kanal) |
| `autocomplete.jsonl`, `autocomplete_aggregiert.json.gz` | 2.700 Vorschlags-Abfragen, 21.486 Vorschläge |
| `competitor_videos.jsonl`, `competitor_outliers.json` | 2.866 Konkurrenz-Filme, 280 Ausreißer |
| `candidates_auto.json`, `intent.json` | automatischer Kandidatenfilter, Suchabsicht von Hand |

## Skripte (`skripte/`)
`ac2.py` Vorschläge · `comp.sh` Konkurrenz · `parse.py` vidIQ-Antworten → JSON · `cand.py` Filter · `serp.py` Suchseite · `score.py` Bewertung v2 · `family.py` Familien · `lists.py` Listen · `report2.py` Tabellen und CSVs.

Aufwand: 151 vidIQ-Abrufe = 755 Credits. Nur Recherche, am Kanal nichts geändert.
