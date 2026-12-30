#!/usr/bin/env python3
"""Titel eines veröffentlichten Films ändern und nachlesen.

    python3 tools/titel_aendern.py VIDEO_ID "alter Titel" "neuer Titel"

Bricht ab, wenn der alte Titel nicht stimmt oder das Video nicht zu The Good Takeoff gehört.
Beschreibung, Tags und Kategorie bleiben. Läuft noch ein Test & Compare, beendet der Wechsel ihn.
Braucht YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN.
"""
import os,json,sys,time,urllib.request,urllib.parse
vid,alt,neu=sys.argv[1:4]
d=urllib.parse.urlencode(dict(client_id=os.environ['YT_CLIENT_ID'],client_secret=os.environ['YT_CLIENT_SECRET'],refresh_token=os.environ['YT_REFRESH_TOKEN'],grant_type='refresh_token')).encode()
H={'Authorization':'Bearer '+json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',d))['access_token'],'Content-Type':'application/json'}
B='https://youtube.googleapis.com/youtube/v3/videos?part=snippet'
get=lambda:json.load(urllib.request.urlopen(urllib.request.Request(B+'&id='+vid,headers=H)))['items'][0]['snippet']
s=get(); assert s['channelId']=='UCozIWUuVxpyDVkNUXaOqPFg'; assert s['title']==alt,s['title']
n={k:s[k] for k in('description','tags','categoryId','defaultLanguage','defaultAudioLanguage') if k in s}; n['title']=neu
urllib.request.urlopen(urllib.request.Request(B,json.dumps({'id':vid,'snippet':n}).encode(),H,method='PUT')).read()
time.sleep(20)
for _ in range(6):
    x=get(); print(x['title'],x['description']==s['description'],x.get('tags')==s.get('tags'),x['categoryId']==s['categoryId']); time.sleep(2)
