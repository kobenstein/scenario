#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Film 14/16/18/19/24/25/28/54/59: channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters (REGELN §14.4).
Film 130 (aus 117): die Clips bekommen den Wortlaut aus clips.json (clips_cfg.json cues), auf stillen Plätzen gleichmäßig verteilt, sonst am Ton ausgerichtet. Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('about six times fewer', 'about 6 times fewer'), ('twenty twenty-one', '2021'), ('twenty twenty-six', '2026'), ('twenty fifty', '2050'), ('fifty thousand', '50,000'), ('sixteen thousand', '16,000'), ('twenty-six feet', '26 feet'), ('forty-five minutes', '45 minutes'), ('two hundred million', '200 million'), ('three degrees', '3 degrees'),
       ('twelve thousand', '12,000'), ('two billion', '2 billion'), ('five hundred', '500'), ('one percent', '1%'), ('about three', 'about $3 trillion'),
       ('a trillion dollars', '$1 trillion'), ('an extra trillion dollars', 'an extra $1 trillion'), ('twelve years', '12 years'), ('ten years', '10 years'), ('five years', '5 years'),
       ('two years', '2 years'), ('three hours', '3 hours'), ('ten or twenty years', '10 or 20 years'), ('one chance in ten', '1 chance in 10'), ('one in ten', '1 in 10'),
       ('more than ten summers', 'more than 10 summers'), ('fourteen-year-old', '14-year-old'), ('fourteen', '14'), ('fiftieth', '50th'), ('around fifty', 'around 50'),
       ('over sixty', 'over 60'), ('almost eighty', 'almost 80')]
# Jahreszahlen, Geld, Alter und Zahlen mit Einheit als Ziffern; „one of them“, „three rivals“, „two worlds“, „half“, „a quarter“ bleiben Wörter
NUM = [x for x in NUM if x[0] not in ('about three', 'an extra trillion dollars')]; NUM.sort(key=lambda x: -len(x[0].split()))
def fix(s):
    for a, b in NUM: s = re.sub(r'\b' + a + r'\b', lambda m: b[0].upper() + b[1:] if m.group(0)[0].isupper() else b, s, flags=re.I)
    return s
MAX = 34   # one line at the large size (~72 px on 1080p), Jakob 2026-10-21
FN = set('a an the to of and or that in on for was is it its by with as at from than but if we our your their this these those any all every each almost more most even just only very so has had have having will would could can cannot must are were be been being get gets getting who how what when where which whether there you they i she he my new own same any no not doesn\'t don\'t isn\'t wouldn\'t still already never while because until'.split())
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
BREAKS = {   # Film 130: Stellen, die der ausgewogene Umbruch zerreißen würde (Satz mit zusammengefassten Zahlen -> Zeilen)
    'I gave three rival artificial intelligences an extra trillion dollars a year, on paper, and one job: fix climate change.': ['I gave three rival', 'artificial intelligences', 'an extra trillion dollars a year,', 'on paper, and one job:', 'fix climate change.'],
    'In Los Angeles, fire took more than 16,000 buildings, in winter.': ['In Los Angeles, fire took', 'more than 16,000 buildings,', 'in winter.'],
    'And still, Claude gives the full plan at most 1 chance in 10.': ['And still,', 'Claude gives the full plan', 'at most 1 chance in 10.'],
    'So this is where the biggest share goes, about half of the money.': ['So this is where', 'the biggest share goes,', 'about half of the money.'],
    'Later, machines join in that pull CO2 straight out of the air, even what came out of the very first cars.': ['Later, machines join in', 'that pull CO2', 'straight out of the air,', 'even what came out', 'of the very first cars.'],
    'In 2026, governments were on track to spend about $1 trillion making oil, gas and coal cheaper.': ['In 2026,', 'governments were on track', 'to spend about $1 trillion', 'making oil, gas and coal cheaper.'],
    'Claude would give most of that to families like yours, in cash, before filling up gets more expensive.': ['Claude would give most of that', 'to families like yours, in cash,', 'before filling up', 'gets more expensive.'],
    'A baby born tonight would just be starting out in life.': ['A baby born tonight', 'would just be', 'starting out in life.'],
    'More than 10 summers, and every one of them has a chance to beat the last.': ['More than 10 summers,', 'and every one of them', 'has a chance to beat the last.'],
    "Or because you've all read the same things?": ["Or because you've all", 'read the same things?'],
    "So the answer to the next question doesn't come from them.": ['So the answer', 'to the next question', "doesn't come from them."],
    'Ben Santer has spent his career on that pattern.': ['Ben Santer', 'has spent his career', 'on that pattern.'],
    'He went looking for anything else that could have made it.': ['He went looking', 'for anything else', 'that could have made it.'],
    "By spring, it's still in there, and you've been on green power for months.": ["By spring, it's still in there,", "and you've been", 'on green power for months.'],
    'Nobody became a better person today.': ['Nobody became', 'a better person today.'],
    'The waitlist is in the pinned comment.': ['The waitlist', 'is in the pinned comment.'],
    '"The planet gets fixed when we can shut down the coal plant without shutting down the town."': ['"The planet gets fixed', 'when we can shut down', 'the coal plant', 'without shutting down the town."'],
    'And for more than 2 years, its CO2 has mostly stopped growing.': ['And for more than 2 years,', 'its CO2 has mostly', 'stopped growing.'],
    'But follow the power line out of the city, far enough, and you may find a coal plant so new that the paint still shines.': ['But follow the power line', 'out of the city, far enough,', 'and you may find a coal plant', 'so new that the paint', 'still shines.'],
    "China hasn't added this many in about 10 years.": ["China hasn't added this many", 'in about 10 years.'],
    "Listen to what it isn't asking for.": ['Listen to what', "it isn't asking for."],
    'And nobody can promise you that it will.': ['And nobody can promise you', 'that it will.'],
    'And the house next door is crowded.': ['And the house next door', 'is crowded.'],
    "Their well still has water, and tonight they're asleep in their own beds.": ['Their well still has water,', "and tonight they're asleep", 'in their own beds.'],
    "So the one in the better world kicks off the sheet, stares at the ceiling, and thinks: all that money, and it's still hot.": ['So the one in the better world', 'kicks off the sheet,', 'stares at the ceiling, and thinks:', 'all that money,', "and it's still hot."],
    'So which of the two worlds will it be?': ['So which of the two worlds', 'will it be?'],
    'Refrigerators used to run on chemicals that ate a hole in the sky, in the layer that shields you from the sun.': ['Refrigerators', 'used to run on chemicals', 'that ate a hole in the sky,', 'in the layer', 'that shields you from the sun.'],
    'If somebody had asked you that day, you might have said what Claude says now.': ['If somebody', 'had asked you that day,', 'you might have said', 'what Claude says now.'],
    "But it didn't take saints back then, either.": ["But it didn't take saints", 'back then, either.'],
    "Next summer, somewhere, a 14-year-old will lie awake because the night won't cool down.": ['Next summer, somewhere,', 'a 14-year-old will lie awake', "because the night won't cool down."],
    "Maybe it's just one more on the way up.": ["Maybe it's just one more", 'on the way up.'],
    "Which one it will be isn't a riddle.": ['Which one it will be', "isn't a riddle."],
    'Around their 50th birthday, there will be another night like that.': ['Around their 50th birthday,', 'there will be', 'another night like that.'],
    'Why should somebody who can barely cover the rent pay for the weather?': ['Why should somebody', 'who can barely cover the rent', 'pay for the weather?'],
    'Both are a child you know today, grown old.': ['Both are a child you know today,', 'grown old.'],
    "But there's one good argument against Claude, and you've probably opened its door twice today.": ["But there's one good argument", 'against Claude,', "and you've probably opened", 'its door twice today.'],
    'And later: "I paid to build clean power without paying to close coal plants."': ['And later:', '"I paid to build clean power', 'without paying', 'to close coal plants."'],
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
                b_ = b[0].upper() + b[1:] if seg[0]['w'].lstrip('"“')[0].isupper() else b
                out.append({**seg[0], 'w': q0 + b_ + p, 'e': seg[-1]['e']}); i += k; break
        else: out.append(W[i]); i += 1
    return out
W = merge(W)
sents, cur = [], []
for i, w in enumerate(W):
    cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
    if not nxt or re.search(r'[.?!]["”]?$', w['w']) or nxt['s'] - w['e'] > .6 or nxt['sec'] != w['sec']: sents.append(cur); cur = []
cues = [[c[0]['s'], c[-1]['e'], fix(' '.join(x['w'] for x in c))] for snt in sents for c in pieces(snt)]
# Clips C1 C3 C4 C5 C6 C7: the speaker's wording (clips_cfg.json cues) with phrase times (clips.json "cues", seconds from the slot start).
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
