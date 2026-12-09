#!/usr/bin/env bash
# Film 81 · FINAL: real clips in -> master out. ONE command, re-runnable:
#   tools/final.sh CLIPDIR [OUT.mp4]
#   CLIPDIR = folder with C1.mp4 (Chandar) · C2.mp4 (McDermott) · C5.mp4 (Garman), 1080p30, already cut to the slot
#             (C1 11.93 s, C2 11.93 s, C5 11.17 s; audio/clips_cfg.json 'len': a longer file is trimmed from 0, a shorter one padded, NO time moves).
#   CLIPDIR = none -> placeholder master (no clip frames, the last audio run is reused, nothing is re-rendered that already exists).
#   OUT default: /tmp/claude-0/f81/out/f81-master.mp4 (with clips) · /tmp/claude-0/f81/out/f81-master-placeholder.mp4 (none)
# Steps: (a) bash audio/rerun.sh CLIPDIR (clip sound cut to the slot -> timing.json/slots.json -> mix -14 LUFS -> subtitles incl. the clip cues;
#   copies the finals to /mnt/project-files/scenario/film-81-job-apocalypse/audio/), (b) the clip frames (30 fps, 1280x720, same trim as the sound)
#   -> $F81CLIPS/<id>/f#####.jpg (scenes/clips.mjs shows them instead of the placeholder), (c) only the render shards that touch a clip slot (±3 s)
#   or lie behind a timing shift (tools/affected.mjs) are deleted and re-rendered; the other shards of the last full render in $WORK are reused,
#   (d) mux mix.wav (AAC) + burn subtitles.ass (REGELN §14.4; x264 crf 18, audio copy) + check: 3 frames with speech, subtitle band y > 860 must hold text.
# Env: WORK (shards, default /tmp/claude-0/f81/full) · F81W (audio work dir, default /tmp/claude-0/f81/audio) · F81CLIPS (frames, default
#   /tmp/claude-0/f81/clips) · JOBS (parallel renders, 4) · SKIP_AUDIO=1 (reuse the last audio run in $F81W/out)
# First time (no shards in WORK): the whole film is rendered once (~35 min on 4 cores).
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIPDIR="${1:?usage: tools/final.sh CLIPDIR|none [OUT.mp4]}"
ROOT=/tmp/claude-0/f81; export F81W=${F81W:-$ROOT/audio}; export WORK=${WORK:-$ROOT/full}; export F81CLIPS=${F81CLIPS:-$ROOT/clips}; export JOBS=${JOBS:-4}
if [ "$CLIPDIR" = none ]; then OUTF="${2:-$ROOT/out/f81-master-placeholder.mp4}"; SKIP_AUDIO=1; else OUTF="${2:-$ROOT/out/f81-master.mp4}"; fi
mkdir -p "$ROOT/out" "$WORK"; cd "$CODE"
# the frames folder is wiped below: if the clips sit in it (e.g. /tmp/claude-0/f81/clips/C1.mp4), move them to a safe source folder first
if [ "$CLIPDIR" != none ] && [ "$(realpath -m "$CLIPDIR")" = "$(realpath -m "$F81CLIPS")" ]; then
  mkdir -p "$ROOT/clipsrc"; cp "$CLIPDIR"/C*.mp4 "$ROOT/clipsrc/"; CLIPDIR="$ROOT/clipsrc"; echo "clips copied to $CLIPDIR (the frames folder is rebuilt)"; fi
cp "$CODE/audio/timing.json" "$ROOT/timing.prev.json"
# (a) audio
if [ "${SKIP_AUDIO:-0}" != 1 ]; then
  [ -d "$CLIPDIR" ] || { echo "no clip dir $CLIPDIR"; exit 1; }
  bash "$CODE/audio/rerun.sh" "$CLIPDIR"
fi
# (b) frames of the real clips (same in/out as the sound: $F81W/clipwav/<id>.json)
rm -rf "$F81CLIPS"; mkdir -p "$F81CLIPS"; got=0
for id in C1 C2 C5; do
  [ "$CLIPDIR" != none ] || break
  j="$F81W/clipwav/$id.json"; [ -f "$j" ] || { echo "$id: no real clip -> placeholder plate"; continue; }
  read -r file a b < <(python3 -c "import json;d=json.load(open('$j'));print(d['file'],d['file_in_s'],d['file_out_s'])")
  src="$CLIPDIR/$file"; [ -f "$src" ] || src=$(ls "$CLIPDIR"/${id}*.mp4 | head -1)
  mkdir -p "$F81CLIPS/$id"
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -vf "fps=30,scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 2 "$F81CLIPS/$id/f%05d.jpg"
  echo "$id frames: $(ls "$F81CLIPS/$id" | wc -l)"; got=1
done
# (c) re-render only what changed
if ls "$WORK"/s*.mp4 >/dev/null 2>&1; then
  if [ $got = 1 ] || ! cmp -s "$ROOT/timing.prev.json" "$CODE/audio/timing.json"; then
    for i in $(node tools/affected.mjs "$ROOT/timing.prev.json" "$CODE/audio/timing.json"); do rm -f "$WORK/s$(printf %03d "$i").mp4"; done
  fi
  export REUSE=1
else unset REUSE; fi
tools/shards.sh "$ROOT/out/video-full.mp4"
# (d) mux + burn subtitles (one encode: the picture is re-encoded once with the subs, audio copied)
# audio: the -14 LUFS mix.wav of the audio run (encoded once to AAC 256k); fallback the m4a on the project mount
ASS="$F81W/out/subtitles.ass"; AUDIO="$F81W/out/mix.wav"; AC=(-c:a aac -b:a 256k -ar 48000)
if [ ! -f "$AUDIO" ]; then AUDIO="$ROOT/out/mix.m4a"; AC=(-c:a copy); timeout 300 cp /mnt/project-files/scenario/film-81-job-apocalypse/audio/mix.m4a "$AUDIO"; fi
[ -f "$ASS" ] || { ASS="$ROOT/out/subtitles.ass"; timeout 60 cp /mnt/project-files/scenario/film-81-job-apocalypse/audio/subtitles.ass "$ASS"; }
ffmpeg -v error -y -i "$ROOT/out/video-full.mp4" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p "${AC[@]}" -shortest -movflags +faststart "$OUTF"
echo "master: $OUTF ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTF") s)"
# REGELN §14.4 hard check: 3 frames with running speech must show burned-in subtitles in the band y > 860 (compared with the unsubtitled render)
python3 - "$ROOT/out/video-full.mp4" "$OUTF" "$ASS" "$ROOT/out" <<'PY'
import re, subprocess, sys
import numpy as np
raw, mst, ass, od = sys.argv[1:5]
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(m[0]), ts(m[1])) for m in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(ass, encoding='utf-8').read(), re.M)]
cues = [c for c in cues if c[1] - c[0] > 1.2]; picks = [cues[len(cues) // 20], cues[len(cues) // 2], cues[-3]]
def band(f, t):
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=1920:1080,format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(b, np.uint8).reshape(1080, 1920)[860:1080].astype(float)
ok = True
for i, (a, b) in enumerate(picks):
    t = (a + b) / 2; d = np.abs(band(mst, t) - band(raw, t)); n = int((d > 60).sum())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mst, '-frames:v', '1', '-q:v', '3', f'{od}/subcheck_{i + 1}.jpg'])
    print(f'subtitle check t={t:.1f}s: {n} px changed in the band y>860 -> {"BURNED IN" if n > 800 else "MISSING"}'); ok &= n > 800
print('SUBTITLES OK (3/3)' if ok else 'SUBTITLES MISSING: do not upload'); sys.exit(0 if ok else 1)
PY
