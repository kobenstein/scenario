# Suchbegriff-Tiefenrecherche: Methodik v2 (17.12.2026, wiederholbar)

Ergebnis: `ERGEBNIS.md`. Zwei Runden, 151 vidIQ-Abrufe (755 Credits), 7.175 gemessene Begriffe, 264 Kandidaten auf der Suchseite geprüft.

Ziel: zwei Ranglisten für die Nische KI/Superintelligenz und gesellschaftlicher Wandel.
1. **Jetzt am besten:** Begriffe, bei denen ein neuer oder umgetitelter Film heute die meisten Suchaufrufe holen kann.
2. **12 Monate:** Begriffe, die über Jan–Dez 2027 voraussichtlich die meisten Suchanfragen erzeugen UND bei denen ein Film seinen Platz halten kann.

Baut auf der ersten Runde vom 17.12. auf (`../nischen-rangliste-2026-12-17.md`, `../vidiq-volumen-2026-12-17.md`, 16 Saaten, 80 Credits). Diese 16 Saaten wurden nicht noch einmal abgefragt.

## 1. Saat verbreitern (gratis)
| Quelle | Umfang | Datei |
|---|---|---|
| YouTube-Suchvorschläge (US, englisch): 100 Kopf-Begriffe × (Begriff allein + „Begriff a“ … „Begriff z“), inkl. Fragewörter („will ai“, „how will ai“, „what happens when ai“, „when will ai“ …) und Jahreszahlen (2026–2100) | 2.700 Abfragen, 21.486 verschiedene Vorschläge | `rohdaten/autocomplete.jsonl`, Köpfe `heads.txt` |
| Konkurrenz-Ausreißer: letzte 150 Videos von 30 KI-Kanälen aus `analysen/konkurrenz` (KI-Anteil ≥ 40 % oder „direkt“), Filme ≥ 3 Min mit ≥ 3× Kanal-Median und ≥ 100k Aufrufen | 2.866 Videos, 280 Ausreißer | `rohdaten/competitor_*.json*`, Kanäle `comp.txt` |
| Erste Runde (133 Begriffe + Top-25 vidIQ) | | `../nischen-rangliste…`, `../vidiq-volumen…` |
| Absehbare Ereignisse 2027 (Websuche) | AI-2027-Szenario-Jahr, Tesla Optimus Verkaufsstart „bis Ende 2027“ (Musk, Davos 1/2026), OpenAI-Humanoid-Demo 2027 (Altman), EU-Maschinenverordnung 20.1.2027, US-Wahlkampf 2028 | unten Abschnitt 4 |

Aus Vorschlägen und Ausreißer-Titeln wurden die 48 neuen vidIQ-Saaten gewählt (Cluster: Zeitplan/Jahreszahlen, Arbeit/Wirtschaft, Risiko/Personen, Wissenschaft/Mensch).

**Runde 2 (Jakob: „in alle Richtungen, die für den Kanal spannend sind“):** 102 weitere vidIQ-Abrufe (research, matching_terms `mt-*`, questions `q-*`) über alle Nachbarfelder der Mission: Arbeit und sichere Jobs, Geld/Grundeinkommen/Ungleichheit/Rente, Gesundheit und Langlebigkeit, Roboter, Gesellschaft/Demokratie/Regulierung, Sinn und Spiritualität, Bildung und Kinder, Geburten, Energie, Wissenschaft/Entdeckungen, Zukunftsbilder 2030/2040/2050/2100 und Länder 2050, bekannte Denker. Kandidaten danach 264 (vorher 153).

## 2. Messen
- **vidIQ `keyword_research`, mode research, limit 100** (je 5 Credits, liefert bis 100 verwandte Begriffe mit Volumen): 48 Saaten → 2.238 Begriffe mit geschätzten Suchen/Monat (weltweit), Konkurrenz 0–100, Nachfrage-Trend (`searchDemandGrowthPct`; leer = Änderung unter ±30 %, also „stabil“) und Top-Märkte. Rohantworten unverändert in `rohdaten/vidiq/`, zusammengeführt in `alle-vidiq-begriffe.csv`.
- **vidIQ rising** (1 Abruf, niche „artificial intelligence future“): liefert nur Werkzeug-Hypes (gpt 6.3 astra, nano banana …). Für unsere Nische unbrauchbar, nicht wiederholen.
- **YouTube-Suchseite** (gratis) für jeden der 153 Kandidaten: Top 20 mit Titel, Aufrufen, Alter, Länge, Kanal (`rohdaten/serp.jsonl`).
- **Google Trends** (YouTube-Suche, Verlauf 5 Jahre) war geplant, der automatische Abruf ist in dieser Umgebung gesperrt. **Wikipedia-Seitenaufrufe** (24 Monate) als zweite Trendquelle: nach wenigen Abrufen gedrosselt (429), verworfen. Ersatz: vidIQ-Trend + Alter der Top-10. Nächste Runde: Trends-Verlauf für die Top 30 von Hand im Browser prüfen.

## 3. Kandidaten
`skripte/cand.py` filtert alle Begriffe ≥ 3.000 Suchen/Monat auf Nischen-Wörter und wirft Werkzeug-/Geld-/Tutorial-/Musik-Begriffe raus (365 Treffer). Daraus von Hand 153 Begriffe in `curated.tsv` mit **Passung** (3 = Kernmission, 2 = angrenzend, 1 = Rand), **Typ** (E = zeitlos, Z27/Z28 = Jahres-Begriff, N = Person/Nachricht), Themenfamilie und vorhandenem Film.

## 4. Bewertung v2 (`skripte/score.py`, `skripte/family.py`, `skripte/lists.py`)
v1 wurde von einem Kritiker (Fable 5.2) geprüft. Gefundene Fehler und Korrektur:
| Kritik an v1 | Korrektur in v2 |
|---|---|
| Familien-Volumen durch Doppelzählung aufgebläht | Familie zählt nur den **besten** Begriff, nicht die Summe |
| Suchabsicht falsch (z. B. „predictions 2027“ = Horoskope, „future world“ = Musik) | Absicht I von Hand aus den Top-10 gesetzt (z. B. predictions 2027 = 0,1; superintelligence 0,6; future world 0,2) |
| tatsächlich gesehene Nachfrage ungenutzt | Nachfrage D = √(V·I × Median Aufrufe/Tag der Top-10 × 30) |
| Markt-Faktor grob | Anteil US/GB/CA/AU/DE…; fehlende Angabe = 0,85 |
| Nachrichten-Top-10 wirken „frisch“, sind aber nicht schlagbar | Abzug nach Anteil großer Sender (CNN, BBC, Bloomberg …) |
| beide Listen fast gleich (Rang-Korrelation 0,93) | jetzt: W(jetzt) belohnt frische Top-10, W12 belohnt alte (haltbare) Top-10 |
| AI-2028-Effekt zu klein | Z28 × 2,5 (Begriff steigt ab Mitte 2027 wie „ai 2027“ 2026) |
| Sicherheit nichtssagend | Punkte: Saat direkt gemessen, Median ≥ 500 Aufrufe/Tag, I ≥ 0,8, ≥ 8 lange Top-10; minus 1 bei Ereignis-Annahme |

Formeln je Begriff:
- Basis = ((100 − Konkurrenz)/50)^1,5 × (1,1 − 0,2 × Anteil wortgleicher Titel) × (1 − 0,5 × Nachrichtenanteil)
- W(jetzt) = Basis × (0,7 + 0,3 × Anteil Top-10 jünger als 6 Monate); W12 = Basis × (0,6 + 0,6 × Anteil älter als 1 Jahr)
- TF = 1 + 0,5 × Trend (0,4–2,0); Ereignis: Z27 × 1,35, Z28 × 2,5, Roboter × 1,2–1,3, Selbstverbesserung/AGI × 1,1–1,15; Personen/Nachrichten × 0,75
- Wert jetzt = √D × W × Passung/3 × M; Wert 12 M = √D12 × W12 × Passung/3 × M (D12 mit V × TF × Ereignis × Persistenz)
- Listen (`lists.py`): je Familie nur der beste Begriff, Listenplätze nur mit I ≥ 0,8 und Passung ≥ 2, Personen in eigener Liste.
- Erwartete Suchaufrufe bei Platz 3–10 ≈ 1 % von V × I im Monat (geeicht: life in 2050 0,6 %, longevity escape velocity 2,7 %).

## 5. Wiederholen (nächste Runde, z. B. März 2027)
1. `heads.txt` um neue Themen ergänzen, `python3 skripte/ac2.py heads.txt raw/autocomplete.jsonl` (gratis, ~3 Min).
2. `bash skripte/comp.sh` (gratis) → Ausreißer neu.
3. Nur Saaten abfragen, die nicht schon in `rohdaten/vidiq/` liegen; Antwort unverändert als Datei speichern. Richtwert ≤ 50 Abrufe (250 Credits).
4. `skripte/parse.py` → `curated.tsv` ergänzen → `skripte/serp.py curated.tsv raw/serp.jsonl` → `score.py` → `family.py` → `lists.py` → `report2.py` (alle Skripte erwarten einen Arbeitsordner mit `raw/`).
5. Vergleich mit dieser Runde: welche Begriffe sind gestiegen/gefallen, wo stehen unsere Filme (Spalte `unser_platz`).

## 6. Grenzen
- vidIQ-Volumen sind Schätzungen; große Köpfe („ai 2027“ 2,0 Mio) enthalten viel Indien/Pakistan und Mischabsichten. Für Entscheidungen zählt die Reihenfolge, nicht die genaue Zahl.
- Der vidIQ-Trend hat ein unbekanntes Vergleichsfenster; „stabil“ heißt nur „unter ±30 %“.
- Ereignisfaktoren sind begründete Annahmen, keine Messung.
