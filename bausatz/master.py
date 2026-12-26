#!/usr/bin/env python3
"""The last step of a film: picture + sound + subtitles → master for the upload, with the checks of REGELN §14.

  python3 bausatz/master.py PICTURE.mp4 SOUND.m4a SUBTITLES.ass MASTER.mp4 --worte TIMING.json

Burns the subtitles in, with gold behind the word that is being spoken (wortgold.py, times from the timing.json of the film), and takes the sound over unchanged. Puts three stills with speech next to the master (0:10, the middle, the last line): look at them.
Ends with code 1 and says why if a subtitle is missing in the picture, picture and sound are not equally long, or the loudness is wrong.
Takes about half as long as the film runs. The small copy for the feedback room is made by tools/feedbackraum/feedback_room.py.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

from wortgold import GOLD, STRENGTH, gild

W, H, FPS = 1920, 1080, 30
LOUDNESS, PEAK = -14, -1  # LUFS and dBTP
BAND = 860  # px, subtitles lie below
COLOURS = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']


def call(*command, **options):
    done = subprocess.run([str(part) for part in command], capture_output=True, **options)
    if done.returncode:
        sys.exit(done.stderr.decode()[-800:] or f'{command[0]} stopped with code {done.returncode}')
    return done


def seconds(file):
    return float(call('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file).stdout)


def picture_of(video):
    """(width, height, frames per second, number of frames)"""
    [stream] = json.loads(call('ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate,nb_frames', '-of', 'json', video).stdout)['streams']
    top, bottom = stream['r_frame_rate'].split('/')
    return stream['width'], stream['height'], int(top) / int(bottom), int(stream['nb_frames'])


def loudness(sound):
    """Integrated loudness in LUFS and true peak in dBTP"""
    text = call('ffmpeg', '-hide_banner', '-nostats', '-i', sound, '-vn', '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-').stderr.decode()
    return float(re.findall(r'I:\s+(\S+) LUFS', text)[-1]), float(re.findall(r'Peak:\s+(\S+) dBFS', text)[-1])


def missing_fonts(subtitles):
    """Fonts of the subtitles that this machine does not have: another one would be taken without a word"""
    wanted = {line.split(',')[1].strip() for line in subtitles.splitlines() if line.startswith('Style:')}
    return [name for name in sorted(wanted) if name not in call('fc-match', '-f', '%{family}', name).stdout.decode().split(',')]


def spoken_moments(subtitles):
    """Three moments in the middle of a line: near 0:10, near the middle of the film, the last line"""
    clock = lambda text: sum(float(part) * factor for part, factor in zip(text.split(':'), (3600, 60, 1)))
    lines = [(clock(start), clock(end)) for start, end in re.findall(r'^Dialogue: [^,]*,([^,]+),([^,]+),', subtitles, re.M)]
    if not lines:
        sys.exit('There is no line in the subtitles.')
    near = lambda t: min(lines, key=lambda line: max(line[0] - t, t - line[1], 0))
    return [sum(line) / 2 for line in (near(10), near((lines[0][0] + lines[-1][1]) / 2), lines[-1])]


def grey(video, t):
    raw = call('ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', video, '-frames:v', '1', '-vf', 'format=gray', '-f', 'rawvideo', '-').stdout
    return np.frombuffer(raw, np.uint8).reshape(H, W).astype(np.int16)


def gold_in(master, picture, t):
    """Pixels below BAND that became what the picture looks like under the gold of wortgold.py"""
    after, before = (np.frombuffer(call('ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', video, '-frames:v', '1', '-vf', f'crop={W}:{H - BAND}:0:{BAND},format=rgb24', '-f', 'rawvideo', '-').stdout,
                                   np.uint8).reshape(-1, 3).astype(np.int16) for video in (master, picture))
    gold = np.array([int(GOLD[i:i + 2], 16) for i in (1, 3, 5)])
    wanted = before + (gold - before) * STRENGTH
    return ((np.abs(after - wanted).max(axis=1) < 24) & (np.abs(after - before).max(axis=1) > 10)).sum()


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for name in 'picture', 'sound', 'subtitles', 'master':
        parser.add_argument(name, type=lambda text: Path(text).resolve())
    parser.add_argument('--worte', required=True, type=lambda text: Path(text).resolve(), metavar='TIMING.json', help='when each word is spoken: code/audio/timing.json of the film')
    given = parser.parse_args()
    subtitles = given.subtitles.read_text(encoding='utf-8')

    width, height, fps, frames = picture_of(given.picture)
    if (width, height, fps) != (W, H, FPS):
        sys.exit(f'{given.picture.name} has {width} × {height} at {fps:g} pictures per second, so it is a preview. The master needs {W} × {H} at {FPS}.')
    if missing := missing_fonts(subtitles):
        sys.exit(f'This machine does not have the font of the subtitles: {", ".join(missing)}')
    golden = given.master.with_name(f'{given.master.stem}-untertitel.ass')
    given.master.parent.mkdir(parents=True, exist_ok=True)
    golden.write_text(gild(subtitles, json.loads(given.worte.read_text(encoding='utf-8'))['words']), encoding='utf-8')
    faults = []
    length = seconds(given.sound)
    if abs(frames / FPS - length) > 0.25:
        faults.append(f'Bild {frames / FPS:.2f} s, Ton {length:.2f} s')
    level, peak = loudness(given.sound)
    if abs(level - LOUDNESS) > 1 or peak > PEAK:
        faults.append(f'Lautheit {level:.1f} LUFS, Spitze {peak:.1f} dBTP. Es sollen {LOUDNESS} und höchstens {PEAK} sein')

    # setpts: parts that were joined drift by some milliseconds at every seam, so every frame gets its time from its number.
    # veryfast with crf 16 looks like medium with crf 17, is as large, and takes a third of the time (measured on 25.12.2026).
    call('ffmpeg', '-v', 'error', '-y', '-i', given.picture, '-i', given.sound, '-map', '0:v', '-map', '1:a', '-vf', f'setpts=N/({FPS}*TB),ass={golden.name}', '-r', FPS,
         '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', *COLOURS, '-c:a', 'copy', '-movflags', '+faststart', given.master, cwd=golden.parent)

    written = picture_of(given.master)[3]
    if written != frames:
        faults.append(f'Der Master hat {written} Bilder statt {frames}')
    stills = []
    for number, t in enumerate(spoken_moments(subtitles), 1):
        changed = np.abs(grey(given.master, t) - grey(given.picture, t)) > 60
        stills.append(given.master.with_name(f'{given.master.stem}-untertitel-{number}.jpg'))
        call('ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.3f}', '-i', given.master, '-frames:v', '1', '-q:v', '2', stills[-1])
        if changed[BAND:].sum() < 800:
            faults.append(f'Bei {t:.1f} s sind keine Untertitel im Bild')
    if all(gold_in(given.master, given.picture, t) < 800 for t in spoken_moments(subtitles)):  # one still alone may fall into a pause between two words
        faults.append('An keiner der drei Stellen ist das gesprochene Wort goldgelb hinterlegt')

    minutes, rest = divmod(round(frames / FPS), 60)
    print(f'{given.master}: {minutes}:{rest:02}, {given.master.stat().st_size / 1e6:.0f} MB, {level:.1f} LUFS, Spitze {peak:.1f} dBTP')
    print('Bitte ansehen:', *stills)
    print('\n'.join(f'FEHLER   {fault}' for fault in faults) or 'Untertitel an allen drei Stellen im Bild, Längen und Lautheit stimmen.')
    sys.exit(1 if faults else 0)


if __name__ == '__main__':
    main()
