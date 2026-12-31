# Film #129 „I Asked 3 AIs to Make Basic Income Work“

Stand 31.12.2026, Konto B. **In Produktion, von Lino am 30.12. komplett freigegeben (am Abend dazu: fertig machen, hochladen und einplanen).** Skript: [vo-v10.txt](../../skript/vo-v10.txt), Bewegungsplan: [MOTION.md](MOTION.md), Bildliste: [shots.md](shots.md). Kein fester Termin.

**Produktion:** Stimme fertig (74 Aufnahmen, 26:51, Wortlaut per Whisper geprüft). `tools/akzent_check.py` meldet t21, t31 und t46 „ohne r“, das ist ein Messfehler: „dollars“ und „whether“ misst es in fast jeder Aufnahme so. Zeitachse: `audio/timeline.py`. Drei Interviews (C1 bis C3) und die echten Aufnahmen vom Plakat in Genf (G1, CC BY, Daniel Häni) werden geschnitten. Der Bau läuft nach der Tabelle „Bau-Stationen“ in MOTION.md.

**Gebaut:** Station A (H.01 bis 1.14), Kritik Runde 1 und 2 eingearbeitet ([kritik/a-1.md](kritik/a-1.md), [kritik/a-2.md](kritik/a-2.md)). Die KI-Figuren sind darin eingebaut. Stationen B bis K (2.01 bis Ende) gezeichnet, der ganze Film steht als Bild. Kritik Runde 1: alle Stationen erledigt (je auf 8, Berichte in [kritik/](kritik/)). Es fehlt die unabhängige Endnote (Runde 2). Auftrag: [KRITIK-AUFTRAG.md](KRITIK-AUFTRAG.md). Tonmomente aller Stationen: [ton.md](ton.md). Musik: 12 Stücke erzeugt, Vorgaben in `audio/music/prompts.json`.

**Die drei KIs (Lino hat am 30.12. Ja gesagt):** kleine Figuren mit ihrem Logo als Kopf, gemeinsames Bauteil `bausatz/ai-figures.mjs`, gilt für alle KI-Filme (#129 bis #132).

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Weg A mit 2.500 $ (vier Runden), Weg B mit offener Frage (fünf Runden, zuletzt Härtetest und Schlussplan ohne Lücke), alles im Wortlaut ([gespraeche/](gespraeche/)), Auswertung ([AUSWERTUNG.md](AUSWERTUNG.md)), Ablauf ([GERUEST.md](../../skript/GERUEST.md)), Fakten ([faktenzettel.md](../../skript/faktenzettel.md)), Einstieg ([einstieg-v6.txt](../../skript/einstieg-v6.txt)). Hörprobe nur im Projektordner `film-129/`, jederzeit neu erzeugbar mit `films/130-one-trillion-planet/code/audio/hoerfassung_kokoro.py`.

**Rahmen:** Die KIs rechnen nur für die USA, die Übertragung auf Europa und andere Länder erklärt das Skript. Keine Gruppe als Gegner, breite Mehrheit als Ziel.

**Kosten:** rund 14,1 Dollar bei fal mit Stimme und Musik, die letzte Fragerunde vorsichtig geschätzt ([kosten.json](kosten.json)). Die 20-Euro-Grenze gilt nur für das Befragen der KIs, nicht für die Produktion (Lino, 30.12.). Kosten werden weiter mitgeschrieben. Claude nie über fal, nur über das Abo.

**Zugang, der funktioniert:** fal, Endpunkt `openrouter/router/openai/v1/chat/completions`, Modelle `openai/gpt-6.3-astra` und `google/gemini-4-neon`, Denkstufe high, 40.000 bis 50.000 Tokens, Websuche über `openrouter:web_search` begrenzt auf 4 bis 5 Suchen, Verlauf als PDF. Claude als frischer Agent, Opus 5.6, Denkstufe max.

**Offen**
- Echte Aufnahmen: Der Film ist ohne fremden Ton vollständig, siehe Ablauf. Fundstellen im privaten Repo `uebergabe/129/`.
- Prüfung, ob die Ärmsten verlieren: [AERMSTE.md](AERMSTE.md). Das Loch bei den Rentnern ist repariert und steht im Skript.
- Bau, Geräusche, Mix, Render, Titelbilder, Beschreibung, Vorschau an Lino.
