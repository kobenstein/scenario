#!/usr/bin/env python3
"""Film 89 upload to The Good Takeoff (skill good-takeoff-upload §1-2).
usage (from code/tools; env YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN; env PUBLISH (default 2026-12-24T16:00:00Z), PLACEHOLDER (video ids that may
hold the slot: V2 16.12. went up while V1 ZkOebuyimiY still held 2026-12-22T16:00:00Z), UPLOAD_LOG):
  upload89.py check                     channel id + is the slot PUBLISH (17:00 Wien) still free? (other films that day are listed)
  upload89.py upload MASTER DESC.txt    resumable upload in 32 MB parts, private + publishAt; prints the video id; log -> upload.log
  upload89.py thumb ID IMAGE            thumbnails/set
  upload89.py captions ID SRT           captions.insert (needs youtube.force-ssl; 403 with scope youtube only)
  upload89.py show ID                   status / snippet / fileDetails of the video
  upload89.py unschedule ID             V2 16.12.: take publishAt off (the video stays PRIVATE, nothing is deleted)
  upload89.py swap PLAYLIST OLD NEW     V2 16.12.: NEW takes OLD's place in the playlist (insert at OLD's position, then OLD's item is removed)
"""
import json, os, sys, time, urllib.request, urllib.error
from yt import token, get

CHANNEL = 'UCozIWUuVxpyDVkNUXaOqPFg'
PUBLISH = os.environ.get('PUBLISH', '2026-12-24T16:00:00Z')
DAY = PUBLISH[:10]
PLACEHOLDER = set(filter(None, os.environ.get('PLACEHOLDER', '').split(',')))
TITLE = 'Power in 2050 If We Get AI Right'
API = 'https://youtube.googleapis.com'
LOG = os.environ.get('UPLOAD_LOG', '/home/user/f89build/upload.log')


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
    taken = [r for r in rows if r[0].startswith(PUBLISH[:14]) and r[1] not in PLACEHOLDER]   # 2026-12-24T16: = 17:00 Wien
    if taken: log('SLOT', PUBLISH, 'TAKEN:', taken); sys.exit(2)
    log('SLOT', PUBLISH, 'free')


def meta(desc):
    return {'snippet': {'title': TITLE, 'description': desc, 'categoryId': '27', 'defaultLanguage': 'en', 'defaultAudioLanguage': 'en'},
            'status': {'privacyStatus': 'private', 'publishAt': PUBLISH, 'selfDeclaredMadeForKids': False, 'containsSyntheticMedia': True,
                       'embeddable': True, 'publicStatsViewable': True, 'license': 'youtube'}}


def upload(path, desc_path):
    size = os.stat(path).st_size            # follows symlinks (= stat -L)
    desc = open(desc_path, encoding='utf-8').read().rstrip('\n')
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
    t = token(); b = 'f89captionboundary'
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


def unschedule(vid):
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    st = get(API + '/youtube/v3/videos?part=status&id=' + vid, t)['items'][0]['status']
    if st['privacyStatus'] != 'private': sys.exit(f'STOP: {vid} is {st["privacyStatus"]}, not private')
    keep = {k: st[k] for k in ('license', 'embeddable', 'publicStatsViewable', 'selfDeclaredMadeForKids') if k in st}
    r = call(t, 'PUT', 'videos?part=status', {'id': vid, 'status': {'privacyStatus': 'private', 'containsSyntheticMedia': True, **keep}})
    log('unschedule', vid, 'publishAt was', st.get('publishAt'), '-> now', r['status'].get('publishAt'), r['status']['privacyStatus'])


def swap(pid, old, new):
    t = token()
    if not channel_ok(t): sys.exit('STOP: wrong channel')
    def items():
        out, page = [], ''
        while True:
            r = get(API + f'/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId={pid}' + ('&pageToken=' + page if page else ''), t)
            out += r['items']; page = r.get('nextPageToken')
            if not page: return out
    its = items(); o = [i for i in its if i['snippet']['resourceId']['videoId'] == old]; n = [i for i in its if i['snippet']['resourceId']['videoId'] == new]
    if not o: sys.exit(f'{old} is not in {pid}')
    pos = o[0]['snippet']['position']
    if not n:
        r = call(t, 'POST', 'playlistItems?part=snippet', {'snippet': {'playlistId': pid, 'position': pos, 'resourceId': {'kind': 'youtube#video', 'videoId': new}}})
        log('playlist', pid, 'inserted', new, 'at', r['snippet']['position'])
    call(t, 'DELETE', 'playlistItems?id=' + o[0]['id']); log('playlist', pid, 'removed', old, 'from', pos)
    for i in items(): print(' %2d  %s  %s' % (i['snippet']['position'], i['snippet']['resourceId']['videoId'], i['snippet']['title']))


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    {'check': lambda: check(), 'upload': lambda: upload(a[1], a[2]), 'thumb': lambda: thumb(a[1], a[2]), 'captions': lambda: captions(a[1], a[2]),
     'show': lambda: show(a[1]), 'unschedule': lambda: unschedule(a[1]), 'swap': lambda: swap(a[1], a[2], a[3])}[a[0]]()
