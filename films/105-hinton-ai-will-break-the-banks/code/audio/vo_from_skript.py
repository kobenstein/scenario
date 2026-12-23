#!/usr/bin/env python3
"""Film 105 'Hinton: AI Will Break the Banks' · skript/skript-v3.md -> skript/vo-v3.txt (the spoken text, one paragraph per line).
Spoken is only what stands between <!-- SKRIPT START --> and <!-- SKRIPT ENDE -->, without HTML comments; [IMAGE ...] and [ON SCREEN: ...] lines are dropped.
Kept as markers for make_segments.py:
  voice tags  [calm, conversational] [curious] [thoughtful] [warm]   inline, as written (they go to ElevenLabs v4 as audio tags; the display text drops them)
  [pause]     at the start of a paragraph -> its own line BEFORE the paragraph (1.5 s of silence, build_vo.py)
  [MID-ROLL]  inline after the three questions
  [CLIP Kx: „wording“] -> [CLIP Kx: speaker, youtube-id time mark, "wording"] with the metadata of clips_cfg.json (the wording must equal its 'transcript')
Voice spellings: years written as digits in the script are spelled out for the voice ('since 2025' -> 'since twenty twenty-five'); subs.py turns them back
into digits. Forbidden tags ([softly] [whispers] [quietly] [hushed]) stop the script.
usage: vo_from_skript.py [skript-v3.md] [vo-v3.txt]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'skript-v3.md')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(FILM, 'skript', 'vo-v3.txt')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
YEARS = {'2025': 'twenty twenty-five', '2026': 'twenty twenty-six', '2027': 'twenty twenty-seven'}
TAGS = {'calm, conversational', 'curious', 'thoughtful', 'warm', 'pause', 'MID-ROLL'}
src = open(SRC, encoding='utf8').read()
body = re.search(r'^<!-- SKRIPT START -->$(.*?)^<!-- SKRIPT ENDE -->$', src, re.M | re.S).group(1)   # the markers at the start of a line (the notes above quote them inside a sed command)
body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
out = []
for l in (x.strip() for x in body.splitlines()):
    if not l or l.startswith(('[IMAGE', '[ON SCREEN')): continue
    m = re.match(r'^\[CLIP\s+(K\d+[a-z]?):\s*[„“"](.*)[“”"]\]$', l)
    if m:
        k, words = m.groups(); c = CFG[k]
        assert words == c['transcript'], (k, words, c['transcript'])
        out.append(f'[CLIP {k}: {c["speaker"]}, {c["source"]}, "{words}"]')   # time note and the rest: clips_cfg.json
        continue
    assert not l.startswith('[') or re.match(r'^\[(calm, conversational|curious|thoughtful|warm|pause)\]', l), ('unknown marker line', l)
    for t in re.findall(r'\[([^\]]*)\]', l): assert t in TAGS, ('unknown tag', t, l)
    if l.startswith('[pause]'):
        out.append('[pause]'); l = l[len('[pause]'):].strip()
    for a, b in YEARS.items(): l = re.sub(rf'\b{a}\b', b, l)
    assert not re.search(r'\d', l.replace('G7', '')), ('digit left in the spoken text', l)   # 'G7' stays (the voice says 'G seven'; align_ps.py knows it)
    out.append(l)
txt = '\n\n'.join(out) + '\n'
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', txt, re.I), 'forbidden tag'
open(OUT, 'w', encoding='utf8').write(txt)
words = len(re.sub(r'\[[^\]]*\]', ' ', '\n'.join(l for l in out if not l.startswith('[CLIP'))).split())
print(OUT, len([l for l in out if not l.startswith(('[CLIP', '[pause]'))]), 'paragraphs,', words, 'spoken words;', sum(1 for l in out if l.startswith('[CLIP')), 'clips,',
      txt.count('[MID-ROLL]'), 'mid-rolls,', sum(1 for l in out if l == '[pause]'), 'pause,', txt.count('subscribe'), "x 'subscribe',", txt.count('pinned comment'), "x 'pinned comment'")
