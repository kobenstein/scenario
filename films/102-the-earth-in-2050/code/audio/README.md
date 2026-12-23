# Film 102 · Ton (audio/)

„The Earth in 2050 If We Get AI Right“. Pipeline von #103 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Regie-Tag nur einmal: `[calm, conversational]` auf t00. t16 (Kernsatz „A.I. won't decide …“) war zuerst mit `[thoughtful]` vertont, kam aber hauchig und leise heraus (A.I. kaum hörbar, Whisper: „I won't decide“); Retake v2 ohne Tag ist drin. Kein Flüstern. Musik: die sechs Lyria-Tracks von #95 (auch #103) unverändert wiederverwendet (music_urls.txt, Vocals-Stem abgezogen). SFX nur aus der sfx-bibliothek.

Ablauf: `make_segments.py` (vo-v3.txt -> segments.json, 46 Takes) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien liegen in /tmp/claude-0/f102/audio (nicht im Repo), Finale in `/tmp/claude-0/f102/audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek (frischer Container).

## Stand 16.12.2026: CLIP-Fassung (beide Clips echt, Wortlaut am Originalton geprüft)
- Clips aus /tmp/claude-0/f102/clips (`CLIPDIR=/tmp/claude-0/f102/clips bash rerun.sh`): **C3** Brockovich 0,23–14,32 s von C3.mp4 = YouTube F0rQlYyjx3o 25:44.73–25:58.82, **14,09 s**, Slot **91,91–106,00** (1:31,9); **C2** Ritchie 0,21–10,90 s von C2.mp4 = YouTube GkAtcFOudDE 03:15.24–03:25.93, **10,69 s**, Slot **587,42–598,11** (9:47,4). Rand vor dem ersten / nach dem letzten Wort: C3 20 / 20 ms (sie spricht davor und danach weiter), C2 40 / 140 ms (Ausklang von „problem.“). Clip-Pegel auf die Sprechlautstärke der Stimme (C3 -8,6 dB, C2 -3,6 dB).
- Dauer **684,49 s (11:24,5)**. Letztes VO-Wort endet bei 668,49 s, Endkarte **669,49–684,49 s** (15 s).
- Mix: **-14,0 LUFS**, True Peak -1,4 dBTP (m4a: -14,0 / -1,3), LRA 4,0. Musik unter den Clips stark geduckt: gemessen (Musik allein gegen Clip-Sprache) ~27 dB unter dem O-Ton, unter der Stimme ~17 dB, also ~10 dB tiefer. Keine SFX über den Clips (nächste Akzente 61,95 und 127,23 bzw. 533,50 und 647,18).
- Untertitel: **379 Cues** inklusive der Clip-Untertitel (Wortlaut aus clips_cfg.json, Zeiten per Zwangsausrichtung am Originalton). Neu in clips_json.py: jede Clip-Zeile bleibt mindestens 0,75 s stehen, die nächste darf dafür bis 0,3 s später beginnen (C3 „They don't want you“ und C2 „that I think people“ waren 0,48 / 0,66 s, jetzt je 0,71 s); im ganzen Film keine Zeile unter 0,7 s.
- Kapitel: H 0:00,7 · 1 0:59,9 · 2 2:35,1 · 3 3:39,7 · 4 4:42,4 · 5 6:12,0 · 6 7:42,3 · 7 8:25,0 · S 10:02,8.
- Clip-Anteil (`python3 tools/clip_check.py` an der Repo-Wurzel): 2 Clips, 24,8 s von 684 s = 3,6 % (Grenze 10 %), Ampel **GELB** nur wegen der Anzahl (Ziel 3–6; C1 Liebreich fällt aus, KI-Stimme im Original).
- Sicherung der ERSATZ-Ausgaben: /tmp/claude-0/f102/audio/out_ersatz_v1.

## Stand 15.12.2026 ~15:30 UTC: ERSATZ-Fassung (noch keine Clips, überholt)
- Dauer **684,01 s (11:24,0)**. Letztes VO-Wort endet bei 668,01 s, Endkarte **669,01–684,01 s** (15 s).
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 4,4.
- Untertitel: 363 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern: 2050, 2030, 2027, 2035, 2040, 10, 33, 3%, 80%, $725 billion, 8 cents, 400,000, 12 months, 3 degrees; A.I. -> AI. Während der stummen Zitatkarten keine Untertitel (der Wortlaut steht im Bild).
- Kapitel: H 0:00,7 · 1 0:59,9 · 2 2:34,9 · 3 3:39,6 · 4 4:42,2 · 5 6:11,8 · 6 7:42,2 · 7 8:24,8 · S 10:02,4. Der Hook geht ohne Abschnittspause in Akt 1 über (0,8 s, REGELN §3).
- `[pause]` = 1,5 s Stille (nach t13 „five years before“, nach dem Kernsatz t16, nach t33 „changed their nets“).

## timing.json für das Bild
- `sections` = Takes t00…t45 (`.sec` = Kapitel H, 1…7, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt (H.01…H.19, 1.01…, S.23) = genau die Zeilen-IDs von `code/tools/shots102.py`. Geprüft: alle 176 Zeilen der Shotliste (173 Sätze + C3, C2, END) finden ihre Phrase, Startzeit = Satzstart. Dazu die Slot-Zeilen C3/C2 und END; jede Zeile hat `start`, `end`, `gap_after`, `take`, bei Zitatkarten `card`.
- `clips`: Z1/Z2 (kind `card`, under true, der Sprecher liest) und C3/C2 (seit 16.12. kind `clip` mit Originalton, under false; ohne Clip-Datei kind `ersatz` = stumme Zitatkarte). `quotes` = nur Z1/Z2 (mit `parts`, `read`, `source`). `slots` = C3/C2 mit Wortlaut, Bauchbinde, Quelle.
- Satzende wie in der Shotliste: . ? ! (auch vor schließendem Anführungszeichen), „A.I.“ nur vor einem Großbuchstaben; jedes Take-Ende schließt einen Satz.

## Die zwei Clip-Stellen (C3 Brockovich · C2 Ritchie)
Pro Stelle drei Einträge in segments.json: Einleitungs-Take (`lead`: t05 für C3, t38 für C2), Slot (`slot`), Ersatz (`ersatz`: C3e/C2e = Zitatkarte). Der Einleitungs-Take läuft immer (er nennt die Person und passt vor Clip wie vor Karte). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Cx.wav`**: stummer Slot `kind: "ersatz"`, `ersatz_type: "quote_card"`, so lang wie der Clip (clips.json dauer_s), 0,9 s Luft davor und danach. Das Bild zeigt die Zitatkarte mit ihrem Wortlaut, kein Sprecher. Die Musik steigt dort um 5 dB (sound_plan `slot_swell_db`), damit die Lesezeit getragen ist.
- **mit Clip** (heute: `CLIPDIR=/tmp/claude-0/f102/clips bash rerun.sh` mit C3.mp4 und C2.mp4): der Slot wird `kind: "clip"` mit Originalton in eigener Länge (auf Sprechpegel der Stimme gebracht, Musik 8 dB tiefer), alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, lines). Vorher in clips_cfg.json transcript, cues und align auf den exakten Wortlaut setzen und `in`/`out` (Sekunden in der Clip-Datei) so legen, dass vor dem ersten und nach dem letzten Wort kein fremdes Wort hörbar ist. Stand 16.12.: Wortlaut beider Clips mit Whisper am Original geprüft (`status: geprüft`). Fürs Bild schneidet `code/tools/clipframes.sh` dieselben in/out-Punkte (aus `clipwav/<id>.json`) als 30-fps-Einzelbilder nach /tmp/claude-0/f102/clipframes/<id>/.
- `CLIP_PLACEHOLDER=1`: stumme Clip-Slots mit der geschätzten Länge (Layout-Vorschau, gleiche Zeiten wie heute).

| ID | Slot (Clip, Originalton) | Länge | Einleitung | Quelle (YouTube) | Zeitmarke |
|---|---|---|---|---|---|
| C3 | 91,91–106,00 (1:31,9) | 14,09 s | t05 „She's against secret deals, signed before the neighbors can ask a question.“ | F0rQlYyjx3o (Offline with Jon Favreau, Okt. 2026) | 25:44.73–25:58.82, geprüft |
| C2 | 587,42–598,11 (9:47,4) | 10,69 s | t38 „… says the data scientist Hannah Ritchie.“ | GkAtcFOudDE (The Prof G Pod, 20.8.2026) | 03:15.24–03:25.93, geprüft |

Zitatkarten mit Sprecher: **Z1** Liebreich 189,50–195,97 (t11, ganzer Take) · **Z2** Epstein 393,91–403,53 (t26 bis „… not more expensive.“; „Some in tech go further …“ gehört nicht mehr zur Karte).

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen aus vo-v3 beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | If both weights are real, what decides which way it tips by twenty fifty? (2.15) | 217,98 | 218,28 = 3:38:08 | 1,76 s |
| 2 | So if the rule is this clear, why isn't it happening? (4.19) | 370,24 | 370,54 = 6:10:16 | 1,78 s |
| 3 | And after all we've taken from it, can it still come back? (6.11) | 503,24 | 503,54 = 8:23:16 | 1,78 s |

`tools/midroll_punkte.py` (11:24 -> 3 Punkte) listet alle drei als stärkste Kandidaten (Wert 2,90 / 2,60 / 2,70), schlägt nach seiner Gleichverteilung aber 2:33,8 („Is that the verdict?“) · 6:10,4 · 9:33,8 („… hour by hour?“, mitten in einer Aufzählung) vor. Genommen sind die Skript-Marken: Abstände 2:32 und 2:13, letzte 166 s vor dem Abspann.

Abo-Aufrufe: t17 271,09–281,02 und t43 647,92–655,76. Kurs-Satz t44: 656,57–662,82.

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), Auswahl ohne Hören:
- 5,00 shimmer nach „If we get A.I. right.“ · 61,95 brass_click nach „Picture an old balance scale.“ · 127,23 brick nach „It drops.“ (der eine schwere Schlag)
- 218,13 / 370,39 / 503,39 boom_soft nach den drei Mid-Roll-Fragen
- 269,63 glass_hum nach dem ersten Kernsatz „It will decide how fast.“ (in der Pause)
- 492,70 drop nach „steer water back into the ground.“ · 533,50 stamp nach „from A to G, like refrigerators.“ · 647,18 shimmer nach „Set it first.“
- Bett: surf_night erst NACH dem letzten Wort („comes ashore to nest.“), 668,64 bis Filmende, unter der Endkarte; Schleife mit 2 s Überblendung.
- Über den Clip-Slots (91,91–106,00 und 587,42–598,11) liegt kein Akzent.

Musik (music/cues.json, ein Track pro Kapitelblock, Wechsel am Hook-Ende und an den drei Mid-Roll-Schnitten):
M0 Hook 0,00 · M1 Akte 1–2 ab „Picture an old balance scale“ (59,34) · M2 Akte 3–4 ab MR1 218,28 (einmal geschleift, Naht 362,9–365,9 unter „Steady, but costly and late.“) · M3 Akte 5–6 ab MR2 370,54 (dunkler werdend) · M4 Akt 7 ab MR3 503,54 (warm, Schildkröte) · M5 Schluss ab 601,84, blendet über der Endkarte aus. M4 hatte bei #95 den deutlichsten Vocals-Rest (-21 dB, abgezogen).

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
t16 und t42 („A.I.“ am Satzanfang, Kernsatz), t01/t40 („A full river“), t18 (Pause bei „one rule“), t30 (Muridke, Karamat Ali), t35 („from A to G“), t05 (Brockovich), t10/t11 (Liebreich), die zwei Clips C3/C2 (Pegel gegen die Stimme, Schnitt am Anfang und Ende, Musik darunter), M2-Schleifennaht bei 6:03, Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (vor allem stamp und brick), Bett surf_night unter der Endkarte.

## Kosten (fal)
Stimme 46 Takes, 8.621 Zeichen + Tag ≈ 0,69 $; t16-Retakes (2 Versuche) ≈ 0,02 $; Whisper 2 Läufe < 0,05 $; Musik 0 $ (wiederverwendet). Zusammen ≈ 0,75 $.
