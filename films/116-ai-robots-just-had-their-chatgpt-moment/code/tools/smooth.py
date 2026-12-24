#!/usr/bin/env python3
"""Smoothness check (Jakob 2026-10-23: "ruckelig"): per-frame mean absolute difference on a 320x180 grayscale copy of a rendered mp4.
usage: tools/smooth.py <video.mp4> [offset_seconds] [max_lines] [--from S] [--to S] [--npy diffs.npy]
Flags frames above 12 (a lurch) and frames > 2.5x their neighbours (a pop); prints the worst seconds. offset = film time of the video's first frame.
Streams the frames (one 320x180 frame in memory at a time), so the whole 17-min film runs in one pass (the old version held every frame
in RAM and ran out of memory above ~200 s). --from/--to cut a window (film seconds); --npy writes the per-frame diffs for later review."""
import subprocess, sys
import numpy as np
args = sys.argv[1:]
opt = lambda k: (args[args.index(k) + 1] if k in args else None)
a, b, npy = opt('--from'), opt('--to'), opt('--npy')
pos = [x for i, x in enumerate(args) if not x.startswith('--') and (i == 0 or not args[i - 1].startswith('--'))]
v, off = pos[0], float(pos[1]) if len(pos) > 1 else 0.0
nmax = int(pos[2]) if len(pos) > 2 else 60
pre = []
if a is not None: pre += ['-ss', a]
if b is not None: pre += ['-t', str(float(b) - float(a or 0))]
if a is not None: off += float(a)
p = subprocess.Popen(['ffmpeg', '-v', 'error', *pre, '-i', v, '-vf', 'scale=320:180,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
N = 320 * 180
prev, d = None, []
while True:
    buf = p.stdout.read(N)
    if len(buf) < N: break
    cur = np.frombuffer(buf, np.uint8).astype(np.int16)
    if prev is not None: d.append(float(np.abs(cur - prev).mean()))
    prev = cur
p.wait()
d = np.array(d, np.float32)
if npy: np.save(npy, d)
bad = []
for i in range(len(d)):
    nb = np.r_[d[max(0, i - 2):i], d[i + 1:i + 3]]
    t = round(off + (i + 1) / 30, 2)
    if d[i] > 12: bad.append((t, 'LURCH', round(float(d[i]), 1)))
    elif len(nb) and d[i] > 2.5 * nb.mean() + 1.5: bad.append((t, 'POP', round(float(d[i]), 1)))
print(f'{len(d) + 1} frames, mean diff {d.mean():.2f}, max {d.max():.1f} at {off + (d.argmax() + 1) / 30:.2f} s, flagged {len(bad)}')
for x in bad[:nmax]: print(*x)
