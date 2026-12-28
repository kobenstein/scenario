# Film 110 · Ton, Stimme V4

Fertig seit 24.12.2026: 60 Aufnahmen, 7 Interview-Clips, Musik, Untertitel. Dauer **1275,76 s (21:15,8)**, Schlussbild ab 21:00,8. Eingabe ist `skript/skript-v4.md`, gesprochen wird genau `skript/vo-v4.txt`. Aller Code hier ist am 24.12. mit Opus 5.6 max geschrieben.

## Neu bauen

```
W=/tmp/f110/v4
python3 segments.py                    # nur nach einer Änderung am Skript
python3 takes.py fetch $W              # 60 Aufnahmen, Adressen in fal_urls.txt
python3 align.py $W                    # Wortzeiten
bash make_clipdir.sh $W/clipsrc        # Clips über die private Liste, nur nötig ohne die Sicherung
python3 clips.py $W                    # Clip-Ton, clip_cues.json, clips_cfg.json
python3 timeline.py $W                 # timing.json, vo_only.wav, vo_master.wav
python3 mix.py $W                      # Geräusche, mix.wav, mix.m4a (dauert einige Minuten)
python3 subs.py                        # subtitles.srt, subtitles.ass
```

`mix.py` braucht dazu nur noch `$W/music/<Track>.mp3`: elf Tracks, jeweils die Aufnahme minus Gesangsspur (`music/tracks.txt`: Track, Aufnahme, Gesangsspur). Die fertigen Dateien liegen in der Sicherung.

**Geräusche:** alle aus Code, `sfx/`. Je Teil des Films eine Liste (`sfx/hook.json`, `s2a.json`, `s3.json`, …), dazu `sfx/accents.json` mit einzelnen Klängen für Teile ohne eigene Liste. `mix.py` rechnet die Spuren selbst und hebt sie in `$W/sfx/` auf, bis sich eine Liste, ein Klang oder `timing.json` ändert. Wie man einen Teil anfügt: `docs/bau-notizen/ton.md`. Der Block `hits` in `sound_plan.json` (sechs Bibliotheksgeräusche) wird nicht mehr gelesen.

```
python3 sfx/render.py sfx/s3.json /tmp/s3.wav      # ein Teil allein, ohne Stimme, mit Tabelle
python3 sfx/check.py sfx/s3.json /tmp/bilder       # Prüfung jedes Klangs, Spektrogramme
python3 mix.py $W --only-sounds                    # nur die Geräusche unter der Stimme, schreibt $W/sfx/sounds.wav und report.json
```

Fehlt `pocketsphinx`, schneidet `clips.py` keine Clips. `clip_cues.json` liegt schon im Repo, es fehlt dann nur der Ton in `$W/clips/`.

**Sicherung:** privates Repo `good-takeoff-intern`, `uebergabe/110/material.tar.*`, dieselbe Datei im Projektordner von Konto A als `scenario/film-110-ai-breakthroughs/ton-v4/ton-v4.tar` (135 MB, sha256 `64718456e07f62ec1bc444b6e945afba8857f102e5bbe1fbff3226e7e075e4ca`) mit Aufnahmen und Wortzeiten (`dl/`), Musik, Clips und `mix.m4a`. Sie enthält Clip-Ton und bleibt deshalb privat: nichts davon ins Repo.

Nach einer Textänderung nennt `takes.py todo` die fehlenden Aufnahmen. Vorher muss `tools/modell_sperre.py --schritt stimme` auf FREI stehen.

## Geprüft
- Lautheit: `mix.wav` −14,0 LUFS, True Peak −1,4 dBTP · `mix.m4a` −14,0 LUFS, −1,0 dBTP.
- Wortlaut: alle Aufnahmen mit Whisper gegen das Skript gelesen. Eine Aufnahme sagte „have been“ statt „had been“ und ist mit Seed 4302 neu gesprochen.
- `tools/clip_check.py`: grün, 7 Clips, 51,1 s (4,0 %).
- Untertitel: 704 Zeilen, höchstens 34 Zeichen, nie zwei Zeilen zugleich.
- **Noch niemand hat die Mischung von Anfang bis Ende angehört.** Besonders prüfen: Übergänge der Musik, Lautstärke der Clips C6 und C8, Atempausen im Kurs-Satz.

## Zeiten für Studio und Beschreibung

**Mid-Rolls (von Hand setzen, m:ss:Frames bei 30 fps):** 2:56:25 · 5:36:11 · 7:45:01 · 9:43:07 · 11:56:17 · 15:24:12

**Abo:** 11:17–11:32 und 20:44–20:52 · **Kurs-Satz:** 11:32–11:39 und 20:53–21:00

**Kapitel:** Hook 0:00 · Plätze 30–21 ab 1:06 · 20–11 ab 5:37 · Abo und Vorschau 11:17 · 10–4 ab 11:58 · 3 ab 15:25 · 2 ab 15:56 · 1 ab 17:25

**ORIGINAL FOOTAGE** (in der Beschreibung vor `SOURCES`):

```
ORIGINAL FOOTAGE (marked in the film, nothing in it is generated)
1:46 Gašper Beguš, linguist, UC Berkeley / Project CETI: "AI-Driven Discovery: Vowels and Diphthongs in Cetacean Communications", American Cetacean Society San Francisco Bay Chapter, talk of September 2026. https://www.youtube.com/watch?v=IvLRdEbecqs
8:30 Tekedra Mawakana, co-CEO, Waymo: "Tekedra Mawakana, Co-CEO of Waymo: Building a Safer Way Home", Stanford Graduate School of Business, June 2026. https://www.youtube.com/watch?v=j_7X7WZcCx8
10:41 Catherine Brownstein, geneticist, Boston Children's Hospital: "How AI Helps Solve Medical Mysteries at Boston Children's Hospital", OpenAI Forum, August 2026. https://www.youtube.com/watch?v=SJJBPwlPpww
13:36 Kevin Buzzard, Imperial College London: "AI Formalized Fermat's Last Theorem. Now What? | Kevin Buzzard | aboutlogic #26", aboutlogic, December 2026. https://www.youtube.com/watch?v=FapDpeOoumA
15:05 Mary, first participant in the Paradromics Connexus study (the voice is her implant's speech output): "Paradromics' First Participant: Real-Time Speech", Paradromics, September 2026. https://www.youtube.com/watch?v=BOYepHpDAns
17:00 Martin Bridson, president, Clay Mathematics Institute (original audio, shown as a quote card): "What next for the Millennium Prizes? - Numberphile", Numberphile, November 2026. https://www.youtube.com/watch?v=pPIfPh8VCcI
18:42 Ajit Goenka, radiologist, Mayo Clinic: "One of the Deadliest Cancers in America May Have Met Its Match", Plain English with Derek Thompson, May 2026. https://www.youtube.com/watch?v=fjCf1dYe8NY
```

YPP-Zeile dazu: „Every animation in this film was built from scratch for it, in code: no stock footage, no AI-generated images or video. Clips marked ORIGINAL FOOTAGE or ORIGINAL AUDIO are real recordings, credited below. The narration uses a synthetic voice.“

Content-ID-Risiko (Prüfung im Studio abwarten): C5, C7, C8.
