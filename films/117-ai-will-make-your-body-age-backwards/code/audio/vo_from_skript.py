#!/usr/bin/env python3
"""Film 117 'AI Will Make Your Body Age Backwards' · skript/vo-v6.txt (final, fact-checked spoken text, NOT rewritten here) -> skript/vo-v6-ton.txt
(one paragraph per line, clip lines expanded with their metadata). Template: film 105 vo_from_skript.py (there the input was skript-v3.md).
vo-v6.txt is already voice text: one paragraph per block, numbers spelled out ('twenty twenty-six'), 'artificial intelligence' written out (REGELN §5.4).
Markers kept for make_segments.py:
  [CLIP Cn]   alone on a line (no wording in vo-v6) -> [CLIP Cn: speaker, youtube-id time mark, "wording"] with clips_cfg.json (speaker, source, transcript)
  [MID-ROLL]  inline after the five questions
  [LÖSUNG]    at the start of the solution paragraph (structure mark; make_segments.py flags that take 'solution', the voice never sees it)
Checks (stop the script): no digit in the spoken text, no 'AI' / 'A.I.' / 'AGI' / 'ASI' abbreviation (§5.4), no forbidden tag ([softly] [whispers] [quietly] [hushed]),
no other bracket marker, every clip id in clips_cfg.json with a transcript. vo-v6 carries no voice tags; make_segments.py adds them sparingly (STANDARD-STIMME.md).
usage: vo_from_skript.py [vo-v6.txt] [vo-v6-ton.txt]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v13.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(FILM, 'skript', 'vo-v13-ton.txt')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
out = []
for l in (x.strip() for x in open(SRC, encoding='utf8').read().splitlines()):
    if not l: continue
    m = re.match(r'^\[CLIP\s+(C\d+)\]$', l)
    if m:
        k = m.group(1); c = CFG[k]
        assert c.get('transcript'), k
        out.append(f'[CLIP {k}: {c["speaker"]}, {c["source"]}, "{c["transcript"]}"]')
        continue
    sol = l.startswith('[LÖSUNG]')
    if sol: l = l[len('[LÖSUNG]'):].strip()
    body = l[: -len('[MID-ROLL]')] if l.endswith('[MID-ROLL]') else l
    assert '[' not in body, ('unknown marker', l)
    assert not re.search(r'\d', body), ('digit in the spoken text', l)
    assert not re.search(r'\b(AI|A\.I\.|AGI|ASI)\b', body), ('abbreviation in the spoken text (REGELN §5.4)', l)
    out.append(('[LÖSUNG] ' if sol else '') + l)
txt = '\n\n'.join(out) + '\n'
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', txt, re.I), 'forbidden tag'
open(OUT, 'w', encoding='utf8').write(txt)
spoken = [re.sub(r'\[[^\]]*\]', ' ', l) for l in out if not l.startswith('[CLIP')]
print(OUT, len(spoken), 'paragraphs,', len(' '.join(spoken).split()), 'spoken words;', sum(1 for l in out if l.startswith('[CLIP')), 'clips,',
      txt.count('[MID-ROLL]'), 'mid-rolls,', txt.count('[LÖSUNG]'), 'solution mark,', txt.count('Subscribe.'), "x 'Subscribe.',", txt.count('pinned comment'), "x 'pinned comment'")
