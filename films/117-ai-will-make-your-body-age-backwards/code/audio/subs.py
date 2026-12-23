#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Film 14/16/18/19/24/25/28/54/59: channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters (REGELN §14.4).
Film 117 (from 105 / 102 / 103 / 95): the interview clips C7 / C4 / C3 / C6 / C14 get the speaker's exact words from clips.json (clips_cfg.json cues): spread over the slot
while it is a silent placeholder, aligned on the real cut (clips_json.py). Ages, years and figures with a unit as digits (60, 38, 1,000, 11 organ ages, 30 years, 2026, late 2030s). Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('two and a half to four years', '2.5 to 4 years'), ('twenty twenty-six', '2026'), ('late twenty-thirties', 'late 2030s'), ('thirty-eight', '38'), ('forty-five', '45'),
       ('thirty-year', '30-year'), ('twenty-year', '20-year'), ('twenty years', '20 years'), ('thirty years', '30 years'), ('three years', '3 years'), ('nine years', '9 years'),
       ('ten years', '10 years'), ('ten people', '10 people'), ('four weeks', '4 weeks'), ('six months', '6 months'), ('fifty times', '50 times'), ('a thousand', '1,000'),
       ('eleven', '11'), ('fifties', '50s'), ('sixties', '60s'), ('seventies', '70s'), ('thirty', '30'), ('forty', '40'), ('fifty', '50'), ('sixty', '60'), ('seventy', '70')]
# film 117: ages, years, counts with a unit and figures above nine as digits; 'nine men', 'one sample', 'a year and a half', 'two decades', 'into two' stay words (as in film 105)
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
BREAKS = {   # film 117: phrases the balanced split would cut (sentence as merged words -> cue texts, digits as merged)
    'A December cold you can still hear in your chest.': ['A December cold', 'you can still hear in your chest.'],
    'Everything your cells knew when you were young is still written inside them.': ['Everything your cells knew', 'when you were young', 'is still written inside them.'],
    'And the first thing it discovers is that the number on your birthday cake may be the least honest thing about you.': ['And the first thing it discovers', 'is that the number', 'on your birthday cake', 'may be the least honest', 'thing about you.'],
    'People who could have shared a birthday party, living a generation apart.': ['People who could have shared', 'a birthday party,', 'living a generation apart.'],
    'It only needs to have seen enough bodies to know what a younger one looks like.': ['It only needs to have seen', 'enough bodies to know', 'what a younger one looks like.'],
    'The back of your eye is the one place a doctor can see your blood vessels and nerves directly, without cutting anything.': ['The back of your eye', 'is the one place a doctor', 'can see your blood vessels', 'and nerves directly,', 'without cutting anything.'],
    'Imagine that at the optician one day.': ['Imagine that', 'at the optician one day.'],
    "What's worn out stays worn out, and the best you can do is slow it down.": ["What's worn out stays worn out,", 'and the best you can do', 'is slow it down.'],
    'They scrambled the marks on purpose, without changing the DNA code itself.': ['They scrambled the marks', 'on purpose,', 'without changing', 'the DNA code itself.'],
    'Simon follows exactly that kind of self-testing on his channel, Life Unlimited.': ['Simon follows exactly', 'that kind of self-testing', 'on his channel, Life Unlimited.'],
    'And for almost two decades after that, every new version of them was tuned by hand.': ['And for almost two decades', 'after that,', 'every new version of them', 'was tuned by hand.'],
    'Even a perfect switch would have to reach every organ you own.': ['Even a perfect switch', 'would have to reach', 'every organ you own.'],
    'Nobody designed it as a reverse aging drug.': ['Nobody designed it', 'as a reverse aging drug.'],
    'After just 4 weeks, the people on the highest dose read around 3 years younger than the people on a dummy pill.': ['After just 4 weeks,', 'the people on the highest dose', 'read around 3 years younger', 'than the people', 'on a dummy pill.'],
    'Not aimed at one organ, but carried by the blood to everything.': ['Not aimed at one organ,', 'but carried by the blood', 'to everything.'],
    'Is that a future you want to help push for?': ['Is that a future', 'you want to help push for?'],
    'The waitlist is in the pinned comment.': ['The waitlist', 'is in the pinned comment.'],
    "The change that matters isn't vanity.": ['The change that matters', "isn't vanity."],
    "It's that cut on your hand closing in days, the way it did when you fell off your bike as a kid.": ["It's that cut on your hand", 'closing in days,', 'the way it did', 'when you fell off your bike', 'as a kid.'],
    'By 60, much of it has turned to fat.': ['By 60,', 'much of it has turned to fat.'],
    "That's part of why a cold can sit in your chest for weeks.": ["That's part of why", 'a cold can sit in your chest', 'for weeks.'],
    'At 70, that can be the difference between being looked after and still looking after someone you love.': ['At 70, that can be', 'the difference between', 'being looked after', 'and still looking after', 'someone you love.'],
    'Along with your cholesterol, the printout shows 11 organ ages, and one line is flagged.': ['Along with your cholesterol,', 'the printout shows', '11 organ ages,', 'and one line is flagged.'],
    "They'll be the sick, because trials begin with patients who have something to lose.": ["They'll be the sick,", 'because trials begin', 'with patients', 'who have something to lose.'],
    'The readings have to be trustworthy.': ['The readings', 'have to be trustworthy.'],
    "It's that a fake number sold today could poison trust in the real one later.": ["It's that a fake number", 'sold today', 'could poison trust', 'in the real one later.'],
    'Skip the kit and keep the plain ones, like your blood pressure, or how far you can carry a full suitcase.': ['Skip the kit', 'and keep the plain ones,', 'like your blood pressure,', 'or how far you can carry', 'a full suitcase.'],
    'Muscle that remembers how to rebuild means you lift it without thinking, and the person waiting behind you never knows there was ever a question.': ['Muscle that remembers', 'how to rebuild', 'means you lift it', 'without thinking,', 'and the person waiting behind you', 'never knows', 'there was ever a question.'],
    'But the person you were at 30 never left.': ['But the person', 'you were at 30 never left.'],
}
USED = set()
def pieces(snt):
    k = ' '.join(x['w'] for x in snt)
    if k not in BREAKS: return split(snt)
    USED.add(k)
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
            m = re.fullmatch(r'(["“]?)(' + a + r')([.,?!:;]?["”]?)', ' '.join(x['w'] for x in seg), flags=re.I) if len(seg) == k else None
            if m:   # Film 16: only punctuation after the pattern is kept (so "A.I." does not leave a stray dot); film 102: an opening quote before it too ('"A.I. development')
                q0, p = m.group(1), m.group(3); nx = W[i + k]['w'] if i + k < len(W) else ''
                if a.endswith('\\.') and not p and (not nx or (nx[0].isupper() and W[i + k]['sec'] == seg[-1]['sec'])) and nx not in ('I', 'Claude', 'Right.'): p = '.'   # Film 59: 'A.I. You' ends a sentence
                if a.endswith('\\.') and p.startswith(('"', '”')): p = '.' + p   # Film 102: 'woke up to A.I."' -> 'AI."' (the quote and the sentence end there)
                out.append({**seg[0], 'w': q0 + b + p, 'e': seg[-1]['e']}); i += k; break
        else: out.append(W[i]); i += 1
    return out
W = merge(W)
sents, cur = [], []
for i, w in enumerate(W):
    cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
    if not nxt or re.search(r'[.?!]["”]?$', w['w']) or nxt['s'] - w['e'] > .6 or nxt['sec'] != w['sec']: sents.append(cur); cur = []
cues = [[c[0]['s'], c[-1]['e'], fix(' '.join(x['w'] for x in c))] for snt in sents for c in pieces(snt)]
# clip slots C7 · C4 · C3 · C6 · C14: the speaker's wording (clips_cfg.json cues) with phrase times (clips.json "cues", seconds from the slot start).
import os
CL = json.load(open(A + 'clips.json')) if os.path.exists(A + 'clips.json') else {}
if isinstance(CL.get('clips'), list): CL = {c['id']: c for c in CL['clips']}   # clip-schritt.md list form
for c in json.load(open(A + 'timing.json')).get('clips', []):
    cl = CL.get(c['id'], {})   # a clip without 'cues' gets no subtitle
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
for k in BREAKS:
    if k not in USED: print('BREAKS key not used (sentence changed?):', k)
assert max(len(c[2]) for c in cues) <= MAX, 'cue longer than 34 characters'
