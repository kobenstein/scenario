#!/usr/bin/env bash
# Film 111 · ONE command to rebuild the audio (template: film 113 / 105 rerun.sh).
#   bash rerun.sh            PLACEHOLDER mode (today): no clips -> SILENT clip slots of the estimated length (C4 10.5 s, C5 6.5 s, C2 5 s, C1 8 s, C3 10 s), the lead
#                            takes run, the clip subtitles are spread over the slots, the music ducks there as under a clip.
#   bash rerun.sh CLIPDIR    CLIPDIR holds the cut clips from branch f111-clips: K1-K5 (K1=C4, K2=C5, K3=C2, K4=C1, K5=C3, clips_cfg.json 'alias'; also C4.mp4 … or
#                            <id>*/<alias>* .mp4/.mov/.m4a/.wav): each clip plays in its slot with its own sound (brought to the voice's speech level) and its own length,
#                            the music 8 dB lower than under the narrator; everything after moves (mid-rolls, subscribe calls, course lines, end screen, lines).
#                            Clip subtitles = the exact wording of clips_cfg.json 'cues' (correct transcript/cues/align there to what is said in the cut), aligned on the cut.
#   F111OUT=/mnt/project-files/scenario/<film-111 folder>/audio bash rerun.sh …   also copies mix.m4a, timing.json, subtitles.ass/.srt there (no deletes).
# cut clip sound (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clips.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. Takes ~4 min. Needs ffmpeg, python3 + numpy + pocketsphinx.
# A fresh container: fetch_work.sh runs first (takes + music from the URL list OUTSIDE the repo, sfx from the sfx-bibliothek).
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F111W:-/tmp/claude-0/f111/audio}
PY=${PY:-python3}
if [ ! -f "$W/dl/vo-t37.json" ] || [ ! -f "$W/music/M6.mp3" ] || [ ! -f "$W/sfx/shimmer_rings.mp3" ]; then bash "$HERE/fetch_work.sh" "$W"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): PLACEHOLDER = silent clip slots of the estimated length"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/vo_master.wav" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clips.json" "$W/out/"
if [ -n "${F111OUT:-}" ]; then
  mkdir -p "$F111OUT" && for f in mix.m4a timing.json subtitles.ass subtitles.srt; do timeout 300 cp "$W/out/$f" "$F111OUT/" || echo "COPY FAILED: $f -> $F111OUT (nothing deleted)"; done
fi
echo "done -> $W/out"
