# Film 89 · "Power in 2050 If We Get AI Right" (The Good Takeoff) · code

Script: `../skript/vo-v6.txt` (= vo-v4, approved 16 Dec 2026, + three `[MID-ROLL]` marks + 'A.I.' spoken as 'artificial intelligence', REGELN §5.4). Facts and clips: `/mnt/project-files/scenario/film-89-weg-zum-guten-2050/`
(`text-v2.md`, `ampelseite.md`, `recherche-roh.md`). Packaging: `../verpackung/` (description, YouTube record).
Engine = film #95's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg); the global `cameraFloat(t)` keeps
every frame moving, closure-free transition anchors (film.mjs pre-draws a shot on a scratch canvas before reading a function anchor).
- Plan: `docs/MOTION.md` (leitbild: the good street and the tower of the people in power; ropes WORK / TAXES / VOTE; the three papers A DEAL /
  A TAX / A LAW; transition map; wow moments) · shot list `docs/shots.md` + `data/rows.json` (from `tools/shots89.py`, one row = one sentence).
- Chunks `scenes/c01`–`c08` (c01 hook … c08 close + end screen), shared world `scenes/world89.mjs`, HUD source tags `scenes/hud.mjs`, clip shots
  `scenes/clips89.mjs` + `data/clips89.json` (K1 Kulveit, K4 Hinton, K6/K5 Brynjolfsson: quote card plates while no clip frames exist in
  `$F89CLIPS`, real footage with ORIGINAL FOOTAGE tag and lower third once frames are there). Kit: `lib/f89_kit.mjs` on the #95 kits.
- Timing: `audio/timing.json` (real VO, 677.85 s, mid-rolls `T.MR(1..3)`, clip slots `T.clip(id)`); the audio side is described in `audio/README.md`.
- Setup: `npm install` here. Stills: `node render.mjs --snap … --dir DIR` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/home/user/f89build/full SHARD=600 JOBS=4 tools/shards.sh OUT.mp4` (≈ 35 min on 4 CPUs). Master + burned subtitles + subtitle
  hard check + Vorschau-Raum file: `tools/final.sh` (ROOT /home/user/f89build). Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`.
- Final check 16 Dec 2026 (whole film, 20 336 frames): `smooth.py` found 5 real pops and they were fixed: `lib/f102_kit.mjs mapDraw` set
  globalAlpha absolutely (the US maps of 3.13 / 3.16 popped in and out instead of fading with their panel, 4.21 lost its fade-in; now multiplied with the
  inherited alpha), the industrialists' tower (c03, 2.06) popped in at full size (now rises from behind the ground line in 1.2 s), the plaza
  under the good street (c08, S.04) was switched off in one frame (now dissolves while the camera sinks). After the re-render: no frozen
  runs, the remaining flags are the planned carriers and the three mid-roll cuts; `calm.py` 0.18 hard cuts/min, mafd median 0.383 (720p).
- Not in git (> 1 MB or third-party): renders, master, mix/VO wav/m4a. They live in /home/user/f89build (container), on fal (URLs in
  `audio/fal_urls.txt`, `audio/music_urls.txt`); the master as 15 verified fal parts (list with sha256 in the Vorschau-Raum,
  films/89/v1/master-parts.json); Drive „#89 …/1 Film“ and „Jakob - 6A“ still open (see `../verpackung/youtube.md`).
