# Film 96 · "Your Money in 2050 If We Get AI Right" (The Good Takeoff) · code

Release Mon 14 Dec 2026, 17:00 Vienna. Script: `../skript/vo-v3.txt`; facts: `/mnt/project-files/scenario/film-96-money-2050/faktencheck.md`.
Engine = the #87 framework (Canvas 2D via @napi-rs/canvas, every frame a pure function of t, frames piped into ffmpeg).
- Plan: `docs/MOTION.md` · shot list `docs/shots.md` + `data/rows.json` (from `tools/shots96.py`, 160 rows, explainer share 84 %) · builders: `docs/BRIEF-builders.md`.
- Timeline: `film.mjs` (chunks c01..c10 in `scenes/`, anchored on row ids) · kit `lib/f96_kit.mjs` (statement + leitbild) over `lib/f87_kit.mjs` · seams `lib/f87_seams.mjs` · stubs `lib/f87_stub.mjs`.
- Snap: `node render.mjs --snap 1,5,9 --dir /tmp/claude-0/f96/snap` · render: `tools/shards.sh` · final: `tools/final.sh`. Renders only under `/tmp/claude-0/f96/`.
- Clips: `data/clips.json` (C4b, C4a, C2b, C2c), footage frames in `$F96CLIPS/<id>/f#####.jpg`.
