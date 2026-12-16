#!/usr/bin/env bash
# Film 82 · ONE command to rebuild the audio (template: film 103 rerun.sh).
#   bash rerun.sh            ERSATZ mode (today): lead takes t13 (K2) / t18 (K1) / t25 (K3) are spoken, then the narrator ERSATZ lines t14 / t19 / t26
#   bash rerun.sh CLIPDIR    CLIPDIR holds K1.mp4 K2.mp4 K3.mp4 (any subset): each clip found -> lead take + clip slot (own sound and length), its ersatz take drops,
#                            everything after moves (mid-rolls, subscribe calls, course line, end screen). Fill clips_cfg.json transcript/cues/align first.
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview: lead takes + SILENT slots of build_vo.py CLIP_DUR (K1 9 · K2 10 · K3 8 s)
# After a fact-check change: edit skript/vo-v4.txt -> python3 make_segments.py -> voice ONLY the takes whose hash is new (append "<hash> <url> <id>" to fal_urls.txt) -> bash rerun.sh
# cut clip sound (clips_wav.py) -> timeline (build_vo.py) -> clip cues (clips_json.py) -> mix -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F82W:-/tmp/claude-0/f82/audio}
PY=${PY:-python3}
NEED=0; while read h u id; do [ -s "$W/dl/take-$h.mp3" ] && [ -s "$W/dl/vo-$id.json" ] || NEED=1; done < "$HERE/fal_urls.txt"
if [ $NEED = 1 ] || [ ! -f "$W/music/M0.mp3" ] || [ ! -f "$W/sfx/stamp.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): ERSATZ lines are voiced"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
cp "$HERE/timing.json" "$W/out/"   # the picture build waits for it
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$HERE/segments.json" "$W/out/"
echo "done -> $W/out"
