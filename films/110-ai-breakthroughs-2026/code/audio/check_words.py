#!/usr/bin/env python3
"""Film 110, Fassung V4 · does the voice say what the script says?

Compares a Whisper transcript of the joined takes (fal-ai/wizper, plain text) with the script and prints every place where they differ,
with the take it stands in. Numbers, spelling variants and hyphens are levelled first, so what is left is worth listening to.

usage: check_words.py TRANSCRIPT.txt [TRANSCRIPT2.txt ...]      (in film order; t59 is the recording of t33 and is left out)
"""
import difflib, json, os, re, sys, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()


def spell(n):
    """1984 -> ['one','thousand','nine','hundred','eighty','four']"""
    if n < 20: return [ONES[n]]
    if n < 100: return [TENS[n // 10]] + ([ONES[n % 10]] if n % 10 else [])
    for size, name in ((10 ** 9, 'billion'), (10 ** 6, 'million'), (1000, 'thousand'), (100, 'hundred')):
        if n >= size:
            return spell(n // size) + [name] + (spell(n % size) if n % size else [])


def level(text):
    """list of comparable words"""
    t = ''.join(c for c in unicodedata.normalize('NFKD', text) if not unicodedata.combining(c)).lower().replace('’', "'")
    t = re.sub(r'\$\s?([\d,.]+)( (?:thousand|million|billion))?', r'\1\2 dollars', t).replace('%', ' percent')
    t = re.sub(r'(?<=\d),(?=\d{3})', '', t)
    out = []
    for w in re.findall(r"\d+(?:\.\d+)?|[a-z']+", t):
        w = w.strip("'")
        if w.replace('.', '').isdigit():
            whole, _, rest = w.partition('.')
            out += spell(int(whole)) + (['point'] + [ONES[int(c)] for c in rest] if rest else [])
        elif w and w not in ('and', 'a'):          # 'a hundred and seven' against '107'
            out.append(w)
    return out


takes = [s for s in json.load(open(f'{HERE}/segments.json')) if not s.get('clip') and s['id'] != 't59']
script, owner = [], []
for s in takes:
    words = level(s['script'])
    script += words
    owner += [s['id']] * len(words)
heard = level(' '.join(open(f).read() for f in sys.argv[1:]))
bad = 0
for op, a, b, c, d in difflib.SequenceMatcher(None, script, heard, autojunk=False).get_opcodes():
    if op == 'equal' or ''.join(script[a:b]) == ''.join(heard[c:d]):
        continue
    bad += 1
    print(f"{owner[min(a, len(owner) - 1)]}  script: {' '.join(script[max(0, a - 3):a])} [{' '.join(script[a:b])}] {' '.join(script[b:b + 2])}   heard: [{' '.join(heard[c:d])}]")
print(f'{len(script)} words in the script, {len(heard)} heard, {bad} places differ')
