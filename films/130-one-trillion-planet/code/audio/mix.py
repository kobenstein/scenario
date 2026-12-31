#!/usr/bin/env python3
"""Film #130 · Mischung (aus Film #117). Alle Zeiten kommen aus timing.json (Satz-ids, Werbepausen, Clips), keine festen Sekunden.
Stimme   vo_master.wav (Sprecher + Clips; ein fehlender Clip ist ein stiller Platz)
Musik    music/cues.json: Abschnitte {f, from, to, in (s im Stück), fin, fout}. Anker: start · line:<id> (0,5 s vor dem Satz) · end:<id> (Satz- oder Clipende) ·
         midroll:<n> (als „to“: Ende der Frage, als „from“: Bildschnitt) · clipend:<id> · film. 12 dB unter der Stimme, unter Sprache weitere 7, unter Clips noch 8.
         Reicht ein Stück nicht, steigt es früher ein; reicht auch das nicht, bricht das Skript ab, statt eine Schleife zu bauen.
Geräusche sfx.py + sound_plan.json, nur in den Lücken zwischen den Sätzen.
Master   −14 LUFS, Spitze höchstens −1 dBTP, auch nach AAC.
usage: mix.py <audio_dir> <wav_dir>   -> <wav_dir>/mix.wav, mix.m4a, stems/musik.wav, stems/sfx.wav"""
import json, os, re, subprocess, sys
import numpy as np
A, D = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx                                                      # noqa: E402
from level import lufs, weighted                                # noqa: E402
SR = 48000; db = lambda v: 10 ** (v / 20)
T = json.load(open(A + 'timing.json')); N = int(T['duration'] * SR); L = T['lines']; IX = {l['id']: i for i, l in enumerate(L)}
CUES = json.load(open(A + 'music/cues.json')); PLAN = json.load(open(A + 'sound_plan.json'))
def load(f):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-']), np.float32).reshape(-1, 2).copy(); return x
def save(f, x): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le' if 'premix' in f else 'pcm_s24le', f], input=memoryview(np.ascontiguousarray(x, np.float32)).cast('B'), check=True)
def fit(x): return x[:N] if len(x) >= N else np.pad(x, ((0, N - len(x)), (0, 0)))
vo, vonly = fit(load(D + 'vo_master.wav')), fit(load(D + 'vo_only.wav'))
# ── Hüllkurven ──
hop = SR // 100; n10 = N // hop
e = np.sqrt(np.mean(vonly[:n10 * hop].reshape(-1, hop, 2) ** 2, axis=(1, 2))); speak = (20 * np.log10(e + 1e-9) > -38).astype(float)
CL = [c for c in T['slots'] if c.get('kind') == 'clip']; clip = np.zeros(n10)
for s in CL: speak[int(s['start'] * 100):int(s['end'] * 100)] = 1; clip[int((s['start'] - .3) * 100):int((s['end'] + .3) * 100)] = 1
sm = np.zeros(n10); v = 0.0
for i, x in enumerate(speak): v += (x - v) * ((1 - np.exp(-1 / 12)) if x > v else (1 - np.exp(-1 / 60))); sm[i] = v
clip = np.convolve(clip, np.ones(40) / 40, 'same')
env = lambda x: np.interp(np.arange(N, dtype=np.float64) / SR, np.arange(len(x)) / 100, x)[:, None].astype(np.float32)
mk = np.repeat(e > db(-38), hop); w = vonly[:n10 * hop]; vrms = float(np.sqrt(np.mean(w[mk] ** 2)))
voice = float(lufs(np.mean(np.sum(weighted(w[mk][60 * SR: 120 * SR].astype(float)) ** 2, axis=1)))); del w, mk, vonly
print('Stimme', round(20 * np.log10(vrms), 1), 'dB rms ·', round(voice, 1), 'LUFS')
def lvl(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
def flat(x, target_db=-12, win=2.5, lo=-10, hi=10):
    p = np.mean(x ** 2, axis=1); h = SR // 50; q = np.add.reduceat(p, np.arange(0, len(p), h)) / h; k = int(win * 50)
    r = np.sqrt(np.convolve(q, np.ones(k) / k, 'same') + 1e-12); tgt = np.median(r[r > 1e-3])
    g = np.convolve(np.clip(tgt / r, db(lo), db(hi)), np.ones(k) / k, 'same')
    y = x * np.interp(np.arange(len(x)) / SR, np.arange(len(g)) * h / SR, g)[:, None]
    return (y * vrms * db(target_db) / lvl(y)).astype(np.float32)
# ── Musik ──
def when(a, side):
    if a == 'start': return 0.0
    if a == 'film': return T['duration'] - 1.0
    k, i = a.split(':')
    if k == 'line': return L[IX[i]]['start'] - .5
    if k in ('end', 'clipend'): return L[IX[i]]['end']
    if k == 'midroll':
        m = T['midrolls'][int(i) - 1]
        return m['question_end'] if side == 'to' else L[IX[m['line']] + 1]['start'] - .12      # Bildschnitt: Beginn des nächsten Satzes
    raise SystemExit('Anker? ' + a)
music = np.zeros((N, 2), np.float32); tracks = {}; seg = []
for c in CUES:
    x = tracks.setdefault(c['f'], None)
    if x is None: x = tracks[c['f']] = flat(load(D + f"music/{c['f']}.mp3"))
    t0, t1 = when(c['from'], 'from'), when(c['to'], 'to')
    if c['to'] != 'film': t1 += c['fout']           # klingt nach dem letzten Wort aus
    i0, n = int(t0 * SR), int((t1 - t0) * SR); n = min(n, N - i0); rest = len(x) / SR - c['in'] - n / SR
    if -c['in'] <= rest < 0: c['in'] += rest; rest = 0.0       # längere Clips: früher im Stück einsteigen
    a = int(c['in'] * SR)
    if rest < 0: raise SystemExit(f"{c['f']} ab {c['from']}: Stück {-rest:.1f} s zu kurz")
    y = x[a:a + n].copy(); g = np.ones(n, np.float32); k = int(c['fin'] * SR); g[:k] = np.sin(np.linspace(0, np.pi / 2, k)) ** 2
    k = int(c['fout'] * SR); g[-k:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
    music[i0:i0 + n] += y * g[:, None]; seg.append((c['f'], t0, t0 + n / SR))
    print(f"  Musik {c['f']} {t0:8.2f} bis {t0 + n / SR:8.2f} s (im Stück ab {c['in']:.1f}, {rest:.1f} s übrig)  {c['from']} → {c['to']}")
music *= db(-7) ** env(sm)
low = []                                                         # schwillt ein Stück unter einem leisen Satz an: genau dort leiser, bis FREI dB Abstand
FREI = 13.0; gl = np.zeros(n10)
for l in L:
    if l['kind'] != 'vo': continue
    a, b = int(l['start'] * SR), int(l['end'] * SR); d = 20 * np.log10(lvl(vo[a:b]) / lvl(music[a:b]))
    if d < FREI: gl[int(l['start'] * 100) - 15:int(l['end'] * 100) + 15] = d - FREI; low.append(l['id'])
gl = np.convolve(gl, np.hanning(41) / np.hanning(41).sum(), 'same'); music *= db(env(gl)); print('  Musik abgesenkt unter', ' '.join(low))
music *= db(-8) ** env(clip); tracks.clear()
fx = sfx.render(T, PLAN, voice).astype(np.float32); fx = fit(fx)
os.makedirs(D + 'stems', exist_ok=True); save(D + 'stems/musik.wav', music); save(D + 'stems/sfx.wav', fx)
# Kontrolle: kein Geräusch unter Sprache
sil = np.ones(n10, bool)
for l in L:
    if l['id'] != 'END': sil[int(np.floor(l['start'] * 100)):int(np.ceil(l['end'] * 100))] = False
fe = np.abs(fx[:n10 * hop]).reshape(-1, hop * 2).max(1); print('  Geräusche unter Sätzen, höchste Spitze:', round(20 * np.log10(fe[~sil].max() + 1e-9), 1), 'dB (soll unter -90)')
vo += music; vo += fx; del music, fx; save(D + 'premix.wav', vo); del vo
def meas(f):
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = m[m.rindex('Summary:'):]
    return tuple(float(re.search(p, s).group(1)) for p in (r'I:\s+(-?[\d.]+) LUFS', r'Peak:\s+(-?[\d.]+) dBFS', r'LRA:\s+([\d.]+) LU'))
g = -14.0 - meas(D + 'premix.wav')[0]
for it in range(6):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D + 'premix.wav', '-af', f'volume={g}dB,aresample=192000,alimiter=limit=0.82:level=false:attack=2:release=60,aresample=48000', '-ar', '48000', '-c:a', 'pcm_s24le', D + 'mix.wav'], check=True)
    I, TP, LRA = meas(D + 'mix.wav'); print('  Durchgang', it, 'Verstärkung', round(g, 2), 'dB ->', I, 'LUFS', TP, 'dBTP')
    if abs(I + 14.0) < 0.06: break
    g += -14.0 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', D + 'mix.wav', '-af', 'aresample=192000,alimiter=limit=0.82:level=false:attack=1:release=50,aresample=48000', '-c:a', 'aac', '-b:a', '256k', D + 'mix.m4a'], check=True)
for f in ('mix.wav', 'mix.m4a'): print(f, T['duration'], 's ·', '%.1f LUFS · %.1f dBTP · LRA %.1f' % meas(D + f))
