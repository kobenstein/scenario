#!/usr/bin/env python3
"""timing.json + clip_words.json -> subtitles.ass, subtitles.srt (YouTube) and words.json (when each word is spoken, clips included).

  python3 audio/subs.py OUT_DIR
  python3 bausatz/master.py film.mp4 mix.m4a OUT_DIR/subtitles.ass master.mp4 --worte OUT_DIR/words.json

One line at the bottom, at most 34 characters, FontSize 19 on 384 x 288 (REGELN §14.4). Figures are written as digits (subs_figures.json),
except where the sentence plays with the word. subs_breaks.txt holds the sentences whose lines are laid out by hand. clip_words.json holds the words of the interview clips, in seconds from the clip start."""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = Path(sys.argv[1])
MAX = 34
timing = json.loads((HERE / 'timing.json').read_text(encoding='utf-8'))
clip_words = json.loads((HERE / 'clip_words.json').read_text(encoding='utf-8'))
FIGURES = json.loads((HERE / 'subs_figures.json').read_text(encoding='utf-8'))  # [[spoken, written], ...], longest first
HAND = {line.replace(' | ', ' '): line.split(' | ') for line in (HERE / 'subs_breaks.txt').read_text(encoding='utf-8').splitlines() if line}
used = set()
# a line must not end on a word that belongs to the next one, and it may well begin with one of these
WEAK = set("""a an the to of and or that in on for was is it its by with as at from than but if we our my your his her their no not are were very more one two who so just
 you he she they i you'll it's you'd you've you're i'm he'd they're we'd don't doesn't didn't can can't could couldn't had has have hadn't would will be been there there's what which
 how when where whether because every most almost only even this these those some any all ever never up out put go nobody somebody still already""".split())
OPENS = set('to of for that who and but or with in on at from because when while if so whether how what where than as by about without until after before like once into'.split())
END = re.compile(r'[.?!]["”’]?$')


def joined(words):
    """Words that are spoken as figures become one written word"""
    out, i = [], 0
    while i < len(words):
        for spoken, written in FIGURES:
            n = len(spoken.split())
            part = words[i:i + n]
            found = re.fullmatch('(' + re.escape(spoken) + r')([.,?!:;]*["”’]?)', ' '.join(w['w'] for w in part), flags=re.I) if len(part) == n else None
            if found:
                out.append({**part[0], 'w': written + found.group(2), 'e': part[-1]['e']})
                i += n
                break
        else:
            out.append(words[i])
            i += 1
    return out


def text(words):
    return ' '.join(w['w'] for w in words)


def split(words):
    """The best way to lay a sentence out in lines: few, well filled, long enough to read, broken where the phrase breaks"""
    whole = text(words)
    if whole in HAND:
        used.add(whole)
        lines, i = [], 0
        for line in HAND[whole]:
            j = i + 1
            while text(words[i:j]) != line:
                j += 1
                assert j <= len(words), f'subs_breaks.txt: {line!r} does not follow the words of {whole!r}'
            lines.append(words[i:j])
            i = j
        return lines
    n = len(words)
    best = [(0.0, 0)] + [(1e9, 0)] * n
    for j in range(1, n + 1):
        for i in range(j - 1, -1, -1):
            size = len(text(words[i:j]))
            if size > MAX and j - i > 1:
                break
            lasts = (words[j]['s'] if j < n else words[j - 1]['e'] + .3) - words[i]['s']
            cost = best[i][0] + 14 + (max(0, 26 - size) / 5) ** 2 + max(0, 1.15 - lasts) * 45
            if j < n:
                last, first, breath = words[j - 1]['w'], words[j]['w'].lower().strip('“"'), words[j]['s'] - words[j - 1]['e']
                cost += -16 if last.endswith((',', ';', ':')) else 30 if last.lower().strip('“"') in WEAK else 0 if first in OPENS else 9
                cost -= 14 * min(1, max(0, breath - .04) / .22)
            if cost < best[j][0]:
                best[j] = (cost, i)
    cuts, j = [], n
    while j:
        cuts.append(words[best[j][1]:j])
        j = best[j][1]
    return cuts[::-1]


def clock(t, mark):
    unit = 1000 if mark == ',' else 100
    whole = int(round(t * unit))
    s = whole // unit
    return f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}{mark}{whole % unit:0{3 if mark == "," else 2}d}'


clips = [{'w': w, 's': clip['start'] + s, 'e': min(clip['start'] + e, clip['end']), 'sec': clip['id']} for clip in timing['clips'] for s, e, w in clip_words[clip['id']]]
spoken = sorted(timing['words'] + clips, key=lambda w: w['s'])
words = joined(spoken)
sentences, current = [], []
for i, word in enumerate(words):
    current.append(word)
    after = words[i + 1] if i + 1 < len(words) else None
    if not after or END.search(word['w']) or after['s'] - word['e'] > .6 or after['sec'] != word['sec']:
        sentences.append(current)
        current = []
cues = [[c[0]['s'], c[-1]['e'], text(c)] for sentence in sentences for c in split(sentence)]
for i, cue in enumerate(cues):  # every cue stays a little, never into the next one
    after = cues[i + 1][0] if i + 1 < len(cues) else cue[1] + 2
    cue[1] = min(max(cue[1] + .25, cue[0] + 1.0), after - .04)

OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'words.json').write_text(json.dumps({'words': [{'w': w['w'], 's': round(w['s'], 3), 'e': round(w['e'], 3)} for w in spoken]}, ensure_ascii=False), encoding='utf-8')
(OUT / 'subtitles.srt').write_text(''.join(f'{i}\n{clock(a, ",")} --> {clock(b, ",")}\n{line}\n\n' for i, (a, b, line) in enumerate(cues, 1)), encoding='utf-8')
HEAD = '''[Script Info]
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
'''
(OUT / 'subtitles.ass').write_text(HEAD + ''.join(f'Dialogue: 0,{clock(a, ".")[1:]},{clock(b, ".")[1:]},Sub,,0,0,0,,{{\\fad(120,160)}}{line}\n' for a, b, line in cues), encoding='utf-8')
for line in set(HAND) - used:
    print('subs_breaks.txt: no such sentence:', line)
long = [c for c in cues if len(c[2]) > MAX]
print(len(cues), 'cues, longest', max(len(c[2]) for c in cues), 'characters', *(f'\nTOO LONG {c[0]:.1f} {c[2]}' for c in long))
