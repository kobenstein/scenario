#!/usr/bin/env python3
"""Film 116 (from Film 123) · Whisper (small.en, local faster-whisper, no cost) against the script words, per take: duration, speaking rate and every difference.
usage: whisper_check.py <audio_dir> <dl_dir> [take ids...]   (segments.json in <audio_dir>, vo-<id>.mp3 in <dl_dir>)"""
import difflib, json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
A, DL = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/'); only = set(sys.argv[3:])
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4)
NUM = {'2025': 'twenty twenty five', '2036': 'twenty thirty six', '2030s': 'twenty thirties', '100,000': 'a hundred thousand', '90,000': 'ninety thousand', '100000': 'hundred thousand'}
def nz(t):
    t = t.lower().replace('’', "'").replace('a.i.', 'ai').replace('u.s.', 'us').replace('-', ' ')
    for k, v in NUM.items(): t = t.replace(k, v)
    return re.findall(r"[a-z0-9']+", t)
for s in json.load(open(f'{A}/segments.json')):
    if 'text' not in s or (only and s['id'] not in only): continue
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f"{DL}/vo-{s['id']}.mp3", '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
    seg, _ = m.transcribe(x, language='en', beam_size=5); h = nz(' '.join(q.text for q in seg)); w = nz(re.sub(r'\[[^\]]*\]', ' ', s['text']))
    d = [f"{' '.join(w[a:b])!r}->{' '.join(h[c:e])!r}" for t, a, b, c, e in difflib.SequenceMatcher(None, w, h, autojunk=False).get_opcodes() if t != 'equal']
    print(s['id'], f'{len(x)/16000:.1f}s', f'{len(w)/(len(x)/16000)*60:.0f}wpm', d, flush=True)
