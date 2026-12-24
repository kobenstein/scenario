# Film 110 · "The 30 Biggest AI Breakthroughs of 2026" · picture code

Engine of film #115 (← #103 ← #95), plan in docs/MOTION.md, one row per sentence in docs/shots.md. Timing: `audio/timing.json` (real VO,
owned by the audio agent; read only), or `$TIMING`. `code/audio/` belongs to the audio agent: never write there.

    npm install
    python3 tools/shots110.py      # data/rows.json + docs/shots.md from audio/timing.json + docs/pictures.tsv (after any timing or picture change)
    node render.mjs --snap 0.3,15,35,57.6 --dir /tmp/f110/pic/snap --scale .5
    python3 tools/sheet.py /tmp/f110/pic/snap /tmp/f110/pic/sheet.jpg 6
    WORK=/tmp/f110/pic/full SHARD=1200 JOBS=4 tools/shards.sh /tmp/f110/pic/f110_picture.mp4     # whole film

Files: `lib/f110_kit.mjs` (shot DSL, carriers, the leitbild: `sternbild`, `constellation`, `sky`, `city`, `roof`; hook motifs) ·
`scenes/<chunk>.mjs` (one file per chunk, list in `film.mjs` CHUNKS; built so far: `h.mjs`, the hook) · `scenes/common.mjs` (PN, quoteShot,
questionShot, nameShot, toClip, lineOpen, skyBg) · `scenes/hud.mjs` (the star chart top right that counts the places) ·
`scenes/clips110.mjs` + `data/clips110.json` (interview slots C1–C8) · `docs/pictures.tsv` (what every row shows, type, marks).

Checks: `tools/textcheck.mjs` (type in the subtitle band or cut by the frame edge; header has the call for the whole film), `tools/calm.py`,
`tools/smooth.py`, `tools/seam.mjs`, `tools/balance_check.mjs`. Renders never go into the repo (work folder /tmp/f110/pic/).

Picture only: no subtitles burned in (the final mux does that), the bottom 18 % (y > 880) carries no type.
Interview clips: when a slot in the timing turns `kind: "clip"`, its frames go to `$F110CLIPS/<id>/f00001.jpg …` (default
`/tmp/f110/pic/clipframes/<id>/`, 30 fps, 1920×1080); `scenes/clips110.mjs` shows them full frame, everything after the slot moves with the timing.
