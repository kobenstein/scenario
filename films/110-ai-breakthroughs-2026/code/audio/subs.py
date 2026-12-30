#!/usr/bin/env python3
"""Film 110, voice V4 · timing.json + clip_cues.json → subtitles.srt, subtitles.vtt and subtitles.ass, burned in at the end (REGELN 14.4: FontSize 19, Outline 1.4, MarginV 20, here 30 because of the bar at the foot, lib/bar.mjs).

One line of at most 34 characters at a time. Numbers become figures: every place of the countdown, every number from ten up, years and prices. The breaks fall where the
sentence breathes: after a comma, before a connecting word, never inside a name or behind an article.

usage: subs.py        writes next to this file"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
WIDEST = 34
HOLD, SHORTEST, APART = 0.25, 0.9, 0.04

# spoken → written, before the general rule. The longest have to come first
FIXED = [
    ('fifty-thousand-dollar', '$50,000'), ('sixty-nine dollars', '$69'), ('fifteen hundred dollars', '$1,500'), ('eighteen fifty-nine', '1859'), ('twenty twenty-two', '2022'),
    ('early two-thousands', 'early 2000s'), ('seven or eleven', '7 or 11'), ('every hundred', 'every 100'), ('ninety-nine percent', '99%'), ('sixty-three percent', '63%'),
    ('a thousand times', 'a thousand times'), ('a million dollars', 'a million dollars'),
]
ONES = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
TENS = {w: 10 * i for i, w in enumerate('- - twenty thirty forty fifty sixty seventy eighty ninety'.split()) if w != '-'}
SCALES = {'hundred': 100, 'thousand': 1000, 'million': 10 ** 6, 'billion': 10 ** 9}
LOOSE = set('a an the to of and or that in on for was is are it its by with as at from than but if we our you your my his her their they he she no not this be had has have were one'.split())
TOGETHER = {('artificial', 'intelligence'), ('first', 'time'), ("you're", 'on'), ("there's", 'no'), ("you'd", 'probably'), ('side', 'by'), ('five', 'years'), ('heal', 'you'), ('protects', 'you'),
            ('love', 'her'), ('most', 'every'), ('out', 'of'), ('80', 'out'), ('there', 'was'), ('ask', 'how'), ('would', 'you'), ('standard', 'rules'), ('fair', 'question'), ('company\'s', 'brain')}
LINKS = set('and but or so that which who whose when until because while before after if in on of for from with without to into by at as than like where between behind only'.split())


def core(word):
    return re.sub(r'^[^\w$]+|[^\w%]+$', '', word).lower()


def edges(word):
    return re.match(r'^[^\w$]*', word).group(0), re.search(r'[^\w%]*$', word).group(0)


def value(word):
    if word in ONES or word in TENS:
        return ONES.get(word, TENS.get(word))
    tens, _, ones = word.partition('-')
    return TENS[tens] + ONES[ones] if tens in TENS and 0 < ONES.get(ones, 0) < 10 else None


def join(words, text):
    """several spoken words → one written token with the punctuation around them"""
    return {**words[0], 'w': edges(words[0]['w'])[0] + text + edges(words[-1]['w'])[1], 'e': words[-1]['e']}


def figures(words):
    out, i = [], 0
    while i < len(words):
        fixed = next(((len(spoken.split()), written) for spoken, written in FIXED if [core(w['w']) for w in words[i:i + len(spoken.split())]] == spoken.split()), None)
        if fixed:
            out.append(join(words[i:i + fixed[0]], fixed[1]))
            i += fixed[0]
            continue
        run = []  # the longest number that starts here: 'a hundred and sixty-seven'
        for word in words[i:]:
            text = core(word['w'])
            following = core(words[i + len(run) + 1]['w']) if i + len(run) + 1 < len(words) else ''
            fits = value(text) is not None or (text in SCALES and run) or (text == 'a' and not run and following in SCALES) or (text == 'and' and run and run[-1] in SCALES and value(following) is not None)
            if not fits:
                break
            run.append(text)
            if edges(word['w'])[1]:
                break
        if not run:
            out.append(words[i])
            i += 1
            continue
        total = part = 0
        for text in run:
            if text == 'a':
                part = 1
            elif text == 'hundred':
                part = (part or 1) * 100
            elif text in SCALES:
                total, part = total + (part or 1) * SCALES[text], 0
            elif text != 'and':
                part += value(text)
        total += part
        place = i > 0 and core(words[i - 1]['w']) == 'number'
        if total < 10 and not place:
            out.append(words[i])
            i += 1
            continue
        big = run[-1] if run[-1] in ('million', 'billion') else None
        out.append(join(words[i:i + len(run)], f'{total // SCALES[big]} {big}' if big else f'{total:,}'))
        i += len(run)
    return out


def lines(words):
    """a sentence → the cheapest way to cut it into lines"""
    text = [w['w'] for w in words]
    best = [(0.0, 0)] + [(float('inf'), 0)] * len(words)
    for end in range(1, len(words) + 1):
        for start in range(end - 1, -1, -1):
            length = len(' '.join(text[start:end]))
            if length > WIDEST:
                break
            cost = best[start][0] + 1.2 + ((WIDEST - length) / WIDEST) ** 2 * 1.5
            cost += max(0, 0.8 - (words[end - 1]['e'] - words[start]['s'])) * 12
            if end < len(words):
                last, following = text[end - 1], text[end]
                if edges(last)[1]:
                    cost -= 0.6
                elif core(last) in LOOSE:
                    cost += 4
                elif core(last) in LINKS:
                    cost += 2.5
                elif core(following) in LINKS:
                    cost += 0.1
                elif following[0].isupper() and last[0].isupper():
                    cost += 3
                else:
                    cost += 0.8
                if core(last) == 'number' or (core(last), core(following)) in TOGETHER:
                    cost += 5
                elif last[0].isdigit() and not edges(last)[1]:
                    cost += 1.5
            if cost < best[end][0]:
                best[end] = (cost, start)
    cuts, end = [], len(words)
    while end:
        cuts.append(words[best[end][1]:end])
        end = best[end][1]
    return cuts[::-1]


def main():
    timing = json.loads((HERE / 'timing.json').read_text(encoding='utf-8'))
    clip_cues = json.loads((HERE / 'clip_cues.json').read_text(encoding='utf-8'))
    cues, sentence = [], []
    words = figures(timing['words'])
    for i, word in enumerate(words):
        sentence.append(word)
        following = words[i + 1] if i + 1 < len(words) else None
        if not following or re.search(r'[.?!]["”]?$', word['w']) or following['sec'] != word['sec']:
            cues += [[line[0]['s'], line[-1]['e'], ' '.join(w['w'] for w in line)] for line in lines(sentence)]
            sentence = []
    for clip in timing['clips']:
        spoken = clip_cues[clip['id']]
        starts = [at for at, _ in spoken['cues']] + [spoken['spoken_until']]
        cues += [[clip['start'] + at, clip['start'] + starts[i + 1], text] for i, (at, text) in enumerate(spoken['cues'])]
    cues.sort()
    for cue, following in zip(cues, cues[1:] + [[timing['duration'], 0, '']]):
        cue[1] = min(max(cue[1] + HOLD, cue[0] + SHORTEST), following[0] - APART)

    def stamp(t, digits, comma):
        whole = round(t * 10 ** digits)
        seconds, rest = divmod(whole, 10 ** digits)
        hours = f'{seconds // 3600:02d}' if digits == 3 else str(seconds // 3600)
        return f'{hours}:{seconds % 3600 // 60:02d}:{seconds % 60:02d}{comma}{rest:0{digits}d}'

    (HERE / 'subtitles.srt').write_text(''.join(f"{n}\n{stamp(a, 3, ',')} --> {stamp(b, 3, ',')}\n{text}\n\n" for n, (a, b, text) in enumerate(cues, 1)), encoding='utf-8')
    # for YouTube: its captions lie exactly on the burned-in line, so nobody reads the text twice, and the bar at the foot stays free
    (HERE / 'subtitles.vtt').write_text('WEBVTT\n\n' + ''.join(f"{stamp(a, 3, '.')} --> {stamp(b, 3, '.')} line:84% position:50% align:center\n{text}\n\n" for a, b, text in cues), encoding='utf-8')
    head = """[Script Info]
ScriptType: v4.00+
PlayResX: 384
PlayResY: 288
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter,19,&H00E2EFF3,&H00E2EFF3,&H80000000,&H00000000,0,0,0,0,100,100,0,0,1,1.4,0,2,20,20,30,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    (HERE / 'subtitles.ass').write_text(head + ''.join(f"Dialogue: 0,{stamp(a, 2, '.')},{stamp(b, 2, '.')},Sub,,0,0,0,,{{\\fad(100,120)}}{text}\n" for a, b, text in cues), encoding='utf-8')
    fast = sorted(((len(text) / (b - a), text) for a, b, text in cues), reverse=True)
    print(len(cues), 'lines, longest', max(len(text) for _, _, text in cues), '· shortest on screen', round(min(b - a for a, b, _ in cues), 2), 's · most characters a second', [(round(v), text) for v, text in fast[:4]])


if __name__ == '__main__':
    main()
