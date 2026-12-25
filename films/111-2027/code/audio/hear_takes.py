#!/usr/bin/env python3
"""Film 111 · does the voice say exactly what the script says? Compares speech recognition with the text.

usage: hear_takes.py <segments.json> <heard.json> [take …]
  heard.json = {"t00": "<what the recogniser wrote>", …}   (faster-whisper, English, one pass per take)

Both sides are brought to the same spelling (lower case, numbers as words, contractions open, no punctuation) and compared
word by word. Every difference is printed. What only the spelling can explain is listed in SAME, never a missing word."""
import difflib
import json
import re
import sys

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
OPEN = {"can't": 'cannot', "won't": 'will not', "that's": 'that is', "it's": 'it is', "he's": 'he is', "they're": 'they are',
        "you're": 'you are', "who's": 'who is', "there's": 'there is', "you'd": 'you would', "you've": 'you have', "we've": 'we have',
        "something's": 'something is', "who'd": 'who would', "you'll": 'you will', "they'd": 'they would', "they've": 'they have',
        "he'd": 'he would', "doctor": 'dr', "ok": 'okay'}
SAME = {'nome': 'noam', 'gnome': 'noam', 'mccary': 'makary', 'mackary': 'makary', 'macari': 'makary', 'mckary': 'makary', 'kaya': 'kaia', 'kya': 'kaia',
        'webber': 'weber', "webber's": "weber's", 'arens': 'ahrens', 'nicholas': 'nicklas', 'nicklaus': 'nicklas', 'waitlist': 'wait list'}


def number(n):
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + (' ' + ONES[n % 10] if n % 10 else '')
    if 2000 < n < 2100:
        return 'twenty ' + number(n - 2000)
    return number(n // 100) + ' hundred' + (' ' + number(n % 100) if n % 100 else '')


def plain(text):
    t = re.sub(r'\[[^\]]*\]', ' ', text).replace('’', "'")
    t = re.sub(r'\b(\d+)(?:st|nd|rd|th)\b', lambda m: {28: 'twenty eighth'}.get(int(m[1]), m[0]), t)
    t = re.sub(r'\b\d+\b', lambda m: number(int(m[0])), t).lower().replace('-', ' ')
    out = []
    for w in re.findall(r"[a-z0-9']+", t):
        w = w.strip("'")
        w = SAME.get(w, w)
        out += OPEN.get(w, w).split()
    return out


segments = {s['id']: s for s in json.load(open(sys.argv[1])) if not s.get('slot')}
heard = json.load(open(sys.argv[2]))
wrong = []
for name in sys.argv[3:] or sorted(heard):
    a, b = plain(segments[name]['script']), plain(heard[name])
    diff = [d for d in difflib.SequenceMatcher(a=a, b=b, autojunk=False).get_opcodes() if d[0] != 'equal']
    print(name, len(a), 'words', 'ok' if not diff else '')
    for _, i, j, k, n in diff:
        print(f"     script: {' '.join(a[max(0, i - 2):i])} [{' '.join(a[i:j])}] {' '.join(a[j:j + 2])}   heard: [{' '.join(b[k:n])}]")
    if diff:
        wrong.append(name)
print('to look at:', *(wrong or ['none']))
