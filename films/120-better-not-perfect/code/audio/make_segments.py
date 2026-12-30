#!/usr/bin/env python3
"""Film 120 · skript/vo-v18.txt (+ clips_cfg.json) -> segments.json (Takes für ElevenLabs v4). Vorlage: Film 130.
Marken im Skript, jede auf eigener Zeile: [CLIP Cn] (davor steht der Einordnungssatz), [MID-ROLL], [LÖSUNG] (vor dem Lösungsteil), [pause] (vor dem Schluss).
Jeder Take beginnt mit [calm, conversational] [American accent] (REGELN §14.1). VOICE = nur für die Stimme anders geschrieben (Lautschrift zwischen
Schrägstrichen); 'align' = derselbe Text ohne Lautschrift, für die Wort-Ausrichtung in align_ps.py."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = os.path.join(FILM, 'skript', 'vo-v18.txt'); OUT = os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'Somewhere in the future of artificial intelligence'), ('1', "You've probably been told that the future"), ('2', 'Those pencil marks on the door might be'),
        ('3', 'Fifty years on.'), ('4', 'It would be a good place to grow old.'), ('5', 'Paradise and doom are sold as opposites'),
        ('6', 'Nobody gives us unlimited retries.'), ('S', "It's late. You still have one shoe on")]
TAGS = '[calm, conversational] [American accent] '
VOICE = {'Saint Helena': 'Saint /həˈliːnə/', 'In Basel, Switzerland': 'In /ˈbɑːzəl/, Switzerland', 'Eliezer Yudkowsky': 'Eliezer /jʊdˈkaʊski/'}
REGIE = {'You look at the bare wood above the line.': '[wry] '}   # ein Regiewort vor diesem Absatz (Neuaufnahme t30: ohne es wurde der letzte Satz bei fünf Seeds hauchig)
SEED = json.load(open(os.path.join(HERE, 'seeds.json'))) if os.path.exists(os.path.join(HERE, 'seeds.json')) else {}   # Neuaufnahmen
MAXC = 620
CTA = ('This channel is walking that way', 'Every child should get to see that next line.'); COURSE = 'Want to learn how films like this are made?'
paras = [p for l in open(SRC, encoding='utf8') if l.strip() for p in l.strip().replace(' ' + COURSE, '\n' + COURSE).split('\n')]
seg, cur, sec, si, n, sol = [], [], None, 0, 0, False
def flush(**kw):
    global cur, n, sol
    if not cur: return
    script = '\n\n'.join(cur); v = script
    for a, b in VOICE.items(): v = v.replace(a, b)
    for a, b in REGIE.items(): v = v.replace(a, b + a)
    tid = f't{n:02d}'
    seg.append({'id': tid, 'sec': sec, 'text': TAGS + v, 'align': script, 'script': script, 'chars': len(script), 'seed': SEED.get(tid, 4301), **({'solution': True} if sol else {}),
                **({'cta': True} if script.startswith(CTA) else {}), **({'course': True} if script.startswith(COURSE) else {}), **kw})
    n += 1; cur = []; sol = False
for l in paras:
    m = re.match(r'^\[CLIP (C\d+)\]$', l)
    if m:
        k = m.group(1); c = CFG[k]; flush(lead=k)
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
assert sum('midroll' in s for s in tk) == 4 and sum('cta' in s for s in tk) == 2 and sum('course' in s for s in tk) == 2 and sum('solution' in s for s in tk) == 1 and sum('pause' in s for s in tk) == 1
assert [s['id'] for s in seg if s.get('slot')] == ['C6', 'C1', 'C7', 'C4', 'C2']
used = ' '.join(s['text'] for s in tk); assert all(b in used for b in VOICE.values()), 'VOICE key not used'
for s in tk: assert not re.search(r'\d|\bAI\b', s['text']), (s['id'], s['text'])
src = re.sub(r'\[[^\]]*\]', ' ', open(SRC, encoding='utf8').read()).split(); assert src == ' '.join(s['script'] for s in tk).split(), 'words differ from the script'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(tk), 'takes', sum(s['chars'] for s in tk), 'chars,', sum(len(s['text']) for s in tk), 'sent')
for s in seg: print(s['id'], s['sec'], s.get('chars'), *[k for k in ('midroll', 'solution', 'cta', 'course', 'lead', 'pause') if k in s], '|', (s.get('script') or s['wording'])[:60].replace('\n', ' / '), '…', (s.get('script') or s['wording'])[-40:].replace('\n', ' / '))
