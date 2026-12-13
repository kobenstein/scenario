#!/usr/bin/env bash
# Film 95 · ONE command to rebuild the audio: bash rerun.sh
# timeline (build_vo.py -> timing.json, slots.json, vo_master.wav) -> mix to -14 LUFS (mix.py) -> subtitles (subs.py) -> finals in $W/out (+ OUT).
# No interview clips: the quote cards K4/K1/K5/K2 are narrator takes. Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
W=${F95W:-/tmp/claude-0/f95/audio}
OUT=${F95OUT:-/mnt/project-files/scenario/film-95-road-to-good-2050/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
mkdir -p "$W/out"
$PY "$HERE/build_vo.py" "$HERE" "$W"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
if timeout 30 mkdir -p "$OUT" 2>/dev/null; then
  timeout 300 cp "$W/out/mix.wav" "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$HERE/timing.json" "$OUT/" || echo "copy to $OUT failed (mount?)"
fi
echo "done -> $W/out"
