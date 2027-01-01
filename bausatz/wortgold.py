#!/usr/bin/env python3
"""Subtitles in which the word that is being spoken stands on gold (Jakob, 26.12.2026, REGELN §14.4).

  python3 bausatz/wortgold.py SUBTITLES.ass TIMING.json GOLD.ass

Takes the finished lines as they are: text, times and place stay the same. TIMING.json says when each word is spoken ("words": [{"w", "s", "e"}]).
Figures get the time of the words they stand for ("eight hundred billion dollars" → "$800 billion"). Interview clips have no word times,
there the time of the line is shared out by the length of the words.
bausatz/master.py does this by itself for every film. Only films that burn their subtitles in without it need this call.
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import ImageFont

W, H = 1920, 1080
GOLD, INK = '#F2B632', '#17142B'  # the gold of the channel, and the night blue of the word on it
STRENGTH = 0.8  # how much the gold covers the picture. Full gold was too loud (Jakob, 26.12.2026: „eine Spur dezenter“)
SIDE, CORNER = 8, 12  # px: gold left and right of the word (a space is 16 wide), radius
TOP, BOTTOM = 0.84, 0.27  # gold above and below the baseline, in parts of the font size
SHORTEST = 0.1  # s: "a" and "of" would only flash otherwise
PAUSE = 0.35  # s: up to here the gold waits on the word for the next one


def seconds(clock):
    hours, minutes, rest = clock.split(':')
    return int(hours) * 3600 + int(minutes) * 60 + float(rest)


def clock(t):
    whole = round(t * 100)
    return f'{whole // 360000}:{whole // 6000 % 60:02d}:{whole // 100 % 60:02d}.{whole % 100:02d}'


def colour(hexa):
    return f'&H{hexa[5:7]}{hexa[3:5]}{hexa[1:3]}&'


def core(word):
    return re.sub(r'[^\w]', '', word).lower()


def share(written, start, end):
    """[(start, end)] for words that follow each other between two times, by their length"""
    weights = [len(word) + 1 for word in written]
    at = [start + (end - start) * sum(weights[:i]) / sum(weights) for i in range(len(weights) + 1)]
    return list(zip(at, at[1:]))


def times(written, spoken):
    """When each written word is spoken: ([(start, end)], number of words that are written as they are spoken)"""
    match = difflib.SequenceMatcher(None, [core(w) for w in written], [core(w['w']) for w in spoken], autojunk=False)
    groups = []  # [written words, spoken words], both never empty in the end
    for kind, a, b, c, d in match.get_opcodes():
        groups += [[written[a + i:a + i + 1], spoken[c + i:c + i + 1]] for i in range(b - a)] if kind == 'equal' else [[written[a:b], spoken[c:d]]]
    i = 0
    while i < len(groups):
        if len(groups) > 1 and not all(groups[i]):  # "dollars" after "$800 billion" belongs to the word before it
            first = max(i - 1, 0)
            groups[first:first + 2] = [[groups[first][0] + groups[first + 1][0], groups[first][1] + groups[first + 1][1]]]
            i = first
        else:
            i += 1
    return [span for words, heard in groups for span in share(words, heard[0]['s'], heard[-1]['e'])], sum(block.size for block in match.get_matching_blocks())


class Font:
    """Measures like the renderer of the subtitles (libass): the size of a style is the height from ascender to descender"""

    def __init__(self, name, size):
        file = subprocess.run(['fc-match', '-f', '%{file}', f'{name}:regular'], capture_output=True, text=True, check=True).stdout
        self.font = ImageFont.truetype(file, 1000)
        ascent, descent = self.font.getmetrics()
        self.em = size * 1000 / (ascent + descent)
        self.descent = size * descent / (ascent + descent)

    def width(self, text):
        return self.font.getlength(text) * self.em / 1000


def box(x0, y0, x1, y1, r):
    k = r * 0.45
    p = lambda *numbers: ' '.join(f'{n:.1f}' for n in numbers)
    return (f'm {p(x0 + r, y0)} l {p(x1 - r, y0)} b {p(x1 - k, y0, x1, y0 + k, x1, y0 + r)} l {p(x1, y1 - r)} b {p(x1, y1 - k, x1 - k, y1, x1 - r, y1)} '
            f'l {p(x0 + r, y1)} b {p(x0 + k, y1, x0, y1 - k, x0, y1 - r)} l {p(x0, y0 + r)} b {p(x0, y0 + k, x0 + k, y0, x0 + r, y0)}')


def gild(subtitles, words):
    """text of the .ass file, words of timing.json → text of the .ass file with the gold"""
    size = {key: int(re.search(rf'^PlayRes{key}:\s*(\d+)', subtitles, re.M).group(1)) for key in 'XY'}
    wide, high = W / size['X'], H / size['Y']
    style_keys = [key.strip() for key in re.search(r'^\[V4\+ Styles\]\s*\nFormat:(.*)', subtitles, re.M).group(1).split(',')]
    scales = {'Fontsize': high, 'Outline': high, 'Shadow': high, 'MarginV': high, 'MarginL': wide, 'MarginR': wide}
    styles, out, equal, compared = {}, [], 0, 0

    for line in subtitles.splitlines():
        if line.startswith('PlayRes'):  # one unit = one pixel, so that the gold and the text agree
            line = f'PlayResX: {W}' if line.startswith('PlayResX') else f'PlayResY: {H}'
        elif line.startswith('Style:'):
            style = dict(zip(style_keys, [value.strip() for value in line[6:].split(',')]))
            style.update({key: f'{float(style[key]) * factor:g}' for key, factor in scales.items() if key in style})
            if style['Alignment'] != '2':
                sys.exit(f'Style {style["Name"]}: the gold is only made for lines at the bottom in the middle (Alignment 2).')
            styles[style['Name']] = style, Font(style['Fontname'], float(style['Fontsize']))
            line = 'Style: ' + ','.join(style.values())
        if not line.startswith('Dialogue:'):
            out.append(line)
            continue

        _, begin, finish, name, actor, left, right, bottom, effect, text = line[9:].split(',', 9)
        tags, text = re.fullmatch(r'((?:\{[^}]*\})*)(.*)', text).groups()
        if '\\N' in text or '{' in text:
            sys.exit(f'One line at a time and no tags inside it, please: {text}')
        written = text.split()
        if not written:
            out.append(line)
            continue
        text = ' '.join(written)
        start, end = seconds(begin), seconds(finish)
        heard = [w for w in words if start - 0.02 <= w['s'] < end]
        if heard:
            spans, same = times(written, heard)
            equal, compared = equal + same, compared + len(written)
        else:
            spans = share(written, start, end)
        begins = [max(span[0], start) for span in spans]
        for i in range(1, len(begins)):
            begins[i] = max(begins[i], begins[i - 1] + SHORTEST)
        begins = [min(at, end - SHORTEST * (len(begins) - i)) for i, at in enumerate(begins)]
        begins = [round(max(at, start), 2) for at in begins]

        style, font = styles[name.strip()]
        base = H - float(style['MarginV']) - font.descent
        edge = (W + float(style.get('MarginL', 0)) - float(style.get('MarginR', 0)) - font.width(text)) / 2
        fade = re.search(r'\\fad\((\d+),(\d+)\)', tags)
        come, go = fade.groups() if fade else (0, 0)
        gold, parts, place = [], [], 0
        for i, word in enumerate(written):
            on, following = begins[i], begins[i + 1] if i + 1 < len(written) else end
            off = following if following - spans[i][1] <= PAUSE else max(spans[i][1] + 0.1, on + SHORTEST)
            x0, x1 = (edge + font.width(text[:n]) for n in (place, place + len(word)))
            place += len(word) + 1
            if on < off:
                shape = box(x0 - SIDE, base - TOP * font.em, x1 + SIDE, base + BOTTOM * font.em, CORNER)
                soft = f'\\fad({come if on - start < 0.05 else 0},{go if end - off < 0.05 else 0})'
                gold.append(f'Dialogue: 0,{clock(on)},{clock(off)},{name},,0,0,0,,{{\\an7\\pos(0,0)\\bord0\\shad0\\1c{colour(GOLD)}\\1a&H{round(255 * (1 - STRENGTH)):02X}&{soft}\\p1}}{shape}')
            a, b = round((on - start) * 1000), round((off - start) * 1000)
            plain = f'\\1c&H{style["PrimaryColour"][-6:]}&\\3c&H{style["OutlineColour"][-6:]}&\\3a&H{style["OutlineColour"][2:4]}&\\bord{style["Outline"]}'
            dark = f'\\1c{colour(INK)}\\3c{colour(INK)}\\3a&H00&\\bord0.5'
            # done by the very millisecond the gold comes or goes: a frame that falls exactly on it would otherwise show the old word dark without gold
            parts.append(f'{{{plain}\\t({a - 1},{a},{dark})\\t({b - 1},{b},{plain})}}{word}' if a > 0 else f'{{{dark}\\t({b - 1},{b},{plain})}}{word}')
        out += [*gold, f'Dialogue: 1,{begin.strip()},{finish.strip()},{name},{actor},{left},{right},{bottom},{effect},{tags}{" ".join(parts)}']

    if compared and equal < 0.7 * compared:
        sys.exit(f'Only {equal} of {compared} words of the subtitles are spoken at their time. The timing file belongs to another version of the voice.')
    return '\n'.join(out) + '\n'


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    subtitles, timing, gold = map(Path, sys.argv[1:])
    gold.write_text(gild(subtitles.read_text(encoding='utf-8'), json.loads(timing.read_text(encoding='utf-8'))['words']), encoding='utf-8')
    print(gold)


if __name__ == '__main__':
    main()
