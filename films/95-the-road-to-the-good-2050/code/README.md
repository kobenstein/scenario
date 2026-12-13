# Film 95 · "The Road to the Good 2050, Year by Year" (The Good Takeoff) · code

Upload 13 Dec 2026, 14:00 UTC. Script: `../skript/vo-v3.txt` + `../skript/text-v3.md`. Facts: `/mnt/project-files/scenario/film-95-road-to-good-2050/`
(`faktenzettel.md`, `faktencheck.md`; only the corrected wording goes on screen).
Engine = film #81's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` (leitbild: THE ROAD to the golden sunrise, thumbnail A; the year counter as the film's clock; 8 switches with price
  tags → YOUR BILL; the kitchen table) · shot list `docs/shots.md` (from `tools/shots95.py`, one row = one sentence = one picture) ·
  `docs/BRIEF-builders.md` (B1/B2/B3 split, seams, checks).
- Chunks `scenes/c01`–`c10` (c01 lead = the hook; c02–04 B1, c05–07 B2, c08–10 B3); `film.mjs` loads whichever exist. HUD (tag + year
  counter) `scenes/hud.mjs`. Interview clips K4 / K1 / K5 / K2 (real footage since 13 Dec 2026; full-frame clip shots, ORIGINAL FOOTAGE tag,
  lower third): `scenes/clips95.mjs`. Final: `tools/final.sh CLIPDIR` (audio/rerun.sh, clip frames, render, mux, burned subtitles, checks).
- Kit: `lib/f95_kit.mjs` (road, road map, milestones, levers, switch cards, price tags, bill, year counter, kitchen table, council, parliament,
  2050 street, disc-head machines, quote cards, riders, gauges, net, charts, carriers) on `lib/base_kit.mjs` and `lib/f10_editorial.mjs`.
  Gallery: `node tools/kit95.mjs` → `/tmp/claude-0/f95/kit/` + `/tmp/claude-0/f95/kit.jpg`.
- Timing: `audio/timing.json` (real VO, 693.9 s, mid-rolls `T.MR(1..3)`, quote spans `T.quote(id)`; the audio agent owns `audio/`),
  fallback `data/provisional_timing.json` (`tools/provisional_timing.py`, ≈ 2.44 words/s).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f95/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f95/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
- Renders never into the repo; no media > 1 MB in git.
