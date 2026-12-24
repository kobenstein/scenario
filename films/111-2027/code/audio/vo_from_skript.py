#!/usr/bin/env python3
"""Film 111 'AI Insiders: 2027 Will Feel Like 10 Years' · skript/skript-v6.md (final after the fact check, 24.12.2026, wording NOT changed) -> code/audio/vo.txt
(the spoken text for make_segments.py, one paragraph per line). Template: film 105 vo_from_skript.py, via film 113 (plain script without SKRIPT START markers).
skript-v6.md markers and what happens to them:
  [MID-ROLL]  on its own line after the question paragraph -> appended inline to that paragraph ('… What is actually written on next year? [MID-ROLL]'), 4x
  [LÖSUNG]    dropped (no time; a script-structure marker: the solution part starts here, REGELN §3.4a)
  [CLIP Cx]   bare slot marker (C4, C5, C2, C1, C3 in film order) -> [CLIP Cx: speaker, source, "wording"] with the metadata of clips_cfg.json
              (wording, source, times, lower third: ampelseite.md, section Clips)
  course line 'Want to learn how films like this are made? …' -> its own paragraph (its own take, plain voice), 2x
Voice tags: skript-v6.md has none. Only the first paragraph gets [calm, conversational] (films 102 / 103 / 113: one tag at the very start sets the register;
REGELN §14.1 'Regie-Tags sparsam'). Forbidden tags ([softly] [whispers] [quietly] [hushed]) stop the script. 'AI' / 'A.I.' in the spoken text stop it too
(REGELN §5.4: always 'artificial intelligence'); so do digits (years and numbers are spelled out in skript-v6.md already).
VOICE_AID = voice-only spellings of single words (none needed so far; the display text always stays the script's).
usage: vo_from_skript.py [skript-v6.md] [vo.txt]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'skript-v6.md')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'vo.txt')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
COURSE = 'Want to learn how films like this are made? I will share my knowledge soon. The waitlist is in the pinned comment.'
FIRST_TAG = '[calm, conversational] '
out = []
for l in (x.strip() for x in open(SRC, encoding='utf8').read().splitlines()):
    if not l: continue
    if l == '[MID-ROLL]':
        assert out and not out[-1].startswith('[') and out[-1].endswith('?'), ('mid-roll after', out[-1])
        out[-1] += ' [MID-ROLL]'; continue
    if l == '[LÖSUNG]': continue
    m = re.match(r'^\[CLIP\s+(C\d+)\]$', l)
    if m:
        k = m.group(1); c = CFG[k]
        out.append(f'[CLIP {k}: {c["speaker"]}, {c["source"]}, "{c["transcript"]}"]')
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
print(OUT, len(spoken), 'paragraphs,', words, 'spoken words;', sum(1 for l in out if l.startswith('[CLIP')), 'clips,', txt.count('[MID-ROLL]'), 'mid-rolls,',
      txt.count('Subscribe.'), "x 'Subscribe.',", txt.count('pinned comment'), "x 'pinned comment'")
assert txt.count('[MID-ROLL]') == 4 and txt.count('Subscribe.') == 2 and txt.count('pinned comment') == 2 and txt.count('[CLIP ') == 5
