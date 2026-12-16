#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters, plain Inter, cream (#F3EFE2).
Film 101 (from 95 / 81 / 90 / 79 v2): the interview clips C1 · C2 · C3 get the speakers' exact words from clips.json (clips_cfg.json cues, cue times from a forced
alignment of the cut clip, clips_json.py); years and larger figures as digits (2050, 2030, 900,000, 250, 108, 22, July 1, 2027), 'A.I.' -> 'AI'.
Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('twenty twenty-one', '2021'), ('twenty twenty-two', '2022'), ('twenty twenty-three', '2023'), ('twenty twenty-four', '2024'), ('twenty twenty-five', '2025'), ('twenty twenty-six', '2026'), ('twenty twenty-seven', '2027'), ('twenty twenty-eight', '2028'), ('twenty twenty-nine', '2029'), ('twenty thirty-one', '2031'), ('twenty thirty-two', '2032'), ('twenty thirty-three', '2033'), ('twenty thirty-four', '2034'), ('twenty thirty-five', '2035'), ('twenty thirty-six', '2036'), ('twenty thirty-seven', '2037'), ('twenty thirty-eight', '2038'), ('twenty thirty-nine', '2039'), ('twenty forty-one', '2041'), ('twenty forty-two', '2042'), ('twenty forty-three', '2043'), ('twenty forty-four', '2044'), ('twenty forty-five', '2045'), ('twenty forty-six', '2046'), ('twenty forty-seven', '2047'), ('twenty forty-eight', '2048'), ('twenty forty-nine', '2049'), ('twenty fifty-one', '2051'), ('twenty fifty-two', '2052'), ('twenty fifty-three', '2053'), ('twenty fifty-four', '2054'), ('twenty fifty-five', '2055'), ('twenty fifty-six', '2056'), ('twenty fifty-seven', '2057'), ('twenty fifty-eight', '2058'), ('twenty fifty-nine', '2059'), ('twenty twenty', '2020'), ('twenty thirty', '2030'), ('twenty forty', '2040'), ('twenty fifty', '2050'), ('nine hundred thousand', '900,000'), ('two hundred and fifty', '250'), ('one hundred and eight', '108'), ('about a hundred at eighteen', 'about 100 at 18'), ('twenty-two', '22'), ('fifteen-minute', '15-minute'), ('July first', 'July 1'), ('A\\.I\\.', 'AI')]   # film 101: spoken figures -> digits (years first: 2020-2059; then 900,000 views, 250 / 100 stars at 18, 108 shrines, 22 countries, 15-minute walk, July 1), 'A.I.' -> 'AI'; small counts and 'a hundred years' stay words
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
BREAKS = {   # film 101: the balanced split cut these phrases badly (e.g. "puts / down her spoon", "bowing / to that"); sentence text (numbers already digits) -> cue texts
 "Your granddaughter puts down her spoon.": ["Your granddaughter puts down", "her spoon."],
 "We would have to protect four things.": ["We would have to protect", "four things."],
 "It lays out what people have believed, in every tradition on Earth.": ["It lays out", "what people have believed,", "in every tradition on Earth."],
 "It is already being put to machines, and to their makers.": ["It is already", "being put to machines,", "and to their makers."],
 "In South Korea, a small channel had an AI read the Bible and the Buddhist sutras, then asked what comes after death.": ["In South Korea,", "a small channel had an AI", "read the Bible", "and the Buddhist sutras,", "then asked what comes after death."],
 "The answer matters less than the audience: 900,000 views in under a week.": ["The answer matters less", "than the audience:", "900,000 views in under a week."],
 "Musk has AI to sell, and every reason to make it sound enormous.": ["Musk has AI to sell,", "and every reason", "to make it sound enormous."],
 "But notice what he does not claim: to know.": ["But notice what he does not claim:", "to know."],
 "Within a hundred years, he wrote, the struggle to make a living might be over.": ["Within a hundred years, he wrote,", "the struggle to make a living", "might be over."],
 "Then, \"for the first time since his creation,\" man would face \"his permanent problem\": how to live wisely and well.": ["Then, \"for the first time", "since his creation,\"", "man would face", "\"his permanent problem\":", "how to live wisely and well."],
 "The head of Google's AI lab, who also has AI to sell, says the economy is not even the biggest question.": ["The head of Google's AI lab,", "who also has AI to sell,", "says the economy", "is not even the biggest question."],
 "Six in ten surveyed visitors found the conversation spiritually stimulating.": ["Six in ten surveyed visitors", "found the conversation", "spiritually stimulating."],
 "Nearly three in four Americans want AI to play no role in advising people about faith.": ["Nearly three in four Americans", "want AI to play no role", "in advising people about faith."],
 "Reporters have documented chatbot users sliding into spiritual delusions.": ["Reporters have documented", "chatbot users sliding", "into spiritual delusions."],
 "The Oxford mathematician John Lennox, a Christian, names the temptation.": ["The Oxford mathematician", "John Lennox, a Christian,", "names the temptation."],
 "For him, bowing to that is idolatry.": ["For him, bowing to that", "is idolatry."],
 "Believer or not: what seems to know everything is hard to contradict.": ["Believer or not:", "what seems to know everything", "is hard to contradict."],
 "A machine that tells you what to believe, no.": ["A machine that tells you", "what to believe, no."],
 "What happens in that time stays ours: to believe, to doubt, to search.": ["What happens in that time", "stays ours:", "to believe, to doubt, to search."],
 "This channel exists so that the arrival of superintelligence goes well for everybody.": ["This channel exists", "so that the arrival", "of superintelligence", "goes well for everybody."],
 "One big AI lab has already met with dozens of religious scholars from many faiths.": ["One big AI lab", "has already met with dozens", "of religious scholars", "from many faiths."],
 "And people of no religion need a seat too.": ["And people of no religion", "need a seat too."],
 "An Islamic scholar in Oxford: Muslims can meet AI \"not with fear, but with discernment.\"": ["An Islamic scholar in Oxford:", "Muslims can meet AI", "\"not with fear,", "but with discernment.\""],
 "Third: time that has to produce nothing.": ["Third: time", "that has to produce nothing."],
 "The rabbi Abraham Joshua Heschel called the Sabbaths \"our great cathedrals\": built of time, not stone.": ["The rabbi Abraham Joshua Heschel", "called the Sabbaths", "\"our great cathedrals\":", "built of time, not stone."],
 "But the oldest place to ask is fading: the night sky.": ["But the oldest place to ask", "is fading:", "the night sky."],
 "At today's pace, a child born under 250 visible stars will see only about 100 at 18.": ["At today's pace,", "a child born", "under 250 visible stars", "will see only about 100 at 18."],
 "We are losing the sky under which humans first asked why we are here.": ["We are losing the sky", "under which humans first asked", "why we are here."],
 "In Bhutan, thousands of volunteers raised 108 Buddhist shrines in a single day, each taller than a house.": ["In Bhutan, thousands of volunteers", "raised 108 Buddhist shrines", "in a single day,", "each taller than a house."],
 "Officials called it \"a physical form of prayer made permanent in stone and earth.\"": ["Officials called it", "\"a physical form of prayer", "made permanent", "in stone and earth.\""],
 "The honest footnote: they were built for a planned \"mindfulness city\" that also counts on Bitcoin mining and foreign investors.": ["The honest footnote:", "they were built for a planned", "\"mindfulness city\"", "that also counts on Bitcoin mining", "and foreign investors."],
 "Guarding time that earns nothing is the hard part.": ["Guarding time that earns nothing", "is the hard part."],
 "Bhutan is a long way from California.": ["Bhutan is a long way", "from California."],
 "So why should one company in Silicon Valley write the default answer for everyone?": ["So why should one company", "in Silicon Valley", "write the default answer", "for everyone?"],
 "The catch: a government with its own AI can use it to control its people.": ["The catch: a government", "with its own AI", "can use it to control its people."],
 "And you pay too: being answered is easier than searching.": ["And you pay too:", "being answered", "is easier than searching."],
 "Meaning comes from the people you love and the work of your hands.": ["Meaning comes", "from the people you love", "and the work of your hands."],
 "Spirituality, here, never meant a religion.": ["Spirituality, here,", "never meant a religion."],
 "For them, the good 2050 means more time for what they hold sacred.": ["For them, the good 2050", "means more time", "for what they hold sacred."],
 "In this scenario, every AI says what it is, and crisis protocols are as standard as smoke alarms.": ["In this scenario,", "every AI says what it is,", "and crisis protocols", "are as standard as smoke alarms."],
 "Every big lab has a public council: believers and non-believers, no secrecy.": ["Every big lab", "has a public council:", "believers and non-believers,", "no secrecy."],
 "Every city has places built for silence, and good AI exists in every major language and tradition.": ["Every city has places", "built for silence,", "and good AI exists", "in every major language", "and tradition."],
 "The first reports under California's law come due, and we see how often chatbots referred people to help.": ["The first reports", "under California's law come due,", "and we see how often", "chatbots referred people to help."],
 "That night, you take her up the hill.": ["That night,", "you take her up the hill."],
}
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
sents, cur = [], []
for i, w in enumerate(W):
    cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
    if not nxt or re.search(r'[.?!]["”]?$', w['w']) or nxt['s'] - w['e'] > .6 or nxt['sec'] != w['sec']: sents.append(cur); cur = []
cues = [[c[0]['s'], c[-1]['e'], fix(' '.join(x['w'] for x in c))] for snt in sents for c in pieces(snt)]
unused = set(BREAKS) - {' '.join(x['w'] for x in snt) for snt in sents}
assert not unused, ('BREAKS for sentences that are not in the film any more', unused)
# clip slots C1 · C2 · C3: real wording (clips_cfg.json cues, from clips-101.md) with phrase times (clips.json "cues", seconds from the slot start).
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
