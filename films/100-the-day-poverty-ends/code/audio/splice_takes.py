#!/usr/bin/env python3
"""Film 100 · build spliced takes (splices.json) from two ElevenLabs generations of the same take: <dl>/vo-<part id>.mp3 cut at the given
seconds (inside a sentence pause), each part with its own gain, joined with an equal-power crossfade of `xfade` s centred on each cut (the parts
overlap by xfade, so the length is the sum of the parts) -> <dl>/vo-<take>.mp3 (libmp3lame 192k).
The parts are decoded whole (no -ss: an mp3 seek primes the decoder with ~20 ms of zeros). Deterministic: rerun.sh calls it every time and then
re-aligns the spliced takes (align_ps.py <take ids>), so the word times always belong to the spliced audio.
usage: splice_takes.py <audio_dir> <dl_dir>   prints the spliced take ids (for align_ps.py)"""
import json, os, subprocess, sys
import numpy as np
A, DL = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
SP = json.load(open(f'{A}/splices.json')) if os.path.exists(f'{A}/splices.json') else {}
SR = 44100   # ElevenLabs mp3_44100_128 (mono)
dec = lambda f: np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']), np.float32).copy()
done = []
for take, s in SP.items():
    if take.startswith('_'): continue
    h = int(s.get('xfade', .02) * SR) // 2; n = 2 * h; P = s['parts']; out = None
    for k, (pid, a, b, g) in enumerate(P):
        f = f'{DL}/vo-{pid}.mp3'
        if not os.path.exists(f): sys.exit(f'splice {take}: missing {f} (fal_urls.txt line "{pid} <url>")')
        x = dec(f) * np.float32(10 ** (g / 20)); i0 = int(round(a * SR)); i1 = len(x) if b is None else int(round(b * SR))
        lo = i0 - (h if k > 0 else 0); hi = min(len(x), i1 + (h if k < len(P) - 1 else 0))   # h samples of overlap on each inner side of a cut
        seg = x[max(0, lo):hi]
        if out is None: out = seg; continue
        w = np.linspace(0, np.pi / 2, n, dtype=np.float32)
        out = np.concatenate([out[:-n], out[-n:] * np.cos(w) + seg[:n] * np.sin(w), seg[n:]])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'libmp3lame', '-b:a', '192k', f'{DL}/vo-{take}.mp3'],
                   input=out.astype(np.float32).tobytes(), check=True)
    done.append(take); print(f'splice {take}: ' + ' + '.join(f'{pid} {a:.3f}-{"end" if b is None else f"{b:.3f}"} ({g:+.1f} dB)' for pid, a, b, g in P) + f' -> {len(out) / SR:.3f} s', file=sys.stderr)
print(' '.join(done))
