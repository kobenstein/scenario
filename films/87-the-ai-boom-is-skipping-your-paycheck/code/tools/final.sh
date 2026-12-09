#!/usr/bin/env bash
# Film 87 · FINAL: real clips in -> master out. One command, re-runnable.
#   tools/final.sh [CLIPDIR] [OUT.mp4]
#   CLIPDIR (default /mnt/project-files/scenario/film-87-k-shaped/clips) = C1*.mp4 C3*.mp4 C2*.mp4 C5*.mp4; in/out per clip in audio/clips_cfg.json
#   OUT default: /tmp/claude-0/f87/out/f87-master-untertitel.mp4
# Steps: (a) audio/rerun.sh CLIPDIR (cut wavs -> timing.json / slots.json with the REAL clip lengths -> mix -14 LUFS -> subtitles; work files in
#   $F87BASE/audio), (b) extract the clip frames (30 fps, 1280x720) to $F87CLIPS/<id>/f#####.jpg (scenes/clips.mjs then draws the real footage
#   instead of the placeholder), delete only the render shards that contain a clip slot (±3 s) or lie behind a timing shift (tools/affected.mjs),
#   re-render those (tools/shards.sh, REUSE=1: the other shards of the last full render in $WORK are kept), (c) mux mix.m4a + burn subtitles.ass.
# Env: F87BASE (/tmp/claude-0/f87) · WORK (shards, $F87BASE/full) · F87CLIPS (frames, $F87BASE/clipframes; never the clip source dir, it is wiped) · JOBS (parallel renders, 4) · SKIP_AUDIO=1
# First time (no shards yet): the whole film is rendered once (~20 400 frames, ~.15-.25 s each: ~20 min on 4 cores).
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPDIR="${1:-/mnt/project-files/scenario/film-87-k-shaped/clips}"
BASE=${F87BASE:-/tmp/claude-0/f87}; OUTF="${2:-$BASE/out/f87-master-untertitel.mp4}"
AW="$BASE/audio"; export F87W="$AW"
export WORK=${WORK:-$BASE/full}; export F87CLIPS=${F87CLIPS:-$BASE/clipframes}; export JOBS=${JOBS:-4}
mkdir -p "$BASE/out" "$WORK"; cd "$CODE"
cp "$CODE/audio/timing.json" "$BASE/timing.prev.json"
# (a) audio
[ "${SKIP_AUDIO:-0}" = 1 ] || bash "$CODE/audio/rerun.sh" "$CLIPDIR"
# (b) frames of the real clips
[ "$(realpath -m "$F87CLIPS")" != "$(realpath -m "$CLIPDIR")" ] || { echo "F87CLIPS must not be the clip source dir"; exit 1; }
rm -rf "$F87CLIPS"; mkdir -p "$F87CLIPS"
for id in C1 C3 C2 C5; do
  j="$AW/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no real clip -> placeholder plate"; continue; }
  read -r file a b ch < <(python3 -c "import json;d=json.load(open('$j'));c=json.load(open('$CODE/audio/clips_cfg.json'))['$id'];print(d['file'],d['file_in_s'],d['file_out_s'],c.get('crop_h') or 0)")
  src="$CLIPDIR/$(basename "$file")"; [ -f "$src" ] || src=$(ls "$CLIPDIR"/${id}*.mp4 | head -1)
  mkdir -p "$F87CLIPS/$id"
  IFS=x read -r vw vh < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$src")
  if [ "$vh" -gt "$vw" ]; then   # vertical source (a Short): top crop_h px (drops its burned-in captions), full plate height, centred on the night colour (a blurred fill showed hair as a black block)
    [ "$ch" -gt 0 ] || ch=$vh
    VF="fps=30,crop=$vw:$ch:0:0,scale=-2:720,pad=1280:720:(ow-iw)/2:0:color=0x0d1538"
  else VF="fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720"; fi
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -filter_complex "$VF" -q:v 2 "$F87CLIPS/$id/f%05d.jpg"
  echo "$id frames: $(ls "$F87CLIPS/$id" | wc -l)"
done
# C1 (NY Fed Short): the source opens with ~3 s of the Fed's own B-roll (a web page "Your Pay Stub Is Ready to View"), frames 1-91 of the
# cut; Rachel Schuh is on camera from frame 92. Fill the B-roll frames with her on-camera frames (92 on) so the plate shows only her (Jakob 9.12.).
if [ -d "$F87CLIPS/C1" ]; then
  python3 - "$F87CLIPS/C1" <<'PY'
import sys, shutil, os
d = sys.argv[1]; FIRST_FACE = 92; n = len([f for f in os.listdir(d) if f.endswith('.jpg')])
for i in range(1, FIRST_FACE):
    src = FIRST_FACE + (i - 1) % (n - FIRST_FACE + 1)
    shutil.copyfile(f"{d}/f{src:05d}.jpg", f"{d}/f{i:05d}.jpg")
print("C1: B-roll frames 1-91 replaced by on-camera frames")
PY
fi
# C2 (NY Fed Short): the first 69 frames are stock B-roll of a shopper who is NOT Rajashri Chakrabarti (the lower third names her); hold the
# Fed's own spending chart (frame 70, the first frame of the chart) over them instead (9.12.).
if [ -d "$F87CLIPS/C2" ]; then for i in $(seq 1 69); do cp "$F87CLIPS/C2/f00070.jpg" "$F87CLIPS/C2/f$(printf %05d $i).jpg"; done; echo "C2: stock shopper frames 1-69 replaced by the chart"; fi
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
