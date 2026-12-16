# Film 105 · Ton (audio/)

„Hinton: AI Will Break the Banks“. Pipeline von #102 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; STANDARD-STIMME.md). Regie-Tags wie im Skript (`[calm, conversational]`, `[curious]`, `[thoughtful]`, `[warm]`), kein Flüstern, kein `[softly]`/`[whispers]`. Sechs Takes neu (Hauch, Wortlaut, siehe Prüfungen); `make_segments.py` hält sie fest (`RETAKE` = Stimmtext, `SEED`). Musik: sechs vorhandene Lyria-Tracks von #90 und #81, unverändert wiederverwendet (music_urls.txt, Vocals-Stem abgezogen). SFX nur aus der sfx-bibliothek.

Ablauf: `vo_from_skript.py` (skript-v3.md -> skript/vo-v3.txt) -> `make_segments.py` (-> segments.json, 41 Takes + 4 Clip-Slots) -> Takes über fal (fal_urls.txt = gewählter Take je ID) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper, `whisper_check.py`) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` (clips.json) -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien liegen in /tmp/claude-0/f105/audio (nicht im Repo), Finale in `/tmp/claude-0/f105/audio/out/` (timing.json, slots.json, clips.json, vo_master.wav, vo.wav/.m4a, mix.wav/.m4a, subtitles.ass/.srt). `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek (frischer Container).

## Stand 16.12.2026 ~16:15 UTC: PLATZHALTER-Fassung (Clips noch nicht auf dem Branch)
- Dauer **660,31 s (11:00,3)**. Letztes VO-Wort endet bei 644,31 s, Endkarte **645,31–660,31 s** (15 s).
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 4,2.
- Untertitel: 387 Cues, höchstens 34 Zeichen pro Zeile (ASS FontSize 19, Outline 1.4, MarginV 20; dazu .srt). Zahlen als Ziffern: 700, 300 days, 27 years, 17 states, $250,000, 2 business days, $50, 2025; A.I. -> AI (auch „AI-driven“). „three banks“, „Five years ago“, „one“ bleiben Wörter (wie #102). 48 Satzumbrüche von Hand (`BREAKS`), damit keine Phrase zerrissen wird. Die Clip-Untertitel stehen schon drin (Wortlaut aus clips_cfg.json, im Platzhalter über den Slot verteilt).
- Kapitel: H 0:00,7 · 1 0:57,5 · 2 2:50,9 · 3 5:05,3 · 4 7:25,9 · S 9:39,9. Der Hook geht ohne Abschnittspause in Kapitel 1 über (0,84 s, REGELN §4).
- `[pause]` = 1,5 s Stille (nach t36, vor dem Kernsatz „Splitting your savings protects you.“; gemessen 1,58 s).
- Atem: +0,3 s im letzten Satz vor „It is worth guarding together.“ (`BREATH`, der Take spricht ihn mit 190 wpm).

## timing.json für das Bild
- `sections` = Takes t00…t40 (`.sec` = Kapitel H, 1, 2, 3, 4, S), `words[].sec` = Take, **`words[].line` = Satz-ID**.
- **`lines`** = eine Zeile pro Satz, IDs pro Kapitel durchgezählt: H.01–H.21, 1.01–1.32, 2.01–2.32, 3.01–3.37, 4.01–4.31, S.01–S.23 (176 Sätze), dazu die Slot-Zeilen K1/K3/K4b/K2 und END; jede Zeile hat `start`, `end`, `gap_after`, `take`. Satzende: . ? ! (auch vor schließendem Anführungszeichen), „A.I.“ nur vor einem Großbuchstaben; jedes Take-Ende schließt einen Satz.
- `clips` / `slots`: die vier Interview-Slots (kind `clip`, `placeholder: true` = noch stumm), in `slots` mit Wortlaut, Bauchbinde, Quelle, Einleitungs-Take; mit echtem Clip zusätzlich `file`, `file_in_s`, `file_out_s` (der Bildschnitt nimmt denselben Ausschnitt).
- `midrolls` (Frage, Zeile, `studio_time`, `studio_tc`), `channel_calls`, `course_line`, `end_screen`, `levels` (Kapitel), `breaths`.

## Die vier Clip-Slots (K1 · K3 · K4b · K2)
Pro Stelle zwei Einträge in segments.json: Einleitungs-Take (`lead`, läuft immer, sein letzter Satz führt in den Clip) und Slot (`slot`, `est_dur`). build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Kx.wav`** (heute): stummer Slot `kind: "clip"`, `placeholder: true`, so lang wie geschätzt (K1 8 s · K3 12 s · K4b 9 s · K2 6 s), 0,9 s Luft davor und danach. Die Musik duckt dort wie unter einem Clip.
- **mit Clip** (`bash rerun.sh ../../clips` mit K1.mp4, K3.mp4, K4b.mp4, K2.mp4, beliebige Teilmenge): Originalton in eigener Länge, auf den Sprechpegel der Stimme gebracht; Musik 8 dB tiefer als unter der Stimme (insgesamt 15 dB unter dem ungeduckten Bett); alles danach rückt nach (Mid-Rolls, Abo-Aufrufe, Kurs-Satz, Endkarte, lines); Untertitel = exakter Wortlaut aus clips_cfg.json `cues`, Zeilenstarts per Zwangsausrichtung am Schnitt. Vorher in clips_cfg.json transcript, cues und align auf das tatsächlich Gesagte korrigieren (clips-105.md); K3 und K4b stammen heute aus dem vorläufigen Fed-Transkript bzw. Baileys Redetext. `in` 0.0 = Slot beginnt mit dem ersten Bild des Schnitts, Ende automatisch (letzter Ton + 0,25 s).
- Getestet mit vier Probe-Clips (8,4 / 11,4 / 9,8 / 6,1 s) in einer Kopie: Dauer 660,93 s, Mid-Rolls 2:49:25 · 5:03:17 · 7:24:27, Clip-Ton +5 bis +9 dB auf Sprechpegel, -14,0 LUFS. `tools/clip_check.py` (Platzhalter): 4 Clips, 35,0 s von 660 s = 5,3 %, GRÜN.

| ID | Slot heute (Platzhalter) | Länge | Einleitung (letzter Satz) | Sprecher | Quelle (YouTube) | Zeitmarke / Wortlaut |
|---|---|---|---|---|---|---|
| K1 | 13,80–21,80 (0:13,8) | 8,0 s | t00 „His reason, in his own words.“ | Geoffrey Hinton | B-HMzJ-ixyg 4:16–5:10 | im Block, Sekunde am iMac setzen; Wortlaut am Original geprüft |
| K3 | 277,45–289,45 (4:37,5) | 12,0 s | t17 „And he said this.“ | Kevin Warsh (Fed) | WAB874uMY0o 2:35–3:10 | geschätzt; Wortlaut aus dem vorläufigen Transkript |
| K4b | 395,75–404,75 (6:35,8) | 9,0 s | t25 „The Governor of the Bank of England has described that weak point.“ | Andrew Bailey (BoE) | WR9sNt3eIWU 5:20–6:40 | geschätzt; Wortlaut aus dem Redetext |
| K2 | 572,79–578,79 (9:32,8) | 6,0 s | t34 „And Hinton, for all his warnings, still says this.“ | Geoffrey Hinton | B-HMzJ-ixyg 6:23 | Start und Wortlaut geprüft |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
Die drei `[MID-ROLL]`-Fragen aus vo-v3 beenden ihre Takes; danach 1,7 s Luft, weicher Boom, harter Bildschnitt und Musikwechsel.

| Nr | Frage (Zeile) | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | So how much time does your bank get? (1.32) | 169,13 | 169,43 = **2:49:13** | 1,79 s |
| 2 | Hinton's answer is three banks. Does that actually work? (2.32) | 303,47 | 303,77 = **5:03:23** | 1,84 s |
| 3 | So who protects the bank? (3.37) | 444,08 | 444,38 = **7:24:11** | 1,81 s |

Abstände 2:14 und 2:21, der letzte 3:21 vor der Endkarte. `tools/midroll_punkte.py` listet alle drei als stärkste Kandidaten (2,30 / 1,90 / 2,00), schlägt als dritten Punkt aber 8:21,9 („But what if no human notices?“) vor; genommen sind die Skript-Marken.

Abo-Aufrufe: t27 421,13–429,52 (7:01,1) und t38 620,86–630,47 (10:20,9). Kurs-Satz t39: 631,28–637,55 (10:31,3). Abo-Aufruf 1 endet 14,9 s vor Mid-Roll 3 (beide im Kapitel 3, so im Skript).

## Sounddesign (sound_plan.json)
Akzente nur in Satzpausen (mix.py kürzt jeden auf die Lücke bis zum nächsten Wort minus 50 ms), Auswahl ohne Hören, 8 in 11 Minuten, kein Bett:
- 169,28 / 303,62 / 444,23 boom_soft nach den drei Mid-Roll-Fragen
- 188,29 tick nach „Most of a year. Then almost nothing.“ (ein Uhr-Tick, Kapitel „die Uhr“)
- 294,19 glass_hum nach „Superintelligence. From the head of the Federal Reserve.“
- 332,37 coin nach „no saver has lost a penny of insured money.“
- 547,93 teletype nach „agreed on a direct line between them.“ (der heiße Draht von 1963 war ein Fernschreiber)
- 620,09 shimmer_rings nach dem Kernsatz „Only all of us can protect the bank.“

Musik (music/cues.json, ein Track pro Kapitelblock, Wechsel am Hook-Ende als Überblendung und an den drei Mid-Roll-Schnitten, dazu der Schluss):
M0 Hook 0,00 (#90 M0) · M1 Kapitel 1 ab „That danger is no longer just theory“ (56,86; #90 M2, dunkler, schleichende Spannung) · M2 Kapitel 2 ab MR1 169,43 (#81 M4, uhrartiges Klavier-Intervall ohne Schlag) · M3 Kapitel 3 ab MR2 303,77 (#90 M3, sachlich, offene Quinten) · M4 Kapitel 4 ab MR3 444,38 (#81 M5, öffnet sich zu helleren Akkorden) · M5 Schluss ab 578,85 (#90 M4, wird warm, Streicher und Klavier), blendet über der Endkarte aus (645,3–659,3). Kein Track muss geschleift werden. Vocals-Stem gegen den Mix: M0 -36, M1 -28, M2 -32, **M3 -18**, M4 -38, **M5 -20 dB** (abgezogen; M3/M5 beim Hören auf Reste prüfen, REGELN §13.14).

## Prüfungen
- 41 Takes, keiner fehlt, keiner abgeschnitten (Stimme beginnt frühestens 0,06 s nach Dateianfang, endet mindestens 0,12 s vor Dateiende, letzte 20 ms -85 dBFS oder leiser).
- Whisper (fal-ai/wizper) über alle Takes gegen das Skript (`python3 whisper_check.py segments.json wizper.json`, wizper.json = Abschrift der gewählten Takes; Ergebnis FAIL: none): kein Satz fehlt, nichts doppelt oder verdreht. Jedes „A.I.“ (12 Stellen) hört Whisper als „AI“; die Zwangsausrichtung gibt „A.I.“ 0,30–0,42 s (zwei Buchstaben, „A.I.-driven“ 0,96 s).
- Retakes (v1 -> gewählt): t03 Hauch in „It protects a saver.“ -> seed 4302 · t09 `[curious]` hauchige Frage „Is that fair?“ und „He's“ statt „He is“ -> `[calm, conversational]` · t10 Stimme sagte dreimal „race against **the** clock“ (2 seeds, IPA half nicht) -> Komma im Stimmtext „a race, against a clock“ (Whisper: „a clock“) · t13 und t23 `[thoughtful]` leise/hauchig -> seed 4302 · t18 `[thoughtful]` „Superintelligence.“ hauchig und leise (deutlichster Fall, Hauch-Wert +9,3) -> `[calm, conversational]`. Alle Varianten in Whisper und Hauch-Messung verglichen.
- Geduldet (t33): „toward“ -> Whisper „towards“, „learned to talk“ -> „learn to talk“; das End-s bzw. -d geht in den nächsten Laut über (in drei Takes mit zwei seeds gleich; pocketsphinx hört „toward“). Für das Ohr prüfen.
- Hauch (`check_takes.py`, Vokalkerne: Pegel, Periodizität, Rauschanteil gegen den Filmmedian): kein Satz mehr markiert; höchste Werte t03 „He splits his savings anyway.“ +4,5, t35 +3,9, t32 +3,7 (Grenze 5).
- Sprechtempo Median 162 wpm; schnell: t39 Kurs-Satz 207 wpm (wie #102), t40 190 wpm (Atem +0,3 s eingefügt).
- Mix -14,0 LUFS, True Peak -1,4 dBTP (m4a -1,2); Untertitel 387 Cues ≤ 34 Zeichen; timing.json 0,15 MB.

## Ohr-Abnahme offen
t10 (Komma „a race, against a clock“: klingt die Pause natürlich?), t09 („Is that fair?“ jetzt ohne `[curious]`), t18 („Superintelligence.“ ohne `[thoughtful]`), t33 („toward“, „learned to talk“), t39 (Tempo), t40 (Atem vor dem letzten Satz), Musik M3/M5 (Vocals-Reste nach dem Abzug), Musikwechsel an den Mid-Roll-Schnitten (1,4 s Überblendung), SFX-Auswahl (vor allem tick, coin, teletype), Platzhalter-Slots (Lautstärke und Länge, sobald die Clips da sind).

## Kosten (fal)
Stimme 41 Takes 9.066 Zeichen ≈ 0,73 $; Retakes 19 Varianten 3.256 Zeichen ≈ 0,26 $; Whisper 64 Läufe ≈ 0,1 $; Musik 0 $ (wiederverwendet). Zusammen ≈ 1,1 $.
