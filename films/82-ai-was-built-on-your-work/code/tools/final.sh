#!/usr/bin/env bash
# Film 82 · FINAL: picture + mix + burned subtitles -> master, then the checks. One command, re-runnable (pattern of film 103's tools/final.sh).
#   tools/final.sh [OUT.mp4]                      default /tmp/claude-0/f82/out/f82-master.mp4
# Inputs: the picture $PIC (default /tmp/claude-0/f82/f82_picture.mp4; rendered with tools/shards.sh when missing or RENDER=1, shards in $WORK)
#   and the audio agent's outputs in $AOUT (default /tmp/claude-0/f82/audio/out): mix.wav, subtitles.ass, timing.json.
# (a) mux mix.wav (AAC 256k, 48 kHz) + burn subtitles.ass (x264 crf 18, one encode of the picture)
# (b) checks: durations picture = audio = timing (±0.1 s) · subtitles burned in (3 speech frames: the band y > 860 differs from the picture in
#     > 800 px) · end card (the end-screen window of the timing is in the master, not black, no subtitle in its band; frames saved to look at)
# Env: PIC, AOUT, WORK, JOBS, RENDER=1. Renders never go into the repo.
set -euo pipefail
CODE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ROOT=/tmp/claude-0/f82; AOUT=${AOUT:-$ROOT/audio/out}; PIC=${PIC:-$ROOT/f82_picture.mp4}; OUTF="${1:-$ROOT/out/f82-master.mp4}"
ASS="$AOUT/subtitles.ass"; AUDIO="$AOUT/mix.wav"; TJ="$AOUT/timing.json"
mkdir -p "$(dirname "$OUTF")"; cd "$CODE"
[ -f "$ASS" ] && [ -f "$AUDIO" ] && [ -f "$TJ" ] || { echo "audio outputs missing in $AOUT (mix.wav, subtitles.ass, timing.json)"; exit 1; }
if [ "${RENDER:-0}" = 1 ] || [ ! -s "$PIC" ]; then WORK=${WORK:-$ROOT/full} JOBS=${JOBS:-4} TIMING="$TJ" tools/shards.sh "$PIC"; fi
# (a) one encode: picture + subtitles, the mix as AAC
ffmpeg -v error -y -i "$PIC" -i "$AUDIO" -map 0:v -map 1:a -vf "ass=$ASS" -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p \
  -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$OUTF"
echo "master: $OUTF ($(du -h "$OUTF" | cut -f1))"
# (b) checks
python3 - "$PIC" "$OUTF" "$AUDIO" "$ASS" "$TJ" "$(dirname "$OUTF")" <<'PY'
import json, re, subprocess, sys
import numpy as np
pic, mst, aud, ass, tj, od = sys.argv[1:7]
T = json.load(open(tj))
def dur(f, sel=None):
    a = ['ffprobe', '-v', 'error'] + (['-select_streams', sel] if sel else []) + ['-show_entries', ('stream' if sel else 'format') + '=duration', '-of', 'csv=p=0', f]
    return float(subprocess.check_output(a).decode().split()[0])
dp, da, dmv, dma, dt = dur(pic, 'v:0'), dur(aud), dur(mst, 'v:0'), dur(mst, 'a:0'), T['duration']
ok_d = abs(dp - da) < .1 and abs(dmv - da) < .1 and abs(dma - da) < .1 and abs(da - dt) < .1
print(f'durations: picture {dp:.2f} s · audio {da:.2f} s · timing {dt:.2f} s · master video {dmv:.2f} s / audio {dma:.2f} s -> {"OK" if ok_d else "MISMATCH"}')
def frame(f, t):
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=1920:1080,format=gray', '-f', 'rawvideo', '-'])
    return np.frombuffer(b, np.uint8).reshape(1080, 1920).astype(float)
def shot(t, name): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', mst, '-frames:v', '1', '-q:v', '3', f'{od}/{name}.jpg'])
# subtitles: 3 cues (early, middle, late), band y > 860 of the master against the picture
ts = lambda s: (lambda h, m, x: int(h) * 3600 + int(m) * 60 + float(x))(*s.split(':'))
cues = [(ts(m[0]), ts(m[1])) for m in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', open(ass, encoding='utf-8').read(), re.M)]
cues = [c for c in cues if c[1] - c[0] > 1.2]
picks = [cues[len(cues) // 20], cues[len(cues) // 2], cues[-3]]
ok_s = True
for i, (a, b) in enumerate(picks):
    t = (a + b) / 2; n = int((np.abs(frame(mst, t)[860:] - frame(pic, t)[860:]) > 60).sum()); shot(t, f'subcheck_{i + 1}')
    print(f'subtitle check t={t:.1f} s: {n} px changed in the band y>860 -> {"BURNED IN" if n > 800 else "MISSING"}'); ok_s &= n > 800
# end card: the end-screen window of the timing
es = T['end_screen']; ok_e = dmv >= es['end'] - .15
for i, t in enumerate([es['start'] + 1, (es['start'] + es['end']) / 2, es['end'] - .4]):
    m, p = frame(mst, t), frame(pic, t); sub = int((np.abs(m[860:] - p[860:]) > 60).sum()); lum = m.mean(); shot(t, f'endcard_{i + 1}')
    good = lum > 15 and sub < 200; ok_e &= good
    print(f'end card t={t:.1f} s: mean luma {lum:.0f}, subtitle px in band {sub} -> {"OK" if good else "CHECK"}')
print(f'end screen {es["start"]:.2f}–{es["end"]:.2f} s ({es["dur"]:.0f} s) inside the master: {"yes" if dmv >= es["end"] - .15 else "NO"}')
for i, m in enumerate(T['midrolls']): print(f'MID-ROLL {i + 1}: {m["studio_time"]} s ({m["studio_tc"]})')
print('ALL CHECKS OK' if ok_d and ok_s and ok_e else 'CHECKS FAILED')
sys.exit(0 if ok_d and ok_s and ok_e else 1)
PY
