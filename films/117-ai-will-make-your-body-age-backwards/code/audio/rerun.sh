#!/usr/bin/env bash
# Film 117 · ONE command to rebuild the audio (template: film 105 rerun.sh).
#   bash rerun.sh            PLACEHOLDER mode: no clips -> SILENT clip slots of the estimated length (C7 12 s · C4 15 s · C3 15 s · C6 13.8 s · C14 15 s), the lead takes run,
#                            the clip subtitles are spread over the slot, the music ducks there as under a clip.
#   bash rerun.sh CLIPDIR    CLIPDIR holds C7.mp4 / C4.mp4 / C3.mp4 / C6.mp4 / C14.mp4 (any subset; also <id>*.mov/.m4a/.wav), normally ../../clips (films/117-…/clips, local only,
#                            gitignored): each clip found plays in its slot with its own sound (brought to the voice's speech level) and its own length, the music 8 dB lower
#                            than under the narrator; everything after moves (mid-rolls, subscribe calls, course line, end screen, lines). Clip subtitles = the
#                            exact wording of clips_cfg.json 'cues' (correct transcript/cues/align there to what is said in the cut), aligned on the cut.
#                            Today: C4 + C6 are cut (../../clips), C3 / C7 / C14 come from the iMac -> drop them into ../../clips and run this again.
#   F117OUT=/mnt/project-files/scenario/film-117-aging/audio-out bash rerun.sh …   also copies the finals there (no deletes).
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (takes from fal_urls.txt, music from music_urls.txt, sfx from the sfx-bibliothek).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F117W:-/tmp/claude-0/f117/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t45.json" ] || [ ! -f "$W/music/M7.mp3" ] || [ ! -f "$W/sfx/shimmer_rings.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): PLACEHOLDER = silent clip slots of the estimated length"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
if [ -n "${F117OUT:-}" ]; then
  mkdir -p "$F117OUT" && for f in "$W"/out/*; do timeout 300 cp "$f" "$F117OUT/" || echo "COPY FAILED: $f -> $F117OUT (nothing deleted)"; done
fi
echo "done -> $W/out"
