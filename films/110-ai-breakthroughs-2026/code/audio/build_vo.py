#!/usr/bin/env python3
"""Film 110 'The 30 Biggest AI Breakthroughs of 2026' (template: film 115 build_vo.py) · lay the VO takes and the interview clip slots on one timeline
-> vo_master.wav (VO + clip audio) + vo_only.wav (VO alone, for mix.py) + timing.json + slots.json.
segments.json from make_segments.py, word times from align_ps.py (pocketsphinx forced alignment + energy refinement); ElevenLabs v4 takes via fal
(voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
CLIPS, decided by what exists:
  SCRIPT clips (vo-v3.txt [CLIP Cx], today only C3 Jessie Gommers): segments.json has lead take ('lead': C3) + slot + ersatz take ('ersatz': C3).
    <clipwav>/<id>.wav exists -> CLIP mode: lead take + slot of kind 'clip' (the clip's own sound and length, CLIP_IN s air before, CLIP_OUT after);
                                 the ersatz take is dropped.
    no wav (today)            -> ERSATZ mode: the ersatz take (lead sentence + the quote read by the narrator) is voiced; slots.json lists the slot with
                                 kind 'ersatz' and the span of the ersatz take (the picture shows a quote card there).
  EXTRA clips (clips.json, written by the clip agent, clip-schritt.md list format): a clip whose id is not a script clip is inserted after its anchor
    sentence (clips_cfg.json 'anchor', clips.json 'anchor', or clips.json 'slot' "nach Satz '...'"): the take holding that sentence is cut at the quietest
    10 ms between the anchor's last word and the next word; the clip slot goes in between. Only when <clipwav>/<id>.wav exists (or CLIP_PLACEHOLDER=1).
    The clip agent's 'einordnung' (who speaks, a NEW narrator sentence when 'einordnung_im_skript' is false) is voiced as take e<id> (make_segments.py)
    and goes right after the anchor sentence, before the clip: ... anchor. [einordnung take] [CLIP_IN] clip [CLIP_OUT] rest of the take / next take.
    Without the clip nothing is inserted: the film stays the script.
  CLIP_PLACEHOLDER=1 -> every clip gets lead take + SILENT slot (CLIP_DUR / clips.json in-out length): layout preview of the clip version.
Everything after a slot moves with it (mid-rolls, subscribe calls, course lines, LÖSUNG, end screen: all recomputed here).
Countdown entries ('entry') get ENTRY_GAP before them and at least TITLE_MIN s of air after their title line ('Twenty-nine. The deep ocean.').
The six mid-roll questions end their takes: the next take starts MIDROLL_GAP s later (picture cut). End: the film ends END_TAIL s after the LAST VO word
(~1 s + the 15 s end screen).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys, unicodedata
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json'))
CFG = json.load(open(f'{A}/clips_cfg.json'))
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION, ENTRY_GAP, TITLE_MIN = 1.2, 0.75, 1.3, 1.0, 0.7
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot
CLIP_DUR = {'C3': 9.6}   # placeholder lengths when clips.json has no usable in/out (clips.json C3: 2:05.4-2:15.0 = 9.6 s); extra clips: clips.json out - in, else DEFAULT_CLIP
DEFAULT_CLIP = 8.0
PLACEHOLDER = os.environ.get('CLIP_PLACEHOLDER') == '1'
translit = lambda w: ''.join(c for c in unicodedata.normalize('NFKD', w) if not unicodedata.combining(c))
nz = lambda w: re.sub(r"[^a-z0-9']", '', translit(w).lower().replace('’', "'"))
# ---------------------------------------------------------------- clips: script clips (segments.json) + extra clips (clips.json of the clip agent)
EIN = {s['einordnung']: s for s in SEG if s.get('einordnung')}   # e<id> takes: only laid with their clip
SEG = [s for s in SEG if not s.get('einordnung')]
SCRIPT_CLIPS = [s['id'] for s in SEG if s.get('slot')]
def load_clips_json():
    f = f'{A}/clips.json'
    if not os.path.exists(f): return []
    d = json.load(open(f))
    L = d.get('clips', []) if isinstance(d, dict) else d
    return [c for c in L if isinstance(c, dict) and c.get('id')]
CJ = {c['id']: c for c in load_clips_json()}
def tsec(v):
    """'00:12:31.400' / '12:31.4' / 751.4 -> seconds"""
    if isinstance(v, (int, float)): return float(v)
    s = 0.0
    for p in str(v).strip().split(':'): s = s * 60 + float(p)
    return s
def clip_len(cid):
    """placeholder length of a clip slot (a real cut wav always wins in put_slot): clips.json out - in (source time codes), else CLIP_DUR / DEFAULT_CLIP"""
    c = CJ.get(cid, {})
    try:
        if c.get('in') not in (None, '') and c.get('out') not in (None, ''):
            d = tsec(c['out']) - tsec(c['in'])
            if 2 <= d <= 30: return round(d, 3)
    except (TypeError, ValueError): pass
    return CLIP_DUR.get(cid, DEFAULT_CLIP)
def anchor_of(cid):
    a = (CFG.get(cid) or {}).get('anchor') or CJ.get(cid, {}).get('anchor')
    if not a:
        m = re.search(r"""(?:nach Satz|after(?: the sentence)?)\s*[„"'‚‘“]+(.+?)[“”"'’‘]+\s*$""", str(CJ.get(cid, {}).get('slot', '')).strip())
        a = m.group(1) if m else None
    return a
EXTRA = {}   # take id -> [(index of the anchor's last word in the take's script words, clip id)]
EXTRA_SKIPPED = []
for cid, c in CJ.items():
    if cid in SCRIPT_CLIPS: continue
    if not (os.path.exists(f'{CW}/{cid}.wav') or PLACEHOLDER): EXTRA_SKIPPED.append((cid, 'no wav')); continue
    a = anchor_of(cid)
    if not a: EXTRA_SKIPPED.append((cid, 'no anchor sentence')); print('clip', cid, 'has no anchor sentence: skipped'); continue
    q = [nz(w) for w in a.split() if nz(w)]; hit = None
    for s in SEG:
        if 'text' not in s or s.get('ersatz') or s.get('lead'): continue
        ws = [nz(w) for w in re.sub(r'\[[^\]]*\]', ' ', s.get('script', s['text'])).split()]
        idx = [i for i, w in enumerate(ws) if w]
        ww = [ws[i] for i in idx]
        for i in range(len(ww) - len(q) + 1):
            if ww[i:i + len(q)] == q: hit = (s['id'], idx[i + len(q) - 1]); break
        if hit: break
    if not hit: EXTRA_SKIPPED.append((cid, 'anchor not found')); print('clip', cid, 'anchor not found in the script:', a); continue
    EXTRA.setdefault(hit[0], []).append((hit[1], cid))
MODE = {k: ('clip' if os.path.exists(f'{CW}/{k}.wav') or PLACEHOLDER else 'ersatz') for k in SCRIPT_CLIPS}
ERSATZ_SLOTS = {}
_seg = []
for s in SEG:
    k = s.get('lead') or s.get('ersatz') or (s['id'] if s.get('slot') else None)
    if k is None: _seg.append(s); continue
    m = MODE[k]
    if s.get('slot'):
        if m == 'clip': _seg.append({'id': k, 'sec': s['sec'], 'clip': True, 'dur': clip_len(k), 'speaker': s['speaker'], 'source': (CFG.get(k) or {}).get('src', ''), 'topic': ''})
        else: ERSATZ_SLOTS[k] = s
    elif s.get('lead') and m == 'clip': _seg.append(s)
    elif s.get('ersatz') and m == 'ersatz': _seg.append(s)
SEG = _seg
LEVELS = {'H': 'HOOK: thirty breakthroughs, the last one a scan that said normal; the first one under your feet',
          '1': 'PLACES 30-21: ground, whales, robot lab, vaccine, plastic protein (MID-ROLL 1), lungs, price of a thought, operating room, superconductors, the girl on her toes (MID-ROLL 2)',
          '2': 'PLACES 20-11: inside the machine, virus, robot, puzzle, robotaxi, open model, germs, math tutor (MID-ROLL 3), recipe, flowing water',
          'A': 'SUBSCRIBE 1 + COURSE LINE',
          'Z': 'ZWISCHENHALT: two headlines that did not hold up, the top three teased (MID-ROLL 4)',
          '3': 'PLACES 10-4 (LÖSUNG starts at 10): mammograms + clip C3, Yang-Mills, hurricanes, Fermat, padlock (MID-ROLL 5), paper mills, Mary\'s voice',
          '4': 'PLACES 3-1: Pompeii scroll, Riemann (MID-ROLL 6), normal; the hook question answered, Kernsatz',
          'E': 'SUBSCRIBE 2 + COURSE LINE, end screen'}
SAME_BLOCK = set()
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
GAP_AFTER = {}
MIDROLL_GAP = 1.7
def tail_voiced(mp3):
    """seconds in the take where the voice really starts / ends (10-ms frames above -48 dBFS): the TTS tail is silent"""
    x = np.abs(np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32))
    fr = np.array([x[i:i + 160].max() for i in range(0, len(x) - 160, 160)]) > 10 ** (-48 / 20)
    on = np.nonzero(fr)[0]
    return (on[0] * .01, (on[-1] + 1) * .01) if len(on) else (0.0, len(x) / 16000)
def dec(f, ch=1):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']), np.float32).copy()
# breaths cut into a take: (take, 'last word before|first word after', seconds of silence)
BREATH = {'t27': [('made?|I', 0.15), ('soon.|The', 0.3)], 't54': [('made?|I', 0.15), ('soon.|The', 0.3)]}   # the course line came out fast (~200 wpm, film median 157): a little air between its sentences
def year_breaths(W):
    """bare year markers ('Twenty twenty-eight.') get YEAR_BREATH of air after them"""
    out, st = [], 0
    for i, (w, a, b) in enumerate(W):
        if w.endswith(('.', ',')) and i + 1 < len(W):
            sent = [x[0].lower().strip('.,') for x in W[st:i + 1]]
            if 1 <= len(sent) <= 4 and sent[-1].split('-')[0] in YEARW and all(p in YEARW for x in sent for p in x.split('-')) and any(x.startswith('twenty') for x in sent):
                if W[i + 1][1] - b < .6: out.append((f'{w}|{W[i + 1][0]}', YEAR_BREATH))
        if w.endswith(('.', '?', '!', ':')): st = i + 1
    return out
def title_breaths(s, W):
    """countdown entry: at least TITLE_MIN s of air after the title line (the first paragraph, 'Twenty-nine. The deep ocean.')"""
    if not s.get('entry'): return []
    title = re.sub(r'\[[^\]]*\]', ' ', s['text'].split('\n\n')[0]).split(); n = len(title)
    if n >= len(W): return []
    g = W[n][1] - W[n - 1][2]
    return [(f'{W[n - 1][0]}|{W[n][0]}', round(TITLE_MIN - g, 3))] if g < TITLE_MIN - .02 else []
def cut_at(x, a, b):
    """sample index of the quietest 10 ms between a and b seconds"""
    hop = SR // 100; a, b = max(0, int(a * SR)), max(int(a * SR) + hop, int(b * SR))
    fr = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(a, min(b, len(x) - hop), hop)] or [0.0]
    return a + hop * int(np.argmin(fr)) + hop // 2
def breathe(x, W, ins):
    ins = sorted({next(i for i in range(1, len(W)) if W[i - 1][0] == k.split('|')[0] and W[i][0] == k.split('|')[1]): g for k, g in ins if g > 0}.items())
    for k, g in sorted(ins, reverse=True):
        c = cut_at(x, W[k - 1][2] - .08, W[k][1] + .06)
        x = np.concatenate([x[:c], np.zeros(int(g * SR), np.float32), x[c:]])
        W = [w if i < k else [w[0], round(w[1] + g, 3), round(w[2] + g, 3)] for i, w in enumerate(W)]
    return x, W
def split_take(x, W, cuts):
    """cut a take after word indices `cuts` (sorted): pieces [(x, W rel. to the piece start)]; a piece keeps <= .25 s after its last word and
    <= .10 s before its first word (the clip slot brings its own air), with short fades at the cuts"""
    out, i0, s0 = [], 0, 0
    for k in cuts + [len(W) - 1]:
        if k + 1 < len(W):
            c = cut_at(x, W[k][2] - .08, W[k + 1][1] + .06)
            e = min(c, int((W[k][2] + .25) * SR))
        else: c = e = len(x)
        b = max(s0, int((W[i0][1] - .10) * SR)) if out else s0
        y = x[b:e].copy(); fi, fo = int(.01 * SR), int(.02 * SR)
        if out: y[:fi] *= np.linspace(0, 1, fi)
        if e < len(x): y[-fo:] *= np.linspace(1, 0, fo)
        out.append((y, [[w, round(a - b / SR, 3), round(e2 - b / SR, 3)] for w, a, e2 in W[i0:k + 1]]))
        i0, s0 = k + 1, c
    return out
t, secs, words, slots, clips, inputs, delays, missing = LEAD, {}, [], [], [], [], [], []
def take_audio(s):
    """(samples, words [[w, start, end] rel. to the take], missing?) of one take; a missing take = silence with words spread by characters"""
    mp3 = f"{DL}/vo-{s['id']}.mp3"
    if not os.path.exists(mp3):
        ws = [w for w in re.sub(r'\[[^\]]*\]', ' ', s['text']).split()]; dur = s['chars'] / 14.4; L = np.cumsum([0] + [len(w) + 1 for w in ws]) / (sum(len(w) + 1 for w in ws))
        W = [[w, round(.1 + (dur - .2) * L[i], 3), round(.1 + (dur - .2) * L[i + 1] - .05, 3)] for i, w in enumerate(ws)]
        return np.zeros(int((W[-1][2] + .2) * SR), np.float32), W, True
    j = json.load(open(f"{DL}/vo-{s['id']}.json")); v0, v1 = tail_voiced(mp3)
    W = [[w, max(a, v0), min(b, v1 + .05)] for w, a, b in j['words']]
    return dec(mp3), [[w, a, max(b, a + .06)] for w, a, b in W], False
def put_einordnung(cid, sec, gap):
    """the clip agent's einordnung take e<cid> (if any) right before the clip: gap s after the anchor's last word, then the take"""
    global t
    e = EIN.get(cid)
    if not e: return None
    t += gap; x, W, miss = take_audio(e)
    if miss: missing.append(e['id'])
    sw = e.get('script', e['text']).split()
    if len(sw) == len(W): W = [[a2, w[1], w[2]] for a2, w in zip(sw, W)]
    for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': e['id']})
    secs[e['id']] = {'start': round(float(t + W[0][1]), 3), 'end': round(float(t + W[-1][2]), 3), 'sec': sec, 'einordnung': cid}
    inputs.append(x); delays.append(t); t += W[-1][2]
    return e['id']
prev = None
def put_slot(cid, sec, dur, extra):
    global t, prev
    cw = f'{CW}/{cid}.wav'; ph = not os.path.exists(cw)
    d = dur if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
    t += CLIP_IN
    e = {'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph, **extra}
    meta = f'{CW}/{cid}.json'   # clips_wav.py: the trim inside <CLIPDIR>/<file> (the picture uses the same in/out)
    if not ph and os.path.exists(meta): e.update({k: v for k, v in json.load(open(meta)).items() if k in ('file', 'file_in_s', 'file_out_s')})
    slots.append(e); clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')})
    t += d; prev = ('slot', {'sec': sec})
for s in SEG:
    if s.get('clip'):
        put_slot(s['id'], s['sec'], s['dur'], {'speaker': s.get('speaker'), 'source': s.get('source', ''), 'anchor': 'script', 'lead_take': next((x['id'] for x in SEG if x.get('lead') == s['id']), None), 'lower_third': (CFG.get(s['id']) or {}).get('lower_third') or CJ.get(s['id'], {}).get('lower_third')})
        continue
    if prev:
        if prev[1].get('pause'): g = PAUSE
        elif prev[0] == 'slot': g = CLIP_OUT
        else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] and (prev[1]['sec'], s['sec']) not in SAME_BLOCK else GAP_SUB
        if s.get('entry'): g = max(g, ENTRY_GAP)
        if prev[0] == 'take' and prev[1].get('midroll'): g = max(g, MIDROLL_GAP)
        g = GAP_AFTER.get(s['id'], g)
        t += g
    mp3 = f"{DL}/vo-{s['id']}.mp3"; miss = not os.path.exists(mp3)
    if miss:   # no take: silent placeholder, word times spread over the est. duration by characters
        ws = [w for w in re.sub(r'\[[^\]]*\]', ' ', s['text']).split()]; dur = s['chars'] / 14.4; L = np.cumsum([0] + [len(w) + 1 for w in ws]) / (sum(len(w) + 1 for w in ws))
        j = {'words': [[w, round(.1 + (dur - .2) * L[i], 3), round(.1 + (dur - .2) * L[i + 1] - .05, 3)] for i, w in enumerate(ws)]}; v0, v1 = .1, dur - .1; missing.append(s['id'])
    else:
        j = json.load(open(f"{DL}/vo-{s['id']}.json")); v0, v1 = tail_voiced(mp3)
    W = [[w, max(a, v0), min(b, v1 + .05)] for w, a, b in j['words']]
    W = [[w, a, max(b, a + .06)] for w, a, b in W]
    x = np.zeros(int((W[-1][2] + .2) * SR), np.float32) if miss else dec(mp3)
    br = BREATH.get(s['id'], []) + year_breaths(W) + title_breaths(s, W)
    if br: x, W = breathe(x, W, br)
    sw = re.sub(r'\[[^\]]*\]', ' ', s.get('script', '')).split()
    if sw and len(sw) == len(W): W = [[a2, w[1], w[2]] for a2, w in zip(sw, W)]   # display = script words
    cuts = sorted(EXTRA.get(s['id'], []))
    cuts = [(k, c) for k, c in cuts if k < len(W) - 1] + [(k, c) for k, c in cuts if k >= len(W) - 1]   # an anchor on the take's last word: slot after the take
    inner = [(k, c) for k, c in cuts if k < len(W) - 1]; after = [c for k, c in cuts if k >= len(W) - 1]
    pieces = split_take(x, W, [k for k, _ in inner]) if inner else [(x, W)]
    span = []
    for pi, (xp, Wp) in enumerate(pieces):
        if pi:   # an extra clip between two pieces of this take
            cid = inner[pi - 1][1]; t += Wp_last
            ein = put_einordnung(cid, s['sec'], GAP_SUB - .25)   # the piece keeps <= .25 s after its last word
            put_slot(cid, s['sec'], clip_len(cid), {'speaker': CJ[cid].get('speaker'), 'source': CJ[cid].get('source_title') or CJ[cid].get('channel', ''), 'anchor': anchor_of(cid), 'inside_take': s['id'], 'einordnung_take': ein, 'lower_third': CJ[cid].get('lower_third')})
            t += CLIP_OUT
        for w, a, b in Wp: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        span.append([round(float(t + Wp[0][1]), 3), round(float(t + Wp[-1][2]), 3)])
        inputs.append(xp); delays.append(t); Wp_last = Wp[-1][2]
    secs[s['id']] = {'start': span[0][0], 'end': span[-1][1], 'sec': s['sec'], **({'cta': True} if s.get('cta') else {}), **({'pieces': span, 'clips_inside': [c for _, c in inner]} if inner else {})}
    if s.get('ersatz'):   # ersatz take: narrator line in place of lead-in + clip; its span = the slot where the clip goes later
        k = s['ersatz']; sl = ERSATZ_SLOTS.get(k, {})
        tw = [w for w in words if w['sec'] == s['id']]; qi = next((i for i, w in enumerate(tw) if w['w'][:1] in '"“'), None)   # the quote inside the ersatz take
        q = {'id': k, 'take': s['id'], 'kind': 'ersatz', 'sec': s['sec'], 'start': span[0][0], 'end': span[-1][1], 'under': True, 'speaker': sl.get('speaker'),
             'text': s.get('script', s['text']), 'original': (CFG.get(k) or {}).get('transcript'), 'source': (CFG.get(k) or {}).get('src'),
             'quote_start': tw[qi]['s'] if qi is not None else span[0][0], 'quote_text': ' '.join(w['w'] for w in tw[qi:]).strip('"“”') if qi is not None else None}
        clips.append(q)
    t += Wp_last; prev = ('take', s)
    for cid in after:
        ein = put_einordnung(cid, s['sec'], GAP_SUB)
        put_slot(cid, s['sec'], clip_len(cid), {'speaker': CJ[cid].get('speaker'), 'source': CJ[cid].get('source_title') or CJ[cid].get('channel', ''), 'anchor': anchor_of(cid), 'after_take': s['id'], 'einordnung_take': ein, 'lower_third': CJ[cid].get('lower_third')})
for q in [c for c in clips if c['kind'] == 'ersatz']:   # ERSATZ mode: the slot stays listed (kind 'ersatz', span of the ersatz take) so picture + later clip know the spot
    sl = ERSATZ_SLOTS.get(q['id'], {}); lead = next((x.get('script', x['text']) for x in json.load(open(f'{A}/segments.json')) if x.get('lead') == q['id']), None)
    slots.append({'id': q['id'], 'kind': 'ersatz', 'sec': q['sec'], 'start': q['start'], 'end': q['end'], 'dur': round(q['end'] - q['start'], 3), 'under': True, 'placeholder': True, 'take': q['take'],
                  'speaker': sl.get('speaker'), 'source': q.get('source'), 'ersatz_text': q['text'], 'quote_start': q['quote_start'], 'quote_text': q['quote_text'],
                  'quote_card_text': q.get('original'), 'lower_third': (CFG.get(q['id']) or {}).get('lower_third'), 'lead_take_for_clip': lead,
                  'note': 'no clip yet: the narrator says the lead sentence + the quote (picture: quote card). With <clipwav>/' + q['id'] + '.wav, rerun.sh puts lead take + clip here and everything after moves.'})
slots.sort(key=lambda e: e['start'])
for i in range(len(words) - 1):   # the 60-ms minimum word length must not run into the next word
    if words[i]['e'] > words[i + 1]['s']: words[i]['e'] = round(max(words[i]['s'] + .02, words[i + 1]['s'] - .005), 3)
cta = [s for s in SEG if s.get('cta')]
vo_end = max(v['end'] for v in secs.values()); total = round(vo_end + END_TAIL, 3); end_start = round(total - END_SCREEN, 3)
def srms(x):
    """speech level: rms of the 50-ms frames within 30 dB of the loudest frames (gates pauses, room tone, breaths), same measure for voice and clips"""
    h = SR // 20; f = np.sqrt(np.mean(x[: len(x) // h * h].reshape(-1, h) ** 2, axis=1)) + 1e-9; d = 20 * np.log10(f)
    k = f[d > np.percentile(d, 95) - 30]; return float(np.sqrt(np.mean(k ** 2)))
N = int(total * SR); vo = np.zeros(N, np.float32)
for x, d in zip(inputs, delays):
    s0 = int(round(d * SR)); n = min(len(x), N - s0); vo[s0:s0 + n] += x[:n]
ref = srms(vo); full = vo.copy()
for e in slots:   # clip sound at the voice's speech level, short fades (the cuts end tight)
    f = f"{CW}/{e['id']}.wav"
    if e['kind'] != 'clip' or not os.path.exists(f): continue
    x = dec(f)[:int(e['dur'] * SR)]; fi, fo = int(.01 * SR), int(.06 * SR); x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo)
    g = ref / srms(x); x *= g; pk = float(np.max(np.abs(x)))
    if pk > .97: x *= .97 / pk   # mix.py's limiter does the rest
    print(f"clip {e['id']}: gain {20 * np.log10(g):+.1f} dB to the voice's speech level"); s0 = int(round(e['start'] * SR)); full[s0:s0 + len(x)] += x[:N - s0]
for name, buf in (('vo_only', vo), ('vo_master', full)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', f'{WAV}/{name}.wav'], input=buf.astype(np.float32).tobytes(), check=True)
levels = {}
for sid, v in secs.items():
    L = levels.setdefault(v['sec'], {'name': LEVELS.get(v['sec'], v['sec']), 'start': v['start'], 'end': v['end'], 'segments': []})
    L['end'] = v['end']; L['segments'].append(sid)
clips.sort(key=lambda c: c['start'])
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{min(29, int(round((x % 1) * 30))):02d}"
def nxt_after(x): return min([v['start'] for v in secs.values() if v['start'] > x] + [c['start'] for c in clips if c['start'] > x] + [total])
midrolls = []
for s in SEG:
    if not s.get('midroll'): continue
    qe = float(secs[s['id']]['end'])
    m = {'take': s['id'], 'question_end': qe, 'studio_time': round(qe + 0.3, 2), 'air_after': round(nxt_after(qe) - qe, 2)}   # end of the question + 0.3 s
    m['studio_tc'] = tc(m['studio_time']); m['question'] = re.split(r'(?<=[.?!])\s+', ' '.join(w['w'] for w in words if w['sec'] == s['id']))[-1]
    midrolls.append(m)
quotes = [{**{k: c.get(k) for k in ('id', 'take', 'start', 'end', 'quote_start', 'quote_text', 'speaker', 'text', 'original', 'source')}, 'dur': round(c['end'] - c['start'], 3)} for c in clips if c['kind'] in ('card', 'ersatz')]
def call_span(s):
    """subscribe call: from the 'cta_from' phrase to the end of the take (the subscribe button / animation runs over this span)"""
    ws = [w for w in words if w['sec'] == s['id']]; q = [nz(x) for x in (s.get('cta_from') or '').split()]
    for i in range(len(ws) - len(q) + 1):
        if q and [nz(w['w']) for w in ws[i:i + len(q)]] == q: return float(ws[i]['s'])
    return secs[s['id']]['start']
course = [s for s in SEG if s.get('course')]
lo = next((s for s in SEG if s.get('loesung')), None)
out = {'duration': total, 'midrolls': midrolls, 'quotes': quotes,
       'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None,
       'course_lines': [{'take': s['id'], 'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in course],
       'loesung': {'take': lo['id'], 'start': secs[lo['id']]['start'], 'pct_of_film': round(100 * secs[lo['id']]['start'] / total, 1), 'first_words': ' '.join(w['w'] for w in words if w['sec'] == lo['id'])[:40]} if lo else None,
       'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'extra_clips_skipped': EXTRA_SKIPPED,
       'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': round(call_span(cta[-1]), 3), 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: ~1 s, then the 15 s end screen (the music fades out over it)'},
       'channel_calls': {s['id']: {'start': round(call_span(s), 3), 'end': secs[s['id']]['end'], 'take_start': secs[s['id']]['start'], 'from_phrase': s.get('cta_from')} for s in cta},
       'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words; VO ends', round(vo_end, 1))
for m in midrolls: print('midroll', m['take'], m['studio_tc'], 'air', m['air_after'], '|', m['question'])
for e in slots: print('slot', e['id'], e['kind'], e['sec'], e['start'], e['end'], e['dur'], ('ERSATZ (narrator line + quote card, no clip yet)' if e['kind'] == 'ersatz' else 'PLACEHOLDER (silent, no clip wav yet)') if e['placeholder'] else 'clip audio')
if lo: print('LÖSUNG', out['loesung'])
print('channel calls', out['channel_calls']); print('course lines', out['course_lines'])
if EXTRA_SKIPPED: print('extra clips not inserted:', EXTRA_SKIPPED)
json.dump({k: out[k] for k in ('duration', 'end_screen', 'channel_calls', 'course_lines', 'midrolls', 'loesung', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
