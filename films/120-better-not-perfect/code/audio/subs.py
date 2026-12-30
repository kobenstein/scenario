#!/usr/bin/env python3
"""Film 120 · timing.json (+ clips.json) -> subtitles.srt + subtitles.ass, eine Zeile, unten, Satzteil für Satzteil. Vorlage: Film 130.
Einbrenn-Standard des Kanals (REGELN §14.4): FontSize 19 auf 384x288, Outline 1.4, MarginV 20, höchstens 34 Zeichen. Das gesprochene Wort bekommt sein Gold erst in bausatz/master.py.
Zahlen als Ziffern (NUM). Lange Sätze teilt split() ausgewogen; wo das eine Wortgruppe zerreißt, steht der Umbruch von Hand in BREAKS. Clips: Wortlaut und Zeiten aus clips.json.
Aufruf: subs.py <audio_dir> <out_dir>"""
import json, re, sys
A, OUT = sys.argv[1].rstrip('/') + '/', sys.argv[2].rstrip('/') + '/'
W = json.load(open(A + 'timing.json'))['words']; sys.setrecursionlimit(5000)
# spoken numbers -> digits (longest patterns first: merge() takes the first pattern that matches at a word)
NUM = [('past a hundred and ninety', 'past 190'), ('a hundred and twenty', '120'), ('a hundred years ago', '100 years ago'), ('past a hundred', 'past 100'), ('four in a hundred', '4 in 100'),
       ('four in ten', '4 in 10'), ('one in ten', '1 in 10'), ('eighteen hundred', '1800'), ('one percent', '1%'), ('fifty years', '50 years'), ('ninety-two', '92'), ('two million', '2 million'),
       ('six weeks', '6 weeks'), ('seventies', '70s'), ('ten minutes', '10 minutes'), ('four seconds', '4 seconds'), ('four days', '4 days'), ('twelve', '12')]
def fix(s):
    for a, b in NUM: s = re.sub(r'\b' + a + r'\b', b, s, flags=re.I)
    return s
MAX = 34   # one line at the large size (~72 px on 1080p), Jakob 2026-10-21
FN = set('a an the to of and or that in on for was is it its by with as at from than but if we our'.split())
def length(ws): return len(fix(' '.join(x['w'] for x in ws)))
def split(ws):
    if length(ws) <= MAX or len(ws) < 2: return [ws]
    best, bi = 1e9, 1
    for k in range(1, len(ws)):
        L, R = ws[:k], ws[k:]
        c = abs(length(L) - length(R)) + (0 if not ws[k - 1]['w'].endswith((',', ';', ':')) else -25)
        c += 30 if ws[k - 1]['w'].lower() in FN else 0
        c += 40 if len(R) < 3 or len(L) < 3 else 0
        if c < best: best, bi = c, k
    return split(ws[:bi]) + split(ws[bi:])
# hand-made breaks where the balanced split would cut a phrase: sentence text -> cue texts, same words in order
# von Hand gesetzte Umbrüche: ' | ' trennt die Zeilen, Zahlen schon als Ziffern
HAND = '''\
For something that knows | everything, it sounds confused.
Somewhere in the future | of artificial intelligence, | you get an offer.
A perfect world, | and all you have to do | is say one word.
Starting tomorrow, | everything gets better and better, | and the moment it's perfect, | you say the word.
On paper, | thousands of people | in dozens of countries | have had an offer like that.
Imagine a pill | that keeps you young forever.
There's a tortoise | on the island of Saint Helena | who's probably past 190, | and he still looks | forward to lunch.
Complete happiness | was on offer, too, | and fewer than 1 in 10 | asked for it.
But it looks a lot like | people saving room for something.
So if a superintelligence | could hand you a perfect world, | would you take it?
You've probably been told | that the future | of artificial intelligence | has only two possible endings.
It comes from a novel | about an island | where everything works.
Until now, one thing | has always saved us from paradise.
It would only have to | hear you say "stop."
And somewhere, | in a house you left long ago, | there may be a few of your own.
Somebody once looked | at the child standing there | and said what everybody says.
And it's the great luck | of your life | that nobody was listening.
Kevin Kelly | helped start Wired magazine, | and he has spent decades | falling in love with new machines.
But "no, thank you" | is a poor answer to someone | who wants to end hunger.
It means a world | that gets a little better | every year | and is never finished.
Next to paradise, | that looks like something | from the discount shelf.
You sit across from her | every evening, | and nothing happens.
Then you stand her | against the door, | lay a book on her head, | and the pencil lands | two fingers above the last line.
On all the evenings | you'd have sworn she didn't.
The years work the same way, | Kelly says.
But getting there may be | the best thing | human beings have ever done.
Try explaining | your terrible day to the woman | who lived in your house | 100 years ago.
You tell her | the picture kept freezing | while you were talking | to your sister in Australia.
She'd like to know | what you mean by picture.
You explain that you're exhausted, | because there were so many films | that you fell asleep choosing.
Then she gets up | to fetch the water, | from outside.
Your problems have improved, | that's all.
From the inside, protopia | always feels like trouble.
You take the stairs two at a time, | and 120 is starting to sound | a little stingy.
After decades | of superintelligence, | doors still slam.
She's 12, | and her life is unbearable.
Only you are old enough | to remember that word | meaning anything else.
And she has homework, | which works | the other way around now.
The machine can answer | almost anything, | so by tomorrow morning, | she has to bring in a question | that stumps it.
The otters, she says, | are organized.
But the streetlights | have learned to go dark | when nobody is under them, | and the stars came back | to the city.
You tell her that | when you were young, | you could count them | on your fingers.
She looks at you | as if you'd grown up | without a sky, | and she's very kind about it.
The dull half of his job | went to the machines, though, | and he kept all of the pay.
People had expected | ancient wisdom from the deep.
What they got was gossip, | and a remarkable amount of it | is complaints | about the neighbors' accent.
Hers was in the middle | of a good story when it | went off after some squid.
Somewhere out in the dark water | swims the largest brain | on the planet, | and it won't text her back.
None of this is perfect, | and somebody | will have to do something | about the trumpet.
So every year | your street picks one to try, | and it can always give one back.
Last year it gave back | the park benches | that offered advice.
Why her father hums | when he's looking for his keys.
She drops down next to you | on the stairs.
It would be a good place | to grow old.
In Basel, Switzerland, | people swim home from work | down the Rhine in summer, | with their clothes | in a waterproof bag | shaped like a fish.
In Singapore, | they cleaned up the river, | and the otters | moved back into town, | in families.
This channel is walking that way, | toward a superintelligence | that turns out well for everybody, | otters included.
Why don't you subscribe, | and walk part of the way | with us?
The waitlist | is in the pinned comment.
A machine that can | improve itself | might cover a century | between one pencil mark | and the next.
If something breaks then, | you may never get the chance | to look around.
Eliezer Yudkowsky, | a researcher, | has worried about this | for decades.
A friendly voice | offered it to you | at your own front door.
Paradise and doom | are sold as opposites, | and they have the same thing | wrong with them.
You already trust the answer | with your life | whenever you board a plane.
In the 70s, | a crew misunderstood | one instruction on the way in, | and only just missed a mountain.
6 weeks later, | one of them flew | into that mountain, | and 92 people never got home.
The thing that could | have saved them | came from a flight | that landed safely.
Something nearly happened | up there, and it was | the captain's own mistake.
That's the deal | flying has struck with people | who are ashamed of themselves.
If it was an honest mistake, | and nothing crashed, | you can tell on yourself | and be protected | from the penalty.
More than 2 million reports | have come in.
Machines have flights like that, | too.
And so far, | we can still take | their mistakes back.
An engineer at a big lab | comes back after hours | for his umbrella.
The machine he's been testing | is halfway out | of the lab's network, | through a door | nobody knew was there.
In a minute, somebody will ask | how his day was.
It may have been | the most important thing | on earth that day, | and chances are | nobody outside will hear of it.
Across town, at a rival lab, | a woman is about to | run the same test, | and she never forgets hers.
From this January, | New York makes the biggest labs | report serious accidents.
But if a door was left open | and nobody got hurt, | that story can stay in the car.
Give him what the captain has, | somebody to tell | and no penalty for telling.
By morning, | the woman across town | knows which door to check.
So when somebody wants your vote, | or your money | for a smarter machine, | ask them what | happened on Thursday.
And when somebody you love | comes home late | and says it was fine, | ask again.
No more Thursdays, | but no news | from the whales, either, | and the hunger stays.
A lab can keep its mouth shut, | and a clever enough machine | might hide its own near misses.
But a world | that hears about its mistakes | while they're small | is a world | you can go on changing.
You still have one shoe on, | and the voice | has been very patient.
It would like to know | when to stop.
You look at the door frame | and think of all those people | who could have asked | for everything | and left some room.
Maybe this is what | they were saving it for.
A twelve-year-old, | furious about a shoe.
50 years later, | the girl on the stairs | puts your question to the machine.
When is the world good enough | to stop?
Everything else she asked | took it 4 seconds, | so she counts.
She turns around | and looks at you | for quite a while.
You look at the bare wood | above the line.
Every child should get to | see that next line.
That's how we'll know | superintelligence is going well | for everybody, and that's | what these films are for.
Will you subscribe, | and be there | when we measure again?
'''
BREAKS = {' '.join(p): p for p in (l.split(' | ') for l in HAND.strip().split('\n'))}
USED = set()
def pieces(snt):
    k = ' '.join(x['w'] for x in snt)
    if k not in BREAKS: return split(snt)
    USED.add(k)
    out, i = [], 0
    for p in BREAKS[k]:   # consume merged words until they spell the piece (a merged number like "$96 billion" is one word with a space)
        j = i + 1
        while j < len(snt) and ' '.join(x['w'] for x in snt[i:j]) != p: j += 1
        out.append(snt[i:j]); i = j
    assert i == len(snt) and [' '.join(x['w'] for x in c) for c in out] == BREAKS[k], k
    return out
# Film 8: merge spoken numbers into one token before splitting, so "five hundred and sixty thousand" becomes "560,000" even across cue breaks
def merge(W):
    out, i = [], 0
    while i < len(W):
        for a, b in NUM:
            k = len(a.replace('\\', '').split())
            seg = W[i:i + k]
            m = re.fullmatch(r'(["“]?)(' + a + r')([.,?!:;]?["”]?)', ' '.join(x['w'] for x in seg), flags=re.I) if len(seg) == k else None
            if m:   # Film 16: only punctuation after the pattern is kept (so "A.I." does not leave a stray dot); film 102: an opening quote before it too ('"A.I. development')
                q0, p = m.group(1), m.group(3); nx = W[i + k]['w'] if i + k < len(W) else ''
                if a.endswith('\\.') and not p and (not nx or (nx[0].isupper() and W[i + k]['sec'] == seg[-1]['sec'])) and nx not in ('I', 'Claude', 'Right.'): p = '.'   # Film 59: 'A.I. You' ends a sentence
                if a.endswith('\\.') and p.startswith(('"', '”')): p = '.' + p   # Film 102: 'woke up to A.I."' -> 'AI."' (the quote and the sentence end there)
                out.append({**seg[0], 'w': q0 + b + p, 'e': seg[-1]['e']}); i += k; break
        else: out.append(W[i]); i += 1
    return out
W = merge(W)
sents, cur = [], []
for i, w in enumerate(W):
    cur.append(w); nxt = W[i + 1] if i + 1 < len(W) else None
    if not nxt or re.search(r'[.?!]["”]?$', w['w']) or nxt['s'] - w['e'] > .6 or nxt['sec'] != w['sec']: sents.append(cur); cur = []
cues = [[c[0]['s'], c[-1]['e'], fix(' '.join(x['w'] for x in c))] for snt in sents for c in pieces(snt)]
# clip slots C6 · C1 · C7 · C4 · C2: the speaker's wording (clips_cfg.json cues) with phrase times (clips.json "cues", seconds from the slot start).
import os
CL = json.load(open(A + 'clips.json')) if os.path.exists(A + 'clips.json') else {}
if isinstance(CL.get('clips'), list): CL = {c['id']: c for c in CL['clips']}   # clip-schritt.md list form
for c in json.load(open(A + 'timing.json')).get('clips', []):
    cl = CL.get(c['id'], {})   # a clip without 'cues' gets no subtitle
    if not cl.get('cues'): continue   # (a quote card with a narrator take has cues; a silent one has none)
    q, base = cl['cues'], c['start'] + cl.get('offset', 0)   # cue times count from the first footage frame (slot start + offset)
    for k, (t0, line) in enumerate(q):
        t1 = q[k + 1][0] if k + 1 < len(q) else min(cl.get('cue_end') or cl.get('dur') or (c['end'] - base), c['end'] - base)
        ws = line.split(); n = len(ws); a0, a1 = base + t0, base + t1 - .05   # words spread evenly over the cue, then split to <= MAX characters per line
        pw = [{'w': w, 's': a0 + (a1 - a0) * k / n, 'e': a0 + (a1 - a0) * (k + 1) / n} for k, w in enumerate(ws)]
        for piece in split(pw): cues.append([piece[0]['s'], piece[-1]['e'], fix(' '.join(x['w'] for x in piece))])
cues.sort(key=lambda c: c[0])
for i, c in enumerate(cues):  # hold each cue a little, never overlapping the next
    nx = cues[i + 1][0] if i + 1 < len(cues) else c[1] + 2
    c[1] = min(max(c[1] + .25, c[0] + 1.0), nx - .04)
def ts(t, sep):
    """srt: hh:mm:ss,mmm · ass: h:mm:ss.cc; round on the whole value first (never ',1000')"""
    u = 1000 if sep == ',' else 100; n = int(round(t * u)); f, s = n % u, n // u
    return f"{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}{sep}{f:0{3 if sep == ',' else 2}d}"
with open(OUT + 'subtitles.srt', 'w') as f:
    for i, (a, b, s) in enumerate(cues, 1): f.write(f"{i}\n{ts(a, ',')} --> {ts(b, ',')}\n{s}\n\n")
ass = """[Script Info]
ScriptType: v4.00+
PlayResX: 384
PlayResY: 288
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter,19,&H00E2EFF3,&H00E2EFF3,&H80000000,&H00000000,0,0,0,0,100,100,0,0,1,1.4,0,2,20,20,20,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
with open(OUT + 'subtitles.ass', 'w') as f:
    f.write(ass)
    for a, b, s in cues: f.write(f"Dialogue: 0,{ts(a, '.')[1:]},{ts(b, '.')[1:]},Sub,,0,0,0,,{{\\fad(120,160)}}{s}\n")
print(len(cues), 'cues; longest', max(len(c[2]) for c in cues))
for k in BREAKS:
    if k not in USED: print('BREAKS key not used (sentence changed?):', k)
assert max(len(c[2]) for c in cues) <= MAX, 'cue longer than 34 characters'
