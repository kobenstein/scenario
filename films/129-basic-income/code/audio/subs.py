#!/usr/bin/env python3
"""Film 129 · English subtitles from the word times: subtitles.ass (burnt into the picture) and subtitles.srt (for YouTube).

One line at a time, at most 34 characters, so it can be read on a phone. A sentence is cut where it breathes: after a comma, before
a preposition, never between a name's two halves or behind an article. The clips bring their own lines (clips.json).

usage: subs.py <out_dir>"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
WIDTH = 34
SHORTEST = 1.0        # seconds a line stays at least, if the next one lets it
AFTER = .25           # seconds it stays after its last word

# Spoken numbers that are easier to read as figures: money, years, big numbers. Small counts ("three kids") stay words. Longest first.
FIGURES = [('two hundred and eighty dollars', '$280'), ('a hundred and twenty thousand', '120,000'), ('a hundred and ninety billion dollars', '$190 billion'), ('a thousand dollars', '$1,000'), ('two trillion dollars', '$2 trillion'),
           ('twenty-five hundred dollars', '$2,500'), ('twenty-three hundred dollars', '$2,300'), ('forty-two hundred dollars', '$4,200'), ('five hundred dollars', '$500'), ('two hundred dollars', '$200'),
           ('forty thousand dollars', '$40,000'), ('twenty-five thousand dollars', '$25,000'), ('eleven thousand dollars', '$11,000'),
           ('twenty-five hundred', '2,500'), ('twenty-three hundred', '2,300'), ('thirty-four hundred', '3,400'), ('forty-eight hundred', '4,800'), ('thirteen hundred', '1,300'), ('five hundred', '500'),
           ('twenty-eight thousand', '28,000'), ('thirteen thousand', '13,000'), ('nine thousand', '9,000'), ('five thousand', '5,000'), ('three thousand', '3,000'),
           ('ninety-six', '96'), ('nineteen eighties', '1980s'), ('twenty sixteen', '2016'), ('twenty twenty-four', '2024'), ('twenty twenty-one', '2021'), ('twenty twenty', '2020'), ('twenty thirty', '2030'),
           ('ten percent', '10%'), ('twelve percent', '12%'), ('two percent', '2%'), ('eighty years', '80 years'), ('forty-five', '45')]
WEAK = set("""a an the to of and or but that in on for was is it its by with as at from than if so not no your his her their my our who which be been
has have had are were will would can could does did do just more most some any every each this these those first big real new own very too get
last next same single second smartest clean human medical fusion cancer artificial one two three five six nine ten half
he she they we you i he's she's it's they're you're there's that's something's they've we've he'd they'd don't didn't isn't haven't
when where while because into about over like what how nobody everybody Dr.""".lower().split())
OPENS = set('and but or that who which because when where while if so to in on for with from by at as than into about over like before after until without'.split())

# Never cut inside these.
WHOLE = ['in new work', 'look like', 'going on', 'get rid of', 'say it', 'make sure', 'really want', 'for good']


def figures(words):
    """merge spoken numbers into one word, so a line can never cut them in half"""
    out, i = [], 0
    while i < len(words):
        for spoken, written in FIGURES:
            n = len(spoken.split())
            said = ' '.join(w['w'] for w in words[i:i + n])
            m = re.fullmatch(rf'(["“]?){spoken}([.,?!:;]?["”]?)', said, re.I)
            if m:
                parts = (m[1] + written + m[2]).split()
                a, b = words[i]['s'], words[i + n - 1]['e']
                for k, part in enumerate(parts):
                    out.append({**words[i], 'w': part, 's': a + (b - a) * k / len(parts), 'e': a + (b - a) * (k + 1) / len(parts)})
                i += n
                break
        else:
            out.append(words[i])
            i += 1
    return out


def text(words):
    s = ' '.join(w['w'] for w in words)
    s = re.sub(r'(^|\s)"', r'\1“', s).replace('"', '”')
    return s.replace("'", '’')


def break_cost(words, j):
    """how much it hurts to end a line in front of word j"""
    left, right = words[j - 1], words[j]
    near, at = [re.sub(r'[,.?!:;]+$', '', w['w']).lower() for w in words[max(0, j - 3):j + 3]], min(j, 3)
    for phrase in WHOLE:
        part = [re.sub(r'[,.?!:;]+$', '', w).lower() for w in phrase.split()]
        if any(near[i:i + len(part)] == part and i < at < i + len(part) for i in range(len(near))):
            return 200 if phrase != 'wait for is' or near[at - 1] == 'wait' else 0
    if left['w'] != 'Dr.' and re.search(r'[,;:.?!]["”]?$', left['w']):
        return -40
    a, b = left['w'].strip('"“').lower(), right['w'].strip('"“').lower()
    cost = 90 if a in WEAK else 60 if a.endswith("'s") else 0
    if left['w'][:1].isupper() and right['w'][:1].isupper() or re.fullmatch(r'\d+', a):
        cost += 80                       # Jack | Clark, 29 | seconds
    return cost - (15 if b in OPENS else 0)


def split(words):
    """the cheapest way to cut a sentence into lines"""
    n = len(words)
    best = [(0.0, 0)] + [(1e9, 0)] * n
    for j in range(1, n + 1):
        for i in range(j - 1, -1, -1):
            size = len(text(words[i:j]))
            if size > WIDTH and j - i > 1:
                break
            cost = best[i][0] + ((WIDTH - size) / 4) ** 2 + 12 + (0 if j == n else break_cost(words, j))
            if n > 2 and j - i < 2:
                cost += 60               # a single word on its own flickers
            if words[j - 1]['e'] - words[i]['s'] < .8 and n > 2:
                cost += 40
            if cost < best[j][0]:
                best[j] = (cost, i)
    lines, j = [], n
    while j:
        i = best[j][1]
        lines.insert(0, words[i:j])
        j = i
    return lines


timing = json.load(open(f'{HERE}/timing.json', encoding='utf8'))
sentences = {}
for w in timing['words']:
    sentences.setdefault(w['line'], []).append(w)
cues = [[line[0]['s'], line[-1]['e'], text(line)] for words in sentences.values() for line in split(figures(words))]
for clip in json.load(open(f'{HERE}/clips.json', encoding='utf8'))['clips']:
    starts = [at for at, _ in clip['cues']] + [clip['slot_end']]
    cues += [[at, starts[k + 1] - AFTER, line.replace("'", '’')] for k, (at, line) in enumerate(clip['cues'])]
cues.sort()
for cue, following in zip(cues, cues[1:] + [[1e9]]):
    cue[1] = min(max(cue[1] + AFTER, cue[0] + SHORTEST), following[0] - .04)
assert max(len(s) for _, _, s in cues) <= WIDTH, [s for _, _, s in cues if len(s) > WIDTH]


def clock(t, unit, mark):
    n = round(t * unit)
    s = n // unit
    return f'{s // 3600}:{s // 60 % 60:02d}:{s % 60:02d}{mark}{n % unit:0{len(str(unit)) - 1}d}'


with open(f'{OUT}/subtitles.srt', 'w', encoding='utf8') as f:
    for i, (a, b, s) in enumerate(cues, 1):
        f.write(f"{i}\n0{clock(a, 1000, ',')} --> 0{clock(b, 1000, ',')}\n{s}\n\n")
with open(f'{OUT}/subtitles.ass', 'w', encoding='utf8') as f:
    f.write("""[Script Info]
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
""")
    for a, b, s in cues:
        f.write(f"Dialogue: 0,{clock(a, 100, '.')},{clock(b, 100, '.')},Sub,,0,0,0,,{{\\fad(120,160)}}{s}\n")
short = [s for a, b, s in cues if b - a < .7]
print(f'{len(cues)} lines, longest {max(len(s) for _, _, s in cues)} characters, shorter than 0.7 s: {short}')
