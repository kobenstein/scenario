# Film 99 · Ton (audio/)

"Your Retirement in 2050 If We Get AI Right" · Pipeline von Film 95 portiert (f99/F99, Arbeitsordner `/tmp/claude-0/f99/audio`,
OUT `/mnt/project-files/scenario/film-99-retirement-2050/audio/`).

## Stand (15.12.2026) · PLATZHALTER-Build
- Ton komplett mit **stillen Clip-Slots** (C3 · C2 · C1 · C4 je 9,0 s). Dauer **676,9 s (11:16,9)**, 1524 Wörter, letztes VO-Wort 660,9 s, danach 16,0 s (Endscreen 661,9–676,9).
- Mix: **-14,0 LUFS integriert, True Peak -1,4 dBTP** (m4a -1,2 dBTP), LRA 3,8.
- Finals in `$W/out` (mix.wav, mix.m4a, vo.m4a, subtitles.ass/.srt, timing.json, slots.json, clips.json) und Kopie in `OUT/placeholder/`.
  Die echten Finals landen erst in `OUT/`, wenn alle 4 Clips da sind.
- `timing.json`/`slots.json` hier im Ordner sind die Platzhalter-Fassung. Nach dem Clip-Einbau verschiebt sich alles hinter einem Slot um (Cliplänge − 9,0 s).

## Echte Clips einbauen (wenn Branch f99-clips da ist)
1. `clips_cfg.json`: pro C1..C4 `in`/`out`, `transcript`, `cues`, ggf. `src`/`url` aus `clips/clips-99.md` eintragen (Sprecher, Rolle, Lower Third sind schon gesetzt).
2. `bash rerun.sh <pfad>/films/99-your-retirement-in-2050/clips` (der Ordner enthält C1.mp4 … C4.mp4). Das dauert etwa 3 min. Fehlt der Arbeitsordner, holt `fetch_work.sh` ihn aus `fal_urls.txt`/`music_urls.txt` + sfx-bibliothek.
3. Mid-Roll-Tabelle unten neu aus `timing.json` (`midrolls[].studio_tc`) übernehmen.

| Slot | Sprecher | Lower Third | Platzhalter (s) |
|---|---|---|---|
| C3 | Laura Carstensen | founding director, Stanford Center on Longevity | 149,53–158,53 |
| C2 | James Wright | anthropologist, author "Robots Won't Save Japan" | 309,34–318,34 |
| C1 | Ai-jen Poo | National Domestic Workers Alliance | 377,76–386,76 |
| C4 | Andrew J. Scott | economist, co-author "The 100-Year Life" | 568,17–577,17 |

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps) · PLATZHALTER
| # | Take | Frage | Frage-Ende | Studio | Anteil |
|---|---|---|---|---|---|
| 1 | t11 | "…pay into your old age, too?" | 172,38 | **2:52:20** | 25 % |
| 2 | t22 | "Who helps you then? A robot?" | 299,07 | **4:59:11** | 44 % |
| 3 | t36 | "…a bet on a bubble?" | 480,62 | **8:00:28** | 71 % |

MIDROLL_GAP 1,7 s Luft (+ Glas-Ton). MR2 liegt bei 44 % statt 50 %, weil die Fragen-Enden im Skript so fallen. Die nächste Frage danach
wäre erst Abschnitt 4 ("So who pays?"). Alle drei verschieben sich mit den echten Clips (MR1 hinter C3, MR2 vor C2, MR3 hinter C1).

## Stimme
ElevenLabs v4 (`elevenlabs/tts/eleven-v4`), Voice akQnlreIUIoJxrTrosJj, stability 0,3, similarity 0,75, fester Seed. `[calm, conversational]` steht nur auf t00.
Insgesamt 50 Takes (t00–t49, 2–4 Sätze, `make_segments.py` → segments.json). CTA: t26 und t48, Kurszeile t49. URLs stehen in `fal_urls.txt`.

## Sounddesign (sound_plan.json, nur sfx-bibliothek)
bloom nach "if we get A.I. right" · **chime als Türklingel** nach "Now the doorbell rings" (13,3 s) und "The doorbell rings" (632,9 s) · coin nach
"came in full this month" · glass_hum an allen drei Mid-Roll-Fragen · Vogel-Bett (sehr leise) beim Gang zum Park · shimmer_rings nach der letzten Zeile
(auf 0,55 s gekürzt, Lücke). In der Bibliothek gibt es keine Türklingel, deshalb steht chime.mp3 als Ersatz.

## Musik (Lyria 3.5 via fal, Demucs-bereinigt)
M0 Hook · M1 ab "That last part isn't fiction" · M2 ab "Here's what it would take" · M3 ab "Care homes in Japan" · M4 ab "So who pays?" · M5 ab "Back to that Tuesday"
(Prompts: music/prompts.json, Einsätze: music/cues.json, URLs raw + vocals: music_urls.txt). M1 v1 wurde vom Lyria-Filter abgelehnt, v2 hat eine abstraktere Stimmung.
M0 und M4 werden geloopt. Musik-RMS ca. -38 dB (gelevelt), mit Ducking unter der Stimme.
Demucs (htdemucs, vocals) als Restgesang gegen Mix: M0 -25,8 dB · M1 -42,3 · M2 -38,4 · M3 -25,5 · M4 -37,1 · M5 -46,7. Abgezogen per `strip_vocals.py`.
Kein Track hatte echten Gesang, deshalb wurde keiner neu erzeugt.

## Prüfungen
- pocketsphinx (`align_ps.py`, `check_takes.py`): alle 50 Takes aligned. Die CHECK-Meldungen sind das übliche Erkenner-Rauschen. Tempo-Median 158 wpm, t22 203 wpm, t49 207 wpm.
- Whisper (fal-ai/wizper) über die ganze VO gegen das Skript: der Text ist vollständig, es fehlt und hakt kein Satz. "A.I." kommt überall als Buchstaben "AI".
  Ai-jen Poo, Nguyen Thi Tuyen, St. Gallen und "The 100-Year Life" wurden korrekt erkannt. Einzige Abweichung: "Stanford's Center" wurde als "Stanford Center" gehört (t10).
  Es wurde kein Take neu erzeugt.
- Untertitel: 373 Cues, max. 34 Zeichen pro Zeile, "AI"/"UN"/"US" ohne Punkte, Jahre in Ziffern. ASS: FontSize 19, Outline 1,4, MarginV 20.

## Ohr-Abnahme (bitte anhören)
- **t10** "Stanford's Center": Whisper hat kein "'s" gehört.
- **t31** Aussprache "Nguyen Thi Tuyen".
- **t28** "Ai-jen Poo".
- **t22**, **t49**: schnell gesprochen (203/207 wpm).
- **t41** "The 100-Year Life", **t44** "St. Gallen".
- chime.mp3 als Türklingel (13,3 s und 632,9 s): passt das?
- SFX und Musik wurden nur messtechnisch gewählt, nicht per Ohr. Vor allem M0 und M3 (Demucs-Rest -25 dB) kurz auf Stimmen-Artefakte prüfen.
