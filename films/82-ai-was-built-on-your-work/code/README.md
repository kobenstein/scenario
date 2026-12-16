# Film 82 · "AI Was Built on Your Work" · picture code

Engine of film #95 via #103 (Canvas 2D, editorial grain). Plan: `docs/MOTION.md` (through-line THE GLOBE OF OUR WORDS, colour code,
chapters and carriers) and `docs/shots.md` (one row per sentence). Kit: `lib/f82_kit.mjs`; scenes `scenes/c01.mjs` … `c11.mjs`, clips
`scenes/clips82.mjs`, source tags `scenes/hud.mjs`.

Timing: `$TIMING`, else `/tmp/claude-0/f82/audio/out/timing.json` (real VO of the audio agent), else `audio/timing.json`, else
`data/provisional_timing.json` (`tools/provisional_timing.py`). `code/audio/` belongs to the audio agent.

    npm install
    python3 tools/shots82.py                         # data/rows.json + docs/shots.md after any script or timing change
    node render.mjs --snap 1,30,60 --dir /tmp/claude-0/f82/snap --scale .4
    python3 tools/sheet.py /tmp/claude-0/f82/snap /tmp/claude-0/f82/sheet.jpg 8
    WORK=/tmp/claude-0/f82/full JOBS=4 tools/shards.sh /tmp/claude-0/f82/f82_picture.mp4      # ~25 min on 4 cores
    tools/final.sh                                   # picture + mix.wav + burned subtitles -> /tmp/claude-0/f82/out/f82-master.mp4 + checks

Checks: `tools/balance_check.mjs`, `tools/calm.py --scale 1280:720 --sub 170`, `tools/smooth.py`, `tools/seam.mjs`. Renders never go into
the repo (work folder `/tmp/claude-0/f82/`).

Carriers: film.mjs `soft()` runs every portal / pull / iris / fn carrier for at least `CAM_MIN` = 1.8 s with sineIO (window widened
symmetrically around the timed middle). Clip variant: as soon as the timing has slots with kind "clip" and frames in
`/tmp/claude-0/f82/clipframes/<id>/`, the name card opens into the clip (openFn) and the clip pulls back into the next shot; without them
the ERSATZ quote cards K1e / K2e / K3e play.
