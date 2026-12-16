#!/usr/bin/env bash
# Film 102 · ONE command to rebuild the audio (template: film 103 rerun.sh).
#   bash rerun.sh CLIPDIR    (today, 16.12.2026: CLIPDIR=/tmp/claude-0/f102/clips with C3.mp4 + C2.mp4; also as env: CLIPDIR=… bash rerun.sh)
#                            CLIPDIR holds C3.mp4 and/or C2.mp4 (any subset; also C3*.mov/.m4a/.wav): each clip found -> its slot plays the clip (own sound and
#                            own length, cut at clips_cfg.json in/out) instead of the card, everything after moves (mid-rolls, subscribe calls, course
#                            line, end screen, lines); then ../tools/clipframes.sh cuts the same in/out as 30 fps frames for the picture.
#                            clips_cfg.json transcript/cues/align = her exact words (checked against the original sound with Whisper, 16.12.2026).
#   bash rerun.sh            ERSATZ mode: no clips -> lead takes t05 (C3) / t38 (C2) + a SILENT quote-card slot of the clip's length
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview of the clip version: SILENT clip slots of clips_cfg/segments est_dur (C3 13.9 · C2 10.4 s)
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (takes from fal_urls.txt, music from music_urls.txt, sfx from the sfx-bibliothek).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-${CLIPDIR:-none}}"
W=${F102W:-/tmp/claude-0/f102/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t45.json" ] || [ ! -f "$W/music/M5.mp3" ] || [ ! -f "$W/sfx/surf_night.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): ERSATZ = silent quote cards in the slots"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
# the picture of the clips: the same in/out as the sound, as frames for scenes/clips102.mjs (without clips: their frames are removed)
F102W="$W" bash "$HERE/../tools/clipframes.sh" "${CLIPS/#none//nonexistent}"
echo "done -> $W/out"
