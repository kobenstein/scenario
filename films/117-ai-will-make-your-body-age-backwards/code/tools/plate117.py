#!/usr/bin/env python3
"""Film 117 · the leitbild plate: thumbnail B (f117-b-rewind-2560.png) without its headline.
The headline sits on plain night sky (two boxes at 2560 px). It is refilled by a membrane (Laplace) patch spanned by the
star-free sky around it (min filter + blur), plus grain of the measured strength and a few stars. Output: plate-2560.png and plate-1920.jpg (16:9, 1920x1080).
usage: plate117.py [src.png] [out_dir]"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
SRC = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/scenario/thumbnails/film-117/f117-b-rewind-2560.png'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/f117/plate'
os.makedirs(OUT, exist_ok=True)
img = Image.open(SRC).convert('RGB'); A = np.asarray(img).astype(np.float64); Hh, Ww, _ = A.shape
# the headline area: line 1 is wider than line 2; the button's left tip sits right of line 2 (2560 px coordinates)
BOXES = [(36, 1610, 52, 500), (36, 1302, 480, 866), (1290, 1342, 480, 614)]
ref = np.asarray(img.filter(ImageFilter.MinFilter(11)).filter(ImageFilter.GaussianBlur(8))).astype(np.float64)   # star- and line-free sky
blur = np.asarray(img.filter(ImageFilter.GaussianBlur(2.5))).astype(np.float64)
res = (A - blur)[30:110, 200:1200]; sd = float(np.median(np.abs(res - np.median(res))) * 1.48)
rng = np.random.default_rng(117)
M = np.zeros((Hh, Ww))
for (x0, x1, y0, y1) in BOXES: M[y0:y1, x0:x1] = 1
# membrane fill (Laplace, Dirichlet edges = the sky around the box), solved coarse-to-fine
def solve(f, m, it):
    f = f.copy()
    for _ in range(it):
        avg = .25 * (np.roll(f, 1, 0) + np.roll(f, -1, 0) + np.roll(f, 1, 1) + np.roll(f, -1, 1))
        f = np.where(m[..., None] > .5, avg, f)
    return f
def down(a, k): h, w = a.shape[0] // k, a.shape[1] // k; return a[:h * k, :w * k].reshape(h, k, w, k, *a.shape[2:]).mean((1, 3))
fill = None
for k, it in ((32, 400), (8, 900), (4, 700)):
    r_, m_ = down(ref, k), down(M, k) > .02
    if fill is None: f0 = np.where(m_[..., None], r_[~m_].mean(0), r_)
    else: f0 = np.where(m_[..., None], np.asarray(Image.fromarray(fill.astype(np.float32)[..., 0]).resize((r_.shape[1], r_.shape[0]), Image.BILINEAR))[..., None] * 0 + np.stack([np.asarray(Image.fromarray(fill[..., c].astype(np.float32)).resize((r_.shape[1], r_.shape[0]), Image.BILINEAR)) for c in range(3)], -1), r_)
    fill = solve(f0, m_.astype(float), it)
full = np.stack([np.asarray(Image.fromarray(fill[..., c].astype(np.float32)).resize((Ww, Hh), Image.BILINEAR)) for c in range(3)], -1).astype(np.float64)
Ms = np.asarray(Image.fromarray((M * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(10))).astype(np.float64) / 255
out = A * (1 - Ms[..., None]) + full * Ms[..., None]
M = Ms
yy, xx = np.mgrid[0:Hh, 0:Ww]
n1 = rng.normal(0, 1, (Hh // 2 + 1, Ww // 2 + 1)); n1 = np.kron(n1, np.ones((2, 2)))[:Hh, :Ww]
grain = (0.7 * n1 + 0.5 * rng.normal(0, 1, (Hh, Ww))) * sd
out = out + (grain * M)[..., None] * np.array([1, 1, 1.05])
for _ in range(30):   # a few stars like the ones above the headline
    sx, sy = rng.integers(110, 1500), rng.integers(170, 800)
    if not M[sy, sx]: continue
    r = rng.uniform(1.2, 3.0); b = rng.uniform(.3, .95)
    d = np.hypot(xx[sy - 8:sy + 9, sx - 8:sx + 9] - sx, yy[sy - 8:sy + 9, sx - 8:sx + 9] - sy)
    k = (np.clip(1 - d / r, 0, 1) ** 1.5 * b)[..., None]
    out[sy - 8:sy + 9, sx - 8:sx + 9] += k * (np.array([235, 240, 255]) - out[sy - 8:sy + 9, sx - 8:sx + 9])
o = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
o.save(f'{OUT}/plate-2560.png')
o.resize((1920, 1080), Image.LANCZOS).save(f'{OUT}/plate-1920.jpg', quality=93)
print('grain sd', round(sd, 2), '->', f'{OUT}/plate-1920.jpg')
