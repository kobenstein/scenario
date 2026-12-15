# Film 102 · Ton (audio/)

„The Earth in 2050 If We Get AI Right“. Pipeline von #103 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Regie-Tag nur einmal: `[calm, conversational]` auf t00. t16 (Kernsatz „A.I. won't decide …“) war zuerst mit `[thoughtful]` vertont, kam aber hauchig und leise heraus (A.I. kaum hörbar, Whisper: „I won't decide“); Retake v2 ohne Tag ist drin. Kein Flüstern. Musik: die sechs Lyria-Tracks von #95 (auch #103) unverändert wiederverwendet (music_urls.txt, Vocals-Stem abgezogen). SFX nur aus der sfx-bibliothek.

Ablauf: `make_segments.py` (vo-v3.txt -> segments.json, 46 Takes) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien liegen in /tmp/claude-0/f102/audio (nicht im Repo), Finale in `/tmp/claude-0/f102/audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek (frischer Container).

## Stand 15.12.2026 ~15:30 UTC: ERSATZ-Fassung (noch keine Clips)
- Dauer **684,01 s (11:24,0)**. Letztes VO-Wort endet bei 668,01 s, Endkarte **669,01–684,01 s** (15 s).
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 4,4.
- Untertitel: 363 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern: 2050, 2030, 2027, 2035, 2040, 10, 33, 3%, 80%, $725 billion, 8 cents, 400,000, 12 months, 3 degrees; A.I. -> AI. Während der stummen Zitatkarten keine Untertitel (der Wortlaut steht im Bild).
- Kapitel: H 0:00,7 · 1 0:59,9 · 2 2:34,9 · 3 3:39,6 · 4 4:42,2 · 5 6:11,8 · 6 7:42,2 · 7 8:24,8 · S 10:02,4. Der Hook geht ohne Abschnittspause in Akt 1 über (0,8 s, REGELN §3).
- `[pause]` = 1,5 s Stille (nach t13 „five years before“, nach dem Kernsatz t16, nach t33 „changed their nets“).

## timing.json für das Bild
- `sections` = Takes t00…t45 (`.sec` = Kapitel H, 1…7, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt (H.01…H.19, 1.01…, S.23) = genau die Zeilen-IDs von `code/tools/shots102.py`. Geprüft: alle 176 Zeilen der Shotliste (173 Sätze + C3, C2, END) finden ihre Phrase, Startzeit = Satzstart. Dazu die Slot-Zeilen C3/C2 und END; jede Zeile hat `start`, `end`, `gap_after`, `take`, bei Zitatkarten `card`.
- `clips`: Z1/Z2 (kind `card`, under true, der Sprecher liest) und C3/C2 (kind `ersatz` = stumme Zitatkarte, under false; später kind `clip`). `quotes` = nur Z1/Z2 (mit `parts`, `read`, `source`). `slots` = C3/C2 mit Wortlaut, Bauchbinde, Quelle.
- Satzende wie in der Shotliste: . ? ! (auch vor schließendem Anführungszeichen), „A.I.“ nur vor einem Großbuchstaben; jedes Take-Ende schließt einen Satz.

## Die zwei Clip-Stellen (C3 Brockovich · C2 Ritchie)
Pro Stelle drei Einträge in segments.json: Einleitungs-Take (`lead`: t05 für C3, t38 für C2), Slot (`slot`), Ersatz (`ersatz`: C3e/C2e = Zitatkarte). Der Einleitungs-Take läuft immer (er nennt die Person und passt vor Clip wie vor Karte). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Cx.wav`** (heute): stummer Slot `kind: "ersatz"`, `ersatz_type: "quote_card"`, so lang wie der Clip (clips.json dauer_s), 0,9 s Luft davor und danach. Das Bild zeigt die Zitatkarte mit ihrem Wortlaut, kein Sprecher. Die Musik steigt dort um 5 dB (sound_plan `slot_swell_db`), damit die Lesezeit getragen ist.
- **mit Clip** (`bash rerun.sh CLIPDIR` mit C3.mp4 und/oder C2.mp4): der Slot wird `kind: "clip"` mit Originalton in eigener Länge (auf Sprechpegel der Stimme gebracht, Musik 8 dB tiefer), alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, lines). Vorher in clips_cfg.json transcript, cues und align auf den exakten Wortlaut korrigieren (heute aus zwei Auto-Transkripten, **ungeprüft**). Getestet mit zwei Probe-Clips (12,6 s / 9,8 s) in einer Kopie: Dauer 682,14 s, Mid-Rolls 3:36,8 · 6:09,1 · 8:22,1, Clip-Untertitel dabei (379 Cues), -14,0 LUFS.
- `CLIP_PLACEHOLDER=1`: stumme Clip-Slots mit der geschätzten Länge (Layout-Vorschau, gleiche Zeiten wie heute).

| ID | Slot heute (Ersatz-Karte) | Länge | Einleitung | Quelle (YouTube) | Zeitmarke |
|---|---|---|---|---|---|
| C3 | 91,91–105,81 (1:31,9) | 13,9 s | t05 „She's against secret deals, signed before the neighbors can ask a question.“ | F0rQlYyjx3o 25:48–26:03 | ±3 s, am iMac bestätigen |
| C2 | 587,23–597,63 (9:47,2) | 10,4 s | t38 „… says the data scientist Hannah Ritchie.“ | GkAtcFOudDE 03:16–03:27 | ±2 s, am iMac bestätigen |

Zitatkarten mit Sprecher: **Z1** Liebreich 189,31–195,78 (t11, ganzer Take) · **Z2** Epstein 393,72–403,34 (t26 bis „… not more expensive.“; „Some in tech go further …“ gehört nicht mehr zur Karte).

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen aus vo-v3 beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | If both weights are real, what decides which way it tips by twenty fifty? (2.15) | 217,79 | 218,09 = 3:38:03 | 1,76 s |
| 2 | So if the rule is this clear, why isn't it happening? (4.19) | 370,05 | 370,35 = 6:10:11 | 1,78 s |
| 3 | And after all we've taken from it, can it still come back? (6.11) | 503,05 | 503,35 = 8:23:11 | 1,78 s |

`tools/midroll_punkte.py` (11:24 -> 3 Punkte) listet alle drei als stärkste Kandidaten (Wert 2,90 / 2,60 / 2,70), schlägt nach seiner Gleichverteilung aber 2:33,8 („Is that the verdict?“) · 6:10,4 · 9:33,8 („… hour by hour?“, mitten in einer Aufzählung) vor. Genommen sind die Skript-Marken: Abstände 2:32 und 2:13, letzte 166 s vor dem Abspann.

Abo-Aufrufe: t17 270,90–280,83 und t43 647,44–655,28. Kurs-Satz t44: 656,09–662,34.

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), Auswahl ohne Hören:
- 5,00 shimmer nach „If we get A.I. right.“ · 61,95 brass_click nach „Picture an old balance scale.“ · 127,04 brick nach „It drops.“ (der eine schwere Schlag)
- 217,94 / 370,20 / 503,20 boom_soft nach den drei Mid-Roll-Fragen
- 269,44 glass_hum nach dem ersten Kernsatz „It will decide how fast.“ (in der Pause)
- 492,51 drop nach „steer water back into the ground.“ · 533,31 stamp nach „from A to G, like refrigerators.“ · 646,70 shimmer nach „Set it first.“
- Bett: surf_night erst NACH dem letzten Wort („comes ashore to nest.“), 668,16 bis Filmende, unter der Endkarte; Schleife mit 2 s Überblendung.

Musik (music/cues.json, ein Track pro Kapitelblock, Wechsel am Hook-Ende und an den drei Mid-Roll-Schnitten):
M0 Hook 0,00 · M1 Akte 1–2 ab „Picture an old balance scale“ (59,34) · M2 Akte 3–4 ab MR1 218,09 (einmal geschleift, Naht 362,7–365,7 unter „Steady, but costly and late.“) · M3 Akte 5–6 ab MR2 370,35 (dunkler werdend) · M4 Akt 7 ab MR3 503,35 (warm, Schildkröte) · M5 Schluss ab 601,36, blendet über der Endkarte aus. M4 hatte bei #95 den deutlichsten Vocals-Rest (-21 dB, abgezogen).

## Prüfungen
- 46 Takes, keiner fehlt, keiner abgeschnitten (Ausklang jeweils -80 dB oder leiser). Pocketsphinx (check_takes.py) meldet viele CHECKs, wie bei dieser Stimme üblich; alle gemeldeten Lücken hat Whisper gehört, bis auf das „A“ in „A full river“ (t01, siehe unten).
- Whisper (fal-ai/wizper) über alle Takes gegen das Skript gelesen: kein Satz fehlt, nichts doppelt oder verdreht. Sprechtempo Median 154 wpm; schnell: t39 „Put the pressure …“ und t44 Kurs-Satz (je 207 wpm).
- Wortzeiten: drei Fehlgriffe der Zwangsausrichtung von Hand an der Energiekurve korrigiert (build_vo.py `WORD_FIX`): t29 „But“ saß auf dem Ende von „share.“ (0,5 s zu früh, Zeile 5.18 mit), t18 „the energy agency“, t03 „a new“.
- Whisper-Abweichungen für den Ohr-Check:
  - t16 neu (v2): „A. I won't decide“ (kurze Lücke zwischen A und I, wie in t42). v1 und ein Versuch mit `[calm, conversational]` hörte Whisper als „I won't decide“.
  - t01 und t40: „Clean air. A full river.“ -> „Clean air. full river.“ (das „A“ ist nur ~50 ms lang, beide Male)
  - t18: „With one rule any city …“ -> Whisper setzt ein Komma nach „rule“ (Pause an der falschen Stelle?)
  - „Tol“ -> „Toll“, „brake“ -> „break“ (gleich klingend); „Punjab“ -> „panjab“; „Muridke“, „Karamat Ali“, „Brockovich“, „Liebreich“ erkannt

## Ohr-Abnahme offen
t16 und t42 („A.I.“ am Satzanfang, Kernsatz), t01/t40 („A full river“), t18 (Pause bei „one rule“), t30 (Muridke, Karamat Ali), t35 („from A to G“), t05 (Brockovich), t10/t11 (Liebreich), stumme Zitatkarten C3/C2 (13,9 s / 10,4 s nur Musik: Lautstärke, Länge), M2-Schleifennaht bei 6:03, Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (vor allem stamp und brick), Bett surf_night unter der Endkarte.

## Kosten (fal)
Stimme 46 Takes, 8.621 Zeichen + Tag ≈ 0,69 $; t16-Retakes (2 Versuche) ≈ 0,02 $; Whisper 2 Läufe < 0,05 $; Musik 0 $ (wiederverwendet). Zusammen ≈ 0,75 $.
