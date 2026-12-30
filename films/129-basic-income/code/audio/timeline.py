#!/usr/bin/env python3
"""Film 129 · the voice and the three interview clips on one timeline. Everything else hangs on its result, timing.json.

segments.json          the order of the film: takes (t00 …) and clips (C1 …)
<work>/dl/vo-<id>.mp3  the takes, with their word times in vo-<id>.json (align_ps.py)
<work>/clipwav/<id>.wav  the sound of the clips (clips_wav.py)

writes  timing.json    words, sentences, takes, chapters, clips, ad breaks, calls, end screen
        clips.json     what the clips say and where they come from (tools/clip_check.py, subs.py)
        <work>/vo_only.wav, vo_master.wav   the voice alone, and with the clips at the voice's level

usage: timeline.py <work_dir>"""
import json
import math
import os
import re
import subprocess
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = sys.argv[1]
RATE = 48000

# Air in seconds. All of it lies between the last word and the next first word.
START = .6            # before the first word
TAKE = .75            # between two takes of a chapter
CHAPTER = 1.3         # between two chapters
AD_BREAK = 1.7        # after the open question in front of an ad break
CLIP = .9             # before and after an interview clip
END_SCREEN = 15.0     # calm closing picture, YouTube puts its tiles on it
TAIL = 1.0            # between the last word and the end screen

CHAPTERS = {
    'H': 'Three machines, one task',
    '1': 'The first try',
    '2': 'A plan that works',
    '3': 'Who goes to work on Monday?',
    '4': 'The day the machines take over',
    '5': 'Where the pay went',
    '6': 'What if it really came?',
    '7': 'Two percent',
    'S': 'What do you really, really want?',
}
PAUSE = 1.5           # [pause] in the script: silence from the last to the next word


def decode(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-'])
    return np.frombuffer(raw, np.float32).copy()


def speech_level(x):
    """rms of everything within 30 dB of the loud frames, so pauses do not count"""
    hop = RATE // 20
    frames = np.sqrt((x[:len(x) // hop * hop].reshape(-1, hop) ** 2).mean(1)) + 1e-9
    loud = 20 * np.log10(frames)
    return float(np.sqrt((frames[loud > np.percentile(loud, 95) - 30] ** 2).mean()))


def timecode(t):
    """m:ss:ff at 30 frames per second, as YouTube Studio wants it: the first frame that already shows the next scene"""
    frame = math.ceil(t * 30 - 1e-6)
    return f'{frame // 1800}:{frame // 30 % 60:02d}:{frame % 30:02d}'


segments = json.load(open(f'{HERE}/segments.json', encoding='utf8'))
settings = json.load(open(f'{HERE}/clips_cfg.json', encoding='utf8'))

# 1. where every take and every clip starts
t = START
before = None
sections, words, slots, midrolls, sounds = {}, [], [], [], []
for s in segments:
    if before:
        if s.get('slot') or before.get('slot'):
            t += CLIP
        elif before.get('midroll'):
            t += AD_BREAK
        elif before.get('pause_after'):
            t += PAUSE
        else:
            t += TAKE if before['sec'] == s['sec'] else CHAPTER
    if s.get('slot'):
        clip = settings[s['id']]
        wav = f"{WORK}/clipwav/{s['id']}.wav"
        x = decode(wav) if os.path.exists(wav) else np.zeros(int(clip['est_dur'] * RATE), np.float32)
        slots.append({'id': s['id'], 'kind': 'clip', 'sec': s['sec'], 'start': round(t, 3), 'end': round(t + len(x) / RATE, 3),
                      **{k: clip[k] for k in ('speaker', 'role', 'year', 'src', 'lt_name', 'lt_line', 'url', 'transcript')},
                      'file': clip.get('file'), 'file_in_s': clip.get('in', 0), 'file_out_s': clip.get('out', clip['est_dur'])})
        sounds.append((t, x, True))
        t += len(x) / RATE
    else:
        x = decode(f"{WORK}/dl/vo-{s['id']}.mp3")
        spoken = json.load(open(f"{WORK}/dl/vo-{s['id']}.json"))['words']
        shown = s['script'].split()
        assert [w for w, _, _ in spoken] == shown, f"{s['id']}: the word times do not belong to this text, run align_ps.py"
        for k in s.get('pauses', []):                 # [pause]: open the gap between two words of a take
            gap = spoken[k][1] - spoken[k - 1][2]
            more = max(0, PAUSE - gap)
            cut = int((spoken[k - 1][2] + gap / 2) * RATE)
            x = np.concatenate([x[:cut], np.zeros(int(more * RATE), np.float32), x[cut:]])
            spoken = spoken[:k] + [[w, a + more, b + more] for w, a, b in spoken[k:]]
        first, last = spoken[0][1], spoken[-1][2]
        t -= first                                    # the take's own silence does not count as air
        for word, a, b in spoken:
            words.append({'w': word, 's': round(t + a, 3), 'e': round(t + b, 3), 'sec': s['id']})
        flags = {k: True for k in ('midroll', 'cta', 'course', 'solution') if s.get(k)}
        sections[s['id']] = {'start': round(t + first, 3), 'end': round(t + last, 3), 'sec': s['sec'], **flags}
        sounds.append((t, x, False))
        t += last
    before = s
spoken_end = words[-1]['e']
end_start = round(spoken_end + TAIL, 3)
duration = round(end_start + END_SCREEN, 3)
for a, b in zip(words, words[1:]):
    assert a['s'] < a['e'] and a['e'] <= b['s'] + 1e-6, ('words overlap', a, b)

# 2. one row per sentence and per clip, numbered per chapter like the picture list: H.01, H.02 …
lines, sentence = [], []
for i, w in enumerate(words):
    sentence.append(w)
    last = i + 1 == len(words) or words[i + 1]['sec'] != w['sec']
    if last or re.search(r'[.?!]["”]?$', w['w']) and w['w'] != 'Dr.':
        lines.append({'sec': sections[w['sec']]['sec'], 'take': w['sec'], 'start': sentence[0]['s'], 'end': w['e'],
                      'text': ' '.join(x['w'] for x in sentence), 'words': sentence})
        sentence = []
lines += [{'sec': c['sec'], 'clip': c['id'], 'start': c['start'], 'end': c['end'], 'text': c['transcript'], 'speaker': c['speaker']} for c in slots]
count = {}
for row in sorted(lines, key=lambda row: row['start']):
    count[row['sec']] = count.get(row['sec'], 0) + 1
    row['id'] = f"{row['sec']}.{count[row['sec']]:02d}"
    for x in row.pop('words', []):
        x['line'] = row['id']
lines = [{'id': row['id'], **row} for row in sorted(lines, key=lambda row: row['start'])]

# original footage that runs under the voice: from the start of one row to the start of another, without its own sound
for name, clip in settings.items():
    if clip.get('under'):
        a, b = (next(row['start'] for row in lines if row['id'] == row_id) for row_id in clip['under'])
        slots.append({'id': name, 'kind': 'clip', 'under': True, 'sec': '3', 'start': a, 'end': b,
                      **{k: clip[k] for k in ('speaker', 'role', 'year', 'src', 'lt_name', 'lt_line', 'url')}})

for name, s in sections.items():
    if s.get('midroll'):
        question = [row for row in lines if row.get('take') == name][-1]
        at = round(question['end'] + .3, 2)
        midrolls.append({'take': name, 'line': question['id'], 'question': question['text'], 'question_end': question['end'],
                         'studio_time': at, 'studio_tc': timecode(at)})

levels = {}
for key, title in CHAPTERS.items():
    mine = [row for row in lines if row['sec'] == key]
    levels[key] = {'name': title, 'start': mine[0]['start'], 'end': mine[-1]['end']}

json.dump({
    'film': '129 I Asked 3 AIs to Make Basic Income Work',
    'duration': duration,
    'midrolls': midrolls,
    'channel_calls': {k: {'start': s['start'], 'end': s['end']} for k, s in sections.items() if s.get('cta')},
    'course_lines': {k: {'start': s['start'], 'end': s['end']} for k, s in sections.items() if s.get('course')},
    'solution': next(s['start'] for s in sections.values() if s.get('solution')),
    'end_screen': {'start': end_start, 'end': duration},
    'levels': levels,
    'clips': [{k: c[k] for k in ('id', 'start', 'end', 'speaker')} for c in slots],
    'slots': slots,
    'sections': sections,
    'lines': lines,
    'words': words,
}, open(f'{HERE}/timing.json', 'w', encoding='utf8'), indent=0, ensure_ascii=False)

json.dump({'clips': [{
    'id': c['id'], 'speaker': c['speaker'], 'role': c['role'], 'url': c['url'], 'in': clip.get('src_start'), 'out': clip.get('src_end'),
    'slot_start': c['start'], 'slot_end': c['end'], 'ampel': clip['ampel'], 'einordnung': clip['einordnung'], 'transcript': c['transcript'],
    'cues': [[round(c['start'] + max(0, at - clip.get('in', 0)), 3), text] for at, text in clip.get('cues', [])],
} for c in slots if not c.get('under') for clip in [settings[c['id']]]]}, open(f'{HERE}/clips.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)

# 3. the sound: the voice alone, and the voice with the clips
voice = np.zeros(int(duration * RATE), np.float32)
for at, x, is_clip in sounds:
    if not is_clip:
        i = round(at * RATE)
        voice[i:i + len(x)] += x
both, target = voice.copy(), speech_level(voice)
for at, x, is_clip in sounds:
    if is_clip:
        gain = target / speech_level(x)
        x = x * gain
        x *= min(1, .97 / np.abs(x).max())
        fade_in, fade_out = int(.01 * RATE), int(.06 * RATE)
        x[:fade_in] *= np.linspace(0, 1, fade_in)
        x[-fade_out:] *= np.linspace(1, 0, fade_out)
        i = round(at * RATE)
        both[i:i + len(x)] += x
for name, x in (('vo_only', voice), ('vo_master', both)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-i', '-', '-c:a', 'pcm_s24le',
                    f'{WORK}/{name}.wav'], input=x.tobytes(), check=True)

print(f"{timecode(duration)} long, {len(words)} words, {len([1 for row in lines if row.get('take')])} sentences, last word at {timecode(spoken_end)}")
for key, chapter in levels.items():
    print(f"{key}  {timecode(chapter['start'])}  {chapter['name']}")
for m in midrolls:
    print(f"ad break {m['studio_tc']}  {m['question']}")
for c in slots:
    print(f"{c['id']}  {timecode(c['start'])}  {c['end'] - c['start']:.2f} s  {c['speaker']}")
