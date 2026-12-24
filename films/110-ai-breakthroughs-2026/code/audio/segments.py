#!/usr/bin/env python3
"""Film 110, voice V4 · skript/skript-v4.md → segments.json: the takes for ElevenLabs v4 and the slots of the interview clips, in film order.

One paragraph is one take. Very short paragraphs share the take of the neighbour they answer or lead into (JOIN), so the voice hears the context. Marks of the script:
  ## HEADING    section of the film (SECTIONS) · [CLIP Cn] slot of an interview clip · [MID-ROLL] ad break after the take before it · [LÖSUNG] the next take opens the third station
Every other line in [brackets], every note (>) and every rule (---) is skipped. The spoken words have to be exactly those of skript/vo-v4.txt, the file that the model lock has cleared.

usage: python3 segments.py            writes segments.json next to this file"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPT = HERE.parents[1] / 'skript'
# heading → section. The section is the first part of every row id in docs/pictures.tsv
SECTIONS = {'HOOK': 'H', 'STATION 1': '1', 'BRÜCKE 1': '1', 'STATION 2': '2', 'ABO 1': 'A', 'BRÜCKE 2': 'A', 'STATION 3': '3', 'BRÜCKE 3': '3',
            'SCHLUSS, Teil 1': '4', 'SCHLUSS, Teil 2': 'S', 'SCHLUSSBILD': 'E'}
# paragraphs that do not start a new take but go on in the one before them
JOIN = ('A whole book, for one.', 'It only takes one.', 'Would you hold out your arm', 'Would you still let a machine', 'You check something almost every day', 'The last three were just as close')
# the paragraph in which a place of the countdown begins
PLACES = {30: 'We grew up believing', 29: 'Number twenty-nine', 28: 'You may have heard', 27: 'Think of the fifty', 26: 'Number twenty-six', 25: 'Grab a pencil', 24: 'Twenty-four is',
          23: 'For number twenty-three', 22: 'Fill a glass', 21: 'You probably know', 20: 'Number twenty is', 19: 'Number nineteen', 18: "There's probably a plastic", 17: 'For number seventeen',
          16: 'SARS and COVID', 15: 'Number fifteen', 14: 'In Phoenix', 13: 'Until now', 12: 'For number twelve', 11: 'Rhys at least', 10: 'Number ten', 9: 'No scan will', 8: 'Number eight',
          7: 'Nobody was in a hurry', 6: 'You check something', 5: 'Number five', 4: 'So there are piles', 3: 'Number three', 2: 'Number two', 1: 'Number one'}
# direction tags, sparse and never quiet (REGELN 14.1, stimme/STANDARD-STIMME.md)
TAGS = {"You're looking at one of": '[calm, conversational]', 'You probably know a couple': '[thoughtful]', 'Number one is the scan': '[thoughtful]', 'So what else did we miss?': '[thoughtful]'}
SUBSCRIBE = {'Should we tell you': 'Subscribe, and we will.', 'Would you subscribe': 'until we do?'}  # the call inside the take: from … to …
COURSE = 'Want to learn how films like this are made?'
RETAKES = {'Those eight cells had been': 4302}  # another seed for a take that came out wrong: seed 4301 said "have been"
LONGEST = 640


def paragraphs(text):
    """('heading' | 'mark' | 'clip' | 'text', content) in order"""
    for block in re.split(r'\n\s*\n', text):
        block = block.strip()
        if not block or block.startswith(('---', '>')) or re.match(r'^# ', block):
            continue
        if block.startswith('## '):
            yield 'heading', block[3:].split('\n')[0]
        elif block in ('[MID-ROLL]', '[LÖSUNG]'):
            yield 'mark', block[1:-1]
        elif clip := re.fullmatch(r'\[CLIP (C\d+)\]', block):
            yield 'clip', clip.group(1)
        elif not block.startswith('['):
            yield 'text', block


def main():
    segments, section, solution = [], None, False
    places = {start: number for number, start in PLACES.items()}
    for kind, content in paragraphs((SCRIPT / 'skript-v4.md').read_text(encoding='utf-8')):
        last = segments[-1] if segments else {}
        if kind == 'heading':
            section = next(code for name, code in SECTIONS.items() if content.startswith(name))
        elif kind == 'mark' and content == 'MID-ROLL':
            last['midroll'] = True
        elif kind == 'mark':
            solution = True
        elif kind == 'clip':
            segments.append({'id': content, 'sec': section, 'clip': True})
        elif content.startswith(JOIN) and 'text' in last and last['sec'] == section and not last.get('midroll'):
            last['script'] += '\n\n' + content
        else:
            segments.append({'id': '', 'sec': section, 'script': content, 'text': '', **({'solution': True} if solution else {})})
            solution = False
        if kind == 'text':
            segments[-1].setdefault('places', []).extend(number for start, number in places.items() if content.startswith(start))
    takes = [segment for segment in segments if 'script' in segment]
    for number, take in enumerate(takes):
        take['id'] = f't{number:02d}'
        tag = next((tag for start, tag in TAGS.items() if take['script'].startswith(start)), '')
        take['text'] = f"{tag} {take['script']}".strip()
        if seed := next((seed for start, seed in RETAKES.items() if take['script'].startswith(start)), None):
            take['seed'] = seed
        for start, end in SUBSCRIBE.items():
            if start in take['script']:
                take['subscribe'] = [start, end]
        if take['script'].startswith(COURSE):
            take['course'] = True

    # the voice says exactly what the model lock has cleared
    spoken = [p.strip() for p in re.split(r'\n\s*\n', (SCRIPT / 'vo-v4.txt').read_text(encoding='utf-8')) if p.strip()]
    mine = [part for segment in segments for part in ([f"[CLIP {segment['id']}]"] if segment.get('clip') else segment['script'].split('\n\n'))]
    if mine != spoken:
        sys.exit('not the text of vo-v4.txt: ' + str(next((pair for pair in zip(mine, spoken) if pair[0] != pair[1]), (len(mine), len(spoken)))))
    counted = sorted(number for take in takes for number in take['places'])
    problems = [
        (counted != list(range(1, 31)), f'places {counted}'),
        (sum(bool(s.get('midroll')) for s in segments) != 6, 'not six ad breaks'),
        (sum(bool(s.get('course')) for s in takes) != 2 or sum(bool(s.get('subscribe')) for s in takes) != 2, 'subscribe call or course line missing'),
        (sum(bool(s.get('solution')) for s in takes) != 1, 'no [LÖSUNG]'),
        (max(len(s['script']) for s in takes) > LONGEST, 'a take is too long'),
        (re.search(r'\bA\.?I\b|\bAGI\b', ' '.join(s['script'] for s in takes)), 'AI has to be spelled out for the voice (REGELN 5.4)'),
    ]
    if wrong := [text for bad, text in problems if bad]:
        sys.exit('; '.join(wrong))
    (HERE / 'segments.json').write_text(json.dumps(segments, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f"{len(takes)} takes, {sum(len(s['text']) for s in takes)} characters, {len(segments) - len(takes)} clips")
    for s in segments:
        flags = ' '.join(name for name in ('midroll', 'solution', 'subscribe', 'course') if s.get(name))
        print(s['id'], s['sec'], 'CLIP' if s.get('clip') else f"{len(s['script']):3d} {s['places'] or ''} {flags} {s['text'][:60]!r}")


if __name__ == '__main__':
    main()
