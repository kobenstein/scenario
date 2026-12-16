#!/usr/bin/env bash
# Film 102 · the picture of the real interview clips: <CLIPDIR>/<id>.mp4 -> $F102CLIPS/<id>/f00001.jpg … (30 fps, 1920x1080, JPEG q 2), cut with the
# SAME in/out as the sound (audio/rerun.sh -> clips_wav.py writes $F102W/clipwav/<id>.json {file, file_in_s, file_out_s}). scenes/clips102.mjs shows
# frame k at slot start + (k-1)/30 s (switched on inside its frame, full frame, pulled back out) instead of the quote card plate.
# audio/rerun.sh calls it at its end; by hand: after audio/rerun.sh CLIPDIR and before rendering.
#   tools/clipframes.sh [CLIPDIR]      default /tmp/claude-0/f102/clips (C3.mp4 Brockovich 29.97 fps, C2.mp4 Ritchie 24 fps: fps=30 repeats every 4th frame)
# Env: F102W (audio work dir, /tmp/claude-0/f102/audio) · F102CLIPS (frames, /tmp/claude-0/f102/clipframes)
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPDIR="${1:-/tmp/claude-0/f102/clips}"; F102W="${F102W:-/tmp/claude-0/f102/audio}"; F102CLIPS="${F102CLIPS:-/tmp/claude-0/f102/clipframes}"
for id in C3 C2; do
  j="$F102W/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no cut sound ($j) -> the slot stays the quote card plate"; rm -rf "${F102CLIPS:?}/$id"; continue; }
  read -r file a b < <(python3 -c "import json;d=json.load(open('$j'));print(d['file'],d['file_in_s'],d['file_out_s'])")
  src="$CLIPDIR/$file"; [ -f "$src" ] || { echo "$id: missing $src"; exit 1; }
  rm -rf "${F102CLIPS:?}/$id"; mkdir -p "$F102CLIPS/$id"
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print(round($b-$a,3))")" -i "$src" -an \
    -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -q:v 2 "$F102CLIPS/$id/f%05d.jpg"
  n=$(ls "$F102CLIPS/$id" | wc -l)
  echo "$id: $file $a-$b s -> $n frames ($(python3 -c "print(round($n/30,2))") s; slot $(python3 -c "import json;print([c['dur'] for c in json.load(open('$CODE/audio/timing.json'))['slots'] if c['id']=='$id'][0])") s)"
done
