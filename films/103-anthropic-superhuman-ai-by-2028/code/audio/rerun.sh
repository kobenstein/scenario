#!/usr/bin/env bash
# Film 103 · ONE command to rebuild the audio (template: film 95 rerun.sh).
#   bash rerun.sh            ERSATZ mode (today): no clips -> the narrator ERSATZ lines t05 (K1) / t26 (K2) / t33 (K3); lead-in takes t04 / t25 / t32 unused
#   bash rerun.sh CLIPDIR    CLIPDIR holds K1.mp4 K2.mp4 K3.mp4 (any subset): each clip found -> lead-in take + clip slot (own sound and length), its ersatz take drops,
#                            everything after moves (mid-rolls, subscribe calls, course line, end screen). Fill clips_cfg.json transcript/cues/align first.
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview: lead-ins + SILENT slots of build_vo.py CLIP_DUR (K1 12 · K2 4.5 · K3 5 s)
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F103W:-/tmp/claude-0/f103/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t42.json" ] || [ ! -f "$W/music/M0.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): ERSATZ lines are voiced"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
echo "done -> $W/out"
