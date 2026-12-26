#!/usr/bin/env python3
"""Flicker check for photosensitive viewers: how often does the picture swing between bright and dark within one second?

  python3 tools/flash.py VIDEO.mp4 [film time of its first frame, default 0] [more videos with their times ...] [--list 12]

Works on an 80 x 45 copy (one tile = 24 px of 1080p): ten minutes of film take well under a minute.
  RULE    never more than 3 flashes in any one second on more than 25 % of the picture (WCAG 2.3.1, ITU-R BT.1702). A flash = two opposite swings; a swing =
          at least 10 % of full brightness away from the last turning point, dark side below 80 %. Measured as relative luminance (light), as the norm says.
          Strictest reading: every tile is counted for itself, so grids, crowds and fast flights that sweep over the picture count as well.
  PULSE   the same swings, but only when a quarter of the picture goes the same way within 5 frames: the picture as a whole flashes. This is the dangerous kind.
  VALUES  the rule on the stored pixel values instead of light. Exaggerates dark pictures; a hint where to look, not a verdict.
Exit code 1 = the rule is broken."""
import subprocess, sys
import numpy as np

GX, GY, FPS, SWING, DARK, LIMIT, AREA, NEAR = 80, 45, 30, .10, .80, 3, .25, 5
code = np.arange(256) / 255.0
LIGHT = np.where(code <= .04045, code / 12.92, ((code + .055) / 1.055) ** 2.4).astype(np.float32)
KEY = np.array([.2126, .7152, .0722], np.float32)


def tiles(path):
    """Tile averages of all frames, once as relative luminance and once as stored brightness (0..1), shape (frames, tiles)."""
    k = 4   # read 4 x 4 samples per tile, so that light is averaged and not code values
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf', f'fps={FPS},scale={GX * k}:{GY * k}:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE)
    size, light, value = GX * GY * k * k * 3, [], []
    while True:
        raw = p.stdout.read(size)
        if len(raw) < size:
            break
        px = np.frombuffer(raw, np.uint8).reshape(GY, k, GX, k, 3)
        light.append((LIGHT[px] @ KEY).mean((1, 3)).ravel()); value.append((px.astype(np.float32) @ KEY).mean((1, 3)).ravel() / 255)
    return np.array(light), np.array(value)


def swings(v):
    """+1 / -1 in the frame in which a tile has moved up / down by SWING since its last turning point."""
    hi, lo, way, out = v[0].copy(), v[0].copy(), np.zeros(v.shape[1], np.int8), np.zeros(v.shape, np.int8)
    for i, x in enumerate(v):
        hi, lo = np.maximum(hi, x), np.minimum(lo, x)
        down = (way >= 0) & (hi - x >= SWING) & (x < DARK)
        up = (way <= 0) & (x - lo >= SWING) & (lo < DARK) & ~down
        way[down], way[up] = -1, 1
        for m in (down, up):
            hi[m], lo[m] = x[m], x[m]
        out[i][up], out[i][down] = 1, -1
    return out


def last(q, n):
    """Sum over the last n frames."""
    s = np.cumsum(np.concatenate([np.zeros((1,) + q.shape[1:], np.int32), q.astype(np.int32)]), 0)
    return s[1:] - s[np.maximum(0, np.arange(1, len(q) + 1) - n)]


def pulses(q):
    """Flashes per second of the picture as a whole: a quarter of it (net) goes up, then a quarter goes down, and so on."""
    net = last(q.mean(1)[:, None] * 1e6, NEAR)[:, 0] / 1e6; way, at = 0, []
    for i, x in enumerate(net):
        if abs(x) >= AREA and np.sign(x) != way:
            way = np.sign(x); at.append(i)
    at = np.array(at or [-FPS]); return np.array([((at > i - FPS) & (at <= i)).sum() / 2 for i in range(len(q))])


def clock(t):
    return f'{int(t // 60)}:{t % 60:05.2f}'


def main():
    a = sys.argv[1:]; top = 12
    if '--list' in a:
        i = a.index('--list'); top = int(a[i + 1]); del a[i:i + 2]
    jobs, bad = [], False
    for x in a:
        if x.replace('.', '', 1).isdigit() and jobs:
            jobs[-1][1] = float(x)
        else:
            jobs.append([x, 0.0])
    for path, start in jobs:
        light, value = tiles(path); n = len(light); at = lambda i: clock(start + max(0, i) / FPS); q = swings(light)
        share = (last(np.abs(q), FPS) / 2 > LIMIT).mean(1); w = int(share.argmax()); over = share[w] > AREA; bad |= bool(over)
        p = pulses(q); wp = int(p.argmax()); sv = (last(np.abs(swings(value)), FPS) / 2 > LIMIT).mean(1); wv = int(sv.argmax())
        print(f'{path}  {clock(start)}-{clock(start + n / FPS)}  {n} frames')
        print(f'  RULE   at most {share[w] * 100:.1f} % of the picture above {LIMIT} flashes/s (second up to {at(w)})  ' + ('OVER THE LIMIT' if over else 'ok'))
        print(f'  PULSE  the whole picture: at most {p[wp]:.1f} flashes/s (second up to {at(wp)})  ' + ('OVER THE LIMIT' if p[wp] > LIMIT else 'ok'))
        print(f'  VALUES at most {sv[wv] * 100:.1f} % (second up to {at(wv)})')
        runs, i = [], 0
        while i < n:                                        # busy stretches: more than 10 % of the picture above the limit
            if share[i] > .10:
                j = i
                while j + 1 < n and share[j + 1] > .10:
                    j += 1
                runs.append((share[i:j + 1].max(), i, j)); i = j
            i += 1
        for m, i, j in sorted(runs, reverse=True)[:top]:
            print(f'     {at(i - FPS)}-{at(j)}: up to {m * 100:.1f} %, whole picture {p[i:j + 1].max():.1f} flashes/s')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
