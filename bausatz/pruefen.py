#!/usr/bin/env python3
"""Checks a rendered film or preview for what only shows in motion.

  python3 bausatz/pruefen.py preview.mp4 [--start 163.2]      --start = second of the film at which the preview begins

  SPRUNG   something jumps for a single frame inside a picture: a hand, a word, a whole layer. (Transitions: pruefen.mjs)
  BLITZ    a large area flashes 3 times or more in one second. Danger for people with epilepsy, WCAG 2.3.1 allows 3
  Ruhe     hard cuts per minute, amount of motion, share of standstill, brightness, next to the values of film #123

Needs ffmpeg and numpy. Ends with code 1 if there are jumps or flashes. A light or a number that switches in one frame counts as a jump too: give it 3 frames.
"""
import argparse
import re
import statistics
import subprocess
import sys

import numpy as np

WIDE, HIGH = 64, 36  # one field = 30 x 30 px of a 1080p picture
FLASH = 0.05  # change of the relative luminance (0..1) of a large area
FLASH_AREAS = 10  # of 49 overlapping areas
REFERENCE = {'motion': (0.8, 1.8), 'p90': (4, 8), 'still': (0.3, 2.7), 'light': (79, 90)}  # film #123, 24.12.2026


def ffmpeg(video, filters, *output):
    done = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-an', '-vf', filters, *output], capture_output=True)
    if done.returncode:
        sys.exit(done.stderr.decode()[-600:])
    return done.stdout


def clock(seconds):
    return f'{int(seconds // 60)}:{seconds % 60:05.2f}'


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
            x, y = (where % WIDE).mean() * 30 + 15, (where // WIDE).mean() * 30 + 15
            found.append(f'SPRUNG   {clock(start + (i + 1) / fps)}  {len(where)} Felder um x {x:.0f} y {y:.0f}, bis {change[i][where].max()} von 255')
    return found, cuts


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
    found = jumps + find_flashes(fields, fps, options.start)
    print('\n'.join(found) or 'Keine Sprünge, keine Blitze.')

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
