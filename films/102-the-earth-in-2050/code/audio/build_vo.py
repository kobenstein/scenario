#!/usr/bin/env python3
"""Film 102 'The Earth in 2050 If We Get AI Right' · lay the 46 VO takes, the two quote cards and the two interview-clip slots on one timeline
-> vo_master.wav (VO + clip audio) + vo_only.wav (VO alone, for mix.py) + timing.json + slots.json. Template: Film 103 build_vo.py (segments.json from
make_segments.py, word times from align_ps.py = pocketsphinx forced alignment + energy refinement; ElevenLabs v4 takes via fal, voice akQnlreIUIoJxrTrosJj,
stability 0.3, similarity 0.75, seed 4301).
CLIP SLOTS C3 Brockovich (after the lead take t05) · C2 Ritchie (after the lead take t38) (vo-v3.txt [CLIP …]). The lead take always runs: it names the
speaker and works before the clip as well as before the card. Per slot, decided by what exists:
  <clipwav_dir>/<id>.wav exists -> CLIP: slot of kind 'clip' (the clip's own sound and length), CLIP_IN s of air before, CLIP_OUT after.
  no wav (today)                -> ERSATZ: SILENT slot of kind 'ersatz' (ersatz_type 'quote_card') of the clip's length (clips.json dauer_s, C3 13.9 s,
                                   C2 10.4 s): the picture shows the quote card with her own words, no narrator, the music carries it. Same air around it.
  CLIP_PLACEHOLDER=1            -> silent slot of kind 'clip' with the estimated length (layout preview of the clip version).
Everything after a slot moves with it (mid-rolls, subscribe calls, course line, end screen, lines: all recomputed here).
QUOTE CARDS Z1 Liebreich (t11) · Z2 Epstein (t26): the narrator reads the quote; card span = first word of the take to the end of the last sentence
with a quote mark (Z2 stops before 'Some in tech go further').
LINES: one entry per sentence, ids 'H.01' … 'S.23' numbered per chapter (= the row ids of code/tools/shots102.py, checked 1:1), plus the slot rows
C3 / C2 and END. Every word carries its take ('sec' = take id, as in film 103) and its line ('line').
[pause] (segments 'pause'): PAUSE s of air. The three mid-roll questions end their takes: the next take starts MIDROLL_GAP s later (picture cut).
The hook runs into act 1 with the normal paragraph gap (REGELN §3: no pause at the end of the hook).
BREATH: extra air cut into a take at a sentence break; bare year markers ('Twenty thirty.') get YEAR_BREATH automatically.
End: the film ends END_TAIL s after the LAST VO word (~1 s + the 15 s end screen).
usage: build_vo.py <audio_dir> <wav_dir> [clipwav_dir]   (vo-<id>.mp3 / vo-<id>.json in <wav_dir>/dl; wavs go to wav_dir; timing.json + slots.json go to audio_dir)"""
import json, os, re, subprocess, sys
import numpy as np
A = sys.argv[1].rstrip('/'); WAV = sys.argv[2].rstrip('/') if len(sys.argv) > 2 else A; DL = WAV + '/dl'
CW = sys.argv[3].rstrip('/') if len(sys.argv) > 3 else WAV + '/clipwav'; SR = 48000
SEG0 = json.load(open(f'{A}/segments.json'))
LEAD, END_SCREEN = 0.6, 15.0
END_TAIL = float(os.environ.get('END_TAIL', 16.0))   # seconds from the last VO word to the end of the film (END_SCREEN of it is the end screen)
PAUSE, GAP_SUB, GAP_SECTION = 1.5, 0.75, 1.3   # [pause] = a real beat after a reveal (REGELN §5: silence is a script line)
CLIP_IN, CLIP_OUT = 0.9, 0.9   # air before / after a clip slot or its silent card
PLACEHOLDER = os.environ.get('CLIP_PLACEHOLDER') == '1'
ERS = {s['ersatz']: s for s in SEG0 if s.get('ersatz')}   # C3e / C2e: the quote card (text, label, length) that stands in for the clip
LEADS = {s['lead']: s['id'] for s in SEG0 if s.get('lead')}
SEG = []
for s in SEG0:
    if s.get('ersatz'): continue
    if s.get('slot'):
        has = os.path.exists(f"{CW}/{s['id']}.wav"); mode = 'clip' if has or PLACEHOLDER else 'ersatz'
        SEG.append({**s, 'clip': True, 'mode': mode, 'dur': float(s['est_dur']) if mode == 'clip' else float(ERS[s['id']]['dur'])})
    else: SEG.append(s)
LEVELS = {'H': 'HOOK: the Earth in 2050 if we get A.I. right; the valley (clean air, a full river, the quiet data center); today the fight; two camps; both facts are true; something else decides',
          '1': 'THE SCALE, WHAT A.I. TAKES: Louisiana (ten gas plants), C3 Brockovich, all of Japan by 2030, coal and gas, water stress, it drops; efficiency is real but not enough',
          '2': 'WHAT IT GIVES BACK: Japan is 3 %, monsoon forecasts, clean power round the clock, Z1 Liebreich, awake is not a direction, MID-ROLL 1 (which way does it tip?)',
          '3': 'THE RAINFOREST: smallest Amazon loss, a decision did it, the machine speeds up whatever we point it at, the core line, [pause], subscribe 1',
          '4': 'THE RULE: direction first; grid connection only with new clean power for the very hours; Ireland; cap on carbon; sun-wind-batteries vs nuclear-geothermal; MID-ROLL 2 (why isn\'t it happening?)',
          '5': 'WHY NOT YET: limits loosened, the race with China, Z2 Epstein, Tol (a partner, not a brake), the rule costs, 725 billion for fossil fuels',
          '6': 'FROM BELOW: Punjab solar pumps, groundwater sinking, abundant energy is not abundant nature, MID-ROLL 3 (can it still come back?)',
          '7': 'THE TURTLE AND THE DATES: least concern, [pause], 2027 / 2030 / 2035 / 2040, not on track, what you can do, C2 Ritchie, the permits',
          'S': 'CLOSE: 2050 again, what the building stands on, the core line, set it first, subscribe 2, course, the turtle comes ashore'}
SAME_BLOCK = {('H', '1')}   # no section gap between the hook and act 1
CARD_GAP = 0.9
YEAR_BREATH = 0.3
YEARW = {'still', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seven', 'eight', 'nine', 'one', 'two', 'five', 'six', 'three', 'four'}
GAP_AFTER = {}   # per-take override of the gap before that take
MIDROLL_GAP = 1.7
nz = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'"))
def tail_voiced(mp3):
    """seconds in the take where the voice really starts / ends (10-ms frames above -48 dBFS): the TTS tail is silent"""
    x = np.abs(np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-']), np.float32))
    fr = np.array([x[i:i + 160].max() for i in range(0, len(x) - 160, 160)]) > 10 ** (-48 / 20)
    on = np.nonzero(fr)[0]
    return (on[0] * .01, (on[-1] + 1) * .01) if len(on) else (0.0, len(x) / 16000)
def dec(f, ch=1):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-']), np.float32).copy()
# hand fixes of the forced alignment, checked on the energy curve (a word put into the neighbour's sound or a pause put after the wrong word):
# take: [(word index, word, start, end)] in seconds of the take. t29: 'But' sat on the tail of 'share.' (0.5 s too early, the cut of row 5.18 with it).
WORD_FIX = {'t03': [(1, 'America,', 0.21, 0.86), (2, 'a', 1.14, 1.24), (3, 'new', 1.24, 1.55)],
            't18': [(22, 'elsewhere,', 7.83, 8.43), (23, 'the', 8.70, 8.80)],
            't29': [(16, 'share.', 6.90, 7.34), (17, 'But', 7.85, 8.09), (18, 'we', 8.11, 8.22), (19, 'already', 8.22, 8.51)]}
def word_fix(tid, W):
    W = [list(w) for w in W]
    for k, w, a, b in WORD_FIX.get(tid, []):
        assert W[k][0] == w, f'WORD_FIX {tid}: word {k} is {W[k][0]!r}, not {w!r}'
        W[k][1], W[k][2] = a, b
    return W
# breaths cut into a take: (take, 'last word before|first word after', seconds of silence)
BREATH = {'t00': [('fifty.|If', 0.2)]}   # the title line: a beat between the year and the condition
def year_breaths(W):
    """bare year markers ('Twenty thirty.', 'Twenty twenty-seven,', 'Twenty fifty.') get YEAR_BREATH of air after them (a short breath after every year)"""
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
t, secs, words, slots, clips, inputs, delays, missing, breaths = LEAD, {}, [], [], [], [], [], [], []
prev = None
for s in SEG:
    if not s.get('clip'):
        if prev:
            if prev[0] == 'slot': g = CLIP_OUT
            elif prev[1].get('pause'): g = PAUSE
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
            j = json.load(open(f"{DL}/vo-{s['id']}.json")); v0, v1 = tail_voiced(mp3); j['words'] = word_fix(s['id'], j['words'])
        W = [[w, max(a, v0), min(b, v1 + .05)] for w, a, b in j['words']]
        W = [[w, a, max(b, a + .06)] for w, a, b in W]
        x = np.zeros(int((W[-1][2] + .2) * SR), np.float32) if miss else dec(mp3)
        br = BREATH.get(s['id'], []) + year_breaths(W)
        if br: x, W = breathe(x, W, br); breaths += [(s['id'], k, g) for k, g in br]
        sw = re.sub(r'\[[^\]]*\]', ' ', s.get('script', '')).split()
        if sw and len(sw) == len(W): W = [[a2, w[1], w[2]] for a2, w in zip(sw, W)]   # display = script words
        first, last = W[0][1], W[-1][2]
        secs[s['id']] = {'start': round(float(t + first), 3), 'end': round(float(t + last), 3), 'sec': s['sec'], **({'cta': True} if s.get('cta') else {}),
                         **({'course': True} if s.get('course') else {}), **({'lead_for': s['lead']} if s.get('lead') else {}), **({'pause_after': True} if s.get('pause') else {}),
                         **({'midroll_after': True} if s.get('midroll') else {})}
        for w, a, b in W: words.append({'w': w, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        if s.get('card'):   # quote card: the narrator reads the quote; card span = take start .. end of the last sentence with a quote mark
            ws = [x for x in words if x['sec'] == s['id']]
            qi = max(i for i, x in enumerate(ws) if re.search(r'["”“]', x['w']))
            while qi < len(ws) - 1 and not re.search(r'[.?!]["”’]*$', ws[qi]['w']): qi += 1
            parts = [p.strip(' "“”') for p in s['card_quote'].split(' · ')]
            clips.append({'id': s['card'], 'take': s['id'], 'kind': 'card', 'sec': s['sec'], 'start': ws[0]['s'], 'end': ws[qi]['e'], 'under': True, 'speaker': s['speaker'],
                          'text': ' · '.join(parts), 'parts': parts, 'read': ' '.join(x['w'] for x in ws[:qi + 1]), 'source': s['card_source']})
        inputs.append(x); delays.append(t)
        t += last; prev = ('take', s)
    else:
        cw = f"{CW}/{s['id']}.wav"; has = os.path.exists(cw)
        d = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', cw])), 3) if has else s['dur']
        if prev and prev[0] == 'take': t += CLIP_IN
        k = s['id']; ec = ERS[k]
        e = {'id': k, 'kind': s['mode'], 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + d, 3), 'dur': d, 'under': False, 'placeholder': not has,
             'speaker': s['speaker'], 'role': s.get('role'), 'source': s['source'], 'tc_note': s.get('tc_note'), 'lead_take': LEADS.get(k), 'lower_third': s.get('lower_third'),
             'wording': s.get('wording')}
        if s['mode'] == 'ersatz':
            e.update({'ersatz_type': 'quote_card', 'silent': True, 'quote': ec['quote'], 'card_label': ec['card_label'],
                      'note': f"no clip yet: a SILENT quote card of the clip's length (her words in the picture, no narrator). With <clipwav>/{k}.wav, rerun.sh puts the clip here "
                              '(its own length) and everything after moves.'})
        meta = f"{CW}/{k}.json"   # clips_wav.py: the trim inside <ROOT>clips/<id>.mp4 (the picture uses the same in/out)
        if has and os.path.exists(meta): e.update({kk: v for kk, v in json.load(open(meta)).items() if kk in ('file', 'file_in_s', 'file_out_s')})
        slots.append(e); clips.append({kk: e[kk] for kk in ('id', 'kind', 'sec', 'start', 'end', 'under', 'speaker', 'placeholder')})
        t += d; prev = ('slot', s)
slots.sort(key=lambda e: e['start'])
for i in range(len(words) - 1):   # the 60-ms minimum word length must not run into the next word
    if words[i]['e'] > words[i + 1]['s']: words[i]['e'] = round(max(words[i]['s'] + .02, words[i + 1]['s'] - .005), 3)
# lines: one per sentence (the row ids of code/tools/shots102.py): a sentence ends at . ? ! (closing quotes allowed), 'A.I.' only before a capital; every take ends one
lines, cnt, cur = [], {}, []
for i, w in enumerate(words):
    cur.append(w); nx = words[i + 1] if i + 1 < len(words) else None
    core = re.sub(r'["”’\')\]]+$', '', w['w']); end = core.endswith(('.', '?', '!'))
    if end and core.endswith('A.I.') and nx and nx['sec'] == w['sec'] and not re.sub(r'^[^A-Za-z0-9]+', '', nx['w'])[:1].isupper(): end = False
    if nx is None or nx['sec'] != w['sec']: end = True
    if end:
        c = secs[w['sec']]['sec']; cnt[c] = cnt.get(c, 0) + 1; lid = f'{c}.{cnt[c]:02d}'
        for x in cur: x['line'] = lid
        lines.append({'id': lid, 'kind': 'vo', 'sec': c, 'take': w['sec'], 'start': cur[0]['s'], 'end': cur[-1]['e'], 'text': ' '.join(x['w'] for x in cur)})
        cur = []
for c in clips:
    if c['kind'] == 'card':
        for l in lines:
            if l['kind'] == 'vo' and l['start'] >= c['start'] - 1e-3 and l['end'] <= c['end'] + 1e-3: l['card'] = c['id']
for e in slots: lines.append({'id': e['id'], 'kind': 'slot', 'slot_kind': e['kind'], 'sec': e['sec'], 'start': e['start'], 'end': e['end'], 'speaker': e['speaker'], 'text': e.get('quote') or e.get('wording')})
lines.sort(key=lambda l: l['start'])
cta = [s for s in SEG if s.get('cta')]
vo_end = max(v['end'] for v in secs.values()); total = round(vo_end + END_TAIL, 3); end_start = round(total - END_SCREEN, 3)
lines.append({'id': 'END', 'kind': 'end_screen', 'sec': 'S', 'start': end_start, 'end': total, 'text': ''})
for a, b in zip(lines, lines[1:]): a['gap_after'] = round(b['start'] - a['end'], 3)
lines[-1]['gap_after'] = 0.0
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
    if not os.path.exists(f): print('no clip wav', f, '->', 'silent quote card (ERSATZ)' if e['kind'] == 'ersatz' else 'silent placeholder'); continue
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
for e in slots: levels[e['sec']]['end'] = max(levels[e['sec']]['end'], e['end'])
clips.sort(key=lambda c: c['start'])
tc = lambda x: f"{int(x // 60)}:{int(x % 60):02d}:{min(29, int(round((x % 1) * 30))):02d}"
midrolls = []
for s in SEG:
    if not s.get('midroll'): continue
    q = secs[s['id']]['end']; nxt = min([v['start'] for v in secs.values() if v['start'] > q] + [c['start'] for c in clips if c['start'] > q])
    ql = [l for l in lines if l.get('take') == s['id']][-1]
    midrolls.append({'take': s['id'], 'line': ql['id'], 'question': ql['text'], 'question_end': float(q), 'studio_time': round(float(q) + 0.3, 2), 'studio_tc': tc(round(float(q) + 0.3, 2)), 'air_after': round(float(nxt - q), 2)})   # end of the question + 0.3 s (REGELN §12)
quotes = [{k: c[k] for k in ('id', 'take', 'start', 'end', 'speaker', 'text', 'parts', 'read', 'source')} for c in clips if c['kind'] == 'card']
for q in quotes: q['dur'] = round(q['end'] - q['start'], 3)
course = [s for s in SEG if s.get('course')]
out = {'film': '102 The Earth in 2050 If We Get AI Right', 'version': 'ERSATZ (quote cards in the clip slots)' if any(e['kind'] == 'ersatz' for e in slots) else ('CLIP PLACEHOLDER' if PLACEHOLDER else 'CLIPS'),
       'format': 'sections = VO takes t00…t45 (.sec = chapter H,1..7,S); words[].sec = take, words[].line = sentence row id; lines = one row per sentence (ids = code/tools/shots102.py rows) + slot rows C3/C2 + END; '
                 'clips = quote cards Z1/Z2 (kind card, narrator reads) + slots C3/C2 (kind ersatz = silent quote card today, clip later); quotes = Z1/Z2 only.',
       'duration': total, 'midrolls': midrolls, 'quotes': quotes, 'course_line': {'take': course[0]['id'], 'start': secs[course[0]['id']]['start'], 'end': secs[course[0]['id']]['end']} if course else None,
       'missing_takes': missing, 'placeholder_clips': [e['id'] for e in slots if e['placeholder']], 'levels': levels, 'sections': secs, 'clips': clips, 'slots': slots,
       'end_screen': {'start': round(end_start, 3), 'dur': END_SCREEN, 'end': total, 'call': cta[-1]['id'], 'call_start': secs[cta[-1]['id']]['start'], 'call_end': secs[cta[-1]['id']]['end'],
                      'last_word_end': round(vo_end, 3), 'tail_after_vo': END_TAIL, 'note': 'after the last VO word: ~1 s, then the 15 s end screen (the music fades out over it, the night surf stays)'},
       'channel_calls': {s['id']: {'start': secs[s['id']]['start'], 'end': secs[s['id']]['end']} for s in cta},
       'breaths': [{'take': a, 'at': k, 'add_s': g} for a, k, g in breaths],
       'lines': lines, 'words': words}
json.dump(out, open(f'{A}/timing.json', 'w'), indent=0, ensure_ascii=False)
print('duration', total, 's;', len(words), 'words;', len([l for l in lines if l['kind'] == 'vo']), 'sentence lines; VO ends', round(vo_end, 2))
for m in midrolls: print('midroll', m['line'], m['question_end'], m['studio_time'], m['studio_tc'], 'air', m['air_after'])
for e in slots: print('slot', e['id'], e['sec'], e['start'], e['end'], e['dur'], {'ersatz': 'ERSATZ (silent quote card)', 'clip': 'PLACEHOLDER (silent)' if e['placeholder'] else 'clip audio'}[e['kind']])
for q in quotes: print('card', q['id'], q['start'], q['end'], q['read'][:60])
json.dump({k: out[k] for k in ('duration', 'version', 'end_screen', 'channel_calls', 'slots', 'clips')}, open(f'{A}/slots.json', 'w'), indent=1, ensure_ascii=False)
