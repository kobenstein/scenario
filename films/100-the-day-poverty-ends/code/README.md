# Film 100 · "The Day Poverty Ends, in 2050" (The Good Takeoff) · code

Script: `/mnt/project-files/scenario/film-100-armut-endet/skript-v3.md` + `vo-v3.txt`. Facts: `ampelseite.md`, `faktencheck.md` in the same
folder (only the corrected wording goes on screen). Engine = film #95's (via #103): Canvas 2D via @napi-rs/canvas, every frame a pure
function of t, frames piped into ffmpeg (1920×1080, 30 fps).
- Plan: `docs/MOTION.md` (leitbild: THE ZERO RING over a West African village street at dawn, thumbnail A, 4 visits; the world counter of
  people in extreme poverty as the film's clock; five chapters FIND · PAY · FLOOR · LADDER · PEACE) · shot list `docs/shots.md` (from
  `tools/shots100.py`, one row = one sentence = one picture; explainer share 68.1 % on the real VO) · `docs/BRIEF-builders.md` (B1/B2 split,
  seams, checks).
- Chunks `scenes/c01`–`c11` (c01 LEAD = the hook; c02–c06 B1; c07–c11 B2); `film.mjs` loads whichever exist. HUD (tag, chapter strip, world
  counter) `scenes/hud.mjs`. Interview clips C1 Lawson · C2 Blumenstock · C3 Rajan · C4 Mottley: `scenes/clips100.mjs` (full-frame footage
  from `$F100CLIPS/<id>/f00001.jpg …` with ORIGINAL FOOTAGE tag + lower third; without frames, or with `QUOTE_CARDS=1`, a quote card with the
  verified wording; an AUDIO-ONLY clip (C2 since 16.12.2026, a podcast) gets the speaker shot: his real voice writes itself onto a gold line).
  Final: `tools/final.sh CLIPDIR` (needs the audio agent's `audio/rerun.sh`).
- Kit: `lib/f100_kit.mjs` (counter/odometer, ring + village, market square, four screens, coins + sliver, goods, phones, money paths,
  outline maps, satellite roofs, register, floor plank, ladder, plan chain, chapter cards, value blocks, world field, aid drop, rate gap,
  canopy, flood chart, people) on `lib/base_kit.mjs` and `lib/f10_editorial.mjs`. Gallery: `node tools/kit100.mjs` → `/tmp/claude-0/f100/kit/`.
- Timing: `audio/timing.json` (real VO, the audio agent owns `audio/`; used automatically as soon as it exists), else
  `data/provisional_timing.json` (`python3 tools/provisional_timing.py`, ≈ 2.44 words/s, clip slots from the quote lengths). After any timing
  change: `python3 tools/shots100.py` (rewrites `docs/shots.md` + `data/rows.json`).
- Setup: `npm install` here. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f100/snap --scale 0.5` + `python3 tools/sheet.py DIR sheet.jpg 6`.
- Render: `WORK=/tmp/claude-0/f100/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
- Renders never into the repo; no media > 1 MB in git.
