# Film 81 · "The AI Job Apocalypse Has Quietly Begun" (The Good Takeoff) · code

Release Thu 17 Dec 2026 17:00 Vienna. Script / research: `/mnt/project-files/scenario/film-81-job-apocalypse/` (`vo-v3.txt`, `geruest-v1.md`,
`faktenzettel.md`, `faktencheck-2026-12-08.md`, `clips-81.md`).
Engine = film #90's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` (leitbild: the glass door at night; the street of three doors + the door counter as the film's clock) · shot list
  `docs/shots.md` (from `tools/shots81.py`, one row = one sentence = one picture) · `docs/BRIEF-builders.md` (B1/B2/B3 split, seams, checks).
- Chunks `scenes/c01`–`c10` (c01 lead = the hook; c02–04 B1, c05–07 B2, c08–10 B3). HUD (tag + door counter) `scenes/hud.mjs`, clip slots
  `scenes/clips.mjs` + `data/clips.json` (C1 Chandar, C2 McDermott, C5 Garman).
- Kit: `lib/f81_kit.mjs` (doors, glass door, street, counter, chapter cards, desks, office, application cards, counting gate, unit grids, bars,
  month tiles, plates, carriers) on `lib/base_kit.mjs` and `lib/f10_editorial.mjs`. Gallery: `node tools/kit81.mjs /tmp/claude-0/f81/kit`.
- Timing: `audio/timing.json` (real VO, 618.2 s, mid-rolls `T.MR(1..3)`; the audio agent owns `audio/`), fallback `data/provisional_timing.json`
  (`tools/provisional_timing.py`, ≈ 2.45 words/s).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f81/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f81/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
  Final: `tools/final.sh CLIPDIR [OUT.mp4]` (CLIPDIR with C1.mp4 C2.mp4 C5.mp4; `none` = placeholder master); runs `audio/rerun.sh`, re-renders only the clip shards, burns subtitles, checks them.
- Renders never into the repo; no media > 1 MB in git.
