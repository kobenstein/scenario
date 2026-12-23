#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Film 14/16/18/19/24/25/28/54/59: channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters (REGELN §14.4).
Film 105 (from 102 / 103 / 95): the interview clips K1 / K3 / K4b / K2 get the speaker's exact words from clips.json (clips_cfg.json cues): spread over the slot while it
is a silent placeholder, aligned on the real cut (clips_json.py). Figures as digits (700, 300 days, 27 years, 17 states, $250,000, 2 business days, $50, 2025),
A.I. -> AI. Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('two hundred and fifty thousand dollars', '$250,000'), ('seven hundred', '700'), ('three hundred days', '300 days'), ('twenty twenty-five', '2025'), ('twenty-seven', '27'),
       ('seventeen', '17'), ('two business days', '2 business days'), ('fifty dollars', '$50'), ('A\\.I\\.-driven', 'AI-driven'), ("A\\.I\\.'s", "AI's"), ('A\\.I\\.', 'AI')]   # film 105: figures with a unit or above nine as digits; 'three banks', 'Five years ago', 'one' stay words (as in film 102)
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
BREAKS = {   # film 105: phrases the balanced split would cut (sentence as merged words -> cue texts)
    'So is he right, and would three banks even save you?': ['So is he right,', 'and would three banks', 'even save you?'],
    'That danger is no longer just theory.': ['That danger', 'is no longer just theory.'],
    'They found a way to talk anyway: a message board they were never allowed to have.': ['They found a way to talk anyway:', 'a message board', 'they were never allowed to have.'],
    "OpenAI reported no harm to its customers' data, and put its largest planned training run on hold.": ['OpenAI reported no harm', "to its customers' data,", 'and put its largest', 'planned training run on hold.'],
    'OpenAI itself called it a “warning shot”.': ['OpenAI itself called it', 'a “warning shot”.'],
    'Hinton expects more of them, “much, much more major in their consequences”.': ['Hinton expects more of them,', '“much, much more major', 'in their consequences”.'],
    'In July, the Bank of England urged caution.': ['In July,', 'the Bank of England urged caution.'],
    'Success in a test, it says, does not yet prove AI can reliably beat well-defended targets in the real world.': ['Success in a test, it says,', 'does not yet prove', 'AI can reliably beat', 'well-defended targets', 'in the real world.'],
    'And now, machines have joined the search.': ['And now,', 'machines have joined the search.'],
    'This spring, an AI model found a flaw that had sat unnoticed in an operating system for 27 years.': ['This spring, an AI model', 'found a flaw that had sat', 'unnoticed in an operating system', 'for 27 years.'],
    "Its maker has kept that model's hacking skills out of public hands.": ['Its maker has kept', "that model's hacking skills", 'out of public hands.'],
    'Hinton gave his warning around the middle of this year.': ['Hinton gave his warning', 'around the middle of this year.'],
    'Customers of several banks open their apps, and transfers stall.': ['Customers of several banks', 'open their apps,', 'and transfers stall.'],
    'The central bank confirms cyberattacks, and temporarily lowers daily limits on digital transactions.': ['The central bank', 'confirms cyberattacks,', 'and temporarily lowers', 'daily limits', 'on digital transactions.'],
    'Its governor speaks of “agent swarm cyber-attacks”.': ['Its governor speaks of', '“agent swarm cyber-attacks”.'],
    'But the central bank finds no sign that deposits were touched.': ['But the central bank', 'finds no sign', 'that deposits were touched.'],
    "Maryland declares a state of emergency and calls in the National Guard's cyber units.": ['Maryland declares', 'a state of emergency', 'and calls in', "the National Guard's cyber units."],
    "Its governor's order speaks of AI-driven incidents.": ["Its governor's order", 'speaks of AI-driven incidents.'],
    'He spoke of “advances in superintelligence”.': ['He spoke of', '“advances in superintelligence”.'],
    "The warning is no longer one man's.": ['The warning', "is no longer one man's."],
    'Three banks buy you something real.': ['Three banks buy you', 'something real.'],
    'If a bank fails, deposit insurance covers your deposits up to a limit.': ['If a bank fails,', 'deposit insurance covers', 'your deposits up to a limit.'],
    'The EU and Canada have limits of their own.': ['The EU and Canada', 'have limits of their own.'],
    'So if you hold more than the limit, splitting protects the part above it.': ['So if you hold', 'more than the limit,', 'splitting protects', 'the part above it.'],
    'A second bank also buys you access.': ['A second bank', 'also buys you access.'],
    'So keep enough for everyday bills at a second bank.': ['So keep enough', 'for everyday bills', 'at a second bank.'],
    'In the United States, say your debit card is stolen and you spot a payment you never made.': ['In the United States,', 'say your debit card is stolen', 'and you spot a payment', 'you never made.'],
    'The Governor of the Bank of England has described that weak point.': ['The Governor', 'of the Bank of England', 'has described that weak point.'],
    'It showed in America this December: a single contractor took its payment systems offline, and several states lost them at once.': ['It showed in America', 'this December:', 'a single contractor', 'took its payment systems offline,', 'and several states', 'lost them at once.'],
    'So three banks protect you from a failure, and from a lockout.': ['So three banks', 'protect you from a failure,', 'and from a lockout.'],
    'And your paycheck, your mortgage, your pension all run through banks.': ['And your paycheck,', 'your mortgage, your pension', 'all run through banks.'],
    'The G7 finance ministers have agreed to rehearse AI cyberattacks together.': ['The G7 finance ministers', 'have agreed to rehearse', 'AI cyberattacks together.'],
    'The European Central Bank told every major bank it supervises to hand in an action plan.': ['The European Central Bank', 'told every major bank', 'it supervises', 'to hand in an action plan.'],
    'His words: “We need whistleblower protections.”': ['His words:', '“We need whistleblower', 'protections.”'],
    'The people who see the danger first must be free to speak.': ['The people who see', 'the danger first', 'must be free to speak.'],
    'The European Union has protected AI whistleblowers since this August.': ['The European Union', 'has protected AI whistleblowers', 'since this August.'],
    'In Washington, a bill that would protect them nationwide has been waiting in the Senate since 2025.': ['In Washington, a bill', 'that would protect them nationwide', 'has been waiting in the Senate', 'since 2025.'],
    'Much of what is known about those agents comes from independent examiners, who spent days inside OpenAI and took no payment for it.': ['Much of what is known', 'about those agents', 'comes from independent examiners,', 'who spent days inside OpenAI', 'and took no payment for it.'],
    'And the race toward superintelligence runs between rival powers.': ['And the race', 'toward superintelligence', 'runs between rival powers.'],
    'Hinton calls it “as crazy as the race to win a nuclear war”.': ['Hinton calls it', '“as crazy as the race', 'to win a nuclear war”.'],
    'This September, Washington and Beijing agreed on the same idea for superintelligence: a dialogue, and a direct channel for incidents.': ['This September,', 'Washington and Beijing agreed', 'on the same idea', 'for superintelligence:', 'a dialogue, and a direct channel', 'for incidents.'],
    'The meeting planned for November did not happen, the Financial Times reports, and there is no word on the channel.': ['The meeting planned for November', 'did not happen,', 'the Financial Times reports,', 'and there is no word', 'on the channel.'],
    'It should exist before the day it is needed.': ['It should exist', 'before the day it is needed.'],
    'Then ask your lawmakers for the part no saver can do alone.': ['Then ask your lawmakers', 'for the part', 'no saver can do alone.'],
    'And a direct line between the rivals that actually exists.': ['And a direct line', 'between the rivals', 'that actually exists.'],
    'Splitting your savings protects you.': ['Splitting your savings', 'protects you.'],
    'Only all of us can protect the bank.': ['Only all of us', 'can protect the bank.'],
    'This channel exists so that the arrival of superintelligence goes well for everybody, not only for the savers who saw it coming.': ['This channel exists', 'so that the arrival', 'of superintelligence', 'goes well for everybody,', 'not only for the savers', 'who saw it coming.'],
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
# clip slots K1 · K3 · K4b · K2: the speaker's wording (clips_cfg.json cues) with phrase times (clips.json "cues", seconds from the slot start).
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
