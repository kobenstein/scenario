# Film 88 · "When AI Breaks Encryption, No One's Safe" (The Good Takeoff) · code

Release Fr 4 Dec 2026. Script / research: `/mnt/project-files/scenario/film-88-rsa/` (`skript/text-v5.md`, `vo-v5.txt`, `faktenzettel-v1.md`).
Engine = film #79's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` · shot list `docs/shots.md` (from `tools/shots88.py`, 172 rows, explainer share 82.8 % on the real VO) · `docs/BRIEF-builders.md`.
- Chunks `scenes/c01`-`c10` (c01 lead; c02-04 B1, c05-07 B2, c08-10 B3). Tag layer `scenes/hud.mjs`, clip slots `scenes/clips.mjs` + `data/clips.json`.
- Kit: `lib/f88_kit.mjs` (padlock, hall of locks, phone, documents, ladder, lattice, globe, machine, carriers) on `lib/f10_editorial.mjs`. Gallery: `node tools/kit88.mjs`.
- Timing: `audio/timing.json` (real VO; the audio agent owns `audio/`), fallback `data/provisional_timing.json` (`tools/provisional_timing.py`).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f88/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f88/full tools/shards.sh OUT.mp4 [FROM TO]` (parallel shards; ~0.33 s/frame per process on this box, the whole film ≈ 30 min on 4 free cores).
  Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect. Final: `tools/final.sh CLIPDIR [OUT.mp4]` (clips in → audio rerun → affected shards → mux + burned subtitles).
- Renders never into the repo; no media > 1 MB in git.
