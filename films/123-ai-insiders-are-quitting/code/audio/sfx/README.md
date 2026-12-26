# Film 123 · Geräusche aus Code und Endmischung

114 Geräusche über 19:37, jedes aus dem Material im Bild gerechnet und auf seinen Moment gesetzt. Kein Dienst, keine Aufnahme, keine Tondatei im Repo. Sie klingen nur in den Pausen zwischen den Sätzen, unter den Interview-Clips ist nichts.

**Alles neu:** `bash alles.sh /home/user/f123prod/audio/w` (rund 5 Minuten, braucht nur Python mit numpy und Pillow und ffmpeg). Schreibt `mix.wav` und `mix.m4a`; die allererste Fassung bleibt in `alt/`, spätere werden überschrieben.

| Datei | Aufgabe |
|---|---|
| `cues.json` | die Liste: Satzende oder Werbeschnitt plus `dt`, Rezept, Pegel gegen die Stimme, was im Bild passiert |
| `rez_H.py`, `rez_1.py` … `rez_10.py` | ein Rezept je Geräusch, nach Abschnitten |
| `klang.py` | Bausteine: Anstoß, Körper aus Holz, Pappe, Stahl, Glas …, Papier, Stoff, Wind, Schritte, Räume, Ort im Bild |
| `render.py` | Liste → Geräusche, `python3 render.py ORDNER [Kennung …]`; gleicher Startwert, gleiches Ergebnis |
| `../mix_film.py` | Stimme, Clips, Musik, Geräusche → fertige Mischung (ersetzt `../mix.py`) |
| `pruefen.py` | misst jedes Geräusch im fertigen Ton und alle Regeln, bricht bei einem Verstoß mit Fehler ab |
| `spektro.py` | Bilder zum Ansehen, `python3 spektro.py BILD.png mix.wav@84.2-85.6` |
| `verstehen.py` | versteht Whisper (lokal, frei) die Stimme noch? alte und neue Mischung im Vergleich |

**Pegel:** `db` ist die lauteste Zehntelsekunde gegen die Stimme, so wie das Ohr sie wiegt. Akzente −4 bis −10, Räume −11 bis −14. Kommt das nächste Wort, tritt der Rest sofort 11 dB zurück und ist nach gut einer Sekunde weg.

**Musik:** Der Plan steht oben in `mix_film.py` (`PLAN`). Vor jedem Werbeschnitt klingt sie nach dem letzten Wort aus und ist am Schnitt still, das neue Bild beginnt mit neuer Musik. Über die Endkarte klingt sie 15 s aus. Musik und Geräusche liegen in jedem Satz mindestens 15 dB unter der Stimme, auch zwischen 1 und 5 kHz.

**Etwas ändern:** Zeit oder Pegel in `cues.json`, Klang im Rezept, dann `alles.sh`. Ändert sich die Stimme, wandern die Geräusche mit `timing.json` mit; nur die drei Übergänge der Musik ohne Schnitt (72,8 · 276,5 · 1117,8 s) in `PLAN` nachstellen. Ändert sich eine Szene, das Geräusch gegen das neue Bild prüfen.
