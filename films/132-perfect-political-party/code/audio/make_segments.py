#!/usr/bin/env python3
"""Film 132 · skript/vo-v8.txt (+ clips_cfg.json) -> segments.json (Takes für ElevenLabs v4). Vorlage: Film 120.
Marken: [CLIP Cn] am Zeilenanfang (danach steht im Skript der Wortlaut, der wird hier übersprungen), [MID-ROLL], [LÖSUNG], [pause].
Jeder Take beginnt mit [calm, conversational] [American accent] (REGELN §14.1). VOICE = nur für die Stimme anders geschrieben."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(FILM, 'skript', 'vo-v8.txt'); OUT = os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'About six in ten Americans say'), ('1', 'But back to the lists.'), ('2', 'Astra said the debt.'), ('3', 'Bryant is a Republican.'), ('4', 'My score was a mess by now'),
        ('5', "I'm stealing that line for this channel."), ('6', "That's been studied."), ('7', 'My best guess is that a shutdown'), ('8', "But I'd kept coming across people"), ('S', 'Astra had a better word for my party.')]
TAGS = '[calm, conversational] [American accent] '
VOICE = {}
SPOKEN = {'Point 12 will hurt': 'Point twelve will hurt'}   # Ziffer im Skript, Wort in Stimme und Ausrichtung (gleiche Wortzahl)
REGIE = {}
SEED = json.load(open(os.path.join(HERE, 'seeds.json'))) if os.path.exists(os.path.join(HERE, 'seeds.json')) else {}
MAXC = 620
COURSE = 'Want to learn how films like this are made?'
CTA = ("I'm stealing that line for this channel.", "And since we're handing out questions")
paras = [p for l in open(SRC, encoding='utf8') if l.strip() for p in l.strip().replace(' ' + COURSE, '\n' + COURSE).split('\n')]
seg, cur, sec, si, n, sol = [], [], None, 0, 0, False
def flush(**kw):
    global cur, n, sol
    if not cur: return
    script = '\n\n'.join(cur); al = script
    for a, b in SPOKEN.items(): al = al.replace(a, b)
    v = al
    for a, b in VOICE.items(): v = v.replace(a, b)
    for a, b in REGIE.items(): v = v.replace(a, b + a)
    tid = f't{n:02d}'
    seg.append({'id': tid, 'sec': sec, 'text': TAGS + v, 'align': al, 'script': script, 'chars': len(script), 'seed': SEED.get(tid, 4301), **({'solution': True} if sol else {}),
                **({'cta': True} if script.startswith(CTA) else {}), **({'course': True} if script.startswith(COURSE) else {}), **kw})
    n += 1; cur = []; sol = False
for l in paras:
    m = re.match(r'^\[CLIP (C\d+)\]', l)
    if m:
        k = m.group(1); c = CFG[k]; flush(lead=k)
        assert c['transcript'] in l, (k, l)
        seg.append({'id': k, 'sec': sec, 'slot': True, **{x: c.get(x) for x in ('speaker', 'role', 'source', 'tc_note', 'lower_third', 'lt_name', 'lt_sub', 'url')}, 'wording': c['transcript'], 'est_dur': c['est_dur']})
        continue
    if l == '[MID-ROLL]': flush(); seg[-1]['midroll'] = True; continue
    if l == '[LÖSUNG]': flush(); sol = True; continue
    if l == '[pause]': flush(); seg[-1]['pause'] = True; continue
    assert '[' not in l, l
    if si < len(SECS) and l.startswith(SECS[si][1]): flush(); sec = SECS[si][0]; si += 1
    elif cur and (l.startswith(CTA + (COURSE,)) or cur[-1].startswith(COURSE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
flush()
assert si == len(SECS), SECS[si]
tk = [s for s in seg if 'text' in s]
assert sum('midroll' in s for s in tk) == 6 and sum('cta' in s for s in tk) == 2 and sum('course' in s for s in tk) == 2 and sum('solution' in s for s in tk) == 1
assert [s['id'] for s in seg if s.get('slot')] == ['C1', 'C2', 'C3']
for s in tk: assert not re.search(r'\d|\bAI\b', s['text']), (s['id'], s['text'])
src = re.sub(r'\[CLIP.*|\[[^\]]*\]', ' ', open(SRC, encoding='utf8').read()).split(); assert src == ' '.join(s['script'] for s in tk).split(), 'words differ from the script'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(tk), 'takes', sum(s['chars'] for s in tk), 'chars,', sum(len(s['text']) for s in tk), 'sent')
for s in seg: print(s['id'], s['sec'], s.get('chars'), *[k for k in ('midroll', 'solution', 'cta', 'course', 'lead', 'pause') if k in s], '|', (s.get('script') or s['wording'])[:60].replace('\n', ' / '), '…', (s.get('script') or s['wording'])[-40:].replace('\n', ' / '))
