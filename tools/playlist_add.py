#!/usr/bin/env python3
"""Add a film to its series playlist on The Good Takeoff (idempotent).

Rule (Jakob 16.12.2026): every film of a series goes into the series playlist
right after the upload, also while it is still private or scheduled. A private
video in a public playlist stays hidden until it goes live.

Usage:
  python3 tools/playlist_add.py good2050 VIDEO_ID [VIDEO_ID ...]   # add (skips if already in)
  python3 tools/playlist_add.py good2050                           # list the playlist

Auth: OAuth from YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (scope youtube),
calls go to youtube.googleapis.com (www.googleapis.com is rewritten by the proxy).
Quota: 50 units per insert, 1 per list page.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

CHANNEL = "UCozIWUuVxpyDVkNUXaOqPFg"
PLAYLISTS = {
    # key: (playlist id, title)
    "good2050": ("PLS4hCFUKC7Sw", "The Good 2050: If We Get AI Right"),
}
API = "https://youtube.googleapis.com/youtube/v3/"


def token():
    data = urllib.parse.urlencode(dict(
        client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
        refresh_token=os.environ["YT_REFRESH_TOKEN"], grant_type="refresh_token")).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", data))["access_token"]


def call(tok, method, path, body=None, **params):
    url = API + path + "?" + urllib.parse.urlencode(params)
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={
        "Authorization": "Bearer " + tok, "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req))


def items(tok, pid):
    out, page = [], None
    while True:
        params = dict(part="snippet", playlistId=pid, maxResults=50)
        if page:
            params["pageToken"] = page
        d = call(tok, "GET", "playlistItems", **params)
        out += d.get("items", [])
        page = d.get("nextPageToken")
        if not page:
            return out


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in PLAYLISTS:
        sys.exit("usage: playlist_add.py {%s} [VIDEO_ID ...]" % "|".join(PLAYLISTS))
    pid, title = PLAYLISTS[sys.argv[1]]
    tok = token()
    mine = call(tok, "GET", "channels", part="id", mine="true")["items"][0]["id"]
    if mine != CHANNEL:
        sys.exit("wrong channel token: %s (expected %s)" % (mine, CHANNEL))
    have = {i["snippet"]["resourceId"]["videoId"] for i in items(tok, pid)}
    for vid in sys.argv[2:]:
        if vid in have:
            print("already in:", vid)
            continue
        r = call(tok, "POST", "playlistItems", part="snippet", body={"snippet": {
            "playlistId": pid, "resourceId": {"kind": "youtube#video", "videoId": vid}}})
        print("added:", vid, "at position", r["snippet"]["position"])
    print("\n%s (https://www.youtube.com/playlist?list=%s)" % (title, pid))
    for i in items(tok, pid):
        s = i["snippet"]
        print(" %2d  %s  %s" % (s["position"], s["resourceId"]["videoId"], s["title"]))


if __name__ == "__main__":
    main()
