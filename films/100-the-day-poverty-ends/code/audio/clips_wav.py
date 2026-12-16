#!/usr/bin/env python3
"""Film 100 (from Film 95 / 81 / 90 / 79 v2) · cut the clip sound for build_vo.py / mix.py: <clips_dir>/<id>.mp4 (clips_cfg.json 'file', or any <id>*.mp4/.mov/.m4a/.wav)
-> <out_dir>/<id>.wav (48 kHz stereo) + <out_dir>/<id>.json {file, file_in_s, file_out_s} (the picture uses the same trim).
'len' null (default) = the slot takes the clip's own length (build_vo.py moves everything after it). 'len' set = the slot keeps that length: sound from 'in' for exactly 'len' s (padded with silence if the file is shorter), so the real clips replace
the silent placeholders without moving any time. 'len' null: in/out from clips_cfg.json, null = automatic (first voiced 10-ms frame (-40 dBFS) - 0.15 s .. last voiced + 0.25 s).
A missing file is skipped: its slot stays a silent placeholder in build_vo.py. LISTEN to every wav after the first run.
'card': true (C2 on 15.12.2026) = a QUOTE CARD, not footage: skipped here (no wav, no json, so tools/final.sh extracts no frames and the picture shows the card);
build_vo.py fills its slot with the narrator's card take. 'audio_only': true (C2 since 16.12.2026, a podcast) = real sound, no picture: cut like any clip, its json
carries 'audio_only' so tools/final.sh extracts no frames (scenes/clips100.mjs shows the speaker shot). 'af' = an ffmpeg audio filter applied to the cut (C4: notches for the 120 Hz mains hum).
usage: clips_wav.py <out_dir> [clips_dir]"""
import json, os, subprocess, sys
import numpy as np
OUT = sys.argv[1].rstrip('/'); CLIPS = (sys.argv[2] if len(sys.argv) > 2 else os.environ.get('F100CLIPSRC', '/tmp/claude-0/f100/clips')).rstrip('/')
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clips_cfg.json')))
os.makedirs(OUT, exist_ok=True)
for cid, c in CFG.items():
    if not cid.startswith('C'): continue
    if c.get('card'): print(cid, 'quote card (narrator take', c.get('take'), 'in build_vo.py): no clip sound'); continue
    src = f"{CLIPS}/{c['file']}"
    if not os.path.exists(src):   # any file named <id>*.{mp4,mov,m4a,wav,mp3} in the clips dir
        import glob; g = sorted(sum((glob.glob(f"{CLIPS}/{cid}[-_.]*{e}") + glob.glob(f"{CLIPS}/{cid}{e}") + glob.glob(f"{CLIPS}/{cid}s{e}") for e in ('.mp4', '.mov', '.m4a', '.wav', '.mp3')), []))
        if g: src = g[0]; c = {**c, 'file': os.path.basename(src)}
    if not os.path.exists(src): print(cid, 'missing', src, '-> placeholder', '(silent placeholder in build_vo.py)'); continue
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
    db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + 160] ** 2)) for i in range(0, len(x) - 160, 160)]) + 1e-9)
    on = np.nonzero(db > -40)[0]; dur = len(x) / 16000
    a = c['in'] if c.get('in') is not None else max(0.0, on[0] * .01 - .15)
    if c.get('out') is not None: b = c['out']
    elif c.get('cut_pause_after'):
        i = int((a + .15 + c['cut_pause_after']) * 100); q = db < -40
        while i < len(q) - 15 and not q[i:i + 15].all(): i += 1
        b = min(dur, i * .01 + .12)
    else: b = min(dur, (on[-1] + 1) * .01 + .25)
    if c.get('len'):   # fixed slot length: exactly len seconds from 'in' (apad fills a short file with silence)
        a = c.get('in') or 0.0; b = a + c['len']
        if b > dur + .05: print(cid, f'file is {dur:.2f} s, shorter than in + len = {b:.2f} s: padded with silence')
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000', '-af', ','.join(([c['af']] if c.get('af') else []) + ['apad']), '-t', f"{c['len']:.3f}", f'{OUT}/{cid}.wav'])
    else:   # -ss/-to as input options: in/out are times in the source file
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000'] + (['-af', c['af']] if c.get('af') else []) + [f'{OUT}/{cid}.wav'])
    json.dump({'file': c['file'], 'file_in_s': round(a, 3), 'file_out_s': round(b, 3), **({'audio_only': True} if c.get('audio_only') else {})}, open(f'{OUT}/{cid}.json', 'w'))
    print(cid, f'{a:.2f}-{b:.2f} s of {dur:.2f} s ->', round(b - a, 2), 's')
