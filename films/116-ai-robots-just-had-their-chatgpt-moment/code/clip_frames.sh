#!/bin/bash
# Cuts the single pictures of the five interview clips. They never go into the repository.
#   bash clip_frames.sh <folder with the clips> <target>      then: export CLIP_FRAMES=<target>
# C3 and C5 are small tiles of a conference stream, so only the speaker is cut out, 800 × 800. In and out points: audio/clips_cfg.json
set -euo pipefail
from=$1 to=$2
cut() { # id file in out filter
  mkdir -p "$to/$1"
  ffmpeg -y -loglevel error -ss "$3" -to "$4" -i "$from/$2" -vf "fps=30,$5" -q:v 2 "$to/$1/f%05d.jpg"
  echo "$1: $(ls "$to/$1" | wc -l) pictures"
}
full="scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080"
cut C1 C1.mp4 1.014 7.414 "$full"
cut C3 src-C3.mp4 15.980 19.100 "crop=300:300:132:690,scale=800:800:flags=lanczos,unsharp=5:5:0.5"
cut C13 C13.mp4 1.017 7.317 "$full"
cut C5 C5.mp4 1.018 4.478 "crop=960:960:920:60,scale=800:800:flags=lanczos"
cut C8 C8.mp4 1.0 8.97 "$full"
