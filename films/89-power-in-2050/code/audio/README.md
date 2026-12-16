# Film 89 · Ton (audio/)

„Power in 2050 If We Get AI Right“. Pipeline von #102/#103 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj), 35 Takes t00–t34 aus `../skript/vo-v6.txt` (= vo-v4 + drei `[MID-ROLL]`-Marken + „A.I.“ gesprochen als „artificial intelligence“, REGELN §5.4 vom 16.12.; dafür t00, t07, t13, t14, t20, t30 neu vertont, Whisper-Abgleich wortgleich). Regie-Tag nur `[calm, conversational]` auf t00, kein Flüstern. Musik: die sechs Lyria-Tracks der Reihe The Good 2050 (#95, auch #102/#103) unverändert, Vocals-Stem abgezogen (`music_urls.txt`, Zuordnung `music/cues.json`: M0 Hook · M1 Akt 1 · M2 Akte 2–3 · M3 Akte 4–5 · M4 Akt 6 · M5 Schluss + Endkarte, Wechsel an Hook-Ende und an den drei Mid-Roll-Schnitten). SFX nur aus der sfx-bibliothek. Kosten Ton ≈ 0,85 $ (TTS inkl. 6 neuer Takes), Musik 0 $.

Ablauf: `make_segments.py` (vo-v6.txt -> segments.json) -> Takes über fal (`fal_urls.txt`) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` -> `build_vo.py` (timing.json, slots.json, vo_master.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien in `/home/user/f89build/audio` (V2: `/home/user/f89v2/audio`, nicht im Repo), Finale in `.../audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs (frischer Container).

## Stand 16.12.2026 abends: V2 mit den echten Clips (ersetzt V1 ZkOebuyimiY)
Clips vom Gerät (Branch `f89-clips`, Commit 69010d4, `clips89/` mit README: K1, K4, K5, K5b, K6; nicht auf main, fremdes Material > 1 MB). `bash rerun.sh CLIPDIR` mit
`clips_cfg.json` (Schnittpunkte, Wortlaut, Untertitel-Zeilen, Einordnungssatz, Bild-Zuschnitt); Bildframes dazu `../tools/clipframes.py` (gleicher Schnitt wie der Ton).
- Dauer **676,93 s (11:16,9)**. Letztes VO-Wort 660,93 s, Endkarte **661,93–676,93 s** (15 s, Musik klingt aus).
- Mix -14,0 LUFS, True Peak -1,2 dBTP, LRA 3,7. Clips: Sprachpegel wie bisher an die VO angeglichen, dazu `trim_db` (K1 -2,0 dB, K4 -1,1 dB), gemessen
  (EBU R128, je Clip gegen die VO-Sätze davor/danach): K1 -13,7 (VO -14,3/-14,1), K4 -13,8 (-14,0/-13,8), K6 -14,0 (-14,2/-15,3), K5 -13,8 (-13,8/-14,3) LUFS.
  Musik duckt unter den Clips 8 dB tiefer, keine SFX über dem O-Ton.
- Untertitel 385 Cues (max. 34 Zeichen), mit dem Clip-Wortlaut (`clips_cfg.json` cues; K1/K5 Wortanfänge gemessen, `starts`, weil pocketsphinx dort nicht ausrichtet).
- Kapitel (VO-Start): H 0:00,7 · 1 1:01,0 · 2 3:13,7 · 3 3:58,3 · 4 5:26,7 · 5 7:12,5 · 6 8:42,3 · S 9:41,3.
- Abo-Aufrufe: t15 314,39–325,32 (5:14) und t32 634,91–642,81 (10:34); Kurs-Satz t33 643,62–649,87 direkt danach (REGELN §3.8).
- `tools/clip_check.py`: 4 Clips, 30,0 s = 4,4 % → GRÜN (Ziel ≤ 8 %). Abstände zwischen den Clips 54 s / 180 s / 163 s; K6 + K5 aus einem Video zusammen 12,8 s (≤ 20 s).

## Die vier Clips (V2, `kind: "clip"`)
Schnitt auf Satzgrenzen, Wortlaut mit Whisper large-v3 / medium.en / small.en auf dem fertigen Schnitt geprüft (gleich mit vo-v6 `[CLIP …]`; K1: unklare
Füllwörter zwischen „state“ und „loves“ (YouTube-Transkript „like in like“), im Untertitel „…“). Datei = Clip-Datei aus `clips89/` (Abschnittsbeginn laut README).

| ID | Slot | Länge | Datei in–out | Quelle (Zeit im Original) | Bild |
|---|---|---|---|---|---|
| K1 | 90,43–99,68 (1:30) | 9,25 s | 2,95–12,20 | ulkUIU-Dkkw 7:10,95–7:20,20 | Ausschnitt Redner + Folie (Buchdeckel und Balken weg, 1,36×) |
| K4 | 153,55–161,49 (2:33) | 7,94 s | 1,60–9,54 | KPELRl6y7vY 54:43,60–54:51,54 | nur die Totale (Bildschnitte im Original 1,58 / 9,55) |
| K6 | 341,23–349,17 (5:41) | 7,94 s | 2,38–10,32 | eDctSfipdDE 23:15,38–23:23,32 | J-Schnitt: Ton ab 2,38, Bild ab 3,09 (davor Moderator), `pic_in` 0,71 |
| K5 | 512,52–517,40 (8:32) | 4,88 s | 2,24–7,12 | eDctSfipdDE 50:16,24–50:21,12 | bis 3,58 nur seine Kachel aus dem geteilten Bild, dann Vollbild |

K5b (Ausweichstelle 49:35–49:51) bleibt ungenutzt (`fallback_cut` in `clips_cfg.json`). Neben den Clips bleiben die Namenskarten (Name + Rolle) als
Einführung stehen; die Zitatkarten selbst gibt es nicht mehr.

## Mid-Roll-Punkte V2 (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen beenden ihre Takes; danach ~1,8 s Luft, weicher Boom, harter Bildschnitt mit Reim (gleiche Form an gleicher Stelle) und Musikwechsel.
Kein Mid-Roll liegt in einem Clip.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | How did those ever get past the people in power? (1.35) | 191,90 | 192,20 = 3:12:06 | 1,79 s |
| 2 | How long do we have? (4.10) | 357,79 | 358,09 = 5:58:03 | 1,77 s |
| 3 | So doesn't the good ending die right there? (6.06) | 538,02 | 538,32 = 8:58:10 | 1,79 s |

## V1 (16.12.2026, ZkOebuyimiY, ausgeplant): Zitatkarten statt Clips
677,85 s; Endkarte 662,85–677,85; Mid-Rolls 3:12:11 · 5:58:10 · 8:59:07; die vier Stellen als stumme Zitatkarten (`kind: "ersatz"`), weil der
Clip-Abruf in der Cloud blockiert und der iMac offline war. Stand im Git-Verlauf (PR #100).
