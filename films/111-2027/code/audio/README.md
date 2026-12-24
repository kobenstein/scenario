# Film 111 · Ton (audio/)

„AI Insiders: 2027 Will Feel Like 10 Years“ (The Good Takeoff). Pipeline von #105 (über #113) übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Ein Regie-Tag ganz am Anfang (`[calm, conversational]`, setzt das Register), sonst keine; kein Flüstern, kein `[softly]`/`[whispers]`. Acht Takes neu (Hauch, Wortlaut, siehe Prüfungen); `make_segments.py` hält sie fest (`RETAKE` = Stimmtext, `SEED`). Musik: sieben **neue** Lyria-3.5-Tracks (music/prompts.json; die vorhandenen Tracks früherer Filme sind dunkel/mystisch und passen nicht zu „staunend, hell, Winter/Neujahr“, die von #113 sind ausgeschlossen), Vocals-Stem abgezogen. SFX nur aus der sfx-bibliothek.

Ablauf: `vo_from_skript.py` (skript/skript-v6.md -> vo.txt) -> `make_segments.py` (-> segments.json, 38 Takes t00–t37 + 5 Clip-Slots) -> Takes über fal -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper, `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien in /tmp/claude-0/f111/audio (nicht im Repo), Finale in `/tmp/claude-0/f111/audio/out/` (timing.json, slots.json, clips.json, segments.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt).

**fal-Adressen nicht im Repo (öffentlich).** Die Liste der gewählten Takes und der Musik (Zeilen `vo-tNN <url>` und `music Mn <url> <vocals_url>`) liegt in `/tmp/claude-0/f111/audio/fal_urls.txt` und als Kopie in `/home/user/f111/audio-urls.txt`; alle verworfenen Varianten in `/tmp/claude-0/f111/audio/fal_urls_alt.txt`. `fetch_work.sh` liest `$F111URLS`, sonst `/home/user/f111/audio-urls.txt`, sonst `<work_dir>/fal_urls.txt`, holt Takes, Musik + Vocals-Stems, zieht die Stems ab, kopiert die SFX aus der Bibliothek und richtet die Takes aus. Frischer Container: Liste nach `/home/user/f111/` legen, dann `bash rerun.sh`.

## Stand 24.12.2026 abends: ECHTE CLIPS (C4 · C5 · C2 · C1 · C3 eingebaut)
- Die Schnitte vom Mac (`films/111-2027/clips/mac/K1–K5.mp4` + clips-111.md, in .gitignore; Drive „#111 … > 3 Rohmaterial > clips“) **nie ins Repo**, auch keine fal-Adressen. Mac-Nummern = Skript-IDs: **K1 = C1 (Erdil Spiel), K2 = C2 (Kokotajlo), K3 = C3 (Erdil 10–20 %), K4 = C4 (Clark Nobel), K5 = C5 (Clark Firmen)**; clips_cfg.json `alias` ist darauf korrigiert (die alte Annahme K1=C4 … war falsch). Gebaut aus einem Arbeitsordner mit Slot-Namen: `/tmp/claude-0/f111/clips/C1.mp4 … C5.mp4` (Symlinks auf mac/K1–K5), `bash rerun.sh /tmp/claude-0/f111/clips`; geprüft in timing.json (`slots[].file`) und an Standbildern (C1 Totale/Dwarkesh/Erdil, C2 Kokotajlo, C3 Erdil, C4/C5 Audiokarte Clark).
- Dauer **971,72 s (16:11,7)** (Platzhalter 972,98 s). Letztes VO-Wort endet bei 955,72 s, Endkarte **956,72–971,72 s** (15 s).
- Mix: **-14,0 LUFS, True Peak -1,9 dBTP** (m4a: -14,0 / -1,7), LRA 3,3.
- Clip-Gain auf den Sprechpegel der Stimme (build_vo.py `srms`): C4 -2,1 · C5 -2,8 · C2 -7,9 · C1 -7,0 · C3 -6,0 dB. Im fertigen mix.wav (Integrated LUFS, Clip / 7 s Stimme davor / danach): C4 -13,5 / -15,0 / -13,4 · C5 -13,4 / -13,9 / -12,8 · C2 -13,7 / -14,8 / -13,6 · C1 -13,7 / -13,4 / -13,5 · C3 -14,1 / -13,2 / -13,3: die Clips stehen so laut wie die Stimme.
- Untertitel: 585 Cues, je eine Zeile, höchstens 34 Zeichen (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Clip-Untertitel = Wortlaut der echten Schnitte (`cues`), jede Zeile startet auf ihrem ersten Wort (pocketsphinx-Zwangsausrichtung am Schnitt, bei allen fünf gelungen; C2 `align` „super intelligence“, weil das Wörterbuch „superintelligence“ nicht kennt). Zahlen wie bisher (2027, 2040, nearly $2 trillion, $2,000, $20,000, 40%, June 28, December 2, 100, 97, 50, Grand Theft Auto VI; „ten times“, „ten years“ … als Wörter).
- `tools/clip_check.py`: 5 Clips, 38,7 s von 972 s = **4,0 %, GRÜN**; Abstände 208,3 · 101,0 · 294,8 · 47,6 s (≥ 45 s); TbKkN1cesTo C1 + C3 = 19,35 s (≤ 20 s), 8zIcP5WlShw C4 + C5 = 15,1 s.
- Kapitel: H 0:00,7 · 1 1:29,1 · 2 2:29,0 · 3 5:34,3 · 4 8:42,5 · 5 11:07,3 · S 14:39,9.
- Kein `[pause]`. Atem: +0,3 s nach „Twenty twenty-seven,“ in t00 (automatisch, `year_breaths`).

### Schnitte (Whisper small.en + medium.en Wortzeiten lokal mit faster-whisper, fal-ai/wizper als Gegenprobe bei C3, 10-ms-Pegelkurve, Bildschnitte per ffmpeg `scene`)
| ID | Mac | in–out (Datei) | Länge | Slot | Wortlaut (= `transcript`, Untertitel) | Bild |
|---|---|---|---|---|---|---|
| C4 | K4 | 7,85–16,08 | 8,23 s | 70,01–78,24 (1:10,0) | I think in April 2027, it's plausible that a team of humans and an AI system will make a discovery that will subsequently get a Nobel Prize. | nur Folie → Audiokarte; Schnitt 0,07 s vor „We already see“ (16,15), 60-ms-Ausblendung |
| C5 | K5 | 6,75–13,62 | 6,87 s | 286,58–293,45 (4:46,6) | Later next year, I think we'll see autonomous companies come into existence, which generate tens of millions of dollars in revenue. | nur Folie → Audiokarte; vor „And we'll see…“ |
| C2 | K2 | 7,41–11,70 | 4,29 s | 394,45–398,74 (6:34,4) | The thing is that the people will lose their jobs after the superintelligence, not before. | in = erstes Bild nach dem Bildschnitt Lex Fridman → Kokotajlo (7,407); vor „Because…“ |
| C1 | K1 | 6,55–14,30 | 7,75 s | 693,58–701,33 (11:33,6) | Not a game they were trained to play, but an arbitrary game. – Even GTA VI or something? – End of 2027, probably yes. | Totale (Erdil spricht) 0–2,92 · Dwarkesh nah 2,92–4,88 (Frage) · Erdil nah ab 4,88; Bauchbinde je Einstellung (`lt_windows`). Der Steam-Satz davor (0–6,4) bleibt draußen: er beginnt mitten im Satz, und t26 leitet selbst ein |
| C3 | K3 | 4,55–16,15 | 11,60 s | 748,94–760,54 (12:28,9) | And I think the evidence we have is not sufficient to give, like, high credence on that. I think maybe that's like, I don't know, 10 to 20% likely of happening over the next three years. | Erdil nah, ohne Bildschnitt |

C3 weicht vom alten Skript-Zitat ab („…high credence to that. Maybe that's 10-20% likely to happen…“): gesagt wird „on that“, „likely **of happening**“, dazu „like“ und „I don't know“. Vor „I think maybe“ liegt bei 11,2 s ein sehr kurzes Füllwort (small.en „But“, YouTube-Untertitel „Like“, medium.en und wizper hören nichts): im Untertitel weggelassen. Die Zahl im Bild (5.23 „10–20 %“) passt zum Gesagten.

## timing.json für das Bild
- `sections` = Takes t00…t37 (`.sec` = Kapitel H, 1, 2, 3, 4, 5, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt: H.01–H.26, 1.01–1.16, 2.01–2.42, 3.01–3.57, 4.01–4.45, 5.01–5.60, S.01–S.25 (271 Sätze), dazu die Slot-Zeilen C4/C5/C2/C1/C3 und END; jede Zeile mit `start`, `end`, `gap_after`, `take`.
- `clips` / `slots`: die fünf Interview-Slots (kind `clip`; heute alle `placeholder: true`, `version` „CLIP PLACEHOLDER“), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; mit echtem Clip zusätzlich `file`, `file_in_s`, `file_out_s`.
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls`, `course_line`, `end_screen`, `levels` (Kapitel), `breaths`.

## Die fünf Clip-Slots (Filmreihenfolge C4 · C5 · C2 · C1 · C3)
Pro Stelle zwei Einträge in segments.json: Einleitungs-Take (`lead`, läuft immer) und Slot (`slot`, `est_dur`). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Cn.wav`**: stummer Slot `placeholder: true` in geschätzter Länge (`est_dur`), 0,9 s Luft davor und danach; die Musik duckt dort wie unter einem Clip.
- **mit Clip** (heute alle fünf): `bash rerun.sh <clipdir>`; clips_wav.py findet `<id>*` (C1.mp4 …) oder `<alias>*` (K1.mp4 …, alias = Mac-Nummer, s. o.). Originalton in eigener Länge (`in`/`out` aus clips_cfg.json, 10 ms Ein-, 60 ms Ausblendung), auf den Sprechpegel der Stimme, Musik 8 dB tiefer als unter der Stimme; alles danach rückt nach. Das Bild nimmt denselben Ausschnitt (`slots[].file_in_s/file_out_s`, tools/clipframes.py).

| ID | Slot | Länge | Einleitung | Sprecher | Bauchbinde |
|---|---|---|---|---|---|
| C4 | 70,01–78,24 (1:10,0) | 8,23 s | t02 „…make a discovery.“ | Jack Clark | JACK CLARK · ORIGINAL FOOTAGE · INSTITUTE FOR ETHICS IN AI, OXFORD · MAY 2026 |
| C5 | 286,58–293,45 (4:46,6) | 6,87 s | t11 „…a new kind of company.“ | Jack Clark | wie C4 |
| C2 | 394,45–398,74 (6:34,4) | 4,29 s | t15 „…or people losing their jobs?“ | Daniel Kokotajlo | DANIEL KOKOTAJLO · ORIGINAL FOOTAGE · LEX FRIDMAN PODCAST · DEC 2026 |
| C1 | 693,58–701,33 (11:33,6) | 7,75 s | t26 „…Even Grand Theft Auto Six.“ | Ege Erdil (Frage: Dwarkesh Patel) | EGE ERDIL / DWARKESH PATEL (QUESTION) / EGE ERDIL · ORIGINAL FOOTAGE · DWARKESH PODCAST · NOV 2026 |
| C3 | 748,94–760,54 (12:28,9) | 11,60 s | t28 „…ten years of progress in six months?“ | Ege Erdil | EGE ERDIL · ORIGINAL FOOTAGE · DWARKESH PODCAST · NOV 2026 |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die vier `[MID-ROLL]`-Fragen beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel. Stand echte Clips (timing.json `midrolls`):

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | What is actually written on next year? (1.16) | 147,24 | 147,54 = **2:27:16** | 1,77 s |
| 2 | Which one would you back right now? (2.42) | 332,53 | 332,83 = **5:32:25** | 1,76 s |
| 3 | Who will that be? (3.57) | 520,70 | 521,00 = **8:41:00** | 1,76 s |
| 4 | What does the most patient skeptic write on it? (4.45) | 665,50 | 665,80 = **11:05:24** | 1,76 s |

Abstände 3:05,3 · 3:08,2 · 2:24,8, danach 4:50,9 bis zur Endkarte.

Abo-Aufrufe: t16 399,73–429,12 (6:39,7, „Will you take it with us? Subscribe.“) und t36 940,48–948,77 (15:40,5, „Will you watch them with us? Subscribe.“, vor der Endkarte). Kurs-Satz: t17 429,93–436,07 (7:09,9) und t37 949,58–955,72 (15:49,6; t37 = dieselbe Datei wie t17).

## Musik (music/cues.json, music/prompts.json)
Sieben neue Lyria-3.5-Tracks (`google/lyria-3.5`), Stil: helles Winter-Underscore, Pads, Filzklavier, Celesta/Spieluhr, Glockenspiel, Harfe, Frost-Schimmer; ohne Schlagwerk, ohne Schellen, ohne Stimmen, kein Weihnachtslied. Ein Track pro Kapitelblock; Wechsel am Hook-Ende (Überblendung 3 s), an den vier Mid-Roll-Schnitten (hart, 1,4 s) und zum Schluss:
M0 Hook 0,00 · M1 Kapitel 1 ab „For thousands of years“ (≈ 88,5) · M2 Kapitel 2 ab MR1 147,54 · M3 Kapitel 3 ab MR2 332,83 · M4 Kapitel 4 ab MR3 521,00 · M5 Kapitel 5 ab MR4 665,80 · M6 Schluss ab „So how much of next year's“ (≈ 878,9), blendet über der Endkarte aus (956,7–971,7).
- Lyria liefert 1:33–3:00 je Track, egal welche Länge verlangt wird. M2 (186 s Block), M3 (190 s) und M5 (215 s) werden **einmal geschleift**: mix.py schneidet das 5–9 s lange Ausklingen am Trackende ab (1-s-Pegel 12 dB unter dem Median) und blendet 3 s über. Nahtstellen mit echten Clips etwa bei 5:17 (M2), 8:17 (M3), 13:55 (M5).
- M3 v1 hat Lyria über seinen Inhaltsfilter abgelehnt (ohne Grund); v2 mit allgemeiner gefasster Stimmung (prompts.json `note`).
- M6 v1 hatte einen starken Vocals-Stem (-9,4 dB, 89 von 114 s über -20 dB, Verdacht auf Stimm-Pads): ersetzt durch v2 (nur Streicher, Klavier, Celesta).
- Vocals-Stem (fal-ai/demucs htdemucs) gegen den Mix, abgezogen: M0 -15,8 · M1 -23,4 · M2 -25,4 · M3 -28,9 · M4 -20,9 · M5 -18,6 · M6 -14,5 dB. M0, M5, M6 beim Hören auf Reste prüfen (REGELN §13.14).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), Zeiten Stand echte Clips, ausgewählt ohne Hören, 8 in 16 Minuten, kein Bett:
- 147,39 / 332,68 / 520,85 / 665,65 boom_soft nach den vier Mid-Roll-Fragen
- 131,01 glass_hum nach „A weekend beat a season.“ (auf 0,46 s gekürzt, Lücke)
- 153,75 pages nach „Flip it forward, one page at a time.“ (ein Blättern)
- 872,06 pencil nach „Write it on the last page of your new calendar.“ (ein Bleistiftstrich)
- 939,75 shimmer_rings nach „…what you did with your one year.“ (vor dem letzten Abo-Aufruf)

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
t16 („Is your job safe, then?“ leicht hauchig; Absatz davor und danach: klingt die Pause natürlich?), t02 („Not someday.“ als „some day“), t30 („the Nobel.“), t17/t37 (Tempo Kurs-Satz), t00 (Atem nach „Twenty twenty-seven,“), Musik M0/M5/M6 (Vocals-Reste), die drei Schleifen-Nähte (≈5:19, 8:19, 13:58), Musikwechsel an den Mid-Roll-Schnitten, SFX-Auswahl (pages, pencil, glass_hum gekürzt auf 0,46 s). Echte Clips: Clip-Pegel (gemessen gleich laut wie die Stimme), Schnittkanten (C4 endet 0,07 s vor „We already see“, C2 beginnt 0,04 s vor „The“), Wortlaut der cues (C3-Füllwort bei 11,2 s nicht untertitelt).

## Kosten (fal)
Stimme 38 Takes 13.326 Zeichen ≈ 1,07 $; Retakes 22 Varianten ≈ 8.700 Zeichen ≈ 0,70 $; Whisper ≈ 52 Läufe < 0,10 $; Musik Lyria 3.5: 8 berechnete Tracks (7 + M3 v2 + M6 v2; M3 v1 abgelehnt) ≈ 0,80 $; demucs 8 Läufe ≈ 1.150 s Audio, höchstens ≈ 0,80 $ (0,0007 $/s). Zusammen ≈ 3,5 $ (obere Schätzung).
