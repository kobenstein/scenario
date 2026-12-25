#!/usr/bin/env python3
"""Film 101 'Spirituality in 2050 If We Get AI Right' · mix (template: Film 95 mix.py, anchored on phrases of timing.json).
vo_master.wav (VO + the interview clips C1/C2/C3 in their slots; music ducks a further 8 dB under a clip) + music (Lyria 3.5, music/cues.json: M0..M5 = hook (Sunday kitchen) ·
today + the clock · the machine is already here · solution + ways 1-2 · ways 3-4 + price (wide, starry) · stages + hilltop + end screen (hopeful); vocals stem removed with
fal-ai/demucs (strip_vocals.py), each leveled flat, cross-faded at the seams) + bed and accents of sound_plan.json (sfx-bibliothek + one generated spoon, sfx/).
The VO is always on top: music and beds duck under the voice (voice envelope of vo_only.wav, attack .12 s, release .6 s); accents only in the gaps between sentences.
End: M5 and the night bed run on over the 15 s end screen and fade out at the very end. Then gain + fast limiter to -14.0 LUFS integrated, true peak <= -1 dBTP;
the AAC stays <= -1 dBTP after decoding too. Stems at the final gain: <wav_dir>/stems/dialog.wav (VO + clips, through the same limiter), music.wav (ducked music), sfx.wav (beds + accents);
dialog + music + sfx = the mix up to the limiting. The limiters compensate their lookahead (latency=true), so mix and stems sit sample-exact on timing.json.
usage: mix.py <audio_dir (timing.json, sound_plan.json, music/cues.json)> <wav_dir (vo_master.wav, vo_only.wav, music/M*.mp3, sfx/)>  -> <wav_dir>/mix.wav, mix.m4a, stems/"""
import json, re, subprocess, sys
import numpy as np
A, D = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
SR = 48000
T = json.load(open(A + 'timing.json')); N = int(T['duration'] * SR)
PLAN = json.load(open(A + 'sound_plan.json')); CUES = json.load(open(A + 'music/cues.json'))
WORDS = T['words']; END_SCREEN = T['end_screen']['start']
tok = lambda w: re.sub(r"[.,!?\":;]", '', w.lower())
def find(ph, after=0.0):
    """(start, end) of the first occurrence of the phrase at or after `after` seconds (words start-with match, like tools/shots79.py)"""
    q = [tok(x) for x in ph.split()]
    for i in range(len(WORDS) - len(q) + 1):
        if WORDS[i]['s'] < after: continue
        if all(tok(WORDS[i + j]['w']).startswith(q[j]) for j in range(len(q))): return WORDS[i]['s'], WORDS[i + len(q) - 1]['e']
    raise SystemExit('phrase not found: ' + ph)
def load(f, af=None):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f] + (['-af', af] if af else []) + ['-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
db = lambda v: 10 ** (v / 20)
vo, vonly = load(D + 'vo_master.wav')[:N], load(D + 'vo_only.wav')[:N]
vo = np.pad(vo, ((0, N - len(vo)), (0, 0))); vonly = np.pad(vonly, ((0, N - len(vonly)), (0, 0)))
hop = SR // 100; e = np.sqrt(np.mean(vonly[: len(vonly) // hop * hop].reshape(-1, hop, 2) ** 2, axis=(1, 2)))
speak = (20 * np.log10(e + 1e-9) > -38).astype(float)
for s in T['slots']: speak[int(s['start'] * 100): int(s['end'] * 100)] = 1   # the clips are speech too
sm = np.zeros_like(speak); a_up, a_dn = 1 - np.exp(-1 / 12), 1 - np.exp(-1 / 60); v = 0.0
for i, x in enumerate(speak): v += (x - v) * (a_up if x > v else a_dn); sm[i] = v
clip = np.zeros_like(speak)
for s in T['slots']: clip[int((s['start'] - .3) * 100): int((s['end'] + .3) * 100)] = 1
clip = np.convolve(clip, np.ones(40) / 40, 'same')
env = lambda x: np.interp(np.arange(N) / SR, np.arange(len(x)) / 100, x)[:, None]
SPEAK, CLIP = env(sm), env(clip)
mk = np.repeat(speak, hop) > 0; vrms = float(np.sqrt(np.mean(vonly[:len(mk)][mk] ** 2)))   # the voice's level while it speaks
def lvl(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
DUCK = lambda sl: (db(-7) ** SPEAK[sl]) * (db(-8) ** CLIP[sl])
# ---------------------------------------------------------------- mutes (music + beds only; sound_plan 'mutes', none in film 101)
MUTE = np.ones((N, 1))
for m in PLAN.get('mutes', []):
    t0 = find(m['word'], m.get('after', 0))[0] + m.get('dt', 0); i0 = int(t0 * SR); i1 = int((t0 + m['hold']) * SR); k = int(m['fade_in'] * SR)
    MUTE[i0:i1] = 0; MUTE[i1:i1 + k, 0] = np.minimum(MUTE[i1:i1 + k, 0], np.linspace(0, 1, k)[: len(MUTE[i1:i1 + k])] ** 2)
    k0 = int(.08 * SR); MUTE[i0 - k0:i0, 0] = np.minimum(MUTE[i0 - k0:i0, 0], np.linspace(1, 0, k0))
def flat(x, target_db=-12, win=2.5, lo=-10, hi=10):
    """level a music track: slow gain riding toward one level (the tracks swell and fall by up to 30 dB inside), then peak guard"""
    p = np.mean(x ** 2, axis=1); h = SR // 50; q = np.add.reduceat(p, np.arange(0, len(p), h)) / h
    k = max(1, int(win * 50)); r = np.sqrt(np.convolve(q, np.ones(k) / k, 'same') + 1e-12)
    tgt = np.median(r[r > 10 ** (-60 / 20)]) if np.any(r > 10 ** (-60 / 20)) else 1.0
    g = np.clip(tgt / r, db(lo), db(hi)); g = np.convolve(g, np.ones(k) / k, 'same')
    g = np.interp(np.arange(len(x)) / SR, np.arange(len(g)) * h / SR, g)[:, None]
    y = x * g; y *= vrms * db(target_db) / lvl(y)
    return y
# ---------------------------------------------------------------- music: one track per chapter block (music/cues.json), cross-faded at the seams
starts = []
for c in CUES:
    t0 = c['from'] if 'from' in c else find(c['from_word'], c.get('after', 0))[0] + c.get('dt', 0)
    starts.append(max(0.0, t0))
music = np.zeros((N, 2), np.float32)
for i, c in enumerate(CUES):
    # film 101: 'stretch' = slower by that factor, pitch kept (ffmpeg rubberband; 2-5 %, so a track reaches its chapter end without a loop);
    # 'splice' = [[at, to], ...] music edit in the track's own seconds: at `at` cross-fade (4 s, equal power) to `to` and play on from there
    # (repeats an in-key passage; the pair was picked by chroma + band-energy similarity of the two 4-s windows, see README)
    af = f"rubberband=tempo={1 / c['stretch']:.6f}:pitchq=quality:channels=together" if c.get('stretch') else None
    x = load(D + f"music/{c['f']}.mp3", af)
    for at, to in c.get('splice', []):
        k = 4 * SR; a, b = int(at * SR), int(to * SR); th = np.linspace(0, np.pi / 2, k)[:, None]
        x = np.concatenate([x[:a], x[a:a + k] * np.cos(th) + x[b:b + k] * np.sin(th), x[b + k:]]).astype(np.float32)
        print('  music', c['f'], 'splice', at, '->', to, 's: now', round(len(x) / SR, 1), 's')
    if af: print('  music', c['f'], 'stretched x', c['stretch'], '->', round(len(x) / SR, 1), 's')
    x = flat(x); t0 = starts[i]; i0 = int(t0 * SR)
    nxt = starts[i + 1] if i + 1 < len(CUES) else None
    need = int(((nxt + CUES[i + 1]['fin']) if nxt is not None else T['duration']) * SR) - i0 + SR // 2   # a track shorter than its chapter loops with a 3-s cross-fade (none in film 101)
    while len(x) < need:
        k = 3 * SR; fo = np.linspace(1, 0, k)[:, None]; x = np.concatenate([x[:-k], x[-k:] * fo + x[:k] * (1 - fo), x[k:]]).astype(np.float32); print('  music', c['f'], 'looped to', round(len(x) / SR, 1), 's')
    n = min(len(x), N - i0)
    if c.get('use'): n = min(n, int(c['use'] * SR))
    if nxt is not None: n = min(n, int((nxt + CUES[i + 1]['fin'] - t0) * SR))   # play on until the next track has faded in
    x = x[:n]; g = np.ones(n)
    fin = c.get('fin', 0)
    if fin: g[: int(fin * SR)] = np.sin(np.linspace(0, np.pi / 2, int(fin * SR))) ** 2
    if nxt is not None:   # fade out over the next track's fade-in
        k = min(n, int(CUES[i + 1]['fin'] * SR)); g[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
    if c.get('fade_end'):   # the end: music out over the end screen
        a = (T['duration'] - c['fade_end']['start_before_end']) * SR; b = (T['duration'] - c['fade_end']['to_before_end']) * SR
        t = np.clip((np.arange(n) + i0 - a) / (b - a), 0, 1); g *= np.cos(t * np.pi / 2) ** 2
    music[i0: i0 + n] += (x * g[:, None]).astype(np.float32)
    print('music', c['f'], 'from', round(t0, 2), 'to', round(t0 + n / SR, 2), 's', 'leveled rms', round(20 * np.log10(lvl(x)), 1), 'dB')
music_bus = (music * DUCK(slice(0, N)) * MUTE).astype(np.float32)
sfx_bus = np.zeros((N, 2), np.float32)
# ---------------------------------------------------------------- beds (looped), ducked like the music
def at(word, after=0.0, which='s', dt=0.0):
    s, e_ = find(word, after); return (s if which == 's' else e_) + dt
for b in PLAN['beds']:
    x = load(D + PLAN['files'][b['f']]); x *= vrms * db(b['rel']) / lvl(x)
    t0 = at(b['from'], b.get('after', 0), 's', b.get('dt', 0))
    t1 = T['duration'] if b['to'] == 'END' else at(b['to'], t0 - 0.01, b.get('to_at', 'end'), b.get('to_dt', 0))   # film 101: 'END' = through the end screen
    i0, i1 = int(t0 * SR), min(N, int(t1 * SR)); n = i1 - i0
    if n <= 0: raise SystemExit('bed range empty ' + b['what'])
    k1 = 3 * SR   # loop seams cross-faded (3 s), so a 12-s atmo loops without a click
    y = x.copy()
    while len(y) < n + k1:
        fo = np.linspace(1, 0, k1)[:, None]; y = np.concatenate([y[:-k1], y[-k1:] * fo + x[:k1] * (1 - fo), x[k1:]]).astype(np.float32)
    y = y[:n]; g = np.ones(n); k = int(b.get('fade', 1.5) * SR); g[:k] = np.linspace(0, 1, k); ko = int(b.get('fade_out', b.get('fade', 1.5)) * SR); g[-ko:] *= np.linspace(1, 0, ko) ** 2
    sfx_bus[i0:i1] += y * g[:, None] * DUCK(slice(i0, i1)) * MUTE[i0:i1]
    print('bed', b['f'], round(t0, 2), '-', round(t1, 2), b['what'])
# ---------------------------------------------------------------- accents (peak matched; the voice stays on top)
for h in PLAN['hits']:
    x = load(D + PLAN['files'][h['f']]); x = x[int(h.get('skip', 0) * SR):]   # 'skip' = seconds cut from the file start (library files with a late transient)
    t = at(h['word'], h.get('after', 0), h.get('at', 's')[0] if h.get('at') else 's', h.get('dt', 0)); i0 = int(t * SR)
    nxt = min([w['s'] for w in WORDS if w['s'] > t + 0.01] + [c['start'] for c in T['slots'] if c['start'] > t + 0.01] + [1e9])   # nor into a clip   # film 90: a hit never runs into the next spoken word (cap at the gap, 50 ms of air)
    dmax = min(h.get('d') or 99.0, nxt - t - 0.05)
    if dmax < (h.get('d') or 0) - 1e-6: print('  hit', h['f'], 'shortened', h.get('d'), '->', round(dmax, 2), 's (gap)')
    x = x[: int(dmax * SR)]
    k = min(len(x), int(min(h.get('fade', .3), dmax * .6) * SR)); x[-k:] *= np.linspace(1, 0, k)[:, None]
    pk = np.max(np.abs(x)) + 1e-9; x = x * (vrms * db(h['rel']) * 3 / pk)
    n = min(len(x), N - i0)
    sfx_bus[i0: i0 + n] += x[:n]
    print('hit', h['f'], round(t, 2), h['what'])
# ---------------------------------------------------------------- loudness: -14 LUFS integrated, true peak <= -1 dBTP
out = vo + music_bus + sfx_bus
pre = D + 'premix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', pre], input=out.astype(np.float32).tobytes(), check=True)
def meas(f):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = m[m.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1)), float(re.search(r'LRA:\s+([\d.]+) LU', s).group(1))
# the voice's peaks sit ~9 dB above its loudness: take them down with a fast limiter at -1.5 dBFS (sample peak) and put the gain in front of it, so the integrated level reaches -14.0 LUFS
# with a true peak <= -1 dBTP (loudnorm alone would give up 0.4 LU to stay under the peak). Gain refined by measuring (the limiter takes a little loudness).
g = -14.0 - meas(pre)[0]
for it in range(6):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', pre, '-af', f'volume={g}dB,alimiter=limit=0.84:level=false:attack=2:release=60:latency=true', '-ar', '48000', '-c:a', 'pcm_s24le', D + 'mix.wav'], check=True)
    I, TP, LRA = meas(D + 'mix.wav'); print('pass', it, 'gain', round(g, 2), 'dB ->', I, 'LUFS', TP, 'dBTP')
    if abs(I + 14.0) < 0.05 and TP <= -1.0: break
    g += (-14.0 - I)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D + 'mix.wav', '-af', 'alimiter=limit=0.83:level=false:attack=1:release=50:latency=true', '-c:a', 'aac', '-b:a', '256k', D + 'mix.m4a'], check=True)   # AAC overshoots ~0.5 dB: limit at -1.6 dBFS so the m4a stays <= -1 dBTP (film 101: 0.84 gave -0.998)
import os
os.makedirs(D + 'stems', exist_ok=True)
for name, bus in (('dialog', vo), ('music', music_bus), ('sfx', sfx_bus)):   # film 101: stems at the final gain; the dialog stem through the mix's limiter (its peaks are what the limiter takes down), music + sfx stay far below 0 dBFS
    af = ['-af', 'alimiter=limit=0.84:level=false:attack=2:release=60:latency=true'] if name == 'dialog' else []
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-'] + af + ['-c:a', 'pcm_s24le', D + f'stems/{name}.wav'], input=(bus * db(g)).astype(np.float32).tobytes(), check=True)
    print('stem', name, 'peak', round(20 * np.log10(np.max(np.abs(bus)) * db(g) + 1e-9), 1), 'dBFS before limiting')
print('stems:', D + 'stems/{dialog,music,sfx}.wav at the final gain', round(g, 2), 'dB (dialog through the same limiter; dialog + music + sfx = the mix up to the limiting)')
for f in ('mix.wav', 'mix.m4a'):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-i', D + f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = m[m.rindex('Summary:'):]
    print(f, T['duration'], 's · integrated', re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1), 'LUFS · true peak', re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1), 'dBTP · LRA', re.search(r'LRA:\s+([\d.]+) LU', s).group(1))
