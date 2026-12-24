#!/usr/bin/env bash
# Render frame ranges of the film in parallel shards, then concat. Usage:
#   tools/shards.sh OUT.mp4 [FROM_S TO_S]   whole film (or the window FROM_S..TO_S); env: SHARD=450 frames, JOBS=4, WORK=/home/user/f126/bau/shards, KEEP=0 deletes the shards after the concat
# Shards that already exist in WORK are reused only if REUSE=1 (same code!). Env FILM/TIMING pass through to render.mjs.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$1"; FROM="${2:-0}"; TO="${3:-}"
WORK="${WORK:-/home/user/f126/bau/shards}"; SHARD=${SHARD:-450}; JOBS=${JOBS:-4}
mkdir -p "$WORK"; cd "$CODE"
# Full-size render: check once up front, so that the message is not buried in the shard logs. Previews (RARGS with --scale or --vorschau) stay free.
case " ${RARGS:-} " in *" --scale "*|*" --vorschau "*) ;; *) python3 "$CODE/../../../tools/modell_sperre.py" --film "$CODE/.." --schritt render --einstieg "${FILM:-film.mjs}" ;; esac
if [ -z "$TO" ]; then TO=$(node --input-type=module -e "const {build}=await import('./film.mjs');console.log((await build()).duration)" 2>/dev/null | tail -1); fi
F0=$(python3 -c "print(round($FROM*30))"); F1=$(python3 -c "print(round($TO*30))")
[ "${REUSE:-0}" = 1 ] || rm -f -- "${WORK:?}"/s*.mp4
: > "$WORK/list.txt"; : > "$WORK/jobs.txt"; i=0
for ((a=F0; a<F1; a+=SHARD)); do
  b=$((a+SHARD)); [ $b -gt $F1 ] && b=$F1; n=$(printf %03d $i)
  echo "file '$WORK/s$n.mp4'" >> "$WORK/list.txt"
  if [ "${REUSE:-0}" != 1 ] || [ ! -s "$WORK/s$n.mp4" ]; then
    echo "node --expose-gc render.mjs ${RARGS:-} --out $WORK/s$n.mp4 --from $(python3 -c "print($a/30)") --to $(python3 -c "print($b/30)") > $WORK/s$n.log 2>&1" >> "$WORK/jobs.txt"
  fi
  i=$((i+1))
done
xargs -P "$JOBS" -I{} bash -c '{}' < "$WORK/jobs.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$WORK/list.txt" -c copy "$OUT"
[ "${KEEP:-1}" = 1 ] || rm -f -- "${WORK:?}"/s*.mp4
echo "rendered $OUT"
