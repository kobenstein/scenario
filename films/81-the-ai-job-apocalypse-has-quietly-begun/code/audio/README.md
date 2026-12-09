# Film 81 · Ton (audio/)

Stimme ElevenLabs v4 (fal, akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301, keine Flüster-Tags), Musik Lyria 3.5 (ein Track je Kapitel, mystisch: Drones, Pads, Klavier, Glas; ohne Chor; Vocals-Stem per Demucs entfernt), SFX Mirelo 2.0 + sfx-bibliothek. Ablauf wie #90: make_segments.py (vo-v3.txt, [MID-ROLL]-Marker raus aus dem Sprechtext, nur für die Mid-Roll-Zeiten genutzt) -> Takes (fal_urls.txt) -> align_ps.py -> check_takes.py -> build_vo.py (timing.json, slots.json) -> clips_json.py (clips.json) -> mix.py (-14 LUFS) -> subs.py. Alles neu bauen mit `bash rerun.sh CLIPDIR` (Arbeitsdateien in /tmp/claude-0/f81/audio, nicht im Repo; fetch_work.sh holt sie bei Bedarf von den fal-URLs).

Stand: 618.2 s (10:18), letzter VO-Satz endet 602.2 s, ruhige Endkarte 603.2-618.2 s (15 s, M6 blendet darüber aus). Clip-Slots sind STILLE PLATZHALTER mit festen Längen; rerun.sh schneidet echte Clips (CLIPDIR/C1.mp4, C2.mp4, C5.mp4) auf genau diese Länge (clips_cfg.json `len`), dadurch verschiebt sich keine Zeit.

## Mid-Roll-Zeitpunkte (Ende der Frage + 0,3 s; Studio nimmt m:ss:Frames bei 30 fps)
| Nr | Satz davor | Frage-Ende | Sekunden | Studio | Luft danach |
|---|---|---|---|---|---|
| 1 | Then why does the unemployment rate look so calm? | 138.13 | 138.43 | 2:18:12 | 1,72 s |
| 2 | So if you already have a job, you're safe? Only as long as you keep it. | 243.70 | 244.00 | 4:04:00 | 1,75 s |
| 3 | What happens if those doors stay shut? | 362.12 | 362.42 | 6:02:12 | 1,76 s |

Nach jedem Mid-Roll-Satz 1,7 s Luft vor dem nächsten Take (Pflicht >= 1,5 s erfüllt). Die Abstände folgen den Markern im Skript: MR1 -> MR2 nur 106 s (unter den 2-4 min aus §3.9), MR2 -> MR3 118 s; MR3 liegt 241 s vor der Endkarte. Wer das ändern will: Marker im Skript verschieben, `make_segments.py` + `build_vo.py` neu.

## Kapitel (Start des ersten Worts)
| Kapitel | Start | Musik |
|---|---|---|
| Hook | 0.72 | M0 ab 0 |
| Tür 1 „To find the missing jobs“ | 56.49 | M1 ab 55.9 |
| Tür 2 „Door two.“ | 139.85 | M2 ab 139.3 |
| Tür 3 „Door three.“ | 245.45 | M3 ab 244.9 |
| Urteil + 2030 „Not every economist“ | 314.97 | M4 ab 314.2 |
| Die neue Tür „IBM, one of the oldest“ | 434.88 | M5 ab 424.1 („But no door closes“) |
| Schluss „So next time the jobs report“ | 558.36 | M6 ab 557.6, blendet über die Endkarte aus |

CTA-Takes: t13 (363.9-374.8, Abo) und t24 (583.3-595.0, Abo), Kurs-Hinweis t25 (595.8-602.2).

## Clip-Slots (Längen fest)
Stand 9.12.: echte Clips C1/C2/C5 eingebaut (`tools/final.sh CLIPDIR`), Längen exakt wie die Slots, keine Zeit hat sich verschoben. Untertitel C1/C2 per Forced Alignment; C5 scheitert daran (Garman sagt „like that but just“), dort gelten die gemessenen Zeilenstarts `starts` in clips_cfg.json.
| Clip | Sprecher | Start | Ende | Dauer |
|---|---|---|---|---|
| C1 | Bharat Chandar (Stanford) | 100.90 | 112.83 | 11.93 |
| C2 | Bill McDermott (ServiceNow) | 199.63 | 211.56 | 11.93 |
| C5 | Matt Garman (AWS) | 485.80 | 496.97 | 11.17 |

Untertitel der Clips kommen aus clips_cfg.json (`cues`, `align`); bei Platzhaltern proportional verteilt, mit echtem Clip per pocketsphinx auf den Schnitt gelegt. Unter den Slots geht die Musik zusätzlich 8 dB runter.

## Sounddesign (sound_plan.json)
Türen als Leitmotiv: Klopfen (knock), Zufallen (shut), Öffnen (open), Papier, Schlüssel, ein weicher Boom, ein Glas-Schimmer (shimmer). Harte Akzente an den drei Mid-Roll-Fragen (shut_b, shut_a, boom). Leerer-Flur-Bett 248-265 s unter Tür 3, danach 1,1 s Musik-Stille nach „the silence starts“. Alle Akzente liegen in Satzpausen (mix.py kürzt sie auf die Lücke), nie unter laufender Rede.

## Musik
Lyria 3.5, ein Track je Kapitel (music/prompts.json, music/cues.json), jeweils mit 3 s Überblendung. M1 v1 wurde vom Lyria-Inhaltsfilter abgelehnt, v2 mit neuer Stimmung (Anfänger, erster Tag, Eingang bleibt zu). Vocals-Stems (Demucs htdemucs) gegen den Track: M0 -15,8 dB, M1 -19,4 dB, M2 -37,4, M3 -10,7 (deutlich, 23 von 90 Frames), M4 -32,3, M5 -37,5, M6 -14,2 dB; alle abgezogen.

## Prüfungen
Takes: 26 Takes (t00-t25), keiner fehlt. Pocketsphinx-Recall meldete CHECK bei t01, t02, t06, t07, t11, t14, t18, t19, t22, t24, t25; alle per Whisper (fal-ai/wizper) gegengelesen: kein verlorener oder verdrehter Satz. Einzige Abweichung: t06 „That someone will never know“ hört Whisper als „we'll never know“ (Ohr-Check). „A.I.“ wird als zwei Buchstaben gesprochen. t25 (Kurs-Hinweis) ist schnell: 6,4 s für 22 Wörter.
Mix: -14,0 LUFS, True Peak -1,4 dBTP (m4a -14,1 LUFS / -1,2 dBTP), LRA 3,9. Untertitel: ASS FontSize 19, Outline 1.4, MarginV 20, max. 34 Zeichen/Zeile (358 Cues), plus .srt; Zahlen als Ziffern (2030, 11,000, 8,000, 6,000, AI).

## Ohr-Abnahme
t06 „will“/„we'll“, t25 Tempo, M3 (stärkster Vocals-Rest), M1 (neue Fassung), SFX-Auswahl (ohne Hören gewählt; v. a. knock_a/knock_b und boom an MR3), Musik-Stille nach „the silence starts“ (264.5 s).
