#!/usr/bin/env bash
# Film 105 · ONE command after the real clips are on the branch (films/105-hinton-ai-will-break-the-banks/clips/K1.mp4 · K3.mp4 · K4b.mp4 ·
# K2.mp4, any subset; names and trims: audio/clips_cfg.json):
#   bash films/105-hinton-ai-will-break-the-banks/code/tools/rebuild.sh [CLIPS_DIR]
# 1 sound: audio/rerun.sh with the clips (each clip plays in its slot with its own length; every row after it moves; new timing.json,
#   mix.m4a, subtitles.ass in /tmp/claude-0/f105/audio/out) · 2 shot list + rows (tools/shots105.py, new times and share) · 3 clip frames
#   (tools/clipframes.py, same trim as the sound) · 4 picture (tools/shards.sh, JOBS=3) · 5 master + subtitle check + preview (tools/final.sh).
# Every picture anchor is a row id, never a second, so the shots follow the clips by themselves. ~40 min on 4 cores.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPS="$(cd "${1:-$CODE/../clips}" && pwd)"
ROOT="${ROOT:-/tmp/claude-0/f105}"
echo "== 1/5 sound with the clips of $CLIPS"; bash "$CODE/audio/rerun.sh" "$CLIPS"
echo "== 2/5 shot list"; python3 "$CODE/tools/shots105.py" "$ROOT/audio/out/timing.json"
echo "== 3/5 clip frames"; python3 -I "$CODE/tools/clipframes.py" "$CLIPS" "$CODE/audio/timing.json" "${F105CLIPS:-$ROOT/clipframes}"
echo "== 4/5 picture"; JOBS="${JOBS:-3}" bash "$CODE/tools/shards.sh" "$ROOT/picture.mp4"
echo "== 5/5 master, subtitle check, preview"; bash "$CODE/tools/final.sh" "$ROOT/picture.mp4"
