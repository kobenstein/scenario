#!/usr/bin/env python3
"""Film 113 'The Biggest AI Boom Has Barely Begun' · skript/vo-v4.txt (final, NOT changed) -> code/audio/vo.txt (the spoken text for make_segments.py,
one paragraph per line). Template: film 105 vo_from_skript.py (there the source was skript-v3.md; here the final VO text vo-v4.txt is the source).
vo-v4.txt markers and what happens to them:
  [MID-ROLL]  on its own line after the question paragraph -> appended inline to that paragraph ('… vanish in a single day? [MID-ROLL]'), 5x
  [LÖSUNG]    dropped (no time, a script-structure marker: the solution part starts here, REGELN §3.4a)
  [CLIP C1: speaker – "wording" (notes)] -> [CLIP C1: speaker, source, "wording"] with clips_cfg.json (the wording must equal its 'transcript')
  course line 'Want to learn how films like this are made? …' -> its own paragraph (its own take, plain voice), 2x
Voice tags: vo-v4.txt has none. Only the first paragraph gets [calm, conversational] (as films 102 / 103 / 115: one tag at the very start sets the
register; REGELN §14.1 'Regie-Tags sparsam'). Forbidden tags ([softly] [whispers] [quietly] [hushed]) stop the script. 'AI' / 'A.I.' in the spoken text
stop the script too (REGELN §5.4: always 'artificial intelligence'). Digits stop it (years are spelled out in vo-v4.txt already).
usage: vo_from_skript.py [vo-v4.txt] [vo.txt]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v4.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'vo.txt')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
COURSE = 'Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.'
FIRST_TAG = '[calm, conversational] '
out = []
for l in (x.strip() for x in open(SRC, encoding='utf8').read().splitlines()):
    if not l: continue
    if l == '[MID-ROLL]':
        assert out and not out[-1].startswith('[') and out[-1].endswith(('?', '.')), ('mid-roll after', out[-1])
        out[-1] += ' [MID-ROLL]'; continue
    if l == '[LÖSUNG]': continue
    m = re.match(r'^\[CLIP\s+(C\d+):\s*([^–-]+?)\s*[–-]\s*"(.*?)"\s*\((.*)\)\]$', l)
    if m:
        k, who, words, note = m.groups(); c = CFG[k]
        assert words == c['transcript'], (k, words, c['transcript'])
        assert who.startswith(c['speaker']), (who, c['speaker'])
        out.append(f'[CLIP {k}: {c["speaker"]}, {c["source"]}, "{words}"]')
        continue
    assert not l.startswith('['), ('unknown marker line', l)
    assert not re.search(r'\[', l), ('tag inside a paragraph', l)
    assert not re.search(r'\bA\.?I\.?\b', l), ('AI abbreviation in the spoken text (REGELN §5.4)', l)
    assert not re.search(r'\d', l), ('digit left in the spoken text', l)
    if COURSE in l and l != COURSE:   # the course line becomes its own paragraph
        a, b = l.split(COURSE); assert not b.strip(), l
        out.append(a.strip()); out.append(COURSE); continue
    out.append(l)
out[0] = FIRST_TAG + out[0]
txt = '\n\n'.join(out) + '\n'
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', txt, re.I), 'forbidden tag'
open(OUT, 'w', encoding='utf8').write(txt)
spoken = [l for l in out if not l.startswith('[CLIP')]
words = len(re.sub(r'\[[^\]]*\]', ' ', '\n'.join(spoken)).split())
print(OUT, len(spoken), 'paragraphs,', words, 'spoken words;', sum(1 for l in out if l.startswith('[CLIP')), 'clip,', txt.count('[MID-ROLL]'), 'mid-rolls,',
      txt.count('Then subscribe.'), "x 'subscribe',", txt.count('pinned comment'), "x 'pinned comment'")
assert txt.count('[MID-ROLL]') == 5 and txt.count('Then subscribe.') == 2 and txt.count('pinned comment') == 2
