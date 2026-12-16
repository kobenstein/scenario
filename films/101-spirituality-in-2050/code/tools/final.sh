#!/usr/bin/env bash
# Film 101 · FINAL: picture (shards) + the finished audio -> master. ONE command, re-runnable (port of film 95's tools/final.sh):
#   tools/final.sh [OUT.mp4]            default /tmp/claude-0/f101/out/f101-master-1080p.mp4 (+ the .srt beside it)
# The AUDIO is finished and owned by audio/ (this script never re-runs it): $F101A/mix.m4a (AAC 48 kHz, = audio/timing.json duration),
#   $F101A/subtitles.ass (Inter 19, outline 1.4, MarginV 20 at PlayRes 384x288: REGELN §14), $F101A/subtitles.srt. F101A default
#   /tmp/claude-0/f101/audio/out.
# Steps: (a) the frames of the 3 real clips (CLIPDIR, default /home/user/f101/clips: C1.mp4 Musk · C2.mp4 Hassabis · C3.mp4 Lennox; trim = the slot's
#   file_in_s..file_out_s in audio/timing.json, the same as the sound) -> $F101CLIPS/<id>/f#####.jpg (scenes/clips101.mjs shows them full frame),
#   (b) render the film in shards (tools/shards.sh; REUSE=1 keeps the shards in $WORK: delete the ones whose frames changed, e.g. with
#   `node tools/affected.mjs` or by hand from the shard table s###.mp4 = frames 800·###…), (c) ONE encode: picture + mix.m4a (stream copy) + burned
#   subtitles (libass, x264 crf 18, yuv420p, faststart), the .srt copied beside it, (d) checks: duration = audio, 1920x1080, 30 fps, subtitles visibly
#   burned in (REGELN §14.4: 3 frames with speech, the band y > 860 differs from the raw picture), clip share (tools/clip_check.py of the repo).
# Env: WORK (shards, /tmp/claude-0/f101/full) · F101A (audio out) · F101CLIPS (clip frames, /tmp/claude-0/f101/clipframes) · CLIPDIR · JOBS (4) · REUSE.
# Full film (691.3 s, 20 739 frames) on 4 cores without GPU: about 40-60 min.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"; REPO="$(cd "$CODE/../../.." && pwd)"
ROOT=/tmp/claude-0/f101; OUTF="${1:-$ROOT/out/f101-master-1080p.mp4}"
export F101A=${F101A:-$ROOT/audio/out}; export WORK=${WORK:-$ROOT/full}; export F101CLIPS=${F101CLIPS:-$ROOT/clipframes}; export JOBS=${JOBS:-4}
CLIPDIR=${CLIPDIR:-/home/user/f101/clips}
mkdir -p "$(dirname "$OUTF")" "$WORK"; cd "$CODE"
AUDIO="$F101A/mix.m4a"; ASS="$F101A/subtitles.ass"; SRT="$F101A/subtitles.srt"
[ -f "$AUDIO" ] && [ -f "$ASS" ] || { echo "no finished audio in $F101A (mix.m4a + subtitles.ass)"; exit 1; }
# (a) clip frames (same in/out as the sound)
for id in C1 C2 C3; do
  read -r file a b < <(python3 -c "import json;s=[c for c in json.load(open('$CODE/audio/timing.json'))['slots'] if c['id']=='$id'][0];print(s['file'],s['file_in_s'],s['file_out_s'])")
  src="$CLIPDIR/$file"; [ -f "$src" ] || { echo "$id: no clip $src -> placeholder plate"; continue; }
  rm -rf "$F101CLIPS/$id"; mkdir -p "$F101CLIPS/$id"
  ffmpeg -v error -y -ss "$a" -t "$(python3 -c "print($b-$a)")" -i "$src" -an -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" -q:v 2 "$F101CLIPS/$id/f%05d.jpg"
  echo "$id frames: $(ls "$F101CLIPS/$id" | wc -l) (slot $(python3 -c "print(round(($b-$a)*30))") frames)"
done
# (b) picture
tools/shards.sh "$ROOT/out/video-full.mp4"
# (c) mux + burn (the picture is encoded once more, with the subtitles; the audio is copied)
ffmpeg -v error -y -i "$ROOT/out/video-full.mp4" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a copy -shortest -movflags +faststart "$OUTF"
[ -f "$SRT" ] && cp "$SRT" "${OUTF%.mp4}.srt" || ffmpeg -v error -y -i "$ASS" "${OUTF%.mp4}.srt"
# (d) checks
rc=0
python3 - "$OUTF" "$AUDIO" <<'PY' || rc=1
import json, subprocess, sys
pr = lambda f, *a: json.loads(subprocess.check_output(['ffprobe', '-v', 'error', *a, '-of', 'json', f]))
m, au = sys.argv[1], sys.argv[2]
v = pr(m, '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate,nb_frames,codec_name,pix_fmt')['streams'][0]
d, da = float(pr(m, '-show_entries', 'format=duration')['format']['duration']), float(pr(au, '-show_entries', 'format=duration')['format']['duration'])
ok = v['width'] == 1920 and v['height'] == 1080 and v['r_frame_rate'] == '30/1' and abs(d - da) < .1
print(f"master {v['width']}x{v['height']} {v['r_frame_rate']} fps {v['codec_name']} {v['pix_fmt']} · {d:.3f} s (audio {da:.3f} s) -> {'OK' if ok else 'CHECK FAILED'}")
sys.exit(0 if ok else 1)
PY
python3 - "$ROOT/out/video-full.mp4" "$OUTF" "$ASS" "$ROOT/out" <<'PY' || rc=1
import re, subprocess, sys
import numpy as np
raw, mst, ass, od = sys.argv[1:5]
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(a), ts(b)) for a, b in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(ass, encoding='utf-8').read(), re.M)]
cues = [c for c in cues if c[1] - c[0] > 1.2]
picks = [cues[len(cues) // 20], cues[len(cues) // 2], cues[-3]]
def band(f, t):
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=1920:1080,format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(b, np.uint8).reshape(1080, 1920)[860:1080].astype(float)
ok = True
for i, (a, b) in enumerate(picks):
    t = (a + b) / 2; n = int((np.abs(band(mst, t) - band(raw, t)) > 60).sum())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mst, '-frames:v', '1', '-q:v', '3', f'{od}/subcheck_{i + 1}.jpg'])
    print(f'subtitle check t={t:.1f}s: {n} px changed in the band y>860 -> {"BURNED IN" if n > 800 else "MISSING"}'); ok &= n > 800
print('SUBTITLES OK (3/3)' if ok else 'SUBTITLES MISSING: do not upload'); sys.exit(0 if ok else 1)
PY
python3 "$REPO/tools/clip_check.py" "$CODE/audio/clips.json" "$CODE/audio/timing.json" || rc=1
python3 -c "import json;T=json.load(open('$CODE/audio/timing.json'));[print('MID-ROLL',i+1,m['studio_time'],m['studio_tc']) for i,m in enumerate(T['midrolls'])];[print('CLIP',c['id'],c['start'],c['end'],'PLACEHOLDER' if c['placeholder'] else 'real') for c in T['slots']]"
echo "master: $OUTF"; exit $rc
