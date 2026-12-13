#!/usr/bin/env bash
# Film 96 · FINAL: real clips in -> master out. One command, re-runnable.
#   tools/final.sh [CLIPDIR] [OUT.mp4]
#   CLIPDIR (default /mnt/project-files/scenario/film-96-money-2050/clips) = C4b*.mp4 C4a*.mp4 C2b*.mp4 C2c*.mp4; in/out per clip in audio/clips_cfg.json
#   OUT default: /tmp/claude-0/f96/out/f96-master-untertitel.mp4
# Steps: (a) audio/rerun.sh CLIPDIR (cut wavs -> timing.json / slots.json with the REAL clip lengths -> mix -14 LUFS -> subtitles; work files in
#   $F96BASE/audio), (b) extract the clip frames (30 fps, 1280x720) to $F96CLIPS/<id>/f#####.jpg (scenes/clips.mjs then draws the real footage
#   instead of the placeholder), delete only the render shards that contain a clip slot (±3 s) or lie behind a timing shift (tools/affected.mjs),
#   re-render those (tools/shards.sh, REUSE=1: the other shards of the last full render in $WORK are kept), (c) mux mix.m4a + burn subtitles.ass.
# Env: F96BASE (/tmp/claude-0/f96) · WORK (shards, $F96BASE/full) · F96CLIPS (frames, $F96BASE/clipframes; never the clip source dir, it is wiped) · JOBS (parallel renders, 4) · SKIP_AUDIO=1
# First time (no shards yet): the whole film is rendered once (~20 400 frames, ~.15-.25 s each: ~20 min on 4 cores).
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPDIR="${1:-/mnt/project-files/scenario/film-96-money-2050/clips}"
BASE=${F96BASE:-/tmp/claude-0/f96}; OUTF="${2:-$BASE/out/f96-master-untertitel.mp4}"
AW="$BASE/audio"; export F87W="$AW"
export WORK=${WORK:-$BASE/full}; export F96CLIPS=${F96CLIPS:-$BASE/clipframes}; export JOBS=${JOBS:-4}
mkdir -p "$BASE/out" "$WORK"; cd "$CODE"
cp "$CODE/audio/timing.json" "$BASE/timing.prev.json"
# (a) audio
[ "${SKIP_AUDIO:-0}" = 1 ] || bash "$CODE/audio/rerun.sh" "$CLIPDIR"
# (b) frames of the real clips
[ "$(realpath -m "$F96CLIPS")" != "$(realpath -m "$CLIPDIR")" ] || { echo "F96CLIPS must not be the clip source dir"; exit 1; }
rm -rf "$F96CLIPS"; mkdir -p "$F96CLIPS"
for id in C4b C4a C2b C2c; do
  j="$AW/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no real clip -> placeholder plate"; continue; }
  read -r file a b ch < <(python3 -c "import json;d=json.load(open('$j'));c=json.load(open('$CODE/audio/clips_cfg.json'))['$id'];print(d['file'],d['file_in_s'],d['file_out_s'],c.get('crop_h') or 0)")
  src="$CLIPDIR/$(basename "$file")"; [ -f "$src" ] || src=$(ls "$CLIPDIR"/${id}*.mp4 | head -1)
  mkdir -p "$F96CLIPS/$id"
  IFS=x read -r vw vh < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$src")
  if [ "$vh" -gt "$vw" ]; then   # vertical source (a Short): top crop_h px (drops its burned-in captions), full plate height, centred on the night colour (a blurred fill showed hair as a black block)
    [ "$ch" -gt 0 ] || ch=$vh
    VF="fps=30,crop=$vw:$ch:0:0,scale=-2:720,pad=1280:720:(ow-iw)/2:0:color=0x0d1538"
  else VF="fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720"; fi
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -filter_complex "$VF" -q:v 2 "$F96CLIPS/$id/f%05d.jpg"
  echo "$id frames: $(ls "$F96CLIPS/$id" | wc -l)"
done
# shards to redo
if ls "$WORK"/s*.mp4 >/dev/null 2>&1; then
  for i in $(node tools/affected.mjs "$BASE/timing.prev.json" "$CODE/audio/timing.json"); do rm -f "$WORK/s$(printf %03d "$i").mp4"; done
  export REUSE=1
else unset REUSE; fi
tools/shards.sh "$BASE/out/video-full.mp4"
# (c) mux + burn subtitles (one encode: the picture is re-encoded once with the subs, audio copied)
ASS="$AW/out/subtitles.ass"; AUDIO="$AW/mix.m4a"
ffmpeg -v error -y -i "$BASE/out/video-full.mp4" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$OUTF"
echo "master: $OUTF ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF") s)"
