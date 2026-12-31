# Film #129 „I Asked 3 AIs to Make Basic Income Work“

Stand 31.12.2026, Konto B. **Fertig, hochgeladen (`nB3pIRKlCkM`) und eingeplant**, Freigabe von Lino am 31.12. Was im Studio steht: [studio-auftrag.md](../../verpackung/studio-auftrag.md). Skript: [vo-v10.txt](../../skript/vo-v10.txt), Bewegungsplan: [MOTION.md](MOTION.md), Bildliste: [shots.md](shots.md). **Eingeplant für Di 5.1.2027, 17:00 Wien** (4.1. ist für den Partei-Film aus Konto A frei, Lino 31.12.).

**Produktion:** Stimme fertig (74 Aufnahmen, 26:51, Wortlaut per Whisper geprüft). `tools/akzent_check.py` meldet t21, t31 und t46 „ohne r“, das ist ein Messfehler: „dollars“ und „whether“ misst es in fast jeder Aufnahme so. Zeitachse: `audio/timeline.py`. Drei Interviews (C1 bis C3) und die echten Aufnahmen vom Plakat in Genf (G1, CC BY, Daniel Häni) werden geschnitten. Der Bau läuft nach der Tabelle „Bau-Stationen“ in MOTION.md.

**Gebaut:** der ganze Film als Bild, zweimal unabhängig geprüft, alle Stationen frei ([motion-kritik.md](motion-kritik.md)). Geräusche fertig (`audio/sfx/*.json`, Tabellen `docs/geraeusche-*.md`), Musik: 12 Stücke, Vorgaben in `audio/music/prompts.json`. Mix mit `audio/sfx/all.py` und `audio/mix.py`. Interviews und Genf-Aufnahmen sind seit 31.12. eingebaut, Schnittwerte in `audio/clips_cfg.json`, Dateien im Projektordner `film-129/clips/`. Mix: −14,0 LUFS, −1,3 dBTP. Titelbilder, Beschreibung, Tags, Playlist und Werbepausen liegen in `verpackung/` (`beschreibung.py` füllt Kapitelzeiten und Quellen).

**Die drei KIs (Lino hat am 30.12. Ja gesagt):** kleine Figuren mit ihrem Logo als Kopf, gemeinsames Bauteil `bausatz/ai-figures.mjs`, gilt für alle KI-Filme (#129 bis #132).

**Erledigt:** Fragen ([FRAGEN.md](FRAGEN.md)), Weg A mit 2.500 $ (vier Runden), Weg B mit offener Frage (fünf Runden, zuletzt Härtetest und Schlussplan ohne Lücke), alles im Wortlaut ([gespraeche/](gespraeche/)), Auswertung ([AUSWERTUNG.md](AUSWERTUNG.md)), Ablauf ([GERUEST.md](../../skript/GERUEST.md)), Fakten ([faktenzettel.md](../../skript/faktenzettel.md)), Einstieg ([einstieg-v6.txt](../../skript/einstieg-v6.txt)). Hörprobe nur im Projektordner `film-129/`, jederzeit neu erzeugbar mit `films/130-one-trillion-planet/code/audio/hoerfassung_kokoro.py`.

**Rahmen:** Die KIs rechnen nur für die USA, die Übertragung auf Europa und andere Länder erklärt das Skript. Keine Gruppe als Gegner, breite Mehrheit als Ziel.

**Kosten:** rund 14,4 Dollar bei fal mit Stimme, Musik und Titelbildern, die letzte Fragerunde vorsichtig geschätzt ([kosten.json](kosten.json)). Die 20-Euro-Grenze gilt nur für das Befragen der KIs, nicht für die Produktion (Lino, 30.12.). Kosten werden weiter mitgeschrieben. Claude nie über fal, nur über das Abo.

**Zugang, der funktioniert:** fal, Endpunkt `openrouter/router/openai/v1/chat/completions`, Modelle `openai/gpt-6.3-astra` und `google/gemini-4-neon`, Denkstufe high, 40.000 bis 50.000 Tokens, Websuche über `openrouter:web_search` begrenzt auf 4 bis 5 Suchen, Verlauf als PDF. Claude als frischer Agent, Opus 5.6, Denkstufe max.

**Offen**
- Echte Aufnahmen: Der Film ist ohne fremden Ton vollständig, siehe Ablauf. Fundstellen im privaten Repo `uebergabe/129/`.
- Prüfung, ob die Ärmsten verlieren: [AERMSTE.md](AERMSTE.md). Das Loch bei den Rentnern ist repariert und steht im Skript.
- Kurs-Kommentar nach dem Erscheinen, Kopie in Drive. Sendetag nie neben #130 oder #131 (alle drei: „3 AIs“).

**Endrender (31.12., 15:05):** Das ganze Bild ist in voller Größe gerendert (48.341 Bilder, `/tmp/w129/bild.mp4` auf dem Rechner dieses Threads, 6,3 GB), an C1, C2, C3 und G1 stehen Platzhalter. Schneidet man die Aufnahmen auf genau 11,0 s (C3), 5,0 s (C2) und 7,0 s (C1), bleibt die Zeitachse gleich und nur diese vier Stellen müssen neu gerendert werden: Bereiche von Schlüsselbild zu Schlüsselbild mit `bausatz/render.mjs --from --to --blur` rendern, dann `code/flicken.py` setzt sie ein. GitHub hat den Render auch geschafft (11 Minuten), die Teile lagen aber auf `productionresultssa30`, das hier nicht erlaubt ist. Vorschau für Lino: Projektordner `film-129/vorschau-ohne-interviews.mp4`. `pruefen.py`: kein Blitz, die gemeldeten Sprünge angesehen, einer war echt (14:16, `becomes()`) und ist samt den neun gleichen Übergängen behoben.
