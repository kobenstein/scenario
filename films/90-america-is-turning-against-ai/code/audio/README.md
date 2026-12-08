# Film 90 · Ton (audio/)

Stimme ElevenLabs v4 (fal, akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301; Retake t02/t28 mit Seed 4302), Musik Lyria 3.5 (ein Track je Kapitel, ohne Chor, Vocals-Stem per Demucs entfernt), SFX Mirelo 2.0 + sfx-bibliothek. Ablauf wie #88: make_segments.py -> (Takes) -> align_ps.py -> check_takes.py -> build_vo.py (timing.json, slots.json) -> mix.py (-14 LUFS) -> subs.py. Alles neu bauen mit `bash rerun.sh CLIPDIR` (Arbeitsdateien in /tmp/claude-0/f90/audio, nicht im Repo).

Stand: 683.8 s (11:23), Abspann ab 668.8 s. Clip-Slots sind STILLE PLATZHALTER (Längen laut clips-update 8.12.); mit echten Clips (rerun.sh / tools/final.sh) ändern sich Zeiten ab dem ersten Slot.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio nimmt m:ss:Frames bei 30 fps)
| Nr | Frage | Sekunden | Studio |
|---|---|---|---|
| 1 | And who, in the middle of a race, hits the brake on purpose? | 145.88 | 2:25:26 |
| 2 | So what did they see that made them reach for the brake now? | 284.69 | 4:44:21 |
| 3 | So what could make both parties want the same brake? | 505.16 | 8:25:05 |

Nach jedem Frage-Satz 1,7 s Luft (Bildschnitt). Die Zeiten gelten NUR für die Platzhalter-Slots: nach dem Einsetzen der echten Clips `python3 tools/midroll_punkte.py 90` neu laufen lassen (die Slot-Längen verschieben alle drei Zeiten).

## Clip-Slots (Platzhalter)
| Clip | Start | Ende | Dauer |
|---|---|---|---|
| C1 | 35.90 | 48.10 | 12.2 |
| C3 | 193.48 | 197.98 | 4.5 |
| C5 | 256.85 | 268.95 | 12.1 |
| C4 | 377.86 | 385.66 | 7.8 |
| C6 | 619.44 | 625.14 | 5.7 |

C2 (Amodei) ist eine Zitatkarte ohne Clip-Ton und ohne Slot (der Sprecher liest durch). Untertitel der Clips fehlen, bis clips_cfg.json `cues`/`align` gefüllt sind (clips_json.py).

## Kapitel und Musik
M0 Hook (ab 0) · M1 Akt 1 (ab „So what do the builders“) · M2 Akt 2 „die Woche“ (ab „Monday“) · M3 Akt 3 „drei Bremsen“ (ab „Strip the politics“) · M4 Schluss + Abspann (ab „Not one of those votes“, blendet über die 15 s Endkarte aus). M2/M3 sind kürzer als ihr Kapitel und werden mit 3 s Überblendung gelooped. Vocals-Stems der Tracks (Demucs) waren teils hörbar (M1 -17 dB, M3 -18 dB gegen den Mix, meist Glas/Klavier-Fehlzuordnung); alle abgezogen.

## Prüfungen
Takes: kein verlorener Satz (Sprechtempo 13,3-17,9 Zeichen/s, Pausen max. 0,8 s); „A.I.“ als zwei Buchstaben gesprochen (0,3-0,5 s je Wort); „Piqua“ für die Stimme als „Pickwa“ geschrieben (Skripttext unverändert). Pocketsphinx-Recall niedrig bis 0,61 (ASR-Rauschen, keine Lücken). Ohr-Abnahme der Takes t02, t28, t29 (schnell) und Piqua (t21) empfohlen.
Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a -1,1). Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, max. 34 Zeichen/Zeile, plus .srt (362 Cues).
