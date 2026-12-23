# Film 98 · "Your Health in 2050 If We Get AI Right" (The Good Takeoff) · code

Release Wed 16 Dec 2026, 17:00 Vienna. Script: `../skript/vo-v3.txt`. Facts: `../skript/faktencheck.md` (only corrected wording on screen).

- Engine: Canvas 2D via `@napi-rs/canvas`, every frame a pure function of t (`engine.mjs`, `render.mjs`). Master timeline of shots:
  `film.mjs` loads `scenes/c01.mjs … c10.mjs`, anchors every shot on a row of `data/rows.json` (row id → phrase → time in the VO).
- Plan: `docs/MOTION.md` (leitbild THE CAPSULE MOON, the ARRIVALS BOARD as the clock, colour, chapters, seams) · shot list `docs/shots.md`
  (from `tools/shots98.py`, one row = one sentence = one picture, explainer share at the top) · builders: `docs/BRIEF-builders.md`.
- Persistent layer: tag top left + mini arrivals board top right `scenes/hud.mjs`. Interview clips C1 (Hassabis) / C2 (Shetty) / C3 (Tedros):
  `scenes/clips98.mjs` (full-frame clip shots from `$F98CLIPS/<id>/f#####.jpg`, ORIGINAL FOOTAGE tag, lower third; placeholder plate until the
  frames exist). Final: `tools/final.sh CLIPDIR|none` (audio/rerun.sh, clip frames, render, mux, burned subtitles, checks).
- Kit: `lib/f98_kit.mjs` (capsule, capsule town, arrivals board, medicine box, price tag, prescription, pharmacy, counter, molecule, Akinyi +
  backpack items, phone triage, outlines, healthy years, globe, WHO rule card, goal road, to-do list, step card, quote card, footage tag,
  lower third) on `lib/base_kit.mjs` + `lib/f10_editorial.mjs`. Gallery: `node tools/kit98.mjs` → `/tmp/claude-0/f98/kit/` + sheet.
- Timing: `audio/timing.json` (the audio agent owns `audio/`). After every timing change: `python3 tools/shots98.py`.
- Setup: `npm install` in this folder. Stills: `node render.mjs --snap 1,2 --dir /tmp/claude-0/f98/snap [--scale .5]` +
  `python3 tools/sheet.py DIR sheet.jpg 6`.
- Render: `WORK=/tmp/claude-0/f98/full tools/shards.sh OUT.mp4 [FROM TO]`. Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, ffmpeg freezedetect.
