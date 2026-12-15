#!/usr/bin/env python3
"""timing.json -> subtitles.srt + subtitles.ass (one line, bottom, phrase by phrase).
usage: subs.py <audio_dir> <out_dir>
Film 14/16/18/19/24/25/28/54/59: channel burn-in standard (FontSize 19 on 384x288, Outline 1.4, MarginV 20), one line of max 34 characters.
Film 102 (from 103 / 95): while a clip is missing its slot is a SILENT quote card (the words are in the picture): no cues there; real clips C3/C2 get cues from clips.json.
Film 103 (from 95): while a clip is missing the narrator ERSATZ line is plain VO text; real clips K1/K2/K3 get cues from clips.json. Film 95 (from 81 / 90 / 79 v2): the interview clips K4/K1/K5/K2 get the speaker's exact words from clips.json (clips_cfg.json cues); plain Inter, cream (#F3EFE2); the clips (C1 · C2 · C5) from clips.json cues (clips_json.py; spread over the slot while it is a placeholder, aligned on the real cut) (wording checked by transcription of the cut,
cue times from a forced alignment of the cut clip, clips_json.py); figures as digits. Every cue is ONE line of <= 34 characters (longer sentences are split into consecutive cues), so never more than 2 lines on screen."""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('twenty twenty-one', '2021'), ('twenty twenty-two', '2022'), ('twenty twenty-three', '2023'), ('twenty twenty-four', '2024'), ('twenty twenty-five', '2025'), ('twenty twenty-six', '2026'), ('twenty twenty-seven', '2027'), ('twenty twenty-eight', '2028'), ('twenty twenty-nine', '2029'), ('twenty thirty-one', '2031'), ('twenty thirty-two', '2032'), ('twenty thirty-three', '2033'), ('twenty thirty-four', '2034'), ('twenty thirty-five', '2035'), ('twenty thirty-six', '2036'), ('twenty thirty-seven', '2037'), ('twenty thirty-eight', '2038'), ('twenty thirty-nine', '2039'), ('twenty forty-one', '2041'), ('twenty forty-two', '2042'), ('twenty forty-three', '2043'), ('twenty forty-four', '2044'), ('twenty forty-five', '2045'), ('twenty forty-six', '2046'), ('twenty forty-seven', '2047'), ('twenty forty-eight', '2048'), ('twenty forty-nine', '2049'), ('twenty fifty-one', '2051'), ('twenty fifty-two', '2052'), ('twenty fifty-three', '2053'), ('twenty fifty-four', '2054'), ('twenty fifty-five', '2055'), ('twenty fifty-six', '2056'), ('twenty fifty-seven', '2057'), ('twenty fifty-eight', '2058'), ('twenty fifty-nine', '2059'), ('twenty twenty', '2020'), ('twenty thirty', '2030'), ('twenty forty', '2040'), ('twenty fifty', '2050'), ('twenty sixties', '2060s'), ('nineteen ninety', '1990'), ('a hundred thousand', '100,000'), ('twenty nineteen', '2019'), ('eighteen thousand', '18,000'), ('sixty to ninety', '60 to 90'), ('seven hundred twenty-five billion dollars', '$725 billion'), ('four hundred thousand', '400,000'), ('thirty-three', '33'), ('three percent', '3%'), ('eighty percent', '80%'), ('three degrees', '3 degrees'), ('twelve', '12'), ('ten', '10'), ('eight', '8'), ('G\\.D\\.P\\.', 'GDP'), ('E\\.T\\.H\\.', 'ETH'), ("A\\.I\\.'s", "AI's"), ('A\\.I\\.', 'AI')]   # film 102: + $725 billion, 400,000, 33, 3%, 80%, 3 degrees, 12, 10, 8   # film 103: + 2019, 18,000, 60 to 90, GDP, ETH, AI's   # film 95: years spoken as words for the voice -> digits (2027, 2050, the 2060s, 1990), 100,000 riders, 'A.I.' -> 'AI'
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
BREAKS = {   # film 102: phrases the balanced split would cut (sentence as merged words -> cue texts)
    "In winter, its waste heat warms your home.": ["In winter,", "its waste heat warms your home."],
    "Today, people fight to keep that same building out of their towns.": ["Today, people fight", "to keep that same building", "out of their towns."],
    "Some are sure AI will heal this planet.": ["Some are sure", "AI will heal this planet."],
    "In America, a new AI data center down the road is now less welcome than a nuclear power plant.": ["In America, a new AI data center", "down the road is now less welcome", "than a nuclear power plant."],
    "Renewables made more of the world's electricity than coal, for the first time in a century.": ["Renewables made more", "of the world's electricity", "than coal,", "for the first time in a century."],
    "For a single data center there, Fortune reports, the plan includes 10 new gas power plants.": ["For a single data center there,", "Fortune reports,", "the plan includes", "10 new gas power plants."],
    "By 2030, data centers are on course to use as much electricity as all of Japan does today.": ["By 2030, data centers", "are on course to use", "as much electricity", "as all of Japan does today."],
    "Most of their power still comes from coal and gas.": ["Most of their power", "still comes from coal and gas."],
    "The industry's answer is efficiency, and it's real.": ["The industry's answer", "is efficiency, and it's real."],
    "Google says a question to its AI became 33 times more efficient in a single year.": ["Google says a question to its AI", "became 33 times more efficient", "in a single year."],
    "The build-out, the company's own report admits, is growing faster than the grid gets clean.": ["The build-out,", "the company's own report admits,", "is growing faster", "than the grid gets clean."],
    "In India, tens of millions of farmers got an AI monsoon forecast by text message.": ["In India, tens of millions", "of farmers got an AI", "monsoon forecast by text message."],
    "And AI money now pays for clean power around the clock.": ["And AI money now pays", "for clean power around the clock."],
    "A new geothermal plant has begun delivering, its builder says, and Google has signed up to buy much more.": ["A new geothermal plant", "has begun delivering,", "its builder says,", "and Google has signed up", "to buy much more."],
    "\"This year,\" he wrote, \"will go down in history as the year the energy sector woke up to AI.\"": ["\"This year,\" he wrote,", "\"will go down in history", "as the year the energy sector", "woke up to AI.\""],
    "On the broad savings AI could bring, the International Energy Agency finds the policies \"still lacking.\"": ["On the broad savings", "AI could bring,", "the International Energy Agency", "finds the policies", "\"still lacking.\""],
    "If both weights are real, what decides which way it tips by 2050?": ["If both weights are real,", "what decides which way", "it tips by 2050?"],
    "A decision did: a government chose to act on what the satellites saw.": ["A decision did:", "a government chose to act", "on what the satellites saw."],
    "They argue about which side the machine is on.": ["They argue about", "which side the machine is on."],
    "AI won't decide what happens to the Earth.": ["AI won't decide", "what happens to the Earth."],
    "A new data center gets its grid connection only if it brings new clean power of its own, for the very hours its machines run.": ["A new data center", "gets its grid connection", "only if it brings new clean power", "of its own, for the very hours", "its machines run."],
    "In return, whoever brings clean power moves to the front of the line.": ["In return,", "whoever brings clean power", "moves to the front of the line."],
    "And for everything else that burns, the same idea, one size larger: a cap on carbon.": ["And for everything else", "that burns,", "the same idea, one size larger:", "a cap on carbon."],
    "The fast, cheap way is sun, wind and batteries, plus data centers that ease off at peak hours.": ["The fast, cheap way is sun,", "wind and batteries,", "plus data centers", "that ease off at peak hours."],
    "Others want power that doesn't depend on the weather: nuclear plants and geothermal heat.": ["Others want power that doesn't", "depend on the weather:", "nuclear plants", "and geothermal heat."],
    "Even the European Commission wants its carbon cap to reach zero later than planned.": ["Even the European Commission", "wants its carbon cap", "to reach zero later than planned."],
    "Nobody in those rooms is a villain.": ["Nobody in those rooms", "is a villain."],
    "The right policies, he argues, can let data centers make electricity \"cheaper, not more expensive.\"": ["The right policies, he argues,", "can let data centers", "make electricity", "\"cheaper, not more expensive.\""],
    "Some in tech go further: the climate goals are lost anyway, so bet on AI instead of limits.": ["Some in tech go further:", "the climate goals are lost anyway,", "so bet on AI instead of limits."],
    "Take an economist known for doubting climate alarm, Richard Tol.": ["Take an economist known", "for doubting climate alarm,", "Richard Tol."],
    "Data centers get more expensive, so everyone who uses AI pays a share.": ["Data centers get more expensive,", "so everyone who uses AI", "pays a share."],
    "But we already pay for the other direction: governments spend $725 billion a year making fossil fuels cheaper.": ["But we already pay", "for the other direction:", "governments spend", "$725 billion a year", "making fossil fuels cheaper."],
    "Karamat Ali grows rice near Muridke.": ["Karamat Ali grows rice", "near Muridke."],
    "To power the pump at his well, he sold a dozen cows and buffaloes, and bought solar panels.": ["To power the pump at his well,", "he sold a dozen cows", "and buffaloes,", "and bought solar panels."],
    "Around 400,000 well pumps in Pakistan have switched to sunlight.": ["Around 400,000 well pumps", "in Pakistan have switched", "to sunlight."],
    "Researchers there now steer water back into the ground.": ["Researchers there now", "steer water back into the ground."],
    "Abundant energy is not abundant nature.": ["Abundant energy", "is not abundant nature."],
    "Say yes to the power line and the wind turbine you'd rather not see.": ["Say yes to the power line", "and the wind turbine", "you'd rather not see."],
    "Your own chatbot question is not the problem, says the data scientist Hannah Ritchie.": ["Your own chatbot question", "is not the problem,", "says the data scientist", "Hannah Ritchie."],
    "And the buildings that answer a whole planet's questions run on sun, on wind, on the heat of the Earth itself.": ["And the buildings that answer", "a whole planet's questions", "run on sun, on wind,", "on the heat of the Earth itself."],
    "And on a beach somebody guarded, a green turtle comes ashore to nest.": ["And on a beach somebody guarded,", "a green turtle", "comes ashore to nest."],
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
