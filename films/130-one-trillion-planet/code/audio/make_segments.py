#!/usr/bin/env python3
"""Film 130 · skript/vo-v12.txt (+ clips_cfg.json) -> segments.json (Takes für ElevenLabs v4). Vorlage: Film 117.
Marken im Skript: [CLIP Cn] eigene Zeile (davor steht der Einordnungssatz), [MID-ROLL] eigene Zeile, [LÖSUNG] eigene Zeile vor dem Lösungsteil.
Jeder Take beginnt mit [calm, conversational] [American accent] (REGELN §14.1). VOICE = nur für die Stimme anders geschrieben."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(FILM, 'skript', 'vo-v12.txt'); OUT = os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json'))) if os.path.exists(os.path.join(HERE, 'clips_cfg.json')) else {}
SECS = [('H', 'I gave three rival'), ('1', 'All three had been given the same words.'), ('2', 'A plan can be simple and still be wrong.'),
        ('3', "You probably know somebody who wouldn't."), ('4', 'So a plan that needs billions of saints'), ('5', 'In Weirton, West Virginia'),
        ('6', 'The skeptic takes a moment.'), ('7', 'So which of the two worlds'), ('S', 'Next summer, somewhere')]
TAGS = '[calm, conversational] [American accent] '
VOICE = {"Claude's 2063": "Claude's twenty sixty-three", 'our 2050': 'our twenty fifty', 'early 2060s': 'early twenty sixties', 'CO2': 'C O two'}
SEED = json.load(open(os.path.join(HERE, 'seeds.json'))) if os.path.exists(os.path.join(HERE, 'seeds.json')) else {}   # Neuaufnahmen
MAXC = 480
CTA = ('That lesson came from somebody', 'These three machines could only'); COURSE = 'Want to learn how films like this are made?'
SPLIT = ('And by the river', "Maybe that's why Astra", "This time it's much bigger")   # Clip mitten im Take: der Rest heißt t04b usw., die alten Nummern bleiben
paras = [l.strip() for l in open(SRC, encoding='utf8') if l.strip()]
seg, cur, sec, si, n, sol, carry, sfx = [], [], None, 0, 0, False, 0, ''
def flush(**kw):
    global cur, n, sol, carry, sfx
    if not cur: return
    script = '\n\n'.join(cur); v = script
    for a, b in VOICE.items(): v = v.replace(a, b)
    v = v.replace("\n\nYou've seen why.", "\n\n[American accent] You've seen why.")   # t00: sonst kippt der Akzent im zweiten Absatz
    lead = kw.get('lead'); half = kw.pop('half', False)
    tid = 'L' + lead[1:] if lead else f't{n:02d}{sfx}'
    seg.append({'id': tid, 'sec': sec, 'text': TAGS + v, 'script': script, 'chars': len(script), 'seed': SEED.get(tid, 4301), **({'solution': True} if sol else {}),
                **({'cta': True} if script.startswith(CTA) else {}), **({'course': True} if script.startswith(COURSE) else {}), **kw})
    if lead: cur = []
    elif half: carry = len(script) + 2; cur = []; sfx = 'b'
    else: n += 1; cur = []; carry = 0; sfx = ''
    sol = False
for i, l in enumerate(paras):
    if i + 1 < len(paras) and paras[i + 1].startswith('[CLIP'):   # Überleitung: eigener Take L1 usw.
        flush(half=paras[i + 2].startswith(SPLIT)); cur = [l]; continue
    m = re.match(r'^\[CLIP (C\d+)\]$', l)
    if m:
        k = m.group(1); c = CFG[k]; flush(lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, **{x: c.get(x) for x in ('speaker', 'role', 'source', 'tc_note', 'lower_third', 'lt_name', 'lt_sub', 'url')}, 'wording': c['transcript'], 'est_dur': c['est_dur']})
        continue
    if l == '[MID-ROLL]': flush(); seg[-1]['midroll'] = True; continue
    if l == '[LÖSUNG]': flush(); sol = True; continue
    assert '[' not in l, l
    if si < len(SECS) and l.startswith(SECS[si][1]): flush(); sec = SECS[si][0]; si += 1
    elif cur and (l.startswith(CTA + (COURSE,)) or cur[-1].startswith(COURSE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + carry + len(l) > MAXC: flush()
    cur.append(l)
flush()
assert si == len(SECS), SECS[si]
tk = [s for s in seg if 'text' in s]
assert sum('midroll' in s for s in tk) == 5 and sum('cta' in s for s in tk) == 2 and sum('course' in s for s in tk) == 2 and sum('solution' in s for s in tk) == 1
for s in tk: assert not re.search(r'\d|\bAI\b', s['text']), (s['id'], s['text'])
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(tk), 'takes', sum(s['chars'] for s in tk), 'chars,', sum(len(s['text']) for s in tk), 'sent')
if os.environ.get('V'):
  for s in seg: print(s['id'], s['sec'], s.get('chars'), *[k for k in ('midroll', 'solution', 'cta', 'course', 'lead') if k in s], (s.get('script') or s['wording'])[:70].replace('\n', ' / '))
