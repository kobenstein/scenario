#!/usr/bin/env python3
"""Film 97 · which takes still need a render after a script edit. segments.json key -> <dl>/vo-<key>.mp3.
A key listed in fal_urls.txt but not on disk is downloaded. A key without any url is MISSING: printed as a ready fal submit_jobs request
(elevenlabs/tts/eleven-v4, voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity_boost 0.75, seed 4301, mp3_44100_192). After rendering: append
'<key> <url>' to fal_urls.txt, run wizper on the new take and add '<key>: <text>' to whisper.json (check_whisper.py), then rerun.sh.
Exit 1 while anything is missing. usage: render_missing.py <audio_dir> <dl_dir>"""
import json, os, subprocess, sys
A, DL = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')
URL = dict(l.split()[:2] for l in open(f'{A}/fal_urls.txt') if l.strip())
miss = []
for s in json.load(open(f'{A}/segments.json')):
    if not s.get('key'): continue
    f = f"{DL}/vo-{s['key']}.mp3"
    if os.path.exists(f) and os.path.getsize(f) > 0: continue
    if s['key'] in URL: subprocess.check_call(['curl', '-sSfL', '-o', f, URL[s['key']]]); print('downloaded', s['id'], s['key']); continue
    miss.append(s)
for s in miss:
    print('MISSING', s['id'], s['key'], json.dumps({'endpoint_id': 'elevenlabs/tts/eleven-v4', 'input': {'text': s.get('tts', s['text']), 'voice': 'akQnlreIUIoJxrTrosJj', 'stability': 0.3,
          'similarity_boost': 0.75, 'seed': 4301, 'output_format': 'mp3_44100_192'}}, ensure_ascii=False))
print(len(miss), 'takes missing')
sys.exit(1 if miss else 0)
