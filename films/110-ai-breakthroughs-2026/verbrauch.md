# Film 110 · Verbrauch und Modell-Nachweis (REGELN §10)

Stand 24.12.2026, 11:00 UTC. Geprüft in den Verbrauchsdaten und Protokollen der Sitzung.

**Befund: Bis 24.12. 10:46 UTC lief in diesem Film kein Schritt auf Opus 5.6.** Die Hauptsitzung stand auf Opus 5.5, und Agenten mit `model: "opus"` erben die Version der Hauptsitzung.

Summe der ganzen Sitzung vom 17.12. bis 24.12. 09:25 UTC (Ausgabe-Tokens):

| Modell | Ausgabe-Tokens |
|---|---|
| claude-opus-5-5 | 6.069.338 |
| claude-fable-5-2 | 1.011.219 |
| claude-haiku-5-5 | 566.083 |
| claude-opus-5 | 86.303 |
| claude-opus-5-6 | 0 |

| Schritt | Agent | Modell | Denkstufe | Tokens |
|---|---|---|---|---|
| Skript V3–V7, Hook, Kritiker, Regel-Prüfer, Faktencheck (23.12.) | je ein Agent, `model: "opus"` | nicht Opus 5.6 (Sitzungssumme), nach Einstellung Opus 5.5 | nicht einzeln belegt | nicht erfasst |
| Ton-Skripte, Clip-Auswahl (23./24.12.) | Ton-Agent, Clip-Agent | wie oben | nicht einzeln belegt | nicht erfasst |
| Bewegungsplan, Kit, Hook, Szenen 30–1, Schluss (24.12.) | Motion Director, Builder A/B/C | wie oben | nicht einzeln belegt | nicht erfasst |
| Feinschliff + Render (24.12., bis 06:46) | Motion Director | claude-opus-5-5 (Protokoll) | nicht einzeln belegt | nicht erfasst |
| Clips einbauen + Neu-Render (24.12., 09:26–10:46, gestoppt) | ein Agent | claude-opus-5-5 (Protokoll) | max (Parameter im Protokoll) | nicht erfasst |
| Hauptsitzung umgestellt (24.12., 10:46) | – | claude-opus-5-6 (Sitzungsdaten) | max | – |
| Modell-Test nach der Umstellung | ein Agent, `model: "opus"`, `effort: "max"` | claude-opus-5-6 | max | 86.694 |

**Folge:** Das Bild wird komplett neu gebaut (code/README.md, „Status“). Skript und Kritik erfüllen die Modell-Regel ebenfalls nicht; ob das Skript vor dem Neubau noch einen Durchgang bekommt, ist vor dem Neustart zu klären, weil Stimme und Timing daran hängen.
