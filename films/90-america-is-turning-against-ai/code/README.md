# Film 90 · "America Is Turning Against AI" (The Good Takeoff) · code

Release Wed 9 Dec 2026 17:00 Vienna. Script / research: `/mnt/project-files/scenario/film-90-sanders-notstand/` (`skript-v3.md`, `vo-v3.txt`,
`faktenzettel-2026-12-03.md`, `faktencheck.md`, `clips.json`).
Engine = film #88's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` · shot list `docs/shots.md` (from `tools/shots90.py`) · `docs/BRIEF-builders.md`.
- Chunks `scenes/c01`-`c10` (c01 lead; c02-04 B1, c05-07 B2, c08-10 B3). Tag layer `scenes/hud.mjs`, clip slots `scenes/clips.mjs` + `data/clips.json`.
- Kit: `lib/f90_kit.mjs` (town + polling station + data center, booth, ballot, urn, Senate lectern, week clock, brake lever, post / quote /
  chapter cards, figures) on `lib/base_kit.mjs` (generic type, documents, carriers from #88) and `lib/f10_editorial.mjs`. Gallery: `node tools/kit90.mjs`.
- Timing: `audio/timing.json` (real VO; the audio agent owns `audio/`), fallback `data/provisional_timing.json` (`tools/provisional_timing.py`, ≈ 2.45 words/s).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f90/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f90/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
  Final: `tools/final.sh CLIPDIR [OUT.mp4]` (needs the audio agent's `audio/rerun.sh`).
- Renders never into the repo; no media > 1 MB in git.
