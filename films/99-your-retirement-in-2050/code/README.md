# Film 99 · "Your Retirement in 2050 If We Get AI Right" (The Good Takeoff) · code

Release Sun 20 Dec 2026, 17:00 Vienna. Script: `../skript/vo-v3.txt` (final) + `../skript/skript-v2.md` (structure). Facts: `../skript/faktencheck.md`,
`/mnt/project-files/scenario/film-99-retirement-2050/` (`ampelseite.md`, `faktenzettel.md`; only the corrected wording goes on screen, no invented number or name).
Leitgedanke: "The machines will carry the weight. Only people can carry the time."
Engine = film #95's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` (leitbild: THE TUESDAY WALK, thumbnail A, opens and closes the film; the house as partner image; 4 motifs:
  envelope, slice, hour ring, helper; colour code; seams; gates) · shot list `docs/shots.md` + `data/rows.json` (from `tools/shots99.py`,
  one row = one sentence = one picture, anchored on words in `audio/timing.json`) · `docs/BRIEF-builders.md` (B1/B2/B3 split, seams, kit API, checks).
- Chunks `scenes/c01`–`c10` (c01 lead = the hook; c02–04 B1, c05–07 B2, c08–10 B3); `film.mjs` loads whichever exist. HUD (chapter tags,
  WHEN stamp, PIECES bar) `scenes/hud.mjs`. Clips C3 / C2 / C1 / C4 (full-frame clip shots, ORIGINAL FOOTAGE tag, lower third, placeholder plate
  until frames exist in `$F99CLIPS` or `/tmp/claude-0/f99/clipframes/`): `scenes/clips99.mjs`, config `audio/clips_cfg.json`.
  Final: `tools/final.sh CLIPDIR`.
- Kit: `lib/f99_kit.mjs` (people: elder/carer/pair/youNow; helper machine; park, house, city; envelope, pay slip, coin; econ disc, slice, vault;
  hour ring; ratio rows; world map + regions; scenario card, when stamp; circleMatch/tilt carriers) on `lib/f95_kit.mjs`, `lib/base_kit.mjs`,
  `lib/f10_editorial.mjs`. Gallery: `node tools/kit99.mjs` → `/tmp/claude-0/f99/kit/` + `/tmp/claude-0/f99/kit.jpg`.
- Timing: `audio/timing.json` only (real VO with the four real clips, 674.1 s, mid-rolls `T.MR(1..3)`, clip slots `T.clip(id)`; the audio
  agent owns `audio/`). Anchor on row ids and words, never on seconds.
- Master (16.12.): `SKIP_AUDIO=1 tools/final.sh /tmp/claude-0/f99/cliptree/films/99-your-retirement-in-2050/clips` →
  `/tmp/claude-0/f99/out/f99-master.mp4`; after a local code change delete only the shards it touches (800 frames = 26.7 s each,
  `$WORK/s000.mp4` …), run `REUSE=1 tools/shards.sh` and mux again as in final.sh step (d).
- `_f95_reference/`: #95 scenes and builder libs, for reading only (not loaded).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f99/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f99/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
- Renders never into the repo; no media > 1 MB in git.
