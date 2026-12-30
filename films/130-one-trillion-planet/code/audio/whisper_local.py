#!/usr/bin/env python3
"""Film 117 · local Whisper pass over the takes (faster-whisper medium.en, CPU int8), same output format as the
fal-ai/wizper pass: {"t00": "<transcript>", ...}. Second recogniser next to wizper; whisper_check.py reads either.

usage: python3 whisper_local.py <dl_dir> <out.json> [take ...]     (pip install faster-whisper; ~0.7x real time on 4 cores)
Existing entries in out.json are kept unless the take is named on the command line (retakes).
"""
import json, os, subprocess, sys, glob
import numpy as np
from faster_whisper import WhisperModel


def load(f):
    b = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'])
    return np.frombuffer(b, np.float32)


def main():
    dl, out = sys.argv[1], sys.argv[2]
    only = sys.argv[3:]
    res = json.load(open(out)) if os.path.exists(out) else {}
    m = WhisperModel('medium.en', device='cpu', compute_type='int8')
    for f in sorted(glob.glob(os.path.join(dl, 'vo-t*.mp3'))):
        tid = os.path.basename(f)[3:-4]
        if (only and tid not in only) or (not only and tid in res):
            continue
        segs, _ = m.transcribe(load(f), language='en', beam_size=5, condition_on_previous_text=False)
        res[tid] = ' '.join(s.text.strip() for s in segs)
        json.dump(res, open(out, 'w'), indent=1, sort_keys=True)
        print(tid, res[tid][:70], flush=True)


if __name__ == '__main__':
    main()
