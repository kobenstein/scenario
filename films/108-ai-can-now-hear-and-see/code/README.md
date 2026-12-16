# Film 108 · "AI Can Now Hear and See Better Than Us! GPT 6.3 Astra" · picture code

Engine of films #95/#103 (Node 22 + @napi-rs/canvas, frames piped to ffmpeg). Motion plan: `docs/MOTION.md`, shot list: `docs/shots.md`.
Timing: `audio/timing.json` (audio agent, real VO; `/tmp/claude-0/f108/audio/out/timing.json` as fallback, env `TIMING` overrides).
Everything is timing-driven: rows (`data/rows.json`) are found by phrase, so a new timing.json only needs `python3 tools/shots108.py`
(fails loudly if a phrase is gone) and a re-render.

    npm install
    python3 tools/shots108.py                       # rows.json + docs/shots.md after any script/timing change
    node render.mjs --snap 1,30,60 --dir /tmp/claude-0/f108/snap --scale .5
    python3 tools/sheet.py /tmp/claude-0/f108/snap /tmp/claude-0/f108/sheet.jpg 6
    WORK=/tmp/claude-0/f108/full SHARD=600 JOBS=4 RARGS="--crf 16" tools/shards.sh /tmp/claude-0/f108/f108_picture.mp4
    # master: mix.m4a + burned subtitles.ass, see docs/MOTION.md "Master"

Real X posts: `tools/posts108.cjs` (publish.x.com oEmbed JSON → Playwright screenshot of the official embed, dark theme, key-phrase rects)
→ `data/posts/<id>.png` + `posts.json` (`ONLY=F19b node tools/posts108.cjs` re-captures single posts). Ampelseite rules in the cards: F18
elides the middle of his post (`elide`, his word "vanished" is not shown: the ship was sunk), F07's preview is cropped before "SONAR",
F02 drops its first line, F19 has no role line (M17) plus his reply F19b ($597 / 25 hours), F11's role line says LISTED AT OPENAI
(THEORG.COM) (M19). Clip slots K1–K4: `scenes/clips108.mjs` (frames in `$F108CLIPS/<id>/f00001.jpg`; while the timing
says ersatz, the ersatz shots K1e/K2e/K3e/K4e… run; a real clip slot replaces them automatically).

Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`. Renders never go into the repo or /mnt/project-files (work folder /tmp/claude-0/f108/).
