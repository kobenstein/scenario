#!/usr/bin/env bash
# Film 81 · ONE command to rebuild the audio when the real clips arrive (or to rebuild at all):
#   bash rerun.sh [CLIPDIR]      CLIPDIR holds C1.mp4 C2.mp4 C5.mp4 (default /mnt/project-files/scenario/film-81-job-apocalypse/clips)
# cut clip sound (clips_wav.py: exactly the planned slot length from clips_cfg.json 'len', so no time moves) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav)
# -> clip subtitle cues (clips_json.py -> clips.json; aligned on the real cut) -> mix to -14 LUFS (mix.py) -> subtitles (subs.py) -> finals in $W/out (+ OUT if it exists).
# Without clips the slots stay silent placeholders (C1 11.93 s, C2 11.93 s, C5 11.17 s). A clip whose length should differ: set its 'len' to null in clips_cfg.json;
# then timing.json and the mid-roll times move (see README; the picture reads audio/timing.json).
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-/mnt/project-files/scenario/film-81-job-apocalypse/clips}"
W=${F81W:-/tmp/claude-0/f81/audio}
OUT=${F81OUT:-/mnt/project-files/scenario/film-81-job-apocalypse/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi   # re-fetch takes, vocal-free music, sfx from fal URLs (work files are not in the repo)
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir $CLIPS: slots stay silent placeholders"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$W/out/subtitles.srt" "$W/out/f81.srt"
if timeout 30 mkdir -p "$OUT" 2>/dev/null; then
  timeout 300 cp "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/f81.srt" "$HERE/timing.json" "$HERE/slots.json" "$HERE/segments.json" "$HERE/clips.json" "$OUT/" || echo "copy to $OUT failed (mount?)"
fi
echo "done -> $W/out"
