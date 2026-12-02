# Film 79 v2 · "Your Life in 2050 If We Get AI Wrong" (The Good Takeoff) · code

Release Wed 9 Dec 2026. v2 replaces v1 (the comfortable dystopia): the honest worst case = a world without us, framed as Russian
roulette (one bullet, six chambers ≈ the researchers' 18 % average), the four ways, who holds the revolver, the way out, today's street,
the teaser of #74. Script/research: `/mnt/project-files/scenario/film-79-worst-case/v2/`. Base: the v1 code (engine, 2.5D street kit).
- Plan: `docs/MOTION.md` · shot list `docs/shots.md` (from `tools/shots79.py`, 201 rows, explainer share 71.8 %) · `docs/BRIEF-builders.md`.
  Chunks `scenes/c01`–`c10` (c01 lead, built; c02–04 B1, c05–07 B2, c08–10 B3). HUD `scenes/hud.mjs`, clips `scenes/clips.mjs`.
- Kit v2: `lib/f79_cyl.mjs` (the cylinder), `lib/f79_street50.mjs` (your street in 6 variants), `lib/f79_x2.mjs` (explainers),
  `lib/f74q_*` (#74 quotes), base `lib/f79_kit.mjs`. Gallery `node tools/kit79v2.mjs` → `/tmp/claude-0/f79v2/kit/`.
- Timing: `audio/timing.json` (real vo-v2, 654.2 s; the audio agent owns `audio/`), fallback `data/provisional_timing.json` (`tools/provisional_timing.py`).
- Render: `SECS=c01 node --expose-gc render.mjs --out /tmp/claude-0/f79v2/c01/c01.mp4 --from 0 --to 45.5` · stills `node render.mjs --snap 1,2 --dir …`.
  Renders never into the repo. Checks: `tools/calm.py`, `tools/smooth.py`, ffmpeg freezedetect.
- `ref79v1/` = v1 scenes + docs (reference only, not runnable). `ref74/` = #74 reference.
