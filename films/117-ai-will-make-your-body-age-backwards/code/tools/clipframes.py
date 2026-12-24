#!/usr/bin/env python3
"""Film 117 · the clip PICTURE for scenes/clips117.mjs: for every REAL clip slot of the timing file (slots[].placeholder false, with
file / file_in_s / file_out_s written by audio/clips_wav.py, i.e. the same trim as the clip's sound), extract the frames of that trim at
30 fps, scaled to cover 1920x1080 (centre crop), as <OUT>/<id>/f00001.jpg …  The old frames of EVERY slot are removed first, so a slot
that is a placeholder again shows its quote plate.
    python3 -I tools/clipframes.py [CLIPS_DIR] [TIMING] [OUT]
defaults: CLIPS_DIR = films/117-…/clips (next to code/) · TIMING = code/audio/timing.json (bash audio/rerun.sh CLIPS_DIR writes it) ·
OUT = $F117CLIPS or /tmp/claude-0/f117/clipframes (scenes/clips117.mjs reads the same place).
audio/clips_cfg.json 'pic_in' (s, C4): a picture in-point later than the sound's: the frames start at file_in_s + pic_in and the first of
them is held for the first pic_in s (lip sync stays exact after that; the source's own cut in the first frames is never shown)."""
import json, os, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
CLIPS = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(CODE), 'clips')
TIMING = sys.argv[2] if len(sys.argv) > 2 else os.path.join(CODE, 'audio', 'timing.json')
OUT = sys.argv[3] if len(sys.argv) > 3 else os.environ.get('F117CLIPS', '/tmp/claude-0/f117/clipframes')
T = json.load(open(TIMING))
CFG = json.load(open(os.path.join(CODE, 'audio', 'clips_cfg.json')))
TAIL = 36   # frames of picture past the out-point (1.2 s)
os.makedirs(OUT, exist_ok=True)
for s in T.get('slots') or []:
    d = os.path.join(OUT, s['id']); shutil.rmtree(d, ignore_errors=True)
    if s.get('placeholder') or not s.get('file'):
        print(f"{s['id']}: placeholder (no cut in the timing file) -> no frames, the quote plate shows"); continue
    src = os.path.join(CLIPS, (CFG.get(s['id']) or {}).get('pic_file') or s['file'])   # pic_file: same time base, picture runs past the out-point
    if not os.path.exists(src):
        print(f"{s['id']}: MISSING {src} -> no frames, the quote plate shows"); continue
    a, b = float(s['file_in_s']), float(s['file_out_s']); n = round((s['end'] - s['start']) * 30)
    pin = float((CFG.get(s['id']) or {}).get('pic_in') or 0); hold = round(pin * 30)
    os.makedirs(d)
    # TAIL: up to 1.2 s of picture past the sound's out-point (the source runs on), so the footage keeps moving while the clip shot
    # pulls back into the next shot instead of freezing on its last frame (seam 24.12.: 0.3-0.4 s freeze at the C4 / C3 / C14 ends)
    tail = TAIL
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a + hold / 30:.3f}', '-i', src, '-t', f'{b - a - hold / 30 + tail / 30:.3f}', '-an',
                    '-vf', 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1',
                    '-q:v', '3', '-frames:v', str(n - hold + tail), '-start_number', str(hold + 1), os.path.join(d, 'f%05d.jpg')], check=True)
    for k in range(1, hold + 1):   # pic_in: hold the first speaker frame
        shutil.copyfile(os.path.join(d, f'f{hold + 1:05d}.jpg'), os.path.join(d, f'f{k:05d}.jpg'))
    if hold: print(f"{s['id']}: pic_in {pin:.2f} s -> frame {hold + 1} (file {a + hold / 30:.2f} s) held for the first {hold} frames")
    got = len([f for f in os.listdir(d) if f.endswith('.jpg')])
    print(f"{s['id']}: {got} frames ({got / 30:.2f} s; slot {s['end'] - s['start']:.2f} s) from {s['file']} {a:.2f}-{b:.2f} s -> {d}"
          + ('' if n <= got <= n + TAIL + 2 else '  CHECK: fewer frames than the slot'))
