#!/usr/bin/env bash
# Film 95 · ONE command to rebuild the audio with the real interview clips (or with silent placeholders):
#   bash rerun.sh CLIPDIR      CLIPDIR holds K4.mp4 K1.mp4 K5.mp4 K2.mp4 (branch f95-clips: films/95-the-road-to-the-good-2050/clips/)
#   bash rerun.sh none         placeholder mode: silent slots of K4 6.6 s · K1 12.7 s · K5 10.0 s · K2 11.1 s (build_vo.py CLIP_DUR)
# cut clip sound (clips_wav.py: auto trim to the voiced span, the slot takes the clip's own length) -> timeline (build_vo.py -> timing.json, slots.json,
# vo_master.wav; everything after a slot moves: mid-rolls, subscribe calls, course line, end screen) -> clip subtitle cues (clips_json.py -> clips.json; aligned
# on the real cut) -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py, incl. the clip cues) -> finals in $W/out.
# The finals go to OUT (/mnt/project-files/...) ONLY when all four slots hold real clips (F95OUT_FORCE=1 copies anyway).
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F95W:-/tmp/claude-0/f95/audio}
OUT=${F95OUT:-/mnt/project-files/scenario/film-95-road-to-good-2050/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): the four slots stay silent placeholders"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
real=$(find "$W/clipwav" -maxdepth 1 -name "K*.wav" | wc -l)
if [ "$real" = 4 ] || [ "${F95OUT_FORCE:-0}" = 1 ]; then
  if timeout 30 mkdir -p "$OUT" 2>/dev/null; then
    timeout 300 cp "$W/out/mix.wav" "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$OUT/" || echo "copy to $OUT failed (mount?)"
    echo "finals copied to $OUT"
  fi
else echo "placeholder run ($real/4 real clips): finals NOT copied to $OUT"; fi
echo "done -> $W/out"
