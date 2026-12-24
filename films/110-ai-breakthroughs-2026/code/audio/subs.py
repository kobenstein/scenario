#!/usr/bin/env python3
"""Film 110 (template: film 115 / 103 / 95 subs.py) · timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Channel burn-in standard (REGELN 14.4: ASS FontSize 19 on 384x288, Outline 1.4, MarginV 20), every cue ONE line of <= 34 characters (longer sentences are split
into consecutive cues), so never more than 2 lines on screen. Plain Inter, cream (#F3EFE2).
Film 110: figures as digits — the countdown titles ('Number thirty.' -> 'Number 30.', 'Twenty-nine.' -> '29.', 'Six.' -> '6.') and every spoken number from ten up
('three hundred and eighty-four tries' -> '384 tries', 'nine hundred thousand' -> '900,000', 'forty-six billion' -> '46 billion'); smaller numbers stay words.
'artificial intelligence' stays spelled out, as spoken (REGELN 5.4 would allow 'AI' in subtitles; kept as in film 115).
Clip slots (kind 'clip') get the speaker's words from clip_cues.json (clips_json.py; NOT clips.json, which belongs to the clip agent); an ERSATZ slot is narrator VO
and is subtitled from its words like any take."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('fifty-thousand-dollar', '$50,000'), ('sixty-nine dollars', '$69'), ('sixty-three percent', '63%'), ('two thousands', '2000s'), ('of every hundred', 'of every 100'), ('twenty twenty-one', '2021'), ('twenty twenty-two', '2022'), ('twenty twenty-three', '2023'), ('twenty twenty-four', '2024'), ('twenty twenty-five', '2025'), ('twenty twenty-six', '2026'), ('twenty twenty-seven', '2027'), ('twenty twenty-eight', '2028'), ('twenty twenty-nine', '2029'), ('twenty thirty-one', '2031'), ('twenty thirty-two', '2032'), ('twenty thirty-three', '2033'), ('twenty thirty-four', '2034'), ('twenty thirty-five', '2035'), ('twenty thirty-six', '2036'), ('twenty thirty-seven', '2037'), ('twenty thirty-eight', '2038'), ('twenty thirty-nine', '2039'), ('twenty forty-one', '2041'), ('twenty forty-two', '2042'), ('twenty forty-three', '2043'), ('twenty forty-four', '2044'), ('twenty forty-five', '2045'), ('twenty forty-six', '2046'), ('twenty forty-seven', '2047'), ('twenty forty-eight', '2048'), ('twenty forty-nine', '2049'), ('twenty fifty-one', '2051'), ('twenty fifty-two', '2052'), ('twenty fifty-three', '2053'), ('twenty fifty-four', '2054'), ('twenty fifty-five', '2055'), ('twenty fifty-six', '2056'), ('twenty fifty-seven', '2057'), ('twenty fifty-eight', '2058'), ('twenty fifty-nine', '2059'), ('twenty twenty', '2020'), ('twenty thirty', '2030'), ('twenty forty', '2040'), ('twenty fifty', '2050'), ('twenty sixties', '2060s'), ('nineteen ninety', '1990'), ('a hundred thousand', '100,000'), ('twenty nineteen', '2019'), ('eighteen thousand', '18,000'), ('sixty to ninety', '60 to 90'), ('G\\.D\\.P\\.', 'GDP'), ('E\\.T\\.H\\.', 'ETH'), ("A\\.I\\.'s", "AI's"), ('A\\.I\\.', 'AI')]   # film 103: + 2019, 18,000, 60 to 90, GDP, ETH, AI's   # film 95: years spoken as words for the voice -> digits (2027, 2050, the 2060s, 1990), 100,000 riders, 'A.I.' -> 'AI'
def fix(s):
    for a, b in NUM: s = re.sub(r'\b' + a + r'\b', b, s, flags=re.I)
    return s
MAX = 34   # one line at the large size (~72 px on 1080p), Jakob 2026-10-21
FN = set('a an the to of and or that in on for was is it its by with as at from than but if we our'.split())
def length(ws): return len(fix(' '.join(x['w'] for x in ws)))
def split(ws):
    if length(ws) <= MAX or len(ws) < 2: return [ws]
    best, bi = 1e9, 1
    for k in range(1, len(ws)):
        L, R = ws[:k], ws[k:]
        c = abs(length(L) - length(R)) + (0 if not ws[k - 1]['w'].endswith((',', ';', ':')) else -25)
        c += 30 if ws[k - 1]['w'].lower() in FN else 0
        c += 40 if len(R) < 3 or len(L) < 3 else 0
        if c < best: best, bi = c, k
    return split(ws[:bi]) + split(ws[bi:])
# hand-made breaks where the balanced split would cut a phrase: sentence text -> cue texts, same words in order
BREAKS = {}   # Film 54: none, the balanced split is used (add 'sentence': ['piece', ...] where it cuts a phrase badly)
def pieces(snt):
    k = ' '.join(x['w'] for x in snt)
    if k not in BREAKS: return split(snt)
    out, i = [], 0
    for p in BREAKS[k]:   # consume merged words until they spell the piece (a merged number like "$96 billion" is one word with a space)
        j = i + 1
        while j < len(snt) and ' '.join(x['w'] for x in snt[i:j]) != p: j += 1
        out.append(snt[i:j]); i = j
    assert i == len(snt) and [' '.join(x['w'] for x in c) for c in out] == BREAKS[k], k
    return out
# Film 8: merge spoken numbers into one token before splitting, so "five hundred and sixty thousand" becomes "560,000" even across cue breaks
def merge(W):
    out, i = [], 0
    while i < len(W):
        for a, b in NUM:
            k = len(a.replace('\\', '').split())
            seg = W[i:i + k]
            m = re.fullmatch('(' + a + r')([.,?!:;]?["”]?)', ' '.join(x['w'] for x in seg), flags=re.I) if len(seg) == k else None
            if m:   # Film 16: only punctuation after the pattern is kept (so "A.I." does not leave a stray dot)
                p = m.group(2); nx = W[i + k]['w'] if i + k < len(W) else ''
                if a.endswith('\\.') and not p and (not nx or (nx[0].isupper() and W[i + k]['sec'] == seg[-1]['sec'])) and nx not in ('I', 'Claude', 'Right.'): p = '.'   # Film 59: 'A.I. You' ends a sentence
                out.append({**seg[0], 'w': b + p, 'e': seg[-1]['e']}); i += k; break
        else: out.append(W[i]); i += 1
    return out
W = merge(W)
# Film 110: number words -> digits (countdown titles always, everything else from ten up)
UNITS = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
TENS = {w: 10 * i for i, w in enumerate('_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split()) if w != '_'}
SCALE = {'hundred': 100, 'thousand': 1000, 'million': 10 ** 6, 'billion': 10 ** 9}
ENTRY = set()
try: ENTRY = {s_['id'] for s_ in json.load(open(A + 'segments.json')) if s_.get('entry')}
except FileNotFoundError: pass
def core(w): return re.sub(r'^["“(]+|[.,?!:;"”)]+$', '', w).lower()
def numval(c):
    if c in UNITS: return UNITS[c]
    if c in TENS: return TENS[c]
    m = re.fullmatch(r'([a-z]+)-([a-z]+)', c)
    if m and m.group(1) in TENS and m.group(2) in UNITS and 0 < UNITS[m.group(2)] < 10: return TENS[m.group(1)] + UNITS[m.group(2)]
    return None
def numerize(W):
    out, i = [], 0
    while i < len(W):
        j, toks = i, []
        while j < len(W):   # the longest run of number words (with 'a' in front of a scale and 'and' after one), stopping after a word with punctuation
            c = core(W[j]['w']); nxt = core(W[j + 1]['w']) if j + 1 < len(W) else ''
            ok = numval(c) is not None or c in SCALE or (c == 'a' and not toks and nxt in SCALE) or (c == 'and' and toks and toks[-1] in SCALE and numval(nxt) is not None)
            if not ok or (toks and W[j]['sec'] != W[j - 1]['sec']): break
            toks.append(c); j += 1
            if re.search(r'[.,?!:;"”]$', W[j - 1]['w']): break
        while toks and toks[-1] in ('a', 'and'): toks.pop(); j -= 1
        if not toks or all(t in ('a', 'and') for t in toks): out.append(W[i]); i += 1; continue
        total = cur = 0
        for t in toks:
            if t in ('a',): cur = 1
            elif t == 'and': pass
            elif t == 'hundred': cur = (cur or 1) * 100
            elif t in SCALE: total += (cur or 1) * SCALE[t]; cur = 0
            else: cur += numval(t)
        v = total + cur
        first = i == 0 or W[i - 1]['sec'] != W[i]['sec']
        title = W[i]['sec'] in ENTRY and (first or (i > 0 and core(W[i - 1]['w']) == 'number' and (i < 2 or W[i - 2]['sec'] != W[i]['sec'])))
        if v >= 10 or title:
            last = W[j - 1]['w']; m = re.search(r'[.,?!:;"”]+$', last); p = m.group(0) if m else ''
            if toks[-1] in ('million', 'billion') and v % SCALE[toks[-1]] == 0: d = f"{v // SCALE[toks[-1]]:,} {toks[-1]}"
            else: d = f"{v:,}" if v >= 10000 or (v >= 1000 and 'thousand' in toks) or (v >= 1000 and toks[-1] == 'hundred') else str(v)
            lead = re.match(r'^["“(]+', W[i]['w']); d = (lead.group(0) if lead else '') + d
            if d[:1].isdigit() and W[i]['w'][:1].isupper() and False: pass
            out.append({**W[i], 'w': d + p, 'e': W[j - 1]['e']}); i = j
        else: out.append(W[i]); i += 1
    return out
W = numerize(W)
sents, cur = [], []
for i, w in enumerate(W):
    cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
    if not nxt or re.search(r'[.?!]["”]?$', w['w']) or nxt['s'] - w['e'] > .6 or nxt['sec'] != w['sec']: sents.append(cur); cur = []
cues = [[c[0]['s'], c[-1]['e'], fix(' '.join(x['w'] for x in c))] for snt in sents for c in pieces(snt)]
# clip slots: real wording (clips_cfg.json cues or the clips.json transcript) with phrase times (clip_cues.json "cues", seconds from the slot start).
import os
CL = json.load(open(A + 'clip_cues.json')) if os.path.exists(A + 'clip_cues.json') else {}   # film 110: clips_json.py output (clips.json is the clip agent's file)
if isinstance(CL.get('clips'), list): CL = {c['id']: c for c in CL['clips']}   # clip-schritt.md list form
for c in json.load(open(A + 'timing.json')).get('clips', []):
    cl = CL.get(c['id'], {})   # Film 25: K3 has no 'cues' yet -> no subtitle
    if not cl.get('cues'): continue   # (a quote card with a narrator take has cues; a silent one has none)
    q, base = cl['cues'], c['start'] + cl.get('offset', 0)   # cue times count from the first footage frame (slot start + offset)
    for k, (t0, line) in enumerate(q):
        t1 = q[k + 1][0] if k + 1 < len(q) else min(cl.get('cue_end') or cl.get('dur') or (c['end'] - base), c['end'] - base)
        ws = line.split(); n = len(ws); a0, a1 = base + t0, base + t1 - .05   # words spread evenly over the cue, then split to <= MAX characters per line
        pw = [{'w': w, 's': a0 + (a1 - a0) * k / n, 'e': a0 + (a1 - a0) * (k + 1) / n} for k, w in enumerate(ws)]
        for piece in split(pw): cues.append([piece[0]['s'], piece[-1]['e'], fix(' '.join(x['w'] for x in piece))])
cues.sort(key=lambda c: c[0])
for i, c in enumerate(cues):  # hold each cue a little, never overlapping the next
    nx = cues[i + 1][0] if i + 1 < len(cues) else c[1] + 2
    c[1] = min(max(c[1] + .25, c[0] + 1.0), nx - .04)
def ts(t, sep):
    """srt: hh:mm:ss,mmm · ass: h:mm:ss.cc; round on the whole value first (never ',1000')"""
    u = 1000 if sep == ',' else 100; n = int(round(t * u)); f, s = n % u, n // u
    return f"{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}{sep}{f:0{3 if sep == ',' else 2}d}"
with open(OUT + 'subtitles.srt', 'w') as f:
    for i, (a, b, s) in enumerate(cues, 1): f.write(f"{i}\n{ts(a, ',')} --> {ts(b, ',')}\n{s}\n\n")
ass = """[Script Info]
ScriptType: v4.00+
PlayResX: 384
PlayResY: 288
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter,19,&H00E2EFF3,&H00E2EFF3,&H80000000,&H00000000,0,0,0,0,100,100,0,0,1,1.4,0,2,20,20,20,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with open(OUT + 'subtitles.ass', 'w') as f:
    f.write(ass)
    for a, b, s in cues: f.write(f"Dialogue: 0,{ts(a, '.')[1:]},{ts(b, '.')[1:]},Sub,,0,0,0,,{{\\fad(120,160)}}{s}\n")
print(len(cues), 'cues; longest', max(len(c[2]) for c in cues))
