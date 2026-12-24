#!/usr/bin/env bash
# Film 116 · ONE command to rebuild the audio package (template: film 115/123 rerun.sh).
#   bash rerun.sh [CLIPDIR]   CLIPDIR (default: the project folder clips/) holds C1.mp4 C3.mp4 C13.mp4 C5.mp4 C8.mp4 (any subset).
#     clip found  -> lead-in take + clip slot (own sound and length, loudness-matched to the voice), its ersatz take drops, everything after moves
#     clip missing -> ERSATZ: the narrator reads the quote (t03 C1 · t12 C3 · t17 C13 · t33 C5 · t42 C8)
#   For a new clip set clips_cfg.json 'in'/'out' (seconds inside the file; 1 s margin) and check 'starts'/'align', then rerun.
# clips_wav.py -> build_vo.py (timing.json, slots.json, vo_master.wav, vo_only.wav) -> clips_json.py (clips.json) -> mix.py (-14 LUFS, <= -1 dBTP) -> subs.py
# Then: python3 ../../../../tools/clip_check.py clips.json timing.json ; deliver with deliver.sh.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-/mnt/project-files/scenario/film-116-roboter/clips}"
W=${F116W:-/tmp/f116}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t51.json" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
$PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$HERE"
$PY "$HERE/../../../../tools/clip_check.py" "$HERE/clips.json" "$HERE/timing.json" || true
echo "done: $HERE/timing.json, $W/mix.m4a"
