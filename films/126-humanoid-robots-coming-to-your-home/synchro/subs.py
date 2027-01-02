#!/usr/bin/env python3
"""Film 126 · the dubbed words become subtitles for YouTube: at most two lines of 42 characters, figures as digits, the clips with their translation.

  subs.py <work_dir> <lang> <out.srt> [show]      show: print every cue that needed a break inside a sentence

needs  <work_dir>/<lang>/timing.json (place.py) and clips.json (clips.py, without --plain)"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
FILM = json.loads((HERE.parent / 'code/audio/timing.json').read_text())
LINE, LONGEST, HOLD, AIR = 42, 6.0, 1.2, .04         # characters, s on screen, s that a cue may stay longer, s between two cues
TURING = ('Turing.', 61.15, 62.10)                    # the answer in clip C5 stays English

DIGITS = {
    'de': [('zweitausendsiebenundzwanzig', '2027'), ('neunzehnhundertneunundfünfzig', '1959'), ('zweihundertfünfzig', '250'), ('zwanzigtausend', '20.000'), ('dreizehntausend', '13.000'), ('siebentausend', '7.000'),
           ('hundertzwölf', '112'), ('siebenundzwanzig', '27'), ('fünfundzwanzig', '25'), ('vierundzwanzig', '24'), ('neununddreißig', '39'), ('zweieinhalb Dollar', '2,50 Dollar'), ('neunzig', '90'), ('fünfzig', '50'),
           ('zwanzig', '20'), ('auf tausend', 'auf 1.000'), ('Über tausend', 'Über 1.000'), ('acht Stunden', '8 Stunden'), ('zehn Sekunden', '10 Sekunden')],
    'es': [('dos mil veintisiete', '2027'), ('mil novecientos cincuenta y nueve', '1959'), ('doscientas cincuenta', '250'), ('veinte mil', '20 mil'), ('trece mil', '13 mil'), ('siete mil', '7 mil'), ('ciento doce', '112'),
           ('veintisiete', '27'), ('veinticinco', '25'), ('veinticuatro', '24'), ('treinta y nueve', '39'), ('noventa', '90'), ('cincuenta', '50'), ('veinte', '20'), ('a mil.', 'a 1000.'), ('de mil personas', 'de 1000 personas'),
           ('ocho horas', '8 horas'), ('diez segundos', '10 segundos')]}
# a line may well begin with these words, and should not end with those
BEGIN = {'de': 'und oder aber weil dass ob wenn als um damit während bis obwohl denn sondern wo wie woher warum nur der die das den dem des ein eine einen einem einer kein keine keinen mein meine dein deine deinen deinem deiner sein seine ihr ihre'.split(), 'es': 'y e o u pero porque que si cuando como mientras hasta aunque sino donde para por con sin solo el la los las un una unos unas su sus tu tus mi mis este esta'.split()}
PLACE = {'de': 'in im an am auf mit von vom zu zum zur bei beim für über unter aus nach vor hinter durch gegen ohne seit neben zwischen ins ans aufs'.split(), 'es': 'en a al de del desde entre sobre tras bajo contra hacia según con por para sin hasta'.split()}
HANG = {'de': '''der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner mein meine meinen dein deine deinen deinem deiner sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer
        zu sehr nicht so und oder aber nur auch ganz rund etwa über je dass ob wenn als weil wer was wie wo diese dieser dieses diesen diesem jede jeder jedes jeden ich du er sie es wir man mehr noch'''.split(),
        'es': '''el la los las un una unos unas mi tu su mis tus sus no muy tan más ni y e o u pero que si cuando como porque lo le les se me te nos hay ha han he es son está este esta estos estas ese esa esos esas
        cada casi solo unas ya qué quién cómo'''.split()}


# short pronouns belong to the word before them
LEAN = {'de': 'sich es er sie ich du wir man mich dich mir dir ihm ihn uns'.split(), 'es': 'ni tú él ella'.split()}


def stamp(t):
    ms = round(t * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


def digits(tokens, lang):
    """spoken numbers -> digits; the words of one number become one token"""
    for spoken, written in DIGITS[lang]:
        want = spoken.lower().split()
        k = 0
        while k + len(want) <= len(tokens):
            part = [re.sub(r'^[«„“"¿¡(]+|[.,;:!?»“”")]+$', '', t[0]).lower() for t in tokens[k:k + len(want)]]
            plain = [re.sub(r'[.,;:]+$', '', w) for w in want]
            if part == plain and (not want[-1].endswith('.') or tokens[k + len(want) - 1][0].endswith('.')):
                first, last = tokens[k][0], tokens[k + len(want) - 1][0]
                before, behind = re.match(r'^[«„“"¿¡(]*', first)[0], re.search(r'[.,;:!?»“”")]*$', last)[0]
                text = (before + written.rstrip('.') + behind).split(' ')
                if len(text) == len(want):
                    tokens[k:k + len(want)] = [(w, t[1], t[2]) for w, t in zip(text, tokens[k:k + len(want)])]
                else:
                    a, b = tokens[k][1], tokens[k + len(want) - 1][2]
                    tokens[k:k + len(want)] = [(w, a + (b - a) * i / len(text), a + (b - a) * (i + 1) / len(text)) for i, w in enumerate(text)]
                k += len(text)
            else:
                k += 1
    return tokens


def tear(a, b, lang):
    """how much it hurts to break between two words"""
    bare = lambda w: re.sub(r'[^\wäöüßáéíóúñ]', '', w.lower())
    if re.search(r'[.?!:;][»“”")]*$', a):
        return 0
    if re.search(r',[»“”")]*$', a):
        return 1.5
    if bare(a) in HANG[lang] or bare(a) in PLACE[lang] or re.fullmatch(r'[\d.,]+', a):
        return 30
    if lang == 'de' and (bare(b) in LEAN[lang] or re.fullmatch(r'(zu|ab|an|aus|ran|raus|rein)[.,:?!]', b) or b[:1].isupper() and a[:1].islower() and re.search(r'(e|er|en|es|em)$', a)):      # "kam | er", "schaut | zu.", "kleine | Kinder"
        return 18
    return 5 if bare(b) in BEGIN[lang] else 6 if bare(b) in PLACE[lang] else 11


def lines(tokens, lang):
    """(cost, text) of one cue in one or two lines; None if it does not fit"""
    words = [t[0] for t in tokens]
    whole = ' '.join(words)
    if len(whole) <= LINE:
        return 0, whole
    best = None
    for k in range(1, len(words)):
        a, b = ' '.join(words[:k]), ' '.join(words[k:])
        if len(a) <= LINE and len(b) <= LINE:
            cost = tear(words[k - 1], words[k], lang) + .35 * abs(len(a) - len(b))
            if best is None or cost < best[0]:
                best = (cost, a + '\n' + b)
    return best


def cut(tokens, lang):
    """a sentence becomes cues"""
    best = [(0, [])] + [None] * len(tokens)
    for j in range(1, len(tokens) + 1):
        for i in range(j):
            got = lines(tokens[i:j], lang) if best[i] else None
            if got is None:
                continue
            lasts = tokens[j - 1][2] - tokens[i][1]
            cost = best[i][0] + 9 + got[0] + 40 * max(0, lasts - LONGEST) + 14 * max(0, 1.3 - lasts) + (1.6 * tear(tokens[j - 1][0], tokens[j][0], lang) if j < len(tokens) else 0)
            if best[j] is None or cost < best[j][0]:
                best[j] = (cost, best[i][1] + [(tokens[i][1], tokens[j - 1][2], got[1])])
    return best[-1][1]


def main():
    work, lang, out = Path(sys.argv[1]) / sys.argv[2], sys.argv[2], Path(sys.argv[3])
    rows = {}
    for w in json.loads((work / 'timing.json').read_text())['words']:
        rows.setdefault(w['row'], []).append((w['w'], w['s'], w['e']))
    cues, split = [], []
    for tokens in rows.values():
        part = cut(digits(tokens, lang), lang)
        split += [part] * (len(part) > 1)
        cues += part
    for d in json.loads((work / 'clips.json').read_text()):
        words = d['text'].split()
        edge = [0]
        for w in words:
            edge.append(edge[-1] + len(w) + 1)
        tokens = [(w, d['s'] + (d['e'] - d['s']) * a / edge[-1], d['s'] + (d['e'] - d['s']) * b / edge[-1]) for w, a, b in zip(words, edge, edge[1:])]
        cues += cut(digits(tokens, lang), lang)
    a, text = TURING[1], TURING[0]
    cues = sorted(cues + [(a, TURING[2], text)])
    # two very short ones after each other share the screen; never across a clip or an ad break
    walls = sorted([c['start'] for c in FILM['clips']] + [c['end'] for c in FILM['clips']] + [m['question_end'] + .1 for m in FILM['midrolls']])
    k = 0
    while k + 1 < len(cues):
        (a, b, x), (c, d, y) = cues[k], cues[k + 1]
        if '\n' not in x + y and min(b - a, d - c) < 1.25 and c - b < .6 and d - a < 5 and not any(b - .05 < w < c + .05 for w in walls) and y != TURING[0]:
            cues[k:k + 2] = [(a, d, x + '\n' + y)]
        k += 1
    done = []
    for k, (a, b, text) in enumerate(cues):
        room = (cues[k + 1][0] if k + 1 < len(cues) else FILM['duration']) - AIR
        wall = min((w for w in walls if w > b - .05), default=1e9)
        need = max(a + 1.0, a + len(text.replace('\n', ' ')) / 17, b + .25)
        done.append((a, max(min(b, room), min(need, b + HOLD, room, max(b, wall))), text))
    out.write_text('\n\n'.join(f'{n}\n{stamp(a)} --> {stamp(b)}\n{text}' for n, (a, b, text) in enumerate(done, 1)) + '\n', encoding='utf-8')
    if 'show' in sys.argv:
        for part in split:
            print('  ‖  '.join(t.replace('\n', ' | ') for _, _, t in part))
    speed = sorted(((len(t.replace('\n', ' ')) / (b - a), a, t) for a, b, t in done), reverse=True)
    faults = [f'overlap at {stamp(c[0])}' for p, c in zip(done, done[1:]) if c[0] < p[1]] + [f'too wide at {stamp(a)}: {t}' for a, _, t in done if max(map(len, t.split('\n'))) > LINE or t.count('\n') > 1] + [f'too short at {stamp(a)}: {t}' for a, b, t in done if b - a < .5]
    print(f'{lang}: {len(done)} cues, {stamp(done[0][0])} to {stamp(done[-1][1])}, characters per second: middle {speed[len(speed) // 2][0]:.0f}, over 22: {sum(s > 22 for s, _, _ in speed)}, most {speed[0][0]:.0f} ({speed[0][2]!r} at {stamp(speed[0][1])})')
    print('\n'.join(faults) if faults else 'no faults')


if __name__ == '__main__':
    main()
