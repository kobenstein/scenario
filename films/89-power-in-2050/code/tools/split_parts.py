#!/usr/bin/env python3
"""Split the master into fal-uploadable parts (each <= 90 MB) and write a manifest.

  python3 split_parts.py MASTER OUTDIR [PART_MB=85]

Each part = a 32-byte ftyp box (so the CDN serves it as video/mp4) + the next PART_MB MiB of the master.
Reassembly: strip the first 32 bytes of every part, concatenate in order, compare sha256 with the manifest:
  for f in f89_master.part*.mp4; do tail -c +33 "$f"; done > f89_master.mp4 && sha256sum f89_master.mp4
"""
import hashlib, json, os, sys

FTYP = bytes.fromhex('00000020') + b'ftyp' + b'isom' + bytes.fromhex('00000200') + b'isom' + b'iso2' + b'avc1' + b'mp41'
assert len(FTYP) == 32

master, out = sys.argv[1], sys.argv[2]
part = int(float(sys.argv[3]) * 1024 * 1024) if len(sys.argv) > 3 else 85 * 1024 * 1024
os.makedirs(out, exist_ok=True)
base = os.path.splitext(os.path.basename(master))[0]
h_all = hashlib.sha256(); parts = []
with open(master, 'rb') as f:
    i = 0
    while True:
        chunk = f.read(part)
        if not chunk:
            break
        h_all.update(chunk)
        name = f'{base}.part{i:02d}.mp4'
        data = FTYP + chunk
        with open(os.path.join(out, name), 'wb') as g:
            g.write(data)
        parts.append({'name': name, 'bytes': len(data), 'payload_bytes': len(chunk), 'sha256': hashlib.sha256(data).hexdigest()})
        i += 1
man = {'master': os.path.basename(master), 'master_bytes': os.path.getsize(master), 'master_sha256': h_all.hexdigest(),
       'prefix_bytes': 32, 'parts': parts,
       'reassemble': 'for f in ' + base + '.part*.mp4; do tail -c +33 "$f"; done > ' + os.path.basename(master)}
assert sum(p['payload_bytes'] for p in parts) == man['master_bytes']
assert all(p['bytes'] <= 94371840 for p in parts)
json.dump(man, open(os.path.join(out, 'manifest.json'), 'w'), indent=1)
print(json.dumps({'master_bytes': man['master_bytes'], 'master_sha256': man['master_sha256'], 'parts': len(parts)}))
