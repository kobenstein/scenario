#!/usr/bin/env python3
"""Per-second motion of a render (Film 97): the same measure as tools/calm.py (ffmpeg scdet mafd, bottom 170 px of 1080 cut off for the
burned subtitles, scaled to 1280x720), printed as one median per second, plus the whole-file median.

  python3 tools/mafd_sec.py VIDEO.mp4 [OFFSET_S]      OFFSET_S = film time of the video's first frame (default 0)

Why: this engine refreshes the film grain every third frame, so every third frame measures mafd ~1.25 even in a still picture. The
whole-file median of calm.py therefore reads the 75th percentile of the real motion. The per-second medians (two of three frames carry
no grain change) show the real motion: calm explainer holds sit at 0.08-0.4, carriers (portal, pull, reveal) at 1-4. Look for long runs
below ~0.1 (a hold that may read as a slide: give it a slow push) and for seconds above ~2 outside your carriers (something lurches)."""
import re, subprocess, sys, statistics as st

def main():
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    path, off = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
    vf = 'crop=iw:ih*0.84259:0:0,scale=1280:720,scdet=threshold=5,metadata=mode=print:file=-'
    p = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-an', '-vf', vf, '-f', 'null', '-'], capture_output=True, text=True)
    t, m, cur = [], [], None
    for line in p.stdout.splitlines():
        a = re.match(r'frame:\s*(\d+)\s+pts:\s*\S+\s+pts_time:(\S+)', line)
        if a: cur = float(a.group(2)); continue
        b = re.match(r'lavfi\.scd\.mafd=(\S+)', line)
        if b and cur is not None: t.append(cur); m.append(float(b.group(1)))
    if len(m) < 2: raise SystemExit(f'no frames read from {path}: {p.stderr[-400:]}')
    secs = {}
    for ti, mi in zip(t[1:], m[1:]): secs.setdefault(int(ti + off), []).append(mi)
    row = [f'{s:4d}:{st.median(v):5.2f}' for s, v in sorted(secs.items())]
    for i in range(0, len(row), 10): print('  '.join(row[i:i + 10]))
    allm = m[1:]
    print('median', round(st.median(allm), 3), '· share > 0.43', round(sum(1 for x in allm if x > .43) / len(allm), 3))

if __name__ == '__main__':
    main()
