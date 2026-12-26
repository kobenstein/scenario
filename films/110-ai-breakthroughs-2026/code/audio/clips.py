#!/usr/bin/env python3
"""Film 110, voice V4 · from clips.json (kept by hand) to everything the film needs of the interview clips:

  WORK_DIR/clips/<id>.wav     the original sound, 48 kHz stereo, cut to file_in … file_out, at the level of the narrator
  clip_cues.json              the subtitle lines of each clip with their start in seconds from the start of the slot (forced alignment)
  clips_cfg.json              speaker, role, year and src of each clip, the way bausatz/clips.mjs reads them

The recordings are private: make_clipdir.sh fetches them, nothing of them goes into this repository.
usage: clips.py WORK_DIR [CLIP_DIR]        run align.py first (the level of the narrator is measured on the takes)"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from pocketsphinx import Config, Decoder, get_model_path

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1])
SOURCE = Path(sys.argv[2]) if len(sys.argv) > 2 else WORK / 'clipsrc'
RATE = 48000
FADE = 0.012
SAY = {"i'd": 'AY D', 'riemann': 'R IY M AA N', 'pancreas': 'P AE NG K R IY AH S', 'gonna': 'G AA N AH', 'constantly': 'K AA N S T AH N T L IY', 'verification': 'V EH R AH F AH K EY SH AH N'}


def sound(path, rate, channels, *trim):
    command = ['ffmpeg', '-v', 'error', '-i', str(path), '-vn', *trim, '-f', 'f32le', '-ac', str(channels), '-ar', str(rate), '-']
    return np.frombuffer(subprocess.check_output(command), np.float32).reshape(-1, channels).copy()


def speech_level(x, rate):
    """dBFS of the 10-ms frames in which somebody speaks (not more than 25 dB below the loudest)"""
    hop = rate // 100
    mono = x.mean(axis=1)[:len(x) // hop * hop].reshape(-1, hop)
    level = 10 * np.log10(np.mean(mono ** 2, axis=1) + 1e-12)
    spoken = level > np.percentile(level, 95) - 25
    return float(10 * np.log10(np.mean(10 ** (level[spoken] / 10))))


def main():
    clips = json.loads((HERE / 'clips.json').read_text(encoding='utf-8'))['clips']
    takes = [s for s in json.loads((HERE / 'segments.json').read_text(encoding='utf-8')) if not s.get('clip')]
    narrator = float(np.median([speech_level(sound(WORK / 'dl' / f"vo-{take['id']}.mp3", 16000, 1), 16000) for take in takes[::4]]))
    (WORK / 'clips').mkdir(exist_ok=True)
    dictionary = get_model_path('en-us/cmudict-en-us.dict')
    known = {re.sub(r'\(\d+\)$', '', line.split(' ', 1)[0]) for line in open(dictionary, encoding='utf-8', errors='ignore')}
    decoder = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=dictionary, lm=None, loglevel='FATAL'))
    for word, phones in SAY.items():
        if word not in known:
            decoder.add_word(word, phones, False)

    cues, names = {}, {}
    for clip in clips:
        window = ['-ss', str(clip['file_in']), '-to', str(clip['file_out'])]
        source = SOURCE / clip['file']
        x = sound(source, RATE, 2, *window)
        gain = narrator - speech_level(x, RATE)
        x *= 10 ** (gain / 20)
        n = int(FADE * RATE)
        x[:n] *= np.linspace(0, 1, n)[:, None]
        x[-n:] *= np.linspace(1, 0, n)[:, None]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(WORK / 'clips' / f"{clip['id']}.wav")],
                       input=x.astype(np.float32).tobytes(), check=True)

        lines = [line.split() for line in clip['said']]
        raw = (np.clip(sound(source, 16000, 1, *window)[:, 0], -1, 1) * 32767).astype('<i2').tobytes() + bytes(8000)
        decoder.set_align_text(' '.join(word for line in lines for word in line))
        decoder.start_utt()
        decoder.process_raw(raw, full_utt=True)
        decoder.end_utt()
        heard = [(s.start_frame / 100, (s.end_frame + 1) / 100) for s in decoder.seg() if s.word[0] not in '<[+']
        if len(heard) != sum(map(len, lines)):
            sys.exit(f"{clip['id']}: {len(heard)} words found, {sum(map(len, lines))} expected")
        length = round(len(x) / RATE, 3)
        at, entry = 0, []
        for line, text in zip(lines, clip['cues']):
            entry.append([round(heard[at][0], 2), text])
            at += len(line)
        cues[clip['id']] = {'length': length, 'cues': entry, 'spoken_until': round(min(heard[-1][1], length), 2)}
        names[clip['id']] = {key: clip[key] for key in ('speaker', 'role', 'year', 'src')}
        print(f"{clip['id']} {length:6.3f} s  gain {gain:+5.1f} dB  " + ' | '.join(f'{t:.2f} {text}' for t, text in entry))
    (HERE / 'clip_cues.json').write_text(json.dumps(cues, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    (HERE / 'clips_cfg.json').write_text(json.dumps(names, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f"{len(clips)} clips, {sum(c['length'] for c in cues.values()):.1f} s, narrator at {narrator:.1f} dBFS")


if __name__ == '__main__':
    main()
