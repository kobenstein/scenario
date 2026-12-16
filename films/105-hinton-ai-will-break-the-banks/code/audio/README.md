# Film 105 · Ton (audio/)

„Hinton: AI Will Break the Banks“. Pipeline von #102 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Regie-Tags wie im Skript (`[calm, conversational]`, `[curious]`, `[thoughtful]`, `[warm]`), kein Flüstern, kein `[softly]`/`[whispers]`. Sechs Takes neu (Hauch, Wortlaut, siehe Prüfungen); `make_segments.py` hält sie fest (`RETAKE` = Stimmtext, `SEED`). Musik: sechs vorhandene Lyria-Tracks von #90 und #81, unverändert wiederverwendet (music_urls.txt, Vocals-Stem abgezogen). SFX nur aus der sfx-bibliothek.

Ablauf: `vo_from_skript.py` (skript-v3.md -> skript/vo-v3.txt) -> `make_segments.py` (-> segments.json, 41 Takes + 4 Clip-Slots) -> Takes über fal (fal_urls.txt = gewählter Take je ID) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper, `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien liegen in /tmp/claude-0/f105/audio (nicht im Repo), Finale in `/tmp/claude-0/f105/audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek (frischer Container). **Nach jeder Änderung an einer `[CLIP …]`-Zeile des Skripts oder an clips_cfg.json** (Wortlaut, Quelle, Bauchbinde) zuerst `python3 vo_from_skript.py && python3 make_segments.py`: beide prüfen, dass Skript-Wortlaut und clips_cfg.json `transcript` gleich sind, und segments.json trägt Wortlaut, Quelle und Bauchbinde der Slots nach timing.json (die Takes bleiben bytegleich).

## Stand 16.12.2026 abends: ECHTE CLIPS (K1 · K3 · K4b · K2 eingebaut)
- Die Schnitte (K1.mp4, K2.mp4, K3.mp4, K4b.mp4 und ihre Notizen clips-105.md) liegen nur lokal in `films/105-hinton-ai-will-break-the-banks/clips/` (in .gitignore). **Nie ins Repo, das Repo ist öffentlich; auch die fal-Adressen der Clips nicht.** Frischer Container: Clips von Hand nach `clips/` legen, dann `bash ../tools/rebuild.sh`.
- Dauer **661,50 s (11:01,5)** (Platzhalter-Fassung 660,31 s). Letztes VO-Wort endet bei 645,50 s, Endkarte **646,50–661,50 s** (15 s).
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 4,1.
- Untertitel: 385 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern: 700, 300 days, 27 years, 17 states, $250,000, 2 business days, $50, 2025; A.I. -> AI (auch „AI-driven“). „three banks“, „Five years ago“, „one“ bleiben Wörter (wie #102). 48 Satzumbrüche von Hand (`BREAKS`), damit keine Phrase zerrissen wird. Clip-Untertitel = Wortlaut der echten Schnitte (clips_cfg.json `cues`), jede Zeile startet auf ihrem ersten Wort (pocketsphinx-Zwangsausrichtung am Schnitt, bei allen vier gelungen); kein „Mhm“ in K2.
- Bild und Master (`bash ../tools/rebuild.sh`, F105_PLATE_SRC=/home/user/th105/r2/a-raw.png, 45 min auf 4 Kernen, JOBS=3): `/tmp/claude-0/f105/out/master.mp4` (1920×1080, 30 fps, 661,50 s, Ton −14,0 LUFS / −1,2 dBTP aus mix.m4a kopiert, faststart), Untertitel-Check REGELN §14.4 3/3 eingebrannt (0:10,1 · 5:23,6 · 10:44,8); Vorschau `preview/film.mp4` (eine Datei, 1280×720, crf 28, maxrate 680k, AAC 64k, faststart) + `poster.jpg` (1280 px). Die AAC-64k-Vorschau überschwingt an 11 Stellen bis +1,9 dBFS (93 Samples, Neukodierung); der Master ist sauber.
- Kapitel: H 0:00,7 · 1 0:57,4 · 2 2:50,8 · 3 5:04,9 · 4 7:26,4 · S 9:41,0. Der Hook geht ohne Abschnittspause in Kapitel 1 über (0,84 s, REGELN §4).
- `[pause]` = 1,5 s Stille (nach t36, vor dem Kernsatz „Splitting your savings protects you.“; gemessen 1,58 s).
- Atem: +0,3 s im letzten Satz vor „It is worth guarding together.“ (`BREATH`, der Take spricht ihn mit 190 wpm).

## timing.json für das Bild
- `sections` = Takes t00…t40 (`.sec` = Kapitel H, 1, 2, 3, 4, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt: H.01–H.21, 1.01–1.32, 2.01–2.32, 3.01–3.37, 4.01–4.31, S.01–S.23 (176 Sätze), dazu die Slot-Zeilen K1/K3/K4b/K2 und END; jede Zeile hat `start`, `end`, `gap_after`, `take`. Satzende: . ? ! (auch vor schließendem Anführungszeichen), „A.I.“ nur vor einem Großbuchstaben; jedes Take-Ende schließt einen Satz.
- `clips` / `slots`: die vier Interview-Slots (kind `clip`; heute alle `placeholder: false`, `version` „CLIPS“), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; mit echtem Clip zusätzlich `file`, `file_in_s`, `file_out_s` (der Bildschnitt nimmt denselben Ausschnitt).
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls`, `course_line`, `end_screen`, `levels` (Kapitel), `breaths`.

## Die vier Clip-Slots (K1 · K3 · K4b · K2)
Pro Stelle zwei Einträge in segments.json: Einleitungs-Take (`lead`, läuft immer, sein letzter Satz führt in den Clip) und Slot (`slot`, `est_dur`). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Kx.wav`** (Platzhalter, bis 16.12. abends): stummer Slot `kind: "clip"`, `placeholder: true`, so lang wie geschätzt (K1 8 s · K3 12 s · K4b 9 s · K2 6 s), 0,9 s Luft davor und danach. Die Musik duckt dort wie unter einem Clip.
- **mit Clip** (`bash rerun.sh ../../clips` mit K1.mp4, K3.mp4, K4b.mp4, K2.mp4, beliebige Teilmenge): Originalton in eigener Länge, auf den Sprechpegel der Stimme gebracht; Musik 8 dB tiefer als unter der Stimme (insgesamt 15 dB unter dem ungeduckten Bett); alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, lines); Untertitel = exakter Wortlaut aus clips_cfg.json `cues`, Zeilenstarts per Zwangsausrichtung am Schnitt. Vorher in clips_cfg.json transcript, cues und align auf das tatsächlich Gesagte korrigieren (clips-105.md); K3 und K4b stammen heute aus dem vorläufigen Fed-Transkript bzw. Baileys Redetext. `in` 0.0 = Slot beginnt mit dem ersten Bild des Schnitts, Ende automatisch (letzter Ton + 0,25 s).
- **Eingebaut 16.12. abends** (`bash ../tools/rebuild.sh`, Clips in `../../clips/`): in 0,0 und Ende des Schnitts (K1, K2, K4b automatisch = Dateiende; K3 `out` 11,74 = Ende des Schnitts, weil die Endsuche bei −40 dBFS den leisen Clip 0,13 s früher beenden würde). Clip-Gain auf den Sprechpegel der Stimme (build_vo.py `srms`): K1 −9,3 dB · K3 **+5,3 dB** (also 14,6 dB mehr als K1/K2, der Clip kommt mit −29,6 LUFS) · K4b −5,4 dB · K2 −9,3 dB; Spitze nach dem Gain höchstens −4,8 dBFS (K3), die 0,97-Bremse greift bei keinem Clip, nichts wird begrenzt. Gemessen im fertigen mix.wav (Integrated LUFS je Abschnitt): K1 −13,2 (Einleitungstake −13,3, Folgetake −13,7) · K3 −13,2 (−14,6 / −13,9) · K4b −13,1 (−13,3 / −14,3) · K2 −13,1 (−13,3 / −16,1, die leise Frage „So is he right about the banks?“): die Clips stehen so laut wie die Stimme.
- **K2 „Mhm“:** clips_cfg.json `mute` [[4,27, 4,535]] (Sekunden der Datei; clips-105.md 0:04,29–0:04,51, Pegelkurve 4,28–4,53, mitten in Hintons Pause nach „for us“): clips_wav.py `room_tone()` ersetzt den Abschnitt durch den eigenen Raumton des Clips (leisestes 0,12-s-Stück in 1,5 s Umkreis, hier 4,57–4,69 s, −45 dB; weiche Überblendungen mit gleicher Leistung, je 20 ms davor und danach, noch in der Pause). Danach liegt die Stelle bei −39 bis −47 dB wie die Pause drumherum; Hintons Wörter bleiben unberührt.
- `tools/clip_check.py`: 4 Clips, 36,2 s von 661 s = 5,5 %, **GRÜN** (K1 + K2 aus derselben Quelle: 14,5 s ≤ 20 s).

| ID | Slot | Länge | Einleitung (letzter Satz) | Sprecher | Quelle (YouTube, Schnitt) | Datei |
|---|---|---|---|---|---|---|
| K1 | 13,80–21,69 (0:13,8) | 7,89 s | t00 „His reason, in his own words.“ | Geoffrey Hinton | B-HMzJ-ixyg 4:33,50–4:41,38 (Future of Life Institute) | 1080p24, −15,7 LUFS, Bildschnitt auf die Totale bei 0:05,33 |
| K3 | 277,34–289,08 (4:37,3) | 11,74 s | t17 „And he said this.“ | Kevin Warsh (Fed) | _R5bWNkOOVY 3:28,64–3:40,38 (FOMC Press Conference, 9.12.2026) | 720p29,97, −29,6 LUFS, Saal-Totale, Warsh ab 0:05,04; endet nach „…financial system.“ |
| K4b | 395,38–405,30 (6:35,4) | 9,92 s | t25 „The Governor of the Bank of England has described that weak point.“ | Andrew Bailey (BoE) | WR9sNt3eIWU 6:37,42–6:47,32 (FSR Press Conference, 26.11.2026) | 1080p30, −19,1 LUFS |
| K2 | 573,34–579,98 (9:33,3) | 6,64 s | t34 „And Hinton, for all his warnings, still says this.“ | Geoffrey Hinton | B-HMzJ-ixyg 6:31,25–6:37,88 (Future of Life Institute) | 1080p24, −15,7 LUFS, „Mhm“ → Raumton, hinten 0,03 s Luft |

Wortlaut (= skript-v3.md `[CLIP …]`, clips_cfg.json `transcript`, Untertitel): K1 mit Komma nach „understand“ · K3 „…though we're right to be concerned … to disrupt the U.S. financial system.“, **ohne** „At the Fed we are alert to these risks.“ · K4b „Google Cloud Services“ · K2 ohne das „Mhm“ des Moderators. Bauchbinden (clips_cfg.json `lower_third`, im Bild: Name groß, darunter „ORIGINAL FOOTAGE · …“): K1/K2 FUTURE OF LIFE INSTITUTE · RECORDED MID-2026 · K3 CHAIR WARSH, FEDERAL RESERVE · PRESS CONFERENCE, 9 DEC 2026 · K4b GOVERNOR BAILEY, BANK OF ENGLAND · PRESS CONFERENCE, 26 NOV 2026 (neu „PRESS CONFERENCE“, wie K3). Hinter der Bauchbinde liegt jetzt ein weicher dunkler Schleier (scenes/clips105.mjs), weil bei K4b die BANK-OF-ENGLAND-Schrift der Rückwand hinter dem Namen steht.

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen aus vo-v3 beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | So how much time does your bank get? (1.32) | 169,02 | 169,32 = **2:49:10** | 1,79 s |
| 2 | Hinton's answer is three banks. Does that actually work? (2.32) | 303,10 | 303,40 = **5:03:12** | 1,84 s |
| 3 | So who protects the bank? (3.37) | 444,63 | 444,93 = **7:24:28** | 1,81 s |

Abstände 2:14,1 und 2:21,5, der letzte 3:21,6 vor der Endkarte. `tools/midroll_punkte.py` listet alle drei als stärkste Kandidaten (2,30 / 1,90 / 2,00), schlägt als dritten Punkt aber 8:22,5 („But what if no human notices?“) vor; genommen sind die Skript-Marken.

Abo-Aufrufe: t27 421,68–430,07 (7:01,7) und t38 622,05–631,66 (10:22,0). Kurs-Satz t39: 632,47–638,74 (10:32,5). Abo-Aufruf 1 endet 14,9 s vor Mid-Roll 3 (beide im Kapitel 3, so im Skript).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), Auswahl ohne Hören, 8 in 11 Minuten, kein Bett:
- 169,17 / 303,25 / 444,78 boom_soft nach den drei Mid-Roll-Fragen
- 188,18 tick nach „Most of a year. Then almost nothing.“ (ein Uhr-Tick, Kapitel „die Uhr“)
- 293,82 glass_hum nach „Superintelligence. From the head of the Federal Reserve.“
- 332,00 coin nach „no saver has lost a penny of insured money.“
- 548,48 teletype nach „agreed on a direct line between them.“ (der heiße Draht von 1963 war ein Fernschreiber)
- 621,28 shimmer_rings nach dem Kernsatz „Only all of us can protect the bank.“

Musik (music/cues.json, ein Track pro Kapitelblock, Wechsel am Hook-Ende als Überblendung und an den drei Mid-Roll-Schnitten, dazu der Schluss):
M0 Hook 0,00 (#90 M0) · M1 Kapitel 1 ab „That danger is no longer just theory“ (56,75; #90 M2, dunkler, schleichende Spannung) · M2 Kapitel 2 ab MR1 169,32 (#81 M4, uhrartiges Klavier-Intervall ohne Schlag) · M3 Kapitel 3 ab MR2 303,40 (#90 M3, sachlich, offene Quinten) · M4 Kapitel 4 ab MR3 444,93 (#81 M5, öffnet sich zu helleren Akkorden) · M5 Schluss ab 580,04 (#90 M4, wird warm, Streicher und Klavier), blendet über der Endkarte aus (646,5–660,5). Kein Track muss geschleift werden. Vocals-Stem gegen den Mix: M0 -36, M1 -28, M2 -32, **M3 -18**, M4 -38, **M5 -20 dB** (abgezogen; M3/M5 beim Hören auf Reste prüfen, REGELN §13.14).

## Prüfungen
- 41 Takes, keiner fehlt, keiner abgeschnitten (Stimme beginnt frühestens 0,06 s nach Dateianfang, endet mindestens 0,12 s vor Dateiende, letzte 20 ms -85 dBFS oder leiser).
- Whisper (fal-ai/wizper) über alle Takes gegen das Skript (`python3 whisper_check.py segments.json wizper.json`, wizper.json = Abschrift der gewählten Takes; Ergebnis FAIL: none): kein Satz fehlt, nichts doppelt oder verdreht. Jedes „A.I.“ (12 Stellen) hört Whisper als „AI“; die Zwangsausrichtung gibt „A.I.“ 0,30–0,42 s (zwei Buchstaben, „A.I.-driven“ 0,96 s).
- Retakes (v1 -> gewählt): t03 Hauch in „It protects a saver.“ -> seed 4302 · t09 `[curious]` hauchige Frage „Is that fair?“ und „He's“ statt „He is“ -> `[calm, conversational]` · t10 Stimme sagte dreimal „race against **the** clock“ (2 seeds, IPA half nicht) -> Komma im Stimmtext „a race, against a clock“ (Whisper: „a clock“) · t13 und t23 `[thoughtful]` leise/hauchig -> seed 4302 · t18 `[thoughtful]` „Superintelligence.“ hauchig und leise (deutlichster Fall, Hauch-Wert +9,3) -> `[calm, conversational]`. Alle Varianten in Whisper und Hauch-Messung verglichen.
- Geduldet (t33): „toward“ -> Whisper „towards“, „learned to talk“ -> „learn to talk“; das End-s bzw. -d geht in den nächsten Laut über (in drei Takes mit zwei seeds gleich; pocketsphinx hört „toward“). Für das Ohr prüfen.
- Hauch (`check_takes.py`, Vokalkerne: Pegel, Periodizität, Rauschanteil gegen den Filmmedian): kein Satz mehr markiert; höchste Werte t03 „He splits his savings anyway.“ +4,5, t35 +3,9, t32 +3,7 (Grenze 5).
- Sprechtempo Median 162 wpm; schnell: t39 Kurs-Satz 207 wpm (wie #102), t40 190 wpm (Atem +0,3 s eingefügt).
- Mix -14,0 LUFS, True Peak -1,4 dBTP (m4a -1,2); Untertitel 385 Cues ≤ 34 Zeichen; timing.json 0,15 MB.
- Clips (16.12. abends): Zwangsausrichtung aller vier Schnitte gegen `align` gelungen (Zeilenstarts = erstes Wort − 0,05 s); Clip-Pegel nach dem Mix wie die Stimme (siehe oben); K2 ohne „Mhm“ (Pegelkurve vorher/nachher geprüft); clip_check GRÜN.

## Ohr-Abnahme offen
t10 (Komma „a race, against a clock“: klingt die Pause natürlich?), t09 („Is that fair?“ jetzt ohne `[curious]`), t18 („Superintelligence.“ ohne `[thoughtful]`), t33 („toward“, „learned to talk“), t39 (Tempo), t40 (Atem vor dem letzten Satz), Musik M3/M5 (Vocals-Reste nach dem Abzug), Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (vor allem tick, coin, teletype), Clips: K2 Raumton statt „Mhm“ (bei 9:37,6), K2-Ende (0,03 s Luft, 60-ms-Blende), K3 Saalklang nach dem großen Gain, Lautheit der Clips gegen die Stimme (gemessen gleich).

## Kosten (fal)
Stimme 41 Takes 9.066 Zeichen ≈ 0,73 $; Retakes 19 Varianten 3.256 Zeichen ≈ 0,26 $; Whisper 64 Läufe ≈ 0,1 $; Musik 0 $ (wiederverwendet). Zusammen ≈ 1,1 $.
