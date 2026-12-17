#!/usr/bin/env bash
# Film 89 · ONE command to rebuild the audio (template: film 102 rerun.sh).
#   bash rerun.sh            ERSATZ mode: no clips -> lead takes t05 (K1) / t07 (K4) / t16 (K6) / t24 (K5) + a SILENT quote-card slot of the clip's length (K1 10.0 · K4 7.3 · K6 8.0 · K5 5.6 s)
#   bash rerun.sh CLIPDIR    CLIPDIR holds K1.mp4 / K4.mp4 / K6.mp4 / K5.mp4 (any subset; also K1*.mov/.m4a/.wav): each clip found -> its slot plays the clip (own sound and
#                            own length) instead of the card, everything after moves (mid-rolls, subscribe calls, course line, end screen, lines).
#                            First correct clips_cfg.json transcript/cues/align to the exact words (Whisper on the cut).
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview of the clip version: SILENT clip slots of segments est_dur
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (takes from fal_urls.txt, music from music_urls.txt, sfx from the sfx-bibliothek).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F89W:-/home/user/f89build/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t34.json" ] || [ ! -f "$W/music/M5.mp3" ] || [ ! -f "$W/sfx/dawn_birds.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): ERSATZ = silent quote cards in the slots"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
echo "done -> $W/out"
