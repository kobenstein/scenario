#!/usr/bin/env bash
# Film 113 · render the picture (or a window of it) in parallel shards, then concat (template: film 102 tools/shards.sh). Usage:
#   bash tools/shards.sh [OUT.mp4] [FROM_S TO_S]     default OUT = /tmp/claude-0/f113/picture.mp4, whole film (its length = the timing file's)
# Env: JOBS (3: leaves one of 4 cores free) · SHARD (800 frames) · WORK (/tmp/claude-0/f113/full) · REUSE=1 keeps finished shards (same code
# only!) · KEEP=0 deletes the shards afterwards · RARGS (extra render.mjs args) · FILM / TIMING / F113CLIPS pass through to render.mjs.
# Before: the clip frames (tools/clipframes.py) if real clips are in the timing file; a slot without frames shows its quote plate.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-/tmp/claude-0/f113/picture.mp4}"; FROM="${2:-0}"; TO="${3:-}"
WORK="${WORK:-/tmp/claude-0/f113/full}"; SHARD=${SHARD:-800}; JOBS=${JOBS:-3}
mkdir -p "$WORK" "$(dirname "$OUT")"; cd "$CODE"
if [ -z "$TO" ]; then TO=$(node --input-type=module -e "const {build}=await import('./film.mjs');console.log((await build()).duration)" 2>/dev/null | tail -1); fi
F0=$(python3 -c "print(round($FROM*30))"); F1=$(python3 -c "print(round($TO*30))")
[ "${REUSE:-0}" = 1 ] || rm -f "$WORK"/s*.mp4
: > "$WORK/list.txt"; : > "$WORK/jobs.txt"; i=0
for ((a=F0; a<F1; a+=SHARD)); do
  b=$((a+SHARD)); [ $b -gt $F1 ] && b=$F1; n=$(printf %03d $i)
  echo "file '$WORK/s$n.mp4'" >> "$WORK/list.txt"
  if [ "${REUSE:-0}" != 1 ] || [ ! -s "$WORK/s$n.mp4" ]; then
    echo "node --expose-gc render.mjs ${RARGS:-} --out $WORK/s$n.mp4 --from $(python3 -c "print($a/30)") --to $(python3 -c "print($b/30)") > $WORK/s$n.log 2>&1" >> "$WORK/jobs.txt"
  fi
  i=$((i+1))
done
echo "$(wc -l < "$WORK/jobs.txt") shards of $SHARD frames, $JOBS at a time -> $OUT"
xargs -P "$JOBS" -I{} bash -c '{}' < "$WORK/jobs.txt"
grep -l "Error\|error" "$WORK"/s*.log 2>/dev/null && { echo "render errors (see the logs above)"; exit 1; } || true
ffmpeg -v error -y -f concat -safe 0 -i "$WORK/list.txt" -c copy "$OUT"
[ "${KEEP:-1}" = 1 ] || rm -f "$WORK"/s*.mp4
echo "rendered $OUT ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s)"
