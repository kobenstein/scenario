#!/usr/bin/env python3
"""Film 110 'The 30 Biggest AI Breakthroughs of 2026' · skript/skript-v3.md -> audio/vo-v3.txt (spoken text WITH the markers the audio pipeline needs).
The spoken words are NOT touched: the script assert below checks that vo-v3.txt without markers is paragraph-for-paragraph identical to skript/vo-v3.txt
(the fact-checked plain voice text). Kept markers: [MID-ROLL] (6), [LÖSUNG] (1), [CLIP C3: speaker, role – "quote as heard in the clip"].
Dropped: headings (#), notes (>), rules (---), [ABO ...] / [SCHLUSSBILD ...] picture notes.
usage: vo_from_skript.py [skript.md] [plain vo.txt] [out vo.txt]"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SK = os.path.join(HERE, '..', '..', 'skript')
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(SK, 'skript-v3.md')
PLAIN = sys.argv[2] if len(sys.argv) > 2 else os.path.join(SK, 'vo-v3.txt')
OUT = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, 'vo-v3.txt')
# the clip marker of the script carries a long production note; the pipeline needs speaker, role and the quote (AP shotlist wording, "am Ton prüfen")
CLIPS = {'C3': ('Jessie Gommers', 'co-author of the MASAI study, Radboud University Medical Center',
                'The breast radiologists was still the one who made the final recall decision so at this point, AI is not taking over.')}
lines = [l for l in open(SRC, encoding='utf8').read().split('\n') if not l.startswith(('#', '>', '---'))]
paras = [p.strip() for p in re.split(r'\n\s*\n', '\n'.join(lines)) if p.strip()]
out = []
for p in paras:
    if p in ('[MID-ROLL]', '[LÖSUNG]'): out.append(p); continue
    m = re.match(r'^\[CLIP (C\d+)\b', p)
    if m:
        who, role, quote = CLIPS[m.group(1)]; out.append(f'[CLIP {m.group(1)}: {who}, {role} – "{quote}"]'); continue
    if p.startswith('['):
        assert p.endswith(']') and '\n' not in p, p; continue   # picture notes
    assert '[' not in p, p
    out.append(p)
plain = [p.strip() for p in re.split(r'\n\s*\n', open(PLAIN, encoding='utf8').read()) if p.strip()]
mine = [re.sub(r'^\[CLIP (C\d+):.*\]$', r'[CLIP \1]', p, flags=re.S) for p in out if p not in ('[MID-ROLL]', '[LÖSUNG]')]
for i, (a, b) in enumerate(zip(mine, plain)):
    assert a == b, f'paragraph {i} differs:\n  skript: {a}\n  vo-v3 : {b}'
assert len(mine) == len(plain), (len(mine), len(plain))
assert out.count('[MID-ROLL]') == 6 and out.count('[LÖSUNG]') == 1
open(OUT, 'w', encoding='utf8').write('\n\n'.join(out) + '\n')
words = sum(len(p.split()) for p in plain if not p.startswith('['))
print(f'{OUT}: {len(out)} paragraphs, {words} spoken words, 6 x [MID-ROLL], [LÖSUNG], clips {sorted(CLIPS)}; identical to {os.path.basename(PLAIN)} without markers')
