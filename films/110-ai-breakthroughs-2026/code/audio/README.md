# Film 110 · Ton (audio/)

„The 30 Biggest AI Breakthroughs of 2026“. Die Pipeline stammt von #115 und ist hier erweitert: Einordnungs-Takes für die Extra-Clips des Clip-Agenten, Clip-Schnitt am Ton, Strecken statt Loopen der Musik. Eingabe ist `vo-v3.txt` (= skript-v3.md ohne Marken, faktengeprüft, Wortlaut unverändert).

- **Stimme:** ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Nur zwei Regie-Tags: `[calm, conversational]` auf t00 und `[thoughtful]` auf t52 („If normal can be wrong …“, Schluss). Kein Flüstern, kein `[softly]`.
- **Musik:** neuer Satz aus Lyria 3.5 (11 Tracks, REGELN 16: der alte Satz von #95 lief schon in 7 Filmen). Jeder Track geht durch fal-ai/demucs, der Vocals-Stem wird abgezogen (strip_vocals.py).
- **SFX:** nur aus der sfx-bibliothek (akzent/).

**Ablauf:** `vo_from_skript.py` (skript-v3.md → vo-v3.txt, prüft Marken) → `make_segments.py` (segments.json: 55 Skript-Takes, Slot C3, dazu die Einordnungs-Takes aus clips.json) → Takes über fal (fal_urls.txt, `takes.py`) → `align_ps.py` (pocketsphinx, Wortzeiten) → `check_takes.py` + Whisper (fal-ai/wizper) → `clips_wav.py` (Clip-Schnitt) → `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) → `clips_json.py` (clip_cues.json) → `mix.py` (-14 LUFS) → `subs.py` (ASS + SRT).

**Alles neu bauen:** `bash rerun.sh [CLIPDIR]` (etwa 6 min). Arbeitsordner: `/tmp/f110/audio` (anderer Ordner mit `F110W=…`), nicht im Repo. Die fertigen Dateien liegen in `/tmp/f110/audio/out/`. `fetch_work.sh` baut den Arbeitsordner in einem frischen Container neu auf: Takes von fal_urls.txt, Musik und Vocals von music_urls.txt, SFX aus der Bibliothek. rerun.sh ruft es selbst auf, wenn etwas fehlt. **clips.json gehört dem Clip-Agenten.** Die Pipeline liest sie nur und schreibt sie nie.

## Stand 24.12.2026 ~00:45 UTC: ERSATZ-Fassung (noch keine Clip-Dateien)
- Dauer **1279,48 s (21:19,5)**. Das letzte VO-Wort endet bei 1263,48 s, die Endkarte läuft **1264,48–1279,48 s** (15 s).
- 3112 Wörter. **55 Skript-Takes** (t00–t54) sind vertont, 54 davon laufen im Film. t31 ist die Einleitung zu C3 und wartet auf den Clip. Dazu kommen **7 Einordnungs-Takes** (eC1, eC2, eC4–eC8), die nur mit Clip-Datei in den Film kommen. Es fehlt kein Take (`missing_takes: []`).
- Mix: **-14,0 LUFS, True Peak -1,4 dBTP, LRA 3,6** (m4a: -14,1 LUFS / -1,1 dBTP).
- Untertitel: **746 Cues**, je eine Zeile mit höchstens 34 Zeichen. ASS (Inter 19, Outline 1,4, MarginV 20, REGELN 14.4) und SRT. Platz-Titel stehen als Ziffern („Number 30.“, „29.“ … „Number 1.“), ebenso Zahlen ab 10, $50,000, $69, 63% und 2000s. „artificial intelligence“ ist ausgeschrieben wie im VO.

## Kapitel (timing.json `levels`)
| | Kapitel | von | bis |
|---|---|---|---|
| H | Hook | 0:00,7 | 1:01,1 |
| 1 | Plätze 30–21 | 1:02,4 | 6:05,0 |
| 2 | Plätze 20–11 | 6:06,7 | 11:08,3 |
| A | Abo 1 + Kurs-Satz | 11:09,7 | 11:31,2 |
| Z | Zwischenhalt (zwei Schlagzeilen, Top 3 angeteasert) | 11:32,6 | 12:23,9 |
| 3 | Plätze 10–4 (LÖSUNG ab Platz 10, C3) | 12:25,7 | 16:53,7 |
| 4 | Plätze 3–1, Schluss | 16:55,1 | 20:41,6 |
| E | Abo 2 + Kurs-Satz, dann Endkarte | 20:42,9 | 21:03,5 |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die Marken [MID-ROLL] stehen in skript-v3.md. Nach jeder Frage folgen etwa 1,8 s Luft. Regeln (REGELN 3.9, über 21 min = 6 Stück): Der erste Punkt liegt bei 3:06 (mindestens 2:00), die Abstände betragen 2:51 bis 3:19 (erlaubt 2,5–4 min), der letzte liegt 2:46 vor dem Ende (mindestens 75 s).

| Nr | Take | Frage | Frage-Ende | Studio | Luft |
|---|---|---|---|---|---|
| 1 | t06 | The plastic bottle you threw away this morning. | 186,53 | 186,83 = **3:06:25** | 1,79 s |
| 2 | t13 | How many answers like hers are still sitting in a file? | 364,95 | 365,25 = **6:05:08** | 1,79 s |
| 3 | t21 | Would you want a machine writing to your child? | 562,69 | 562,99 = **9:22:29** | 1,79 s |
| 4 | t29 | And one begins with that word from the clinic. | 743,91 | 744,21 = **12:24:06** | 1,77 s |
| 5 | t39 | The little padlock next to a web address. | 914,76 | 915,06 = **15:15:02** | 1,79 s |
| 6 | t47 | So did a man and a machine really crack it? | 1113,63 | 1113,93 = **18:33:28** | 1,78 s |

**Abo und Kurs:** Abo 1 ist t26, der Take beginnt bei 669,67 s (52,3 %, erlaubt 40–60 %). Der Aufruf ab „This channel is here“ läuft 676,97–683,66, der Kurs-Satz t27 684,47–691,19 (53,5 %). Abo 2 ist t53, 1242,93–1255,95, der Kurs-Satz t54 1256,76–1263,48. Die **LÖSUNG** (Platz 10, t30) beginnt bei 745,68 s, das sind 58,3 % (höchstens 65 %).

## Clips
### C3 Jessie Gommers (im Skript, [CLIP C3])
Drei Einträge in segments.json: Einleitungs-Take t31 („One of the researchers on the trial explains who still makes the call.“), Slot C3 und Ersatz-Take t32 (derselbe Satz plus das Zitat, gesprochen).
- **Ohne `C3`-Datei (heute):** Der Ersatz-Take läuft 767,04–779,85 s, das Zitat ab 771,51. slots.json führt den Slot als `kind: "ersatz"` mit `quote_card_text` (der Wortlaut im Bild: „The breast radiologist was still the one who made the final recall decision. So at this point, AI is not taking over.“, wie in den YouTube-Untertiteln und in clips.json) und Bauchbinde „JESSIE GOMMERS · MASAI TRIAL · ORIGINAL FOOTAGE“. Die Stimme sagt „artificial intelligence“ (REGELN 5.4).
- **Mit Clip:** Erst t31, dann der Clip (Originalton, 9,6 s laut clips.json). t32 fällt weg, alles danach rückt nach.

### Extra-Clips aus clips.json (Clip-Agent)
Jeder Extra-Clip kommt nur in den Film, wenn seine Datei im CLIPDIR liegt. Dann steht nach dem Anker-Satz erst der Einordnungs-Take `e<id>` (der neue VO-Satz aus clips.json `einordnung`), danach der Clip. Ohne Datei bleibt der Film so, wie er geschrieben ist. Alle Einordnungs-Takes sind vertont und mit Whisper geprüft.

| ID | Sprecher | Platz | Länge | nach dem Satz | Einordnung (Take) | Ampel |
|---|---|---|---|---|---|---|
| C1 | Gašper Beguš (optional) | 29 Wale | 4,7 s | „To us, it always sounded like clicking. Nothing more.“ | eC1 „In September, Gašper Beguš, a Berkeley linguist …“ | gelb |
| C2 | Catherine Brownstein | 21 Kyra | 8,6 s | „For most of her life, her illness had no name. Now it does.“ | eC2 „Catherine Brownstein, a geneticist at Boston Children's Hospital …“ | grün |
| C4 | Tekedra Mawakana | 16 Robotaxi | 13,7 s | „No hands on the wheel. No feet on the pedals.“ | eC4 „In a talk at Stanford, Waymo's co-chief executive …“ | grün |
| C5 | Kevin Buzzard | 7 Fermat | 4,6 s | „The machine had needed eleven days.“ | eC5 „On a podcast released in December, Buzzard …“ | gelb |
| C6 | Mary | 4 Stimme | 7,5 s | „The first sentence she chose was: …“ | eC6 „And she does. Here she is in a recording …“ | grün |
| C7 | Martin Bridson | 2 Riemann | 9,4 s | „… So officially, the problem is still open.“ | eC7 „Martin Bridson heads the institute that awards that prize. …“ | gelb |
| C8 | Ajit Goenka | 1 normal | 10,3 s | „The cancer that is almost always found too late was already there, in the file.“ | eC8 „On a podcast in May, Ajit Goenka, the Mayo Clinic radiologist …“ | gelb |

Die eC-Sätze stehen nicht in vo-v3.txt. Ihr Wortlaut kommt vom Clip-Agenten (clips.json, skript/clips-v3.md). Bevor die Clips eingesetzt werden, muss der Thread die Sätze freigeben.

### Clips einsetzen
1. Die Clip-Dateien nach ID benennen (`C1.mp4`, `C3.mp4`, …, beliebige Teilmenge) und in einen Ordner legen. Erlaubt ist das ganze Quellvideo oder nur das Download-Fenster `dl_from`–`dl_to` aus clips.json (je 3 s Rand).
2. `bash rerun.sh /pfad/zum/clipordner`. clips_wav.py schneidet an in/out aus clips.json (±1,5 s genau) und rastet am Ton ein: Wortgrenzen per pocketsphinx ±2 s, abgeglichen mit dem Transkript. Es schreibt `clipwav/<id>.wav` und `<id>.json` (`file_in_s`/`file_out_s` für das Bild, sie stehen auch in slots.json).
3. Im Log steht pro Clip „snapped“ oder „NOT snapped (CHECK …)“. Jeden Schnitt anhören. Bei Bedarf in clips_cfg.json `in`/`out` (Sekunden in der Datei) eintragen, den Wortlaut am Ton prüfen (bei C3: „radiologist“ oder, wie in der AP-Shotlist, „radiologists“), `cues` setzen und `cues_locked: true`.
4. Alles danach rückt nach: Mid-Rolls, Abo, Kurs, LÖSUNG, Musik und Endkarte. Die neuen Zeiten stehen in timing.json und slots.json. `tools/clip_check.py` läuft automatisch (Clip-Anteil höchstens 8 %).
5. Kommt später ein neuer Clip in clips.json dazu, legt make_segments.py den Take `e<id>` an und takes.py meldet ihn als fehlend. Dann `python3 takes.py todo`, über das fal-MCP mit denselben Stimm-Einstellungen vertonen, `python3 takes.py add e<id>=<url>` und rerun.sh erneut starten. Bis dahin liegt eine stumme Lücke im Film (`missing_takes`).
- `CLIP_PLACEHOLDER=1 bash rerun.sh` zeigt das Layout mit stummen Slots in der Länge aus clips.json.
- **Getestet mit allen 8 Platzhaltern:** 23:17,9; Mid-Rolls bei 3:19:01 · 6:34:28 · 10:15:29 · 13:17:05 · 16:21:06 · 19:54:06 (alle Regeln erfüllt); Abo 1 bei 51,7 %, LÖSUNG bei 57,1 %; Clip-Anteil 68,4 s = 4,9 % (clip_check: GRÜN). Musik ohne Loop, höchstens um den Faktor 1,064 gestreckt (M1b).
- **Getestet mit 4 Test-Dateien** (C1, C3, C5, C8; als „Clip“ dienten Stücke aus VO-Takes): 22:04,7, -14,0 LUFS. Die eC-Takes stehen vor den Clips, die Bauchbinden in slots.json, die Musik loopt nicht. Wie erwartet rastet der Schnitt bei fremdem Ton nicht ein, das Log meldet „NOT snapped“.

## Musik (music/prompts.json, music/cues.json, music_urls.txt)
Mystisch, ohne Schlagzeug und ohne Chor (REGELN 13.14). Ein Track pro Kapitel. Lyria 3.5 bricht bei etwa 3:00 ab, deshalb haben die langen Kapitel einen zweiten Teil. Die Überblendung dauert 3 s und beginnt 0,6 s vor dem Platz-Titel. Ist ein Track bis zu 15 % zu kurz, streckt mix.py ihn (rubberband, Tonhöhe bleibt). Erst darüber würde er mit 3 s Überblendung geloopt. In der ERSATZ-Fassung wird kein Track gestreckt oder geloopt.

| Track | ab (ERSATZ) | Stichwort | Länge | Vocals-Stem vor dem Abzug |
|---|---|---|---|---|
| M0 | 0:00,0 (ab dem ersten Bild, REGELN 4) | Hook | 74,9 s | -46,8 dB |
| M1 | 1:01,8 | „Number thirty. The ground“ | 159,4 s | -39,7 dB |
| M1b | 3:29,3 | „Twenty-five. Lungs“ | 167,6 s | -40,4 dB |
| M2 | 6:06,1 | „Twenty. Inside the machine“ | 177,0 s | -26,7 dB (Töne um 130/280/970 Hz, 7:36 und 8:09–8:13) |
| M2b | 8:26,5 | „Fifteen. A giant“ | 171,3 s | -47,4 dB |
| M3 | 11:09,1 | „Twenty down, ten to go“ | 147,9 s | -42,7 dB |
| M4 | 12:25,1 | „Ten. Too few doctors“ | 179,9 s | -36,8 dB |
| M4b | 15:10,8 | „Six. The little padlock“ | 121,2 s | -40,3 dB |
| M5 | 16:54,5 | „Three. A scroll“ | 179,0 s | -23,3 dB (reiner Ton ~550 Hz, 18:22–18:28) |
| M5b | 19:11,6 | „Number one. That word“ | 100,0 s | -16,0 dB (reiner Ton ~425 Hz, ohne Anteile über 2 kHz, also Glas- oder Flächenklang und keine Stimme; ab 19:59,6) |
| M6 | 20:07,9 | „If normal can be wrong“ (2. Mal) | 112,3 s | -57,6 dB, blendet über der Endkarte aus |

- M1b v1 wurde von Lyrias Inhaltsprüfung abgelehnt (content_policy_violation, ohne Ausgabe und ohne Kosten). v2 beschreibt nur noch die Musik.
- M5b kam nach dem Clip-Test dazu. Mit C7 und C8 dauern die Top 3 etwa 3:52. M5 (179 s) hätte sonst mitten in Platz 1 geloopt, und in der ERSATZ-Fassung entfällt dadurch das Strecken von M5 (vorher Faktor 1,108).

## Sounddesign (sound_plan.json)
Sparsam und nur in Satzpausen. Wenn die Pause zu kurz ist, wird der Akzent gekürzt. Ausgewählt wurde ohne Hören.
- shimmer_rings (-21 dB relativ) jeweils nach den 6 Mid-Roll-Fragen: 3:06,7 · 6:05,1 · 9:22,8 · 12:24,1 · 15:14,9 · 18:33,8
- gust nach „a hurricane that didn't exist yet“: 14:29,5
- pages nach „scholars checked every line“: 17:29,8
- stamp nach „were fine. Normal.“: 19:39,1 (auf 0,38 s gekürzt)
- bloom nach „It'll be early.“: 20:41,7

## Prüfungen
- **Takes:** 62 vertont, keiner fehlt, keiner abgeschnitten. Jeder Take beginnt und endet in Stille, die lauteste letzte 0,1 s liegt bei -65,8 dB.
- **Whisper** (fal-ai/wizper v3) über die ganze VO-Spur (vo.m4a), Wort für Wort gegen timing.json: **3138 von 3138 Wörtern, 99,5 % gleich**. Kein Satz fehlt oder ist verdreht, das Ersatz-Zitat ist vollständig. Die Abweichungen sind Schreibweisen: „$69“, „5,500“, „100,000“, „2022“, „reread“, „everyone“ statt „every one“, „super intelligence“, „Riss“ für Rhys (die richtige Aussprache „Riess“), „Long“ für Lång (schwedische Aussprache), „Alpogé“. **Eine Stelle hören:** t18 „rides like that passed 900,000“, Whisper versteht „pass“.
- Whisper über die 7 eC-Takes: vollständig. Abweichungen nur bei Namen: „Gaspar Begus“, „Katherine“, „Takedra Mawakana“, „Britson“, „Chipsmaker“ (= chip's maker).
- **pocketsphinx (check_takes.py):** viele CHECKs, wie bei dieser Stimme üblich (Namen, schwache Wörter). Das Tempo liegt im Median bei 157 wpm. Schnell sind: Kurs-Satz t27/t54 mit 207 wpm (build_vo setzt nach „made?“ 0,15 s und nach „soon.“ 0,3 s Atem dazu), t49 mit 200 wpm, t13 mit 190 wpm, t45 mit 180 wpm.
- Mid-Roll-Regeln, Abo-Fenster, LÖSUNG, Lautheit und Untertitel siehe oben.

## Ohr-Abnahme offen
1. t18, 8:08,7: „passed 900,000 a week“. Ist das -ed hörbar?
2. Kurs-Satz t27 (11:24,5–11:31,2) und t54 (20:56,8–21:03,5): 207 wpm. Wirkt der Satz trotz Atempausen gehetzt?
3. t49, 19:04,6–19:11,2: „After more than a century and a half …“ mit 200 wpm direkt vor „Number one“. Zu schnell?
4. t13, 6:01,5–6:05,0: Mid-Roll-Frage 2 mit 190 wpm.
5. Namen: Pompeii (0:43, 16:59), Rhys Hibbert (4:55), Kyra Benton (5:28), Kristina Lång und Malmö (12:40), David Gross (13:53), Kevin Buzzard (14:53), Riemann (18:05), Levent Alpöge (18:27). Erst mit Clip: Gašper Beguš, Tekedra Mawakana, Martin Bridson, Ajit Goenka.
6. C3-Ersatz, 12:47,0–12:59,9: Die Stimme liest das Zitat, im Bild steht die Zitatkarte mit „AI“.
7. Musik: neuer Satz. Alle 10 Wechsel anhören (Zeiten in der Tabelle), besonders M5 → M5b (19:11,6) und den Einsatz von M6 (20:07,9). M0 läuft ab dem ersten Bild (vor dem ersten Wort bei 0,7 s mit etwa -24 dBFS).
8. Vocals-Abzug: Klingt es an diesen Stellen hohl oder phasig? M5b ab 19:59,6 (abgezogener Halteton), M5 18:22–18:28, M2 7:36 und 8:09–8:13.
9. SFX-Pegel: stamp (19:39,1, gekürzt), die sechs shimmer, gust, pages, bloom.

## Kosten (fal, geschätzt nach Listenpreis)
| Posten | Menge | Kosten |
|---|---|---|
| eleven-v4 | 62 Takes, 18.337 Zeichen × $0,08/1000 (keine Nachvertonung) | $1,47 |
| Lyria 3.5 | 11 Tracks × $0,10 (dazu 1 abgelehnter ohne Kosten) | $1,10 |
| demucs | 11 Tracks, 1590 s × $0,0007 | $1,11 |
| wizper | ganze VO, 7 eC-Takes, frühere Prüfläufe | ≈ $0,10 |
| **Summe** | | **≈ $3,78 (≈ 3,6 €)** |

Das liegt über dem Richtwert von etwa 2 € und unter dem Maximum von 5 €. Grund ist der neue Musiksatz samt demucs (REGELN 16). Spätere Filme können ihn wiederverwenden.

## Dateien für andere Sitzungen (fal-CDN)
- Mix (m4a, 21:19,5, -14 LUFS): https://v3b.fal.media/files/b/0ab7a3e4/jAa1-UcM3qb1jCxGzqL6t_f110-mix.m4a
- timing.json: https://v3b.fal.media/files/b/0ab7a3e4/d2fozfDaRlisbBSlqQbsJ_f110-timing.json
- slots.json: https://v3b.fal.media/files/b/0ab7a3e4/qM2iboE-GPZKoT794plwg_f110-slots.json
- Untertitel ASS: https://v3b.fal.media/files/b/0ab7a3e4/muPzSJVdU1R4ypP4yF8dI_f110-subtitles.ass
- Untertitel SRT: https://v3b.fal.media/files/b/0ab7a3e4/I8C7e_m83QZWdmp91lPjC_f110-subtitles.srt
- VO-Spur ohne Musik (Stimme und Clip-Ton, m4a): https://v3b.fal.media/files/b/0ab7a37f/b64YHfsQpgH-eKVNGJ8Um_f110-vo.m4a

mix.wav (368 MB) liegt nur im Arbeitsordner und ist zu groß für den Upload. Neu bauen geht mit `bash rerun.sh`. timing.json, slots.json und clip_cues.json liegen auch hier im Repo.
