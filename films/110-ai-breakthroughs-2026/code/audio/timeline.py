#!/usr/bin/env python3
"""Film 110, voice V4 · lays the takes and the interview clips on one time axis.

  WORK_DIR/vo_only.wav      the narrator alone (mix.py listens to it for the ducking)
  WORK_DIR/vo_master.wav    narrator and clips
  timing.json               when is what said: read by bausatz/timing.mjs, bausatz/shotliste.py, mix.py, subs.py, tools/clip_check.py
Pauses follow the text: a new place of the countdown gets more air than the next paragraph, a new section more than a place. MOMENTS are the pauses that belong to
the story, for example the time to look for the spot in the scan. The picture changes at an ad break 0.3 s after the last word of the question (studio_time).

usage: timeline.py WORK_DIR        run align.py and clips.py first"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1])
RATE = 48000
LEAD = 0.6
PARAGRAPH, PLACE, SECTION, AFTER_BREAK = 0.7, 1.0, 1.35, 1.7
BEFORE_CLIP, AFTER_CLIP = 0.6, 0.85
BREAK_AT = 0.3
TAIL, END_SCREEN = 1.0, 15.0
# at least so many seconds between two words of a take: (take, last word before, first word after, seconds)
MOMENTS = [
    ('t00', 'yet.', "It's", 0.85), ('t02', 'see.', 'A', 0.8), ('t03', "it.", 'But', 0.7), ('t15', 'cell.', 'They', 1.0), ('t15', 'nothing.', 'There', 1.0), ('t16', 'sample.', 'There', 0.95),
    ('t33', 'made?', 'I', 0.65), ('t33', 'soon.', 'The', 0.75), ('t59', 'made?', 'I', 0.65), ('t59', 'soon.', 'The', 0.75),
    ('t45', 'step.', 'A', 0.9), ('t49', 'line?', 'Even', 2.4), ('t49', 'trouble.', 'This', 0.95), ('t49', 'pancreas.', 'It', 1.0),
    ('t56', 'moment.', 'This', 2.4), ('t57', 'quiet.', 'Then', 1.5), ('t57', 'time.', "She'll", 0.9),
]
# air after the end of a take that is longer than its rule
AFTER_TAKE = {'t48': 1.2, 't55': 0.9, 't56': 1.5, 't57': 1.8}
# the music steps back here as well: from … to (word before, word after)
HUSH = [('t56', 'moment.', 'This'), ('t57', 'quiet.', 'Then')]
LEVELS = {'H': 'Hook', '1': 'Station 1: what we overlooked (30 to 21)', '2': 'Station 2: something new, closer to you (20 to 11)', 'A': 'Subscribe, course, preview of the last ten',
          '3': 'Station 3: ten to four', '4': 'The last three', 'S': 'What else did we miss?', 'E': 'Subscribe, course, end picture'}


def sound(path, channels=1):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', str(channels), '-ar', str(RATE), '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, channels).copy()


def level(x):
    """dBFS of the frames in which the narrator speaks"""
    hop = RATE // 100
    db = 10 * np.log10(np.mean(x[:len(x) // hop * hop].reshape(-1, hop) ** 2, axis=1) + 1e-12)
    spoken = db > np.percentile(db, 95) - 25
    return float(10 * np.log10(np.mean(10 ** (db[spoken] / 10))))


def quietest(x, start, end):
    """sample in the middle of the quietest 10 ms between two times"""
    hop = RATE // 100
    first = max(0, int(start * RATE))
    last = max(first + hop, min(len(x), int(end * RATE)))
    frames = x[first:first + (last - first) // hop * hop].reshape(-1, hop)
    return first + int(np.argmin(np.mean(frames ** 2, axis=1))) * hop + hop // 2


def stretch(x, words, index, seconds):
    """at least `seconds` of air in front of word `index`"""
    missing = seconds - (words[index][1] - words[index - 1][2])
    if missing <= 0.02:
        return x, words
    cut = quietest(x, words[index - 1][2] - 0.02, words[index][1] + 0.02)
    x = np.concatenate([x[:cut], np.zeros(int(missing * RATE), np.float32), x[cut:]])
    return x, words[:index] + [[w, s + missing, e + missing] for w, s, e in words[index:]]


def write(name, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(WORK / name)], input=x.astype(np.float32).tobytes(), check=True)


def main():
    segments = json.loads((HERE / 'segments.json').read_text(encoding='utf-8'))
    cues = json.loads((HERE / 'clip_cues.json').read_text(encoding='utf-8'))
    takes = {}
    for segment in segments:
        if not segment.get('clip'):
            path = WORK / 'dl' / f"vo-{segment['id']}"
            takes[segment['id']] = sound(f'{path}.mp3')[:, 0], json.loads(Path(f'{path}.json').read_text())['words']
    middle = float(np.median([level(x) for x, _ in takes.values()]))

    t, before = LEAD, None  # t = end of the last word (or of the clip) before this segment
    words, sections, clips, breaks, hushes, places, laid = [], {}, [], [], [], {}, []
    marks = {'subscribe': [], 'course': []}
    for segment in segments:
        name, sec = segment['id'], segment['sec']
        if segment.get('clip'):
            start = t + BEFORE_CLIP
            end = start + cues[name]['length']
            clips.append({'id': name, 'start': round(start, 3), 'end': round(end, 3)})
            laid.append(('clip', start, sound(WORK / 'clips' / f'{name}.wav', 2)))
            t, before = end, segment
            continue

        x, spoken = takes[name]
        x = x * 10 ** (np.clip(middle - level(x), -2.5, 2.5) / 20)
        script = segment['script'].split('\n\n')
        starts = [sum(len([w for w in part.split() if any(c.isalnum() for c in w)]) for part in script[:i]) for i in range(len(script))]
        for number, index in enumerate(starts[1:], 1):
            opens = segment.get('places') and script[number].startswith('You check something')
            x, spoken = stretch(x, spoken, index, PLACE if opens else 0.9)
        for take, last, first, seconds in MOMENTS:
            if take == name:
                found = [i for i in range(1, len(spoken)) if spoken[i - 1][0] == last and spoken[i][0] == first]
                if len(found) != 1:
                    sys.exit(f'{take}: "{last} {first}" stands there {len(found)} times')
                x, spoken = stretch(x, spoken, found[0], seconds)

        if before is None:
            air = 0
        elif before.get('clip'):
            air = AFTER_CLIP
        elif before.get('midroll'):
            air = AFTER_BREAK
        else:
            air = SECTION if before['sec'] != sec else PLACE if segment.get('places') and not script[0].startswith('Then he ran') else PARAGRAPH
            air = max(air, AFTER_TAKE.get(before['id'], 0))
        shift = t + air - spoken[0][1]
        laid.append(('voice', shift, x))
        mine = [{'w': w, 's': round(s + shift, 3), 'e': round(e + shift, 3), 'sec': name} for w, s, e in spoken]
        words += mine
        sections[name] = {'start': mine[0]['s'], 'end': mine[-1]['e'], 'sec': sec}
        t = mine[-1]['e']
        for number, place in zip([0] + [starts[-1]] * (len(segment.get('places', [])) - 1) if name != 't39' else [starts[-1]], segment.get('places', [])):
            places[place] = mine[number]['s']
        if segment.get('midroll'):
            breaks.append({'studio_time': round(t + BREAK_AT, 2), 'after': segment['script'].split('. ')[-1].split('\n\n')[-1]})
        for kind in marks:
            if segment.get(kind):
                marks[kind].append({'take': name, 'start': mine[0]['s'], 'end': mine[-1]['e']})
        for take, last, first in HUSH:
            if take == name:
                i = next(i for i in range(1, len(mine)) if mine[i - 1]['w'] == last and mine[i]['w'] == first)
                hushes.append({'start': mine[i - 1]['e'], 'end': mine[i]['s']})
        before = segment

    end_screen = t + TAIL
    duration = round(end_screen + END_SCREEN, 2)
    voice, everything = (np.zeros((int(duration * RATE) + RATE, 2), np.float32) for _ in range(2))
    for kind, start, x in laid:
        first = int(round(start * RATE))
        skip = max(0, -first)
        piece = x[skip:] if kind == 'clip' else np.repeat(x[skip:, None], 2, axis=1)
        everything[first + skip:first + skip + len(piece)] += piece
        if kind == 'voice':
            voice[first + skip:first + skip + len(piece)] += piece
    size = int(duration * RATE)
    write('vo_only.wav', voice[:size])
    write('vo_master.wav', everything[:size])

    slots = [{**clip, 'sec': next(s['sec'] for s in segments if s['id'] == clip['id']), 'kind': 'clip'} for clip in clips]
    plan = {'duration': duration, 'end_screen': {'start': round(end_screen, 3)}, 'midrolls': breaks, 'clips': clips, 'slots': slots, 'quotes': [], 'places': {str(k): places[k] for k in sorted(places, reverse=True)},
            **marks, 'hush': hushes, 'levels': {key: {'name': text} for key, text in LEVELS.items()}, 'sections': sections, 'words': words}
    (HERE / 'timing.json').write_text(json.dumps(plan, ensure_ascii=False).replace('"words": [', '"words": [\n').replace('}, {"w"', '},\n{"w"') + '\n', encoding='utf-8')

    clock = lambda s: f'{int(s // 60)}:{s % 60:04.1f}'
    print(f'film {clock(duration)} ({duration} s), end picture from {clock(end_screen)}, clips {sum(c["end"] - c["start"] for c in clips):.1f} s')
    print('ad breaks', ' · '.join(f"{clock(b['studio_time'])}" for b in breaks), '| gaps', [round(b - a) for a, b in zip([0] + [b['studio_time'] for b in breaks], [b['studio_time'] for b in breaks] + [duration])])
    print('clips', ' · '.join(f"{c['id']} {clock(c['start'])}" for c in clips))
    print('places', ' · '.join(f'{k} {clock(places[k])}' for k in sorted(places, reverse=True)))
    print({k: [(clock(m['start']), clock(m['end'])) for m in v] for k, v in marks.items()}, 'solution share', round((duration - places[10]) / duration * 100), '%')
    overlaps = [(a['w'], b['w'], a['e'], b['s']) for a, b in zip(words, words[1:]) if b['s'] < a['e'] - 1e-6]
    print('words', len(words), '· overlaps', overlaps[:3])


if __name__ == '__main__':
    main()
