#!/usr/bin/env python3
"""Film 126 · raw clip excerpts -> cut clips <clips_dir>/<id>.mp4 (picture and sound, pauses taken out) + clips_cfg.json for clips_wav.py.
SEG: file seconds in <raw_dir>. 'voice': sound comes from the isolated voice (original had background music), same time base as the raw file, 'lag' s later.
usage: cut_clips.py <raw_dir> <iso_dir> <clips_dir>"""
import json, os, subprocess, sys
RAW, ISO, OUT = (p.rstrip('/') for p in sys.argv[1:4])
SEG = {
 'C5': {'file': 'C5.mp4', 'seg': [(9.62, 15.45)]},
 'C4': {'file': 'C4.mp4', 'seg': [(22.50, 29.05)]},
 'C7': {'file': 'C7.mp4', 'seg': [(5.85, 19.35)]},
 'C10': {'file': 'C10.mp4', 'seg': [(5.95, 14.25)]},
 'C3': {'file': 'C3.mp4', 'seg': [(8.75, 14.55), (15.32, 21.40), (22.72, 24.70)]},
 'C2': {'file': 'C2.mp4', 'seg': [(15.55, 23.50)], 'voice': 'C2_iso.mp3', 'lag': .025},
 'C8': {'file': 'C8b.mp4', 'seg': [(3.98, 9.86), (11.30, 15.40)]},
 'C1': {'file': 'C1.mp4', 'seg': [(12.90, 22.20)], 'voice': 'C1_iso.mp3', 'lag': .028},
}
FADE = .02
os.makedirs(OUT, exist_ok=True); cfg = {}
for cid, c in SEG.items():
    inp = ['-i', f"{RAW}/{c['file']}"] + (['-i', f"{ISO}/{c['voice']}"] if c.get('voice') else [])
    ai, lag = (1, c['lag']) if c.get('voice') else (0, 0)
    f = ''
    for i, (a, b) in enumerate(c['seg']):
        d = b - a
        f += f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];[{ai}:a]atrim={a + lag}:{b + lag},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,afade=t=in:d={FADE},afade=t=out:st={d - FADE:.3f}:d={FADE}[a{i}];'
    n = len(c['seg']); f += ''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[v][a]'
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', f, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'pcm_s16le', '-f', 'mov', f'{OUT}/{cid}.mp4'])
    dur = round(sum(b - a for a, b in c['seg']), 3); cfg[cid] = {'file': f'{cid}.mp4', 'in': 0, 'out': dur, 'raw': c['file'], 'seg': c['seg'], 'voice_isolated': bool(c.get('voice'))}
    print(cid, dur)
json.dump(cfg, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'clips_cfg.json'), 'w'), indent=1)
