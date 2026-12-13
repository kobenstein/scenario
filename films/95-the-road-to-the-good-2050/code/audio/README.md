# Film 95 · Ton (audio/)

Stimme ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, keine Flüster-Tags, nur ein Regie-Tag `[calm, conversational]` am ersten Take), Musik Lyria 3.5 (ein Track je Kapitelblock, mystisch: Drones, Pads, Klavier, Glas; ohne Chor; Vocals-Stem per Demucs abgezogen), SFX nur aus der sfx-bibliothek (sparsam, kein Mirelo wegen Zeitdruck). Vorlage: Pipeline von #81.

Ablauf: `make_segments.py` (skript/vo-v3.txt -> segments.json, 37 Takes; Mid-Roll-Fragen per Satzende erkannt, da vo-v3 keine Marker hat) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh` (Arbeitsdateien in /tmp/claude-0/f95/audio, nicht im Repo; `fetch_work.sh` holt sie von den fal-URLs).

## Stand (13.12.2026, ~08:25 UTC)
- Dauer **693,89 s (11:33:27 @30 fps)**. Letztes VO-Wort endet 677,89 s, ruhige Endkarte **678,89–693,89 s** (15 s, M5 blendet darüber aus).
- timing.json = echte Stimme (kein Platzhalter), gleiches Format wie #81 (`words`, `sections`, `levels`, `midrolls`, `clips`, `end_screen`, `channel_calls`) plus `quotes` und `course_line`.
- Finale in `/mnt/project-files/scenario/film-95-road-to-good-2050/audio/`: mix.wav, mix.m4a, vo.m4a, subtitles.ass, subtitles.srt, timing.json.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio nimmt m:ss:Frames bei 30 fps)
| Nr | Satz davor | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | What catches you on the day your work is worth less? | 127.60 | 127.90 | 2:07:27 | 1,78 s |
| 2 | Otherwise, who ends up with your share? | 343.38 | 343.68 | 5:43:20 | 1,76 s |
| 3 | So who throws them in time? And what's on your bill? | 547.28 | 547.58 | 9:07:17 | 1,77 s |

Abstände: MR1 -> MR2 3:36, MR2 -> MR3 3:24, MR3 liegt 2:11 vor dem Ende der Stimme. Pflicht >= 1,5 s Luft erfüllt. Im Bild: `T.MR(1..3)` (kit.mjs).

## Kapitel (Abschnitts-IDs = Kapitel aus text-v3.md; Start des ersten Worts)
| ID | Kapitel | Start | Musik |
|---|---|---|---|
| H | Hook „This is the road“ | 0.71 | M0 ab 0 |
| 1 | 2027 Weiche 1 „It's the assistant.“ | 50.48 | M1 ab 49.9 (2027–2029, einmal geloopt) |
| 2 | 2027 Weiche 2 „Still twenty twenty-seven.“ | 129.38 | M1 |
| 3 | 2028–2030 „Twenty twenty-eight.“ (2029 bei 304.87, „Twenty thirty. Not a prophecy“ bei 329.51) | 290.75 | M2 ab 328.9 (2030–2032) |
| 4 | 2030 Boden/Anteil/Kontrolle „Whoever owns the ground“ | 345.14 | M2 |
| 5 | 2031–2035 „Twenty thirty-one.“ (2032 bei 438.07, 2035 bei 454.43) | 410.59 | M3 ab 453.8 (2035–2036, wird dunkler) |
| 6 | 2036 die Straße nebenan „Twenty thirty-six, on the road“ | 494.97 | M3 |
| 7 | 2038–2050 „Back on our road.“ (2040 554.82, 2045 561.35, 2050 568.58, „Who threw“ 601.66) | 549.05 | M4 ab 548.5 (Ankunft, warm); M5 ab 630.9 („The cheapest year“ 631.49) bis Ende |

Abo-Aufrufe: t13 280.23–289.39, t34 652.63–663.03. Kurs-Satz 663.84–670.08. Letzter Satz „Eight switches …“ ab ~671.

## Quote-Karten (statt O-Ton; Erzählerstimme liest nur die Zitatworte)
| ID | Sprecher | Start | Ende | Studio | Quelle (nicht eingeschnitten) |
|---|---|---|---|---|---|
| K4 | Daron Acemoglu | 65.53 | 70.46 | 1:05:16–1:10:14 | zAvOo4FrZMI 00:21:17.9 |
| K1 | Alex Imas | 181.15 | 192.81 | 3:01:05–3:12:24 | XIuZWuY_MB0 00:38:23.9 |
| K5 | Mustafa Suleyman | 423.83 | 431.84 | 7:03:25–7:11:25 | H43e72-2aAs 00:27:16.1 |
| K2 | Nandan Nilekani | 523.86 | 531.67 | 8:43:26–8:51:20 | xQSsRdryzQA 00:21:22.9 |

In timing.json: `quotes` [{id, take, start, end, dur, speaker, text, source}] und in `clips` als kind `card` (`T.card('direction')` in kit.mjs liefert {start,end}; `T.clip('K4')` gibt bei Karten absichtlich nichts zurück). 0,9 s Luft vor und nach jeder Karte. Untertitel laufen über die Karten normal mit.

## Sounddesign (sound_plan.json)
Leitmotiv Weiche: lever_switch (Klick) nach „already on your kitchen table“ (49.2) und „help starts by itself“ (175.1). Weicher Boom an den drei Mid-Roll-Fragen. train_door nach „finds the door shut“ (505.5; library door.mp3 ist ein Dauerknarren, darum train_door). bulb nach „last villages get power“ (554.3), glass_hum nach „Not pushed aside“ (600.9), shimmer nach „Year by year“ (4.6) und dem letzten „Tonight.“ (678.1). Küchen-Bett sehr leise unter der 2050-Küchentisch-Szene (569.7–596.8). Alles in Satzpausen.

## Musik
Lyria 3.5, music/prompts.json + music/cues.json, 3 s Überblendung. M2 und M3 v1 vom Lyria-Inhaltsfilter abgelehnt, v2 mit abstrakterer Stimmung. Vocals-Stems (Demucs) gegen den Track: M0 -37,3 dB, M1 -34,7, M2 -39,7, M3 -40,4, **M4 -21,1 dB (17 von 121 Frames, deutlichster Rest)**, M5 -36,3; alle abgezogen.

## Prüfungen
- Takes: 37 (t00–t36), keiner fehlt. Pocketsphinx meldet viele CHECKs (bei dieser Stimme üblich); Gesamt-Whisper (fal-ai/wizper) über vo_only gegen das Skript gelesen: kein verlorener oder verdrehter Satz. Einzelprüfung t19 („Its price: speed.“ ist da), t17, t22.
- Whisper-Abweichungen (Ohr-Check): „A.I. can make many things cheap“ (t17, Satzanfang) hört Whisper als „Eh, I can make“; „Hold him to it“ (t22) als „Hold into it“; „Nobel“ als „noble“; „Imas“ als „Ema“, „Nilekani“ als „Nilakani“, „Suleyman“ als „Suleiman“. „A.I.“ sonst überall als zwei Buchstaben.
- Jahresmarken bekommen automatisch 0,3 s Atem (build_vo.py `year_breaths`); nach der Hook-Frage nur 0,5 s (text-v3: keine Pause).
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,0 LUFS / -1,1 dBTP), LRA 3,6.
- Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, max. 34 Zeichen/Zeile (392 Cues), plus .srt; Jahre als Ziffern (2025–2050, 2060s, 1990), 100,000, AI.

## Ohr-Abnahme
t17 „A.I. can make“ (Satzanfang), t22 „Hold him to it“, K1 (Imas-Zitat mit „you know“ von der Erzählerstimme gelesen, 195 wpm, schnell), K2 (192 wpm), t35 Kurs-Satz (schnell), M4 (Vocals-Rest), SFX-Auswahl (ohne Hören gewählt).
