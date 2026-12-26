# Film 118 · Geräusche aus Code, Musikplan und Endmischung

123 Geräusche über 16:58, jedes aus dem Material im Bild gerechnet und auf seinen Moment gesetzt. Kein Dienst, keine Aufnahme, keine Tondatei im Repo. Sie klingen nur in den Pausen zwischen den Sätzen; unter den fünf Interview-Clips und über den Schnitten ist nichts.

**Alles neu:** `bash alles.sh /home/user/f118/vo` (rund 4 Minuten, braucht nur Python mit numpy und Pillow und ffmpeg). Im Ton-Ordner liegen `vo_master.wav`, `vo_only.wav` und `music/M0.mp3` bis `M6.mp3`; `mix.wav` und `mix.m4a` kommen dazu.

| Datei | Aufgabe |
|---|---|
| `cues.json` | die Liste: Satzende, Schnitt oder Filmsekunde plus `dt`, Rezept, Pegel gegen die Stimme, was im Bild passiert |
| `rez_H.py`, `rez_1.py` … `rez_6.py` | ein Rezept je Geräusch, Hook und sechs Stationen (8 · 17 · 17 · 22 · 16 · 19 · 24) |
| `klang.py` | Bausteine: Anstoß, Körper aus Holz, Pappe, Stahl, Glas …, Papier, Stoff, Wind, Schritte, Räume, Ort im Bild und `haken` |
| `render.py` | Liste → Geräusche, `python3 render.py ORDNER [Kennung oder @Kapitel …]`; gleicher Startwert, gleiches Ergebnis |
| `../mix_film.py` | `voice`, `music`, `effects`, `master`, `encode`: fünf Schritte, der längste gut eine Minute |
| `pruefen.py` | misst jedes Geräusch im fertigen Ton und alle Regeln, bricht bei einem Verstoß mit Fehler ab |
| `spektro.py` | Bilder zum Ansehen, `python3 spektro.py BILD.png mix.wav@203.0-204.4` |
| `verstehen.py` | versteht Whisper (lokal, frei) die Stimme noch? Mischung und nackte Stimme im Vergleich |

**Der Haken** trägt den Film: zwei kurze Striche, die nur die Maschine macht, immer im selben Tempo und in denselben zwei Tonhöhen (`haken` in `klang.py`, in der Liste mit `"haken"` markiert). Allein und fern im Hook, fünf in einer Reihe an der vollen Tafel (323.9), warm und nah am Handtuch (941.6). Im Kasten der Tochter kommt er nicht: Diese Stille ist gewollt, ebenso die nach „no bell rang“ (149.6), „Do you sign?“ (581.7) und „I don't know“ (761.6).

**Pegel:** `db` ist die lauteste Zehntelsekunde gegen die Stimme, so wie das Ohr sie wiegt. Akzente −4 bis −10, Räume −11 bis −14. Kommt das nächste Wort, tritt der Rest sofort 11 dB zurück und ist nach gut einer Sekunde weg. Musik und Geräusche liegen in jedem Satz mindestens 15 dB unter der Stimme, auch zwischen 1 und 5 kHz.

**Musik** (`PLAN` in `mix_film.py`): M0 bis 42.9, weich in M1 · M1 bis 194.61 · M2 bis 339.98 · M3 bis 525.73 · M4 bis 670.44 · M5 bis 832.73 · M6 bis zum Ende, über die Endkarte ausgeklungen und in der letzten Sekunde still. Vor jedem Schnitt stirbt das Stück nach dem letzten Wort, mit dem neuen Bild beginnt das nächste auf seinem ersten Schlag. Fehlende Länge füllen Sprünge auf einen gleichen Takt; hinter jeder Zeile stehen die Bilder, auf die die starken Einsätze fallen. Wer eine Zahl ändert, verschiebt sie.

**Etwas ändern:** Zeit oder Pegel in `cues.json`, Klang im Rezept, dann `render.py` mit der Kennung und die Schritte `effects`, `master`, `encode`, zuletzt `pruefen.py`. Ändert sich die Stimme, wandern die Geräusche mit `timing.json` mit; `PLAN` nachstellen. Ändert sich eine Szene, das Geräusch gegen das neue Bild prüfen.
