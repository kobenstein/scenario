#!/usr/bin/env python3
"""Film 108 'AI Can Now Hear and See Better Than Us! GPT 6.3 Astra' · lay the VO takes and the four clip slots on one timeline -> vo_master.wav (VO + clip audio)
+ vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 103 build_vo.py (segments.json + markers.json from make_segments.py, word times from
align_ps.py = pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
CLIPS K1 OpenAI launch video · K2 Audrey (golf) · K3 Max Blade (3D print) · K4 Every (verdict). Per clip, decided by what exists:
  <clipwav_dir>/<id>.wav exists   -> CLIP mode: lead take (ends with the lead-in sentence) + slot of kind 'clip' (the clip's own sound and length, CLIP_IN s air before,
                                     CLIP_OUT after); the ersatz take is dropped and everything after moves.
  no wav (today)                  -> ERSATZ mode: lead take + ERSATZ_GAP + ersatz take ('ersatz': Kx). slots.json still lists the slot with kind 'ersatz' and the span
                                     of the ersatz take (that is where the clip goes later).
  CLIP_PLACEHOLDER=1              -> lead take + SILENT slot of CLIP_DUR (layout preview of the clip version).
FILM 108 DIFFERENCE TO 103: the lead-in sentence ('OpenAI, on launch day:', 'So she asked it to think like a golf coach.', 'Then the design left the screen.',
'Their verdict:') stays in BOTH versions (notizen-texter.md, ERSATZ-Regel). It closes the take before the slot ('lead': Kx in segments.json).
PAUSES: takes as Eleven speaks them; a paragraph break inside a take gets at least PARA_MIN s of air (questions Q_MIN), BREATH adds named beats (hook; 1.3 s after
'better than us?', 0.7 s after 'like a bat.'), GAP_AFTER t14 = 1.4 s after 'So it may have found the Vedamore again.' (room for the accents of sound_plan.json).
MARKERS: every [POST]/[KARTE]/[EINBLENDUNG] line of vo-v3.txt (markers.json) becomes an entry of timing.json 'markers' with the span of the words it belongs to
(ANCHOR below, default = the paragraph right before the marker), the paragraph span and the start of the next spoken word: the picture sets the cards from it.
SENTENCES: timing.json 'sentences' = every sentence with its words and times (also in 'words' as 'snt').
No mid-rolls (vo-v3 has none; kritik.md §4). End: the film ends END_TAIL s after the LAST VO word (~1 s + the 15 s end screen).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json')); MARKS = json.load(open(f'{A}/markers.json'))
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION = 1.2, 0.75, 1.3
ERSATZ_GAP = 0.65   # lead-in sentence -> ersatz line (a paragraph beat; the quote card comes up here)
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot
CLIP_DUR = {'K1': 7.0, 'K2': 8.0, 'K3': 8.0, 'K4': 8.0}   # placeholder lengths (research clips.json estimates 7/8/8/8 s; ZEITMARKE OFFEN)
PARA_MIN, Q_MIN = 0.65, 0.8   # minimum air at a paragraph break inside a take (after a question: Q_MIN)
PLACEHOLDER = os.environ.get('CLIP_PLACEHOLDER') == '1'
MODE = {s['id']: ('clip' if os.path.exists(f"{CW}/{s['id']}.wav") or PLACEHOLDER else 'ersatz') for s in SEG if s.get('slot')}
ERSATZ_SLOTS = {}
_seg = []
for s in SEG:
    k = s.get('ersatz') or (s['id'] if s.get('slot') else None)
    if k is None: _seg.append(s); continue   # normal takes AND lead takes (the lead-in sentence stays in both versions)
    m = MODE[k]
    if s.get('slot'):
        ERSATZ_SLOTS[k] = s
        if m == 'clip': _seg.append({'id': k, 'sec': s['sec'], 'clip': True, 'dur': CLIP_DUR[k], 'speaker': s['speaker'], 'source': s['source'], 'topic': s.get('topic', '')})
    elif m == 'ersatz': _seg.append(s)
SEG = _seg
LEVELS = {'H': 'HOOK: hears and sees some things better than us, the hand and the pen, Hello World, the question, a user found it, the machine came first, three previews',
          '1': 'THE MODEL: G.P.T. six point three Astra (OpenAI), takes in sound and motion directly, K1 OpenAI launch video (ersatz: speech, sound and motion over time)',
          '2': 'IT HEARS: the car noise (drive shaft, car-repair shop), the typed password (mute your mic), Hendrix note by note',
          '3': 'IT SEES: golf swing, K2 Audrey (ersatz: her knee), Mollick drone footage, subscribe 1',
          '4': 'IT BUILDS WHAT IT SEES: house tour (Justine Moore), fidget spinner, K3 Max Blade (ersatz: his own 3D printer, twice)',
          '5': "IT DOESN'T STOP: the Vedamore (lost twice, leading candidate), robot hands and the Rubik's cube",
          '6': 'BETTER THAN US?: narrow tricks yes, help page limits, the Messi arrows, K4 Every (ersatz: good, not enough), it still needs us',
          '7': "WHAT WILL YOU FIND?: OpenAI asks, sonar glasses, the new era, start with your own life, the next line could be yours, subscribe 2, course, Hello World"}
SAME_BLOCK = set()
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
GAP_AFTER = {'t14': 1.4}   # gap before take t14: after 'So it may have found the Vedamore again.' a 1.4 s beat (distant foghorn, sound_plan.json)
MIDROLL_GAP = 1.7
# picture markers: which words a card belongs to. (start phrase, end phrase) searched inside the take of the marker; default = the paragraph before the marker.
ANCHOR = {'m01': ('A hand writes on paper.', 'Capital W.'),                   # F01: the replicated test (hand + top of the pen, no paper) through the answer
          'm02': ('A user found it,', 'for them too.'),                        # EINBLENDUNG: origin @techguyver + the three who repeated it
          'm03': ('to hear words typed', "couldn't see."),                     # F06 preview flash
          'm04': ('To label Jimi', 'note by note.'),                           # F04 preview flash
          'm05': ('And to teach smart glasses', 'see hands.'),                 # F07 preview flash
          'm10': ('Business professor Ethan Mollick', 'impressively high.'),    # F10
          'm15': ('Someone whose profile points', 'a Messi goal.'),            # F11
          'm16': ('A viewer replied:', 'never happened.'),                     # G01 (the reply + vo-v3 'The viewer pointed to arrows showing moves that never happened.')
          'm19': ('Film it.', 'what it notices.')}                             # E2 (vo-v3, Ampelseite Nr. 75): Bildtext 'VIDEO UPLOAD: CHATGPT PLUS AND UP' on 'Film it. Ask what it notices.'
nz = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
def tail_voiced(mp3):
    """seconds in the take where the voice really starts / ends (10-ms frames above -48 dBFS): the TTS tail is silent"""
    x = np.abs(np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32))
    fr = np.array([x[i:i + 160].max() for i in range(0, len(x) - 160, 160)]) > 10 ** (-48 / 20)
    on = np.nonzero(fr)[0]
    return (on[0] * .01, (on[-1] + 1) * .01) if len(on) else (0.0, len(x) / 16000)
def dec(f, ch=1):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']), np.float32).copy()
# named beats: (take, 'last word before|first word after', total seconds of air wanted between the two words)
BREATH = {'t00': [('W.|You', 0.9), ('did.|So', 0.8), ("can't?|This", 0.85)],   # hook beats (shimmer after 'It did.')
          't15': [('us?|At', 1.3)],   # the title question 'So does it really hear and see better than us?' gets a beat (soft boom, sound_plan.json)
          't20': [('bat.|No', 0.7)]}   # 'like a bat.' -> sonar ping (sound_plan.json)
def year_breaths(W):
    """bare year markers ('Twenty twenty-eight.') get YEAR_BREATH of air after them (film 103 rule; film 108 speaks no years, kept for reuse)"""
    out, st = [], 0
    for i, (w, a, b) in enumerate(W):
        if w.endswith(('.', ',')) and i + 1 < len(W):
            sent = [x[0].lower().strip('.,') for x in W[st:i + 1]]
            if 1 <= len(sent) <= 4 and sent[-1].split('-')[0] in YEARW and all(p in YEARW for x in sent for p in x.split('-')) and any(x.startswith('twenty') for x in sent):
                if W[i + 1][1] - b < .6: out.append((f'{w}|{W[i + 1][0]}', YEAR_BREATH, False))
        if w.endswith(('.', '?', '!', ':')): st = i + 1
    return out
def para_ends(script):
    """word indexes (in the take) of the last word of each paragraph"""
    out, n = [], 0
    for p in script.split('\n\n'):
        n += len(re.sub(r'\[[^\]]*\]', ' ', p).split()); out.append(n - 1)
    return out
def para_breaths(W, script, sid):
    """a paragraph break inside a take gets at least PARA_MIN (after a question Q_MIN) of air; BREATH sets named beats (total air)"""
    out, named = [], {k: g for k, g in BREATH.get(sid, [])}
    for i in para_ends(script)[:-1]:
        if i + 1 >= len(W): continue
        key = f'{W[i][0]}|{W[i + 1][0]}'; have = W[i + 1][1] - W[i][2]
        want = named.pop(key, Q_MIN if W[i][0].rstrip('”"').endswith('?') else PARA_MIN)
        if want > have + .02: out.append((key, round(want - have, 3), True))
    for key, g in named.items():   # named beats that are not paragraph breaks
        a, b = key.split('|'); i = next(i for i in range(1, len(W)) if W[i - 1][0] == a and W[i][0] == b)
        if g > W[i][1] - W[i - 1][2] + .02: out.append((key, round(g - (W[i][1] - W[i - 1][2]), 3), True))
    return out
def breathe(x, W, ins):
    ins = sorted({next(i for i in range(1, len(W)) if W[i - 1][0] == k.split('|')[0] and W[i][0] == k.split('|')[1]): g for k, g, _ in ins if g > 0}.items())
    for k, g in sorted(ins, reverse=True):
        a, b = W[k - 1][2] - .08, W[k][1] + .06; hop = SR // 100   # cut at the quietest 10 ms around the word boundary
        fr = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(int(a * SR), int(b * SR), hop)]
        c = int(a * SR) + hop * int(np.argmin(fr)) + hop // 2
        x = np.concatenate([x[:c], np.zeros(int(g * SR), np.float32), x[c:]])
        W = [w if i < k else [w[0], round(w[1] + g, 3), round(w[2] + g, 3)] for i, w in enumerate(W)]
    return x, W
t, secs, words, slots, clips, inputs, delays, missing, paras = LEAD, {}, [], [], [], [], [], [], []
prev = None
for s in SEG:
    if not s.get('clip'):
        if prev:
            if prev[1].get('pause'): g = PAUSE
            elif prev[0] == 'slot': g = CLIP_OUT
            elif s.get('ersatz'): g = ERSATZ_GAP
            else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] and (prev[1]['sec'], s['sec']) not in SAME_BLOCK else GAP_SUB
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
        sw = re.sub(r'\[[^\]]*\]', ' ', s.get('script', '')).split()
        if sw and len(sw) == len(W): W = [[a2, w[1], w[2]] for a2, w in zip(sw, W)]   # display = script words (VOICE_FIX undone)
        br = para_breaths(W, s.get('script', s['text']), s['id']) + year_breaths(W)
        if br: x, W = breathe(x, W, br)
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {}), **({'lead': s['lead']} if s.get('lead') else {}), **({'ersatz': s['ersatz']} if s.get('ersatz') else {})}
        pe = para_ends(s.get('script', s['text'])) if len(sw) == len(W) else [len(W) - 1]
        p0 = 0
        for pi, e in enumerate(pe):
            paras.append({'take': s['id'], 'i0': len(words) + p0, 'i1': len(words) + e}); p0 = e + 1
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        if s.get('ersatz'):   # ersatz take: narrator line in place of the clip; its span = the slot where the clip goes later
            k = s['ersatz']; sl = ERSATZ_SLOTS.get(k, {})
            q = {'id': k, 'take': s['id'], 'kind': 'ersatz', 'sec': s['sec'], 'start': round(t + W[0][1], 3), 'end': round(t + W[-1][2], 3), 'under': True, 'speaker': sl.get('speaker'), 'text': s.get('script', s['text']).replace('A.I.', 'AI'), 'source': sl.get('source')}
            clips.append(q)
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"; ph = not os.path.exists(cw)
        d = s['dur'] if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
        if prev and prev[0] == 'take': t += CLIP_IN
        e = {'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph, 'lead_take': prev[1]['id'] if prev else None,
             'lead_text': ERSATZ_SLOTS[s['id']].get('lead_text'), **{k: s[k] for k in ('take', 'speaker', 'source') if k in s}}
        meta = f"{CW}/{s['id']}.json"   # clips_wav.py: the trim inside <CLIPDIR>/<id>.mp4 (the picture uses the same in/out)
        if not ph and os.path.exists(meta): e.update({k: v for k, v in json.load(open(meta)).items() if k in ('file', 'file_in_s', 'file_out_s')})
        slots.append(e); clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')})
        t += d; prev = ('slot', s)
for q in [c for c in clips if c['kind'] == 'ersatz']:   # ERSATZ mode: the slot stays listed (kind 'ersatz', span of the ersatz take) so picture + later clip know the spot
    sl = ERSATZ_SLOTS.get(q['id'], {}); lead = next((x for x in json.load(open(f'{A}/segments.json')) if x.get('lead') == q['id']), None)
    slots.append({'id': q['id'], 'kind': 'ersatz', 'sec': q['sec'], 'start': q['start'], 'end': q['end'], 'dur': round(q['end'] - q['start'], 3), 'under': True, 'placeholder': True, 'take': q['take'],
                  'speaker': sl.get('speaker'), 'source': sl.get('source'), 'topic': sl.get('topic'), 'ersatz_text': q['text'], 'lead_take': lead['id'] if lead else None, 'lead_text': sl.get('lead_text'),
                  'note': 'no clip yet: after the lead-in sentence the narrator says the ersatz line. With <clipwav>/' + q['id'] + '.wav, rerun.sh puts the clip here (lead-in stays) and everything after moves.'})
slots.sort(key=lambda e: e['start'])
for i in range(len(words) - 1):   # the 60-ms minimum word length must not run into the next word
    if words[i]['e'] > words[i + 1]['s']: words[i]['e'] = round(max(words[i]['s'] + .02, words[i + 1]['s'] - .005), 3)
# ---------------------------------------------------------------- sentences (word times per sentence)
ABBR = re.compile(r'^([A-Z]\.){2,}$')
sentences, cur = [], []
pend = {p['i1'] for p in paras}
for i, w in enumerate(words):
    cur.append(i)
    end = i in pend or (re.search(r'[.?!]["”]?$', w['w']) and not ABBR.match(w['w']))
    if end:
        ws = [words[k] for k in cur]; n = len(sentences)
        sentences.append({'i': n, 'take': ws[0]['sec'], 'sec': secs[ws[0]['sec']]['sec'], 'text': ' '.join(x['w'] for x in ws), 'start': ws[0]['s'], 'end': ws[-1]['e'],
                          'words': [[x['w'], x['s'], x['e']] for x in ws]})
        for k in cur: words[k]['snt'] = n
        cur = []
assert not cur
# ---------------------------------------------------------------- picture markers ([POST] / [KARTE] / [EINBLENDUNG])
tok = lambda w: re.sub(r"[.,!?\":;“”]", '', w.lower())
def find_in(ph, i0, i1):
    q = [tok(x) for x in ph.split()]
    for i in range(i0, i1 - len(q) + 2):
        if all(tok(words[i + j]['w']) == q[j] for j in range(len(q))): return i, i + len(q) - 1
    raise SystemExit(f'anchor phrase not found: {ph}')
markers = []
for mk in MARKS:
    norm_p = lambda s: ' '.join(s.split())
    pr = next(p for p in paras if p['take'] == mk['take'] and norm_p(' '.join(words[k]['w'] for k in range(p['i0'], p['i1'] + 1))) == norm_p(mk['after']))
    if mk['mid'] in ANCHOR:
        a, b = ANCHOR[mk['mid']]; tk = [p for p in paras if p['take'] == mk['take']]; lo, hi = tk[0]['i0'], tk[-1]['i1']
        i0 = find_in(a, lo, hi)[0]; i1 = find_in(b, i0, hi)[1]
    else: i0, i1 = pr['i0'], pr['i1']
    nxt_w = words[pr['i1'] + 1]['s'] if pr['i1'] + 1 < len(words) else None
    nxt_c = min([c['start'] for c in slots if c['kind'] == 'clip' and c['start'] >= words[pr['i1']]['e'] - .01] + [1e9])
    nxt = min(x for x in (nxt_w, nxt_c, 1e9) if x is not None)
    markers.append({'mid': mk['mid'], 'id': mk['ref'], 'kind': mk['kind'], 'n': mk['n'], 'take': mk['take'], 'sec': mk['sec'],
                    'start': words[i0]['s'], 'end': words[i1]['e'], 'anchor': ' '.join(words[k]['w'] for k in range(i0, i1 + 1)),
                    'sentences': sorted({words[k]['snt'] for k in range(i0, i1 + 1)}),
                    'para_start': words[pr['i0']]['s'], 'para_end': words[pr['i1']]['e'], 'next_start': round(nxt, 3) if nxt < 1e9 else None,
                    'text': mk['text']})
# ---------------------------------------------------------------- audio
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
    if e['kind'] != 'clip': continue
    f = f"{CW}/{e['id']}.wav"
    if not os.path.exists(f): print('no clip wav', f, '(silent placeholder)'); continue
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
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{int(round((x % 1) * 30)) if int(round((x % 1) * 30)) < 30 else 29:02d}"
midrolls = []   # film 108: none (vo-v3 has no [MID-ROLL]; film < 8:00, kritik.md §4)
quotes = [{k: c[k] for k in ('id', 'take', 'start', 'end', 'speaker', 'text', 'source')} for c in clips if c['kind'] in ('card', 'ersatz')]
for q in quotes: q['dur'] = round(q['end'] - q['start'], 3)
course = [s for s in SEG if s.get('course')]
out = {'duration': total, 'mode': {k: MODE[k] for k in sorted(MODE)}, 'midrolls': midrolls, 'quotes': quotes,
       'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None, 'missing_takes': missing,
       'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: a quiet beat, then the 15 s end screen (the music fades out over it)'},
       'channel_calls': {s['id']: {'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in cta},
       'markers_note': 'one entry per [POST]/[KARTE]/[EINBLENDUNG] line of vo-v3.txt, in script order. start/end = the words the card belongs to (anchor); para_start/para_end = the paragraph right before the marker; next_start = the next spoken word or clip after that paragraph (a card can stay up until then). id = the marker id in vo-v3.txt (F06/F04/F07 appear twice: n 1 = preview flash in the hook, n 2 = full card).',
       'markers': markers, 'sentences': sentences, 'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words;', len(sentences), 'sentences;', len(markers), 'markers; VO ends', round(vo_end, 2))
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], ('ERSATZ (narrator line, no clip yet)' if e['kind'] == 'ersatz' else 'PLACEHOLDER (silent, no clip wav yet)') if e['placeholder'] else 'clip audio')
for m in markers: print('marker', m['mid'], m['id'], m['n'], m['start'], m['end'], 'next', m['next_start'], '|', m['anchor'][:60])
json.dump({k: out[k] for k in ('duration', 'mode', 'end_screen', 'channel_calls', 'slots', 'clips', 'markers')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
