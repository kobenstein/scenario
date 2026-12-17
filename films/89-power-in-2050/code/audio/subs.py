#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Film 14/16/18/19/24/25/28/54/59: channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters.
Film 89 (as 102): while a clip is missing its slot is a SILENT quote card (the words are in the picture): no cues there; real clips K1/K4/K6/K5 get cues from clips.json.
Film 102 (from 103 / 95): while a clip is missing its slot is a SILENT quote card (the words are in the picture): no cues there; real clips C3/C2 get cues from clips.json.
Film 103 (from 95): while a clip is missing the narrator ERSATZ line is plain VO text; real clips K1/K2/K3 get cues from clips.json. Film 95 (from 81 / 90 / 79 v2): the interview clips K4/K1/K5/K2 get the speaker's exact words from clips.json (clips_cfg.json cues); plain Inter, cream (#F3EFE2); the clips (C1 · C2 · C5) from clips.json cues (clips_json.py; spread over the slot while it is a placeholder, aligned on the real cut) (wording checked by transcription of the cut,
cue times from a forced alignment of the cut clip, clips_json.py); figures as digits. Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('twenty fifty-one', '2051'), ('twenty forty-five', '2045'), ('twenty thirty-five', '2035'), ('twenty twenty-six', '2026'), ('twenty twenty-five', '2025'), ('twenty fifty', '2050'), ('twenty forty', '2040'), ('twenty thirty', '2030'), ('eighteen eighties', '1880s'), ('nineteen eighteen', '1918'), ('two hundred billion dollars', '$200 billion'), ('ninety-nine to one', '99 to 1'), ('sixty years', '60 years'), ('eighty years', '80 years'), ('thirty-two', '32'), ("A\\.I\\.'s", "AI's"), ('A\\.I\\.', 'AI'), ('artificial intelligence', 'AI')]   # film 89: years and figures spoken as words for the voice -> digits (2050, 1880s, 1918, $200 billion, 99 to 1, 60/80 years, 32-hour week); 'eight-hour day' and 'two thirds' stay words; 'A.I.' -> 'AI'; spoken 'artificial intelligence' (REGELN §5.4, 16.12.) -> 'AI' in the subtitles (allowed there, keeps the cue breaks)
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
BREAKS = {   # film 89: phrases the balanced split would cut (sentence as merged words -> cue texts)
    "A share of what they earn lands in your account every month.": ["A share of what they earn", "lands in your account every month."],
    "You already know what you think of that.": ["You already know", "what you think of that."],
    "The people in power would never let this happen.": ["The people in power", "would never let this happen."],
    "Now machines are learning to do the work.": ["Now machines are learning", "to do the work."],
    "It has to be won while they still need you.": ["It has to be won", "while they still need you."],
    "Part of your paycheck goes to the government before you ever see it.": ["Part of your paycheck", "goes to the government", "before you ever see it."],
    "In America, about two thirds of everything the federal government collects comes from taxes on work.": ["In America, about two thirds", "of everything", "the federal government collects", "comes from taxes on work."],
    "Three reasons the people at the top can't simply ignore you.": ["Three reasons", "the people at the top", "can't simply ignore you."],
    "But a governor of America's central bank says the signs are already there.": ["But a governor", "of America's central bank", "says the signs", "are already there."],
    "AI may be replacing workers in some sectors, especially the young and less experienced.": ["AI may be replacing workers", "in some sectors,", "especially the young", "and less experienced."],
    "How did those ever get past the people in power?": ["How did those ever", "get past the people in power?"],
    "In the 1880s, Germany's chancellor, Otto von Bismarck, pushes through a pension for workers.": ["In the 1880s,", "Germany's chancellor,", "Otto von Bismarck,", "pushes through", "a pension for workers."],
    "In return, they keep their factories.": ["In return,", "they keep their factories."],
    "A handful of companies hold most of the world's AI computing power.": ["A handful of companies", "hold most of the world's", "AI computing power."],
    "And a political network, funded by tech investors and executives, went into the midterm elections.": ["And a political network,", "funded by tech investors", "and executives,", "went into the midterm elections."],
    "A bill in Congress would have frozen every state's own AI laws for years.": ["A bill in Congress", "would have frozen", "every state's own AI laws", "for years."],
    "The Senate threw that part out, 99 to 1.": ["The Senate threw that part out,", "99 to 1."],
    "Hotline workers walked out for a day, and won theirs.": ["Hotline workers", "walked out for a day,", "and won theirs."],
    "The Nobel economist Daron Acemoglu draws the comparison: the first phase of the Industrial Revolution took 80 years.": ["The Nobel economist", "Daron Acemoglu", "draws the comparison:", "the first phase", "of the Industrial Revolution", "took 80 years."],
    "Other economists see no clear break in the job data yet.": ["Other economists", "see no clear break", "in the job data yet."],
    "But how hard people land was never decided by the shock alone.": ["But how hard people land", "was never decided", "by the shock alone."],
    "When cheap imports hit its factory towns, the federal help for those workers missed most of them.": ["When cheap imports", "hit its factory towns,", "the federal help", "for those workers", "missed most of them."],
    "It was a deal: time, a seat at the table for everyone, and money as a bridge.": ["It was a deal: time,", "a seat at the table for everyone,", "and money as a bridge."],
    "That means this deal has to be signed before the shock, not after.": ["That means this deal", "has to be signed before the shock,", "not after."],
    "The companies arrived first, with plans.": ["The companies arrived first,", "with plans."],
    "Independent tests of the most powerful models.": ["Independent tests", "of the most powerful models."],
    "That is what telling them no looks like.": ["That is what", "telling them no looks like."],
    "But maybe your doubt goes deeper than laws and taxes.": ["But maybe your doubt", "goes deeper than laws and taxes."],
    "So doesn't the good ending die right there?": ["So doesn't the good ending", "die right there?"],
    "The anthropologist Christopher Boehm compared dozens of societies.": ["The anthropologist", "Christopher Boehm", "compared dozens of societies."],
    "So the good future doesn't need a world without ranks.": ["So the good future doesn't", "need a world without ranks."],
    "A deal, signed while work was still needed.": ["A deal, signed", "while work was still needed."],
    "A tax, rewritten while paychecks still paid for the state.": ["A tax, rewritten", "while paychecks still paid", "for the state."],
    "A law, passed while votes could still force it.": ["A law, passed", "while votes could still force it."],
    "The next time somebody promises you that AI will make everyone rich, ask one question.": ["The next time somebody", "promises you", "that AI will make everyone rich,", "ask one question."],
    "Want to learn how films like this are made?": ["Want to learn how", "films like this are made?"],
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
# clip slots C2 · C1 · C3 · C4: real wording (clips_cfg.json cues, checked with Whisper) with phrase times (clips.json "cues", seconds from the slot start).
import os
CL = json.load(open(A + 'clips.json')) if os.path.exists(A + 'clips.json') else {}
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
for k in BREAKS:
    if k not in USED: print('BREAKS key not used (sentence changed?):', k)
assert max(len(c[2]) for c in cues) <= MAX, 'cue longer than 34 characters'
