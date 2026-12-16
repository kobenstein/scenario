# Film 99 · Ton (audio/)

"Your Retirement in 2050 If We Get AI Right" · Pipeline von Film 95 portiert (f99/F99, Arbeitsordner `/tmp/claude-0/f99/audio`,
OUT `/mnt/project-files/scenario/film-99-retirement-2050/audio/`).

## Stand (15.12.2026) · ECHTE CLIPS eingebaut
- Ton mit den **vier echten Interview-Clips** (C3 · C2 · C1 · C4, zusammen 33,2 s). Dauer **674,1 s (11:14,1)**, 1524 Wörter, letztes VO-Wort 658,1 s,
  danach 16,0 s (Endscreen 659,1–674,1). Gegenüber dem Platzhalter (676,9 s) 2,8 s kürzer.
- Mix: **-14,0 LUFS integriert, True Peak -1,4 dBTP** (m4a -1,2 dBTP), LRA 3,6.
- Clip-Anteil 4,9 % (`tools/clip_check.py`: GRÜN). Abstand zwischen zwei Clips mindestens 59 s.
- Finals in `$W/out` (mix.wav, mix.m4a, vo.m4a, subtitles.ass/.srt, timing.json, slots.json, clips.json) und in `OUT/` (die Platzhalter-Fassung bleibt in `OUT/placeholder/`).
- Untertitel: 394 Cues (vorher 373), darin die 21 Clip-Cues mit dem genauen Wortlaut (forced alignment auf dem Schnitt). In den Clip-Untertiteln steht US-Schreibweise
  (C4 "realize", "aging"; gesprochen hat Scott britisch, das Transkript in clips_cfg bleibt wörtlich).
- Bild: `tools/final.sh` Schritt b schneidet die Clip-Frames (30 fps, 1920x1080, gleiches in/out wie der Ton) nach `/tmp/claude-0/f99/clipframes/<id>/`.
  Nur die Frames: `SKIP_AUDIO=1 FRAMES_ONLY=1 bash tools/final.sh CLIPDIR`.
  **C1** (Senat, 720p): eingebrannte Untertitel ab y=916 und Gebärdendolmetscherin oben rechts. `clips_cfg.json` C1 `crop` = `crop=1574:886:113:0` (obere 82 %, 16:9,
  Gesicht mittig), danach wieder auf 1920x1080 skaliert, also weich. Die Dolmetscherin bleibt im Bild, das Namensschild "Ai-Jen Poo" ist unten halb angeschnitten. `burned: true`.
  **C2**: die eingeblendete Frage oben rechts (ab x=960, y 20–105) bleibt. Der Tag oben links heißt deshalb kurz "ORIGINAL FOOTAGE · JAPAN SOCIETY · 2023" (endet bei x≈721).
  Der volle Name "Japan Society of Northern California" hätte bis x≈1105 gereicht und die Frage überdeckt.

## Clips (clips_cfg.json, Schnitt vom iMac 15.12.2026, `clips/clips-99.md`)
| Slot | Sprecher | Lower Third | Quelle (Quellzeit) | Länge | Slot (s) | Gain |
|---|---|---|---|---|---|---|
| C3 | Laura Carstensen | FOUNDING DIRECTOR, STANFORD CENTER ON LONGEVITY | Midlife Chrysalis Podcast, mkFsZZHB7vw 26:25.5–26:34.6 | 9,09 s | 149,53–158,62 | -7,9 dB |
| C2 | James Wright | ANTHROPOLOGIST · AUTHOR OF "ROBOTS WON'T SAVE JAPAN" | Japan Society of Northern California, ZSEveZHfaSU 50:58.2–51:04.5 | 6,32 s | 309,43–315,74 | -1,2 dB |
| C1 | Ai-jen Poo | PRESIDENT, NATIONAL DOMESTIC WORKERS ALLIANCE | US-Senat, Special Committee on Aging, 12.12.2024, 41:31.5–41:41.5 | 9,92 s | 375,16–385,08 | -5,9 dB |
| C4 | Andrew J. Scott | ECONOMIST · CO-AUTHOR OF "THE 100-YEAR LIFE" | eigener Kanal, 7RswB2CzTuc 1:53.3–2:01.2 | 7,89 s | 566,49–574,39 | +7,4 dB |

Gain = Angleichung an den Sprachpegel der Stimme (build_vo.py). Ampel: C1 grün (US-Senat), C2/C3/C4 gelb (fremde YouTube-Videos, keine Lizenz angegeben).
Neu einbauen: `bash rerun.sh <pfad>/films/99-your-retirement-in-2050/clips` (etwa 2,5 min), danach diese Tabellen aus `timing.json` nachziehen und `python3 tools/shots99.py`.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps) · mit echten Clips
| # | Take | Frage | Frage-Ende | Studio | Anteil |
|---|---|---|---|---|---|
| 1 | t11 | "…pay into your old age, too?" | 172,47 | **2:52:23** | 26 % |
| 2 | t22 | "Who helps you then? A robot?" | 299,16 | **4:59:14** | 44 % |
| 3 | t36 | "…a bet on a bubble?" | 478,94 | **7:59:07** | 71 % |

MIDROLL_GAP 1,7 s Luft (+ Glas-Ton). MR1 liegt hinter C3, MR2 vor C2, MR3 hinter C2 und C1. MR2 liegt bei 44 % statt 50 %, weil die Fragen-Enden im Skript so fallen.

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
