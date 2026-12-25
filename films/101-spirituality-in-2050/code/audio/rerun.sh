#!/usr/bin/env bash
# Film 101 · ONE command to rebuild the audio with the real interview clips (or with silent placeholders):
#   bash rerun.sh [CLIPDIR]    CLIPDIR holds C1.mp4 C2.mp4 C3.mp4 (default /home/user/f101/clips, delivered with clips-101.md)
#   bash rerun.sh none         placeholder mode: silent slots of clips_cfg.json 'placeholder_dur' (C1 5.45 s · C2 8.9 s · C3 9.8 s)
# cut clip sound (clips_wav.py: the delivered cuts are used whole, the slot takes the clip's own length) -> timeline (build_vo.py -> timing.json, slots.json,
# vo_master.wav; everything after a slot moves: mid-rolls, subscribe calls, course line, cards, end screen) -> clip subtitle cues (clips_json.py -> clips.json; aligned
# on the real cut) -> mix to -14 LUFS / <= -1 dBTP + stems (mix.py) -> subtitles (subs.py, incl. the clip cues) -> finals in $W/out.
# Work files stay in $W (/tmp/claude-0/f101/audio). Nothing is copied to /mnt/project-files (the shared folder is almost full); set F101OUT=<dir> to copy the finals somewhere.
# Takes ~3 min. Needs: ffmpeg, python3 with numpy + pocketsphinx (pip install pocketsphinx).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-/home/user/f101/clips}"
W=${F101W:-/tmp/claude-0/f101/audio}
PY=${PY:-python3}
if [ ! -d "$W/dl" ] || [ ! -f "$W/music/M0.mp3" ] || [ ! -f "$W/sfx/spoon.wav" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): the three slots stay silent placeholders"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
mkdir -p "$W/out/stems"; cp "$W/stems/"*.wav "$W/out/stems/"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
real=$(find "$W/clipwav" -maxdepth 1 -name "C*.wav" | wc -l)
[ "$real" = 3 ] || echo "PLACEHOLDER RUN ($real/3 real clips): do not ship these finals"
python3 "$HERE/../../../../tools/clip_check.py" "$HERE/clips.json" "$HERE/timing.json" || true
if [ -n "${F101OUT:-}" ]; then mkdir -p "$F101OUT" && cp -r "$W/out/." "$F101OUT/" && echo "finals copied to $F101OUT"; fi
echo "done -> $W/out"
