#!/usr/bin/env python3
"""Film 97 'Your Job in 2050 If We Get AI Right' · lay the VO takes and the four interview clip slots on one timeline -> vo_master.wav (VO + clip audio)
+ vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 95 build_vo.py (segments.json from make_segments.py, word times from align_ps.py =
pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
Takes are stored by KEY (hash of the take text + voice settings): dl/vo-<key>.mp3 / .json, so a changed sentence only needs its own take re-rendered.
CLIPS: the four [CLIP Cx] lines of vo-v6 (C3 Schor · C1 Acemoglu · C6 Crabtree-Ireland · C5 Sandel) are NOT voiced: each is a slot of kind 'clip'
(own time on the timeline, original sound), CLIP_IN s of air before and CLIP_OUT s after. A slot with <clipwav_dir>/<id>.wav (clips_wav.py) takes ITS duration;
without it the slot is a SILENT PLACEHOLDER of CLIP_DUR (C3 6.3 · C1 8.0 · C6 5.3 · C5 9.0 s). Everything after a slot moves with it (mid-rolls, subscribe calls,
course line, end screen: all recomputed here). The clip sound is matched to the voice's speech level (rms of the voiced samples).
[pause] in the script (segments.json 'pauses' = word index inside the take, 'pause_after' = after the take): PAUSE_S of silence at that point.
The three [MID-ROLL] markers end their takes: the next take starts MIDROLL_GAP s later (picture cut). End: the film ends END_TAIL s after the LAST VO word
(~1 s + the 15 s end screen).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<key>.mp3 / vo-<key>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json'))
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
GAP_SUB, GAP_SECTION = 0.75, 1.3
PAUSE_S = 0.8   # [pause] in vo-v6: 0.8 s of silence (inside a take: the gap between the two words is topped up to PAUSE_S, at least +0.25 s)
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot (the quote cards had 0.9 s too)
CLIP_DUR = {'C3': 6.3, 'C1': 8.0, 'C6': 5.3, 'C5': 9.0}   # placeholder lengths = the source spans in skript/clips.json
CFG = json.load(open(f'{A}/clips_cfg.json')) if os.path.exists(f'{A}/clips_cfg.json') else {}
SEG = [{**s, 'dur': CLIP_DUR[s['id']], **{k: CFG.get(s['id'], {}).get(k) for k in ('speaker', 'source') if CFG.get(s['id'], {}).get(k)}} if s.get('clip') else s for s in SEG]
LEVELS = {'H': 'HOOK: Monday morning 2050, rent paid, work you chose; AI saves hours but days get longer; same machines, different deals; a negotiation',
          '1': 'MUSK: work optional vs unnecessary; core line: work becomes a choice the day you can afford to say no',
          '2': 'THE TIMESHEET: four empty lines, the box at the bottom',
          '3': 'LINE 1 no to the fifth day: Belgium, Danish study, MID-ROLL 1, 4-day-week trials (C3 Schor clip), Mexico, OpenAI 32 h, subscribe 1',
          '4': 'LINE 2 no to being dropped: 52 and replaced, training past 55, Singapore, electricians, MID-ROLL 2',
          '5': 'LINE 3 no to AI used against you: Acemoglu (C1 clip), Hymer agreement, dockworkers, actors (C6 Crabtree-Ireland clip)',
          '6': 'LINE 4 no to a job you would rather leave: the floor, the box reads your choice, MID-ROLL 3',
          '7': 'DIGNITY: Sandel (C5 clip), the good 2050 is not a world without work',
          '8': 'THE PRICE + THE PATH: none of this is free; Mexico 2027/2030, 2035, 2040, 2050',
          '9': 'WHAT YOU CAN DO + CLOSE: write the hours down, ask for an agreement, learn before 55, ask for the plan, core line, subscribe 2, course, Monday 2050, next film'}
SAME_BLOCK = set()
CARD_GAP = 0.9
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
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
def silence_at(x, W, ins):
    """ins: [(k, g)] = put g s of silence between word k-1 and word k (cut at the quietest 10 ms around the boundary); later words move by g"""
    for k, g in sorted(ins, reverse=True):
        if g <= 0 or not 0 < k < len(W): continue
        a, b = W[k - 1][2] - .08, W[k][1] + .06; hop = SR // 100
        fr = [float(np.sqrt(np.mean(x[i:i + hop] ** 2))) for i in range(int(a * SR), max(int(b * SR), int(a * SR) + hop), hop)]
        c = int(a * SR) + hop * int(np.argmin(fr)) + hop // 2
        x = np.concatenate([x[:c], np.zeros(int(g * SR), np.float32), x[c:]])
        W = [w if i < k else [w[0], round(w[1] + g, 3), round(w[2] + g, 3)] for i, w in enumerate(W)]
    return x, W
def by_word(W, pairs):
    """year_breaths gives 'prev|next' word pairs -> word indexes"""
    return [(next(i for i in range(1, len(W)) if W[i - 1][0] == k.split('|')[0] and W[i][0] == k.split('|')[1]), g) for k, g in pairs]
t, secs, words, slots, clips, inputs, delays, missing = LEAD, {}, [], [], [], [], [], []
prev = None
for s in SEG:
    if not s.get('clip'):
        if prev:
            if prev[0] == 'slot': g = CLIP_OUT
            else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] and (prev[1]['sec'], s['sec']) not in SAME_BLOCK else GAP_SUB
            if prev[0] == 'take' and prev[1].get('midroll'): g = max(g, MIDROLL_GAP)
            if prev[0] == 'take' and prev[1].get('pause_after'): g = max(g, GAP_SUB + PAUSE_S)
            t += g
        mp3 = f"{DL}/vo-{s['key']}.mp3"; miss = not os.path.exists(mp3)
        if miss:   # no take: silent placeholder, word times spread over the est. duration by characters
            ws = [w for w in re.sub(r'\[[^\]]*\]', ' ', s['text']).split()]; dur = s['chars'] / 14.4; L = np.cumsum([0] + [len(w) + 1 for w in ws]) / (sum(len(w) + 1 for w in ws))
            j = {'words': [[w, round(.1 + (dur - .2) * L[i], 3), round(.1 + (dur - .2) * L[i + 1] - .05, 3)] for i, w in enumerate(ws)]}; v0, v1 = .1, dur - .1; missing.append(s['id'])
        else:
            j = json.load(open(f"{DL}/vo-{s['key']}.json")); v0, v1 = tail_voiced(mp3)
        W = [[w, max(a, v0), min(b, v1 + .05)] for w, a, b in j['words']]
        W = [[w, a, max(b, a + .06)] for w, a, b in W]
        x = np.zeros(int((W[-1][2] + .2) * SR), np.float32) if miss else dec(mp3)
        br = by_word(W, year_breaths(W)) + [(k, max(0.25, PAUSE_S - (W[k][1] - W[k - 1][2]))) for k in s.get('pauses', []) if 0 < k < len(W)]
        if br: x, W = silence_at(x, W, br)
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {})}
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"; ph = not os.path.exists(cw)
        d = s['dur'] if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
        if prev and prev[0] == 'take': t += CLIP_IN
        e = {'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph, **{k: s[k] for k in ('speaker', 'source', 'quote') if k in s}}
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
midrolls = [{'n': n + 1, 'take': s['id'], 'question_end': float(secs[s['id']]['end']), 'studio_time': round(float(secs[s['id']]['end']) + 0.3, 2), 'air_after': round(float(min([v['start'] for v in secs.values() if v['start'] > secs[s['id']]['end']] + [c['start'] for c in clips if c['start'] > secs[s['id']]['end']]) - secs[s['id']]['end']), 2)} for n, s in enumerate([s for s in SEG if s.get('midroll')])]   # end of the question + 0.3 s (REGELN 12)
for m in midrolls: m['studio_tc'] = tc(m['studio_time']); m['question'] = re.split(r'(?<=[.?!])\s+(?=[A-Z])', ' '.join(w['w'] for w in words if w['sec'] == m['take']).replace('A.I. ', 'A.I.\u00a0'))[-1].replace('\u00a0', ' ')
quotes = [{k: c[k] for k in ('id', 'take', 'start', 'end', 'speaker', 'text', 'source')} for c in clips if c['kind'] == 'card']
for q in quotes: q['dur'] = round(q['end'] - q['start'], 3)
course = [s for s in SEG if s.get('course')]
def subscribe_words(sid):
    """span of the words 'Then subscribe.' inside a channel call (the on-screen subscribe button)"""
    ws = [w for w in words if w['sec'] == sid]; i = max(k for k, w in enumerate(ws) if w['w'].lower() == 'then')
    return {'subscribe_start': ws[i]['s'], 'subscribe_end': ws[-1]['e']}
out = {'duration': total, 'midrolls': midrolls, 'quotes': quotes, 'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None, 'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: a quiet walk, then the 15 s end screen (the music fades out over it)'},
       'channel_calls': {s['id']: {'n': n + 1, 'start': secs[s['id']]['start'], 'end': secs[s['id']]['end'], **subscribe_words(s['id'])} for n, s in enumerate(cta)},
       'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words; VO ends', round(vo_end, 1))
for m in midrolls: print('midroll', m)
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], 'PLACEHOLDER (silent, no clip wav yet)' if e['placeholder'] else 'clip audio')
json.dump({k: out[k] for k in ('duration', 'end_screen', 'channel_calls', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
