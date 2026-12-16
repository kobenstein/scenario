# Film 89 · Ton (audio/)

„Power in 2050 If We Get AI Right“. Pipeline von #102/#103 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj), 35 Takes t00–t34 aus `../skript/vo-v6.txt` (= vo-v4 + drei `[MID-ROLL]`-Marken + „A.I.“ gesprochen als „artificial intelligence“, REGELN §5.4 vom 16.12.; dafür t00, t07, t13, t14, t20, t30 neu vertont, Whisper-Abgleich wortgleich). Regie-Tag nur `[calm, conversational]` auf t00, kein Flüstern. Musik: die sechs Lyria-Tracks der Reihe The Good 2050 (#95, auch #102/#103) unverändert, Vocals-Stem abgezogen (`music_urls.txt`, Zuordnung `music/cues.json`: M0 Hook · M1 Akt 1 · M2 Akte 2–3 · M3 Akte 4–5 · M4 Akt 6 · M5 Schluss + Endkarte, Wechsel an Hook-Ende und an den drei Mid-Roll-Schnitten). SFX nur aus der sfx-bibliothek. Kosten Ton ≈ 0,85 $ (TTS inkl. 6 neuer Takes), Musik 0 $.

Ablauf: `make_segments.py` (vo-v6.txt -> segments.json) -> Takes über fal (`fal_urls.txt`) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien in `/home/user/f89build/audio` (nicht im Repo), Finale in `/home/user/f89build/audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs (frischer Container).

## Stand 16.12.2026: ERSATZ-Fassung (V1, Zitatkarten statt Clips)
- Dauer **677,85 s (11:17,9)**. Letztes VO-Wort 661,85 s, Endkarte **662,85–677,85 s** (15 s, Musik klingt aus).
- Mix -14,0 LUFS, True Peak -1,4 dBTP (m4a -1,3), LRA 4,4. Untertitel 364 Cues (ASS Inter unten mittig + .srt, gesprochenes „artificial intelligence“ dort als „AI“, das erlaubt §5.4), während der stummen Zitatkarten keine Untertitel (Wortlaut steht im Bild).
- Kapitel (VO-Start): H 0:00,7 · 1 1:01,0 · 2 3:13,9 · 3 3:58,4 · 4 5:26,9 · 5 7:12,8 · 6 8:43,2 · S 9:42,2.
- Abo-Aufrufe: t15 314,57–325,50 (5:14) und t32 635,83–643,73 (10:35); Kurs-Satz t33 644,54–650,79 direkt danach (REGELN §3.8, Wortlaut fest).

## Die vier Clip-Stellen (heute stumme Zitatkarten, `kind: "ersatz"`)
Die Clips konnten in der Cloud nicht geladen werden (YouTube blockt den Abruf), der iMac war am 16.12. offline. Jede Stelle hat einen Einleitungs-Take, der vor Clip wie vor Karte passt. Mit Clips: `bash rerun.sh CLIPDIR` (K1.mp4 … K5.mp4), dann wird der Slot `kind: "clip"` mit Originalton, alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte), danach Bild neu rendern (`tools/final.sh`). Wortlaut vorher am Ton prüfen (heute aus Auto-Transkripten).

| ID | Slot (Karte) | Länge | Sprecher | Quelle (YouTube) |
|---|---|---|---|---|
| K1 | 90,43–100,47 (1:30) | 10,0 s | Jan Kulveit, Charles University | ulkUIU-Dkkw 07:10.680–07:20.720 |
| K4 | 154,34–161,67 (2:34) | 7,3 s | Geoffrey Hinton | KPELRl6y7vY 54:44.080–54:51.410 |
| K6 | 341,41–349,41 (5:41) | 8,0 s | Erik Brynjolfsson | eDctSfipdDE 23:15.430–23:23.430 |
| K5 | 512,76–518,32 (8:33) | 5,6 s | Erik Brynjolfsson | eDctSfipdDE 50:16.090–50:21.650 (Ersatz 49:37,6–49:48,7) |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen beenden ihre Takes; danach ~1,8 s Luft, weicher Boom, harter Bildschnitt mit Reim (gleiche Form an gleicher Stelle) und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | How did those ever get past the people in power? (1.35) | 192,08 | 192,38 = 3:12:11 | 1,79 s |
| 2 | How long do we have? (4.10) | 358,03 | 358,33 = 5:58:10 | 1,77 s |
| 3 | So doesn't the good ending die right there? (6.06) | 538,94 | 539,24 = 8:59:07 | 1,79 s |
