# Film 111 · Ton (audio/)

„AI Insiders: 2027 Will Feel Like 10 Years“ (The Good Takeoff). Pipeline von #105 (über #113) übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Ein Regie-Tag ganz am Anfang (`[calm, conversational]`, setzt das Register), sonst keine; kein Flüstern, kein `[softly]`/`[whispers]`. Acht Takes neu (Hauch, Wortlaut, siehe Prüfungen); `make_segments.py` hält sie fest (`RETAKE` = Stimmtext, `SEED`). Musik: sieben **neue** Lyria-3.5-Tracks (music/prompts.json; die vorhandenen Tracks früherer Filme sind dunkel/mystisch und passen nicht zu „staunend, hell, Winter/Neujahr“, die von #113 sind ausgeschlossen), Vocals-Stem abgezogen. SFX nur aus der sfx-bibliothek.

Ablauf: `vo_from_skript.py` (skript/skript-v6.md -> vo.txt) -> `make_segments.py` (-> segments.json, 38 Takes t00–t37 + 5 Clip-Slots) -> Takes über fal -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper, `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien in /tmp/claude-0/f111/audio (nicht im Repo), Finale in `/tmp/claude-0/f111/audio/out/` (timing.json, slots.json, clips.json, segments.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt).

**fal-Adressen nicht im Repo (öffentlich).** Die Liste der gewählten Takes und der Musik (Zeilen `vo-tNN <url>` und `music Mn <url> <vocals_url>`) liegt in `/tmp/claude-0/f111/audio/fal_urls.txt` und als Kopie in `/home/user/f111/audio-urls.txt`; alle verworfenen Varianten in `/tmp/claude-0/f111/audio/fal_urls_alt.txt`. `fetch_work.sh` liest `$F111URLS`, sonst `/home/user/f111/audio-urls.txt`, sonst `<work_dir>/fal_urls.txt`, holt Takes, Musik + Vocals-Stems, zieht die Stems ab, kopiert die SFX aus der Bibliothek und richtet die Takes aus. Frischer Container: Liste nach `/home/user/f111/` legen, dann `bash rerun.sh`.

## Stand 24.12.2026: PLATZHALTER-FASSUNG (alle fünf Clips noch stumme Slots)
- Dauer **972,98 s (16:13,0)**. Letztes VO-Wort endet bei 956,98 s, Endkarte **957,98–972,98 s** (15 s).
- Mix: **-14,0 LUFS, True Peak -1,9 dBTP** (m4a: -14,0 / -1,5), LRA 3,4.
- Untertitel: 584 Cues, je eine Zeile, höchstens 34 Zeichen (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern: 2027, 2040, nearly $2 trillion, $2,000, $20,000 („Brundage donates twenty thousand.“), 40%, June 28, December 2, 100 (of those people), 97, 50 (today), Grand Theft Auto VI. „ten times“, „ten years“, „five weeks“, „three months“, „eight of the ten“ bleiben Wörter (Bilder des Films, unter zehn). Clip-Untertitel = Wortlaut aus clips_cfg.json `cues`, heute über den stummen Slot verteilt; mit echtem Clip per Zwangsausrichtung auf das erste Wort jeder Zeile.
- Kapitel: H 0:00,7 · 1 1:31,4 · 2 2:31,3 · 3 5:36,2 · 4 8:45,1 · 5 11:09,9 · S 14:41,2. Der Hook geht ohne Abschnittspause in Kapitel 1 über (REGELN §4); nur die Musik blendet dort über.
- Kein `[pause]`. Atem: +0,3 s nach „Twenty twenty-seven,“ in t00 (automatisch, `year_breaths`).

## timing.json für das Bild
- `sections` = Takes t00…t37 (`.sec` = Kapitel H, 1, 2, 3, 4, 5, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt: H.01–H.26, 1.01–1.16, 2.01–2.42, 3.01–3.57, 4.01–4.45, 5.01–5.60, S.01–S.25 (271 Sätze), dazu die Slot-Zeilen C4/C5/C2/C1/C3 und END; jede Zeile mit `start`, `end`, `gap_after`, `take`.
- `clips` / `slots`: die fünf Interview-Slots (kind `clip`; heute alle `placeholder: true`, `version` „CLIP PLACEHOLDER“), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; mit echtem Clip zusätzlich `file`, `file_in_s`, `file_out_s`.
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls`, `course_line`, `end_screen`, `levels` (Kapitel), `breaths`.

## Die fünf Clip-Slots (Filmreihenfolge C4 · C5 · C2 · C1 · C3)
Pro Stelle zwei Einträge in segments.json: Einleitungs-Take (`lead`, läuft immer) und Slot (`slot`, `est_dur`). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Cn.wav`** (heute): stummer Slot `placeholder: true` in geschätzter Länge, 0,9 s Luft davor und danach; die Musik duckt dort wie unter einem Clip (8 dB unter dem Pegel unter der Stimme).
- **mit Clip**: `bash rerun.sh <clipdir>`. Die Schnitte kommen vom Branch `f111-clips` als **K1–K5**; clips_wav.py findet `<id>*` oder `<alias>*` (.mp4/.mov/.m4a/.wav). **Annahme: K1=C4, K2=C5, K3=C2, K4=C1, K5=C3 (Filmreihenfolge, clips_cfg.json `alias`) — vor dem ersten echten Lauf gegen das README von f111-clips prüfen.** Originalton in eigener Länge, auf den Sprechpegel der Stimme; alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, lines). Vorher in clips_cfg.json `transcript`, `cues`, `align` auf das tatsächlich Gesagte im Schnitt korrigieren. Clips nie ins Repo.

| ID | Slot heute | geschätzt | Einleitung | Sprecher | Bauchbinde |
|---|---|---|---|---|---|
| C4 (K1) | 70,01–80,51 (1:10,0) | 10,5 s | t02 „…make a discovery.“ | Jack Clark | JACK CLARK · ORIGINAL FOOTAGE · INSTITUTE FOR ETHICS IN AI, OXFORD · MAY 2026 |
| C5 (K2) | 288,85–295,35 (4:48,9) | 6,5 s | t11 „…a new kind of company.“ | Jack Clark | wie C4 |
| C2 (K3) | 396,35–401,35 (6:36,4) | 5 s | t15 „…or people losing their jobs?“ | Daniel Kokotajlo | DANIEL KOKOTAJLO · ORIGINAL FOOTAGE · LEX FRIDMAN PODCAST · DEC 2026 |
| C1 (K4) | 696,19–704,19 (11:36,2) | 8 s | t26 „…Even Grand Theft Auto Six.“ | Ege Erdil (Frage: Dwarkesh Patel) | EGE ERDIL · ORIGINAL FOOTAGE · DWARKESH PODCAST · NOV 2026 (QUESTION: DWARKESH PATEL) |
| C3 (K5) | 751,80–761,80 (12:31,8) | 10 s | t28 „…ten years of progress in six months?“ | Ege Erdil | EGE ERDIL · ORIGINAL FOOTAGE · DWARKESH PODCAST · NOV 2026 |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die vier `[MID-ROLL]`-Fragen beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel. Mit echten Clips verschieben sich die Zeiten um die Differenz echte − geschätzte Länge der Clips davor.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | What is actually written on next year? (1.16) | 149,51 | 149,81 = **2:29:24** | 1,77 s |
| 2 | Which one would you back right now? (2.42) | 334,43 | 334,73 = **5:34:22** | 1,76 s |
| 3 | Who will that be? (3.57) | 523,31 | 523,61 = **8:43:18** | 1,76 s |
| 4 | What does the most patient skeptic write on it? (4.45) | 668,11 | 668,41 = **11:08:12** | 1,76 s |

Abstände 3:04,9 · 3:08,9 · 2:24,8, danach 4:49,6 bis zur Endkarte.

Abo-Aufrufe: t16 402,34–431,73 (6:42,3, „Will you take it with us? Subscribe.“) und t36 941,74–950,03 (15:41,7, „Will you watch them with us? Subscribe.“, vor der Endkarte). Kurs-Satz („Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the description.“): t17 432,54–438,68 (7:12,5) und t37 950,84–956,98 (15:50,8; t37 = dieselbe Datei wie t17).

## Musik (music/cues.json, music/prompts.json)
Sieben neue Lyria-3.5-Tracks (`google/lyria-3.5`), Stil: helles Winter-Underscore, Pads, Filzklavier, Celesta/Spieluhr, Glockenspiel, Harfe, Frost-Schimmer; ohne Schlagwerk, ohne Schellen, ohne Stimmen, kein Weihnachtslied. Ein Track pro Kapitelblock; Wechsel am Hook-Ende (Überblendung 3 s), an den vier Mid-Roll-Schnitten (hart, 1,4 s) und zum Schluss:
M0 Hook 0,00 · M1 Kapitel 1 ab „For thousands of years“ (90,8) · M2 Kapitel 2 ab MR1 149,81 · M3 Kapitel 3 ab MR2 334,73 · M4 Kapitel 4 ab MR3 523,61 · M5 Kapitel 5 ab MR4 668,41 · M6 Schluss ab „So how much of next year's“ (880,2), blendet über der Endkarte aus (958,0–972,0).
- Lyria liefert 1:33–3:00 je Track, egal welche Länge verlangt wird. M2 (186 s Block), M3 (190 s) und M5 (215 s) werden **einmal geschleift**: mix.py schneidet das 5–9 s lange Ausklingen am Trackende ab (1-s-Pegel 12 dB unter dem Median) und blendet 3 s über. Nahtstellen etwa bei 5:19 (M2), 8:19 (M3), 13:58 (M5).
- M3 v1 hat Lyria über seinen Inhaltsfilter abgelehnt (ohne Grund); v2 mit allgemeiner gefasster Stimmung (prompts.json `note`).
- M6 v1 hatte einen starken Vocals-Stem (-9,4 dB, 89 von 114 s über -20 dB, Verdacht auf Stimm-Pads): ersetzt durch v2 (nur Streicher, Klavier, Celesta).
- Vocals-Stem (fal-ai/demucs htdemucs) gegen den Mix, abgezogen: M0 -15,8 · M1 -23,4 · M2 -25,4 · M3 -28,9 · M4 -20,9 · M5 -18,6 · M6 -14,5 dB. M0, M5, M6 beim Hören auf Reste prüfen (REGELN §13.14).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), ausgewählt ohne Hören, 8 in 16 Minuten, kein Bett:
- 149,66 / 334,58 / 523,46 / 668,26 boom_soft nach den vier Mid-Roll-Fragen
- 133,28 glass_hum nach „A weekend beat a season.“ (auf 0,46 s gekürzt, Lücke)
- 156,02 pages nach „Flip it forward, one page at a time.“ (ein Blättern)
- 873,32 pencil nach „Write it on the last page of your new calendar.“ (ein Bleistiftstrich)
- 941,01 shimmer_rings nach „…what you did with your one year.“ (vor dem letzten Abo-Aufruf)

## Prüfungen
- 38 Takes, keiner fehlt, keiner abgeschnitten (Stimme beginnt 0,04–0,16 s nach Dateianfang, endet mindestens 0,16 s vor Dateiende, letzte 20 ms -83 dBFS oder leiser).
- Whisper (fal-ai/wizper) über alle gewählten Takes gegen das Skript (`python3 whisper_check.py segments.json wizper.json`, wizper.json in /tmp/claude-0/f111/audio): **FAIL: none**. Geduldet: t31 „twenty thousand.“ schreibt Whisper als „$20,000“ (kein „dollars“ gesprochen, TOLERATE). Normalisierung für Ordnungszahlen, %, Billionen, Namen (Kokotajlo, Erdil, Anthropic's).
- Retakes (v1 -> gewählt):
  - t02 „Not someday.“ -> Whisper „Not Sunday“ (seeds 4301, 4303) -> seed 4302 („some day“).
  - t30 „the Nobel.“ -> Whisper „the noble“ (4301, 4303) -> seed 4302.
  - Hauch (`check_takes.py`) bei t00 „Your paycheck.“, t06 „It won.“, t14 „It sounds logical.“, t23 „A job.“, t32 „This one can.“ -> jeweils seed 4302, danach unauffällig.
  - t16 „Is your job safe, then?“ blieb in allen Varianten hauchig (4301 +5,6 · 4302 +6,4 · 4303 +8,4 · `[calm, conversational]` 4301 +9,5 / 4302 +6,2 und „Subscribe.“ +12,7). Gewählt: die Frage als eigener Absatz im Stimmtext (`RETAKE`, Wortlaut gleich), seed 4301, **+5,2** (knapp über der Grenze 5, -3,1 dB): Ohr-Punkt.
- Hauch sonst: kein Satz markiert; höchster Wert t09 „There will still be people in it, too.“ +7,0 bei normalem Pegel (nicht markiert), dann t00 +4,8.
- Sprechtempo Median 167 wpm; schnell: t17/t37 Kurs-Satz 215 wpm (alle seeds 210–215; wie #102/#105 geduldet).
- Mix -14,0 LUFS, True Peak -1,9 dBTP (m4a -1,5); Untertitel 584 Cues ≤ 34 Zeichen, nie mehr als eine Zeile; timing.json 0,24 MB.

## Ohr-Abnahme offen
t16 („Is your job safe, then?“ leicht hauchig; Absatz davor und danach: klingt die Pause natürlich?), t02 („Not someday.“ als „some day“), t30 („the Nobel.“), t17/t37 (Tempo Kurs-Satz), t00 (Atem nach „Twenty twenty-seven,“), Musik M0/M5/M6 (Vocals-Reste), die drei Schleifen-Nähte (≈5:19, 8:19, 13:58), Musikwechsel an den Mid-Roll-Schnitten, SFX-Auswahl (pages, pencil, glass_hum gekürzt auf 0,46 s). Mit den echten Clips: Alias K1–K5, Clip-Pegel, Wortlaut der cues.

## Kosten (fal)
Stimme 38 Takes 13.326 Zeichen ≈ 1,07 $; Retakes 22 Varianten ≈ 8.700 Zeichen ≈ 0,70 $; Whisper ≈ 52 Läufe < 0,10 $; Musik Lyria 3.5: 8 berechnete Tracks (7 + M3 v2 + M6 v2; M3 v1 abgelehnt) ≈ 0,80 $; demucs 8 Läufe ≈ 1.150 s Audio, höchstens ≈ 0,80 $ (0,0007 $/s). Zusammen ≈ 3,5 $ (obere Schätzung).
