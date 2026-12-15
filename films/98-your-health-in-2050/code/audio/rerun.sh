#!/usr/bin/env bash
# Film 98 · ONE command to rebuild the audio with the real clips (or with silent placeholders):
#   bash rerun.sh CLIPDIR      CLIPDIR holds C1.mp4 C2.mp4 C3.mp4 (branch f98-clips: films/98-your-health-in-2050/clips/)
#   bash rerun.sh none         placeholder mode: silent slots of C1 7.0 s · C2 9.0 s · C3 8.0 s (build_vo.py CLIP_DUR)
# Before the run with real clips: put the exact clip wordings into clips_cfg.json ('transcript', 'cues' <= 34 chars per line, 'align' one spelled line per cue).
# cut clip sound (clips_wav.py: auto trim to the voiced span, the slot takes the clip's own length) -> timeline (build_vo.py -> timing.json, slots.json,
# vo_master.wav; everything after a slot moves: mid-rolls, subscribe calls, course line, end screen) -> clip subtitle cues (clips_json.py -> clips.json; aligned
# on the real cut) -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py, incl. the clip cues) -> finals in $W/out.
# The finals go to OUT (/mnt/project-files/...) ONLY when all three slots hold real clips (F98OUT_FORCE=1 copies anyway).
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F98W:-/tmp/claude-0/f98/audio}
OUT=${F98OUT:-/mnt/project-files/scenario/film-98-health-2050/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ] || [ ! -f "$W/sfx/boom_soft.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): the three slots stay silent placeholders"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
real=$(find "$W/clipwav" -maxdepth 1 -name "C*.wav" | wc -l)
if [ "$real" = 3 ] || [ "${F98OUT_FORCE:-0}" = 1 ]; then
  if timeout 30 mkdir -p "$OUT" 2>/dev/null; then
    timeout 300 cp "$W/out/mix.wav" "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$OUT/" || echo "copy to $OUT failed (mount?)"
    echo "finals copied to $OUT"
  fi
else echo "placeholder run ($real/3 real clips): finals NOT copied to $OUT"; fi
echo "done -> $W/out"
