# Film 110 · Ton (audio/)

„The 30 Biggest AI Breakthroughs of 2026“. Die Pipeline stammt von #115 und ist hier erweitert: Einordnungs-Takes für die Extra-Clips des Clip-Agenten, Clip-Schnitt am Ton, Strecken statt Loopen der Musik. Eingabe ist `vo-v3.txt` (= skript-v3.md ohne Marken, faktengeprüft, Wortlaut unverändert).

- **Stimme:** ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Nur zwei Regie-Tags: `[calm, conversational]` auf t00 und `[thoughtful]` auf t52 („If normal can be wrong …“, Schluss). Kein Flüstern, kein `[softly]`.
- **Musik:** neuer Satz aus Lyria 3.5 (11 Tracks, REGELN 16: der alte Satz von #95 lief schon in 7 Filmen). Jeder Track geht durch fal-ai/demucs, der Vocals-Stem wird abgezogen (strip_vocals.py).
- **SFX:** nur aus der sfx-bibliothek (akzent/).

**Ablauf:** `vo_from_skript.py` (skript-v3.md → vo-v3.txt, prüft Marken) → `make_segments.py` (segments.json: 55 Skript-Takes, Slot C3, dazu die Einordnungs-Takes aus clips.json) → Takes über fal (fal_urls.txt, `takes.py`) → `align_ps.py` (pocketsphinx, Wortzeiten) → `check_takes.py` + Whisper (fal-ai/wizper) → `clips_wav.py` (Clip-Schnitt) → `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) → `clips_json.py` (clip_cues.json) → `mix.py` (-14 LUFS) → `subs.py` (ASS + SRT).

**Alles neu bauen:** `bash make_clipdir.sh` (die 8 geprüften Clips, Adressen aus dem Projektordner, sha256-geprüft, dazu C6.mov) und dann `bash rerun.sh /tmp/f110/v4/clipsrc` (etwa 6 min). Ohne Ordner (`bash rerun.sh`) entsteht wieder die ERSATZ-Fassung ohne Clips. Arbeitsordner: `/tmp/f110/audio` (anderer Ordner mit `F110W=…`), nicht im Repo. Die fertigen Dateien liegen in `/tmp/f110/audio/out/`. `fetch_work.sh` baut den Arbeitsordner in einem frischen Container neu auf: Takes von fal_urls.txt, Musik und Vocals von music_urls.txt, SFX aus der Bibliothek. rerun.sh ruft es selbst auf, wenn etwas fehlt.

## Stand 24.12.2026 (v4): Fassung mit allen 8 Clips
- Dauer **1393,888 s (23:13,9)**. Das letzte VO-Wort endet bei 1377,888 s, die Endkarte läuft **1378,888–1393,888 s** (22:58,9–23:13,9, 15 s).
- 3200 Wörter. **55 Skript-Takes** sind vertont, 54 laufen im Film (t32, das gesprochene C3-Ersatz-Zitat, fällt mit dem echten Clip weg). Dazu laufen die **7 Einordnungs-Takes** eC1, eC2, eC4–eC8. Es fehlt kein Take (`missing_takes: []`).
- Mix: **-14,0 LUFS, True Peak -1,4 dBTP, LRA 3,7** (m4a: -14,0 LUFS / -1,1 dBTP).
- Untertitel: **806 Cues**, je eine Zeile mit höchstens 34 Zeichen, davon **40 Clip-Cues** im Wortlaut der Sprecher (C1 3, C2 6, C4 8, C3 5, C5 3, C6 3, C7 5, C8 7). ASS (Inter 19, Outline 1,4, MarginV 20, REGELN 14.4) und SRT. Platz-Titel stehen als Ziffern, ebenso Zahlen ab 10. „artificial intelligence“ ist ausgeschrieben wie im VO, in den Clip-Cues steht „AI“, wie gesprochen.
- **clip_check.py: GRÜN.** 8 Clips, 66,4 s von 1394 s = 4,8 % (C6 zählt dort mit seiner Quellspanne von 6,97 s; im Film laufen 64,4 s Clip = 4,6 %). Jeder Clip 4–15 s, jede Quelle einmal, Abstand zwischen zwei Clips mindestens 66 s (C7 → C8).
- Frühere Fassung (ERSATZ, ohne Clips, 21:19,5): Sicherung in `/tmp/f110/v4/bak_ersatz/` und unter „Dateien“ ganz unten (alte Links).

## Kapitel (timing.json `levels`)
| | Kapitel | von | bis |
|---|---|---|---|
| H | Hook | 0:00,7 | 1:01,1 |
| 1 | Plätze 30–21 (Clips C1, C2) | 1:02,4 | 6:33,7 |
| 2 | Plätze 20–11 (Clip C4) | 6:35,5 | 12:01,6 |
| A | Abo 1 + Kurs-Satz | 12:02,9 | 12:24,4 |
| Z | Zwischenhalt (zwei Schlagzeilen, Top 3 angeteasert) | 12:25,8 | 13:17,2 |
| 3 | Plätze 10–4 (LÖSUNG ab Platz 10; Clips C3, C5, C6) | 13:18,9 | 18:09,8 |
| 4 | Plätze 3–1, Schluss (Clips C7, C8) | 18:11,2 | 22:36,0 |
| E | Abo 2 + Kurs-Satz, dann Endkarte | 22:37,3 | 22:57,9 |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die Marken [MID-ROLL] stehen in skript-v3.md. Nach jeder Frage folgen etwa 1,8 s Luft. Regeln (REGELN 3.9, über 21 min = 6 Stück): Der erste Punkt liegt bei 3:18 (mindestens 2:00), die Abstände betragen 3:01 bis 3:42 (erlaubt 2,5–4 min), der letzte liegt 3:24 vor dem Ende (mindestens 75 s). Kein Punkt liegt in einem Clip.

| Nr | Take | Frage | Frage-Ende | Studio | Luft |
|---|---|---|---|---|---|
| 1 | t06 | The plastic bottle you threw away this morning. | 198,26 | 198,56 = **3:18:17** | 1,79 s |
| 2 | t13 | How many answers like hers are still sitting in a file? | 393,74 | 394,04 = **6:34:01** | 1,79 s |
| 3 | t21 | Would you want a machine writing to your child? | 615,95 | 616,25 = **10:16:08** | 1,79 s |
| 4 | t29 | And one begins with that word from the clinic. | 797,17 | 797,46 = **13:17:14** | 1,77 s |
| 5 | t39 | The little padlock next to a web address. | 979,28 | 979,57 = **16:19:17** | 1,79 s |
| 6 | t47 | So did a man and a machine really crack it? | 1189,74 | 1190,04 = **19:50:01** | 1,78 s |

**Abo und Kurs:** Abo 1 ist t26, der Take beginnt bei 722,93 s = **12:02,9** (51,9 %, erlaubt 40–60 %). Der Aufruf ab „This channel is here“ läuft 730,23–736,92 (12:10,2–12:16,9), der Kurs-Satz t27 737,73–744,45 (**12:17,7–12:24,4**, 52,9 %). Abo 2 ist t53, 1357,34–1370,36 (**22:37,3–22:50,4**), der Kurs-Satz t54 1371,17–1377,89 (**22:51,2–22:57,9**). Die **LÖSUNG** (Platz 10, t30) beginnt bei 798,94 s = **13:18,9**, das sind 57,3 % (höchstens 65 %). Endkarte ab **22:58,9**.

## Clips (v4, am Ton geprüft 24.12.2026)
Quelle der Dateien: die 8 Download-Fenster (`dl_from`–`dl_to` aus clips.json, je 3 s Rand, 1920×1080), auf fal abgelegt, Adressen und sha256 in `clip-links.txt` im Projektordner (privat). Jeder Clip wurde mit fal-ai/wizper transkribiert und lokal mit pocketsphinx Wort für Wort ausgerichtet (wizper liefert nur Segmente). In/Out stehen als Sekunden der Datei in `clips_cfg.json` (`in`/`out`, ohne Einrasten), die Clip-Untertitel als `cues` (`cues_locked: true`, Füllwörter und Stotterer weggelassen) und `align` (dieselben Zeilen mit allem Gesprochenen für das Alignment). clips.json trägt dieselben Werte als Quell-Zeitmarken (`in`/`out`, `segments` bei C6, `transcript_heard`, `wortlaut_check`, `bild`).

| ID | Sprecher · Rolle (Bauchbinde) | Platz | im Film | Schnitt in der Datei | Länge | Bild | Ampel |
|---|---|---|---|---|---|---|---|
| C1 | Gašper Beguš · Linguist, UC Berkeley · Project CETI | 29 Wale | 1:56,3–2:00,5 | C1.mp4 3,66–7,90 | 4,24 s | Crop auf seine Kachel (Webinar, 6,3× vergrößert) | gelb |
| C2 | Catherine Brownstein · Geneticist, Boston Children's Hospital | 21 Kyra | 6:21,1–6:29,2 | C2.mp4 3,765–11,925 | 8,16 s | Crop auf ihre Kachel | grün |
| C4 | Tekedra Mawakana · Co-CEO, Waymo | 16 Robotaxi | 8:44,4–8:59,3 | C4.mp4 3,97–18,86 | 14,89 s | ganzes Bild | grün |
| C3 | Jessie Gommers · MASAI trial co-author, Radboud UMC | 10 Mammografie | 13:45,6–13:52,3 | C3.mp4 6,37–13,10 | 6,73 s | ganzes Bild (360p hochskaliert, AP-Logo bleibt) | gelb |
| C5 | Kevin Buzzard · Imperial College London | 7 Fermat | 16:09,4–16:14,9 | C5.mp4 3,05–8,60 | 5,55 s | seine Kachel als Karte auf dem Nachtgrund | gelb |
| C6 | Mary · First Paradromics participant | 4 Stimme | 17:55,5–18:00,4 | C6.mov 0–4,96 (= C6.mp4 1,006–1,882 + 3,884–7,971) | 4,96 s | ganzes Bild, burned: true | grün |
| C7 | Martin Bridson · President, Clay Mathematics Institute | 2 Riemann | 20:28,6–20:38,0 | C7.mp4 2,88–12,25 | 9,37 s | **Zitatkarte mit Originalton** | gelb |
| C8 | Ajit Goenka · Radiologist, Mayo Clinic | 1 normal | 21:34,7–21:45,2 | C8.mp4 3,25–13,75 | 10,50 s | seine Kachel als Karte auf dem Nachtgrund | gelb |

Vor jedem Clip steht sein Einordnungssatz (C3: der Skript-Satz t31 „One of the researchers on the trial explains who still makes the call.“, sonst der Take eC1 … eC8). Jeder Clip endet auf einem vollständigen Satz.

**Wortlaut am Ton (wo er von clips.json abwich):**
- C1: „Um, and what we found is actually that these clicks are not clicks.“ (die YouTube-Untertitel schreiben „is that actually that“). Das „Um“ bleibt drin, ohne es wäre der Clip 3,6 s lang (unter 4 s).
- C2: „… we looked at the one **that** hadn't gotten correct“ (Untertitel: „it“). „um, uh“ nach „given it“ sind im Ton, nicht in den Cues. Vor „When“ und nach „wrong“ gibt es keine Pause, geschnitten ist jeweils im Pegeltal.
- C3: **„radiologist“** (Singular, zweimal: „… a substitute of the breast radiologist. The breast radiologist was still the one …“), wie in den Untertiteln. Das „radiologists“ der AP-Shotlist sagt sie nicht. Sie sagt „the one, and who made“ (ein Füll-„and“, in den Cues weggelassen). Die Quelle schneidet bei 13,12 s auf B-Roll, der Clip endet davor.
- C4: „How is this **gonna** work?“ (Untertitel: „going to“; pocketsphinx findet für „going to“ keinen Pfad).
- C5: „It was great.“ (nicht „It's great“).
- C6: wie in den Untertiteln. Die Stimme ist die Sprachausgabe des Implantats, der Laptop zeigt den dekodierten Satz (eingebrannt, deshalb `burned: true`). Mary ist nur die ersten 0,88 s im Bild (bis zum Schnitt der Quelle auf den Laptop), die Stimme setzt danach ein. Weggelassen sind 2,0 s stummes Laptop-Bild zwischen den beiden Stücken.
- C7: „We have a Lean verification that says the, the Riemann hypothesis is, is solved, is true, but we don't have a human understanding of, of why that is yet.“ (die Cues ohne die Wiederholungen).
- C8: „this is what **we are** trying to do“ (Untertitel: „we're“). Das letzte Wort ist „whisper“ (wizper hörte „misper“).

**C7, Entscheidung: Zitatkarte mit Originalton.** Bridson ist im ganzen Download-Fenster nie im Bild, Numberphile zeigt durchgehend Zeitungsschlagzeilen. Eine andere Stelle mit ihm im Bild und diesem Satz gibt es im Fenster nicht. Weglassen hätte die Stimme der Instanz gekostet, die den Preis vergibt und die Lösung prüfen lässt: sein Satz trägt Platz 2 („a machine has checked the proof … waiting for us to catch up“). Deshalb läuft sein echter Ton über einer Zitatkarte im Filmstil: Zitat, MARTIN BRIDSON · PRESIDENT, CLAY MATHEMATICS INSTITUTE, Wellenform der Aufnahme, die sich beim Sprechen füllt, Marke **ORIGINAL AUDIO · NUMBERPHILE · NOV 2026**. Fremde Schlagzeilen und Zeitungsfotos kommen nicht in unser Bild.

**ORIGINAL FOOTAGE für die Beschreibung** (vor `SOURCES`, regeln/clip-schritt.md; Zeiten = Clip-Beginn im Film):

```
ORIGINAL FOOTAGE (marked in the film, nothing in it is generated)
1:56 Gašper Beguš, linguist, UC Berkeley / Project CETI: "AI-Driven Discovery: Vowels and Diphthongs in Cetacean Communications", American Cetacean Society San Francisco Bay Chapter, talk of September 2026. https://www.youtube.com/watch?v=IvLRdEbecqs
6:21 Catherine Brownstein, geneticist, Boston Children's Hospital: "How AI Helps Solve Medical Mysteries at Boston Children's Hospital", OpenAI Forum, August 2026. https://www.youtube.com/watch?v=SJJBPwlPpww
8:44 Tekedra Mawakana, co-CEO, Waymo: "Tekedra Mawakana, Co-CEO of Waymo: Building a Safer Way Home", Stanford Graduate School of Business, June 2026. https://www.youtube.com/watch?v=j_7X7WZcCx8
13:45 Jessie Gommers, co-author of the MASAI trial, Radboud University Medical Center: "AI assisted breast screening reduces advanced cancers in clinical trial say researchers", AP Archive, February 2026. https://www.youtube.com/watch?v=ll4f8f4T1gw
16:09 Kevin Buzzard, Imperial College London: "AI Formalized Fermat's Last Theorem. Now What? | Kevin Buzzard | aboutlogic #26", aboutlogic, December 2026. https://www.youtube.com/watch?v=FapDpeOoumA
17:55 Mary, first participant in the Paradromics Connexus study (the voice is her implant's speech output): "Paradromics' First Participant: Real-Time Speech", Paradromics, September 2026. https://www.youtube.com/watch?v=BOYepHpDAns
20:28 Martin Bridson, president, Clay Mathematics Institute (original audio, shown as a quote card): "What next for the Millennium Prizes? - Numberphile", Numberphile, November 2026. https://www.youtube.com/watch?v=pPIfPh8VCcI
21:34 Ajit Goenka, radiologist, Mayo Clinic: "One of the Deadliest Cancers in America May Have Met Its Match", Plain English with Derek Thompson, May 2026. https://www.youtube.com/watch?v=fjCf1dYe8NY
```

YPP-Zeile dazu (Wortlaut aus clip-schritt.md, ergänzt um ORIGINAL AUDIO für C7): „Every animation in this film was built from scratch for it, in code: no stock footage, no AI-generated images or video. Clips marked ORIGINAL FOOTAGE or ORIGINAL AUDIO are real recordings, credited below. The narration uses a synthetic voice.“

### Clips einsetzen oder ändern
1. `bash make_clipdir.sh [ORDNER]` lädt die 8 Clips (Download-Fenster) über die private Liste `clip-links.txt` im Projektordner, prüft die sha256 und baut C6.mov (zwei Stücke von C6.mp4, auf Frames geschnitten, Bild und Ton zusammen). Ein neuer Clip: Datei nach ID benennen (`C9.mp4`), in denselben Ordner legen und eine Zeile in `clip-links.txt` ergänzen.
2. `bash rerun.sh ORDNER`. Mit `in`/`out` in clips_cfg.json schneidet clips_wav.py genau dort (Log: „clips_cfg in/out“). Ohne sie schneidet es an in/out aus clips.json (±1,5 s genau) und rastet am Ton ein (Log: „snapped“ oder „NOT snapped (CHECK …)“). Jeden Schnitt anhören, Wortlaut am Ton prüfen, `cues` + `align` setzen, `cues_locked: true`.
3. Bild: `python3 -I tools/clipframes.py ORDNER` (in code/) schreibt die Frames nach `$F110CLIPS/<id>/` (Standard /tmp/f110/pic/clipframes), synchron zum Ton-Schnitt: Frame i zeigt das Quellbild, das bei `in + (i + 0,5)/30` s zu sehen ist. clips_cfg `crop` (Ausschnitt → 1920×1080), `card` (Hochkant-Kachel als Karte) oder `picture: "audio"` (keine Frames, Zitatkarte mit Wellenform `wave.json`).
4. Alles danach rückt nach: Mid-Rolls, Abo, Kurs, LÖSUNG, Musik und Endkarte. Die neuen Zeiten stehen in timing.json und slots.json. `tools/clip_check.py` läuft automatisch. Danach `python3 tools/shots110.py` (rows.json; die Sätze der eC-Takes zählen nicht in die Platz-Nummern, die Zeilen-IDs bleiben stabil).
5. Kommt ein neuer Clip mit neuem Einordnungssatz dazu, legt make_segments.py den Take `e<id>` an und takes.py meldet ihn als fehlend: `python3 takes.py todo`, über das fal-MCP mit denselben Stimm-Einstellungen vertonen, `python3 takes.py add e<id>=<url>`, rerun.sh erneut starten.
- `CLIP_PLACEHOLDER=1 bash rerun.sh` zeigt das Layout mit stummen Slots in der Länge aus clips.json.

## Musik (music/prompts.json, music/cues.json, music_urls.txt)
Mystisch, ohne Schlagzeug und ohne Chor (REGELN 13.14). Ein Track pro Kapitel. Lyria 3.5 bricht bei etwa 3:00 ab, deshalb haben die langen Kapitel einen zweiten Teil. Die Überblendung dauert 3 s und beginnt 0,6 s vor dem Platz-Titel. Ist ein Track bis zu 15 % zu kurz, streckt mix.py ihn (rubberband, Tonhöhe bleibt). Erst darüber würde er mit 3 s Überblendung geloopt. In v4 sind drei Tracks gestreckt (M1 ×1,029, M1b ×1,067, M4 ×1,011), keiner loopt.

| Track | ab (v4) | Stichwort | Länge | Vocals-Stem vor dem Abzug |
|---|---|---|---|---|
| M0 | 0:00,0 (ab dem ersten Bild, REGELN 4) | Hook | 74,9 s | -46,8 dB |
| M1 | 1:01,8 | „Number thirty. The ground“ | 159,4 s | -39,7 dB |
| M1b | 3:41,0 | „Twenty-five. Lungs“ | 167,6 s | -40,4 dB |
| M2 | 6:34,9 | „Twenty. Inside the machine“ | 177,0 s | -26,7 dB (Töne um 130/280/970 Hz, im Film bei 8:04,8 und 8:37,8–8:41,8) |
| M2b | 9:19,7 | „Fifteen. A giant“ | 171,3 s | -47,4 dB |
| M3 | 12:02,3 | „Twenty down, ten to go“ | 147,9 s | -42,7 dB |
| M4 | 13:18,3 | „Ten. Too few doctors“ | 179,9 s | -36,8 dB |
| M4b | 16:15,4 | „Six. The little padlock“ | 121,2 s | -40,3 dB |
| M5 | 18:10,6 | „Three. A scroll“ | 179,0 s | -23,3 dB (reiner Ton ~550 Hz, im Film 19:38–19:44) |
| M5b | 20:46,0 | „Number one. That word“ | 100,0 s | -16,0 dB (reiner Ton ~425 Hz, ohne Anteile über 2 kHz, also Glas- oder Flächenklang und keine Stimme; im Film ab 21:34,0) |
| M6 | 22:02,3 | „If normal can be wrong“ (2. Mal) | 112,3 s | -57,6 dB, blendet über der Endkarte aus |

- M1b v1 wurde von Lyrias Inhaltsprüfung abgelehnt (content_policy_violation, ohne Ausgabe und ohne Kosten). v2 beschreibt nur noch die Musik.
- M5b kam nach dem Clip-Test dazu: mit C7 und C8 dauern die Top 3 etwa 3:52, M5 allein hätte mitten in Platz 1 geloopt.

## Sounddesign (sound_plan.json)
Sparsam und nur in Satzpausen. Wenn die Pause zu kurz ist, wird der Akzent gekürzt. Ausgewählt wurde ohne Hören.
- shimmer_rings (-21 dB relativ) jeweils nach den 6 Mid-Roll-Fragen: 3:18,4 · 6:33,9 · 10:16,1 · 13:17,3 · 16:19,4 · 19:49,9
- gust nach „a hurricane that didn't exist yet“: 15:22,1
- pages nach „scholars checked every line“: 18:45,9
- stamp nach „were fine. Normal.“: 21:13,5 (auf 0,38 s gekürzt)
- bloom nach „It'll be early.“: 22:36,1

## Prüfungen
- **Takes:** 62 vertont, keiner fehlt, keiner abgeschnitten. Jeder Take beginnt und endet in Stille, die lauteste letzte 0,1 s liegt bei -65,8 dB.
- **Whisper** (fal-ai/wizper v3) über die ganze VO-Spur der ERSATZ-Fassung, Wort für Wort gegen timing.json: 3138 von 3138 Wörtern, 99,5 % gleich. Die Abweichungen sind Schreibweisen („$69“, „5,500“, „Riss“ für Rhys, „Long“ für Lång, „Alpogé“ …). Whisper über die 7 eC-Takes: vollständig, Abweichungen nur bei Namen („Gaspar Begus“, „Katherine“, „Takedra Mawakana“, „Britson“, „Chipsmaker“ = chip's maker).
- **Whisper über die 8 Clips (v4):** siehe „Wortlaut am Ton“. Clip-Pegel auf den Sprechpegel der Stimme gezogen: C1 -5,4, C2 +1,9, C4 -4,6, C3 -2,0, C5 -1,6, C6 -8,1, C7 -0,3, C8 -9,0 dB. **Keine Musik unter den Clips** (clip-schritt.md: ein Clip mit Musik wäre rot): fal-ai/demucs (htdemucs) über alle 8 Schnitte, die Nicht-Stimmen-Stems (other, drums, bass) liegen je Clip 28–40 dB unter der Stimme, absolut bei -55 dBFS und leiser (Raumton).
- **pocketsphinx (check_takes.py):** viele CHECKs, wie bei dieser Stimme üblich (Namen, schwache Wörter). Das Tempo liegt im Median bei 157 wpm. Schnell sind: Kurs-Satz t27/t54 mit 207 wpm (build_vo setzt nach „made?“ 0,15 s und nach „soon.“ 0,3 s Atem dazu), t49 mit 200 wpm, t13 mit 190 wpm, t45 mit 180 wpm.
- Mid-Roll-Regeln, Abo-Fenster, LÖSUNG, Lautheit, Untertitel und clip_check siehe oben.

## Ohr-Abnahme offen
1. **C6, 17:55,5:** Ist die Chip-Stimme im September-Video schon die aus dem Heimvideo nachgebaute Stimme? Platz 4 sagt „In her own voice“.
2. **C1, 1:56,3:** Wirkt das „Um“ am Clip-Anfang direkt nach dem Einordnungssatz natürlich?
3. **C2, 6:21,1 und 6:29,2:** Schnitt ohne Pause vor „When“ und nach „wrong“. Ist eine Silbe angeschnitten?
4. **Clip-Pegel:** C8 (21:34,7) und C6 (17:55,5) sind um 8–9 dB abgesenkt. Springt die Lautheit zwischen Sprecher und Clip?
5. t18, 9:01,9: „passed 900,000 a week“. Ist das -ed hörbar?
6. Kurs-Satz t27 (12:17,7–12:24,4) und t54 (22:51,2–22:57,9): 207 wpm. Wirkt der Satz trotz Atempausen gehetzt?
7. t49, 20:38,9–20:45,5: „After more than a century and a half …“ mit 200 wpm, jetzt direkt nach dem C7-Clip. Zu schnell?
8. t13, 6:30,3–6:33,7: Mid-Roll-Frage 2 mit 190 wpm.
9. Namen: Pompeii (0:43,1, 18:15,1), Rhys Hibbert (5:06,8), Kyra Benton (5:39,5), Kristina Lång und Malmö (13:32,6), David Gross (14:45,3), Kevin Buzzard (15:45,2), Riemann (19:21,3), Levent Alpöge (19:43,3). In den Einordnungssätzen: Gašper Beguš (1:50,8), Catherine Brownstein (6:13,6), Tekedra Mawakana (8:39,2), Martin Bridson (20:21,1), Ajit Goenka (21:27,9).
10. Musik: alle 10 Wechsel anhören (Zeiten in der Tabelle), besonders M5 → M5b (20:46,0) und den Einsatz von M6 (22:02,3). M1b ist um 6,7 % gestreckt: klingt sie noch natürlich?
11. Vocals-Abzug: Klingt es an diesen Stellen hohl oder phasig? M5b ab 21:34,0 (unter dem C8-Clip), M5 19:38–19:44, M2 8:04,8 und 8:37,8–8:41,8.
12. SFX-Pegel: stamp (21:13,5, gekürzt), die sechs shimmer, gust, pages, bloom.

## Kosten (fal, geschätzt nach Listenpreis)
| Posten | Menge | Kosten |
|---|---|---|
| eleven-v4 | 62 Takes, 18.337 Zeichen × $0,08/1000 (keine Nachvertonung) | $1,47 |
| Lyria 3.5 | 11 Tracks × $0,10 (dazu 1 abgelehnter ohne Kosten) | $1,10 |
| demucs | 11 Tracks, 1590 s × $0,0007 | $1,11 |
| wizper | ganze VO, 7 eC-Takes, 8 Clips (v4, ≈ 2 min), frühere Prüfläufe | ≈ $0,11 |
| demucs (v4) | Musik-Prüfung der 8 Clips, 68 s × $0,0007 | $0,05 |
| **Summe** | | **≈ $3,84 (≈ 3,7 €)** |

Das liegt über dem Richtwert von etwa 2 € und unter dem Maximum von 5 €. Grund ist der neue Musiksatz samt demucs (REGELN 16). Spätere Filme können ihn wiederverwenden.

## Dateien für andere Sitzungen (fal-CDN)
**v4 (mit Clips, 23:13,9):** Mix, VO-Spur, timing.json, slots.json, clip_cues.json und beide Untertitel liegen auf fal. Die Links stehen nur im Projektordner (`scenario/film-110-ai-breakthroughs/links-v4-privat.md`), weil dieses Repo öffentlich ist und die Tonspuren den Clip-Ton enthalten. Die Adressen der 8 Clips stehen dort in `clip-links.txt`, `make_clipdir.sh` liest sie von da.

Alle sieben Dateien nach dem Upload wieder geladen, sha256 identisch. mix.wav (≈ 400 MB) liegt nur im Arbeitsordner, neu bauen geht mit `bash rerun.sh`. timing.json, slots.json und clip_cues.json liegen auch hier im Repo.

**Alt (ERSATZ, 21:19,5, ohne Clips):** Mix https://v3b.fal.media/files/b/0ab7a3e4/jAa1-UcM3qb1jCxGzqL6t_f110-mix.m4a · timing.json https://v3b.fal.media/files/b/0ab7a3e4/d2fozfDaRlisbBSlqQbsJ_f110-timing.json · slots.json https://v3b.fal.media/files/b/0ab7a3e4/qM2iboE-GPZKoT794plwg_f110-slots.json · ASS https://v3b.fal.media/files/b/0ab7a3e4/muPzSJVdU1R4ypP4yF8dI_f110-subtitles.ass · SRT https://v3b.fal.media/files/b/0ab7a3e4/I8C7e_m83QZWdmp91lPjC_f110-subtitles.srt · VO https://v3b.fal.media/files/b/0ab7a37f/b64YHfsQpgH-eKVNGJ8Um_f110-vo.m4a
