#!/usr/bin/env python3
"""Film 126 · gives the pictures of the real clips a little more of their source on both sides, so that they still move while a transition flies in or the pause after the last word runs.
HANDLES: pictures (30 per second) before IN and after OUT, up to the next cut of the source. `lead` in CLIPS (film.mjs) must hold the first number.
Order: clip_frames.sh -> clip_handles.py -> frame_c3.mjs.
usage: clip_handles.py <raw_dir> <frames from clip_frames.sh> <new folder>      (the first folder stays as it is)"""
import json, os, shutil, subprocess, sys

RAW, OLD, NEW = (p.rstrip('/') for p in sys.argv[1:4])
HANDLES = {'C5': (0, 7), 'C4': (5, 0), 'C7': (30, 0), 'C3': (0, 27), 'C2': (30, 21), 'C8': (5, 33), 'C1': (0, 17)}
CROP = 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080'
here = os.path.dirname(os.path.abspath(__file__))
clips = json.load(open(os.path.join(here, 'clips_cfg.json')))


def piece(source, start, count, folder, number):
    """`count` pictures of the source from second `start`, numbered from `number`"""
    if count:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{start:.4f}', '-i', source, '-vf', CROP, '-frames:v', str(count), '-q:v', '2', '-start_number', str(number), f'{folder}/f%05d.jpg'], check=True)


for name, (before, after) in HANDLES.items():
    clip = clips[name]
    source = os.path.join(RAW, clip['raw'])
    old = os.path.join(OLD, 'C3-source' if name == 'C3' and os.path.isdir(os.path.join(OLD, 'C3-source')) else name)
    folder = os.path.join(NEW, name)
    os.makedirs(folder)  # stops when the folder is there already: nothing is overwritten
    pictures = sorted(f for f in os.listdir(old) if f.endswith('.jpg'))
    for i, picture in enumerate(pictures):
        shutil.copyfile(os.path.join(old, picture), f'{folder}/f{i + 1 + before:05d}.jpg')
    piece(source, clip['seg'][0][0] - before / 30, before, folder, 1)
    piece(source, clip['seg'][-1][1], after, folder, before + len(pictures) + 1)
    if name == 'C3':
        shutil.copytree(folder, os.path.join(NEW, 'C3-source'))
    print(name, before, len(pictures), after, '=', len(os.listdir(folder)))
