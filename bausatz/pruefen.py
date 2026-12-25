#!/usr/bin/env python3
"""Checks a rendered film or preview for what only shows in motion.

  python3 bausatz/pruefen.py preview.mp4 [--start 163.2] [--ausschnitte crops/]      --start = second of the film at which the preview begins
  python3 bausatz/pruefen.py film.mp4 --vergleich preview.mp4                        after the final render: does it look like the preview that was checked?

  SPRUNG   something jumps for a single frame inside a picture: a hand, a word, a whole layer. (Transitions: pruefen.mjs)
           Most of them turn out to be harmless, a few are real and nobody else sees them. --ausschnitte puts two frames before and two after every jump side by side
  BLITZ    a large area flashes 3 times or more in one second. Danger for people with epilepsy, WCAG 2.3.1 allows 3
  ANDERS   the final render does not show what the preview showed: a layer that stayed empty, a picture that is missing. Motion blur does not count
  Ruhe     hard cuts per minute, amount of motion, share of standstill, brightness, next to the values of film #123

Needs ffmpeg and numpy. Ends with code 1 if there is anything to look at. A light or a number that switches in one frame counts as a jump too: give it 3 frames.
"""
import argparse
import re
import statistics
import subprocess
import sys
from pathlib import Path
from typing import NamedTuple

import numpy as np

WIDE, HIGH = 64, 36  # one field = 30 x 30 px of a 1080p picture
FLASH = 0.05  # change of the relative luminance (0..1) of a large area
FLASH_AREAS = 10  # of 49 overlapping areas
EVERY = 15  # frames between two looks at the final render
REFERENCE = {'motion': (0.8, 1.8), 'p90': (4, 8), 'still': (0.3, 2.7), 'light': (79, 90)}  # film #123, 24.12.2026


def ffmpeg(video, filters, *output):
    done = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-an', '-vf', filters, *output], capture_output=True)
    if done.returncode:
        sys.exit(done.stderr.decode()[-600:])
    return done.stdout


def clock(seconds):
    return f'{int(seconds // 60)}:{seconds % 60:05.2f}'


class Jump(NamedTuple):
    frame: int  # first frame after the jump
    x: float
    y: float
    text: str


def place(fields_found):
    """Middle of some fields, in px of a 1080p picture"""
    return (fields_found % WIDE).mean() * 30 + 15, (fields_found // WIDE).mean() * 30 + 15


def read_fields(video):
    """Mean colour of every field in every frame, as array [frame, field, channel]"""
    raw = ffmpeg(video, f'scale={WIDE}:{HIGH}:flags=area,format=rgb24', '-f', 'rawvideo', '-')
    return np.frombuffer(raw, np.uint8).reshape(-1, HIGH * WIDE, 3)


def around(change):
    """For every field the largest change in its neighbourhood (5 x 5 fields)"""
    grid = change.reshape(-1, HIGH, WIDE)
    padded = np.pad(grid, ((0, 0), (2, 2), (2, 2)))
    wide = np.max([padded[:, :, i:i + WIDE] for i in range(5)], axis=0)
    return np.max([wide[:, i:i + HIGH] for i in range(5)], axis=0).reshape(len(change), -1)


def find_jumps(fields, fps, start):
    """Fields that change strongly in one single frame while nothing around them moves just before and after. Returns the jumps and the hard cuts."""
    change = np.abs(np.diff(fields.astype(np.int16), axis=0)).max(axis=2)
    quiet = np.pad(around(change), ((2, 2), (0, 0)))
    background = np.maximum.reduce([quiet[:-4], quiet[1:-3], quiet[3:-1], quiet[4:]])
    jumps = (change > 14) & (change > 3 * background + 4)
    busy = np.pad(jumps.sum(axis=1) >= 2, 1)
    cuts, found = [], []
    for i in np.flatnonzero(busy[1:-1]):
        if (change[i] > 14).mean() > 0.6:
            cuts.append(start + (i + 1) / fps)
        elif not busy[i] and not busy[i + 2] and jumps[i].sum() >= 3:  # several frames in a row: something sweeps through the picture
            where = np.flatnonzero(jumps[i])
            x, y = place(where)
            found.append(Jump(i + 1, x, y, f'SPRUNG   {clock(start + (i + 1) / fps)}  {len(where)} Felder um x {x:.0f} y {y:.0f}, bis {change[i][where].max()} von 255'))
    return found, cuts


def show_jumps(video, jumps, fps, folder):
    """One strip per jump: two frames before, two after, a quarter of the picture around the spot. Six strips on a sheet, in the order of the list."""
    size, strips = 320, []
    for frame, x, y, _ in jumps:
        left, top = np.clip(x - 240, 0, 1440) / 1920, np.clip(y - 240, 0, 600) / 1080
        crop = f'crop=iw/4:iw/4:{left:.4f}*iw:{top:.4f}*ih,scale={size}:{size},tile=4x1,format=rgb24'
        done = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{max(0, frame - 2.5) / fps:.4f}', '-i', video, '-an', '-vf', crop, '-frames:v', '1', '-f', 'rawvideo', '-'], capture_output=True, check=True)
        strips.append(np.frombuffer(done.stdout, np.uint8).reshape(size, 4 * size, 3))
    Path(folder).mkdir(parents=True, exist_ok=True)
    for first in range(0, len(strips), 6):
        sheet = np.concatenate(strips[first:first + 6])
        name = Path(folder, f'spruenge-{first + 1:03}.jpg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{4 * size}x{len(sheet)}', '-i', '-', '-q:v', '3', name], input=sheet.tobytes(), check=True)
        print(f'{name}: Sprung {first + 1} bis {min(first + 6, len(strips))}, je zwei Bilder davor und danach')


def find_differences(film, preview, fps, start):
    """Where the final render does not show what the preview showed. A field may differ by as much as the preview itself moves there from one frame to the next: that is motion blur."""
    if abs(len(film) - len(preview)) > 1:
        return [f'ANDERS   Der Film hat {len(film)} Bilder, die Vorschau {len(preview)}']
    film, preview = film.astype(np.int16), preview.astype(np.int16)
    found = []
    for i in range(1, min(len(film), len(preview)) - 1, EVERY):
        moving = around(np.abs(np.diff(preview[i - 1:i + 2], axis=0)).max(axis=2)).max(axis=0)
        where = np.flatnonzero(np.abs(film[i] - preview[i]).max(axis=1) > 14 + 2 * moving)
        if len(where) >= 3:
            x, y = place(where)
            found.append(f'ANDERS   {clock(start + i / fps)}  {len(where)} Felder um x {x:.0f} y {y:.0f} sehen anders aus als in der Vorschau')
    return found


def find_flashes(fields, fps, start):
    """After WCAG 2.3.1. Looks at the brightness of large areas, a sixteenth of the picture each: a crowd that walks by is no flash, day and night in a time lapse is one."""
    channel = np.arange(256) / 255
    linear = np.where(channel <= 0.04045, channel / 12.92, ((channel + 0.055) / 1.055) ** 2.4).astype(np.float32)
    light = (linear[fields] @ np.array([0.2126, 0.7152, 0.0722], np.float32)).reshape(-1, HIGH, WIDE)
    down, across = HIGH // 4, WIDE // 4
    tops, lefts = range(0, HIGH - down + 1, down // 2), range(0, WIDE - across + 1, across // 2)
    turns = []  # frames in which an area turns brighter or darker, for every area
    for top in tops:
        for left in lefts:
            area = light[:, top:top + down, left:left + across].mean(axis=(1, 2))
            frames, extreme, direction = [], area[0], 0
            for i, now in enumerate(area):
                way = 1 if now > extreme else -1
                if way != direction and abs(now - extreme) >= FLASH:
                    frames.append(i)
                    extreme, direction = now, way
                elif way == direction:
                    extreme = now
            turns.append(frames)
    # In how many areas do three flashes (six turns) that fit into one second go on in this frame?
    busy = np.zeros((len(turns), len(light)), bool)
    for area, frames in enumerate(turns):
        for first, sixth in zip(frames, frames[5:]):
            if sixth - first <= fps:
                busy[area, first:sixth + 1] = True
    flashing = np.append(busy.sum(axis=0) >= FLASH_AREAS, False)
    found, begin = [], None
    for i, on in enumerate(flashing):
        if on and begin is None:
            begin = i
        elif not on and begin is not None:
            found.append(f'BLITZ    {clock(start + begin / fps)} bis {clock(start + i / fps)}  3 oder mehr Blitze je Sekunde, auf {busy[:, begin:i].any(axis=1).mean():.0%} des Bildes')
            begin = None
    return found


def measure_calm(video):
    """Median and p90 of the mean frame difference (scdet, at 720p), share of standstill in %, mean brightness"""
    text = ffmpeg(video, 'scale=1280:720,signalstats,scdet=threshold=5,metadata=mode=print:file=-', '-f', 'null', '-').decode()
    motion = sorted(float(value) for value in re.findall(r'scd\.mafd=(\S+)', text)[1:]) or [0]
    light = [float(value) for value in re.findall(r'signalstats\.YAVG=(\S+)', text)]
    still = 100 * sum(value < 0.15 for value in motion) / len(motion)
    return {'motion': statistics.median(motion), 'p90': motion[int(0.9 * (len(motion) - 1))], 'still': still, 'light': statistics.mean(light)}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('video')
    parser.add_argument('--start', type=float, default=0)
    parser.add_argument('--ausschnitte', metavar='ORDNER')
    parser.add_argument('--vergleich', metavar='VORSCHAU')
    options = parser.parse_args()

    probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate', '-of', 'csv=p=0', options.video], capture_output=True, text=True)
    if not probe.stdout.strip():
        sys.exit(probe.stderr.strip() or f'{options.video} has no picture.')
    top, bottom = probe.stdout.strip().split('/')
    fps = int(top) / int(bottom)
    fields = read_fields(options.video)
    if len(fields) < 6:
        sys.exit('The video is too short.')
    jumps, cuts = find_jumps(fields, fps, options.start)
    found = [jump.text for jump in jumps] + find_flashes(fields, fps, options.start)
    if options.vergleich:
        found += find_differences(fields, read_fields(options.vergleich), fps, options.start)
    print('\n'.join(found) or 'Keine Sprünge, keine Blitze.' + (' Alles wie in der Vorschau.' if options.vergleich else ''))
    if options.ausschnitte and jumps:
        show_jumps(options.video, jumps, fps, options.ausschnitte)

    minutes = len(fields) / fps / 60
    calm = measure_calm(options.video)
    names = {'motion': 'Bewegung (Median)', 'p90': 'Bewegung (p90)', 'still': 'Stillstand in %', 'light': 'Helligkeit'}
    print(f'\nHarte Schnitte: {len(cuts)}, {len(cuts) / minutes:.1f} je Minute (höchstens 0.9)', *(clock(time) for time in cuts))
    for key, name in names.items():
        low, high = REFERENCE[key]
        print(f'{name}: {calm[key]:.2f}   #123: {low} bis {high}')
    sys.exit(1 if found else 0)


if __name__ == '__main__':
    main()
