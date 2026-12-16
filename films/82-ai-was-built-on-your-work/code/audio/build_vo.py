#!/usr/bin/env python3
"""Film 82 'AI Was Built on Your Work' · lay the VO takes and the three interview clip slots on one timeline -> vo_master.wav (VO + clip audio)
+ vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 103 build_vo.py (segments.json from make_segments.py, word times from align_ps.py =
pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity 0.75, seed 4301).
CLIPS K2 Altman · K1 Prince · K3 Miller (in that order in the film; vo-v4.txt [CLIP]/[ERSATZ]). Per clip, decided by what exists:
  <clipwav_dir>/<id>.wav exists   -> CLIP mode: lead-in take ('lead': Kx, names the speaker) + slot of kind 'clip' (the clip's own sound and length,
                                     CLIP_IN s air before, CLIP_OUT after); the ersatz take is dropped.
  no wav (today)                  -> ERSATZ mode: lead take + ersatz take ('ersatz': Kx). slots.json still lists the slot with kind 'ersatz' and the span
                                     of the ersatz take (that is where the clip goes later; everything after moves then).
  Film 82: every lead take has lead_mode 'both' (the ERSATZ lines say 'his'/'the foundation's', so the naming sentence is spoken in both versions);
  lead_mode 'clip' (film 103 behaviour) drops the lead take in ERSATZ mode.
  CLIP_PLACEHOLDER=1              -> lead take + SILENT slot of CLIP_DUR (layout preview of the clip version).
Everything after a slot moves with it (mid-rolls, subscribe calls, course line, end screen: all recomputed here).
BREATH: extra air cut into a take at a sentence break.
The three mid-roll questions end their takes: the next take starts MIDROLL_GAP s later (picture cut). End: the film ends END_TAIL s after the LAST VO word (~1 s + the 15 s end screen).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG = json.load(open(f'{A}/segments.json'))
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION = 1.2, 0.75, 1.3
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot (the quote cards had 0.9 s too)
CLIP_DUR = {'K1': 9.0, 'K2': 10.0, 'K3': 8.0}   # placeholder lengths (estimates; ZEITMARKE OFFEN in vo-v4.txt)
PLACEHOLDER = os.environ.get('CLIP_PLACEHOLDER') == '1'
MODE = {s['id']: ('clip' if os.path.exists(f"{CW}/{s['id']}.wav") or PLACEHOLDER else 'ersatz') for s in SEG if s.get('slot')}
ERSATZ_SLOTS = {}
_seg = []
for s in SEG:
    k = s.get('lead') or s.get('ersatz') or (s['id'] if s.get('slot') else None)
    if k is None: _seg.append(s); continue
    m = MODE[k]
    if s.get('slot'):
        if m == 'clip': _seg.append({'id': k, 'sec': s['sec'], 'clip': True, 'dur': CLIP_DUR[k], 'speaker': s['speaker'], 'org': s.get('org', ''), 'source': s['source'], 'topic': s.get('topic', '')})
        else: ERSATZ_SLOTS[k] = s
    elif s.get('lead') and (m == 'clip' or s.get('lead_mode') == 'both'): _seg.append(s)
    elif s.get('ersatz') and m == 'ersatz': _seg.append(s)
SEG = _seg
LEVELS = {'H': 'HOOK: A.I. was built on your work, your forum answer / review / photo, nobody asked, what are you owed, some get paid, not you, a share for everyone, core line',
          '1': 'THE BUILDERS KNEW: Meta/LinkedIn train on your posts, Microsoft memo (largest theft of labor), Microsoft distances itself, fair use + K2 Altman, money moves (Anthropic deal, Reddit, Cloudflare), who gets paid, K1 Prince, MID-ROLL 1',
          '2': 'WHY A CHECK NEVER REACHES YOU: Reddit proposal, no contract, second problem, doom loop (Stack Overflow, Wikipedia + K3 Miller), model collapse + one human data point, Mercor, a debt that keeps growing, MID-ROLL 2',
          '3': 'ALASKA: oil belongs to everyone, a yearly dividend (1,200 dollars), what owners get, human writing is the raw material, a public share of A.I., subscribe 1',
          '4': 'THE PLANS ON THE TABLE: OpenAI Public Wealth Fund, Anthropic 5 percent fund, Trump public stake, Sanders, South Korea, promises not contracts, MID-ROLL 3',
          '5': 'THE CATCH: fund vs payout, one condition (same share for every person), the strongest objection (a share is not a price)',
          '6': 'WHAT YOU CAN DO + CLOSE: switch off training, keep sharing under your name, ask one question, a morning a few years from now, core line, subscribe 2, course line'}
SAME_BLOCK = set()
CARD_GAP = 0.9
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
GAP_AFTER = {}   # text-v3 'Für die Hörfassung': no pause after the hook question   # the three [MID-ROLL] questions end their takes (segments.json 'midroll'): the next take gets MIDROLL_GAP s of air for the picture cut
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
BREATH = {'t07': [('us.|So', 0.35)], 't49': [('us.|So', 0.35)]}   # film 82: the core line runs ~215 wpm; a beat between its two halves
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
prev = None
for s in SEG:
    if not s.get('clip'):
        if prev:
            if prev[1].get('pause'): g = PAUSE
            elif prev[0] == 'slot': g = CLIP_OUT
            else: g = GAP_SECTION if prev[1]['sec'] != s['sec'] and (prev[1]['sec'], s['sec']) not in SAME_BLOCK else GAP_SUB
            if s.get('card') or (prev[0] == 'take' and prev[1].get('card')): g = max(g, CARD_GAP)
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
        br = BREATH.get(s['id'], []) + year_breaths(W)
        if br: x, W = breathe(x, W, br)
        sw = re.sub(r'\[[^\]]*\]', ' ', s.get('script', '')).split()
        if sw and len(sw) == len(W): W = [[a2, w[1], w[2]] for a2, w in zip(sw, W)]   # display = script words (VOICE_FIX undone)
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {})}
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        if s.get('ersatz'):   # ersatz take: narrator line in place of lead-in + clip; its span = the slot where the clip goes later
            k = s['ersatz']; sl = ERSATZ_SLOTS.get(k, {})
            q = {'id': k, 'take': s['id'], 'kind': 'ersatz', 'sec': s['sec'], 'start': round(t + W[0][1], 3), 'end': round(t + W[-1][2], 3), 'under': True, 'speaker': sl.get('speaker'), 'text': re.sub(r'A\.I\.$', 'AI.', s.get('script', s['text'])).replace('A.I.', 'AI'), 'source': sl.get('source')}
            clips.append(q)
        if s.get('card'):   # quote card: the narrator reads the quote words; the card span = the whole take
            ws = [x for x in words if x['sec'] == s['id']]
            q = {'id': s['card'], 'take': s['id'], 'kind': 'card', 'sec': s['sec'], 'start': ws[0]['s'], 'end': ws[-1]['e'], 'under': True, 'speaker': s['speaker'], 'text': s['text'].replace('A.I.', 'AI'), 'source': s['source']}
            clips.append(q)
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"; ph = not os.path.exists(cw)
        d = s['dur'] if ph else round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3)
        if prev and prev[0] == 'take': t += CLIP_IN
        e = {'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': ph, **{k: s[k] for k in ('take', 'speaker', 'org', 'source', 'topic') if k in s}}
        meta = f"{CW}/{s['id']}.json"   # clips_wav.py: the trim inside <ROOT>clips/<id>.mp4 (the picture uses the same in/out)
        if not ph and os.path.exists(meta): e.update({k: v for k, v in json.load(open(meta)).items() if k in ('file', 'file_in_s', 'file_out_s')})
        slots.append(e); clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')})
        t += d; prev = ('slot', s)
for q in [c for c in clips if c['kind'] == 'ersatz']:   # ERSATZ mode: the slot stays listed (kind 'ersatz', span of the ersatz take) so picture + later clip know the spot
    sl = ERSATZ_SLOTS.get(q['id'], {}); lead = next((x.get('script', x['text']) for x in json.load(open(f'{A}/segments.json')) if x.get('lead') == q['id']), None)
    slots.append({'id': q['id'], 'kind': 'ersatz', 'sec': q['sec'], 'start': q['start'], 'end': q['end'], 'dur': round(q['end'] - q['start'], 3), 'under': True, 'placeholder': True, 'take': q['take'],
                  'speaker': sl.get('speaker'), 'org': sl.get('org'), 'source': sl.get('source'), 'topic': sl.get('topic'), 'ersatz_text': q['text'], 'lead_take_for_clip': lead,
                  'note': 'no clip yet: the narrator says the ersatz line. With <clipwav>/' + q['id'] + '.wav, rerun.sh puts lead take + clip here and everything after moves.'})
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
midrolls = [{'take': s['id'], 'question_end': float(secs[s['id']]['end']), 'studio_time': round(float(secs[s['id']]['end']) + 0.3, 2), 'air_after': round(float(min([v['start'] for v in secs.values() if v['start'] > secs[s['id']]['end']] + [c['start'] for c in clips if c['start'] > secs[s['id']]['end']]) - secs[s['id']]['end']), 2)} for s in SEG if s.get('midroll')]   # end of the question + 0.3 s (REGELN 12)
for m in midrolls: m['studio_tc'] = tc(m['studio_time']); m['question'] = ' '.join(w['w'] for w in words if w['sec'] == m['take']).split('. ')[-1]
quotes = [{k: c[k] for k in ('id', 'take', 'start', 'end', 'speaker', 'text', 'source')} for c in clips if c['kind'] in ('card', 'ersatz')]
for q in quotes: q['dur'] = round(q['end'] - q['start'], 3)
course = [s for s in SEG if s.get('course')]
out = {'duration': total, 'midrolls': midrolls, 'quotes': quotes, 'course_line': {'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None, 'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'tail_after_vo': END_TAIL, 'note': 'after the last VO word: a quiet walk, then the 15 s end screen (the music fades out over it)'},
       'channel_calls': {s['id']: {'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in cta},
       'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words; VO ends', round(vo_end, 1))
for m in midrolls: print('midroll', m)
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], ('ERSATZ (narrator line, no clip yet)' if e['kind'] == 'ersatz' else 'PLACEHOLDER (silent, no clip wav yet)') if e['placeholder'] else 'clip audio')
json.dump({k: out[k] for k in ('duration', 'end_screen', 'channel_calls', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
