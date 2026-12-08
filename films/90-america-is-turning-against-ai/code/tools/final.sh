#!/usr/bin/env bash
# Film 90 · FINAL: real clips in -> master out. One command, re-runnable.
#   tools/final.sh CLIPDIR [OUT.mp4]
#   CLIPDIR = folder with C1s.mp4, C3s.mp4, C4s.mp4, C5s.mp4, C6s.mp4 (short cuts) + clips-kurz.txt
#   clips-kurz.txt, one line per clip:  <file>  <start s in the 60-s source>  <quote in s>  <quote out s>   (in/out inside the SHORT file;
#   separators: blanks, tabs, commas or ';'; lines starting with # ignored; a line with only 2 numbers = in out). A clip without a line = automatic cut.
#   OUT default: /tmp/claude-0/f90/out/f90-master-untertitel.mp4
# Steps: (a) write in/out into audio/clips_cfg.json, rerun audio/rerun.sh CLIPDIR (cut wavs -> timing.json/slots.json with REAL clip lengths -> mix -14 LUFS
#   -> subtitles; overwrites the finals in /mnt/project-files/scenario/film-90-sanders-notstand/audio/), (b) extract the clip frames (30 fps, 1280x720) to
#   $F90CLIPS/<id>/f#####.jpg, delete only the render shards that contain a clip slot (±3 s) or lie behind a timing shift, re-render those from the real
#   frames (tools/shards.sh, REUSE=1: the other shards of the last full render in $WORK are kept), (c) mux mix.m4a + burn subtitles.ass (x264 crf 18, audio copy).
# Env: WORK (shards, default /tmp/claude-0/f90/full) · F90W (audio work dir) · F90CLIPS (frames) · JOBS (parallel renders, 4) · SKIP_AUDIO=1 (reuse the last audio run)
# First time (no shards yet): the whole film is rendered once (~1 h on 4 cores).
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPDIR="${1:?usage: tools/final.sh CLIPDIR [OUT.mp4]}"; OUTF="${2:-/tmp/claude-0/f90/out/f90-master-untertitel.mp4}"
W=${F90W:-/tmp/claude-0/f90}; export WORK=${WORK:-$W/full}; export F90CLIPS=${F90CLIPS:-$W/clips}; export JOBS=${JOBS:-4}
AUD=/mnt/project-files/scenario/film-90-sanders-notstand/audio
mkdir -p "$W/out" "$WORK"; cd "$CODE"
cp "$CODE/audio/timing.json" "$W/timing.prev.json"
# (a) audio
if [ "${SKIP_AUDIO:-0}" != 1 ]; then
  python3 - "$CLIPDIR" <<'PY'
import json, re, sys, os
d = sys.argv[1]; cfgf = os.path.join(os.getcwd(), 'audio', 'clips_cfg.json'); cfg = json.load(open(cfgf)); f = os.path.join(d, 'clips-kurz.txt')
if os.path.exists(f):
    for ln in open(f, encoding='utf-8'):
        if not ln.strip() or ln.lstrip().startswith('#'): continue
        m = re.match(r'\s*"?([^\s,;"]*C(\d)[^\s,;"]*)"?[\s,;]+(.*)$', ln)
        if not m or ('C' + m.group(2)) not in cfg: continue
        nums = [float(x) for x in re.findall(r'(?<![\w.])\d+(?:\.\d+)?', m.group(3))]
        if len(nums) < 2: continue
        cid = 'C' + m.group(2); cfg[cid]['in'], cfg[cid]['out'] = nums[-2], nums[-1]; cfg[cid]['file'] = m.group(1)
        print(cid, 'in/out', nums[-2], nums[-1])
json.dump(cfg, open(cfgf, 'w'), indent=1, ensure_ascii=False)
PY
  bash "$CODE/audio/rerun.sh" "$CLIPDIR"
fi
# (b) frames of the real clips
rm -rf "$F90CLIPS"; mkdir -p "$F90CLIPS"
for id in C1 C3 C4 C5 C6; do
  j="${F90W:-$W/audio}/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no real clip -> placeholder plate"; continue; }
  read -r file a b < <(python3 -c "import json;d=json.load(open('$j'));print(d['file'],d['file_in_s'],d['file_out_s'])")
  src="$CLIPDIR/$file"; [ -f "$src" ] || src=$(ls "$CLIPDIR"/${id}*.mp4 | head -1)
  mkdir -p "$F90CLIPS/$id"
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -vf "fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 2 "$F90CLIPS/$id/f%05d.jpg"
  echo "$id frames: $(ls "$F90CLIPS/$id" | wc -l)"
done
# shards to redo
if ls "$WORK"/s*.mp4 >/dev/null 2>&1; then
  for i in $(node tools/affected.mjs "$W/timing.prev.json" "$CODE/audio/timing.json"); do rm -f "$WORK/s$(printf %03d "$i").mp4"; done
  export REUSE=1
else unset REUSE; fi
tools/shards.sh "$W/out/video-full.mp4"
# (c) mux + burn subtitles (one encode: the picture is re-encoded once with the subs, audio copied)
ASS="$AUD/subtitles.ass"; [ -f "$W/out/subtitles.ass" ] && ASS="$W/out/subtitles.ass"
AUDIO="$W/mix.m4a"; [ -f "$AUDIO" ] || AUDIO="$AUD/mix.m4a"
ffmpeg -v error -y -i "$W/out/video-full.mp4" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart "$OUTF"
echo "master: $OUTF ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF") s)"
