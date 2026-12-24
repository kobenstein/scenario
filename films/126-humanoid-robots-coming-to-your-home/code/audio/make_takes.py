#!/usr/bin/env python3
"""Film 126 · skript/vo-vN.txt -> takes_raw.json: voice takes, clip slots and mid-roll marks in script order.
A take is a run of paragraphs of at most MAXC characters; it never crosses a clip, a mid-roll or the edge of the CES block, so the CES passage
(takes c00, c01, ...) can be replaced in January without touching any other take. Direction tags sit in TAGS (first words of a paragraph -> tag).
usage: make_takes.py <vo.txt> <out.json>    (no takes without proof that the text was written by the required model, see tools/modell_sperre.py)"""
import json, re, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve()
if subprocess.run([sys.executable, HERE.parents[4] / 'tools/modell_sperre.py', '--film', HERE.parents[2], '--schritt', 'stimme', '--text', Path(sys.argv[1]).resolve()]).returncode: sys.exit(2)
MAXC = 850
TAGS = {"There's a robot standing": 'calm, conversational', 'So when a robot comes': 'thoughtful', "Turing isn't the robot": 'calm, conversational', 'The robots wear socks': 'wry', 'People have been hiding': 'curious',
        'So the person is practically': 'wry', "You'd think the more": 'thoughtful', 'In India': 'curious', 'It sounds strange': 'thoughtful', 'All of these robots': 'thoughtful', 'Last summer, the cleaning': 'calm, conversational',
        'Fair enough, you think': 'calm, conversational', 'A butler. In parts': 'wry', 'So twenty twenty-seven isn': 'calm, conversational',
        'Humanoid robots ring': 'calm, conversational', 'Well, at least': 'wry', "A robot on two legs doesn't": 'thoughtful', 'Ask Brenda Marquis': 'calm, conversational', 'And Brenda?': 'calm, conversational',
        "There's a rule as old": 'thoughtful', 'For Georgena, it was': 'calm, conversational', 'Some robots in Tokyo': 'curious', "That's a stranger": 'thoughtful', 'Henry Evans, the man': 'calm, conversational',
        'Him. Not the robot': 'thoughtful', 'Your doorbell rings': 'calm, conversational', 'One day, there may': 'thoughtful', 'So who would you open': 'calm, conversational', 'This channel has a question': 'calm, conversational'}
CTA = ('Humanoid robots ring', 'This channel has a question')
out, cur, ces, n = [], [], False, {'t': 0, 'c': 0}
def flush():
    global cur
    if not cur: return
    k = 'c' if ces else 't'; script = '\n\n'.join(cur)
    text = '\n\n'.join(next((f'[{v}] ' for q, v in TAGS.items() if p.startswith(q)), '') + p for p in cur)
    out.append({'id': f'{k}{n[k]:02d}', 'script': script, 'text': text, 'chars': len(text), 'cta': cur[0].startswith(CTA), 'ces': ces}); n[k] += 1; cur = []
P = [p.strip() for p in open(sys.argv[1]).read().replace('[CES-START]', '\n[CES-START]\n\n').replace('[CES-END]', '\n\n[CES-END]\n').split('\n\n') if p.strip()]
for p in P:
    m = re.match(r'\[CLIP (C\d+)\]\s*CLIP: (.*)', p, re.S)
    if m: flush(); out.append({'slot': m[1], 'transcript': m[2].strip()})
    elif p == '[MID-ROLL]': flush(); out.append({'mark': 'MID-ROLL'})
    elif p == '[LÖSUNG]': flush(); out.append({'mark': 'LOESUNG'})
    elif p == '[pause]': flush(); out.append({'mark': 'PAUSE'})
    elif p == '[CES-START]': flush(); ces = True
    elif p == '[CES-END]': flush(); ces = False
    else:
        assert not re.match(r'\[[A-ZÖ]', p), p
        if cur and (len('\n\n'.join(cur)) + len(p) > MAXC or p.startswith(CTA) or cur[0].startswith(CTA) and not p.startswith('Want to learn')): flush()
        cur.append(p)
flush()
used = ' '.join(x.get('text', '') for x in out); miss = [q for q in TAGS if q not in used]; assert not miss, miss
json.dump(out, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
T = [x for x in out if 'text' in x]; print(len(T), 'takes', sum(x['chars'] for x in T), 'chars; without CES', sum(x['chars'] for x in T if not x['ces']))
for x in out: print(x.get('id') or x.get('slot') or x['mark'], x.get('chars', ''), x.get('script', '')[:60].replace('\n', ' '))
