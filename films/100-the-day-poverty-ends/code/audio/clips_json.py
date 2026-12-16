#!/usr/bin/env python3
"""Film 100 (from Film 95 / 81 / 90 / 79 v2) · clips_cfg.json + timing.json + <clipwav>/<id>.wav -> clips.json (read by subs.py).
Subtitle cues for the clips: [seconds from the slot start, line <= 34 chars]. With the cut clip's wav each line starts on its first word, found by a pocketsphinx forced
alignment of the cut against 'align' (one spelled line per cue, film 81/95); if the alignment fails, or the slot is still a silent placeholder, each line starts at its
share of the characters across the voiced span (placeholder: 0.15 s .. slot end - 0.25 s), so the placeholder film already carries the clip subtitles.
A QUOTE CARD slot (clips_cfg 'card': true; C2 until 15.12.2026: the narrator reads the card, build_vo.py writes its sound to <clipwav>/C2.wav) is aligned the same way but listed
under 'cards', not 'clips' (it is no footage: tools/clip_check.py counts only 'clips'); subs.py reads both. EXTRA = pronunciations of words the CMU dictionary lacks.
An AUDIO-ONLY clip (clips_cfg 'audio_only': true, C2 since 16.12.2026: a podcast) is a real clip ('clips'); it also gets 'env' = the loudness envelope of the cut
(10-ms RMS from the slot start, ENV_HZ values per second, a string of integers in hundredths: 100 = the 99th percentile of the speech) that drives the voice line of its speaker shot (scenes/clips100.mjs).
usage: clips_json.py [audio_dir] [clipwav_dir]"""
import json, os, subprocess, sys
import numpy as np
A = (sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))).rstrip('/') + '/'
CW = (sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/f100/audio/clipwav').rstrip('/')
CFG = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clips_cfg.json'))); SLOT = {c['id']: c for c in json.load(open(A + 'timing.json'))['slots']}
EXTRA = {'covid': 'K OW V IH D', 'togolese': 'T OW G AH L IY Z'}   # film 100 C1 (not in cmudict)
def align(f, text):
    """word start times (s) of text in the wav (pocketsphinx forced alignment, en-us); None if it fails"""
    try:
        from pocketsphinx import Decoder, Config, get_model_path
        d = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=get_model_path('en-us/cmudict-en-us.dict'), lm=None, loglevel='FATAL'))
        for w, p in EXTRA.items():
            try: d.add_word(w, p, False)
            except RuntimeError: pass   # already in the dictionary
        raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'])
        import re; d.set_align_text(re.sub(r"[^a-z' ]", '', text.lower()));  # punctuation/caps break the dictionary lookup
        d.start_utt(); d.process_raw(raw, full_utt=True); d.end_utt()
        return [x.start_frame / 100 for x in d.seg() if not x.word.startswith(('<', '[', '+'))]
    except Exception as e: print('align failed', f, e); return None
ENV_HZ = 100
def envelope(f):
    """10-ms RMS of the cut wav, normalised to the 99th percentile of the voiced frames, in hundredths (0..150), as ONE space-separated string (compact in git)"""
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-']), np.float32)
    h = 48000 // ENV_HZ; r = np.sqrt(np.mean(x[: len(x) // h * h].reshape(-1, h) ** 2, axis=1))
    ref = np.percentile(r[r > 10 ** (-45 / 20)], 99) if np.any(r > 10 ** (-45 / 20)) else 1.0
    return ' '.join(str(int(round(v * 100))) for v in np.clip(r / ref, 0, 1.5))
out, cards = [], []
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
    assert all(len(l) <= 34 for _, l in cues), cid
    (cards if c.get('card') else out).append({'id': cid, 'kind': 'card' if c.get('card') else 'clip', **({'card': True, 'take': c.get('take')} if c.get('card') else {}), 'speaker': c['speaker'], 'role': c['role'], 'source': c['source'], 'url': c['url'], 'src_start': c.get('src_start'), 'src_end': c.get('src_end'),
                'lower_third': c['lower_third'], 'file': c['file'], 'placeholder': s.get('placeholder', False), 'fallback': c.get('fallback', False), 'dur': s['dur'], 'slot_start': s['start'], 'slot_end': s['end'], 'sec': s['sec'],
                'transcript': c.get('transcript') or ' '.join(c['cues']), 'in': s['start'], 'out': s['end'], 'ampel': c.get('ampel'), 'einordnung': c.get('einordnung'), 'burned': False, 'offset': 0, 'fade_in': 0.01, 'fade_out': 0.06, 'gain_db': 0, 'cues': cues, 'cue_end': round(v1 + .2, 2), **({'audio_only': True, 'env_hz': ENV_HZ, 'env': envelope(f)} if c.get('audio_only') and os.path.exists(f) else {})})
json.dump({'_comment': 'Film 100 clip metadata (clips_json.py). placeholder true = the clip is not cut yet, its slot is silent. cues = [seconds from the slot start, subtitle line <= 34 chars]. cards = quote cards in a slot of their own (the narrator reads them; no footage, not counted as clips).',
           'clips': out, 'cards': cards}, open(A + 'clips.json', 'w'), indent=1, ensure_ascii=False)
print('clips.json:', [(c['id'], c['slot_start'], c['dur'], 'QUOTE CARD' if c.get('card') else 'PLACEHOLDER' if c['placeholder'] else 'real') for c in out + cards])
