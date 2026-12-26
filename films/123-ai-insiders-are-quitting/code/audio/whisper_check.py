#!/usr/bin/env python3
"""Film 123 · Whisper (small.en) against the script words, per take: recall and every difference."""
import difflib, json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
only = set(sys.argv[1:]); m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4)
nz = lambda t: re.findall(r"[a-z0-9']+", t.lower().replace('’', "'").replace('a.i.', 'ai').replace('u.s.', 'us').replace('-', ' '))
for s in json.load(open('segments.json')):
    if 'text' not in s or (only and s['id'] not in only): continue
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f"w/dl/vo-{s['id']}.mp3", '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
    seg, _ = m.transcribe(x, language='en'); h = nz(' '.join(q.text for q in seg)); w = nz(s['script'])
    d = [f"{' '.join(w[a:b])!r}->{' '.join(h[c:e])!r}" for t, a, b, c, e in difflib.SequenceMatcher(None, w, h, autojunk=False).get_opcodes() if t != 'equal']
    print(s['id'], f'{len(x)/16000:.1f}s', f'{len(w)/(len(x)/16000)*60:.0f}wpm', d, flush=True)
