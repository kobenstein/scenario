#!/usr/bin/env python3
"""Film 110 (template: film 115 / 103 clips_json.py) · timing.json slots + clips_cfg.json + clips.json (clip agent, read only) + <clipwav>/<id>.wav
-> clip_cues.json (read by subs.py; NOT clips.json: that file belongs to the clip agent, clip-schritt.md format).
Only slots of kind 'clip' get cues (an ERSATZ slot is plain narrator VO, subtitled from its words).
Wording per clip, first that exists: clips_cfg 'cues' with 'cues_locked' (checked against the cut) · clips.json 'cues' (the clip agent's lines; a line
over 34 chars is split) · clips_cfg 'cues' ('align' = the same lines spelled for pocketsphinx) while clips.json has no other transcript · the transcript
split into lines <= 34 chars automatically.
Cue times = [seconds from the slot start, line]: with the cut wav each line starts on its first word (pocketsphinx forced alignment of the cut);
if that fails, or the slot is still a silent placeholder, each line starts at its share of the characters across the voiced span.
usage: clips_json.py [audio_dir] [clipwav_dir]"""
import json, os, re, subprocess, sys, unicodedata
import numpy as np
A = (sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))).rstrip('/') + '/'
CW = (sys.argv[2] if len(sys.argv) > 2 else '/tmp/f110/audio/clipwav').rstrip('/')
CFG = {k: v for k, v in json.load(open(A + 'clips_cfg.json')).items() if k.startswith('C')}
CJ = {}
if os.path.exists(A + 'clips.json'):
    d = json.load(open(A + 'clips.json')); L = d.get('clips', []) if isinstance(d, dict) else d
    CJ = {c['id']: c for c in L if isinstance(c, dict) and c.get('id')}
SLOT = {c['id']: c for c in json.load(open(A + 'timing.json'))['slots'] if c.get('kind') == 'clip'}
MAX = 34
translit = lambda w: ''.join(ch for ch in unicodedata.normalize('NFKD', w) if not unicodedata.combining(ch))
def lines_of(text):
    """transcript -> lines <= MAX chars, breaking after punctuation where possible"""
    ws, out, cur = text.split(), [], []
    for w in ws:
        if cur and len(' '.join(cur + [w])) > MAX: out.append(cur); cur = []
        cur.append(w)
        if re.search(r'[.,;:?!]$', w) and len(' '.join(cur)) >= 14: out.append(cur); cur = []
    if cur: out.append(cur)
    return [' '.join(l) for l in out]
def spell(line):
    s = translit(line).lower().replace('’', "'")
    s = re.sub(r'\bai\b', 'a i', s)
    return re.sub(r"[^a-z' ]", '', s).strip()
AI_ = lambda l: re.sub(r'\ba i\b', 'a_i', l)
def align(f, text):
    """word start times (s) of text in the wav (pocketsphinx forced alignment, en-us); None if it fails"""
    try:
        from pocketsphinx import Decoder, Config, get_model_path
        dct = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=get_model_path('en-us/cmudict-en-us.dict'), lm=None, loglevel='FATAL'))
        try: dct.add_word('a_i', 'EY AY', False)
        except RuntimeError: pass
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'])
        dct.set_align_text(text)
        dct.start_utt(); dct.process_raw(raw, full_utt=True); dct.end_utt()
        return [x.start_frame / 100 for x in dct.seg() if not x.word.startswith(('<', '[', '+'))]
    except Exception as e: print('align: no forced alignment for', f, '(does the transcript fit the cut?) ->', type(e).__name__, '; cues spread over the voiced span'); return None
out = []
for cid, s in SLOT.items():
    c = {**{k: v for k, v in CJ.get(cid, {}).items()}, **CFG.get(cid, {})}
    tr_cj = (CJ.get(cid, {}).get('transcript') or '').strip(); tr_cfg = (CFG.get(cid, {}).get('transcript') or '').strip()
    cj_cues = CJ.get(cid, {}).get('cues')
    if CFG.get(cid, {}).get('cues') and CFG[cid].get('cues_locked'):   # checked against the cut (Whisper): wins
        cues_txt, al = CFG[cid]['cues'], CFG[cid].get('align')
    elif isinstance(cj_cues, list) and cj_cues and all(isinstance(l, str) and l.strip() for l in cj_cues):   # the clip agent's lines (clips.json 'cues')
        cues_txt = [p for l in cj_cues for p in (lines_of(l) if len(l) > MAX else [l])]; al = None; print(cid, 'cues from clips.json')
    elif CFG.get(cid, {}).get('cues') and (not tr_cj or tr_cj == tr_cfg):
        cues_txt, al = CFG[cid]['cues'], CFG[cid].get('align')
    elif tr_cj or tr_cfg:
        cues_txt = lines_of(tr_cj or tr_cfg); al = None; print(cid, 'cues split from the', 'clips.json' if tr_cj else 'clips_cfg', 'transcript')
    else: print(cid, 'no wording: no clip subtitle'); continue
    al = al if isinstance(al, list) and len(al) == len(cues_txt) else [spell(l) for l in cues_txt]
    f = f'{CW}/{cid}.wav'
    if os.path.exists(f):
        x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-']), np.float32)
        on = np.nonzero(20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + 160] ** 2)) for i in range(0, len(x) - 160, 160)]) + 1e-9) > -40)[0]
        v0, v1 = on[0] * .01, (on[-1] + 1) * .01
    else: v0, v1 = .15, s['dur'] - .25
    Ls = [len(l) for l in cues_txt]; acc = np.concatenate([[0], np.cumsum(Ls)]) / sum(Ls)
    cues = [[round(v0 + (v1 - v0) * acc[k], 2), line] for k, line in enumerate(cues_txt)]
    st = align(f, ' '.join(AI_(l) for l in al)) if os.path.exists(f) else None
    nw = len(' '.join(AI_(l) for l in al).split())
    if st and len(st) == nw:   # line k starts on its first word
        n = 0
        for k, line in enumerate(al): cues[k][0] = round(max(0.0, st[n] - .05), 2); n += len(AI_(line).split())
        v1 = max(v1, st[-1] + .3); how = 'forced alignment of the cut'
    else: how = 'spread over the voiced span' if os.path.exists(f) else 'placeholder: spread over the slot'
    assert all(len(l) <= MAX for _, l in cues), cid
    out.append({'id': cid, 'kind': 'clip', 'speaker': c.get('speaker'), 'role': c.get('role'), 'source': c.get('src') or c.get('source_title'), 'url': c.get('url'),
                'lower_third': c.get('lower_third') or f"{(c.get('speaker') or '').upper()} · ORIGINAL FOOTAGE", 'placeholder': s.get('placeholder', False), 'dur': s['dur'],
                'slot_start': s['start'], 'slot_end': s['end'], 'sec': s['sec'], 'transcript': tr_cj or tr_cfg, 'ampel': c.get('ampel'), 'einordnung': c.get('einordnung'),
                'offset': 0, 'cues': cues, 'cue_end': round(v1 + .2, 2), 'cue_timing': how})
json.dump({'_comment': 'Film 110 clip subtitle cues (clips_json.py). placeholder true = the clip is not cut yet, its slot is silent. cues = [seconds from the slot start, line <= 34 chars]. Only kind clip slots; ERSATZ slots are narrator VO.',
           'clips': out}, open(A + 'clip_cues.json', 'w'), indent=1, ensure_ascii=False)
print('clip_cues.json:', [(c['id'], c['slot_start'], c['dur'], 'PLACEHOLDER' if c['placeholder'] else 'real', c['cue_timing']) for c in out] or 'no clip slots (ERSATZ mode)')
