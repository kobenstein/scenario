#!/usr/bin/env bash
# Film 79 v2 · ONE command to rebuild the audio when the real clips arrive:
#   bash rerun.sh [clips_dir]        (default clips_dir: /mnt/project-files/scenario/film-79-worst-case/v2/clips, files C1*.mp4 C2*.mp4 C4*.mp4 C6*.mp4 C3*.mp4)
# cut clips (clips_wav.py) -> timeline with REAL clip durations (build_vo.py -> timing.json, slots.json, vo_master.wav) -> clip subtitle cues (clips_json.py, only for clips with cues in clips_cfg.json)
# -> mix to -14 LUFS (mix.py) -> subtitles (subs.py) -> finals copied to OUT. Takes ~4 min. Needs: ffmpeg, python3 with numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT=/mnt/project-files/scenario/film-79-worst-case/v2/audio
CLIPS="${1:-/mnt/project-files/scenario/film-79-worst-case/v2/clips}"
W=${F79V2W:-/tmp/claude-0/f79v2}
PY=${PY:-python3}
if [ ! -d "$W/dl" ]; then mkdir -p "$W"; cp -r "$OUT/work/dl" "$OUT/work/music" "$OUT/work/sfx" "$W/"; fi   # takes, music, sfx are kept in OUT/work
mkdir -p "$W/clipwav" "$W/out"
$PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
[ -f "$HERE/clips_cfg.json" ] && $PY "$HERE/clips_json.py" "$HERE" "$W/clipwav" || true
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.m4a" "$OUT/mix.m4a"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$OUT/vo_master.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$OUT/"
[ -f "$HERE/clips.json" ] && cp "$HERE/clips.json" "$OUT/" || true
echo "done -> $OUT"
