#!/usr/bin/env python3
"""Film 97 · release checks of the audio build (REGELN §3.9 mid-rolls, §14 sound): reads timing.json (+ the mix in the work dir) and prints PASS/FAIL lines.
 mid-roll 1 >= 2:00 · gaps 2-4 min · last >= 75 s before the end screen · no mid-roll inside a clip slot or a subscribe call · end screen 15 s after the last word
 · mix -14 LUFS (+-0.5) and true peak <= -1 dBTP (wav and m4a) · Whisper word check summary (check_whisper.py).
usage: checks.py <audio_dir> [work_dir]"""
import json, re, subprocess, sys, os
A = sys.argv[1].rstrip('/') + '/'; W = (sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/f97/audio').rstrip('/') + '/'
T = json.load(open(A + 'timing.json')); bad = 0
def ok(c, msg):
    global bad; bad += not c; print('PASS' if c else 'FAIL', msg)
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{min(29, int(round((x % 1) * 30))):02d}"
M = [m['studio_time'] for m in T['midrolls']]; es = T['end_screen']
ok(len(M) == 3, f'3 mid-rolls: {[tc(x) for x in M]}')
ok(M[0] >= 120, f'MR1 {tc(M[0])} >= 2:00')
for i in range(1, len(M)): ok(120 <= M[i] - M[i - 1] <= 240, f'gap MR{i}->MR{i + 1} {M[i] - M[i - 1]:.1f} s in 120..240')
ok(es['start'] - M[-1] >= 75, f'last MR {es["start"] - M[-1]:.1f} s before the end screen (>= 75)')
spans = [(s['start'], s['end'], s['id']) for s in T['slots']] + [(c['start'], c['end'], k) for k, c in T['channel_calls'].items()]
for m in M: ok(not any(a - .2 <= m <= b + .2 for a, b, _ in spans), f'MR {tc(m)} outside clips and subscribe calls')
ok(abs(es['dur'] - 15) < 1e-6 and abs(es['end'] - T['duration']) < 1e-3, f'end screen 15 s: {tc(es["start"])}-{tc(es["end"])}')
lastw = T['words'][-1]['e']; ok(es['start'] >= lastw, f'end screen starts {es["start"] - lastw:.2f} s after the last word')
for f in ('mix.wav', 'mix.m4a'):
    if not os.path.exists(W + f): ok(False, f'{f} missing'); continue
    s = subprocess.run(['ffmpeg', '-hide_banner', '-i', W + f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = s[s.rindex('Summary:'):]
    I = float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)); TP = float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))
    ok(abs(I + 14) <= .5 and TP <= -1.0, f'{f}: {I} LUFS, true peak {TP} dBTP')
wh = subprocess.run([sys.executable, A + 'check_whisper.py', A], capture_output=True, text=True).stdout.strip().splitlines()
ok('MISSING' not in ' '.join(wh), 'Whisper: ' + wh[-1] + ' (homophones/spellings only, see README) ' + '; '.join(l for l in wh if 'DIFF' in l or 'MISSING' in l))
print('checks failed:', bad)
