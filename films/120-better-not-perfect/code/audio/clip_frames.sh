#!/usr/bin/env bash
# Cuts the pictures of the interview clips to numbered JPEGs, 30 per second. They never go into the repository.
#   bash audio/clip_frames.sh <folder with C1_through.mp4 …> <CLIP_FRAMES>
# C6, C1, C7, C4: full pictures in <CLIP_FRAMES>/<id>. C2: only the square of the speaker, in <CLIP_FRAMES>/raw/C2. audio/clip_stage.mjs sets it into its drawn frame.
set -euo pipefail
from=$1
to=$2
here=$(cd "$(dirname "$0")" && pwd)
python3 - "$here/clips_cfg.json" "$here/timing.json" <<'PY' | while IFS=$'\t' read -r id file start frames crop; do
import json, math, sys
cfg = json.load(open(sys.argv[1]))
slots = {s['id']: s for s in json.load(open(sys.argv[2]))['clips']}
for id, c in cfg.items():
    if id.startswith('_'):
        continue
    w = c['crop']
    print(id, c['file'], c['in'], math.ceil((slots[id]['end'] - slots[id]['start']) * 30), f'{w[2]}:{w[3]}:{w[0]}:{w[1]}' if w else '-', sep='\t')
PY
  out="$to/$id"
  steps="scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080"
  [ "$crop" != - ] && steps="$steps,crop=$crop"
  if [ "$id" = C2 ]; then out="$to/raw/$id"; else steps="$steps,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080"; fi
  mkdir -p "$out"
  rm -f "$out"/f*.jpg
  # one second more than the slot, then exactly as many pictures as the slot needs: the last one never runs dry
  ffmpeg -nostdin -v error -ss "$start" -t "$(python3 -c "print($frames / 30 + 1)")" -i "$from/$file" -vf "fps=30,$steps,tpad=stop_mode=clone:stop_duration=1" -frames:v "$frames" -q:v 2 -start_number 1 "$out/f%05d.jpg"
  echo "$id: $(ls "$out" | grep -c '^f') of $frames pictures"
done
