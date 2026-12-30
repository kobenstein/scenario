# #123 · He Gave Up $1M to Warn You About AI

- Titel bis 30.12.2026: AI Insiders Are Quitting to Warn You
- Video: https://youtu.be/D3zu9Y29Qcw
- Online ab 26.12.2026, 17:00 Wien
- Master: 4.214.576.090 Bytes, 35.312 Bilder, sha256 `9be0b08af905d32189601c8fe4a36763276dd0c1d819238a3e30ad5ba6dbaebb`
- Länge: 19:37, fünf Werbepausen auf Bildschnitten (im Studio 2:46:15 · 6:42:13 · 9:54:17 · 12:57:14 · 15:33:03)
- Skript: `skript/vo-v5.txt`, Fakten in `skript/faktencheck.md`, Stand vom Upload-Tag in `verpackung/faktenstand.md`
- Bild: eigene Szenen und eigener Zeichensatz in `code/lib/`, daraus entstand der gemeinsame [`bausatz/`](../../bausatz/README.md). Alles mit Opus 5.6, Denkstufe max, Nachweis in `modell-nachweis.json`
- Ton: Musik von fal, 114 Geräusche per Code
- Kritik: `code/docs/motion-kritik.md`
- Verbrauch: `verbrauch.md`

## Nicht im Repo
- Sieben Interview-Ausschnitte (Quellen in `verpackung/beschreibung.txt`, Zeiten in `code/audio/clips_cfg.json`): Neel Nanda (C2), Jacob Coxon (C4, C6), Arvind Narayanan (C5), Paul Christiano (C8), Daniel Kokotajlo (C10), dazu C3 wieder Nanda
- Stimme, Musik und Endmischung (`code/audio/` enthält nur Zeiten, Rezepte und Skripte)
- Master und Thumbnails: Drive „#123 …“, Ordner `1 Film` und `2 Thumbnails`

## Rendern
```bash
cd code && npm ci
F123CLIPS=/ordner/der/clips STRICT=1 node render.mjs --out film.mp4 --jobs 4      # ein Rechner, mehrere Stunden
# oder render-job.json ändern und pushen: 20 GitHub-Rechner, dann im Repo-Ordner
F123CLIPS=/ordner/der/clips node tools/cloud_render.mjs fetch films/123-ai-insiders-are-quitting/code film.mp4
python3 bausatz/master.py film.mp4 mix.m4a subtitles.ass master.mp4
```
