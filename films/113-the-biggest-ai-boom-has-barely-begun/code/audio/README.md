# Film 113 · Ton (audio/)

„The Biggest AI Boom Has Barely Begun“. Die Pipeline stammt von #105. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Die Regie-Tags stehen wie im Skript, ohne Flüstern. Drei Takes sind neu (seed 4302, siehe Prüfungen), `make_segments.py` hält sie in `SEED` fest. Musik: sieben neue Lyria-3.5-Tracks (music/prompts.json), der Vocals-Stem ist abgezogen. SFX kommen nur aus der sfx-bibliothek.

Ablauf: `vo_from_skript.py` (skript/vo-v4.txt -> vo.txt) -> `make_segments.py` (-> segments.json, 44 Takes t00–t43 + Clip-Slot C1) -> Takes über fal (fal_urls.txt = gewählter Take je ID) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper, `whisper_check.py segments.json wizper.json`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT).

Alles neu bauen: `bash rerun.sh [CLIPDIR]`, Dauer etwa 3,5 min. Arbeitsdateien liegen in /tmp/claude-0/f113/audio (nicht im Repo). Die Finale liegen in `/tmp/claude-0/f113/audio/out/`: mix.wav/.m4a, vo.wav/.m4a, vo_master.wav, subtitles.ass/.srt, timing.json, slots.json, clips.json. `fetch_work.sh` holt in einem frischen Container alles von den fal-URLs und aus der Bibliothek.

timing.est.json ist die Schätzung vor den Takes; damit wurde geprüft, dass `lines` dieselben 351 Satz-IDs mit demselben Text tragen wie MOTION.md (H 35 · 1 46 · 2 128 · 3 92 · S 50).

## Stand 25.12.2026 (gilt)
- **Dauer 1110,375 s (18:30,4).** Clip C1 ist drin (7:56,8 bis 8:20, mit eigenem Ton).
- **Geräusche per Code** (`sfx/`): `render.py` erzeugt sie je Abschnitt aus den Rezepten in `kit_*.py` und `synth.py`, die Zeitpunkte stehen in den JSON-Dateien und hängen an Wörtern und Bildern. Kein Mirelo, `mirelo.py` war nur der Vergleich für den Hook.
- **Endmischung** `mix_film.py`: −14,0 LUFS, True Peak −1,1 dBTP, LRA 3,2. Für AAC um 0,2 dB gesenkt, weil das Kodieren die Spitzen hebt.
- **Werbepausen** auf den Bildschnitten: 4:05,93 · 6:30,66 · 9:51,90 · 13:11,95 · 16:06,17. Endkarte ab 18:15,4.
- **Untertitel** `subs.py`: 673 Zeilen, höchstens 34 Zeichen.

Alles ab hier beschreibt den ersten Bau vom 23.12. Zeiten, Akzente und Mischung daraus gelten nicht mehr, Stimme, Musikstücke und Regeln schon.

## Stand 23.12.2026: CLIP-PLATZHALTER (C1 stumm)
- **Dauer 1112,16 s (18:32,2)**, also unter 21:00 und mit 5 Mid-Rolls regelkonform. Das letzte VO-Wort endet bei 1096,16 s, die Endkarte läuft von 1097,16 bis 1112,16 s (15 s).
- **Mix:** −14,0 LUFS, True Peak −1,4 dBTP (m4a: −14,0 / −1,1), LRA 3,3.
- **Untertitel:** 673 Cues, höchstens 34 Zeichen pro Zeile (ASS Inter 19, Outline 1.4, MarginV 20; dazu .srt).
  - Zahlen stehen als Ziffern ($800 billion, $100 million, $1.5 billion, $2 million, 200,000, 70,000, 2023/2025/2026, 45, 18 months, 12 weeks, 11 days, 30, 50). „four in five“ und andere kleine Verhältnisse bleiben Wörter.
  - Kein Umbruch nach Funktionswörtern (subs.py `FN`, Strafe 60). Es gibt keine Umbrüche von Hand.
- **Kapitel** (erste Zeile):

| Kapitel | Start |
|---|---|
| H | 0:00,7 |
| 1 | 1:42,4 („Start with the place.“) |
| 2 | 4:05,9 |
| 3 | 10:59,3 |
| S | 15:57,5 |

  Der Hook geht nach 0,83 s ohne Abschnittspause in Kapitel 1 über.

## Clip C1 (Sam Altman, Stanford GSB)
- **Heute:** C1 ist ein stummer Platzhalter, 13,0 s lang, von 481,18 bis 494,18 (8:01,2), in Kapitel 2. Der Einleitungs-Take t17 endet mit „…listen to what he says about timing.“ Die Musik duckt dort wie unter einem Clip.
- **Quelle:** youtu.be/anAmTGcewX8, etwa 25:08–25:21. Wortlaut in vo-v4.txt und clips_cfg.json; der Clip endet mit „…go do the new thing.“
- **Bauchbinde:** ORIGINAL FOOTAGE · SAM ALTMAN · CEO, OPENAI · STANFORD GSB · 21 OCT 2026.
- **Mit Schnitt:** Den Schnitt vom iMac nach `films/113-…/clips/C1.mp4` legen. Der Ordner ist gitignored; Clip-Dateien und ihre fal-Adressen gehören nie ins Repo.
- Vorher in clips_cfg.json `transcript`, `cues` und `align` auf das tatsächlich Gesagte prüfen. Dann `bash rerun.sh ../../clips`.
- Danach spielt der Clip mit eigenem Ton und eigener Länge, auf Sprechpegel gebracht, die Musik 8 dB tiefer. Alles danach rückt nach: Mid-Rolls 3–5, Abo-Aufrufe, Kurs-Sätze, Endkarte, lines.
- **Die Studio-Zeiten von MR 3–5 ändern sich dann um (echte Länge − 13 s). Neu ablesen!**

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Nach jeder Frage folgen etwa 1,8 s Luft, ein weicher Boom, ein harter Bildschnitt und ein harter Musikwechsel (0,2 s Einblendung gegen Klicks).

| Nr | Frage (Zeile, Take) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | Then why did a team with almost a year's head start vanish in a single day? (1.46, t08) | 244,13 | 244,43 = **4:04:13** | 1,80 s |
| 2 | For lawyers, one like it has already come. (2.51, t14) | 388,90 | 389,20 = **6:29:06** | 1,76 s |
| 3 | How long do you get? (2.109, t21) | 591,92 | 592,22 = **9:52:07** | 1,77 s |
| 4 | Why does that part hold, when so little else does? (3.43, t30) | 791,95 | 792,25 = **13:12:08** | 1,78 s |
| 5 | What do you do with it? (S.04, t37) | 966,16 | 966,46 = **16:06:14** | 1,80 s |

Abstände: 2:24,8 · 3:23,0 · 3:20,0 · 2:54,2. Von MR 5 bis zur Endkarte sind es 2:10,7. Die MR-2-Marke steht im Skript nach einer Aussage, nicht nach einer Frage; sie ist so übernommen.

## Abo-Aufrufe und Kurs-Sätze
| Was | Take | Zeit | Start |
|---|---|---|---|
| Abo-Aufruf 1 („Do you share that hope? Then subscribe.“, Zeile 2.125) | t24 | 638,89–651,00 | 10:38,9 |
| Kurs-Satz 1 („…I will share my knowledge soon. The waitlist is in the pinned comment.“) | t25 | 651,81–657,94 | 10:51,8 |
| Abo-Aufruf 2 („Is that the ending you want too? Then subscribe.“, Zeile S.43) | t41 | 1053,86–1080,30 | 17:33,9 |
| Kurs-Satz 2 (wortgleich; t42 = dieselbe Datei wie t25) | t42 | 1081,11–1087,24 | 18:01,1 |

timing.json `channel_calls` = t24/t41. `course_line` nennt nur t25; t42 steht in `words`/`lines`.

## Sounddesign
**Akzente** (sound_plan.json, sfx-bibliothek/akzent):
- 12 Akzente in 18,5 min, nur in Satzpausen. mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms.
- Die Auswahl ist ohne Hören getroffen. Es gibt kein Bett.

| Zeit | Datei | nach dem Satz |
|---|---|---|
| 155,92 | drop | „Look at the ocean.“ |
| 199,73 | coin | „…now costs less than a dime.“ |
| 244,28 / 389,05 / 592,07 / 792,10 / 966,31 | boom_soft | die fünf Mid-Roll-Fragen |
| 352,42 | shimmer_rings | „Right again.“ (Buchhalterin) |
| 420,52 | tick | „Then the gap shrank to about eleven days.“ |
| 588,12 | glass_hum | „Every opening closes faster.“ |
| 971,92 | dial | „You pick up the phone and call the baker.“ |
| 1096,28 | phone_tap | nach dem letzten „Open it.“ |

**Musik** (music/cues.json, prompts.json; google/lyria-3.5 über fal):
- Stil: mystisch, ohne Schlagzeug, ohne Chor. Drones, Pads, Klavier, Glasharmonika.
- Einsätze:

| Track | Einsatz | Abschnitt | Länge, Schleife |
|---|---|---|---|
| M0 | 0,00 | Hook | 107 s, Überblendung ab 101,84 in M1 |
| M1 | 101,84 | Kapitel 1 bis MR 1 | ab „Start with the place“ − 0,6 s |
| M2 | MR1 244,43 | 2a | |
| M3 | MR2 389,20 | 2b, mit C1 | geschleift auf 203 s |
| M4 | MR3 592,22 | 2c + 3a, Abo 1, Kurs 1 | geschleift auf 200 s |
| M5 | MR4 792,25 | 3b | |
| M6 | MR5 966,46 | Schluss | blendet über der Endkarte aus |

- Pegel: jeder Track flach −37,7 dB RMS. Unter der Stimme duckt die Musik 7 dB, unter dem Clip-Slot weitere 8 dB.
- Vocals-Stem gegen den Mix: M0 −18,7 dB (13 von 106 s über −20 dB), M1 −46, M3 −30, M4 −43, M5 −23,7 (23 von 178 s), M6 −42 dB.
- **M2 ist nicht entstimmt:** fal-ai/demucs hat den Track wegen seiner Inhaltsrichtlinie abgelehnt (content_policy_violation, kein Ergebnis, nicht neu eingereicht). music_urls.txt hat dort „-“, strip_vocals.py nimmt den Rohtrack.
- **M0, M2 und M5 beim Hören auf Stimm-Reste prüfen.**

## Prüfungen
- **Takes:** 44 Takes, keiner fehlt. Die Stimme beginnt frühestens 0,02 s nach Dateianfang (t12, t23) und endet mindestens 0,18 s vor Dateiende. Die letzten 20 ms liegen bei −85 dBFS oder leiser.
- **Whisper** (fal-ai/wizper, 47 Läufe): `whisper_check.py` gegen das Skript ergibt FAIL: none.
  - Normalisiert werden nur Schreibweisen: $-Beträge, plug-ins, start-ups, superintelligence, every one, lawyers'.
  - Geduldet: t27 „a hundred“ (Whisper schreibt „$100 million“).
- **Retakes** (v1 -> seed 4302):
  - t41: Whisper hörte zweimal „four and five“ statt „four in five“; jetzt „4 in 5“.
  - t33: Hauch in „The checking.“ (+11,4, jetzt +8,5 bei normalem Pegel).
  - t34: „It keeps coming true.“ war hauchig (+5,3, −2,9 dB); jetzt unauffällig.
  - Die v1-Dateien liegen in dl/ als `-v1.mp3`.
- **Zwangsausrichtung:** align_ps.py polstert 0,5 s Stille vor. In t26 setzt pocketsphinx das letzte Wort „her“ nicht; es wird über die Energie gesetzt.
- **Hauch** (`check_takes.py`): höchste Werte t33 „The checking.“ +8,5 (Pegel normal), t33 „The judging.“ +4,7, t36 +4,7.
- **Sprechtempo:** Median 169 wpm. Schnell sind t25/t42 (Kurs-Satz, 215 wpm), t37 und t43 (200 wpm).
- **Mix und Untertitel:** −14,0 LUFS / −1,4 dBTP (m4a −1,1). Untertitel ≤ 34 Zeichen.

## Ohr-Abnahme offen
- t33 „The checking.“ (Hauch)
- t25/t42 Tempo des Kurs-Satzes
- t12/t23 früher Einsatz
- t27 „a hundred“
- t41 „four in five“
- Musik: M0, M2 (nicht entstimmt) und M5 auf Stimm-Reste
- Harte Musikwechsel an den 5 Mid-Roll-Schnitten
- Schleifennähte M3/M4
- SFX-Auswahl (drop, coin, dial, phone_tap)
- C1: echter Schnitt fehlt noch

## Kosten (fal)
| Posten | Kosten |
|---|---|
| Stimme, 44 Takes (43 Dateien), 15.683 Zeichen | ≈ 1,25 $ |
| Retakes, 3 Varianten, 1.035 Zeichen | ≈ 0,08 $ |
| Whisper, 47 Läufe | ≈ 0,05 $ |
| Lyria, 7 Tracks | 0,70 $ |
| Demucs, 6 Tracks ≈ 954 s | ≈ 0,67 $ |
| **Zusammen** | **≈ 2,8 $** (Budget 5 $) |
