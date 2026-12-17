#!/usr/bin/env python3
"""Film 89 V2 · the picture of the interview clips: <CLIPDIR>/<id>.mp4 -> <OUT>/<id>/f00001.jpg … (30 fps, 1920x1080), the SAME trim as the sound
(audio/clips_wav.py writes <F89W>/clipwav/<id>.json {file_in_s, file_out_s}); scenes/clips89.mjs shows frame k at slot start + (k-1)/30.
Per clip in audio/clips_cfg.json:
  crop [x, y, w, h]  the part of the source frame the picture shows (16:9, scaled to 1920x1080 with Lanczos); crop_until s: only for source frames before it
                     (K1: speaker + slide, the book cover and letterbox cropped away; K5: Brynjolfsson's tile of the split screen with the host, until the cut at 3.583 s)
  pic_in s           J-cut: the picture starts pic_in s after the sound (K6: the host is on screen until 3.083 s in the file); frames before it repeat the first
                     frame after it (they only show inside the transition window, clips89.mjs starts the shot at slot start + pic_in)
Each output frame takes the last source frame whose timestamp is <= its time (timestamps from ffprobe, so the picture keeps the file's own sync with the sound).
usage: clipframes.py CLIPDIR OUTDIR [F89W]   (F89W default /home/user/f89build/audio)"""
import glob, json, math, os, subprocess, sys, tempfile
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CLIPS, OUT = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
WORK = (sys.argv[3] if len(sys.argv) > 3 else os.environ.get('F89W', '/home/user/f89build/audio')).rstrip('/')
CFG = json.load(open(os.path.join(HERE, '..', 'audio', 'clips_cfg.json')))
for cid, c in CFG.items():
    if not (cid.startswith('K') and isinstance(c, dict)): continue
    meta = f'{WORK}/clipwav/{cid}.json'
    if not os.path.exists(meta): print(cid, 'no cut sound (clipwav json) -> no frames, the slot keeps its quote card plate'); continue
    m = json.load(open(meta)); src = f"{CLIPS}/{m['file']}"; a, b = m['file_in_s'], m['file_out_s']
    pts = sorted(float(x) for x in subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', src], text=True).replace(',', ' ').split() if x.strip())
    crop, until, pic = c.get('crop'), c.get('crop_until'), float(c.get('pic_in') or 0)
    n_out = math.ceil((b - a) * 30 - 1e-6)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.check_call(['ffmpeg', '-v', 'error', '-i', src, '-an', '-vsync', 'passthrough', '-q:v', '1', f'{tmp}/n%05d.jpg'])
        nat = sorted(glob.glob(f'{tmp}/n*.jpg')); assert len(nat) == len(pts), (cid, len(nat), len(pts))
        d = f'{OUT}/{cid}'; os.makedirs(d, exist_ok=True)
        for f in glob.glob(f'{d}/f*.jpg'): os.remove(f)
        used = {}
        for k in range(1, n_out + 1):
            t = max(a + (k - 1) / 30, a + pic)
            n = max([i for i, p in enumerate(pts) if p <= t + 1e-4] or [0])
            im = Image.open(nat[n]).convert('RGB')
            if crop and (until is None or pts[n] < until): x, y, w, h = crop; im = im.crop((x, y, x + w, y + h))
            if im.size != (1920, 1080): im = im.resize((1920, 1080), Image.LANCZOS)
            im.save(f'{d}/f{k:05d}.jpg', quality=93)
            used[n] = used.get(n, 0) + 1
    print(cid, f'{src} {a:.3f}-{b:.3f} s -> {n_out} frames ({b - a:.2f} s)', f'crop {crop}' + (f' until {until} s' if until else '') if crop else 'full frame',
          f'· picture from +{pic:.2f} s (J-cut)' if pic else '', f'· source frames {min(used)}..{max(used)} (pts {pts[min(used)]:.3f}-{pts[max(used)]:.3f})')
