#!/usr/bin/env python3
"""Film 117 · docs/shots.md + data/rows.json (+ data/timing-est.json while no real timing exists).

One row = one sentence of skript/vo-v6.txt (clips are rows of their own: C7, C4, C3, C6, C14). Pictures come from docs/pictures.tsv
(id, key, type, picture, mark, chunk); a row finds its picture by its KEY (the first words of the sentence), so a re-split VO keeps
every id that still exists; an unmatched new sentence gets the id of the row before it + 'a' and the picture TODO.

Timing source (first that exists): $TIMING · code/audio/timing.json · /tmp/claude-0/f117/audio/out/timing.json (the audio agent's real VO,
format of #118: words [{w,s,e,sec}], slots [{id,start,end}], midrolls [{studio_time}], end_screen {start}). Without one: an ESTIMATE at
150 wpm incl. pauses (0.35 s per word, 0.3 s after a sentence, 0.7 s after a paragraph, 1.8 s air after a mid-roll question, clip slots of the
candidate length), written to data/timing-est.json in the same format (provisional: true) so film.mjs runs on it unchanged.
Rerun after every timing change:  python3 tools/shots117.py   (from code/ or anywhere)"""
import json, re, os, sys, difflib
CODE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILM = os.path.dirname(CODE)
VO = f'{FILM}/skript/vo-v6.txt'
# the section starts (first words of the first sentence of each section): robust against the audio agent's own section ids
STARTS = [('H', 'Artificial intelligence is learning'), ('1', 'That sounds like a question'), ('2', 'Take a single tube'),
          ('3', 'We tend to picture aging'), ('4', 'That idea has already been tried'), ('5', 'The map would come from'),
          ('6', 'The readings have to be trustworthy'), ('S', 'So the verdict is this')]
NAMES = {'H': 'HOOK · the mirror at sixty, cells that remember', '1': 'HOW OLD ARE YOU REALLY · Dunedin, a thousand people, a generation apart',
         '2': 'THE READINGS · one tube of blood, eleven organs, the eye, aging clocks', '3': 'THE BOOK · pages open and shut, the mice, Yamanaka, the switches',
         '4': 'THE LOOP · rentosertib: one machine measures, one designs, the first measures again', '5': 'WHAT COMES BACK FIRST (solution) · eye, skin, thymus, muscle, when, the checkup',
         '6': 'TRUST · the readings must be trustworthy, Kaeberlein, the spread, a clock can be fooled',
         'S': 'THE CLOSE · the verdict, the compass, what is in your hands, the mirror at 60 → 30, the leitbild'}
CLIPLEN = {'C7': 12.0, 'C4': 15.0, 'C3': 15.0, 'C6': 17.2, 'C14': 16.0}   # estimate until the audio agent cuts them (est_dur of audio/clips_cfg.json wins)
try:
    import json as _j
    for _k, _v in _j.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'audio', 'clips_cfg.json'))).items():
        if _k in CLIPLEN and isinstance(_v, dict) and _v.get('est_dur'): CLIPLEN[_k] = float(_v['est_dur'])
except Exception:
    pass
norm = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower().replace('-', ' ')).split()
key = lambda s: ' '.join(norm(s)[:6])

def script_tokens():
    """vo-v6.txt -> list of ('w', word, para_end, mr) | ('clip', id)"""
    out = []
    for para in [p.strip() for p in open(VO).read().split('\n\n') if p.strip()]:
        m = re.fullmatch(r'\[CLIP (C\d+)\]', para)
        if m: out.append(('clip', m.group(1))); continue
        para = para.replace('[LÖSUNG]', '').strip(); mr = '[MID-ROLL]' in para; para = para.replace('[MID-ROLL]', '').strip()
        ws = para.split()
        for i, w in enumerate(ws): out.append(('w', w, i == len(ws) - 1, mr and i == len(ws) - 1))
    return out

def estimate():
    t, words, slots, mids, sec = 0.6, [], [], [], 'H'
    for tok in script_tokens():
        if tok[0] == 'clip':
            t += .35; c = tok[1]; slots.append({'id': c, 'kind': 'clip', 'start': round(t, 2), 'end': round(t + CLIPLEN[c], 2), 'placeholder': True}); t += CLIPLEN[c] + .45; continue
        _, w, pend, mr = tok
        d = .35 * (1 + .25 * max(0, len(re.sub(r'\W', '', w)) - 7) / 4)   # long words a touch longer
        words.append({'w': w, 's': round(t, 3), 'e': round(t + d * .92, 3), 'sec': 'est'}); t += d
        if re.search(r'[.?!:]["”]?$', w): t += .3
        if pend: t += .4
        if mr: mids.append({'question_end': round(t - .7, 2), 'studio_time': round(t - .4, 2)}); t += 1.8
    end = round(t + 1.0, 2)
    return {'provisional': True, 'note': 'ESTIMATE from skript/vo-v6.txt at 150 wpm (tools/shots117.py); replaced by audio/timing.json',
            'duration': round(end + 15, 2), 'words': words, 'slots': slots, 'clips': slots, 'midrolls': mids,
            'sections': {'est': {'start': 0.6, 'end': end, 'sec': 'H'}}, 'end_screen': {'start': end, 'dur': 15.0, 'end': round(end + 15, 2)}}

src = os.environ.get('TIMING') or next((f for f in (f'{CODE}/audio/timing.json', '/tmp/claude-0/f117/audio/out/timing.json') if os.path.exists(f)), None)
if src: TM = json.load(open(src)); mode = f'echtes Timing {src}'
else:
    TM = estimate(); json.dump(TM, open(f'{CODE}/data/timing-est.json', 'w'), ensure_ascii=False); mode = 'GESCHÄTZT (150 wpm, data/timing-est.json), wird aus timing.json neu erzeugt'
# sentences from the word list
sents, cur = [], []
for w in TM['words']:
    cur.append(w)
    if re.search(r'[.?!]["”’)]?$', w['w']): sents.append(cur); cur = []
if cur: sents.append(cur)
A = [(s[0]['s'], ' '.join(w['w'] for w in s), None) for s in sents]
A += [(c['start'], f"[CLIP {c['id']}]", c['id']) for c in TM.get('slots', TM.get('clips', [])) if c.get('kind', 'clip') == 'clip']
A.sort(key=lambda a: a[0])
# section of every row: the last section start whose key words begin the row
sec, rows = 'H', []
for s, txt, cid in A:
    for k, st in STARTS:
        if not cid and ' '.join(norm(txt)).startswith(' '.join(norm(st))): sec = k
    rows.append({'start': s, 'text': txt, 'sec': sec, 'clip': cid})
end = TM.get('end_screen', {}).get('start', TM['duration'] - 15)
for i, r in enumerate(rows): r['dur'] = round((rows[i + 1]['start'] if i + 1 < len(rows) else end) - r['start'], 2)
# pictures (the plan): match by key, keep ids
PT = f'{CODE}/docs/pictures.tsv'; P = []
if os.path.exists(PT):
    for l in open(PT):
        if l.strip() and not l.startswith('#'):
            f = l.rstrip('\n').split('\t'); P.append({'id': f[0], 'key': f[1], 'type': f[2], 'picture': f[3], 'mark': f[4] if len(f) > 4 else '', 'chunk': f[5] if len(f) > 5 else ''})
rk = [r['clip'] or key(r['text']) for r in rows]; pk = [p['key'] for p in P]
sm = difflib.SequenceMatcher(a=rk, b=pk, autojunk=False); match = {}
for a, b, n in sm.get_matching_blocks():
    for j in range(n): match[a + j] = P[b + j]
LID = {round(l['start'], 2): l['id'] for l in TM.get('lines', []) if l.get('kind', 'vo') == 'vo'}
n, out, last = {}, [], None
for i, r in enumerate(rows):
    p = match.get(i)
    lid = LID.get(round(r['start'], 2)) if not r['clip'] else None
    if lid: rid = lid   # the audio agent's sentence id (timing.json lines) wins: one id scheme for picture, sound and subtitles
    elif p: rid = p['id']
    elif r['clip']: rid = r['clip']
    elif P: rid = (out[-1]['id'] if out else 'H.00') + 'a'
    else: n[r['sec']] = n.get(r['sec'], 0) + 1; rid = f"{r['sec']}.{n[r['sec']]:02d}"
    out.append({'id': rid, 'start': round(r['start'], 2), 'dur': r['dur'], 'sec': r['sec'], 'text': r['text'],
                'type': p['type'] if p else ('C' if r['clip'] else '?'), 'picture': p['picture'] if p else 'TODO', 'mark': p['mark'] if p else '', 'chunk': p['chunk'] if p else ''})
lost = [p['id'] for k, p in enumerate(P) if p not in match.values()]
chg = [(P_['id'], o['id']) for i, o in enumerate(out) for P_ in [match.get(i)] if P_ and P_['id'] != o['id']]
if chg: print(f'WARNING: {len(chg)} rows took the id of timing.json instead of docs/pictures.tsv (first: {chg[:3]}): rename them in pictures.tsv', file=sys.stderr)
json.dump(out, open(f'{CODE}/data/rows.json', 'w'), ensure_ascii=False, indent=0)
# explainer share (REGELN §13.2): E 1 · M 0.5 · S/W/C 0, weighted per second of picture
WT = {'E': 1, 'M': .5}; tot = sum(o['dur'] for o in out); share = sum(o['dur'] * WT.get(o['type'], 0) for o in out) / tot * 100
by = lambda T_: sum(o['dur'] for o in out if o['type'] == T_)
tc = lambda x: (lambda y: f'{int(y // 60)}:{y % 60:04.1f}')(round(x, 1))
def per(s):
    q = [o for o in out if o['sec'] == s]; d = sum(o['dur'] for o in q) or 1
    return f"- {s}: {tc(q[0]['start'])}–{tc(q[-1]['start'] + q[-1]['dur'])} · {len(q)} Zeilen · {sum('N' in o['mark'] for o in q)} neue Motive · Erklärgrafik {sum(o['dur'] * WT.get(o['type'], 0) for o in q) / d * 100:.0f} %"
L = ['# Film 117 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots117.py', '',
     f'Timing: {mode}. Zeiten = Satzanfang; eine Zeile läuft bis zur nächsten.', '',
     f"Film {tc(TM['duration'])} (inkl. 15 s Endbild) · {len(out)} Zeilen · {sum('N' in o['mark'] for o in out)} neue Motive · **Erklärgrafik {share:.1f} %** (Ziel 60–70 %) · "
     f"E {by('E'):.0f} s · M {by('M'):.0f} s · S {by('S'):.0f} s · W {by('W'):.0f} s · C {by('C'):.0f} s ({by('C') / TM['duration'] * 100:.1f} % Clips)", '',
     'Typ: E Erklärgrafik (1) · M Grafik auf einem Szenen-Objekt (0,5) · S Szene · W Leitbild-Anker (Rückspul-Taste, Thumbnail B) · C Originalclip (je 0).',
     'Marke: N neues Motiv · B Beat im laufenden Motiv · A Leitbild-Anker · * Wow des Kapitels · MR letztes Bild vor der Werbepause (danach harter Schnitt mit Formreim) · R Rückspul-Geste (Bewegung läuft sichtbar rückwärts).',
     'Chunk = Szenendatei scenes/cNN.mjs (Builder B1 c01–c06 · B2 c07–c11 · B3 c12–c16, siehe README).', '', *[per(s) for s, _ in STARTS], '']
if lost: L += [f'**Achtung:** Bildzeilen ohne Satz im Timing (Skript geändert?): {", ".join(lost)}', '']
for o in out:
    if o['sec'] != last:
        L += ['', f"## {o['sec']} · {NAMES[o['sec']]}", '', '| id | Start | s | Typ | Satz | zeigt wörtlich | Marke | Chunk |', '|---|---|---|---|---|---|---|---|']; last = o['sec']
    L.append(f"| {o['id']} | {tc(o['start'])} | {o['dur']:.1f} | {o['type']} | {o['text']} | {o['picture']} | {o['mark']} | {o['chunk']} |")
open(f'{CODE}/docs/shots.md', 'w').write('\n'.join(L) + '\n')
print(L[2]); print(L[4]); print('\n'.join(per(s) for s, _ in STARTS))
if lost: print('LOST pictures:', lost)
todo = [o['id'] for o in out if o['picture'] == 'TODO']
if todo and P: print('TODO rows:', todo)
