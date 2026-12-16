# Film 108 · Ton (audio/)

„AI Can Now Hear and See Better Than Us! GPT 6.3 Astra“ (Release 16.12.2026 13:00 Wien). Pipeline von #103 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Regie-Tags nur zweimal: `[calm, conversational]` auf t00 und `[thoughtful]` auf t24 („Hello World. The first words …“), kein Flüstern. Musik: die Lyria-Tracks von #95/#103 wiederverwendet (music_urls.txt, Vocals-Stem abgezogen), M3 nicht verwendet. SFX nur aus der sfx-bibliothek.

Ablauf: `make_segments.py` (vo-v3.txt -> segments.json mit 25 Takes + markers.json mit 19 Bild-Markern) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`, dauert etwa 1,5 Minuten. Arbeitsdateien liegen in /tmp/claude-0/f108/audio (nicht im Repo, nie nach /mnt/project-files), die fertigen Dateien in `/tmp/claude-0/f108/audio/out/`. `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek. Zeilen mit `#` in fal_urls.txt sind Notizen und werden übersprungen.

[POST …]-, [KARTE …]- und [EINBLENDUNG …]-Zeilen werden nicht gesprochen. Jede wird ein eigener Eintrag in `timing.json` → `markers`.

## Stand 16.12.2026 ~00:15 UTC: vo-v3, ERSATZ-Fassung (noch keine Clips)
- Skript: **vo-v3.txt** = vo-v2 mit allen roten und gelben Ersatz-Wortlauten der Ampelseite (Liste: `/home/user/f108/skript/v3-aenderungen.md`). vo-v2.txt bleibt zum Vergleich liegen.
- Neu vertont (seed 4301, gleiche Stimme und Werte): **t02, t04, t09, t13, t14, t15, t16**. t13 weiter mit „Ire-land“. Die anderen 18 Takes sind die von vo-v2. Die alten Takes liegen in /tmp/claude-0/f108/v3work/bak_takes_v2, ihre URLs als Notiz in fal_urls.txt.
- Dauer **462,06 s (7:42)**, 4,91 s länger als vo-v2 (457,15 s). Das letzte VO-Wort endet bei 446,06 s, die Endkarte läuft von **447,06 bis 462,06 s**.
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 3,4 (m4a 3,5). Mit ffmpeg ebur128 nachgemessen.
- Untertitel: 260 Cues, höchstens 34 Zeichen pro Zeile.
  - Zahlen als Ziffern: GPT-6.3, 22 years, 3D, AI.
  - Kleine Zahlen bleiben Wörter, z. B. „two robot arms“ (Kanal-Standard).
  - `subs.py` BREAKS hält Namen und Zitate zusammen, z. B. „Tech writer Trung Phan“, „Georgios Konstantopoulos“, „It's called GPT-6.3 Astra,“. Neu für vo-v3: „A user on X“, „The head of a car-repair shop“, „Decades later, salvage crews“, „Someone who knows how“.
- In `out/` liegen: mix.wav, mix.m4a, vo_master.wav (VO samt Clip-Ton), vo.wav, vo.m4a, subtitles.ass, subtitles.srt, timing.json, slots.json, clips.json, markers.json.
- Mid-Rolls gibt es keine. vo-v3 setzt keine, weil der Film unter 8:00 bleibt (kritik.md §4). Achtung: Mit allen vier Clips in geschätzter Länge sind es 7:53, also nur 6,5 s Luft bis 8:00.

## Die vier Clip-Stellen (K1 OpenAI · K2 Audrey · K3 Max Blade · K4 Every)
**Film-108-Regel** (notizen-texter.md, ERSATZ-Regel): Der Einleitungssatz bleibt in beiden Fassungen stehen.
- Er ist der letzte Satz des Takes vor dem Slot (`lead` in segments.json). Die vier Einleitungs-Takes sind schon vertont und laufen schon jetzt.
- Das ist anders als bei #103. Dort fiel die Einleitung in der Ersatz-Fassung weg.

`build_vo.py` entscheidet pro Clip:
- **ohne `<clipwav>/Kx.wav`** (heute): Nach der Einleitung folgen 0,65 s Luft, dann der Ersatz-Take. In slots.json und timing.json steht der Slot trotzdem, mit `kind: "ersatz"` und der Zeitspanne des Ersatz-Satzes. Genau dort sitzt später der Clip.
- **mit Clip** (`bash rerun.sh CLIPDIR` mit K1.mp4 … K4.mp4, jede Teilmenge geht):
  - Erst kommt der Einleitungs-Take, dann der Clip-Slot (`kind: "clip"`, Originalton, 0,9 s Luft davor und danach).
  - Der Ersatz-Take fällt weg, alles danach rückt nach: Marker, Musik, Akzente, Abo-Aufrufe, Kurs-Satz, Endkarte.
  - Vorher in clips_cfg.json `transcript`, `cues` und `align` mit dem genauen Wortlaut füllen, sonst bekommt der Clip keine Untertitel. Heute hat noch kein Clip einen Wortlaut.
  - K4-Sprecher offen (Dan Shipper oder Katie Parrott): Bauchbinde nach dem Schnitt anpassen.
- `CLIP_PLACEHOLDER=1`: stumme Slots als Layout-Vorschau, K1 7 s · K2 8 s · K3 8 s · K4 8 s (Schätzung aus recherche/clips.json).
- Getestet:
  - vo-v3 mit `CLIP_PLACEHOLDER=1` für alle vier (in einer Kopie unter /tmp/claude-0/f108/v3work/cliptest, out/ blieb unberührt): 473,46 s (7:53), -14,0 LUFS, True Peak -1,4 dBTP (m4a -1,2), 247 Cues. Slots K1 76,23 · K2 170,79 · K3 235,35 · K4 350,25 s.
  - vo-v2 mit Testclips für K2 und K4 (K1/K3 blieben Ersatz): 462,08 s.

| ID | Einleitung (Take, bleibt) | Ersatz heute (Take, Spanne s) | Quelle (Zeitmarke offen) |
|---|---|---|---|
| K1 | t02 „OpenAI, on launch day:“ | t03 76,09–81,36 | DGDYHz6j2-8, OpenAI-Launchvideo, 0:00–1:20 |
| K2 | t07 „So she asked it to think like a golf coach.“ | t08 169,13–173,03 | k_0vE_8B8Cs, Audrey, 4:44–6:26 |
| K3 | t11 „Then the design left the screen.“ | t12 229,29–233,32 | JYDjjF-ORdk, Max Blade, 4:44–6:41 |
| K4 | t16 „Their verdict:“ | t17 340,46–347,00 | mwM_jdO-3jc, Every, 11:19–12:38 |

## timing.json für den Bau
- `sentences`: 131 Sätze, jeder mit Wortzeiten.
- `words`: 1118 Wörter; `snt` verweist auf den Satz. Gegen vo-v3 gelesen (Ersatz-Sätze eingerechnet): Wort für Wort gleich.
- `markers`: 19 Einträge, einer pro Bild-Marker in Skript-Reihenfolge.
  - `start`/`end`: die Wörter, zu denen die Karte gehört (`anchor`).
  - `para_start`/`para_end`: der Absatz direkt vor dem Marker.
  - `next_start`: das nächste gesprochene Wort oder der nächste Clip. So lange darf die Karte stehen.
  - Die Spannen hängen an Wörtern und rücken mit, wenn Clips eingesetzt werden.
- Außerdem enthalten: `slots`, `sections`, `levels` (Kapitel), `channel_calls`, `course_line` und `end_screen`.

| mid | ID | Art | Spanne | Absatz | bis | Take |
|---|---|---|---|---|---|---|
| m01 | F01 | post | 4,44–19,70 | 15,30–19,70 | 20,60 | t00 |
| m02 | E1 | einblendung | 29,13–33,96 | 26,91–33,96 | 34,81 | t00 |
| m03 | F06 #1 | post | 43,23–46,36 | 41,57–54,02 | 55,38 | t01 |
| m04 | F04 #1 | post | 46,82–50,09 | 41,57–54,02 | 55,38 | t01 |
| m05 | F07 #1 | post | 50,44–54,02 | 41,57–54,02 | 55,38 | t01 |
| m06 | W11 | post | 55,38–61,63 | 55,38–61,63 | 62,28 | t02 |
| m07 | F02 | post | 87,84–96,61 | 87,84–96,61 | 97,26 | t04 |
| m08 | F06 #2 | post | 112,71–126,24 | 112,71–126,24 | 126,89 | t05 |
| m09 | F04 #2 | post | 138,26–151,05 | 138,26–151,05 | 151,70 | t06 |
| m10 | F10 | post | 176,92–192,37 | 173,85–192,37 | 193,18 | t09 |
| m11 | F14 | post | 207,23–222,53 | 207,23–222,53 | 223,18 | t11 |
| m12 | F18 | post | 237,82–261,32 | 237,82–261,32 | 261,96 | t13 |
| m13 | F19 | post | 270,58–288,66 | 270,58–288,66 | 290,03 | t14 |
| m14 | G15 | karte | 309,67–315,97 | 309,67–315,97 | 316,81 | t15 |
| m15 | F11 | post | 320,13–324,63 | 316,81–334,77 | 335,53 | t16 |
| m16 | G01 | post | 325,15–334,77 | 316,81–334,77 | 335,53 | t16 |
| m17 | KX1 | karte | 365,76–371,62 | 365,76–371,62 | 372,44 | t19 |
| m18 | F07 #2 | post | 372,44–389,58 | 372,44–389,58 | 390,38 | t20 |
| m19 | E2 | einblendung | 410,93–413,15 | 403,90–415,47 | 416,12 | t21 |

F06, F04 und F07 kommen zweimal vor: #1 blitzt kurz im Hook auf, #2 ist die volle Karte.

Neu bzw. geändert in vo-v3:
- m02 E1: Text jetzt „FIRST KNOWN POST: @techguyver · 9 H AFTER LAUNCH“, darunter „REPEATED BY @hqmank · @_wangbooth“ (@UniverseIce weggelassen).
- m12 F18: dritte README-Zeile „In 1985, a search team failed to relocate the wreck.“
- m16 G01: Spanne bis „The viewer pointed to arrows showing moves that never happened.“
- m19 E2 (neu): Bildtext „VIDEO UPLOAD: CHATGPT PLUS AND UP“ genau auf „Film it. Ask what it notices.“ (Anker in build_vo.py).

Kapitel (s):
- H 0,69–54,02
- 1 55,38–81,36
- 2 IT HEARS 82,70–155,06
- 3 IT SEES 156,47–202,18
- 4 IT BUILDS WHAT IT SEES 203,56–233,32
- 5 IT DOESN'T STOP 234,68–288,66
- 6 BETTER THAN US? 290,03–358,76
- 7 WHAT WILL YOU FIND? 360,08–446,06

Abo-Aufrufe: t10 193,18–202,18 und t22 423,56–430,81. Kurs-Satz: t23 431,62–437,86.

## Sounddesign (sound_plan.json)
Neun Akzente, alle in Satzpausen. mix.py kürzt jeden bis 50 ms vor das nächste Wort.

| Zeit (s) | Akzent | Stelle |
|---|---|---|
| 10,35 | pencil, ein Strich | vor „The A.I. hears the pen scratch.“ |
| 22,41 | shimmer | nach „It did.“ |
| 135,05 | teletype | nach „The clicks can give it away.“ |
| 158,08 | eye_open | nach „What happens when it watches?“ |
| 269,24 | foghorn, fern, 1,29 s | nach „So it may have found the Vedamore again.“ |
| 293,39 | boom_soft | nach „…better than us?“ |
| 387,08 | rail_ping als Sonar | nach „like a bat.“ |
| 422,83 | shimmer | nach „The next line could be yours.“ |
| 446,26 | pencil, Klammer zum Anfang | nach dem letzten Satz |

Dafür hat build_vo.py drei Pausen bekommen:
- BREATH 1,3 s nach „better than us?“
- BREATH 0,7 s nach „like a bat.“
- GAP_AFTER t14 = 1,4 s nach „So it may have found the Vedamore again.“

Die Akzente hängen nur an Wörtern normaler Takes, nie an Ersatz-Sätzen. Ausgewählt wurde nach gemessenen Hüllkurven, ohne Hören.

Musik (music/cues.json, 3 s Überblendung, kein Loop nötig):

| Track | ab | Abschnitt |
|---|---|---|
| M0 | 0 s | Hook |
| M1 | „It's called G.P.T.“ (54,78 s) | Modell + IT HEARS |
| M4 | „What happens when it watches?“ (155,87 s) | IT SEES + IT BUILDS |
| M2 | „Can it find a ship“ (234,08 s) | IT DOESN'T STOP + BETTER THAN US? |
| M5 | „Back to our first question“ (359,48 s) | Schluss; blendet über der Endkarte aus |

Die Auswahl folgt der Vorgabe „eher wach/hell“:
- Median-Spektralschwerpunkt: M0 610 · M1 533 · M2 434 · M3 555 · M4 505 · M5 1025 Hz.
- Einsätze pro Minute: M0 92 · M1 99 · M2 101 · M3 37 · M4 39 · M5 30.
- M3 („slowly becomes darker“) ist nicht verwendet.

## Prüfungen
- 25 Takes, keiner fehlt, keiner abgeschnitten (letzte 100 ms jeweils unter -59 dB; die sieben vo-v3-Takes -84 bis -70 dB). Pocketsphinx (check_takes.py) meldet viele CHECKs, wie bei dieser Stimme üblich.
- Sprechtempo: Median 160 wpm. Die neuen Takes liegen bei 136–170 wpm. Schnell sind weiter t23 Kurs-Satz mit 207 wpm (wie bei #103), t08 mit 195, t17 mit 183 und t05 mit 182.
- `python3 /home/user/scenario/tools/regel_check.py` auf vo-v3: **0 HART**. Hinweise: Ich-Satz im Kurs-Satz (Kanal-Standard), Länge 1.063 Wörter (Richtwert 1.300–1.500).

Whisper (fal-ai/wizper) über die sieben vo-v3-Takes (16.12.2026): Alle vollständig, kein Satz fehlt oder ist verdreht.
- t13: „sunk off Ireland“ richtig. Neu: „Decades later, salvage crews brought up its copper. Then the wreck was lost again.“ und „So it may have found the Vedamore again.“ vollständig.
- Nur andere Schreibung bei gleichem Klang: driveshaft, car repair, Vedamor, messy (Messi), Evry (Every).
- Das Schluss-Wort von t13 schreibt wizper „Veddmore“. Der Phonem-Loop (pocketsphinx) hört dort „V EH T AH M AO R“, also drei Silben wie im Skript. Bitte trotzdem anhören.

Aussprachetest vor den Takes (seed 4301, mit wizper geprüft, URLs in fal_urls.txt):
- „G.P.T. six point three Astra“ → „GPT-6.3 Astra“, Konstantopoulos, Mollick, Rosson, Marian und 3D sind richtig.
- Vedamore → „Vedemore/Vedamor“, gilt als ok.
- IPA-Varianten waren nicht besser, darum wird alles so geschrieben, wie es im Skript steht.
- Elhadary und Nitta spricht vo-v3 nicht. Elhadary steht nur im Marker F11.

Whisper über die ganze vo_only (Stand vo-v2, 15.12.), gegen das Skript gelesen: Kein Satz fehlte oder war verdreht. Abweichungen:
- **„sunk off Ireland“ → „sunk off island“ (t13):**
  - Die Stimme sagte „Iland“, ohne R; das zeigen Phonem-Loop und F3.
  - Neu-Take t13 mit `VOICE_FIX` „Ire-land“ (seed 4301): wizper hört „Ireland“, die Untertitel zeigen weiter „Ireland“. vo-v3 behält diese Schreibung.
  - Mit seed 4302 und „Ireland“ blieb es „island“.
- „uses that didn't work“ → „users“ (t21, in vo-v3 unverändert): Die Formanten zeigen kein R (F3 ~2,45 kHz, „first“ hat ~1,7 kHz). Die Stimme sagt also „uses“, vermutlich als Verb-Aussprache „yoozez“. Bitte anhören.
- Gleicher Klang, nur andere Schreibung:
  - Vedamore → Vedamor
  - Marian → Maryan
  - Paolo → Paulo
  - Every → Evry
  - Messi → messy
  - drive shaft → driveshaft

## Kosten
Etwa 0,90 $:
- ElevenLabs v4 bis vo-v2: 30 Anfragen mit ~8.300 Zeichen ≈ 0,67 $. Das sind 25 Takes, 3 Varianten von t13 und 2 Aussprachetests.
- ElevenLabs v4 für vo-v3: 7 Takes mit 2.412 Zeichen ≈ 0,19 $ (je ein Lauf, keine Varianten).
- wizper: 13 Läufe (2 Aussprachetests, 1 ganze vo_only, 3 Varianten von t13, 7 vo-v3-Takes), zusammen ≈ 0,04 $.

## Ohr-Abnahme offen
- t13 (vo-v3-Take): „Ireland“, der neue Vedamore-Block und das Schluss-Wort „Vedamore“ vor dem Nebelhorn.
- t04 (vo-v3-Take): der lange Satz „The head of a car-repair shop in Brazil warns: …“.
- t21: „uses“.
- t12 Ersatz K3 „Twice.“: nur sprechen, wenn der zweite Druck bestätigt ist (kritik.md). Sonst t12 ohne „Twice.“ neu erzeugen.
- „Trung“: wizper hörte im Aussprachetest „Trang“, in der ganzen vo_only „Trung Phan“.
- SFX-Auswahl und Pegel, besonders foghorn und eye_open, ohne Hören gewählt.
- Musikwechsel.
- Clips: Wortlaut, Musik unter dem Clip (dann rot) und K4-Sprecher am iMac prüfen.
