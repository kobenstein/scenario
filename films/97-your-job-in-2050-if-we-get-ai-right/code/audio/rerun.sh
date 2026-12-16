#!/usr/bin/env bash
# Film 97 · ONE command to rebuild the audio with the real interview clips (or with silent placeholders):
#   bash rerun.sh CLIPDIR      CLIPDIR holds C3.mp4 C1.mp4 C6.mp4 C5.mp4 (local only, e.g. /tmp/claude-0/f97/clips: never in git, the repo is public)
#   bash rerun.sh none         placeholder mode: silent slots of C3 6.3 s · C1 8.0 s · C6 5.3 s · C5 9.0 s (build_vo.py CLIP_DUR)
# script check (make_segments.py: a changed sentence = a new key = only that take is missing) -> cut clip sound (clips_wav.py: auto trim to the voiced span,
# the slot takes the clip's own length) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav; everything after a slot moves: mid-rolls,
# subscribe calls, course line, end screen) -> clip subtitle cues (clips_json.py -> clips.json; aligned on the real cut) -> mix to -14 LUFS / <= -1 dBTP
# (mix.py) -> subtitles (subs.py, incl. the clip cues) -> finals in $W/out.
# The finals go to OUT (/mnt/project-files/...) ONLY when all four slots hold real clips (F97OUT_FORCE=1 copies anyway).
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F97W:-/tmp/claude-0/f97/audio}
OUT=${F97OUT:-/mnt/project-files/scenario/film-97-job-2050/audio}
PY=${PY:-python3}
$PY "$HERE/make_segments.py"
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
$PY "$HERE/render_missing.py" "$HERE" "$W/dl" || { echo "STOP: takes missing (script changed): render them with fal (see render_missing.py output), add them to fal_urls.txt, run again"; exit 1; }
$PY "$HERE/align_ps.py" "$HERE" "$W/dl"   # only takes without word times
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): the four slots stay silent placeholders"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
$PY "$HERE/checks.py" "$HERE" | tee "$W/out/checks.txt"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
real=$(find "$W/clipwav" -maxdepth 1 -name "C*.wav" | wc -l)
if [ "$real" = 4 ] || [ "${F97OUT_FORCE:-0}" = 1 ]; then
  if timeout 30 mkdir -p "$OUT" 2>/dev/null; then
    timeout 300 cp "$W/out/mix.wav" "$W/out/mix.m4a" "$W/out/vo.m4a" "$W/out/subtitles.ass" "$W/out/subtitles.srt" "$W/out/checks.txt" "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$OUT/" || echo "(cp reported an error: the rclone mount often says 'No space left' on close although the file arrived; sizes checked below)"
    sleep 10; for f in mix.wav mix.m4a vo.m4a subtitles.ass subtitles.srt; do a=$(stat -c %s "$W/out/$f"); b=$(timeout 30 stat -c %s "$OUT/$f" 2>/dev/null || echo 0); [ "$a" = "$b" ] && echo "  $OUT/$f ok ($b bytes)" || echo "  $OUT/$f SIZE MISMATCH ($b vs $a): copy again"; done
  fi
else echo "placeholder run ($real/4 real clips): finals NOT copied to $OUT (F97OUT_FORCE=1 to copy anyway)"; fi
echo "done -> $W/out"
