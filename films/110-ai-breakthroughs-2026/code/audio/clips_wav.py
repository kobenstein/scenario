#!/usr/bin/env python3
"""Film 110 (template: film 115 / 103 / 95 clips_wav.py) · cut the clip sound for build_vo.py / mix.py.
Clip ids = clips_cfg.json (script clip C3) + clips.json (the clip agent's list, clip-schritt.md format; read only, never written here).
File per clip in <clips_dir>: clips_cfg 'file', else <id>.mp4/.mov/.mkv/.webm/.m4a/.wav/.mp3 or <id>_* / <id>-* with those endings.
Which part of the file:
  clips_cfg 'in'/'out' set (seconds in the file)       -> exactly that, nothing snapped (use this after an ear check);
  clips.json 'in'/'out' (source time codes '00:23:57.100'):
     file at least as long as 'out'                   -> the file is the whole source video: cut there;
     else, with 'dl_from' (the download window)       -> the file is that window (dl_from .. dl_to, 3 s of margin each side): cut at in - dl_from;
     the clip agent's marks are only +-1.5 s ('timing_precision'), so both are SNAPPED to the speech ("Schnitt am Ton"): pocketsphinx free
     recognition over the marks +-2 s, matched to the clips.json transcript (difflib); in = first transcript word - 0.12 s (never into the word
     before it), out = last transcript word + 0.2 s (never into the next word). Too few words matched or a jump of > 2.5 s: marks kept, printed CHECK;
  else automatic: first voiced 10-ms frame (-40 dBFS) - 0.15 s .. last voiced + 0.25 s (a file that is already cut to the clip).
'len' set in clips_cfg = the slot keeps that length (sound from 'in' for exactly 'len' s, padded with silence if the file is shorter).
-> <out_dir>/<id>.wav (48 kHz stereo) + <out_dir>/<id>.json {file, file_in_s, file_out_s, trim} (the picture uses the same in/out).
A missing file is skipped: script clips then keep their ERSATZ line, extra clips are simply not inserted. LISTEN to every wav after the first run.
usage: clips_wav.py <out_dir> [clips_dir]   (clips_dir default: $F110CLIPSRC or /tmp/f110/clips)"""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1].rstrip('/'); CLIPS = (sys.argv[2] if len(sys.argv) > 2 else os.environ.get('F110CLIPSRC', '/tmp/f110/clips')).rstrip('/')
CFG = {k: v for k, v in json.load(open(f'{HERE}/clips_cfg.json')).items() if k.startswith('C')}
CJ = {}
if os.path.exists(f'{HERE}/clips.json'):
    d = json.load(open(f'{HERE}/clips.json')); L = d.get('clips', []) if isinstance(d, dict) else d
    CJ = {c['id']: c for c in L if isinstance(c, dict) and c.get('id')}
def tsec(v):
    if v in (None, ''): return None
    if isinstance(v, (int, float)): return float(v)
    s = 0.0
    for p in str(v).strip().split(':'): s = s * 60 + float(p)
    return s
translit = lambda w: ''.join(ch for ch in unicodedata.normalize('NFKD', w) if not unicodedata.combining(ch))
norm = lambda w: re.sub(r"[^a-z']", '', translit(w).lower().replace('’', "'"))
_dec = None
def recognise(x, lo, hi):
    """pocketsphinx free recognition (en-us LM) of x[lo:hi] (16 kHz mono): [(word, start s, end s)] in file time"""
    global _dec
    from pocketsphinx import Decoder, Config, get_model_path
    if _dec is None:
        _dec = Decoder(Config(hmm=get_model_path('en-us/en-us'), lm=get_model_path('en-us/en-us.lm.bin'), dict=get_model_path('en-us/cmudict-en-us.dict'), loglevel='FATAL'))
    seg = x[int(lo * 16000):int(hi * 16000)]
    _dec.start_utt(); _dec.process_raw((np.clip(seg, -1, 1) * 32767).astype('<i2').tobytes(), full_utt=True); _dec.end_utt()
    return [(norm(s.word.split('(')[0]), lo + s.start_frame / 100, lo + (s.end_frame + 1) / 100) for s in _dec.seg() if not s.word.startswith(('<', '[', '+')) and norm(s.word.split('(')[0])]
def snap(x, dur, a, b, transcript):
    """(in, out, note) snapped to the transcript's first / last word, or None"""
    ref = [norm(p) for w in transcript.split() for p in w.split('-') if norm(p)]
    if len(ref) < 3: return None
    try: hyp = recognise(x, max(0.0, a - 2.0), min(dur, b + 2.0))
    except Exception as e: print('  recognition failed:', e); return None
    sm = difflib.SequenceMatcher(None, ref, [h[0] for h in hyp], autojunk=False)
    bl = [m for m in sm.get_matching_blocks() if m.size]
    hit = sum(m.size for m in bl)
    if not bl or hit < max(2, .3 * len(ref)): return None
    r0, h0 = bl[0].a, bl[0].b; r1, h1 = bl[-1].a + bl[-1].size - 1, bl[-1].b + bl[-1].size - 1
    s0 = hyp[h0][1] - .28 * r0; s1 = hyp[h1][2] + .28 * (len(ref) - 1 - r1)   # transcript words before / after the matched run: ~.28 s each
    na, nb = s0 - .12, s1 + .2
    if r0 == 0 and h0 > 0: na = max(na, hyp[h0 - 1][2] + .02)   # never into the word before
    if r1 == len(ref) - 1 and h1 + 1 < len(hyp): nb = min(nb, hyp[h1 + 1][1] - .02)   # nor into the next one
    if abs(na - a) > 2.5 or abs(nb - b) > 2.5 or nb - na < 1.0: return None
    ctx = lambda i, j: ' '.join(h[0] for h in hyp[max(0, i):max(0, j)])
    return max(0.0, na), min(dur, nb), f"snapped to the speech ({hit}/{len(ref)} transcript words heard; before: '{ctx(h0 - 3, h0)}' | start: '{ctx(h0, h0 + 3)}' ... end: '{ctx(h1 - 2, h1 + 1)}' | after: '{ctx(h1 + 1, h1 + 4)}')"
os.makedirs(OUT, exist_ok=True)
for cid in sorted(set(CFG) | set(CJ), key=lambda k: int(''.join(ch for ch in k if ch.isdigit()) or 0)):
    c = {**CJ.get(cid, {}), **CFG.get(cid, {})}
    src = f"{CLIPS}/{c['file']}" if c.get('file') else ''
    if not os.path.exists(src):
        g = sorted(sum((glob.glob(f'{CLIPS}/{cid}{e}') + glob.glob(f'{CLIPS}/{cid}[-_]*{e}') for e in ('.mp4', '.mov', '.mkv', '.webm', '.m4a', '.wav', '.mp3')), []))
        src = g[0] if g else src
    if not src or not os.path.exists(src): print(cid, 'no file in', CLIPS, '-> not cut (script clip: ERSATZ line stays; extra clip: not inserted)'); continue
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
    dur = len(x) / 16000
    cin, cout = CFG.get(cid, {}).get('in'), CFG.get(cid, {}).get('out')
    cj = CJ.get(cid, {}); sin, sout, dl0 = tsec(cj.get('in')), tsec(cj.get('out')), tsec(cj.get('dl_from'))
    tr = (cj.get('transcript') or CFG.get(cid, {}).get('transcript') or '').strip()
    if cin is not None or cout is not None:
        a, b, how = float(cin or 0.0), float(cout if cout is not None else dur), 'clips_cfg in/out'
    elif sin is not None and sout is not None and sout > sin and (dur >= sout - .05 or (dl0 is not None and dur >= sout - dl0 - .5)):
        off = 0.0 if dur >= sout - .05 else dl0
        a, b = sin - off, min(dur, sout - off); how = 'clips.json time codes' + (f' in the download window (dl_from {cj.get("dl_from")})' if off else ' (whole source video)')
        sn = snap(x, dur, a, b, tr) if tr else None
        if sn: a, b, note = sn; how += ', ' + note
        else: how += ', NOT snapped (CHECK the cut by ear; set clips_cfg in/out)'
    else:
        db = 20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + 160] ** 2)) for i in range(0, len(x) - 160, 160)]) + 1e-9)
        on = np.nonzero(db > -40)[0]
        a, b, how = max(0.0, on[0] * .01 - .15), min(dur, (on[-1] + 1) * .01 + .25), 'automatic (voiced span)'
    if CFG.get(cid, {}).get('len'):
        L = float(CFG[cid]['len']); b = a + L
        if b > dur + .05: print(cid, f'file is {dur:.2f} s, shorter than in + len = {b:.2f} s: padded with silence')
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000', '-af', 'apad', '-t', f'{L:.3f}', f'{OUT}/{cid}.wav'])
    else:
        subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', src, '-vn', '-ac', '2', '-ar', '48000', f'{OUT}/{cid}.wav'])
    json.dump({'file': os.path.basename(src), 'file_in_s': round(a, 3), 'file_out_s': round(b, 3), 'trim': how}, open(f'{OUT}/{cid}.json', 'w'), ensure_ascii=False)
    print(cid, f'{a:.2f}-{b:.2f} s of {dur:.2f} s ->', round(b - a, 2), 's', f'({how})')
