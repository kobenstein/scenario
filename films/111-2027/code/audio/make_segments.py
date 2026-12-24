#!/usr/bin/env python3
"""Film 111, text v7: skript/vo-v7.txt -> segments.json, the takes for the voice (ElevenLabs v4 through fal).

The script has one paragraph per block and four markers, each on its own line:
  [MID-ROLL]   the paragraph before it ends in an open question. Its take ends there: air, picture cut, new music.
  [LÖSUNG]     the solution starts with the next paragraph.
  [CLIP Cn]    an interview clip (clips_cfg.json). The take before it is the lead-in.
  course line  the fixed sentence about the waitlist. Its own take, spoken plainly.
Paragraphs are joined to takes of up to MAX characters inside a chapter, so the voice keeps its line of thought.

segments.json: [{id, sec, script, voice, seed, …flags}] and, between them, one {id: 'C1', slot: true, …} per clip.
'script' is what the film shows (subtitles, picture list), 'voice' is what is sent to the voice model.

usage: make_segments.py [vo-v7.txt] [segments.json]"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = sys.argv[1] if len(sys.argv) > 1 else os.path.normpath(os.path.join(HERE, '..', '..', 'skript', 'vo-v7.txt'))
TARGET = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CLIPS = json.load(open(os.path.join(HERE, 'clips_cfg.json'), encoding='utf8'))

CHAPTERS = [
    ('H', 'Get some sleep. Artificial intelligence'),
    ('1', 'Of course, the man who told us to sleep'),
    ('2', 'Take the plane with the cancer vaccine.'),
    ('3', 'You build one.'),
    ('4', 'There is an answer, and at first'),
    ('5', 'KJ Muldoon was only days old'),
    ('S', 'It has, just like those twenty things in Tokyo.'),
]
COURSE = 'Want to learn how films like this are made?'
FIRST_TAG = '[calm, conversational] '  # one tag at the very start sets the register, no other tag in the film
MAX = 480
SEED = 4301

# A very short sentence at the end of a take comes out whispered. These paragraphs start a new take, so that
# "That stings." and "It's a tower." have something behind them.
BREAK_BEFORE = ("Think of the thing you're proudest of", 'Kyle is a steamfitter.')

# Filled after the checks (README, "Retakes").
SPELL = {'t04': [('That stings.', 'That stings!')], 't13': [('Makary', 'McCarry')]}  # spelling for the voice only
SEEDS = {'t00': 4303, 't09': 4302, 't37': 4302}  # another take of the same text

paragraphs = [line.strip() for line in open(SOURCE, encoding='utf8') if line.strip()]
segments, block = [], []
chapter = None
waiting = list(CHAPTERS)
solution = False


def flush(**flags):
    """close the running take"""
    global block, solution
    if not block:
        return
    number = sum(1 for s in segments if not s.get('slot'))
    segments.append({'id': f't{number:02d}', 'sec': chapter, 'script': '\n\n'.join(block), **flags})
    if solution:
        segments[-1]['solution'] = True
        solution = False
    block = []


for text in paragraphs:
    if text == '[MID-ROLL]':
        assert block and block[-1].endswith('?'), f'mid-roll without an open question: {block[-1:]}'
        flush(midroll=True)
        continue
    if text == '[LÖSUNG]':
        flush()
        solution = True
        continue
    clip = re.fullmatch(r'\[CLIP (C\d+)\]', text)
    if clip:
        name = clip.group(1)
        assert block, f'{name} has no lead-in'
        flush(lead=name)
        about = CLIPS[name]
        segments.append({'id': name, 'sec': chapter, 'slot': True, **{k: about[k] for k in ('speaker', 'role', 'src', 'url', 'transcript', 'est_dur')}})
        continue
    assert '[' not in text, f'unknown marker: {text}'
    assert not re.search(r'\d|\bA\.?I\.?\b', text), f'digit or abbreviation in the spoken text: {text}'
    if waiting and text.startswith(waiting[0][1]):
        flush()
        chapter = waiting.pop(0)[0]
    elif text.startswith(COURSE) or (block and block[-1].startswith(COURSE)):
        flush()
    elif text.startswith(BREAK_BEFORE) or sum(len(p) + 2 for p in block) + len(text) > MAX:
        flush()
    block.append(text)
flush()

takes = [s for s in segments if not s.get('slot')]
for i, s in enumerate(takes):
    voice = s['script']
    for old, new in SPELL.get(s['id'], []):
        assert old in voice, (s['id'], old)
        voice = voice.replace(old, new)
    s['voice'] = (FIRST_TAG if i == 0 else '') + voice
    s['seed'] = SEEDS.get(s['id'], SEED)
    s['chars'] = len(s['script'])
    if 'subscribe' in s['script'].lower():
        s['cta'] = True
    if s['script'].startswith(COURSE):
        s['course'] = True

count = lambda key: sum(1 for s in segments if s.get(key))
assert not waiting, f'chapter start not found: {waiting}'
assert (count('midroll'), count('slot'), count('lead'), count('cta'), count('course'), count('solution')) == (5, 7, 7, 2, 2, 1)
assert max(s['chars'] for s in takes) <= 520
json.dump(segments, open(TARGET, 'w', encoding='utf8'), indent=1, ensure_ascii=False)

print(len(takes), 'takes,', sum(len(s['script'].split()) for s in takes), 'words,', sum(len(s['voice']) for s in takes), 'characters sent')
for s in segments:
    flags = ' '.join(k for k in ('midroll', 'cta', 'course', 'solution') if s.get(k)) + (f" -> {s['lead']}" if s.get('lead') else '')
    print(s['id'], s['sec'], s.get('chars', ''), flags, '|', (s.get('script') or f"{s['speaker']}: {s['transcript']}")[:80].replace('\n', ' / '))
