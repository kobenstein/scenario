#!/usr/bin/env python3
"""Upload of film 110 to The Good Takeoff (skill good-takeoff-upload, sections 1 and 2). Taken over from films/111-2027/code/tools/upload111.py.
Usage from code/tools, with YT_CLIENT_ID, YT_CLIENT_SECRET and YT_REFRESH_TOKEN in the environment (PUBLISH and UPLOAD_LOG are optional):
  upload110.py check                    channel id, and is the slot PUBLISH (17:00 in Vienna) still free?
  upload110.py upload MASTER            resumable upload in 32 MB parts, private with publishAt; prints the video id
  upload110.py thumb ID IMAGE           thumbnails/set
  upload110.py captions ID SRT          captions.insert (a token without the captions right answers 403, then the file goes in by hand in Studio)
  upload110.py show ID                  status, snippet and file details of the video
  upload110.py add PLAYLIST ID          puts the video at the end of the playlist, never twice
  upload110.py retire PLAYLIST ID       a version that was replaced: stays private, loses its date and its place in the playlist, "(OLD VERSION)" in the title. Deletes nothing
"""
import json, os, sys, time, urllib.request, urllib.error
from yt import token, get

CHANNEL = 'UCozIWUuVxpyDVkNUXaOqPFg'
PUBLISH = os.environ.get('PUBLISH', '2026-12-29T16:00:00Z')
DAY = PUBLISH[:10]
PLACEHOLDER = set(filter(None, os.environ.get('PLACEHOLDER', '').split(',')))
TITLE = 'The 30 Biggest AI Breakthroughs of 2026'
PACK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'verpackung')
API = 'https://youtube.googleapis.com'
LOG = os.environ.get('UPLOAD_LOG', '/tmp/f110/final/upload.log')


def log(*a):
    line = time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()) + ' ' + ' '.join(str(x) for x in a)
    print(line); open(LOG, 'a').write(line + '\n')


def channel_ok(t):
    ch = get(API + '/youtube/v3/channels?part=id&mine=true', t)['items'][0]['id']
    log('channel', ch, 'OK' if ch == CHANNEL else 'WRONG')
    return ch == CHANNEL


def scheduled(t):
    ids, page = [], ''
    while True:
        r = get(API + '/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId=UU' + CHANNEL[2:] + ('&pageToken=' + page if page else ''), t)
        ids += [i['contentDetails']['videoId'] for i in r['items']]
        page = r.get('nextPageToken')
        if not page: break
    rows = []
    for k in range(0, len(ids), 50):
        r = get(API + '/youtube/v3/videos?part=status,snippet&id=' + ','.join(ids[k:k + 50]), t)
        for v in r['items']:
            if v['status'].get('publishAt'): rows.append((v['status']['publishAt'], v['id'], v['snippet']['title']))
    return sorted(rows)


def check():
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    rows = scheduled(t)
    for r in rows: print(' ', *r)
    day = [r for r in rows if r[0].startswith(DAY)]
    if day: log('INFO other films on', DAY, day)
    taken = [r for r in rows if r[0].startswith(PUBLISH[:14]) and r[1] not in PLACEHOLDER]   # the same hour = 17:00 in Vienna
    if taken: log('SLOT', PUBLISH, 'TAKEN:', taken); sys.exit(2)
    log('SLOT', PUBLISH, 'free')


def meta(desc):
    return {'snippet': {'title': TITLE, 'description': desc, 'tags': json.load(open(os.path.join(PACK, 'tags.json'), encoding='utf-8')), 'categoryId': '27', 'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'},
            'status': {'privacyStatus': 'private', 'publishAt': PUBLISH, 'selfDeclaredMadeForKids': False, 'containsSyntheticMedia': True,
                       'embeddable': True, 'publicStatsViewable': True, 'license': 'youtube'}}


def upload(path):
    size = os.stat(path).st_size            # follows symlinks (= stat -L)
    desc = open(os.path.join(PACK, 'beschreibung.txt'), encoding='utf-8').read().rstrip('\n')
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    rows = scheduled(t); taken = [r for r in rows if r[0].startswith(PUBLISH[:14]) and r[1] not in PLACEHOLDER]
    if taken: log('SLOT', PUBLISH, 'TAKEN, no upload:', taken); sys.exit(2)
    log('SLOT', PUBLISH, 'free; other films on', DAY, [r for r in rows if r[0].startswith(DAY)])
    log('upload', path, size, 'bytes', 'publishAt', PUBLISH)
    req = urllib.request.Request(API + '/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', data=json.dumps(meta(desc)).encode(), method='POST',
                                 headers={'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json; charset=UTF-8',
                                          'X-Upload-Content-Length': str(size), 'X-Upload-Content-Type': 'video/mp4'})
    loc = urllib.request.urlopen(req).headers['Location']
    CH, off, tries = 32 * 1024 * 1024, 0, 0
    with open(path, 'rb') as f:
        while True:
            f.seek(off); chunk = f.read(CH); end = off + len(chunk) - 1
            req = urllib.request.Request(loc, data=chunk, method='PUT', headers={'Authorization': 'Bearer ' + t, 'Content-Length': str(len(chunk)),
                                                                              'Content-Range': f'bytes {off}-{end}/{size}'})
            try:
                body = json.load(urllib.request.urlopen(req, timeout=600))
                log('done', body['id'], 'sent', end + 1, 'of', size, 'bytes', 'OK' if end + 1 == size else 'MISMATCH')
                print(json.dumps(body.get('status', {}))); return body['id']
            except urllib.error.HTTPError as e:
                if e.code == 308:
                    rng = e.headers.get('Range'); off = int(rng.split('-')[1]) + 1 if rng else 0; tries = 0
                    print(f'  {off / size * 100:5.1f} %', flush=True); continue
                if e.code in (500, 502, 503, 504) and tries < 5: tries += 1
                else: log('ERROR', e.code, e.read()[:500]); raise
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                if tries >= 5: raise
                tries += 1; log('retry', tries, repr(e)[:200])
            time.sleep(2 ** tries)   # ask where the server stands, then go on from there
            q = urllib.request.Request(loc, data=b'', method='PUT', headers={'Authorization': 'Bearer ' + t, 'Content-Length': '0', 'Content-Range': f'bytes */{size}'})
            try: json.load(urllib.request.urlopen(q)); log('already complete'); return None
            except urllib.error.HTTPError as e:
                if e.code != 308: raise
                rng = e.headers.get('Range'); off = int(rng.split('-')[1]) + 1 if rng else 0


def thumb(vid, img):
    t = token(); data = open(img, 'rb').read()
    ct = 'image/png' if img.endswith('.png') else 'image/jpeg'
    req = urllib.request.Request(API + '/upload/youtube/v3/thumbnails/set?videoId=' + vid, data=data, method='POST', headers={'Authorization': 'Bearer ' + t, 'Content-Type': ct})
    r = json.load(urllib.request.urlopen(req)); log('thumbnail', vid, os.path.basename(img), len(data), 'bytes', list(r.get('items', [{}])[0].keys()))


def captions(vid, srt):
    t = token(); b = 'f110captionboundary'
    m = json.dumps({'snippet': {'videoId': vid, 'language': 'en', 'name': 'English', 'isDraft': False}})
    body = (f'--{b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{m}\r\n--{b}\r\nContent-Type: application/octet-stream\r\n\r\n').encode() + open(srt, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    req = urllib.request.Request(API + '/upload/youtube/v3/captions?uploadType=multipart&part=snippet', data=body, method='POST',
                                 headers={'Authorization': 'Bearer ' + t, 'Content-Type': f'multipart/related; boundary={b}'})
    try: r = json.load(urllib.request.urlopen(req)); log('captions', vid, r.get('id'))
    except urllib.error.HTTPError as e: log('captions FAILED', e.code, e.read()[:300])


def show(vid):
    t = token(); r = get(API + '/youtube/v3/videos?part=status,snippet,fileDetails,processingDetails,contentDetails&id=' + vid, t)
    for v in r['items']:
        print(json.dumps({'status': v['status'], 'title': v['snippet']['title'], 'cat': v['snippet'].get('categoryId'), 'lang': v['snippet'].get('defaultLanguage'),
                          'audio': v['snippet'].get('defaultAudioLanguage'), 'desc_len': len(v['snippet'].get('description', '')),
                          'duration': v['contentDetails'].get('duration'), 'file': v.get('fileDetails', {}), 'processing': v.get('processingDetails', {})}, indent=1))


def call(t, method, path, body=None):
    req = urllib.request.Request(API + '/youtube/v3/' + path, data=json.dumps(body).encode() if body is not None else None, method=method,
                                 headers={'Authorization': 'Bearer ' + t, 'Content-Type': 'application/json'})
    raw = urllib.request.urlopen(req).read()
    return json.loads(raw) if raw else {}


def add(pid, vid):
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    def items():
        out, page = [], ''
        while True:
            r = get(API + f'/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId={pid}' + ('&pageToken=' + page if page else ''), t)
            out += r['items']; page = r.get('nextPageToken')
            if not page: return out
    if any(i['snippet']['resourceId']['videoId'] == vid for i in items()): log('playlist', pid, 'already holds', vid); return
    r = call(t, 'POST', 'playlistItems?part=snippet', {'snippet': {'playlistId': pid, 'resourceId': {'kind': 'youtube#video', 'videoId': vid}}})
    log('playlist', pid, 'inserted', vid, 'at', r['snippet']['position'])


def retire(pid, vid):
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    v = get(API + '/youtube/v3/videos?part=status,snippet&id=' + vid, t)['items'][0]
    if v['status']['privacyStatus'] != 'private': sys.exit('STOP: it is not private')
    status = {k: v['status'][k] for k in ('embeddable', 'publicStatsViewable', 'license', 'selfDeclaredMadeForKids', 'containsSyntheticMedia') if k in v['status']}
    snippet = {k: v['snippet'][k] for k in ('description', 'tags', 'categoryId', 'defaultLanguage', 'defaultAudioLanguage') if k in v['snippet']}
    mark = ' (OLD VERSION)'
    call(t, 'PUT', 'videos?part=status,snippet', {'id': vid, 'status': {**status, 'privacyStatus': 'private'}, 'snippet': {**snippet, 'title': v['snippet']['title'].removesuffix(mark) + mark}})
    for i in get(API + f'/youtube/v3/playlistItems?part=id&playlistId={pid}&videoId={vid}', t)['items']: call(t, 'DELETE', 'playlistItems?id=' + i['id'])
    s = get(API + '/youtube/v3/videos?part=status,snippet&id=' + vid, t)['items'][0]
    log('retired', vid, s['snippet']['title'], s['status']['privacyStatus'], 'publishAt', s['status'].get('publishAt'))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    {'check': lambda: check(), 'upload': lambda: upload(a[1]), 'thumb': lambda: thumb(a[1], a[2]), 'captions': lambda: captions(a[1], a[2]),
     'show': lambda: show(a[1]), 'add': lambda: add(a[1], a[2]), 'retire': lambda: retire(a[1], a[2])}[a[0]]()
