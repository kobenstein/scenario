#!/usr/bin/env python3
"""Film 110 · registry of the ElevenLabs v4 takes (fal 'elevenlabs/tts/eleven-v4'). fal_urls.txt: '<take id> <url> <sha8>' per line, sha8 = hash of the exact
TTS request (text incl. direction tag + voice settings). A take is reused only while its text is unchanged, so after a script change only the changed
paragraphs are voiced again, even when take ids shift.
  takes.py todo [n]          JSON requests for mcp__fal__submit_jobs (takes without a recorded url; batches of n <= 16, default 16)
  takes.py add t00=URL ...   record urls (for the take's current text)
  takes.py fetch WORK_DIR    download every take to WORK_DIR/dl/vo-<id>.mp3 (+ vo-<id>.sha); exit 1 if one is missing
  takes.py status            which takes have a url
Voice (REGELN 14.1, stimme/STANDARD-STIMME.md): voice akQnlreIUIoJxrTrosJj, stability 0.3, similarity_boost 0.75, seed 4301."""
import hashlib, json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); REG = os.path.join(HERE, 'fal_urls.txt')
ENDPOINT = 'elevenlabs/tts/eleven-v4'
VOICE = {'voice': 'akQnlreIUIoJxrTrosJj', 'stability': 0.3, 'similarity_boost': 0.75, 'seed': 4301, 'output_format': 'mp3_44100_192'}
SEG = [s for s in json.load(open(os.path.join(HERE, 'segments.json'))) if 'text' in s]
def req(s): return {'text': s['text'], **VOICE}
def sha(s): return hashlib.sha1(json.dumps(req(s), sort_keys=True).encode()).hexdigest()[:8]
def reg():
    r = {}
    if os.path.exists(REG):
        for l in open(REG):
            p = l.split()
            if len(p) >= 3: r[p[2]] = p[1]
    return r
cmd = sys.argv[1] if len(sys.argv) > 1 else 'status'
R = reg()
if cmd == 'todo':
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 16
    todo = [s for s in SEG if sha(s) not in R]
    for b in range(0, len(todo), n):
        print(json.dumps([{'index': b + k, 'endpoint_id': ENDPOINT, 'submission_key': f"f110-{s['id']}-{sha(s)}", 'input': req(s)} for k, s in enumerate(todo[b:b + n])], ensure_ascii=False))
    print(len(todo), 'takes to voice,', sum(len(s['text']) for s in todo), 'characters', file=sys.stderr)
elif cmd == 'add':
    by = {s['id']: s for s in SEG}
    with open(REG, 'a') as f:
        for a in sys.argv[2:]:
            i, u = a.split('=', 1); f.write(f'{i} {u} {sha(by[i])}\n')
    print('recorded', len(sys.argv) - 2)
elif cmd == 'fetch':
    W = sys.argv[2].rstrip('/'); os.makedirs(W + '/dl', exist_ok=True); miss = []
    for s in SEG:
        h = sha(s); f = f"{W}/dl/vo-{s['id']}.mp3"; hf = f"{W}/dl/vo-{s['id']}.sha"
        if os.path.exists(f) and os.path.exists(hf) and open(hf).read().strip() == h: continue
        if h not in R: miss.append(s['id']); continue
        subprocess.run(['curl', '-sS', '--fail', '-o', f, R[h]], check=True); open(hf, 'w').write(h)
        for j in (f"{W}/dl/vo-{s['id']}.json",):
            if os.path.exists(j): os.remove(j)   # word times belong to the old audio
    print('takes in', W + '/dl;', 'MISSING: ' + ' '.join(miss) if miss else 'none missing')
    sys.exit(1 if miss else 0)
else:
    for s in SEG: print(s['id'], sha(s), 'ok' if sha(s) in R else 'MISSING', len(s['text']))
