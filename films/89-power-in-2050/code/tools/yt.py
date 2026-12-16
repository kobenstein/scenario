import os, json, urllib.request, urllib.parse
def token():
    d = urllib.parse.urlencode({'client_id': os.environ['YT_CLIENT_ID'], 'client_secret': os.environ['YT_CLIENT_SECRET'], 'refresh_token': os.environ['YT_REFRESH_TOKEN'], 'grant_type': 'refresh_token'}).encode()
    r = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', d))
    return r['access_token']
def get(url, tok):
    req = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + tok})
    return json.load(urllib.request.urlopen(req))
if __name__ == '__main__':
    t = token()
    ch = get('https://youtube.googleapis.com/youtube/v3/channels?part=id,snippet,contentDetails&mine=true', t)
    for it in ch['items']: print('CHANNEL', it['id'], it['snippet']['title'], it['contentDetails']['relatedPlaylists']['uploads'])
