import json, glob, re, subprocess, os, sys
os.makedirs('takes', exist_ok=True); U = {}
for f in sys.argv[1:]:
    for it in json.load(open(f)):
        d = json.loads(it['text']) if it['text'].lstrip().startswith('{') else {}
        for j in d.get('jobs', []):
            u = (j.get('result') or {}).get('audio', {}).get('url'); print('' if u else ('MISSING', j['index'], j['status']), end='')
            if u: U[f"t{j['index']:02d}"] = u
with open('fal_urls.txt', 'w') as o:
    for k in sorted(U): o.write(f'{k} {U[k]}\n')
print(len(U))
for k, u in U.items(): subprocess.check_call(['curl', '-sSf', '-o', f'takes/{k}.mp3', u])
