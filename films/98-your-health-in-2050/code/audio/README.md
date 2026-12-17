# Film 98 · Ton (audio/)

"Your Health in 2050 If We Get AI Right" · Vorlage: Film 95 (gleiche Pipeline, gleiche Skripte, an #98 angepasst).

Ablauf: `make_segments.py` (skript/vo-v3.txt -> segments.json, 32 Takes t00–t31, 8593 Zeichen; Clip-Zeilen „Clip, Name: …“ werden Slots C1–C3, die Zitatkarte „Quote card, Agnes Binagwaho: …“ ist ein Erzähler-Take mit `card: Q1`; `[pause]` = Atempause, nicht gesprochen) -> Takes über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, nur `[calm, conversational]` am ersten Take; fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten, Extra-Lexikon für Namen) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Arbeitsdateien in /tmp/claude-0/f98/audio (nicht im Repo); `fetch_work.sh` holt sie von den fal-URLs (fal_urls.txt, music_urls.txt) und SFX aus der sfx-bibliothek.

## Echte Clips (C1 Hassabis, C2 Shetty, C3 Tedros)

Stand jetzt: stumme Platzhalter C1 7,0 · C2 9,0 · C3 8,0 s (`build_vo.py` CLIP_DUR). Sobald die Clips vom iMac da sind (Branch f98-clips):

1. `clips_cfg.json` füllen: pro Clip `transcript` (exakter Wortlaut), `cues` (Untertitelzeilen ≤ 34 Zeichen), `align` (eine ausgeschriebene Zeile pro Cue), ggf. `in`/`out`. C1/C2-Cues sind vorläufig, C3 hat noch keine (-> kein Untertitel).
2. `bash films/98-your-health-in-2050/code/audio/rerun.sh /pfad/zu/CLIPDIR` (CLIPDIR mit C1.mp4 C2.mp4 C3.mp4). Dauer ~3 min.

Der Slot nimmt die echte Clip-Länge an; alles danach verschiebt sich (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, Q1). timing.json danach neu an die Visual-Builder geben. Finals gehen nur nach /mnt/project-files/scenario/film-98-health-2050/audio, wenn alle drei Clips echt sind (`F98OUT_FORCE=1` erzwingt). `bash rerun.sh none` = Platzhalterlauf (getestet, reproduziert timing.json exakt).

## Platzhalterlauf (Stand 15.12.2026)

Dauer **671,97 s (11:11:29)**, letztes VO-Wort 656,0 s, Endkarte **656,97–671,97 s** (15 s, M5 blendet aus). Mix -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,0 / -1,2), LRA 3,9.

| Mid-Roll | Take | Frage (Satzende) | Frage-Ende | studio_time |
|---|---|---|---|---|
| MR1 | t03 | What would still be slow? | 120.67 | **120.97 (2:00:29)** |
| MR2 | t09 | If nobody can earn a fortune, who takes the risk on the next cure? | 269.94 | **270.24 (4:30:07)** |
| MR3 | t20 | So is anyone writing fair access into a rule for the whole world? | 471.32 | **471.62 (7:51:19)** |

Nach jeder Frage ~1,8 s Luft + weicher Boom. „So who carries it to the door?“ läge bei ~5:27 (zu weit weg von 4:40), daher MR2 auf der Risiko-Frage; zwischen 5:27 und 7:51 gibt es keine andere Frage, MR3 daher 7:51. Die Hook-Frage („…or only the people who can pay?“) ist kein Mid-Roll.

| Slot | Person | Start–Ende | Länge |
|---|---|---|---|
| C1 | Demis Hassabis | 63.43–70.43 | 7.0 s (Platzhalter) |
| C2 | Devi Shetty | 224.71–233.71 | 9.0 s (Platzhalter) |
| C3 | Tedros Adhanom Ghebreyesus | 502.25–510.25 | 8.0 s (Platzhalter) |
| Q1 | Agnes Binagwaho (Zitatkarte, Erzähler t17) | 394.37–401.76 | 7.39 s |

Abo-Aufrufe t12 307.09–317.94, t29 623.89–635.15; Kurs-Satz 635.96–642.23. timing.json: `midrolls` (T.MR(i)), `clips`/`slots` (kind `clip`, T.clip('C1')), `quotes` (T.quote('Q1')).

## Whisper-Prüfung (alle 32 Takes)

Alle Takes decken sich mit dem Skript, keine fehlenden Sätze, kein Take neu erzeugt. Notiert: t07 „a Zempik“ (Ozempic), „Devichetty“; t11 „Untest it as one rule“ (wohl „Untested as“); t14/t19 Akinyi schwankt („Akinye“, „acini“); t24 „today's weight“ (wait); t27 „A.I. Science“ lief zusammen -> 0,3 s Atemschnitt bei „A.I.|Science“ (build_vo.py BREATH). t13 schnell (191 wpm, Median 154).

## Musik (Lyria 3.5 via fal, music/prompts.json, music/cues.json)

M0 Hook · M1 Warten + alter Test (Kap. 1–2) · M2 Schritt 1 Preis · M3 Schritt 2 Menschen (Kisumu) · M4 Schritt 3 Regel + Ziele · M5 Schluss + Endkarte. Mystisch: Drones, Pads, Klavier, Glas, kein Chor, keine Drums. Jeder Track durch fal-ai/demucs, Vocals-Stem abgezogen (`strip_vocals.py`; Reste -36 bis -56 dB). M4 v1 wurde vom Inhaltsfilter abgelehnt, v2 mit abstrakter Stimmung (in prompts.json notiert). M2 und M3 werden auf Länge geloopt. Musik duckt -7 dB unter Stimme, unter Clips zusätzlich -14 dB (CLIP_DUCK).

## SFX (sound_plan.json, nur sfx-bibliothek, nur in Satzpausen)

Schachtel-Tick nach „just hands it over“, Shimmer nach der Hook-Frage, weicher Boom an allen 3 Mid-Roll-Fragen, Fallblatt nach „eight years late“, ein tiefer Herzschlag nach „burning with fever“ (Kisumu), Fallblatt nach „the board reads: on time“, Shimmer nach „Zero years apart“. Hits werden auf die Lücke bis zum nächsten Wort gekürzt, nie in einen Clip.

## Zum Anhören

t11 („Untested as“), Akinyi-Aussprache t14/t19, Atemschnitt t27, t13 Tempo, M2/M3-Loop-Nähte, SFX-Auswahl (ohne Hören gewählt), C1/C2-Untertitel vorläufig, C3 ohne Untertitel bis clips_cfg.json gefüllt ist.
