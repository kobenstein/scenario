# analyse/ · Daten und Lernen von The Good Takeoff

Hier liegt alles, woraus der Kanal lernt. Das System dahinter (Skript und Vorlage) steht in `kanalanalyse/`, dieser Ordner ist die **Instanz für The Good Takeoff**.
Gespiegelt am 9.12.2026 aus dem Projektordner (`/mnt/project-files/scenario/analysen/`). Ab jetzt ist das Repo der Ort, an den neue Läufe geschrieben werden.

| Ordner | Inhalt | Wer schreibt |
|---|---|---|
| `woche/` | `kanal.json` (Einstellungen), `merkmale.csv` (eine Zeile pro Film), `logbuch.md` (Hypothesen-Logbuch), `JJJJ-MM-TT/` je Wochenlauf mit `daten.json`, `zahlen.md`, `bericht.md` | `kanalanalyse/kanalanalyse.py` + Skill `wochenanalyse` |
| `konkurrenz/` | `stammdaten.csv` (beobachtete Kanäle), `snapshots/` (Aufrufe je Stichtag), `deltas/`, Kandidaten und Zusammenfassungen | `tools/konkurrenz.py` |
| `berichte/` | einmalige Analysen mit Datum (Kanal-Analyse 2.11., Retention 5.11., Tiefenanalyse 20.11., Grundlast 28.11., „Warum keine 100k“ 29.11., Skalierung 28.11. …), Rohdaten unter 1 MB | Analyse-Threads |
| `learnings/` | verdichtete Erkenntnisse aus allen Berichten, mit Stärke (belegt/wahrscheinlich/Vermutung) | Analyse-Threads, nach jeder Analyse nachziehen |

## Regeln für diesen Ordner

- Das Repo ist öffentlich: keine Umsatz- oder RPM-Zahlen, keine Kommentar-Rohdaten mit Nutzernamen, keine Schlüssel, keine Dateien über 1 MB (große Rohdaten bleiben im Projektordner).
- Jede Zahl mit Datum und Datenstand. Rechnen tut ein Skript, Claude deutet.
- Was sich bestätigt, wird Regel-Vorschlag an Jakob und landet nach Freigabe in `regeln/REGELN.md`. Hier bleibt die Herleitung.

## Bekannte Lücken (Stand 9.12.2026)

- `woche/`: nur ein Lauf (16.11.). Das Logbuch wurde seitdem nicht fortgeschrieben.
- `woche/merkmale.csv` endet bei 27 Filmen, die Filme ab #63 fehlen. Themenfamilien stehen in `kanalanalyse/familien.json`.
- Es fehlt eine tägliche Aufrufkurve pro Film (Tag 1, 2, 7, 14, 21 als Tabelle) für die Messpunkte der Treffer-Schleife (REGELN §15).
- Es fehlt eine Tabelle der Test-&-Compare-Ergebnisse (Varianten, Anteile, Sieger) und der 24-h-Klickraten aus Studio.
- Es gibt noch keine Ansicht (Artefakt), die Ampel, Kurven und Logbuch aus diesen Dateien zeigt.
