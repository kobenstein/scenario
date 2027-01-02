#!/usr/bin/env python3
"""Film 126 · dubbed voice: what does a speech recogniser understand, and when is each word said?

  hear.py <work_dir> <lang> [take | take:seconds ...]      writes <work_dir>/<lang>/asr-<take>.json  [[word, start, end, probability], ...]

take:seconds hears only the rest from there again and keeps what was understood before it. For the rare take where the recogniser loses the end.

Runs offline with faster-whisper "small" (about a quarter of the sound's length on four cores). The sound is decoded with ffmpeg and handed over as an array, because the
library's own file reader does not work with the installed PyAV."""
import json
import subprocess
import sys
import time
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

work, lang = Path(sys.argv[1]), sys.argv[2]
takes = [t['id'] for t in json.loads((work / lang / 'takes.json').read_text())]
model = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=2)
for name in sys.argv[3:] or takes:
    t0 = time.time()
    take, _, since = name.partition(':')
    since = float(since or 0)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(work / lang / f'vo-{take}.mp3'), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout
    found, _ = model.transcribe(np.frombuffer(raw, np.float32)[int(since * 16000):], language=lang, word_timestamps=True, beam_size=5, condition_on_previous_text=False)
    words = [[w.word.strip(), round(float(w.start) + since, 3), round(float(w.end) + since, 3), round(float(w.probability), 3)] for s in found for w in s.words]
    target = work / lang / f'asr-{take}.json'
    if since:
        words = [w for w in json.loads(target.read_text()) if w[1] < since] + words
    target.write_text(json.dumps(words, ensure_ascii=False))
    print(f'{lang} {take} {len(words)} words, {time.time() - t0:.0f} s', flush=True)
