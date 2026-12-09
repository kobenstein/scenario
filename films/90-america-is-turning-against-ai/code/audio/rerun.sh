#!/usr/bin/env bash
# Film 90 · ONE command to rebuild the audio when the real clips arrive (or to rebuild at all):
#   bash rerun.sh [clips_dir]        (default clips_dir: /mnt/project-files/scenario/film-90-sanders-notstand/clips, files C1*.mp4 C2*.mp4 C4*.mp4)
# cut clips (clips_wav.py, clips_cfg.json) -> timeline with REAL clip durations (build_vo.py -> timing.json, slots.json, vo_master.wav) -> clip subtitle cues (clips_json.py, only for clips
# with cues in clips_cfg.json) -> mix to -14 LUFS (mix.py) -> subtitles (subs.py) -> finals copied to OUT. Without clips the slots stay silent placeholders (C1 8 s, C2 5 s, C4 7 s).
# Takes ~4 min. Needs: ffmpeg, python3 with numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT=/mnt/project-files/scenario/film-90-sanders-notstand/audio
CLIPS="${1:-/mnt/project-files/scenario/film-90-sanders-notstand/clips}"
W=${F90W:-/tmp/claude-0/f90/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ]; then bash "$HERE/fetch_work.sh" "$W"; fi   # re-fetch takes, vocal-free music, sfx from fal URLs (work files are not kept on the mount)
mkdir -p "$W/clipwav" "$W/out"
[ -d "$CLIPS" ] && $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS" || echo "no clips dir $CLIPS: slots stay placeholders"
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
[ -f "$HERE/clips_cfg.json" ] && $PY "$HERE/clips_json.py" "$HERE" "$W/clipwav" || true
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.m4a" "$OUT/mix.m4a"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$OUT/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/segments.json" "$OUT/"; cp "$W/out/subtitles.ass" "$OUT/subtitles.ass"; cp "$W/out/subtitles.srt" "$OUT/f90.srt"
[ -f "$HERE/clips.json" ] && cp "$HERE/clips.json" "$OUT/" || true
echo "done -> $OUT"
