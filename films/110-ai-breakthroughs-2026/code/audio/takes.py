#!/usr/bin/env python3
"""Film 110, voice V4 · register of the ElevenLabs v4 takes (fal, elevenlabs/tts/eleven-v4). One line per take in fal_urls.txt: '<id> <url> <key>'.
The key is a hash of the whole request (text with direction tag, voice, settings). After a change of the script only the changed takes are missing, even if the ids moved.

  takes.py todo [n]           JSON lists for mcp__fal__submit_jobs, n requests each (at most 16), only takes without a recording
  takes.py add t00=URL …      write addresses down (for the text the take has now)
  takes.py fetch WORK_DIR     load every take to WORK_DIR/dl/vo-<id>.mp3, exit 1 if one is missing

Voice: stimme/STANDARD-STIMME.md in the project folder, REGELN 14.1."""
import hashlib
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REGISTER = HERE / 'fal_urls.txt'
ENDPOINT = 'elevenlabs/tts/eleven-v4'
VOICE = {'voice': 'akQnlreIUIoJxrTrosJj', 'stability': 0.3, 'similarity_boost': 0.75, 'seed': 4301, 'output_format': 'mp3_44100_192'}
TAKES = [segment for segment in json.loads((HERE / 'segments.json').read_text(encoding='utf-8')) if not segment.get('clip')]


def request(take):
    return {'text': take['text'], **VOICE, **({'seed': take['seed']} if 'seed' in take else {})}


def key(take):
    return hashlib.sha1(json.dumps(request(take), sort_keys=True).encode()).hexdigest()[:8]


def recorded():
    lines = REGISTER.read_text().splitlines() if REGISTER.exists() else []
    return {line.split()[2]: line.split()[1] for line in lines if len(line.split()) == 3}


def main():
    command, *rest = sys.argv[1:] or ['todo']
    known = recorded()
    if command == 'todo':
        size = int(rest[0]) if rest else 16
        todo = [take for take in TAKES if key(take) not in known]
        for first in range(0, len(todo), size):
            print(json.dumps([{'index': first + i, 'endpoint_id': ENDPOINT, 'submission_key': f"f110v4-{take['id']}-{key(take)}", 'input': request(take)}
                              for i, take in enumerate(todo[first:first + size])], ensure_ascii=False))
        print(len(todo), 'takes to record,', sum(len(take['text']) for take in todo), 'characters', file=sys.stderr)
    elif command == 'add':
        by_id = {take['id']: take for take in TAKES}
        with REGISTER.open('a') as register:
            for pair in rest:
                name, url = pair.split('=', 1)
                register.write(f'{name} {url} {key(by_id[name])}\n')
        print('noted', len(rest))
    elif command == 'fetch':
        folder = Path(rest[0]) / 'dl'
        folder.mkdir(parents=True, exist_ok=True)
        missing = []
        for take in TAKES:
            sound, mark = folder / f"vo-{take['id']}.mp3", folder / f"vo-{take['id']}.key"
            if sound.exists() and mark.exists() and mark.read_text() == key(take):
                continue
            if key(take) not in known:
                missing.append(take['id'])
                continue
            subprocess.run(['curl', '-sS', '--fail', '-o', str(sound), known[key(take)]], check=True)
            mark.write_text(key(take))
            (folder / f"vo-{take['id']}.json").unlink(missing_ok=True)  # the word times belong to the old sound
        print('takes in', folder, '·', 'MISSING: ' + ' '.join(missing) if missing else 'none missing')
        sys.exit(1 if missing else 0)


if __name__ == '__main__':
    main()
