#!/usr/bin/env python3
"""Lays pictures of a rendered preview side by side, with their time in the film.

  python3 bausatz/streifen.py preview.mp4 bogen.jpg --start 61                        one picture every half second (--every 1 for fewer)
  python3 bausatz/streifen.py preview.mp4 streifen.jpg --start 61 --from 72 --to 73.5     every single picture between 72.0 and 73.5

--start = second of the film at which the preview begins. More than 160 pictures go on several sheets: bogen-1.jpg, bogen-2.jpg …
The second form is for passages: something large that is wrong for only two or three pictures is found by no other tool. Needs ffmpeg and Pillow.
"""
import argparse
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

SHEET = 1920  # px across
MOST = 160  # pictures on one sheet


def probe(video):
    """Pictures per second and length in pictures"""
    done = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=r_frame_rate,nb_read_packets', '-of', 'csv=p=0', video], capture_output=True, text=True)
    if not done.stdout.strip():
        sys.exit(done.stderr.strip() or f'{video} has no picture.')
    rate, count = done.stdout.strip().split(',')[:2]
    top, bottom = rate.split('/')
    return int(top) / int(bottom), int(count)


def choose(count, fps, start, every=0.5, begin=None, end=None):
    """Numbers of the pictures to show"""
    first = 0 if begin is None else max(0, round((begin - start) * fps))
    last = count - 1 if end is None else min(count - 1, round((end - start) * fps))
    step = 1 if begin is not None or end is not None else max(1, round(every * fps))
    return range(first, last + 1, step)


def read(video, numbers, fps, wide, high):
    """The chosen pictures, one after the other"""
    wanted = f"select='between(n,{numbers[0]},{numbers[-1]})*not(mod(n-{numbers[0]},{numbers.step}))',scale={wide}:{high}"
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vf', wanted, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True)
    if raw.returncode:
        sys.exit(raw.stderr.decode()[-600:])
    size = wide * high * 3
    return [Image.frombytes('RGB', (wide, high), raw.stdout[i:i + size]) for i in range(0, len(raw.stdout), size)]


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('video')
    parser.add_argument('out')
    parser.add_argument('--start', type=float, default=0)
    parser.add_argument('--every', type=float, default=0.5)
    parser.add_argument('--from', dest='begin', type=float)
    parser.add_argument('--to', dest='end', type=float)
    parser.add_argument('--cols', type=int)
    options = parser.parse_args()

    fps, count = probe(options.video)
    numbers = choose(count, fps, options.start, options.every, options.begin, options.end)
    if not numbers:
        sys.exit(f'The preview runs from {options.start:.2f} to {options.start + count / fps:.2f}.')
    cols = options.cols or (6 if len(numbers) <= 48 else 8)
    wide = SHEET // cols // 2 * 2
    high = wide * 9 // 32 * 2
    pictures = read(options.video, numbers, fps, wide, high)
    font = ImageFont.load_default(size=15)
    out = Path(options.out)
    for page in range(0, len(pictures), MOST):
        part = pictures[page:page + MOST]
        sheet = Image.new('RGB', (wide * cols, high * -(-len(part) // cols)))
        draw = ImageDraw.Draw(sheet)
        for i, picture in enumerate(part):
            x, y = i % cols * wide, i // cols * high
            sheet.paste(picture, (x, y))
            draw.rectangle([x, y, x + 58, y + 19], fill='black')
            draw.text((x + 4, y + 1), f'{options.start + numbers[page + i] / fps:.2f}', fill='#ffeb50', font=font)
        name = out if len(pictures) <= MOST else out.with_stem(f'{out.stem}-{page // MOST + 1}')
        sheet.save(name, quality=88)
        print(f'{name}: {len(part)} Bilder')


if __name__ == '__main__':
    main()
