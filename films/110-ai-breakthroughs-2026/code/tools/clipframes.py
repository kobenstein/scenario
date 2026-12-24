#!/usr/bin/env python3
"""Film 110 · the clip PICTURE for scenes/clips110.mjs (template: film 105 tools/clipframes.py).
For every REAL clip slot of the timing file (slots[] kind 'clip', placeholder false, with file / file_in_s / file_out_s written by
audio/build_vo.py, i.e. the same trim as the clip's sound) write the frames of that trim at 30 fps to <OUT>/<id>/f00001.jpg …
Frame i (film time slot start + i/30) shows the source frame that is on screen at file time in + (i + .5)/30, picked by the frames'
own timestamps (showinfo), so picture and sound stay in sync whatever the source frame rate (24 / 23.976 / 25 / 29.97 / 30) or the
video stream's start offset. The old frames of EVERY slot are removed first.
Picture per clip from audio/clips_cfg.json:
    crop [x, y, w, h]  that part of the source frame, scaled to 1920x1080 (a speaker's tile in a video call, clip-schritt.md K5)
    card [x, y, w, h]  that part as it is (portrait tile), scaled to 900 px high: clips110.mjs draws it as a framed card on the night ground
    picture 'audio'    no frames: the slot shows the quote card with the speaker's original sound (clips110.mjs)
    nothing            the whole frame, cover-fit 1920x1080
    python3 tools/clipframes.py CLIPS_DIR [TIMING] [OUT]
CLIPS_DIR = the folder given to audio/rerun.sh (files named as clips_cfg 'file') · TIMING = code/audio/timing.json ·
OUT = $F110CLIPS or /tmp/f110/pic/clipframes (scenes/clips110.mjs reads the same place)."""
import json, math, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
if len(sys.argv) < 2: raise SystemExit(__doc__)
CLIPS = sys.argv[1]
TIMING = sys.argv[2] if len(sys.argv) > 2 else os.path.join(CODE, 'audio', 'timing.json')
OUT = sys.argv[3] if len(sys.argv) > 3 else os.environ.get('F110CLIPS', '/tmp/f110/pic/clipframes')
T = json.load(open(TIMING))
CFG = json.load(open(os.path.join(CODE, 'audio', 'clips_cfg.json')))
os.makedirs(OUT, exist_ok=True)


def vf_for(c):
    if c.get('crop'):
        x, y, w, h = c['crop']
        up = 1920 / w   # big upscales (a small tile of a call) get a light sharpen
        sh = ',unsharp=5:5:0.7:5:5:0' if up > 4 else (',unsharp=5:5:0.35:5:5:0' if up > 2 else '')
        return f'crop={w}:{h}:{x}:{y},scale=1920:1080:flags=lanczos{sh},setsar=1'
    if c.get('card'):
        x, y, w, h = c['card']
        return f'crop={w}:{h}:{x}:{y},scale=-2:900:flags=lanczos,setsar=1'
    return 'scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080,setsar=1'


for s in T.get('slots') or []:
    d = os.path.join(OUT, s['id']); shutil.rmtree(d, ignore_errors=True)
    c = CFG.get(s['id'], {})
    if s.get('placeholder') or not s.get('file'):
        print(f"{s['id']}: placeholder (no cut in the timing file) -> no frames, the quote plate shows"); continue
    src = os.path.join(CLIPS, s['file'])
    if not os.path.exists(src):
        print(f"{s['id']}: MISSING {src} -> no frames, the quote plate shows"); continue
    a, b = float(s['file_in_s']), float(s['file_out_s'])
    if c.get('picture') == 'audio':   # no frames; the waveform of the cut for the quote card (90 bars, RMS, peak = 1)
        import numpy as np
        x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-vn', '-ac', '1',
                                                   '-ar', '16000', '-f', 'f32le', '-']), np.float32)
        nb = 90; e = np.array([np.sqrt(np.mean(q.astype(np.float64) ** 2)) if len(q) else 0 for q in np.array_split(x, nb)])
        e = np.clip(e / max(e.max(), 1e-9), 0, 1) ** .7
        os.makedirs(d); json.dump({'dur': round(b - a, 3), 'env': [round(float(v), 3) for v in e]}, open(os.path.join(d, 'wave.json'), 'w'))
        print(f"{s['id']}: picture 'audio' -> no frames (quote card with the original sound); waveform {nb} bars of {s['file']} {a:.3f}-{b:.3f} s -> {d}/wave.json"); continue
    n = int(math.ceil((s['end'] - s['start']) * 30 - 1e-6))
    tmp = tempfile.mkdtemp(prefix=f"cf_{s['id']}_", dir=OUT)
    lo, hi = max(0.0, a - .25), b + .25
    r = subprocess.run(['ffmpeg', '-hide_banner', '-v', 'info', '-y', '-i', src, '-an', '-fps_mode', 'passthrough',
                        '-vf', f"select='between(t,{lo:.3f},{hi:.3f})',showinfo,{vf_for(c)}", '-q:v', '2',
                        os.path.join(tmp, 'n%05d.jpg')], capture_output=True, text=True)
    if r.returncode: raise SystemExit(r.stderr[-2000:])
    pts = [float(m.group(1)) for m in re.finditer(r'\bn:\s*\d+\s+pts:\s*-?\d+\s+pts_time:(-?[\d.]+)', r.stderr)]
    files = sorted(f for f in os.listdir(tmp) if f.endswith('.jpg'))
    if len(pts) != len(files): raise SystemExit(f"{s['id']}: {len(pts)} timestamps but {len(files)} frames")
    os.makedirs(d)
    used = []
    for i in range(n):
        tm = a + (i + .5) / 30
        k = 0
        while k + 1 < len(pts) and pts[k + 1] <= tm + 1e-4: k += 1
        used.append(k)
        os.link(os.path.join(tmp, files[k]), os.path.join(d, f'f{i + 1:05d}.jpg'))
    shutil.rmtree(tmp)
    mode = 'crop ' + str(c['crop']) if c.get('crop') else ('card ' + str(c['card']) if c.get('card') else 'full frame')
    print(f"{s['id']}: {n} frames ({n / 30:.2f} s; slot {s['end'] - s['start']:.3f} s) from {s['file']} {a:.3f}-{b:.3f} s, {mode}; "
          f"source frames {pts[used[0]]:.3f}-{pts[used[-1]]:.3f} s ({len(set(used))} distinct) -> {d}")
