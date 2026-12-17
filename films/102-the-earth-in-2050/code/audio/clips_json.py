#!/usr/bin/env python3
"""Film 102 (from Film 103 / 95 / 81 / 90 / 79 v2) · clips_cfg.json + timing.json + <clipwav>/<id>.wav -> clips.json (read by subs.py).
Subtitle cues for the clips: [seconds from the slot start, line <= 34 chars]. With the cut clip's wav each line starts on its first word, found by a pocketsphinx forced
alignment of the cut against 'align' (one spelled line per cue, film 81/95); if the alignment fails, or the slot is still a silent placeholder, each line starts at its
share of the characters across the voiced span (placeholder: 0.15 s .. slot end - 0.25 s), so the placeholder film already carries the clip subtitles.
usage: clips_json.py [audio_dir] [clipwav_dir]"""
import json, os, subprocess, sys
import numpy as np
A = (sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))).rstrip('/') + '/'
CW = (sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/f102/audio/clipwav').rstrip('/')
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clips_cfg.json'))); SLOT = {c['id']: c for c in json.load(open(A + 'timing.json'))['slots'] if c.get('kind') == 'clip'}   # film 102: an ersatz slot is a silent quote card (the words are in the picture): no clip cues
def align(f, text):
    """word start times (s) of text in the wav (pocketsphinx forced alignment, en-us); None if it fails"""
    try:
        from pocketsphinx import Decoder, Config, get_model_path
        d = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=get_model_path('en-us/cmudict-en-us.dict'), lm=None, loglevel='FATAL'))
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'])
        import re; d.set_align_text(re.sub(r"[^a-z' ]", '', text.lower()));  # punctuation/caps break the dictionary lookup
        d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
        return [x.start_frame / 100 for x in d.seg() if not x.word.startswith(('<', '[', '+'))]
    except Exception as e: print('align failed', f, e); return None
out = []
for cid, c in CFG.items():
    if not cid.startswith('C') or cid not in SLOT or not c.get('cues'): continue   # no wording yet -> no clip subtitle
    s = SLOT[cid]; f = f'{CW}/{cid}.wav'
    if os.path.exists(f):
        x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
        on = np.nonzero(20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + 160] ** 2)) for i in range(0, len(x) - 160, 160)]) + 1e-9) > -40)[0]
        v0, v1 = on[0] * .01, (on[-1] + 1) * .01
    else: v0, v1 = .15, s['dur'] - .25
    L = [len(l) for l in c['cues']]; acc = np.concatenate([[0], np.cumsum(L)]) / sum(L)
    cues = [[round(v0 + (v1 - v0) * acc[k], 2), line] for k, line in enumerate(c['cues'])]
    al = c.get('align'); al = al if isinstance(al, list) else ([al] if al else [])
    if al and len(al) != len(c['cues']): al = []   # per-cue alignment lines needed
    st = align(f, ' '.join(al)) if os.path.exists(f) and al else None
    if st and len(st) == len(' '.join(al).split()):   # line k starts on its first word
        n = 0
        for k, line in enumerate(al): cues[k][0] = round(max(0.0, st[n] - .05), 2); n += len(line.split())
        v1 = max(v1, st[-1] + .3)
    elif os.path.exists(f) and isinstance(c.get('starts'), list) and len(c['starts']) == len(cues):   # alignment failed: measured line starts (clips_cfg 'starts')
        for k, v in enumerate(c['starts']): cues[k][0] = round(max(0.0, v - .05), 2)
        print(cid, 'cues from clips_cfg starts (forced alignment failed)')
    # reading time (16.12.2026, real cuts): a fast phrase must not flash. Every line stays >= MIN_CUE s: the next line starts up to MAX_SHIFT s
    # after its first word, as long as that line keeps MIN_CUE s too (C3 'They don't want you' was 0.48 s, C2 'that I think people' 0.66 s).
    MIN_CUE, MAX_SHIFT = .75, .3
    for k in range(len(cues) - 1):
        need = cues[k][0] + MIN_CUE
        if cues[k + 1][0] < need:
            lim = (cues[k + 2][0] if k + 2 < len(cues) else v1 + .2) - MIN_CUE
            cues[k + 1][0] = round(min(need, cues[k + 1][0] + MAX_SHIFT, max(cues[k + 1][0], lim)), 2)
    assert all(len(l) <= 34 for _, l in cues), cid
    out.append({'id': cid, 'kind': 'clip', 'speaker': c['speaker'], 'role': c['role'], 'source': c['source'], 'url': c['url'], 'src_start': c.get('src_start'), 'src_end': c.get('src_end'),
                'lower_third': c['lower_third'], 'file': c['file'], 'placeholder': s.get('placeholder', False), 'fallback': c.get('fallback', False), 'dur': s['dur'], 'slot_start': s['start'], 'slot_end': s['end'], 'sec': s['sec'],
                'transcript': c.get('transcript') or ' '.join(c['cues']), 'in': s['start'], 'out': s['end'], 'ampel': c.get('ampel'), 'einordnung': c.get('einordnung'), 'burned': False, 'offset': 0, 'fade_in': 0.01, 'fade_out': 0.06, 'gain_db': 0, 'cues': cues, 'cue_end': round(v1 + .2, 2)})
json.dump({'_comment': 'Film 102 clip metadata (clips_json.py). Empty list = ERSATZ version (silent quote cards, no clip cut yet). placeholder true = the clip is not cut yet, its slot is silent. cues = [seconds from the slot start, subtitle line <= 34 chars].',
           'clips': out}, open(A + 'clips.json', 'w'), indent=1, ensure_ascii=False)
print('clips.json:', [(c['id'], c['slot_start'], c['dur'], 'PLACEHOLDER' if c['placeholder'] else 'real') for c in out])
