# Film 117 · Ton (audio/)

„AI Will Make Your Body Age Backwards“. Pipeline von #105 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Jeder Take beginnt mit `[calm, conversational]`, sonst keine Regie-Tags, kein Flüstern, kein `[softly]`/`[whispers]`.

Ablauf: `vo_from_skript.py` (skript/vo-v6.txt -> skript/vo-v6-ton.txt, setzt den Clip-Wortlaut aus clips_cfg.json ein) -> `make_segments.py` (-> segments.json, 46 Takes + 5 Clip-Slots) -> Takes über fal (fal_urls.txt = gewählter Take je ID) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (`whisper_local.py` = faster-whisper medium.en lokal über alle Takes, dazu fal-ai/wizper über t00–t15; `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (mix.wav/.m4a) -> `subs.py` (subtitles.ass/.srt). Ein Befehl: `bash rerun.sh ../../clips` (frischer Container: `fetch_work.sh` läuft vorher von selbst). Arbeitsordner /tmp/claude-0/f117/audio, Finale in `out/`.

## Stand 23.12.2026: C4 + C6 echt, C7 · C3 · C14 Platzhalter
- Dauer **1044,54 s (17:24,5)**. Letztes VO-Wort endet bei 1028,54 s, Endkarte **1029,54–1044,54 s** (15 s).
- Mix: **−14,0 LUFS, True Peak −1,4 dBTP** (m4a: −14,0 / −1,2), LRA 4,0.
- Untertitel: 672 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern, wo sie ein Alter, Jahr oder eine Einheit tragen: 60, 38, 1,000, 11 organ ages, 30 years, 30-year, 20-year, 4 weeks, 3 years, 9 years, 10 years, 50 times, 2.5 to 4 years, 2026, late 2030s, 50s/60s/70s. „nine men“, „one sample“, „a year and a half“, „two decades“, „into two“ bleiben Wörter (wie #105). 29 Satzumbrüche von Hand (`BREAKS`). Clip-Untertitel = clips_cfg.json `cues`.
- Kapitel: H 0:00,7 · 1 0:54,1 · 2 1:51,4 · 3 4:30,2 · 4 8:00,0 · 5 [LÖSUNG] 10:13,9 · 6 13:37,4 · S 15:19,3. Der Hook geht ohne Abschnittspause in Kapitel 1 über (REGELN §4).
- Atem: Kurs-Satz (t25, t45) +0,25 s nach „made?“ und +0,2 s nach „soon.“ (`BREATH`; der Satz läuft auf jedem seed mit 215–228 wpm).
- Die Schnitte liegen nur lokal in `films/117-ai-will-make-your-body-age-backwards/clips/` (in `films/117-…/.gitignore`). **Nie ins Repo, auch keine fal-Adressen der Clips.** C3/C7/C14 vom iMac dorthin legen (`C3.mp4`, `C7.mp4`, `C14.mp4`), dann `bash rerun.sh ../../clips`: jeder gefundene Clip ersetzt seinen stummen Slot in eigener Länge, alles danach rückt nach. Vorher `transcript`/`cues`/`align` in clips_cfg.json auf den echten Schnitt prüfen.

## timing.json für das Bild
- `sections` = Takes t00…t45 (`.sec` = Kapitel H, 1–6, S; Flags `midroll_after`, `lead_for`, `cta`, `course`, `solution`, `partner`), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel: H.01–H.18, 1.01–1.16, 2.01–2.40, 3.01–3.53, 4.01–4.39, 5.01–5.51, 6.01–6.25, S.01–S.33 (275 Sätze), dazu die Slot-Zeilen C7/C4/C3/C6/C14 und END; jede Zeile mit `start`, `end`, `gap_after`, `take`.
- `clips` / `slots`: die fünf Interview-Slots (kind `clip`, `placeholder` true/false), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; echte Clips zusätzlich `file`, `file_in_s`, `file_out_s` (Bild nimmt denselben Ausschnitt).
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls` (t24, t44), `course_line` (t25) + `course_lines` (t25, t45), `solution` (t27, 613,92–635,88), `partner_mentions` (Life Unlimited: t15, t41), `end_screen`, `levels`, `breaths`.

## Die fünf Clip-Slots

| ID | Slot | Länge | Einleitung (Take) | Sprecher | Quelle | Stand |
|---|---|---|---|---|---|---|
| C7 | 235,59–247,59 (3:55,6) | 12,0 s geschätzt | t10 „…every doctor who ever guessed your age.“ | Alex Zhavoronkov | CIcRu_wUOE0 49:38–49:50 | **Platzhalter** (stumm) |
| C4 | 343,01–357,99 (5:43,0) | 14,98 s | t14 „The Harvard lab behind that experiment explained it like this.“ | Harvard Medical School (kein Personenname) | PYjPqq8P70s 4:06,0–4:21,0 | **echt** (C4.mp4) |
| C3 | 409,87–424,87 (6:49,9) | 15,0 s geschätzt | t16 „…an unusual promise.“ | Shinya Yamanaka | wo1otwG2nu0 0:40–1:05 | **Platzhalter** |
| C6 | 725,75–739,53 (12:05,7) | 13,78 s | t31 „Even the man whose machines designed rentosertib says so.“ | Alex Zhavoronkov | CIcRu_wUOE0 35:57,2–36:11,0 | **echt** (C6.mp4) |
| C14 | 858,45–873,45 (14:18,4) | 15,0 s geschätzt | t37 „…he sent his own sample to several test makers.“ | Matt Kaeberlein | 8mlRkXZFvi8 7:28–7:48 | **Platzhalter** |

- **C4** (C4.mkv, Datei 5,95–20,92 s): beginnt auf „We“, endet nach „again“ vor „And if we can do that“. Die Quelle hat ein **Musikbett** (≈ −29 dB unter Sprache −9 dB): Ton = Demucs-Vocals-Stem (fal-ai/demucs htdemucs_ft, shifts 4), Musik danach ≈ −44 dB, Sprache unverändert. Daneben `C4-originalton.mp4` mit dem Originalmix. Wortlaut nach Gehör (wizper + Whisper): „like **lines** of a recipe“ (clips-kandidaten.json schreibt „parts“). Clip-Gain −9,9 dB auf den Sprechpegel der Stimme. Bauchbinde nur „HARVARD MEDICAL SCHOOL · 2023“ / „ORIGINAL FOOTAGE“.
- **C6** (C6.webm, Datei 7,22–21,00 s): beginnt auf „There“ (Whisper-geprüft, kein „that“ davor), endet nach „…in a proper clinical trial.“ in der stillen Pause vor „So there is nothing out there…“. Der zweite Satz (Wiederholung, bis 24,44 s) ist weggelassen, damit der Clip in 4–15 s bleibt; der volle Schnitt (17,24 s) liegt als `clips/C6-voll.mp4` daneben. Pausen in der Quelle digital still (−90 dB, kein „äh“), keine fremde Stimme, keine Musik. Clip-Gain −0,8 dB.
- Platzhalter-Längen (est_dur): C7 12 s (Quellfenster 12 s), C3 15 s, C14 15 s (36 gesprochene Wörter inkl. neun Zahlen ≈ 13–15 s). Die Musik duckt dort wie unter einem Clip, die Clip-Untertitel sind über den Slot verteilt.
- Bauchbinden (clips_cfg.json `lt_name` groß, `lt_sub` klein): ALEX ZHAVORONKOV / ORIGINAL FOOTAGE · INSILICO MEDICINE · THE BIOCENTURY SHOW, DEC 2026 · SHINYA YAMANAKA / ORIGINAL FOOTAGE · NOBEL LAUREATE · NOBEL PRIZE, 2017 · MATT KAEBERLEIN / ORIGINAL FOOTAGE · OPTISPAN · MARCH 2025.
- `tools/clip_check.py out/clips.json out/timing.json`: 5 Clips, 70,8 s von 1045 s = **6,8 %, GRÜN**.
- **Offen, Quellregel:** C7 + C6 kommen aus demselben Video (CIcRu_wUOE0): 12 + 13,8 ≈ 25,8 s, die Regel (clip-schritt.md) sagt höchstens 20 s pro Quelle. clip_check sieht es nicht, weil die beiden URLs sich durch `&t=` unterscheiden. Lösung braucht eine Skript-/Clip-Entscheidung (C6 ≤ 8 s oder ein Clip aus anderer Quelle).

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die fünf `[MID-ROLL]`-Marken aus vo-v6 beenden ihre Takes; danach 1,7 s Luft, boom_soft, Bildschnitt und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | Now a machine looks, and it needs surprisingly little. (1.16) | 109,63 | 109,93 = **1:49:28** | 1,77 s |
| 2 | But what is actually moving, while one of those clocks runs ahead? (2.40) | 268,39 | 268,69 = **4:28:21** | 1,81 s |
| 3 | What if a machine skipped the switches altogether, and went straight for something you could swallow? (3.53) | 478,18 | 478,48 = **7:58:14** | 1,81 s |
| 4 | Which part of you would feel it first? (4.39) | 612,11 | 612,41 = **10:12:12** | 1,81 s |
| 5 | And that whole future rests on one thing. (5.51) | 815,59 | 815,89 = **13:35:27** | 1,79 s |

Abstände 2:38,8 · 3:29,8 · 2:13,9 · 3:23,5; der letzte 3:33,6 vor der Endkarte. **Offen:** Mid-Roll 1 liegt bei 1:49,9, REGELN §3.9 / `tools/midroll_punkte.py` verlangen frühestens 2:00 (die Marke steht so im fertigen Skript). midroll_punkte.py findet als stärkste Kandidaten MR2 (2,70) und MR3 (2,90), MR4 (2,30) steht in seiner Liste; genommen sind die Skript-Marken.

Abo-Aufrufe: t24 567,92–581,05 (9:27,9) und t44 1010,46–1021,32 (16:50,5). Kurs-Satz: t25 581,93–588,45 (9:41,9) und t45 1022,20–1028,54 (17:02,2). [LÖSUNG] t27 ab 613,92 (10:13,9). Life Unlimited: t15 (5:59,0), t41 (15:47,6).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), nur aus sfx-bibliothek/akzent, ohne Hören gewählt, 8 in 17 Minuten, kein Bett:
- 109,78 / 268,54 / 478,33 / 612,26 / 815,74 boom_soft nach den fünf Mid-Roll-Fragen
- 264,31 tick nach „a clock can move.“
- 317,15 pages nach „It had only been misfiled.“ (eine Seite blättert, Bild vom Buch)
- 1009,73 shimmer_rings nach dem Kernsatz „…something is learning to show it where to look.“
- verworfen: glass_hum nach „The cell has just lost its place.“ (nur 0,4 s Luft).

Musik (music/cues.json; acht vorhandene Lyria-3.5-Tracks, Vocals-Stem abgezogen mit strip_vocals.py, je flach gepegelt; Wechsel am Hook-Ende als Überblendung, an den fünf Mid-Roll-Schnitten und am Urteil):
M0 Hook 0,00 (#98 M0) · M1 Kapitel 1 ab „That sounds like a question for a laboratory“ 53,5 (#98 M1) · M2 ab MR1 109,93 (#98 M2) · M3 ab MR2 268,69 (#98 M3) · M4 ab MR3 478,48 (#98 M4) · M5 [LÖSUNG] ab MR4 612,41 (#87 M2, „the turn, a hint of hope“; Vocals −17,5 dB im Original, abgezogen) · M6 ab MR5 815,89 (#87 M5, Vocals −23 dB, abgezogen) · M7 Schluss ab „So the verdict is this“ 918,3 (#88 M6, wird leicht warm), blendet über die Endkarte aus. M2, M3, M5 laufen länger als der Track und werden mit 3 s Überblendung geschleift. Musik duckt 7 dB unter der Stimme, unter jedem Clip-Slot (echt oder Platzhalter) weitere 8 dB.

## Takes und Prüfungen
- 46 Takes (t00–t45), 16.120 Zeichen gesendet, keiner fehlt, keiner abgeschnitten (Stimme beginnt ≥ 0,04 s nach Dateianfang, letzte 20 ms ≤ −84 dBFS).
- Whisper über **alle** Takes gegen das Skript: lokal faster-whisper medium.en (`whisper_local.py` -> whisper_local.json), dazu fal-ai/wizper über t00–t15 (wizper.json). `python3 whisper_check.py segments.json whisper_local.json` -> **FAIL: none**. Geduldet (`TOLERATE`, nur Schreibweise): Zhavoronkov's/„Zavaronkov's“, Insilico/„in silico“, rentosertib/„rentosatib“ und „rent assertib“, Kaeberlein/„Kaberlein“, superintelligence/„super intelligence“, patients/„patient's“, mail-in/„mailing“, waitlist/„wait list“, t01 ein angehängtes „you“ auf der Schlussstille (Whisper-Artefakt, wizper hört den Take Wort für Wort).
- **Retakes (v1 -> gewählt), 15 Varianten erzeugt, 5 übernommen:** t14 sagte „lad“ statt „lab“ (wizper und Whisper) -> seed 4302 (alle drei seeds sagen „lab“) · t17 „The switches were real.“ hauchig (+6,9) -> seed 4303 (+5,4) · t42 „The cut.“ hauchig (+5,6) -> seed 4303 (unmarkiert) · t25/t45 Kurs-Satz v1 224 wpm und zweimal derselbe Take -> t25 seed 4302 (215 wpm), t45 seed 4304 (224 wpm), plus Atem (oben). Probiert und v1 behalten: t18 „Machines don't search like that.“ und t28 „By sixty, much of it has turned to fat.“ (+6,6…+7,2 auf allen drei seeds: Zischlaute, kein Hauch).
- Hauch (`check_takes.py`): übrig t18 +6,6 und t28 +6,3 (s. o.), t17 +5,4.
- Sprechtempo Median 182 wpm (Wörter pro Take-Dauer).
- Mix −14,0 LUFS, True Peak −1,4 dBTP (m4a −1,2); Untertitel 672 Cues ≤ 34 Zeichen; clip_check GRÜN.

## Ohr-Abnahme offen
t14 (seed 4302, „lab“), t17/t42 (Retakes), t18/t28 (Zischlaute oder Hauch?), t25/t45 (Kurs-Satz mit Atem), Aussprache Zhavoronkov / rentosertib / Kaeberlein / Insilico, C4 (Vocals-Stem: Artefakte?), Musik M5/M6 (Vocals-Reste nach dem Abzug), Schleifen in M2/M3/M5, Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (tick, pages).

## Kosten (fal)
Stimme 46 Takes 16.120 Zeichen + 15 Retake-Varianten ≈ 4.800 Zeichen; wizper 16 Läufe; Demucs C4 (1 Lauf); Musik 0 $ (wiederverwendet); Whisper lokal.
