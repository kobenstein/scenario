# Film 103 · Ton (audio/)

„Anthropic: Superhuman AI by 2028“. Pipeline von #95 übernommen. Stimme: ElevenLabs v4 über fal (`elevenlabs/tts/eleven-v4`, Stimme akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301). Regie-Tags nur zweimal: `[calm, conversational]` auf t00 und `[thoughtful]` auf t13 („And yet.“), kein Flüstern. Musik: die sechs Lyria-Tracks von #95 unverändert wiederverwendet (music_urls.txt, Vocals-Stem abgezogen). SFX nur aus der sfx-bibliothek.

Ablauf: `make_segments.py` (vo-v2.txt -> segments.json, 43 Takes) -> Takes über fal (fal_urls.txt) -> `align_ps.py` (pocketsphinx, Wortzeiten) -> `check_takes.py` + Whisper (fal-ai/wizper) -> `build_vo.py` (timing.json, slots.json, vo_master.wav, vo_only.wav) -> `clips_json.py` -> `mix.py` (-14 LUFS) -> `subs.py` (ASS + SRT). Alles neu bauen: `bash rerun.sh [CLIPDIR]`. Arbeitsdateien liegen in /tmp/claude-0/f103/audio (nicht im Repo), Finale in `/tmp/claude-0/f103/audio/out/`. `fetch_work.sh` holt alles von den fal-URLs und aus der Bibliothek.

## Stand 14.12.2026 ~09:00 UTC: ERSATZ-Fassung (noch keine Clips)
- Dauer **636,07 s (10:36)**. Letztes VO-Wort endet bei 620,07 s, Endkarte **621,07–636,07 s**.
- Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a: -14,0 / -1,2), LRA 3,6.
- Untertitel: 361 Cues, höchstens 34 Zeichen pro Zeile. Jahre als Ziffern (2019, 2028, 2030), dazu 18,000, „60 to 90“, AI, GDP.

## Die drei Clip-Stellen (K1 Kaplan · K2 Amodei · K3 Patel)
Jede Stelle ist eine eigene Segmentgrenze mit drei Einträgen in segments.json:
- Einleitungs-Take (`lead`): t04 (Kaplan, E.T.H. Zurich), t25 („told TIME what that costs:“; die Stimme liest „Time“), t32 (Patel „goes further.“)
- Slot (`slot`): K1 / K2 / K3
- Ersatz-Take (`ersatz`): t05 / t26 / t33

Alle drei Einleitungs-Takes sind schon vertont, werden aber erst genutzt, wenn der Clip da ist. build_vo.py entscheidet pro Clip:
- **ohne `<clipwav>/Kx.wav`** (heute): Der Ersatz-Take läuft, Einleitung und Slot fallen weg. In slots.json und timing.json steht der Slot trotzdem, mit `kind: "ersatz"` und der Zeitspanne des Ersatz-Satzes. Die Spanne steht auch in `quotes`.
- **mit Clip** (`bash rerun.sh CLIPDIR` mit K1.mp4, K2.mp4, K3.mp4): erst der Einleitungs-Take, dann der Clip-Slot (`kind: "clip"`, Originalton, 0,9 s Luft davor und danach). Der Ersatz fällt weg, alles danach rückt nach. Vorher in clips_cfg.json transcript, cues und align eintragen. K1 hat noch keinen Wortlaut.
- `CLIP_PLACEHOLDER=1`: stumme Slots als Layout-Vorschau. Geschätzt sind K1 12 s, K2 4,5 s, K3 5 s; getestet ergibt das MR3 bei 470,5 s.

| ID | Slot heute (Ersatz) | Take | Quelle |
|---|---|---|---|
| K1 | 92,85–101,10 | t05 | s0Pu4pS1v-I, Zeitmarke offen |
| K2 | 434,29–440,01 | t26 | owfR2IAV-dk, Zeitmarke offen |
| K3 | 523,76–530,73 | t33 | f-D4266zN_U, Zeitmarke offen |

## Mid-Roll-Punkte (Ende der Frage + 0,3 s; Studio m:ss:Frames bei 30 fps)
vo-v2 hat keine Marker. Die Fragen stammen aus text-v1.md und werden über das Satzende erkannt (`MR_ENDS`). Nach jeder Frage folgen 1,7 s Luft.

| Nr | Frage | Frage-Ende | Studio | Luft |
|---|---|---|---|---|
| 1 | And if that pace holds, where does it lead by twenty twenty-eight? | 143,86 | 144,16 = 2:24:05 | 1,77 s |
| 2 | Now, what do you do with a worker like that? | 277,03 | 277,33 = 4:37:10 | 1,76 s |
| 3 | But if no single lab can slow down, who can? | 455,49 | 455,79 = 7:35:24 | 1,77 s |

Abo-Aufrufe: t20 359,01–370,78 und t40 598,70–605,96. Kurs-Satz t41: 606,77–613,03.

## Sounddesign (sound_plan.json)
Weicher Boom an den drei Mid-Roll-Fragen. Shimmer nach „now helps build itself“ (Hook) und nach „still ours to choose“. Teletype nach „deletes the failures from the log“. lever_switch nach „halted the expansion“. powerdown nach „stopped within three minutes“. glass_hum nach „acceleration is a choice“. Alle Akzente sitzen in Satzpausen und werden bei Bedarf gekürzt. Ausgewählt wurde ohne Hören.
Musik (music/cues.json, 3 s Überblendung): M0 Hook · M1 „The first machine“ · M2 „Economists working“ · M3 „But if machines now do more“ (dunkler, M3 einmal geloopt) · M4 „So what does 2028 mean“ (geloopt) · M5 Schluss, blendet über der Endkarte aus. M4 hatte bei #95 den deutlichsten Vocals-Rest (-21 dB, abgezogen).

## Prüfungen
- 43 Takes, keiner fehlt, keiner abgeschnitten (Ausklang jeweils unter -50 dB). Pocketsphinx meldet viele CHECKs, wie bei dieser Stimme üblich.
- Whisper (fal-ai/wizper) über die ganze vo_only gegen das Skript gelesen: kein Satz fehlt oder ist verdreht.
- Whisper-Abweichungen für den Ohr-Check:
  - „plain name“ -> „plane name“ (gleich klingend)
  - „with brakes“ -> „breaks“ (gleich klingend)
  - „Amodei“ -> „Amadé“
  - „its agents stopped“ -> „its agent stopped“ (das s ist vielleicht verschluckt)
  - **„intelligence is not G.D.P. A data center“ -> „is not. GDPA data center“**: möglicherweise falsche Pause vor G.D.P. (t21), bitte anhören
- Sprechtempo: t41 Kurs-Satz 207 wpm, schnell (wie bei #95). Median 157 wpm.

## Ohr-Abnahme offen
t21 (G.D.P.), t17 („agents“), t02 („Model Seven“, „plain name“), t29 („Amodei“), SFX-Auswahl, Musikwechsel (Tracks von #95).
