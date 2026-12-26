# #113 · The Biggest AI Boom Has Barely Begun

- Video: https://youtu.be/nmxe1k7ya4I (die erste Fassung GpcIHO5tEps war nie öffentlich, seit 26.12.2026 findet die YouTube-API sie nicht mehr)
- Online seit 25.12.2026, 17:00 Wien
- Master: 3.131.365.468 Bytes, 33.311 Bilder, sha256 `13f9100c2c7a12f42e88cbbc648c8d4613308f0c7250b70981156301e385931e`
- Länge: 18:30, 351 Sätze, fünf Werbepausen auf Bildschnitten (im Studio 4:05:28 · 6:30:19 · 9:51:28 · 13:11:29 · 16:06:05)
- Skript: `skript/vo-v4.txt`, Fakten in `skript/faktencheck.md`
- Bild: eigene Szenen und eigener Zeichensatz `code/lib/kit/`, im Stil von #123. Alles mit Opus 5.6, Denkstufe max, Nachweis in `modell-nachweis.json`
- Kritik: `code/docs/motion-kritik.md`, die vollen Berichte in `code/docs/kritik/`
- Lehren für die nächsten Filme: `code/docs/LEHREN.md`
- Verbrauch: `verbrauch.md`

## Nicht im Repo
- `clips/C1.mp4`: Sam Altman, Stanford Graduate School of Business, 21.10.2026 (7:56,8 bis 8:20)
- Stimme, Musik und Endmischung (`code/audio/` enthält nur Zeiten, Rezepte und Skripte)
- Master, Thumbnails: Drive „#113 …“, Ordner `1 Film` und `2 Thumbnails`

## Rendern
```bash
cd code && npm ci
STRICT=1 node render.mjs --out film.mp4 --blur --jobs 4      # ein Rechner, über zwei Stunden
# oder render-job.json ändern und pushen: 20 GitHub-Rechner, rund 10 Minuten, dann im Repo-Ordner
node tools/cloud_render.mjs fetch films/113-the-biggest-ai-boom-has-barely-begun/code film.mp4
bash code/tools/final.sh film.mp4 mix.m4a ausgabe            # Untertitel einbrennen, Master, kleine Vorschau
```

Eine erste Fassung mit anderer Animation wurde nie veröffentlicht.
