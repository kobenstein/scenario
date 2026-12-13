# Film 95 · Ton (audio/)

Stimme ElevenLabs v4 (fal `elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, keine Flüster-Tags, nur ein Regie-Tag `[calm, conversational]` am ersten Take), Musik Lyria 3.5 (ein Track je Kapitelblock, mystisch: Drones, Pads, Klavier, Glas; ohne Chor; Vocals-Stem per Demucs abgezogen), SFX nur aus der sfx-bibliothek (sparsam, kein Mirelo wegen Zeitdruck). Vorlage: Pipeline von #81.

Ablauf: `make_segments.py` (skript/vo-v3.txt -> segments.json, 37 Takes; Mid-Roll-Fragen per Satzende erkannt, da vo-v3 keine Marker hat) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh` (Arbeitsdateien in /tmp/claude-0/f95/audio, nicht im Repo; `fetch_work.sh` holt sie von den fal-URLs).

## Stand (13.12.2026, ~12:30 UTC) · ECHTE CLIPS statt Zitatkarten
Jakob will die Original-Clips (Ton + Bild) statt der vier Zitatkarten. Pipeline wie #81: `bash rerun.sh CLIPDIR` (CLIPDIR mit K4.mp4 K1.mp4 K5.mp4 K2.mp4; `none` = stumme Platzhalter K4 6,6 · K1 12,7 · K5 10,0 · K2 11,1 s).
clips_wav.py (Ton ab 0, Ende automatisch: letzter Sprach-Frame + 0,25 s) -> build_vo.py (die Karten-Takes t03/t08/t21/t27 entfallen, jeder Slot = Clip-Ton, 0,9 s Luft davor/danach, alles danach rückt; Clip auf die Sprechlautheit der Stimme gebracht) -> clips_json.py (Untertitel-Cues mit den exakten Worten aus clips_cfg.json, per pocketsphinx auf den echten Schnitt ausgerichtet) -> mix.py -> subs.py. Finale nach /mnt nur, wenn alle vier Clips echt sind (F95OUT_FORCE=1). `QUOTE_CARDS=1` stellt die alten Erzähler-Karten wieder her.
Bild: scenes/clips95.mjs (Clip-Shot vollformatig, Tag ORIGINAL FOOTAGE · QUELLE oben links, Bauchbinde NAME · ROLLE unten links über dem Untertitelband; der Clip öffnet sich aus der Namenskarte, am Ende Pull zurück in die nächste Szene); tools/final.sh CLIPDIR (Frames, Render, Mux, Untertitel brennen, Checks).

Lauf mit den echten Clips (Branch f95-clips, clips-95.md): Dauer **699,58 s (11:39:18)**, letztes VO-Wort 683,58 s, Endkarte **684,58–699,58 s**. Mix -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,0 / -1,2). Clip-Anteil 38,4 s = 5,5 % (tools/clip_check.py GRÜN).

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio m:ss:Frames @30 fps), echte Clips
| Nr | Frage | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | What catches you on the day your work is worth less? | 127.55 | 127.85 | 2:07:25 | 1,78 s |
| 2 | Otherwise, who ends up with your share? | 344.55 | 344.85 | 5:44:26 | 1,76 s |
| 3 | So who throws them in time? And what's on your bill? | 552.97 | 553.27 | 9:13:08 | 1,77 s |
(Platzhalter-Lauf zum Vergleich: 129.52 / 346.25 / 555.25 s, Dauer 701.56 s.)

## Clips (echt)
| ID | Sprecher | Slot | Dauer | Gain auf Stimmpegel | Quelle |
|---|---|---|---|---|---|
| K4 | Daron Acemoglu | 65.48–70.41 | 4.93 s | -1.9 dB | zAvOo4FrZMI 21:18.47–21:23.40 |
| K1 | Alex Imas | 181.01–193.98 | 12.97 s | +3.0 dB | XIuZWuY_MB0 38:23.83–38:36.80 |
| K5 | Mustafa Suleyman | 424.90–434.29 | 9.39 s | -5.4 dB | H43e72-2aAs 27:15.80–27:25.18 |
| K2 | Nandan Nilekani | 526.23–537.36 | 11.14 s | -5.9 dB | xQSsRdryzQA 21:22.85–21:33.98 |
Abo-Aufrufe t13 281.40–290.56, t34 658.32–668.72; Kurs-Satz 669.53–675.77. timing.json: Slots in `slots`/`clips` (kind `clip`, `T.clip('K4')`), `quotes` ist leer.

## Alter Stand (Zitatkarten, bis 13.12. vormittags)
Dauer 693,89 s; Mid-Rolls 127.90 / 343.68 / 547.58 s; Karten K4 65.53–70.46, K1 181.15–192.81, K5 423.83–431.84, K2 523.86–531.67.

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
