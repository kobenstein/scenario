#!/usr/bin/env python3
"""Film 100 'The Day Poverty Ends, in 2050' · lay the VO takes and the four interview clip slots on one timeline -> vo_master.wav (VO + clip audio)
+ vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 95 build_vo.py (segments.json from make_segments.py, word times from align_ps.py =
pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
CLIPS (REGELN §7: real interview clips): the four '>>> CLIP' takes of segments.json ('card': C1 Lawson · C2 Blumenstock · C3 Rajan · C4 Mottley) are NOT voiced:
each becomes a slot of kind 'clip' (own time on the timeline, original sound), CLIP_IN s of air before and CLIP_OUT s after.
A slot with <clipwav_dir>/<id>.wav (clips_wav.py) takes ITS duration; without it the slot is a SILENT PLACEHOLDER of CLIP_DUR = quote words / 2.6 words/s.
Everything after a slot moves with it (mid-rolls, subscribe calls, course line, end screen: all recomputed here). QUOTE_CARDS=1 = fallback: the narrator voices the
quote cards (the card takes t05 / t13 / t18 / t24). The lead-in sentences ('Togo's digital minister led the work.' ...) stay in the narrator takes.
PER-CLIP QUOTE CARD (15.12.2026 for C2 Blumenstock; since 16.12.2026 C2 is his REAL VOICE, an audio-only clip, and no slot uses a card: the mechanism
stays for a clip that can only be a card): clips_cfg.json 'card': true -> the slot stays a slot of kind 'clip' (film.mjs anchors row C2 on T.clip('C2'), the picture
shows the quote card because C2 has no frames), but its sound is the narrator's card take (segments.json 'card': C2, text = the >>> CLIP line of vo-v3.txt):
the take's voiced span + CARD_HEAD / CARD_TAIL, written to <clipwav_dir>/C2.wav (no C2.json: no footage) at the take's own level (no gain match). The card is listed
in timing.json 'quotes' too (T.quote('C2'): text, speaker, source). Its words are NOT in timing.json 'words' (like clip words): clips_json.py aligns its subtitle cues.
The clip sound is matched to the voice's speech level (rms of the voiced samples).
BREATH: extra air cut into a take at a sentence break (prev word | next word): the [pause] marks of skript-v3.md ('Zero.', 'Every year.'); a [pause] at a take end
('Because they built this.') is a longer gap after the take (GAP_AFTER_TAKE). Bare year markers ('Twenty fifty,') get YEAR_BREATH automatically.
The three mid-roll questions end their takes: the next take starts MIDROLL_GAP s later (picture cut). End: the film ends END_TAIL s after the LAST VO word (~1 s + the 15 s end screen).
timing.json also carries 'sentences' and 'paragraphs' (start/end per sentence / per vo-v3 paragraph) for the picture.
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json'))
CFG = json.load(open(f'{A}/clips_cfg.json')) if os.path.exists(f'{A}/clips_cfg.json') else {}
for x in SEG:   # source line of each clip / quote card (clips_cfg.json: channel + video id)
    if x.get('card'): x['source'] = CFG.get(x['card'], {}).get('source', '')
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION = 1.2, 0.75, 1.3
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot (the quote cards had 0.9 s too)
WPS = 2.6   # placeholder speaking rate of the interview clips (words per second)
CLIP_DUR = {x['card']: round(x['words'] / WPS + .3, 1) for x in SEG if x.get('card')}   # placeholder slot = quote words / 2.6 + 0.3 s
QUOTE_CARDS = os.environ.get('QUOTE_CARDS') == '1'
CARD_IDS = {k for k, c in CFG.items() if k.startswith('C') and isinstance(c, dict) and c.get('card')}   # per-clip quote cards (C2): narrator take in its slot
CARD_HEAD, CARD_TAIL = 0.15, 0.25   # air inside a card slot before the first / after the last voiced frame of the card take (like clips_wav.py's automatic trim)
if not QUOTE_CARDS:   # the card takes become clip slots (the take's mp3 is not used, except for a per-clip quote card)
    SEG = [{'id': s['card'], 'sec': s['sec'], 'clip': True, 'dur': CLIP_DUR[s['card']], 'take': s['id'], 'speaker': s['speaker'], 'quote': s['quote'], 'source': s.get('source', ''), **({'card_take': True} if s['card'] in CARD_IDS else {})} if s.get('card') else s for s in SEG]
LEVELS = {'1': 'HOOK: the day poverty ends (2050, if we get A.I. right), the counter falls to zero, what has to happen; moving further away; half a cent; affordable, not automatic',
          '2': 'ONE IN TEN: the counter today (800 million), three dollars a day, cash in Kenyan villages, why has it not been sent?',
          '3': 'FINDING: Togo, cash system in ten days, machine spots poverty; C1 Lawson clip; flaws; who holds the data; 2050 rules; MID-ROLL 1 (so who does?)',
          '4': 'PAYING: family remittances, fees, phone payments (Kenya, India, Brazil), 2050 costs a text, the plan, subscribe 1',
          '5': 'THE PRICE: economists did the math, C2 Blumenstock clip, half a trillion = under half a cent, aid cuts, 2030 counter stops rising, mid-2030s halved',
          '6': 'COUNTER-VOICE: growth ended most poverty, the ladder, A.I. saws off the bottom rung, C3 Rajan clip, MID-ROLL 2 (how does anyone climb out?)',
          '7': 'FLOOR AND LADDER: not a floor alone, growth alone too slow, the floor feeds the climb, 2050 new ladder (local A.I.), honest hope',
          '8': 'WHO PAYS: a sixth of GDP, interest = the price of the floor every year, C4 Mottley clip, fair rates, forests',
          '9': 'THE LAST MILE: 2040 one in a hundred, war and fragile states, MID-ROLL 3 (zero in a war zone?), people and peace, Nigeria flood cash',
          '10': 'THE BIG ANSWER: finds, pays, floor, ladder, peace; what this asks of us; the next twelve months',
          '11': 'CLOSE: back to that day, counter reads zero, Lomé and Lagos dance, affordable / never automatic, subscribe 2, course, the counter switches off'}
SAME_BLOCK = set()
CARD_GAP = 0.9
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
def tid(prefix):
    """id of the narrator take whose text (without tag) starts with prefix (take ids move when the text is re-split)"""
    return next(x['id'] for x in SEG if 'text' in x and re.sub(r'^\[[^\]]*\] ', '', x['text']).startswith(prefix))
GAP_AFTER = {}   # next take id -> gap before it (overrides)
GAP_AFTER_TAKE = {tid('Back to that day'): 1.6,   # [pause] after 'Because they built this.' (skript-v3)
                  tid('Want to learn how'): 1.2}   # a beat before the last line (the counter switches off)
MIDROLL_GAP = 1.7
QUOTES = {}
nz = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
def tail_voiced(mp3):
    """seconds in the take where the voice really starts / ends (10-ms frames above -48 dBFS): the TTS tail is silent"""
    x = np.abs(np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32))
    fr = np.array([x[i:i + 160].max() for i in range(0, len(x) - 160, 160)]) > 10 ** (-48 / 20)
    on = np.nonzero(fr)[0]
    return (on[0] * .01, (on[-1] + 1) * .01) if len(on) else (0.0, len(x) / 16000)
def dec(f, ch=1):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']), np.float32).copy()
# breaths cut into a take: (take, 'last word before|first word after', seconds of silence): the title line of the hook needs a beat, the 'doors' lines and the 2030 turn a little more than Eleven gives.
BREATH = {tid('This is the day'): [('Zero.|For', 0.8)],   # [pause] after the counter stops (skript-v3)
          tid('Then there\'s interest.'): [('year.|Barbados\'s', 0.7)],   # [pause] after 'Every year.'
          tid('In Lomé, the team'): [('off.|There\'s', 0.45)],   # the counter switches off (screen_off accent), then the last line
          tid('Because first, you have'): [("phones.|Then", 0.35)]}   # phone buzz after 'Money went straight to people's phones.'
def year_breaths(W):
    """bare year markers ('Twenty twenty-eight.', 'Still twenty twenty-seven.', 'Twenty forty.') get YEAR_BREATH of air after them (text-v3: short breath after every year)"""
    out, st = [], 0
    for i, (w, a, b) in enumerate(W):
        if w.endswith(('.', ',')) and i + 1 < len(W):
            sent = [x[0].lower().strip('.,') for x in W[st:i + 1]]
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
t, secs, words, slots, clips, inputs, delays, missing = LEAD, {}, [], [], [], [], [], []
CARD_SLOTS = {}   # per-clip quote cards laid into slots (-> timing.json 'quotes')
prev = None
for s in SEG:
    if not s.get('clip'):
        if prev:
            if prev[1].get('pause'): g = PAUSE
            elif prev[0] == 'slot': g = CLIP_OUT
            else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] and (prev[1]['sec'], s['sec']) not in SAME_BLOCK else GAP_SUB
            if s.get('card') or (prev[0] == 'take' and prev[1].get('card')): g = max(g, CARD_GAP)
            if prev[0] == 'take' and prev[1].get('midroll'): g = max(g, MIDROLL_GAP)
            if prev[0] == 'take': g = max(g, GAP_AFTER_TAKE.get(prev[1]['id'], 0))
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
        br = BREATH.get(s['id'], []) + year_breaths(W)
        if br: x, W = breathe(x, W, br)
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {})}
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        if s.get('card'):   # quote card: the narrator reads the quote words; the card span = the whole take
            ws = [x for x in words if x['sec'] == s['id']]
            q = {'id': s['card'], 'take': s['id'], 'kind': 'card', 'sec': s['sec'], 'start': ws[0]['s'], 'end': ws[-1]['e'], 'under': True, 'speaker': s['speaker'], 'text': s['text'].replace('A.I.', 'AI'), 'source': s.get('source', '')}
            clips.append(q)
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"
        if s.get('card_take'):   # per-clip quote card: the narrator's card take fills the slot (voiced span + CARD_HEAD / CARD_TAIL), written like a clip wav
            mp3 = f"{DL}/vo-{s['take']}.mp3"; v0, v1 = tail_voiced(mp3); wj = json.load(open(f"{DL}/vo-{s['take']}.json"))['words']
            a0 = max(0.0, max(wj[0][1], v0) - CARD_HEAD); x = dec(mp3)[int(a0 * SR):int((v1 + CARD_TAIL) * SR)]
            x = np.pad(x, (0, max(0, int((v1 + CARD_TAIL - a0) * SR) - len(x))))
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', cw], input=x.astype(np.float32).tobytes(), check=True)
            for k in ('.json',):   # never a footage json for a card (tools/final.sh would cut frames)
                if os.path.exists(cw[:-4] + k): os.remove(cw[:-4] + k)
        ph = not os.path.exists(cw)
        d = s['dur'] if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
        if prev and prev[0] == 'take': t += CLIP_IN
        e = {'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph, **{k: s[k] for k in ('take', 'speaker', 'source') if k in s}}
        if s.get('card_take'): CARD_SLOTS[s['id']] = {'id': s['id'], 'take': s['take'], 'start': e['start'], 'end': e['end'], 'speaker': s['speaker'], 'text': CFG[s['id']].get('transcript') or s['quote'], 'source': s.get('source', ''), 'dur': d}
        meta = f"{CW}/{s['id']}.json"   # clips_wav.py: the trim inside <ROOT>clips/<id>.mp4 (the picture uses the same in/out)
        if not ph and os.path.exists(meta): e.update({k: v for k, v in json.load(open(meta)).items() if k in ('file', 'file_in_s', 'file_out_s')})
        slots.append(e); clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')})
        t += d; prev = ('slot', s)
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
    g = 1.0 if e['id'] in CARD_SLOTS else ref / srms(x); x *= g; pk = float(np.max(np.abs(x)))   # a card is the narrator's own take: its level stays
    if pk > .97: x *= .97 / pk   # mix.py's limiter does the rest
    print(f"clip {e['id']}: " + ('quote card, narrator take ' + CARD_SLOTS[e['id']]['take'] + ' at its own level' if e['id'] in CARD_SLOTS else f"gain {20 * np.log10(g):+.1f} dB to the voice's speech level")); s0 = int(round(e['start'] * SR)); full[s0:s0 + len(x)] += x[:N - s0]
for name, buf in (('vo_only', vo), ('vo_master', full)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'pcm_s24le', f'{WAV}/{name}.wav'], input=buf.astype(np.float32).tobytes(), check=True)
levels = {}
for sid, v in secs.items():
    L = levels.setdefault(v['sec'], {'name': LEVELS.get(v['sec'], v['sec']), 'start': v['start'], 'end': v['end'], 'segments': []})
    L['end'] = v['end']; L['segments'].append(sid)
clips.sort(key=lambda c: c['start'])
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{int(round((x % 1) * 30)) if int(round((x % 1) * 30)) < 30 else 29:02d}"
midrolls = [{'take': s['id'], 'question_end': float(secs[s['id']]['end']), 'studio_time': round(float(secs[s['id']]['end']) + 0.3, 2), 'air_after': round(float(min([v['start'] for v in secs.values() if v['start'] > secs[s['id']]['end']] + [c['start'] for c in clips if c['start'] > secs[s['id']]['end']]) - secs[s['id']]['end']), 2)} for s in SEG if s.get('midroll')]   # end of the question + 0.3 s (REGELN 12)
for m in midrolls: m['studio_tc'] = tc(m['studio_time']); m['question'] = ' '.join(w['w'] for w in words if w['sec'] == m['take']).split('. ')[-1]
quotes = [{k: c[k] for k in ('id', 'take', 'start', 'end', 'speaker', 'text', 'source')} for c in clips if c['kind'] == 'card']
for q in quotes: q['dur'] = round(q['end'] - q['start'], 3)
quotes = sorted(quotes + list(CARD_SLOTS.values()), key=lambda q: q['start'])   # per-clip quote cards: span = their slot
course = [s for s in SEG if s.get('course')]
# sentences + paragraphs (vo-v3 paragraphs = '\n\n' blocks of the take text; word counts as align_ps.py: whitespace split, tags removed)
sentences, paragraphs = [], []
for s in SEG:
    if s.get('clip'): continue
    ws = [w for w in words if w['sec'] == s['id']]
    pars = [p.split() for p in re.sub(r'\[[^\]]*\]\s*', '', s['text']).split('\n\n') if p.strip()]
    if sum(len(p) for p in pars) != len(ws): print('WARN paragraph word count', s['id'], sum(len(p) for p in pars), len(ws)); pars = [[w['w'] for w in ws]]
    i = 0
    for p in pars:
        pw = ws[i:i + len(p)]; i += len(p)
        paragraphs.append({'take': s['id'], 'sec': s['sec'], 'start': pw[0]['s'], 'end': pw[-1]['e'], 'text': ' '.join(w['w'] for w in pw)})
        cur = []
        for w in pw:
            cur.append(w)
            if re.search(r'[.?!]["”’]?$', w['w']) and w['w'] not in ('A.I.',) or w is pw[-1]:
                sentences.append({'take': s['id'], 'sec': s['sec'], 'start': cur[0]['s'], 'end': cur[-1]['e'], 'text': ' '.join(x['w'] for x in cur)}); cur = []
out = {'duration': total, 'midrolls': midrolls, 'quotes': quotes, 'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None, 'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: a quiet walk, then the 15 s end screen (the music fades out over it)'},
       'channel_calls': {s['id']: {'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in cta},
       'paragraphs': paragraphs, 'sentences': sentences, 'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words;', len(sentences), 'sentences;', len(paragraphs), 'paragraphs; VO ends', round(vo_end, 1))
for m in midrolls: print('midroll', m)
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], 'PLACEHOLDER (silent, no clip wav yet)' if e['placeholder'] else ('QUOTE CARD (narrator take ' + e['take'] + ')' if e['id'] in CARD_SLOTS else 'clip audio'))
json.dump({k: out[k] for k in ('duration', 'end_screen', 'channel_calls', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
