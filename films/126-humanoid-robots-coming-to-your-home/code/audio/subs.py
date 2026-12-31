#!/usr/bin/env python3
"""Film 126 · words and clips -> subtitles.srt + subtitles.ass, one line at the bottom, phrase by phrase.   usage: subs.py <out_dir> [show]

Standard of the channel (REGELN §14.4): FontSize 19 on 384x288, Outline 1.4, MarginV 20, at most 34 characters, figures as digits. bausatz/master.py puts the gold behind the spoken word.
A row that is too long is split in balance; where that would tear a phrase apart, the break is set by hand in BREAKS. show = print every row that was split.
Clips: the words of clips.json with the times in CLIPS below. C7 has subtitles burned in, so it gets none from us.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / 'sfx'))
from level import Film  # noqa: E402

MAX = 34
OUT = Path(sys.argv[1])
F = Film()

# spoken numbers -> digits, longer patterns first
DIGITS = [('twenty twenty-seven', '2027'), ('nineteen fifty-nine', '1959'), ('a hundred and twelve', '112'), ('twenty thousand dollars', '$20,000'), ('thirteen thousand', '13,000'), ('seven thousand', '7,000'),
          ('two and a half dollars', '$2.50'), ('fifty dollars', '$50'), ('for a thousand', 'for 1,000'), ('than a thousand', 'than 1,000'), ('twenty-seven', '27'), ('twenty-five', '25'), ('twenty-four', '24'),
          ('thirty-nine', '39'), ('ninety', '90'), ('twenty', '20'), ('one minute', '1 minute'), ('eight hours', '8 hours'), ('ten seconds', '10 seconds'), ('four times', '4 times')]

# breaks by hand, ' | ' between the lines, figures already as digits
BREAKS = '''
For a human cleaner, | you'd have tidied up.
You left the pills on the counter, | and your daughter asleep | down the hall.
Somewhere else, | in a room you'll never see, | somebody's equipment | has overheated.
In 2027, | your doorbell could be next.
So when a robot | comes through your door, | who are you really letting in?
You hear "home robot," | and you picture | a better dishwasher.
But no dishwasher has ever made | anyone feel what that customer | in San Francisco felt.
The robot takes a toilet brush, | starts to scrub, and the head | of the brush falls off.
But watching it | wipe down the surfaces, | what that customer felt | was "fond gratitude."
You feel it for someone | who's trying.
Somebody had scrubbed that toilet | without ever | setting foot in the home.
Not long ago, that sentence | would have made no sense.
When two of these robots | come to clean, | two people are steering.
You thought you were | letting in a machine.
People have been hiding | behind robots for a long time.
Back then, | the person inside was a secret.
The humanoid robots | in San Francisco | come with a contract, | and the contract | says it straight out: | "A person is controlling it."
You've let strangers in before, | of course.
The next one | may not even have that.
But give it a few years, | you think.
By the company's own count, | a person was in control | for about 1 minute | in every 8 hours.
But that same company says | it has more than 1,000 people | just to teach the robot.
A reporter | who tried the cleaning robots | has a word for that.
You'd think | the more a robot can do, | the fewer people it needs.
The one in the bathroom has to | deal with whatever it finds there, | and a person is steering it.
Because sooner or later, | there's a cat asleep | in the bathtub, | and the machine | runs out of answers.
When a robot folds a shirt | on its own, | it's because human hands | showed it how.
A woman with an engineering degree | folds a towel there, | and then she folds it again.
The new wallpaper is for them, | so they learn that not every home | looks the same.
Another woman, | in the city of Chennai, | films herself slicing mangoes, | so that a robot can learn it | by watching.
It sounds strange, | until you remember how you learned | to fold a towel.
Not many years from now, | a robot is folding a towel | in your bathroom.
The woman with the mangoes | says she may get a robot | herself one day.
If all this works, | she could be watching | her own hands.
Numb somebody's fingertips, | and it takes them | 4 times as long.
Your hand is packed | with thousands | of sensors for touch, | and no robot hand comes close.
If you get an invite, | two humanoids | will do the bathroom, | for up to $50 an hour each.
For $20,000, | a humanoid called Neo | is supposed to come in one piece.
It sent the first ones out | in December, | to friends and family.
At launch, the maker counted | more than 13,000 orders, | for a hand | that can't do a single chore.
And you'll have to | answer it yourself.
So most people who build one | would love to see yours.
That makes a look inside | worth money.
And it means the door you open | swings both ways.
Last summer, the cleaning service | in San Francisco | had a policy that said | it doesn't sell your data.
Now the company | "may also sell or license" it.
What happens to the rest | is in the part you scrolled past.
This channel wants that | to be a good day | behind every door.
Want to learn how films | like this are made?
The waitlist | is in the pinned comment.
And suddenly he could reach | about 7,000 others.
Strangers' vacuums, | in strangers' homes, | with the cameras | and the microphones live.
In Europe, a device like that | has to be locked by law.
In America, | that depends on your state.
But no law | can do anything about gravity.
One wet tile, and your feet | go out from under you.
A robot on two legs | can have that half second, too.
And Henry Evans | worries about who's underneath.
Press the emergency stop | on a robot with wheels, | and it freezes.
Press it on one that walks, | he says, and it "collapses | on anything under it, | including the patient."
The robot he uses at home | has wheels.
Why on earth | would you open the door?
She gets around in a wheelchair, | and her husband Brian lives with | a brain injury and dementia.
They both need care, | and on paper, they get it: | 112 hours a week.
That's about every | waking hour there is.
The best thing it does for her | happens at the front door.
If you've ever cared for someone | at home, you know what | a few hours like that are worth.
But a robot can also be the reason | somebody gets to go out.
And if it's your own body | that keeps you in?
If you wanted to hold | somebody's hand, | you had to go there.
Then the telephone | let your voice go out alone.
Even her wife | gets a turn at the controls.
For Aya Kaji, in Tokyo, | it's a job.
She's 39, and she hasn't been able | to walk for years.
They carry her on one shoulder, | as a robot the size of a parrot, | and she shows them around | from home.
Their eyes light up | only when somebody is inside.
And then, | that someone speaks to you.
It's exactly | what stood in your bathroom.
Why does this one | feel so different?
And sometimes, | the one inside | isn't a stranger at all.
A plain thing on wheels, | with a tablet, and on the tablet | was a face she knew.
He tells the rest himself, | in the voice his computer | gives him.
When the robot froze, that was | the thought that made you wish | you'd made the bed.
And it turns out to be | the best thing | about these machines.
There's no bigger job in a home | than being there for someone, | and no machine can do it for you.
There it is again on your mat, | socks on, ready to work.
That was enough, | because whoever knocked | was whoever stood there.
Now the body can be on your mat, | and the person | somewhere else entirely.
They're steering, | nobody else is watching, | and if they break something, | the company pays.
But a robot | that can't tell you who's inside | doesn't come inside.
One day, there may really | be nobody at the controls, | only an artificial intelligence | that's smarter | than anyone you know.
Any company | can build that answer in.
One in Tokyo did it | with a pair of eyes.
Any government | can make it the law.
A home robot | that nobody lets into a home | is worth nothing.
In there, she could stand | next to you again | and fold a towel.
Your father, who can't | climb your stairs anymore, | and who'd have plenty to say | about that shelf you put up.
The one you love, | stuck in a hospital bed | on your birthday.
At first, it'll mostly | be strangers who ring.
And a voice you've known | all your life will say, | "It's me."
'''

# seconds after the clip begins, and what is said from there on; the last number is where the last line ends
CLIPS = {
    'C5': [(.05, 'I am a remote operator'), (1.52, 'in a different room'), (2.52, 'in the building.'), (3.50, "And what's your name?"), (5.10, 'Turing.'), (5.83, '')],
    'C4': [(.05, 'Even if we someday'), (.86, 'achieve full autonomy,'), (2.40, 'it will be thanks to the oodles'), (3.96, 'and oodles of human labor'), (5.38, 'that got us there.'), (6.50, '')],
    # between 2.6 s and 4.7 s he mumbles an aside nobody could make out, it stays without a subtitle
    'C3': [(.30, 'I was never into technology,'), (2.40, None), (4.74, 'and then I realized'), (5.94, "I can't remember to wash"), (7.04, 'my face and my armpits.'), (9.10, 'And so it just really kind of'), (12.60, 'set me free, almost.'), (13.80, '')],
    'C2': [(.15, 'I knew that life is not over'), (3.60, 'when you have a disability.'), (5.30, 'You just got to be'), (6.00, 'a little more clever.'), (7.90, '')],
    'C8': [(.30, 'I have a camera on my forehead,'), (4.00, 'so I can see you very well.'), (6.10, "I'm operating this robot"), (7.48, 'using a laptop PC at home.'), (9.95, '')],
    'C1': [(.05, 'She started playing with Stretch'), (1.82, 'and talking directly to me.'), (3.76, 'And ever since then'), (4.76, 'she has been more cognizant of me,'), (6.98, 'and has even started'), (8.14, 'hugging me goodbye.'), (9.25, '')],
}


def figures(words):
    """[{'w', 's', 'e'}] -> the same with spoken numbers as digits, one word each time a digit stands for several"""
    out, i = [], 0
    while i < len(words):
        for spoken, digits in DIGITS:
            k = len(spoken.split())
            piece = words[i:i + k]
            m = re.fullmatch(re.escape(spoken) + r'([.,?!:;"”]*)', ' '.join(w['w'] for w in piece), re.I)
            if m:
                parts = (digits + m[1]).split()
                a, b = piece[0]['s'], piece[-1]['e']
                out += [{'w': p, 's': a + (b - a) * n / len(parts), 'e': a + (b - a) * (n + 1) / len(parts)} for n, p in enumerate(parts)]
                i += k
                break
        else:
            out.append(words[i])
            i += 1
    return out


text = lambda words: ' '.join(w['w'] for w in words)
SMALL = set('a an the to of and or that in on for was is it its by with as at from than but if we our your you their her his this no very so'.split())


def split(words):
    if len(text(words)) <= MAX or len(words) < 2:
        return [words]
    def cost(k):
        left, right = words[:k], words[k:]
        return abs(len(text(left)) - len(text(right))) - 25 * left[-1]['w'].endswith((',', ';', ':', '.', '?')) + 30 * (left[-1]['w'].lower() in SMALL) + 40 * (min(len(left), len(right)) < 3)
    k = min(range(1, len(words)), key=cost)
    return split(words[:k]) + split(words[k:])


by_hand = {' '.join(line.split(' | ')): line.split(' | ') for line in BREAKS.strip().split('\n') if line}
used = set()


def pieces(words):
    whole = text(words)
    if whole not in by_hand:
        return split(words)
    used.add(whole)
    out, i = [], 0
    for line in by_hand[whole]:
        k = len(line.split())
        out.append(words[i:i + k])
        i += k
    return out


cues = []
for row in F.rows.values():
    if row['words']:
        parts = pieces(figures(row['words']))
        if 'show' in sys.argv and len(parts) > 1:
            print(row['id'], '*' if text(sum(parts, [])) in by_hand else ' ', ' | '.join(text(p) for p in parts))
        cues += [[p[0]['s'], p[-1]['e'], text(p)] for p in parts]
for start, _, name in F.clips:
    lines = CLIPS.get(name, [])
    for (t, line), (after, _) in zip(lines, lines[1:]):
        if line:
            cues.append([start + t, start + after, line])
cues.sort()
for k, c in enumerate(cues):         # a line stays a little longer, but never into the next one, and never into a clip
    later = cues[k + 1][0] if k + 1 < len(cues) else c[1] + 2
    clip = min((a for a, _, _ in F.clips if a > c[0] + .01), default=1e9)
    c[1] = min(max(c[1] + .25, c[0] + 1.0), later - .04, clip)


def clock(t, unit, sep):
    n = int(round(t * unit))
    f, s = n % unit, n // unit
    return f'{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}{sep}{f:0{len(str(unit)) - 1}d}'


OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'subtitles.srt').write_text(''.join(f"{i}\n{clock(a, 1000, ',')} --> {clock(b, 1000, ',')}\n{s}\n\n" for i, (a, b, s) in enumerate(cues, 1)), encoding='utf-8')
(OUT / 'subtitles.ass').write_text('''[Script Info]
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
''' + ''.join(f"Dialogue: 0,{clock(a, 100, '.')[1:]},{clock(b, 100, '.')[1:]},Sub,,0,0,0,,{{\\fad(120,160)}}{s}\n" for a, b, s in cues), encoding='utf-8')
print(len(cues), 'lines, the longest has', max(len(c[2]) for c in cues), 'characters, the shortest stands', f'{min(b - a for a, b, _ in cues):.2f} s')
faults = [f'break set by hand is not used, did the sentence change? {k}' for k in by_hand if k not in used]
faults += [f'too long: {s}' for _, _, s in cues if len(s) > MAX]
c7 = next((a, b) for a, b, name in F.clips if name == 'C7')
faults += [f'over the burned-in subtitles of C7: {s}' for a, b, s in cues if a < c7[1] and b > c7[0]]
if faults:
    sys.exit('\n'.join(faults))
