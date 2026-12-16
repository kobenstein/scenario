#!/usr/bin/env bash
# Film 108 · ONE command to rebuild the audio (template: film 103 rerun.sh).
#   bash rerun.sh            ERSATZ mode (today, no clip is cut): lead-in take + narrator ERSATZ line per clip spot:
#                            t02 'OpenAI, on launch day:' + t03 (K1) · t07 '...like a golf coach.' + t08 (K2) · t11 '...left the screen.' + t12 (K3) · t16 'Their verdict:' + t17 (K4)
#   bash rerun.sh CLIPDIR    CLIPDIR holds K1.mp4 K2.mp4 K3.mp4 K4.mp4 (any subset): each clip found -> the lead-in take STAYS (film 108 rule) + clip slot (own sound and length,
#                            0.9 s air before and after); its ersatz take drops and everything after moves (markers, music cues, accents, subscribe calls, course line, end screen).
#                            Fill clips_cfg.json transcript/cues/align with the speaker's exact words first (else the clip has no subtitle).
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview of the clip version: lead-ins + SILENT slots of build_vo.py CLIP_DUR (K1 7 · K2 8 · K3 8 · K4 8 s)
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F108W:-/tmp/claude-0/f108/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t24.json" ] || [ ! -f "$W/music/M0.mp3" ] || [ ! -f "$W/sfx/rail_ping.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): ERSATZ lines are voiced"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$HERE/markers.json" "$W/out/"
echo "done -> $W/out"
