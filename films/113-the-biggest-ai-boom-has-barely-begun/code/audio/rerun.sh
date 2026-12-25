#!/usr/bin/env bash
# Film 113 · ONE command to rebuild the audio (template: film 105 rerun.sh).
#   bash rerun.sh            PLACEHOLDER mode (today): no clip -> SILENT clip slot C1 of the estimated length (13 s), the lead take t17 runs,
#                            the clip subtitles are spread over the slot, the music ducks there as under a clip.
#   bash rerun.sh CLIPDIR    CLIPDIR holds C1.mp4 (also C1*.mov/.m4a/.wav), e.g. ../../clips (films/113-…/clips, gitignored, cut at the iMac):
#                            the clip plays in its slot with its own sound (brought to the voice's speech level) and its own length, the music 8 dB lower
#                            than under the narrator; everything after moves (mid-rolls, subscribe calls, course line, end screen, lines). Clip subtitles = the
#                            exact wording of clips_cfg.json 'cues' (correct transcript/cues/align there to what is said in the cut), aligned on the cut.
#   F113OUT=/mnt/project-files/scenario/<film-113 folder>/audio bash rerun.sh …   also copies mix.m4a, timing.json, subtitles.ass/.srt there (no deletes).
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~3 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (takes from fal_urls.txt, music from music_urls.txt, sfx from the sfx-bibliothek).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F113W:-/tmp/claude-0/f113/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t43.json" ] || [ ! -f "$W/music/M6.mp3" ] || [ ! -f "$W/sfx/phone_tap.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): PLACEHOLDER = silent clip slots of the estimated length"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
if [ -n "${F113OUT:-}" ]; then
  mkdir -p "$F113OUT" && for f in mix.m4a timing.json subtitles.ass subtitles.srt; do timeout 300 cp "$W/out/$f" "$F113OUT/" || echo "COPY FAILED: $f -> $F113OUT (nothing deleted)"; done
fi
echo "done -> $W/out"
