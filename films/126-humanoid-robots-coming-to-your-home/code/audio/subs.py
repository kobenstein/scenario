#!/usr/bin/env python3
"""Film 126 · words and clips -> subtitles.srt + subtitles.ass, one line at the bottom, phrase by phrase.   usage: subs.py <out_dir> [show]

Standard of the channel (REGELN §14.4): FontSize 19 on 384x288, Outline 1.4, MarginV 20, at most 34 characters, figures as digits. bausatz/master.py puts the gold behind the spoken word.
A row that is too long is split in balance; where that would tear a phrase apart, the break is set by hand in BREAKS. show = print every row that was split.
Clips: the words of clips.json with the times in CLIPS below. C7 has subtitles burned in, so it gets none from us.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / 'sfx'))
from level import Film  # noqa: E402

MAX = 34
OUT = Path(sys.argv[1])
F = Film()

# spoken numbers -> digits, longer patterns first
DIGITS = [('twenty twenty-seven', '2027'), ('nineteen fifty-nine', '1959'), ('a hundred and twelve', '112'), ('twenty thousand dollars', '$20,000'), ('thirteen thousand', '13,000'), ('seven thousand', '7,000'),
          ('two and a half dollars', '$2.50'), ('fifty dollars', '$50'), ('for a thousand', 'for 1,000'), ('than a thousand', 'than 1,000'), ('twenty-seven', '27'), ('twenty-five', '25'), ('twenty-four', '24'),
          ('thirty-nine', '39'), ('ninety', '90'), ('twenty', '20'), ('one minute', '1 minute'), ('eight hours', '8 hours'), ('ten seconds', '10 seconds'), ('four times', '4 times')]

# breaks by hand, ' | ' between the lines, figures already as digits
BREAKS = '''
'''

# seconds after the clip begins, and what is said from there on; the last number is where the last line ends
CLIPS = {}


def figures(words):
    """[{'w', 's', 'e'}] -> the same with spoken numbers as digits, one word each time a digit stands for several"""
    out, i = [], 0
    while i < len(words):
        for spoken, digits in DIGITS:
            k = len(spoken.split())
            piece = words[i:i + k]
            m = re.fullmatch(re.escape(spoken) + r'([.,?!:;"”]*)', ' '.join(w['w'] for w in piece), re.I)
            if m:
                parts = (digits + m[1]).split()
                a, b = piece[0]['s'], piece[-1]['e']
                out += [{'w': p, 's': a + (b - a) * n / len(parts), 'e': a + (b - a) * (n + 1) / len(parts)} for n, p in enumerate(parts)]
                i += k
                break
        else:
            out.append(words[i])
            i += 1
    return out


text = lambda words: ' '.join(w['w'] for w in words)
SMALL = set('a an the to of and or that in on for was is it its by with as at from than but if we our your you their her his this no very so'.split())


def split(words):
    if len(text(words)) <= MAX or len(words) < 2:
        return [words]
    def cost(k):
        left, right = words[:k], words[k:]
        return abs(len(text(left)) - len(text(right))) - 25 * left[-1]['w'].endswith((',', ';', ':', '.', '?')) + 30 * (left[-1]['w'].lower() in SMALL) + 40 * (min(len(left), len(right)) < 3)
    k = min(range(1, len(words)), key=cost)
    return split(words[:k]) + split(words[k:])


by_hand = {' '.join(line.split(' | ')): line.split(' | ') for line in BREAKS.strip().split('\n') if line}
used = set()


def pieces(words):
    whole = text(words)
    if whole not in by_hand:
        return split(words)
    used.add(whole)
    out, i = [], 0
    for line in by_hand[whole]:
        k = len(line.split())
        out.append(words[i:i + k])
        i += k
    return out


cues = []
for row in F.rows.values():
    if row['words']:
        parts = pieces(figures(row['words']))
        if 'show' in sys.argv and len(parts) > 1:
            print(row['id'], '*' if text(sum(parts, [])) in by_hand else ' ', ' | '.join(text(p) for p in parts))
        cues += [[p[0]['s'], p[-1]['e'], text(p)] for p in parts]
for start, _, name in F.clips:
    lines = CLIPS.get(name, [])
    for (t, line), (after, _) in zip(lines, lines[1:]):
        cues.append([start + t, start + after, line])
cues.sort()
for k, c in enumerate(cues):         # a line stays a little longer, but never into the next one, and never into a clip
    later = cues[k + 1][0] if k + 1 < len(cues) else c[1] + 2
    clip = min((a for a, _, _ in F.clips if a > c[0] + .01), default=1e9)
    c[1] = min(max(c[1] + .25, c[0] + 1.0), later - .04, clip)


def clock(t, unit, sep):
    n = int(round(t * unit))
    f, s = n % unit, n // unit
    return f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}{sep}{f:0{len(str(unit)) - 1}d}'


OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'subtitles.srt').write_text(''.join(f"{i}\n{clock(a, 1000, ',')} --> {clock(b, 1000, ',')}\n{s}\n\n" for i, (a, b, s) in enumerate(cues, 1)), encoding='utf-8')
(OUT / 'subtitles.ass').write_text('''[Script Info]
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
''' + ''.join(f"Dialogue: 0,{clock(a, 100, '.')[1:]},{clock(b, 100, '.')[1:]},Sub,,0,0,0,,{{\\fad(120,160)}}{s}\n" for a, b, s in cues), encoding='utf-8')
print(len(cues), 'lines, the longest has', max(len(c[2]) for c in cues), 'characters, the shortest stands', f'{min(b - a for a, b, _ in cues):.2f} s')
faults = [f'break set by hand is not used, did the sentence change? {k}' for k in by_hand if k not in used]
faults += [f'too long: {s}' for _, _, s in cues if len(s) > MAX]
c7 = next((a, b) for a, b, name in F.clips if name == 'C7')
faults += [f'over the burned-in subtitles of C7: {s}' for a, b, s in cues if a < c7[1] and b > c7[0]]
if faults:
    sys.exit('\n'.join(faults))
