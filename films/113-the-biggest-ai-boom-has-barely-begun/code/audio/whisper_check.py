#!/usr/bin/env python3
"""Film 113 · compare Whisper (fal-ai/wizper) transcripts of the TTS takes with the script text.

usage: python3 whisper_check.py <segments.json> <wizper.json> [take ...]
  wizper.json = {"t00": "<transcript>", ...} (one Whisper pass per take, language en)

Both sides are normalised (lower case, A.I. -> ai, digits -> words, $ -> dollars, contractions
expanded, punctuation dropped) and compared word by word. Every difference is printed; a take
with a difference is listed as FAIL at the end. The A.I. check is separate: wherever the script
says "A.I.", Whisper must hear "AI" / "A.I." (not "I", "a", "eye").
"""
import difflib, json, re, sys

ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'x x twenty thirty forty fifty sixty seventy eighty ninety'.split()


def words_lt_1000(n):
    out = []
    if n >= 100:
        out += [ONES[n // 100], 'hundred']
        n %= 100
        if n:
            out.append('and')
    if n >= 20:
        out.append(TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else ''))
    elif n or not out:
        out.append(ONES[n])
    return out


def int_words(n):
    if 2000 <= n <= 2099 and n != 2000:            # years are spoken "twenty twenty-five"
        return ['twenty'] + words_lt_1000(n - 2000)
    out = []
    for size, name in ((10**6, 'million'), (1000, 'thousand')):
        if n >= size:
            out += words_lt_1000(n // size) + [name]
            n %= size
    if n or not out:
        out += words_lt_1000(n)
    return out


CONTR = {"here's": 'here is', "he's": 'he is', "it's": 'it is', "isn't": 'is not', "there's": 'there is',
         "that's": 'that is', "don't": 'do not', "doesn't": 'does not', "can't": 'cannot', "won't": 'will not',
         "i'm": 'i am', "we're": 'we are', "they're": 'they are', "you're": 'you are', "what's": 'what is'}


def norm(t):
    t = t.replace('’', "'").replace('“', '"').replace('”', '"')
    t = re.sub(r'\[[^\]]*\]', ' ', t)                       # voice tags
    t = re.sub(r'\bA\.I\.', 'AI', t)
    t = re.sub(r'\bU\.S\.', 'US', t)
    t = re.sub(r'\$(\d+)\.5 (million|billion)', r'\1 and a half \2 dollars', t)    # Whisper: $1.5 billion
    t = re.sub(r'\$([\d,]+) (million|billion)', r'\1 \2 dollars', t)              # Whisper: $800 billion
    t = re.sub(r'\$([\d,]+)', lambda m: m.group(1) + ' dollars', t)
    t = re.sub(r'\b(\d{1,3}(?:,\d{3})+|\d+)\b(?!\w)', lambda m: ' '.join(int_words(int(m.group(1).replace(',', '')))), t)
    t = t.lower().replace('-', ' ')
    t = re.sub(r'\bplug (ins?)\b', r'plug\1', t)                  # Whisper writes 'plugins' for 'plug-ins'
    t = re.sub(r'\bstart (ups?)\b', r'start\1', t)                # 'start-up' / 'startup'
    t = re.sub(r'\bsuper intelligence\b', 'superintelligence', t)
    t = re.sub(r'\bevery one\b', 'everyone', t)                     # same sound
    t = re.sub(r"\blawyer's\b", "lawyers", t)                       # lawyers' / lawyer's: same sound
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    ws = []
    for w in t.split():
        w = w.strip("'")
        if not w:
            continue
        ws += CONTR.get(w, w).split()
    return ws


# heard differences Whisper can't settle: it writes '$100 million' for both 'a hundred' and 'one hundred'
# (film 113 t27); the take was checked by ear-free forced choice with pocketsphinx (see README).
TOLERATE = {('t27', 'a', 'one')}


def main():
    segs = {s['id']: s for s in json.load(open(sys.argv[1])) if not s.get('slot')}
    wz = json.load(open(sys.argv[2]))
    only = set(sys.argv[3:])
    bad = []
    for tid in sorted(wz):
        if only and tid not in only:
            continue
        a, b = norm(segs[tid]['script']), norm(wz[tid])
        ops = [o for o in difflib.SequenceMatcher(a=a, b=b, autojunk=False).get_opcodes() if o[0] != 'equal']
        tol = [o for o in ops if (tid, ' '.join(a[o[1]:o[2]]), ' '.join(b[o[3]:o[4]])) in TOLERATE]
        ops = [o for o in ops if o not in tol]
        ai_script = len(re.findall(r'\bA\.I\.', segs[tid]['script']))
        ai_heard = len(re.findall(r'\b(AI|A\.I\.|A I)\b', wz[tid]))
        flags = []
        if ops:
            flags.append('%d diff' % len(ops))
        if ai_script and ai_heard < ai_script:
            flags.append('A.I. %d/%d' % (ai_heard, ai_script))
        print('%s %-5s words %3d/%3d %s' % (tid, 'ok' if not flags else 'FAIL', len(a), len(b), ', '.join(flags)))
        for op, i1, i2, j1, j2 in tol:
            print('     tolerated script: %-40s heard: %s (Whisper cannot tell them apart in its written form)' % (' '.join(a[i1:i2]), ' '.join(b[j1:j2])))
        for op, i1, i2, j1, j2 in ops:
            print('     %-7s script: %-40s heard: %s' % (op, ' '.join(a[i1:i2]), ' '.join(b[j1:j2])))
        if flags:
            bad.append(tid)
    print('FAIL:', ' '.join(bad) if bad else 'none')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
