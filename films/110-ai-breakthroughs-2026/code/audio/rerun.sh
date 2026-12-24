#!/usr/bin/env bash
# Film 110 · ONE command to rebuild the audio (template: film 115 rerun.sh).
#   bash rerun.sh            ERSATZ mode (today): no clip files -> C3 is the narrator's ERSATZ take t32 (lead sentence + quote, picture: quote card);
#                            the clip agent's extra clips (clips.json C1 C2 C4-C8) are not inserted: the film is the script as written.
#   bash rerun.sh CLIPDIR    CLIPDIR holds clip files named by id (C3.mp4, C1.mp4, ... any subset; the whole source video OR the download window
#                            dl_from..dl_to of clips.json). Each clip found is cut (clips_wav.py: clips.json in/out, snapped to the speech) and laid in:
#                            C3 = lead take t31 + clip (ersatz take dropped); extra clips = after their anchor sentence: einordnung take e<id> + clip.
#                            Everything after moves (mid-rolls, subscribe calls, course lines, LOESUNG, music cues, end screen).
#   CLIP_PLACEHOLDER=1 bash rerun.sh   layout preview: every clip as a SILENT slot of its clips.json length, with its lead / einordnung take.
# segments (make_segments.py; picks up new einordnung lines of clips.json) -> takes (takes.py fetch; a take not voiced yet is reported) -> clip sound
# (clips_wav.py) -> timeline (build_vo.py -> timing.json, slots.json, vo_master.wav, vo_only.wav) -> clip subtitle cues (clips_json.py -> clip_cues.json)
# -> mix to -14 LUFS / <= -1 dBTP (mix.py) -> subtitles (subs.py) -> finals in $W/out. clips.json is the clip agent's file: read here, never written.
# Takes ~3 min. Needs ffmpeg (with rubberband), python3 + numpy + pocketsphinx.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CLIPS="${1:-none}"
W=${F110W:-/tmp/f110/audio}
PY=${PY:-python3}
fetch=0; [ -f "$W/dl/vo-t54.json" ] && [ -f "$W/sfx/shimmer_rings.mp3" ] || fetch=1
while read -r id _; do [ -z "${id:-}" ] || [ -f "$W/music/$id.mp3" ] || fetch=1; done < "$HERE/music_urls.txt"   # every track of music_urls.txt (e.g. M5b added later)
if [ "$fetch" = 1 ]; then bash "$HERE/fetch_work.sh" "$W"; fi
$PY "$HERE/make_segments.py" > /dev/null
$PY "$HERE/takes.py" fetch "$W" || echo "WARNING: a take is not voiced yet (new einordnung line?): run 'python3 takes.py todo', submit via the fal MCP, 'python3 takes.py add id=url', rerun. Until then it is a silent placeholder (timing.json missing_takes)."
need=0; for f in "$W"/dl/vo-*.mp3; do [ -f "${f%.mp3}.json" ] || need=1; done
if [ "$need" = 1 ]; then $PY "$HERE/align_ps.py" "$HERE" "$W/dl"; fi
rm -rf "$W/clipwav"; mkdir -p "$W/clipwav" "$W/out"
if [ "$CLIPS" != none ] && [ -d "$CLIPS" ]; then $PY "$HERE/clips_wav.py" "$W/clipwav" "$CLIPS"; else echo "no clips dir ($CLIPS): C3 ERSATZ take is voiced, extra clips are not inserted"; fi
$PY "$HERE/build_vo.py" "$HERE" "$W" "$W/clipwav"
$PY "$HERE/clips_json.py" "$HERE" "$W/clipwav"
$PY "$HERE/mix.py" "$HERE" "$W"
$PY "$HERE/subs.py" "$HERE" "$W/out"
cp "$W/mix.wav" "$W/mix.m4a" "$W/out/"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a pcm_s16le "$W/out/vo.wav"; ffmpeg -v error -y -i "$W/vo_master.wav" -c:a aac -b:a 192k "$W/out/vo.m4a"
cp "$HERE/timing.json" "$HERE/slots.json" "$HERE/clip_cues.json" "$W/out/"
R="$(cd "$HERE/../../../.." && pwd)"
if [ -f "$R/tools/clip_check.py" ] && [ -f "$HERE/clips.json" ] && ls "$W"/clipwav/*.wav > /dev/null 2>&1; then $PY "$R/tools/clip_check.py" "$HERE/clips.json" "$HERE/timing.json" || echo "WARNING: clip share over the hard limit (regeln/clip-schritt.md)"; fi
echo "done -> $W/out"
