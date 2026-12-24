#!/usr/bin/env python3
"""Film 111 · the clip PICTURE for scenes/clips111.mjs: for every REAL clip slot of the timing file (slots[].placeholder false, with
file / file_in_s / file_out_s written by audio/clips_wav.py, i.e. the same trim as the clip's sound), extract the frames of that trim at
30 fps, scaled to cover 1920x1080 (centre crop), as <OUT>/<id>/f00001.jpg …  The old frames of EVERY slot are removed first, so a slot
that is a placeholder again shows its quote plate.
    python3 -I tools/clipframes.py [CLIPS_DIR] [TIMING] [OUT]
defaults: CLIPS_DIR = films/111-2027/clips (next to code/) · TIMING = code/audio/timing.json (bash audio/rerun.sh CLIPS_DIR writes it) ·
OUT = $F111CLIPS or /tmp/claude-0/f111/clipframes (lib/f111_kit.mjs clipShot reads the same place)."""
import json, os, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
CLIPS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(CODE), 'clips')
TIMING = sys.argv[2] if len(sys.argv) > 2 else os.path.join(CODE, 'audio', 'timing.json')
OUT = sys.argv[3] if len(sys.argv) > 3 else os.environ.get('F111CLIPS', '/tmp/claude-0/f111/clipframes')
T = json.load(open(TIMING))
os.makedirs(OUT, exist_ok=True)
for s in T.get('slots') or []:
    d = os.path.join(OUT, s['id']); shutil.rmtree(d, ignore_errors=True)
    if s.get('placeholder') or not s.get('file'):
        print(f"{s['id']}: placeholder (no cut in the timing file) -> no frames, the quote plate shows"); continue
    src = os.path.join(CLIPS, s['file'])
    if not os.path.exists(src):
        print(f"{s['id']}: MISSING {src} -> no frames, the quote plate shows"); continue
    a, b = float(s['file_in_s']), float(s['file_out_s']); n = round((s['end'] - s['start']) * 30)
    os.makedirs(d)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', src, '-t', f'{b - a:.3f}', '-an',
                    '-vf', 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1',
                    '-q:v', '3', '-frames:v', str(n), os.path.join(d, 'f%05d.jpg')], check=True)
    got = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    print(f"{s['id']}: {got} frames ({got / 30:.2f} s; slot {s['end'] - s['start']:.2f} s) from {s['file']} {a:.2f}-{b:.2f} s -> {d}"
          + ('' if abs(got - n) <= 2 else '  CHECK: frame count differs from the slot'))
