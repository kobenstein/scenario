#!/usr/bin/env python3
"""Film 111 (from Film 113 / 105 / 102 / 103 / 95 / 81 / 90 / 79 v2) · cut the clip sound for build_vo.py / mix.py: <clips_dir>/<id>.mp4 (clips_cfg.json 'file', or any <id>*.mp4/.mov/.m4a/.wav)
-> <out_dir>/<id>.wav (48 kHz stereo) + <out_dir>/<id>.json {file, file_in_s, file_out_s} (the picture uses the same trim).
Film 111: C4, C5 Jack Clark, C2 Daniel Kokotajlo, C1, C3 Ege Erdil. The cut clips come from branch f111-clips as K1-K5 (film order: K1=C4, K2=C5, K3=C2, K4=C1, K5=C3,
clips_cfg.json 'alias'); a file named <id>* or <alias>* (e.g. K1.mp4, K1_clark.mp4) is found. CHECK the alias order against the f111-clips README before the first real run. Film 95: 'len' null (default) = the slot takes the clip's own length (build_vo.py moves everything after it). 'len' set = the slot keeps that length: sound from 'in' for exactly 'len' s (padded with silence if the file is shorter), so the real clips replace
the silent placeholders without moving any time. 'len' null: in/out from clips_cfg.json, null = automatic (first voiced 10-ms frame (-40 dBFS) - 0.15 s .. last voiced + 0.25 s).
'mute' [[from, to], ...] (seconds of the FILE, film 105 K2: the interviewer's "Mhm" in a pause): that sound is replaced with the clip's own room tone (room_tone()).
A missing file is skipped: its slot stays a silent placeholder in build_vo.py. LISTEN to every wav after the first run.
usage: clips_wav.py <out_dir> [clips_dir]"""
import json, os, re, subprocess, sys
import numpy as np
OUT = sys.argv[1].rstrip('/'); CLIPS = (sys.argv[2] if len(sys.argv) > 2 else os.environ.get('F111CLIPSRC', '/tmp/claude-0/f111/clips')).rstrip('/')
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clips_cfg.json')))
os.makedirs(OUT, exist_ok=True)
SR = 48000
def room_tone(wav, t0, t1, xf=.02, tile=.12, near=1.5):
    """replace t0..t1 (seconds of the cut wav) with the clip's own room tone: the quietest `tile` s within `near` s of the range (outside it), repeated with
    equal-power cross-fades (room tone is noise: the level stays even), faded in and out over xf s on both sides of the range (outside it, so the range itself
    is all room tone). Speech in the chosen piece (less than 20 dB under the clip's loud frames) -> silence instead, with the same fades."""
    y = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', wav, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']), np.float32).reshape(-1, 2).copy()
    i0, i1, k, n, h = int(t0 * SR), int(t1 * SR), int(xf * SR), int(tile * SR), SR // 100
    e = np.mean(y[: len(y) // h * h].reshape(-1, h, 2) ** 2, axis=(1, 2)); fdb = 10 * np.log10(e + 1e-12); m = n // h   # 10-ms frame energies
    lo, hi = max(0, i0 - k - int(near * SR)) // h, min(len(y), i1 + k + int(near * SR)) // h
    cand = [(float(np.mean(e[j:j + m])), j) for j in range(lo, hi - m) if j * h + n <= i0 - k or j * h >= i1 + k]
    lv, j = min(cand) if cand else (1.0, 0); lv = 10 * np.log10(lv + 1e-12); loud = float(np.percentile(fdb, 95))   # no candidate -> silence
    L = i1 - i0 + 2 * k; fill = np.zeros((L, 2), np.float32)
    if lv < loud - 20:
        piece, c = y[j * h: j * h + n].copy(), int(.03 * SR); fill, w = piece.copy(), np.sin(np.linspace(0, np.pi / 2, c))[:, None]
        while len(fill) < L: fill = np.concatenate([fill[:-c], fill[-c:] * w[::-1] + piece[:c] * w, piece[c:]])   # equal-power seam
        fill = fill[:L]
    w = np.sin(np.linspace(0, np.pi / 2, k))[:, None]; a, b = i0 - k, i1 + k
    seg = y[a:b].copy(); out = fill.copy()
    out[:k] = seg[:k] * w[::-1] + fill[:k] * w; out[-k:] = seg[-k:] * w + fill[-k:] * w[::-1]   # in and out over k samples outside the range
    y[a:b] = out
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', wav], input=y.astype(np.float32).tobytes(), check=True)
    return (f'room tone {lv:.1f} dB from {j * h / SR:.2f}-{(j * h + n) / SR:.2f} s (clip loud frames {loud:.1f} dB)' if lv < loud - 20
            else f'SILENCE (no room tone 20 dB under the speech within {near} s: best {lv:.1f} dB, loud {loud:.1f} dB)')
for cid, c in CFG.items():
    if not re.match(r'C\d+[a-z]?$', cid): continue   # C1-C5
    src = f"{CLIPS}/{c['file']}"
    if not os.path.exists(src):   # any file named <id>*.{mp4,mov,m4a,wav,mp3} (or <alias>*, film 111: K1-K5) in the clips dir
        import glob
        for nm in [cid] + ([c['alias']] if c.get('alias') else []):
            g = sorted(sum((glob.glob(f"{CLIPS}/{nm}[-_.]*{e}") + glob.glob(f"{CLIPS}/{nm}{e}") + glob.glob(f"{CLIPS}/{nm}s{e}") for e in ('.mp4', '.mov', '.m4a', '.wav', '.mp3')), []))
            if g: src = g[0]; c = {**c, 'file': os.path.basename(src)}; break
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
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000', '-af', 'apad', '-t', f"{c['len']:.3f}", f'{OUT}/{cid}.wav'])
    else:
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000', f'{OUT}/{cid}.wav'])
    for m0, m1 in c.get('mute') or []:   # file seconds -> seconds of the cut wav
        if a < m0 < m1 < b: print(cid, f'mute {m0:.3f}-{m1:.3f} s of the file:', room_tone(f'{OUT}/{cid}.wav', m0 - a, m1 - a))
        else: print(cid, f'mute {m0}-{m1} s lies outside the cut {a:.2f}-{b:.2f} s: skipped')
    json.dump({'file': c['file'], 'file_in_s': round(a, 3), 'file_out_s': round(b, 3)}, open(f'{OUT}/{cid}.json', 'w'))
    print(cid, f'{a:.2f}-{b:.2f} s of {dur:.2f} s ->', round(b - a, 2), 's')
