#!/usr/bin/env bash
# Interview clip frames for scenes/clips118.mjs: tools/clipframes.sh CLIPS_DIR [OUT_DIR]  (cut points from audio/clips_cfg.json, 30 fps, 1920x1080)
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; IN="$1"; OUT="${2:-/tmp/f118/clipframes}"
python3 -c "import json;[print(k,v['file'],v['in'],v['out']) for k,v in json.load(open('$HERE/audio/clips_cfg.json')).items()]" | while read -r id f a b; do
  mkdir -p "$OUT/$id"; rm -f "$OUT/$id"/*.jpg
  ffmpeg -nostdin -v error -ss "$a" -to "$b" -i "$IN/$f" -vf "fps=30,scale=1920:1080:flags=lanczos" -q:v 3 "$OUT/$id/f%05d.jpg"
  echo "$id $(ls "$OUT/$id" | wc -l) frames"
done
