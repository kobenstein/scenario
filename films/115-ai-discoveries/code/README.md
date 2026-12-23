# Film 115 · "Model 7 Just Made AI Discovery Exponential" · picture code

Engine of film #103 (#95), see docs/MOTION.md. Timing: `audio/timing.json` (real VO, owned by the audio agent; read only), or `$TIMING`.

    npm install
    node tools/beats115.mjs && python3 tools/shots115.py      # data/beats.json, data/rows.json + docs/shots.md after any timing or scene change
    node render.mjs --snap 1,30,60 --dir /tmp/f115/snap --scale .5
    python3 tools/sheet.py /tmp/f115/snap /tmp/f115/sheet.jpg 6
    WORK=/tmp/f115/full SHARD=1200 JOBS=4 tools/shards.sh /tmp/f115/f115_picture.mp4     # whole film, ~45 min on 4 cores

Checks: `tools/calm.py`, `tools/smooth.py`, `tools/seam.mjs`, `tools/balance_check.mjs`, `tools/textcheck.mjs` (type in the subtitle band or cut by the frame edge; header has the call for the whole film). Renders never go into the repo (work folder /tmp/f115/).

Picture only: no subtitles burned in (the audio pipeline makes them, the final mux burns them in), the bottom 18 % carries no type.
Interview clips: when a slot in the timing turns `kind: "clip"`, its frames go to `$F115CLIPS/<id>/f00001.jpg …` (default
`/tmp/f115/clipframes/<id>/`, 30 fps, 1920×1080); `scenes/clips115.mjs` shows them full frame, everything after the slot moves with the timing.
