# Film 117 · Ton (audio/)

> **Stand 29.12.2026, Fassung v13 (Konto B).** 44 Takes t00 bis t43, 49 Einträge mit den Clip-Slots, 17:25,4 mit Endbild, letztes Wort 17:09,4 Fünf Werbepausen (nach t06, t12, t20, t28, t32). Am Abend 16 Takes neu, weil sie britisch klangen (`tools/akzent_check.py`), 14 davon mit dem Tag `[American accent]`: jetzt 32 mit r, 0 ohne r, 4 unklar, 8 zu kurz zum Messen. Die Seeds stehen in `make_segments.py`. Alles unter „v6“ weiter unten ist Geschichte.
> Take-Adressen, Musik-Adressen und Akzente liegen im privaten Repo unter `uebergabe/117-ton/`, nie hier. Die Clip-Slots haben schon die Länge der echten Schnitte, sind aber still, bis die Schnitte da sind. Danach nur noch `bash rerun.sh <clips>`.
> Geprüft: jedes Wort mit Whisper (fal-ai/wizper) gegen das Skript, kein Versprecher. Mix −14,0 LUFS, −1,3 dBTP.

„AI Will Make Your Body Age Backwards“. Pipeline von #105 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Jeder Take beginnt mit `[calm, conversational]`, sonst keine Regie-Tags, kein Flüstern, kein `[softly]`/`[whispers]`.

Ablauf: `vo_from_skript.py` (skript/vo-v6.txt -> skript/vo-v6-ton.txt, setzt den Clip-Wortlaut aus clips_cfg.json ein) -> `make_segments.py` (-> segments.json, 46 Takes + 5 Clip-Slots) -> Takes über fal (fal_urls.txt = gewählter Take je ID) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (`whisper_local.py` = faster-whisper medium.en lokal über alle Takes, dazu fal-ai/wizper über t00–t15; `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (mix.wav/.m4a) -> `subs.py` (subtitles.ass/.srt). Ein Befehl: `bash rerun.sh ../../clips` (frischer Container: `fetch_work.sh` läuft vorher von selbst). Arbeitsordner /tmp/claude-0/f117/audio, Finale in `out/`.

## Stand 24.12.2026: alle fünf Clips echt (Master-Fassung)
- Dauer **1036,78 s (17:16,8)**. Letztes VO-Wort endet bei 1020,78 s, Endbild **1021,78–1036,78 s** (15 s, Studio 17:01:23).
- Mix: **−14,0 LUFS, True Peak −1,4 dBTP** (m4a: −14,0 / −1,2), LRA 3,9.
- Untertitel: 667 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern, wo sie ein Alter, Jahr oder eine Einheit tragen: 60, 38, 1,000, 11 organ ages, 30 years, 30-year, 20-year, 4 weeks, 3 years, 9 years, 10 years, 50 times, 2.5 to 4 years, 2026, late 2030s, 50s/60s/70s. „nine men“, „one sample“, „a year and a half“, „two decades“, „into two“ bleiben Wörter (wie #105). 29 Satzumbrüche von Hand (`BREAKS`). Clip-Untertitel = clips_cfg.json `cues`, per pocketsphinx auf den echten Schnitt gelegt.
- Kapitel: H 0:00,7 · 1 0:54,1 · 2 1:51,0 · 3 4:27,3 · 4 7:55,4 · 5 [LÖSUNG] 10:09,3 · 6 13:30,4 · S 15:11,5. Der Hook geht ohne Abschnittspause in Kapitel 1 über (REGELN §4).
- Atem: Kurs-Satz (t25, t45) +0,25 s nach „made?“ und +0,2 s nach „soon.“ (`BREATH`; der Satz läuft auf jedem seed mit 215–228 wpm).
- Die Schnitte liegen nur lokal in `films/117-ai-will-make-your-body-age-backwards/clips/` (in `films/117-…/.gitignore`). **Nie ins Repo, auch keine fal-Adressen der Clips.** Dort: `C3.mp4`, `C7.mp4`, `C14.mp4` (Downloads von Jakobs MacBook, ganze Dateien; C7/C14 AV1/Opus → H.264/AAC, C3 Video kopiert, Opus → AAC, Zeitbasis unverändert), `C4.mp4` + `C4-bild.mp4` (Bild bis 1,2 s nach dem Out-Punkt), `C6.mp4`. `bash rerun.sh ../../clips` schneidet nach clips_cfg.json `in`/`out`.

## timing.json für das Bild
- `sections` = Takes t00…t45 (`.sec` = Kapitel H, 1–6, S; Flags `midroll_after`, `lead_for`, `cta`, `course`, `solution`, `partner`), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel: H.01–H.18, 1.01–1.16, 2.01–2.40, 3.01–3.53, 4.01–4.39, 5.01–5.51, 6.01–6.25, S.01–S.33 (275 Sätze), dazu die Slot-Zeilen C7/C4/C3/C6/C14 und END; jede Zeile mit `start`, `end`, `gap_after`, `take`.
- `clips` / `slots`: die fünf Interview-Slots (kind `clip`, `placeholder` true/false), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; echte Clips zusätzlich `file`, `file_in_s`, `file_out_s` (Bild nimmt denselben Ausschnitt).
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls` (t24, t44), `course_line` (t25) + `course_lines` (t25, t45), `solution` (t27, 609,28–631,24), `partner_mentions` (Life Unlimited: t15, t41), `end_screen`, `levels`, `breaths`.

## Die fünf Clip-Slots

| ID | Slot (Film) | Länge | Anteil | Einleitung (Take) | Sprecher | Quelle (Schnitt) | Bild |
|---|---|---|---|---|---|---|---|
| C7 | 236,14–244,70 (3:56,1) | 8,56 s | 0,83 % | t10 „…every doctor who ever guessed your age.“ | Alex Zhavoronkov | CIcRu_wUOE0 49:37,7–49:46,3 | nur Ton (Stimm-Platte c06) |
| C4 | 340,12–355,09 (5:40,1) | 14,98 s | 1,44 % | t14 „The Harvard lab behind that experiment explained it like this.“ | Harvard Medical School (kein Personenname) | PYjPqq8P70s 4:06,0–4:21,0 | Video, Bild-In 0,40 s später |
| C3 | 406,97–420,23 (6:47,0) | 13,26 s | 1,28 % | t16 „…an unusual promise.“ | Shinya Yamanaka | wo1otwG2nu0 0:53,1–1:06,3 | Video |
| C6 | 721,11–732,55 (12:01,1) | 11,44 s | 1,10 % | t31 „Even the man whose machines designed rentosertib says so.“ | Alex Zhavoronkov | CIcRu_wUOE0 35:57,2–36:08,6 | nur Ton (Stimm-Platte c13) |
| C14 | 851,47–865,69 (14:11,5) | 14,22 s | 1,37 % | t37 „…he sent his own sample to several test makers.“ | Matt Kaeberlein | 8mlRkXZFvi8 7:30,4–7:44,6 | Video |

Summe **62,5 s = 6,0 %**. Eigener Film zwischen den Clips: 95,4 · 51,9 · 300,9 · 118,9 s (≥ 45 s). Quelle CIcRu_wUOE0 (C7 + C6): 2 Clips, **20,0 s** (Grenze 20 s).
Wortlaut aus dem echten Ton (faster-whisper medium.en Wortzeiten + fal-ai/wizper über C7/C3/C14, beide gleich; pocketsphinx-Alignment für die Cues):
- **C7** (C7.mp4 1,70–10,26 s): „I can actually predict your age by, you know, photo better than I can predict it by just looking at you.“ Das „So“ davor ist weggelassen (Schnitt am Ende des „o“-Gleitlauts, Whisper hört danach „I can…“), der zweite Satz („Or I can do the same … molecular data“) ist im Download bei „data“ abgeschnitten und fällt weg. Ton im Original ~8 dB leiser als die anderen Clips: Clip-Gain −1,2 dB (C4/C3/C14 −9,9/−8,6/−9,8 dB), alle auf den Sprechpegel der Stimme.
- **C4** (C4.mkv, Datei 5,95–20,92 s): beginnt auf „We“, endet nach „again“ vor „And if we can do that“. Die Quelle hat ein **Musikbett** (≈ −29 dB unter Sprache −9 dB): Ton = Demucs-Vocals-Stem (fal-ai/demucs htdemucs_ft, shifts 4), Musik danach ≈ −44 dB, Sprache unverändert. Daneben `C4-originalton.mp4` mit dem Originalmix. Wortlaut nach Gehör (wizper + Whisper): „like **lines** of a recipe“ (clips-kandidaten.json schreibt „parts“). Bauchbinde nur „HARVARD MEDICAL SCHOOL · 2023“ / „ORIGINAL FOOTAGE“. **Bild-In 0,40 s später** (`pic_in`): die Quelle schneidet bei 0,334 s von den Mäusen auf den Sprecher; der Ton beginnt weiter auf „We used to think“ (ein späterer Ton-In schnitte „We used“ ab), das erste Sprecher-Bild steht 0,4 s unter dem Portal, danach lippensynchron.
- **C3** (C3.mp4 15,05–28,31 s): „After 10 years, I'm going to have a small clinic. I have a medical license and I'm going to hire you as a receptionist. So, don't worry. It's a true story.“ (Whisper und wizper hören „It's **a** true story“; clips-kandidaten schrieb „It's true story“). Endet vor dem Lachen im Saal. Im Schnitt zeigt die Quelle selbst zweimal die zuhörenden Studierenden (Datei 22,4–26,7 s). Nobel-Logo unten rechts, Bauchbinde unten links.
- **C6** (C6.mp4 0–11,44 s): „There is no drug that has conclusively demonstrated the ability to give you one year of life if you are a healthy, optimized individual.“ Gekürzt um „in a proper clinical trial.“ (Satzgrenze in der gegateten Pause), damit C7 + C6 aus demselben Video ≤ 20 s bleiben; die Kernaussage bleibt ganz.
- **C14** (C14.mp4 4,38–18,60 s): „At the time, I was 53 years old, 53 and a half years old chronologically, and the results I got back were 43, 45, 48, 56, 57, 57, 60, 61, 61. So all over the map.“ In-Punkt nach dem Kamerawechsel der Quelle (4,30 s), Ende im Atem vor „completely useless for anything other than entertainment purposes, and I have to say…“ (der Satz läuft weiter und hätte 15 s gesprengt). „I did eight tests“ liegt vor dem Schnitt. Bauchbinde MATT KAEBERLEIN · ORIGINAL FOOTAGE · OPTISPAN PODCAST · 11 MARCH 2025.
- Stimm-Platten C7/C6: clips_cfg.json `word_t` = Wortanfänge im Schnitt (pocketsphinx), c06/c13 zeigen jedes Wort auf seiner Zeit.
- `python3 tools/clip_check.py code/audio/clips.json code/audio/timing.json` (Repo-Werkzeug, 24.12. repariert: eine Quelle = eine YouTube-ID trotz `&t=`; prüft jetzt auch ≥ 45 s eigener Film zwischen den Clips): **GRÜN**.

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die fünf `[MID-ROLL]`-Marken aus vo-v6 beenden ihre Takes; danach 1,7 s Luft, boom_soft, Bildschnitt und Musikwechsel. **24.12.: Mid-Roll 1 von „…it needs surprisingly little.“ (1:49,9) hinter „Eleven separate readings from one sample.“ verschoben** (erste Mid-Roll ≥ 2:00); die Takes bleiben gleich (t04 endet ohnehin am Kapitelende, t05 endet auf 2.09), am alten Platz (1.16 → 2.01) läuft das Bild als kurze Überblendung auf derselben Linie weiter, M1 trägt bis zur neuen Marke.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | Your heart. Your liver. Your brain. Eleven separate readings from one sample. (2.09) | 136,40 | 136,70 = **2:16:21** | 1,84 s |
| 2 | But what is actually moving, while one of those clocks runs ahead? (2.40) | 265,50 | 265,80 = **4:25:24** | 1,81 s |
| 3 | What if a machine skipped the switches altogether, and went straight for something you could swallow? (3.53) | 473,54 | 473,84 = **7:53:25** | 1,81 s |
| 4 | Which part of you would feel it first? (4.39) | 607,47 | 607,77 = **10:07:23** | 1,81 s |
| 5 | And that whole future rests on one thing. (5.51) | 808,61 | 808,91 = **13:28:27** | 1,79 s |

Abstände 2:09,1 · 3:28,0 · 2:13,9 · 3:21,1; der letzte 3:32,9 vor dem Endbild (1021,78 s = 17:01:23).

Abo-Aufrufe: t24 563,28–576,41 (9:23,3) und t44 1002,70–1013,56 (16:42,7). Kurs-Satz: t25 577,29–583,81 (9:37,3) und t45 1014,44–1020,78 (16:54,4). [LÖSUNG] t27 ab 609,28 (10:09,3). Life Unlimited: t15 (5:56,1), t41 (15:39,8).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), nur aus sfx-bibliothek/akzent, ohne Hören gewählt, 8 in 17 Minuten, kein Bett:
- 136,55 / 265,64 / 473,69 / 607,62 / 808,76 boom_soft nach den fünf Mid-Roll-Fragen (MR1 seit 24.12. auf „…from one sample.“)
- 261,41 tick nach „a clock can move.“
- 314,25 pages nach „It had only been misfiled.“ (eine Seite blättert, Bild vom Buch)
- 1001,97 shimmer_rings nach dem Kernsatz „…something is learning to show it where to look.“
- verworfen: glass_hum nach „The cell has just lost its place.“ (nur 0,4 s Luft).

Musik (music/cues.json; acht vorhandene Lyria-3.5-Tracks, Vocals-Stem abgezogen mit strip_vocals.py, je flach gepegelt; Wechsel am Hook-Ende als Überblendung, an den fünf Mid-Roll-Schnitten und am Urteil):
M0 Hook 0,00 (#98 M0) · M1 Kapitel 1 ab „That sounds like a question for a laboratory“ 53,5 bis MR1 (#98 M1, trägt seit 24.12. auch 2.01–2.09) · M2 ab MR1 136,70 (#98 M2) · M3 ab MR2 265,80 (#98 M3) · M4 ab MR3 473,84 (#98 M4) · M5 [LÖSUNG] ab MR4 607,77 (#87 M2, „the turn, a hint of hope“; Vocals −17,5 dB im Original, abgezogen) · M6 ab MR5 808,91 (#87 M5, Vocals −23 dB, abgezogen) · M7 Schluss ab „So the verdict is this“ 910,5 (#88 M6, wird leicht warm), blendet über die Endkarte aus. M2, M3, M5 laufen länger als der Track und werden mit 3 s Überblendung geschleift. Musik duckt 7 dB unter der Stimme, unter jedem Clip-Slot (echt oder Platzhalter) weitere 8 dB.

## Takes und Prüfungen
- 46 Takes (t00–t45), 16.120 Zeichen gesendet, keiner fehlt, keiner abgeschnitten (Stimme beginnt ≥ 0,04 s nach Dateianfang, letzte 20 ms ≤ −84 dBFS).
- Whisper über **alle** Takes gegen das Skript: lokal faster-whisper medium.en (`whisper_local.py` -> whisper_local.json), dazu fal-ai/wizper über t00–t15 (wizper.json). `python3 whisper_check.py segments.json whisper_local.json` -> **FAIL: none**. Geduldet (`TOLERATE`, nur Schreibweise): Zhavoronkov's/„Zavaronkov's“, Insilico/„in silico“, rentosertib/„rentosatib“ und „rent assertib“, Kaeberlein/„Kaberlein“, superintelligence/„super intelligence“, patients/„patient's“, mail-in/„mailing“, waitlist/„wait list“, t01 ein angehängtes „you“ auf der Schlussstille (Whisper-Artefakt, wizper hört den Take Wort für Wort).
- **Retakes (v1 -> gewählt), 15 Varianten erzeugt, 5 übernommen:** t14 sagte „lad“ statt „lab“ (wizper und Whisper) -> seed 4302 (alle drei seeds sagen „lab“) · t17 „The switches were real.“ hauchig (+6,9) -> seed 4303 (+5,4) · t42 „The cut.“ hauchig (+5,6) -> seed 4303 (unmarkiert) · t25/t45 Kurs-Satz v1 224 wpm und zweimal derselbe Take -> t25 seed 4302 (215 wpm), t45 seed 4304 (224 wpm), plus Atem (oben). Probiert und v1 behalten: t18 „Machines don't search like that.“ und t28 „By sixty, much of it has turned to fat.“ (+6,6…+7,2 auf allen drei seeds: Zischlaute, kein Hauch).
- Hauch (`check_takes.py`): übrig t18 +6,6 und t28 +6,3 (s. o.), t17 +5,4.
- Sprechtempo Median 182 wpm (Wörter pro Take-Dauer).
- Mix −14,0 LUFS, True Peak −1,4 dBTP (m4a −1,2); Untertitel 667 Cues ≤ 34 Zeichen; clip_check GRÜN.

## Ohr-Abnahme offen
t14 (seed 4302, „lab“), t17/t42 (Retakes), t18/t28 (Zischlaute oder Hauch?), t25/t45 (Kurs-Satz mit Atem), Aussprache Zhavoronkov / rentosertib / Kaeberlein / Insilico, C4 (Vocals-Stem: Artefakte?), Musik M5/M6 (Vocals-Reste nach dem Abzug), Schleifen in M2/M3/M5, Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (tick, pages).

## Kosten (fal)
Stimme 46 Takes 16.120 Zeichen + 15 Retake-Varianten ≈ 4.800 Zeichen; wizper 16 Läufe; Demucs C4 (1 Lauf); Musik 0 $ (wiederverwendet); Whisper lokal.
