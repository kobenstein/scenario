# Film 87 · "Why AI Is Creating a K-Shaped Society" (The Good Takeoff) · code

Release Do 10 Dec 2026, 17:00 Wien. Script / research: `../skript/` (`vo-v4.txt` = the spoken text, `ampelseite.md` + `faktenzettel.md` = every number on screen).
Engine = film #88's (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` · shot list `docs/shots.md` (from `tools/shots87.py`, 179 rows, explainer share 77.4 % on the real VO) · `docs/BRIEF-builders.md`.
- Chunks `scenes/c01`-`c10` (c01 lead, built; c02-04 B1, c05-07 B2, c08-10 B3; until built they are stubs from `lib/f87_stub.mjs`, so the
  whole film always renders). Tag layer `scenes/hud.mjs`, clip slots `scenes/clips.mjs` + `data/clips.json` (C1, C3, C2, C5), seam pictures `lib/f87_seams.mjs`.
- Kit: `lib/f87_kit.mjs` (the K of light with arms / split / bend, you, pay stub, bill, contract, data centre, power line, street, buildings,
  doors, charts, maps USA / Nevada / Ohio / Korea / Germany / Reno) on `lib/f87_base.mjs` + `lib/f10_editorial.mjs`. Gallery: `node tools/kit87.mjs`.
- Timing: `audio/timing.json` (real VO + the 4 real clips, 684.7 s; the audio agent owns `audio/`). Rows: `data/rows.json` (from `tools/shots87.py`).
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f87/snap` + `python3 tools/sheet.py DIR sheet.jpg 4`.
- Render: `WORK=/tmp/claude-0/f87/full tools/shards.sh OUT.mp4 [FROM TO]` (parallel shards; ~.15-.25 s/frame per process, the whole film ≈ 20 min on 4 free cores).
  Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect. Final: `tools/final.sh [CLIPDIR] [OUT.mp4]` (clips in → audio rerun → affected shards → mux + burned subtitles).
- Renders never into the repo (only under `/tmp/claude-0/f87/`); no media > 1 MB in git.
- Final (8 Dec): real clips C1 · C3 · C2 (= file `C2b.mp4`, spending) · C5 cut in `audio/clips_cfg.json` (whole sentences; vertical C1/C2 cropped above their burned-in captions, centred on the night colour), `tools/final.sh /tmp/claude-0/f87/clips /tmp/claude-0/f87/final/f87-master.mp4` (clip frames go to `/tmp/claude-0/f87/clipframes`, never the source dir). Chapters for the description: `docs/kapitel.txt`.
