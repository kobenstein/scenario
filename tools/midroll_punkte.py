#!/usr/bin/env python3
"""Mid-Roll-Punkte aus der Sprecher-Zeitachse vorschlagen (REGELN §3.9 / §12a).

Liest films/<NN-…>/code/audio/timing.json (Wort-Zeitstempel des fertigen Masters)
und listet offene Fragen bzw. Cliffhanger-Sätze, hinter die eine Werbeunterbrechung
passt. Schlägt danach so viele Punkte vor, wie REGELN §3.9 verlangt
(unter 12 min 3, bis 17 min 4, 17–21 min 5, darüber 6; Jakob 17.12.):
  - erste Unterbrechung frühestens 2:00 (Hook und Leck 0:30–1:00 bleiben frei),
  - Abstand mindestens 2:00, Ziel 2,5–4 min,
  - letzte mindestens 75 s vor dem Abspann,
  - nie in einem Interview-Clip, nie im Abo-Aufruf,
  - Zeitpunkt = Ende des Frage-Satzes + 0,3 s (in der Atempause, vor dem nächsten Wort).
Die Vorschläge sind ein Startpunkt: vor dem Setzen im Studio den Satz davor lesen
(echte offene Frage, keine Aufzählung) und bei Bedarf einen anderen Kandidaten wählen.

Aufruf: python3 tools/midroll_punkte.py 75        (oder Ordnername / Pfad zu timing.json)
"""
import json, sys, glob, os

def lade(arg):
    if arg.endswith('.json'):
        return arg
    root = os.path.join(os.path.dirname(__file__), '..', 'films')
    treffer = sorted(glob.glob(os.path.join(root, f'{arg}*', 'code', 'audio', 'timing.json')))
    if not treffer:
        sys.exit(f'keine timing.json für {arg}')
    return treffer[0]

def mmss(t):
    return f'{int(t // 60)}:{t % 60:04.1f}'

def main():
    pfad = lade(sys.argv[1])
    t = json.load(open(pfad))
    W = t['words']
    ende = t['end_screen']['start'] if t.get('end_screen') else t['duration']
    clips = [(s['start'], s['end']) for s in t.get('slots', []) if s.get('kind') == 'clip']
    calls = [(v['start'], v['end']) for v in t.get('channel_calls', {}).values()]
    saetze, cur = [], []
    for i, w in enumerate(W):
        cur.append(w)
        if w['w'].rstrip('"\'”’)').endswith(('.', '?', '!')):
            nxt = W[i + 1]['s'] if i + 1 < len(W) else ende
            saetze.append(dict(s=cur[0]['s'], e=w['e'], pause=nxt - w['e'],
                               text=' '.join(x['w'] for x in cur)))
            cur = []
    kand = []
    for s in saetze:
        frage = s['text'].rstrip('"\'”’)').endswith('?')
        if not frage or s['e'] < 120 or s['e'] > ende - 75:
            continue
        if any(a - 1 < s['e'] < b + 1 for a, b in clips) or any(a - 5 < s['e'] < b + 1 for a, b in calls):
            continue
        if 'subscribe' in s['text'].lower() or s['text'].lower().startswith('want that too'):
            continue
        # kurze Listen-Fragen („Far away?“) sind schwache Haken
        wert = min(s['pause'], 1.5) + min(len(s['text'].split()), 14) / 10
        kand.append(dict(s, t=round(s['e'] + 0.3, 1), wert=round(wert, 2)))
    m = t['duration'] / 60
    n = 3 if m < 12 else 4 if m <= 17 else 5 if m <= 21 else 6
    print(f'{os.path.relpath(pfad)}  Dauer {mmss(t["duration"])}  Abspann ab {mmss(ende)}')
    print('Kandidaten (Zeitpunkt für Studio · Wert · Satz):')
    for k in kand:
        print(f'  {mmss(k["t"]):>7}  {k["wert"]:4.2f}  {k["text"][:100]}')
    # Vorschlag: Ziele gleichmäßig verteilt, je bester Kandidat im Fenster ±90 s
    wahl = []
    for j in range(1, n + 1):
        ziel = 120 + (ende - 75 - 120) * (j - 1) / max(n - 1, 1)
        pool = [k for k in kand if abs(k["t"] - ziel) <= 90
                and all(abs(k['t'] - w['t']) >= 120 for w in wahl)]
        if pool:
            wahl.append(max(pool, key=lambda k: k['wert'] - abs(k['t'] - ziel) / 120))
    print('Vorschlag:')
    for w in wahl:
        print(f'  {mmss(w["t"])}  nach „{w["text"]}“')
    if len(wahl) < n:
        print(f'  (nur {len(wahl)} von {n} gefunden: von Hand aus den Kandidaten ergänzen)')

if __name__ == '__main__':
    main()
