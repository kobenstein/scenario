#!/usr/bin/env bash
# Cuts the pictures of the interview clips to numbered JPEGs, 30 per second. They never go into the repository.
#   bash audio/clip_frames.sh <folder with C1.mp4 …> <CLIP_FRAMES>
# C2, C4, C6: full pictures in <CLIP_FRAMES>/<id>. C1, C5, C8: only the window of the speaker, in <CLIP_FRAMES>/raw/<id>. audio/clip_stage.mjs sets those three into their drawn frames.
set -euo pipefail
from=$1
to=$2
here=$(cd "$(dirname "$0")" && pwd)

python3 - "$here/clips.json" "$here/timing.json" <<'PY' | while IFS=$'\t' read -r id file start frames crop raw; do
import json, math, sys
clips = json.load(open(sys.argv[1]))['clips']
slots = {slot['id']: slot for slot in json.load(open(sys.argv[2]))['clips']}
for clip in clips:
    view = clip['view']
    if view.get('audio'):
        continue
    slot = slots[clip['id']]
    window = view.get('tile') or view.get('crop')
    card = clip['id'] in ('C1', 'C5', 'C8')
    print(clip['id'], clip['file'], clip['file_in'], math.ceil((slot['end'] - slot['start']) * 30), ':'.join(map(str, [window[2], window[3], window[0], window[1]])) if window else '-', 'raw' if card else '-', sep='\t')
PY
  out="$to/$id"
  [ "$raw" = raw ] && out="$to/raw/$id"
  mkdir -p "$out"
  rm -f "$out"/f*.jpg
  steps="fps=30"
  [ "$crop" != - ] && steps="$steps,crop=$crop"
  if [ "$raw" = raw ]; then
    # a small window is enlarged once and well, not again in every picture
    steps="$steps,scale=w=-2:h='max(ih,688)':flags=lanczos"
  else
    steps="$steps,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080"
  fi
  # one second more than the slot, then exactly as many pictures as the slot needs: the last one never runs dry
  ffmpeg -nostdin -v error -ss "$start" -t "$(python3 -c "print($frames / 30 + 1)")" -i "$from/$file" -vf "$steps,tpad=stop_mode=clone:stop_duration=1" -frames:v "$frames" -q:v 2 -start_number 1 "$out/f%05d.jpg"
  echo "$id: $(ls "$out" | grep -c '^f') of $frames pictures"
done
