# Film 120 · Geräusche aus Code, Musikplan und Endmischung

134 Geräusche über 15:33, jedes aus dem Material im Bild gerechnet und auf seinen Moment gesetzt. Kein Dienst, keine Aufnahme, keine Tondatei im Repo. Sie klingen nur in den Pausen zwischen den Sätzen; unter den fünf Interview-Clips und über den Schnitten ist nichts.

**Alles neu:** `bash alles.sh TON_ORDNER [ARBEITS_ORDNER]` (rund 4 Minuten, braucht nur Python mit numpy und Pillow und ffmpeg). Im Ton-Ordner liegen `vo_master.wav`, `vo_only.wav` und `music/M0.mp3` bis `M7.mp3`; `mix.wav` und `mix.m4a` kommen dazu.

| Datei | Aufgabe |
|---|---|
| `cues.json` | die Liste: Satzende plus `dt` (oder Filmsekunde), Rezept, Pegel gegen die Stimme, was im Bild passiert |
| `rez_H.py`, `rez_1.py` … `rez_6.py`, `rez_S.py` | ein Rezept je Geräusch, Hook, sechs Kapitel und Schluss (16 · 12 · 22 · 21 · 16 · 16 · 12 · 19) |
| `klang.py` | Bausteine: Anstoß, Körper aus Holz, Stein, Blech, Glas …, Papier, Stoff, Wasser, Regen, Schritte, Räume, dazu `strich` und `leuchten` |
| `film.py` | Zeiten aus `timing.json` und `rows.json`; Schnitt ist der Beginn des nächsten Kapitels, nicht `studio_time` |
| `render.py` | Liste → Geräusche, `python3 render.py ORDNER [Kennung oder @Kapitel …]`; gleicher Startwert, gleiches Ergebnis |
| `../mix_film.py` | `voice`, `music`, `effects`, `master`, `encode`: fünf Schritte, der längste gut eine Minute |
| `pruefen.py` | misst jedes Geräusch im fertigen Ton und alle Regeln, bricht bei einem Verstoß mit Fehler ab |
| `spektro.py` | Bilder zum Ansehen, `python3 spektro.py BILD.png mix.wav@887.5-888.1` |

**Der Bleistiftstrich** trägt den Film (`strich` in `klang.py`, in der Liste mit `"strich"` markiert): aufsetzen, fünf Jahresringe, abheben, immer 0,30 s, immer derselbe Pfosten. Riesig und fern in der ersten Sekunde (0.02), nah am Holz (46.5), über der Stadt (563.1, der Horizont wird zum Strich), als eine Linie im Dunkeln (800.9), warm und ganz nah am Ende (887.6), viele in der langen Halle (901.5), ein letztes Mal quer durchs Bild (907.0).

**Die Maschine** leuchtet nur (`leuchten`): glatte Quinten und Oktaven, kein Atem, kein Rauschen. Das letzte Geräusch vor ihrem Schweigen ist das Blatt mit der Frage (848.0); von da bis 865.3 gibt es keines, und ab 851.6 geht die Musik um 13 dB zurück (`HUSH`). Auch nach „Stop.“ (27.4) und bei den 92 stillen Lampen (637.8) ist nichts: Diese Stille ist gewollt.

**Pegel:** `db` ist die lauteste Zehntelsekunde gegen die Stimme, so wie das Ohr sie wiegt. Akzente −4,5 bis −9, Leuchten −10 bis −12. Kommt das nächste Wort, tritt der Rest sofort 11 dB zurück und ist nach gut einer Sekunde weg. Musik und Geräusche liegen in jedem Satz mindestens 15 dB unter der Stimme, auch zwischen 1 und 5 kHz.

**Musik** (`PLAN` in `mix_film.py`): M0 bis 91.9, weich in M1 · M1 bis 147.81 · M2 bis 322.02 · M3 bis 495.04 · M4 bis 600.4, weich in M5 · M5 bis 720.76 · M6 bis 802.5, weich in M7 · M7 bis zum Ende, über die Endkarte ausgeklungen und in der letzten Sekunde still. Vor jedem Schnitt stirbt das Stück in 1,25 s nach dem letzten Wort, danach ist eine halbe Sekunde nur Stille, mit dem neuen Bild beginnt das nächste. **Werbemarken** gehören in diese Stille: 147.4 bis 147.6 · 321.5 bis 321.8 · 494.5 bis 494.8 · 720.3 bis 720.5, nicht auf `studio_time`, dort klingt die Musik noch aus. Fehlende Länge füllen Sprünge um ganze Schläge; hinter jeder Zeile stehen die Bilder, auf die die starken Einsätze fallen. Wer eine Zahl ändert, verschiebt sie.

**Etwas ändern:** Zeit oder Pegel in `cues.json`, Klang im Rezept, dann `render.py` mit der Kennung und die Schritte `effects`, `master`, `encode`, zuletzt `pruefen.py`. Ändert sich die Stimme, wandern die Geräusche mit `timing.json` mit; `PLAN` und `HUSH` nachstellen. Ändert sich eine Szene, das Geräusch gegen das neue Bild prüfen.
