#!/usr/bin/env python3
"""Film 117 · compare Whisper (fal-ai/wizper) transcripts of the TTS takes with the script text.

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


SPELL = {'greyed': 'grayed', 'grey': 'gray', 'optimised': 'optimized', 'ageing': 'aging'}   # British/American spelling, not audible


def norm(t):
    t = t.replace('’', "'").replace('“', '"').replace('”', '"')
    t = re.sub(r'\[[^\]]*\]', ' ', t)                       # voice tags
    t = re.sub(r'\bA\.I\.', 'AI', t)
    t = re.sub(r'\bU\.S\.', 'US', t)
    t = re.sub(r'\b20(\d)0s\b', lambda m: 'twenty ' + TENS[int(m.group(1))][:-1] + 'ies', t)   # 2030s -> twenty thirties
    t = re.sub(r'\b([2-9])0s\b', lambda m: TENS[int(m.group(1))][:-1] + 'ies', t)               # 60s -> sixties
    t = re.sub(r'\$([\d,]+)', lambda m: m.group(1) + ' dollars', t)
    t = re.sub(r'\b(\d{1,3}(?:,\d{3})+|\d+)\b(?!\w)', lambda m: ' '.join(int_words(int(m.group(1).replace(',', '')))), t)
    t = t.lower().replace('-', ' ')
    t = re.sub(r'\bcyber (attacks?)\b', r'cyber\1', t)              # Whisper writes 'cyber attack'
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    ws = []
    for w in t.split():
        w = w.strip("'")
        if not w:
            continue
        ws += CONTR.get(w, SPELL.get(w, w)).split()
    return ws


# heard differences that are not audible in the take: the voice runs the final consonant into the next word's
# (toward|s superintelligence, learned|learn to talk); a second recogniser (pocketsphinx forced choice) heard 'toward'
# in all takes and 'learned' in one. Listed, not failed (film 105 t33, three takes with two seeds alike).
TOLERATE = {   # film 117: differences that are spelling, not sound (checked against the second recogniser, fal-ai/wizper, where it ran)
    ('t20', "zhavoronkov's", "zavaronkov's"), ('t20', 'insilico', 'in silico'),   # names: Whisper spells them its own way; wizper heard 'Zhavoronkov' in t10
    ('t21', 'rentosertib', 'rentosatib'), ('t31', 'rentosertib', 'rent assertib'),   # the drug name, spoken ren-TOE-ser-tib; Whisper has no spelling for it
    ('t37', 'kaeberlein', 'kaberlein'),                                               # name, spoken KAY-ber-line
    ('t24', 'superintelligence', 'super intelligence'), ('t22', 'patients', "patient's"), ('t38', 'mail in', 'mailing'), ('t25', 'waitlist', 'wait list'),   # one word / homophones
    ('t01', '', 'you'),   # local Whisper adds 'you' on the trailing silence (a known Whisper artefact); wizper heard the take word for word
}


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
            print('     tolerated script: %-40s heard: %s (spelling, see TOLERATE)' % (' '.join(a[i1:i2]), ' '.join(b[j1:j2])))
        for op, i1, i2, j1, j2 in ops:
            print('     %-7s script: %-40s heard: %s' % (op, ' '.join(a[i1:i2]), ' '.join(b[j1:j2])))
        if flags:
            bad.append(tid)
    print('FAIL:', ' '.join(bad) if bad else 'none')
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
