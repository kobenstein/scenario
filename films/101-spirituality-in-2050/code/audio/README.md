# Film 101 · Ton (audio/)

Stimme ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, normales Tempo, keine Flüster-Tags, nur ein Regie-Tag `[calm, conversational]` am ersten Take), Musik Lyria 3.5 (ein Track je Kapitelblock, mystisch: Drones, warme Pads, sparsames Klavier, Glas; ohne Chor; Vocals-Stem per Demucs abgezogen), SFX sparsam aus der sfx-bibliothek plus ein generierter Löffel (Mirelo). Vorlage: Pipeline von #95.

Ablauf: `make_segments.py` (skript/skript-v3.md + vo-v3.txt -> segments.json: 33 Takes t00–t32 + Clip-Slots C1/C2/C3; markers.json: 14 Kapitel, 27 Karten) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `clips_wav.py` (Clip-Ton) -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` (clips.json, Clip-Untertitel) -> `mix.py` (-14 LUFS, Stems) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh` (~2,5 min; Arbeitsdateien in /tmp/claude-0/f101/audio, nicht im Repo; `fetch_work.sh` holt sie von den fal-URLs in fal_urls.txt / music_urls.txt / sfx_urls.txt, in einem leeren Ordner getestet: alle Dateien md5-gleich). Nichts wird nach /mnt/project-files kopiert (nur mit `F101OUT=<ordner>`).

Textänderung (einzige): „And Elon Musk was asked what a human life is for, once machines can hand us perfect happiness.“ -> „And in December, an interviewer put that question to Elon Musk.“ (skript/vo-v3.txt und skript-v3.md; C1 enthält jetzt die Frage des Interviewers). 1503 gesprochene Wörter.

## Stand (15.12.2026, ~15:20 UTC) · echte Clips
Dauer **691,30 s (11:31:09)**, letztes VO-Wort 675,30 s, Endkarte **676,30–691,30 s** (M5 und das Nacht-Bett laufen weiter, Ausblende über die letzten 10 s). Mix **-14,0 LUFS, True Peak -1,2 dBTP**, LRA 3,9 (m4a -14,1 LUFS / -1,4 dBTP). Clip-Anteil 24,2 s = **3,5 %** (tools/clip_check.py GRÜN).

Lieferung in /tmp/claude-0/f101/audio/out: mix.wav (48 kHz, 24 bit), mix.m4a (AAC 256k), vo_master.wav (VO + Clips), vo.m4a, stems/dialog.wav · music.wav · sfx.wav (Endpegel; Dialog durch denselben Limiter wie der Mix, Summe der drei = Mix bis aufs Limiting; Limiter mit Lookahead-Ausgleich, Mix und Stems liegen samplegenau auf timing.json), subtitles.ass, subtitles.srt, timing.json, slots.json, clips.json.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps)
| Nr | Frage | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | So should a machine answer this question at all? | 191.88 | 192.18 | 3:12:05 | 1,80 s |
| 2 | Who decides what a machine should say when your granddaughter asks about God? | 337.51 | 337.81 | 5:37:24 | 1,76 s |
| 3 | And if all four hold, who loses? | 503.32 | 503.62 | 8:23:19 | 1,72 s |

## Clips (echt, /home/user/f101/clips, clips-101.md; ganz verwendet)
| ID | Sprecher | Slot | Dauer | Gain auf Stimmpegel | Quelle | Ampel |
|---|---|---|---|---|---|---|
| C1 | Interviewer (0–3,2 s), dann Elon Musk | 88.83–94.29 | 5.46 s | -9.3 dB | Tablet Magazine interview, 1 Dec 2026 · -c2zvob2TN0 31:14.50–31:19.95 | gelb |
| C2 | Demis Hassabis | 152.21–161.11 | 8.90 s | +0.9 dB | World Economic Forum, Davos, 20 Jan 2026 · NnVW9epLlTM 18:30.45–18:39.30 | grün (CC) |
| C3 | John Lennox | 228.84–238.65 | 9.81 s | -9.7 dB | The Diary Of A CEO Clips, 5 Jun 2026 · b1_7Pt0DJos 0:58.90–1:08.70 | gelb |

Bauchbinden (clips_cfg.json `lower_third`): ELON MUSK · FOUNDER OF XAI · ORIGINAL FOOTAGE (erst ab 3,2 s, wenn Musk spricht), DEMIS HASSABIS · CEO, GOOGLE DEEPMIND · ORIGINAL FOOTAGE, JOHN LENNOX · OXFORD MATHEMATICIAN · ORIGINAL FOOTAGE. Einordnungssätze vor/nach jedem Clip in `einordnung`; Untertitel = exakte Worte (`cues`, max. 34 Zeichen), auf den echten Schnitt ausgerichtet.
Abo-Aufrufe t12 273.51–280.75, t30 653.94–660.53; Kurs-Satz t31 661.35–667.59. timing.json im Schema von #95 (plus `cards` und `gain_db` je Slot): `slots`/`clips` (kind `clip`), `midrolls`, `sections` (Takes mit Kapitel), `levels` (14 Kapitel mit Namen), `cards` (27 Overlays/Quellen/Zitatkarten mit Zeiten), `quotes` (Q1–Q8, `spoken`), `channel_calls`, `course_line`, `end_screen`, `words`.

## Sounddesign (sound_plan.json)
Löffel nach „puts down her spoon.“ (18.14; spoon.wav, mit Mirelo sfx2.0 generiert, ein einzelnes Klirren; nicht in der Bibliothek). Weicher Boom (akzent/boom_soft) an den drei Mid-Roll-Fragen (192.03 / 337.66 / 503.47, wie #95 0,15 s nach dem Frage-Ende). shimmer_rings nach dem Schlüsselsatz „It must not take our question.“ (650.42). Nacht-Bett (atmo/nightsky: Grillen, leiser Wind) ab „That night, you take her up the hill“ (631.62) bis zum Schluss, unter der Stimme geduckt, unter der Endkarte frei, 8 s Ausblende. Akzente nur in Satzpausen, vor dem nächsten Wort abgeschnitten.

## Musik (Lyria 3.5, music/prompts.json + music/cues.json)
Bogen: intimer Küchen-Sonntag -> heute und die Uhr -> die Maschine ist schon da (Kapelle) -> Lösung, Wege 1–2 (wärmer) -> Wege 3–4, Sternenhimmel (weit) -> Etappen und der Hügel unter Sternen (hoffnungsvoll), läuft unter der Endkarte.
| Track | ab | Einsatz | Bearbeitung |
|---|---|---|---|
| M0 | 0.00 | erstes Bild (keine Einblendung, REGELN 0–3 s) | – |
| M1 | 49.84 | „It lays out what“ (noch im Hook: kein Musikbruch am Hook-Ende) | – |
| M2 | 161.46 | „So the time is coming“ (direkt nach C2) | 2 % langsamer |
| M3 | 257.67 | unter „not an oracle“, voll bei „That is the good 2050“ | 5,5 % langsamer |
| M4 | 387.78 | unter „confused with wisdom“, voll bei „But a careful machine“ | Musikschnitt 140,0 -> 99,5 s (gleiche Klangfarbe, Chroma 0,99), liegt bei 527,5–531,5 unter „Agreed. Spirituality…“ |
| M5 | 552.08 | „The question is getting louder“, voll bei „Now run the clock forward“ | Ausblende 681,3–691,0 |

Lyria liefert kürzer als bestellt (M0 54,7 · M1 118,3 · M2 100,2 · M3 128,0 · M4 159,8 · M5 159,2 s): darum Tempo-Strecken (ffmpeg rubberband, Tonhöhe bleibt; cues.json `stretch`) und ein Musikschnitt (`splice`) statt Schleifen; Überblendung 3 s, bei M3/M4 1,5 s (beide schwellen selbst ein). M5 v1 vom Lyria-Inhaltsfilter abgelehnt, v2 als reine Landschaft. Vocals-Stems (Demucs) gegen den Track: M0 -30,8 dB, M1 -36,9, **M2 -21,6 (13 von 100 Frames)**, M3 -42,1, **M4 -28,6 (14 von 159)**, M5 -47,9; alle abgezogen.

## Prüfungen
- Takes: 33 (t00–t32), keiner fehlt, kein Retake nötig. Whisper (fal-ai/wizper) je Take gegen den Text: 32 von 33 transkribiert, kein Wort fehlt oder ist verdreht; Abweichungen nur Schreibweise (Ziffern, „super intelligence“, „A. I.“) und „sundae“ für „Sunday“ (t13). **t25 (Etappen 2030/2035/2040) hat Whisper mit content_policy_violation abgelehnt**: lokal mit pocketsphinx geprüft (alle Phrasen erkannt, 131 wpm, keine Lücke).
- pocketsphinx-CHECKs (check_takes.py) wie bei dieser Stimme üblich; t31 Kurs-Satz 208 wpm (wie #95).
- Pausen: Hook -> Kapitel 2 ohne Musikbruch; Mid-Roll-Luft 1,72–1,80 s; Jahre 0,3 s Atem; vor dem Schlüsselsatz „A.I. can take our work.“ 1,67 s, nach „…our question.“ 1,10 s; Hook: „spoon.“ -> „Why are we here?“ 0,94 s, danach 0,78 s.
- Mix: -14,0 LUFS, True Peak -1,2 dBTP, LRA 3,9 (m4a -14,1 / -1,4). Der Limiter fängt Silbenspitzen (max. ~8 dB, z. B. „bans“ 298,7 s; Spitzen geprüft: Stimmimpulse, keine Klicks).
- Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, eine Zeile mit max. 34 Zeichen (378 Cues, 44 Hand-Umbrüche in subs.py `BREAKS`), plus .srt; Jahre als Ziffern (2050, 2030, 2035, 2040, July 1, 2027), 900,000 / 250 / 100 at 18 / 108 / 22 / 15-minute, „AI“; Clip-Untertitel mit den exakten Worten.
- clip_check.py: 3 Clips, 24,2 s von 691 s = 3,5 % GRÜN.

## Kosten fal (~2,0 USD von 5)
TTS 8.564 Zeichen 0,69 · Whisper ~0,05 · Lyria 7 × 0,10 = 0,70 (M5 v1 abgelehnt, vielleicht nicht berechnet) · Demucs 720 s 0,50 · Mirelo Löffel ~0,06.

## Ohr-Abnahme
1. t25 (nur per pocketsphinx geprüft): „Twenty thirty: Keynes's deadline“, „believers and non-believers“.
2. t13 „that Sunday doesn't build itself“ (Whisper hörte „sundae“).
3. C1: Frage des Interviewers (0–3,2 s) gegen Musk – Pegel/Raum; Clip gesamt -9,3 dB.
4. C2-Ende („not just economically.“): Schnitt dicht am Satzende.
5. Musik: M3 (5,5 % gestreckt) und M2 (2 %) auf Artefakte; Musikschnitt in M4 bei 527,5–531,5 s; M2 klingt unter „A library, not an oracle“ aus (gewollt), M3 kommt mit „That is the good 2050“.
6. Vocals-Reste in M2/M4 nach dem Abzug (Glas-/Pad-Töne, die Demucs als Stimme las).
7. SFX ohne Hören gewählt: Löffel (generiert), Booms, shimmer, Pegel des Nacht-Betts unter dem Hügel und der Endkarte.
8. t31 Kurs-Satz (schnell, 208 wpm).
