#!/usr/bin/env python3
"""Film 101 'Spirituality in 2050 If We Get AI Right' · lay the VO takes and the three interview clip slots on one timeline -> vo_master.wav (VO + clip audio)
+ vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 95 build_vo.py (segments.json from make_segments.py, word times from align_ps.py =
pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
CLIPS: the [CLIP Cx] entries of segments.json (C1 Musk · C2 Hassabis · C3 Lennox) are slots of kind 'clip' (own time on the timeline, original sound), CLIP_IN s of air
before and CLIP_OUT s after. A slot with <clipwav_dir>/<id>.wav (clips_wav.py) takes ITS duration; without it the slot is a SILENT PLACEHOLDER of clips_cfg.json
'placeholder_dur'. Everything after a slot moves with it (mid-rolls, subscribe calls, course line, cards, end screen: all recomputed here).
The lead-in sentences that name the speaker are part of the takes. The clip sound is matched to the voice's speech level (rms of the voiced samples).
BREATH: extra air cut into a take at a sentence break ('last word before|first word after', anywhere in the film, each key must match exactly once);
every bare year marker ('Twenty forty.', 'Twenty thirty:') gets YEAR_BREATH automatically. GAP_BEFORE: the gap before the take that starts with that text.
The three mid-roll questions end their takes: the next take starts MIDROLL_GAP s later (picture cut). [pause] takes: PAUSE s.
End: the film ends END_TAIL s after the LAST VO word (~1 s + the 15 s end screen; the music runs on).
Chapter names (timing.json 'levels') and the on-screen cards (timing.json 'cards', 'quotes') come from markers.json (make_segments.py).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json'))
MARK = json.load(open(f'{A}/markers.json'))
CFG = {k: v for k, v in json.load(open(f'{A}/clips_cfg.json')).items() if not k.startswith('_')}
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION = 1.2, 0.75, 1.3
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot
MIDROLL_GAP = 1.7
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
# gap before the take that starts with this text (overrides the rules above):
GAP_BEFORE = {'That Sunday is far off.': GAP_SUB,      # no break at the end of the hook (REGELN: the hook runs straight into chapter 2)
              'A.I. can take our work.': 1.6}           # the [pause] before the key line: a little longer than PAUSE
# breaths cut into a take: ('last word before|first word after', seconds of silence)
BREATH = [('right.|Superintelligence', 0.4),            # title line of the hook needs a beat
          ('spoon.|"Why', 0.45),                       # the spoon goes down on the table (sound_plan: spoon)
          ('here?"|You', 0.3),                         # let the child's question land
          ('question.|That', 0.8)]                     # key line: '... It must not take our question.' + shimmer (sound_plan) before 'That one was always yours.'
for s in SEG:
    if s.get('clip'):   # clip slot: placeholder length and source from clips_cfg.json
        c = CFG[s['id']]; s['dur'] = c['placeholder_dur']; s['source'] = c['source']
nz = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
def tail_voiced(mp3):
    """seconds in the take where the voice really starts / ends (10-ms frames above -48 dBFS): the TTS tail is silent"""
    x = np.abs(np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32))
    fr = np.array([x[i:i + 160].max() for i in range(0, len(x) - 160, 160)]) > 10 ** (-48 / 20)
    on = np.nonzero(fr)[0]
    return (on[0] * .01, (on[-1] + 1) * .01) if len(on) else (0.0, len(x) / 16000)
def dec(f, ch=1):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']), np.float32).copy()
def year_breaths(W):
    """bare year markers ('Twenty thirty-five.', 'Twenty thirty:', 'Twenty fifty.') get YEAR_BREATH of air after them"""
    out, st = [], 0
    for i, (w, a, b) in enumerate(W):
        if w.endswith(('.', ',', ':')) and i + 1 < len(W):
            sent = [x[0].lower().strip('.,:') for x in W[st:i + 1]]
            if 1 <= len(sent) <= 4 and sent[-1].split('-')[0] in YEARW and all(p in YEARW for x in sent for p in x.split('-')) and any(x.startswith('twenty') for x in sent):
                if W[i + 1][1] - b < .6: out.append((f'{w}|{W[i + 1][0]}', YEAR_BREATH))
        if w.endswith(('.', '?', '!', ':')): st = i + 1
    return out
def breathe(x, W, ins):
    ins = sorted({next(i for i in range(1, len(W)) if W[i - 1][0] == k.split('|')[0] and W[i][0] == k.split('|')[1]): g for k, g in ins if g > 0}.items())
    for k, g in sorted(ins, reverse=True):
        a, b = W[k - 1][2] - .08, W[k][1] + .06; hop = SR // 100   # cut at the quietest 10 ms around the word boundary
        fr = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(int(a * SR), int(b * SR), hop)]
        c = int(a * SR) + hop * int(np.argmin(fr)) + hop // 2
        x = np.concatenate([x[:c], np.zeros(int(g * SR), np.float32), x[c:]])
        W = [w if i < k else [w[0], round(w[1] + g, 3), round(w[2] + g, 3)] for i, w in enumerate(W)]
    return x, W
used_breath = {k: 0 for k, _ in BREATH}
t, secs, words, slots, clips, inputs, delays, missing = LEAD, {}, [], [], [], [], [], []
prev = None
for s in SEG:
    if not s.get('clip'):
        body = re.sub(r'^\[[^\]]*\]\s*', '', s['text'])
        if prev:
            if prev[1].get('pause'): g = PAUSE
            elif prev[0] == 'slot': g = CLIP_OUT
            else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] else GAP_SUB
            if prev[0] == 'take' and prev[1].get('midroll'): g = max(g, MIDROLL_GAP)
            g = next((v for k, v in GAP_BEFORE.items() if body.startswith(k)), g)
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
        pairs = {f'{W[i - 1][0]}|{W[i][0]}' for i in range(1, len(W))}
        br = [(k, v) for k, v in BREATH if k in pairs]
        for k, _ in br: used_breath[k] += 1
        br += year_breaths(W)
        if br: x, W = breathe(x, W, br)
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {})}
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"; ph = not os.path.exists(cw)
        d = s['dur'] if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
        if prev and prev[0] == 'take': t += CLIP_IN
        e = {'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph,
             'take': prev[1]['id'] if prev else None, 'speaker': s['speaker'], 'source': s['source']}
        meta = f"{CW}/{s['id']}.json"   # clips_wav.py: the trim inside <CLIPDIR>/<id>.mp4 (the picture uses the same in/out)
        if not ph and os.path.exists(meta): e.update({k: v for k, v in json.load(open(meta)).items() if k in ('file', 'file_in_s', 'file_out_s')})
        slots.append(e); clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')})
        t += d; prev = ('slot', s)
bad = {k: n for k, n in used_breath.items() if n != 1}
assert not bad, f'BREATH keys must match exactly once: {bad}'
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
    if not os.path.exists(f): print('no clip wav', f); continue
    x = dec(f)[:int(e['dur'] * SR)]; fi, fo = int(.01 * SR), int(.06 * SR); x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo)
    g = ref / srms(x); x *= g; pk = float(np.max(np.abs(x)))
    if pk > .97: x *= .97 / pk   # mix.py's limiter does the rest
    e['gain_db'] = round(20 * np.log10(g), 1)
    print(f"clip {e['id']}: gain {20 * np.log10(g):+.1f} dB to the voice's speech level"); s0 = int(round(e['start'] * SR)); full[s0:s0 + len(x)] += x[:N - s0]
for name, buf in (('vo_only', vo), ('vo_master', full)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', f'{WAV}/{name}.wav'], input=buf.astype(np.float32).tobytes(), check=True)
levels = {}
for sid, v in secs.items():
    L = levels.setdefault(v['sec'], {'name': MARK['chapters'].get(v['sec'], v['sec']), 'start': v['start'], 'end': v['end'], 'segments': []})
    L['end'] = v['end']; L['segments'].append(sid)
for e in slots:   # a clip inside a chapter belongs to it
    L = levels[e['sec']]; L['segments'].append(e['id']); L['segments'].sort(key=lambda k: secs[k]['start'] if k in secs else next(x['start'] for x in slots if x['id'] == k))
clips.sort(key=lambda c: c['start'])
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{int(round((x % 1) * 30)) if int(round((x % 1) * 30)) < 30 else 29:02d}"
nxt_after = lambda t0: min([v['start'] for v in secs.values() if v['start'] > t0] + [c['start'] for c in clips if c['start'] > t0])
midrolls = [{'take': s['id'], 'question_end': float(secs[s['id']]['end']), 'studio_time': round(float(secs[s['id']]['end']) + 0.3, 2), 'air_after': round(float(nxt_after(secs[s['id']]['end']) - secs[s['id']]['end']), 2)} for s in SEG if s.get('midroll')]   # end of the question + 0.3 s (REGELN 12)
for m in midrolls:
    m['studio_tc'] = tc(m['studio_time'])
    m['question'] = re.split(r'(?<=[.?!])["”]?\s+', ' '.join(w['w'] for w in words if w['sec'] == m['take']))[-1]
# ---------------------------------------------------------------- on-screen cards (markers.json): times from the paragraph they belong to
paras = []   # (paragraph text, first word index, last word index) in film order
wi = 0
for s in SEG:
    if s.get('clip'): continue
    for p in re.sub(r'^\[[^\]]*\]\s*', '', s['text']).split('\n\n'):
        n = len([w for w in p.split() if nz(w)]); paras.append((p.strip(), wi, wi + n - 1)); wi += n
assert wi == len(words), (wi, len(words))
ptext = [p for p, _, _ in paras]
def sentences(i):
    """(word index from, word index to) of each sentence of paragraph i"""
    p, a, b = paras[i]; out, st = [], a
    for k in range(a, b + 1):
        if re.search(r'[.?!]["”]?$', words[k]['w']) or k == b: out.append((st, k)); st = k + 1
    return out
cards, quotes = [], []
for c in MARK['cards']:
    ia = ptext.index(c['after']) if c['after'] else -1
    spoken = 'picture only' not in c['kind']
    if c['kind'] == 'OVERLAY':   # an overlay labels what comes next: it opens on the first word of the next paragraph
        i = ia + 1; a, b = paras[i][1], paras[i][2]; t0, t1 = words[a]['s'], words[b]['e']
    elif not spoken:   # picture-only quote card (not read): after the paragraph it follows, 4 s on screen (the picture decides the exact span)
        i = ia; t0 = words[paras[i][2]]['e']; t1 = t0 + 4.0
    else:
        i = ia; a, b = paras[i][1], paras[i][2]
        if c['kind'] == 'QUOTE CARD':   # the sentence of the paragraph that shares the most words with the card (the narrator reads that quote)
            cw = {nz(x) for x in c['text'].split() if len(nz(x)) > 3}
            a, b = max(sentences(i), key=lambda ab: len(cw & {nz(words[k]['w']) for k in range(ab[0], ab[1] + 1)}))
        t0, t1 = words[a]['s'], words[b]['e']
    e = {'kind': c['kind'], 'text': c['text'], 'sec': c['sec'], 'start': round(t0, 3), 'end': round(t1, 3), 'spoken': spoken, 'anchor': ptext[i][:80]}
    cards.append(e)
    if c['kind'].startswith('QUOTE CARD'):
        who, _, q = c['text'].partition(' – ')
        quotes.append({'id': f'Q{len(quotes) + 1}', 'take': words[paras[i][1]]['sec'], 'start': e['start'], 'end': e['end'], 'dur': round(e['end'] - e['start'], 3), 'speaker': who.strip(), 'text': q.strip(), 'source': who.strip(), 'spoken': spoken})
course = [s for s in SEG if s.get('course')]
out = {'duration': total, 'midrolls': midrolls, 'quotes': quotes, 'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None, 'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: ~1 s, then the 15 s end screen (the music and the night bed run on and fade out over it)'},
       'channel_calls': {s['id']: {'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in cta},
       'cards': cards,
       'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words; VO ends', round(vo_end, 1))
for m in midrolls: print('midroll', m)
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], 'PLACEHOLDER (silent, no clip wav yet)' if e['placeholder'] else 'clip audio')
json.dump({k: out[k] for k in ('duration', 'end_screen', 'channel_calls', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
