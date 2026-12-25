#!/usr/bin/env bash
# Film 113 · picture + mix + subtitles -> master, subtitle check, small preview for the feedback room.
#   bash tools/final.sh PICTURE.mp4 MIX.m4a OUTDIR
# The subtitles come from audio/subs.py. Set PRESET to trade speed against file size, the quality target (crf) stays the same.
set -euo pipefail
code="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
picture="$1"; mix="$2"; out="$3"; mkdir -p "$out/preview"
seconds() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }

python3 "$code/audio/subs.py" "$code/audio" "$out"
# One run writes the master and the preview, so the picture is decoded and the text drawn only once.
# setpts: joined parts drift by a few milliseconds per join, so every frame gets its time from its number.
ffmpeg -v error -y -i "$picture" -i "$mix" -filter_complex "[0:v]setpts=N/(30*TB),ass=$out/subtitles.ass,split[full][s];[s]scale=1280:-2:flags=lanczos[small]" \
  -map "[full]" -map 1:a -c:v libx264 -preset "${PRESET:-medium}" -crf "${CRF:-17}" -pix_fmt yuv420p -r 30 \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$out/master.mp4" \
  -map "[small]" -map 1:a -c:v libx264 -preset veryfast -crf 27 -maxrate 1100k -bufsize 2200k -pix_fmt yuv420p -r 30 \
    -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 96k -movflags +faststart "$out/preview/film.mp4"
echo "master $(seconds "$out/master.mp4") s · picture $(seconds "$picture") s · mix $(seconds "$mix") s · $(du -h "$out/master.mp4" | cut -f1), preview $(du -h "$out/preview/film.mp4" | cut -f1)"
python3 "$code/tools/subcheck.py" "$picture" "$out/master.mp4" "$out/subtitles.ass" "$out"
ffmpeg -v error -y -ss "${POSTER:-2.9}" -i "$picture" -frames:v 1 -vf scale=1280:-2 -q:v 3 "$out/preview/poster.jpg"
