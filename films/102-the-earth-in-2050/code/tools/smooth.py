#!/usr/bin/env python3
"""Smoothness check (Jakob 2026-10-23: "ruckelig"): per-frame mean absolute difference on a 320x180 grayscale copy of a rendered mp4.
usage: tools/smooth.py <video.mp4> [offset_seconds] [max_lines]
Flags frames above 12 (a lurch) and frames > 2.5x their neighbours (a pop); prints the worst seconds and frozen runs (diff < .05 for
>= 0.5 s). offset = film time of the video's first frame. Streams the frames (the whole film at once does not fit in memory)."""
import subprocess, sys
import numpy as np
v, off = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
W, H = 320, 180; fs = W * H
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', v, '-vf', f'scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE, bufsize=fs * 64)
prev = None; d = []
while True:
    b = p.stdout.read(fs)
    if len(b) < fs: break
    f = np.frombuffer(b, np.uint8).astype(np.int16)
    if prev is not None: d.append(float(np.abs(f - prev).mean()))
    prev = f
d = np.array(d)
bad = []
for i in range(len(d)):
    nb = np.r_[d[max(0, i - 2):i], d[i + 1:i + 3]]
    t = round(off + (i + 1) / 30, 2)
    if d[i] > 12: bad.append((t, 'LURCH', round(float(d[i]), 1)))
    elif len(nb) and d[i] > 2.5 * nb.mean() + 1.5: bad.append((t, 'POP', round(float(d[i]), 1)))
print(f'{len(d) + 1} frames, mean diff {d.mean():.2f}, max {d.max():.1f} at {off + (d.argmax() + 1) / 30:.2f} s, flagged {len(bad)}')
for b in bad[:int(sys.argv[3]) if len(sys.argv) > 3 else 60]: print(*b)
runs = []; s = None
for i, x in enumerate(np.r_[d, 1.0]):
    if x < .05:
        if s is None: s = i
    else:
        if s is not None and i - s >= 15: runs.append((round(off + (s + 1) / 30, 2), round(off + (i + 1) / 30, 2)))
        s = None
print('frozen runs (diff < .05 for >= .5 s):', runs[:40])
