#!/usr/bin/env bash
# Cuts the real clips into numbered pictures for the film: 1920 × 1080, 30 per second. They never go into the repository.
#   bash audio/clip_frames.sh <folder with C1.mp4 …> <folder for the pictures>      then: export CLIP_FRAMES=<folder for the pictures>
# C3 is a small source (640 × 360). Its pictures get a drawn screen around them afterwards, see scenes/s4a.mjs.
set -euo pipefail
clips=$1
frames=$2
# The last picture that still belongs to a clip: after it the source is already in its next shot
last() { case $1 in C4) echo 193 ;; C7) echo 402 ;; *) echo 99999 ;; esac; }
for clip in "$clips"/C*.mp4; do
  name=$(basename "$clip" .mp4)
  mkdir -p "$frames/$name"
  ffmpeg -v error -y -i "$clip" -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080" -frames:v "$(last "$name")" -q:v 2 "$frames/$name/f%05d.jpg"
  echo "$name $(find "$frames/$name" -name 'f*.jpg' | wc -l)"
done
