#!/usr/bin/env bash
# Film 87 · ONE command to rebuild the audio when the real clips arrive (or to rebuild at all):
#   bash rerun.sh [clips_dir]        (default clips_dir: /mnt/project-files/scenario/film-87-k-shaped/clips, files C1*.mp4 C3*.mp4 C2*.mp4 C5*.mp4)
# cut clips (clips_wav.py, clips_cfg.json) -> timeline with REAL clip durations (build_vo.py -> timing.json, slots.json, vo_master.wav) -> clip subtitle cues (clips_json.py, only for clips
# with cues in clips_cfg.json) -> mix to -14 LUFS (mix.py) -> subtitles (subs.py). Without clips the slots stay silent placeholders (C1 9 s, C3 10 s, C2 10 s, C5 8 s).
# Work files (wav/mp3/m4a, subtitles) stay in the work dir W (default /tmp/claude-0/f87/audio; out/ = subtitles). Nothing is copied to the mount unless F87OUT=<dir> is set
# (then mix.m4a, vo.m4a, subtitles.ass, f87.srt and the JSONs go there). Takes ~4 min. Needs: ffmpeg, python3 with numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-/mnt/project-files/scenario/film-87-k-shaped/clips}"
W=${F87W:-/tmp/claude-0/f87/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ]; then bash "$HERE/fetch_work.sh" "$W"; fi   # re-fetch takes, vocal-free music, sfx from fal URLs (work files are not kept on the mount)
mkdir -p "$W/clipwav" "$W/out"
[ -d "$CLIPS" ] && $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS" || echo "no clips dir $CLIPS: slots stay placeholders"
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
[ -f "$HERE/clips_cfg.json" ] && $PY "$HERE/clips_json.py" "$HERE" "$W/clipwav" || true
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
if [ -n "${F87OUT:-}" ]; then
  mkdir -p "$F87OUT"; cp "$W/mix.m4a" "$F87OUT/mix.m4a"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$F87OUT/vo.m4a"
  cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/segments.json" "$F87OUT/"; cp "$W/out/subtitles.ass" "$F87OUT/subtitles.ass"; cp "$W/out/subtitles.srt" "$F87OUT/f87.srt"
  [ -f "$HERE/clips.json" ] && cp "$HERE/clips.json" "$F87OUT/" || true
  echo "copied -> $F87OUT"
fi
echo "done -> $W/mix.wav, $W/mix.m4a, $W/out/subtitles.ass, $W/out/subtitles.srt, $HERE/timing.json"
