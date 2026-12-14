# Film 103 · "Anthropic: Superhuman AI by 2028" · picture code

Engine of film #95 (see docs/MOTION.md). Timing: `audio/timing.json` (audio agent, real VO) else `data/provisional_timing.json` (`tools/provisional_timing.py`).

    npm install
    python3 tools/shots103.py                       # rows.json + docs/shots.md after any timing change
    node render.mjs --snap 1,30,60 --dir /tmp/claude-0/f103/snap --scale .5
    python3 tools/sheet.py /tmp/claude-0/f103/snap /tmp/claude-0/f103/sheet.jpg 6
    WORK=/tmp/claude-0/f103/full SHARD=600 JOBS=4 tools/shards.sh /tmp/claude-0/f103/f103_picture.mp4

Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`. Renders never go into the repo (work folder /tmp/claude-0/f103/).
