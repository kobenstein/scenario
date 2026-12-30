# Film #129 „I Asked 3 AIs to Make Basic Income Work“

Stand 30.12.2026, Konto B. **Befragung fertig, der Schlussplan geht auf dem Papier auf. Lino hat den Aufbau in fünf Teilen und rund 30 Minuten freigegeben (30.12.). Runde B6 (Renten repariert) ist fertig, das ganze Skript [vo-v9.txt](../../skript/vo-v9.txt) (Umbau nach Linos Kritik: Lösung bleibt bis spät offen) ist fertig (fünf Kritikrunden, Faktencheck, Regeln, [kritik.md](../../skript/kritik.md)) und liegt mit Hörfassung bei Lino zur Freigabe. Gebaut wird erst nach seinem Ja.** Kein fester Termin.

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Weg A mit 2.500 $ (vier Runden), Weg B mit offener Frage (fünf Runden, zuletzt Härtetest und Schlussplan ohne Lücke), alles im Wortlaut ([gespraeche/](gespraeche/)), Auswertung ([AUSWERTUNG.md](AUSWERTUNG.md)), Ablauf ([GERUEST.md](../../skript/GERUEST.md)), Fakten ([faktenzettel.md](../../skript/faktenzettel.md)), Einstieg ([einstieg-v6.txt](../../skript/einstieg-v6.txt)). Hörprobe nur im Projektordner `film-129/`, jederzeit neu erzeugbar mit `films/130-one-trillion-planet/code/audio/hoerfassung_kokoro.py`.

**Rahmen:** Die KIs rechnen nur für die USA, die Übertragung auf Europa und andere Länder erklärt das Skript. Keine Gruppe als Gegner, breite Mehrheit als Ziel.

**Kosten:** rund 10,1 Dollar bei fal, die letzte Runde vorsichtig geschätzt ([kosten.json](kosten.json)). Grenze laut Lino: höchstens 20 Euro für den ganzen Film, Stimme eingeschlossen, möglichst weniger. Claude nie über fal, nur über das Abo.

**Zugang, der funktioniert:** fal, Endpunkt `openrouter/router/openai/v1/chat/completions`, Modelle `openai/gpt-6.3-astra` und `google/gemini-4-neon`, Denkstufe high, 40.000 bis 50.000 Tokens, Websuche über `openrouter:web_search` begrenzt auf 4 bis 5 Suchen, Verlauf als PDF. Claude als frischer Agent, Opus 5.6, Denkstufe max.

**Offen**
- Echte Aufnahmen: Der Film ist ohne fremden Ton vollständig, siehe Ablauf. Fundstellen im privaten Repo `uebergabe/129/`.
- Prüfung, ob die Ärmsten verlieren: [AERMSTE.md](AERMSTE.md). Das Loch bei den Rentnern ist repariert und steht im Skript.
- Freigabe des Skripts durch Lino, dann Stimme, Clips anhören und schneiden, Bau. Hörfassung neu erzeugen: `code/audio/hoerfassung.py`.
