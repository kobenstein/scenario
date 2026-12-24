#!/usr/bin/env bash
# Frames of the REAL interview clips for scenes/clips116.mjs: tools/clipframes.sh [CLIPDIR] [OUT_DIR]
# Reads audio/timing.json slots (kind 'clip', not placeholder: file, file_in_s, file_out_s) -> OUT/<id>/f%05d.jpg (30 fps, 1920x1080).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; IN="${1:-/mnt/project-files/scenario/film-116-roboter/clips}"; OUT="${2:-${F116CLIPS:-/tmp/f116v/clipframes}}"
python3 -c "
import json; t=json.load(open('$HERE/audio/timing.json'))
for s in t['slots']:
    if s.get('kind')=='clip' and not s.get('placeholder') and s.get('file'): print(s['id'], s['file'], s.get('file_in_s',0), s.get('file_out_s', s.get('file_in_s',0)+s['dur']))
" | while read -r id f a b; do
  mkdir -p "$OUT/$id"; rm -f "$OUT/$id"/*.jpg
  ffmpeg -nostdin -v error -ss "$a" -to "$b" -i "$IN/$f" -vf "fps=30,scale=1920:1080:flags=lanczos" -q:v 3 "$OUT/$id/f%05d.jpg"
  echo "$id $(ls "$OUT/$id" | wc -l) frames"
done
