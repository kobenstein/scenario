# Code of film 116

Drawn new with the shared kit in [`bausatz/`](../../../bausatz/README.md), one file per part of the film.

| | |
|---|---|
| `film.mjs` | the timeline: which scenes, which interviews |
| `scenes/` | the pictures, one shot per sentence or group of sentences |
| `lib/signs.mjs` | the signs that come back through the whole film: the giant robot, the growing table, popcorn pan, lunch box, drawer, remote control and the cast. All states on `docs/signs.jpg` |
| `lib/joins.mjs` | transitions between two parts that were built separately |
| `data/rows.json`, `docs/shots.md` | one row per sentence with its start and its picture, both written by `python3 ../../../bausatz/shotliste.py` from `docs/pictures.tsv` |
| `docs/MOTION.md`, `docs/BAUBRIEF.md` | motion plan and brief for the build |
| `docs/motion-kritik.md` | reviews of every part |
| `audio/` | voice, music, mix, subtitles ([README](audio/README.md)) |

```bash
export CLIP_FRAMES=/path/to/frames   # interview frames, never in the repository, see bausatz/clips.mjs
node ../../../bausatz/render.mjs --snap all --sheet sheet.jpg
node --expose-gc ../../../bausatz/render.mjs --out preview.mp4 --scale .5 --jobs 4
```

An earlier version of the pictures was never published. It is in commit `fee6056d`.
