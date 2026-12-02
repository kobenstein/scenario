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

## Final pass (2.12.) · render, clips, master
- Full render: `tools/shards.sh OUT.mp4` (800-frame shards in parallel, `JOBS=4`, concat; shards in `/tmp/claude-0/f79v2/full`). Seams: `SECS=… node tools/seam.mjs --at t1,t2` + stills.
- **Clips arrive → one command:** `tools/final.sh CLIPDIR [OUT.mp4]` (CLIPDIR: `C1s.mp4 C2s.mp4 C3s.mp4 C4s.mp4 C6s.mp4` + `clips-kurz.txt`, columns
  `file  start-in-60s-file  quote-in  quote-out`, in/out inside the short file). It (a) writes in/out to `audio/clips_cfg.json` and runs `audio/rerun.sh CLIPDIR`
  (real clip lengths → `timing.json`/`slots.json`, mix −14 LUFS, subtitles; overwrites the audio finals in `…/v2/audio/`), (b) extracts the clip frames to `$F79CLIPS` (30 fps 1280×720),
  deletes only the shards with a clip slot (±3 s) or behind a timing shift (`tools/affected.mjs`) and re-renders those from the real frames, (c) muxes `mix.m4a` and burns `subtitles.ass`
  (x264 crf 18, audio copy) → `/tmp/claude-0/f79v2/out/f79v2-master-untertitel.mp4`. Needs the last full render's shards in `$WORK` (else renders all once, ~1 h). `SKIP_AUDIO=1` reuses the last audio run.
- Final-pass fixes: `scenes/clips.mjs` (a long role + year no longer collides with ORIGINAL FOOTAGE: the tag drops under the plate), `scenes/hud.mjs` (HUD fades in after a clip instead of popping, C4 ~354.08 s).
