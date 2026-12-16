#!/usr/bin/env python3
"""Check that every PUBLIC long film on The Good Takeoff has the course comment on top.

Rule (Jakob 27.11. and 16.12.2026): every public long film has a comment by
@thegoodtakeoff with the film-course waitlist link, pinned on top. The voice-over
says "The waitlist is in the pinned comment", so a missing pin is a broken promise
and costs waitlist sign-ups. On 16.12.2026, 17 films had no comment at all for up to
18 days (re-uploads lost the pin, release-day pin steps were skipped).

The API does not expose "pinned". A channel comment in first place of the
relevance order is treated as pinned; that matched every pinned film on 16.12.

Usage:
  python3 tools/check_pins.py          # report, exit 1 if a public long film is missing the pin
  python3 tools/check_pins.py --json   # same, machine-readable list of missing videos

Video list: OAuth (YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN) via youtube.googleapis.com.
Comments: the upload token has no comment scope (403), so comments are read publicly from
www.googleapis.com/youtube/v3 with the key in YT_API_KEY, or without a key where the
session proxy adds one.

Posting and pinning only work in YouTube Studio / on the watch page (Chrome on a Mac).
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request

CHANNEL = "UCozIWUuVxpyDVkNUXaOqPFg"
UPLOADS = "UU" + CHANNEL[2:]
COURSE_LINK = "aistronauts.at/film-course"
COMMENT_TEXT = "Want to learn how to make films like this? Join the waitlist: https://aistronauts.at/film-course"
MIN_SECONDS = 181  # long films only (Shorts and teasers are shorter)


def token():
    data = urllib.parse.urlencode(dict(
        client_id=os.environ["YT_CLIENT_ID"], client_secret=os.environ["YT_CLIENT_SECRET"],
        refresh_token=os.environ["YT_REFRESH_TOKEN"], grant_type="refresh_token")).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", data))["access_token"]


def oauth_get(tok, path, **params):
    url = "https://youtube.googleapis.com/youtube/v3/" + path + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + tok})
    return json.load(urllib.request.urlopen(req))


def public_get(path, **params):
    if os.environ.get("YT_API_KEY"):
        params["key"] = os.environ["YT_API_KEY"]
    url = "https://www.googleapis.com/youtube/v3/" + path + "?" + urllib.parse.urlencode(params)
    return json.load(urllib.request.urlopen(url))


def seconds(iso):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso)
    h, mi, s = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + s


def public_long_films(tok):
    ids, page = [], None
    while True:
        params = dict(part="contentDetails", playlistId=UPLOADS, maxResults=50)
        if page:
            params["pageToken"] = page
        d = oauth_get(tok, "playlistItems", **params)
        ids += [i["contentDetails"]["videoId"] for i in d["items"]]
        page = d.get("nextPageToken")
        if not page:
            break
    films = []
    for k in range(0, len(ids), 50):
        d = oauth_get(tok, "videos", part="snippet,status,contentDetails,statistics", id=",".join(ids[k:k + 50]))
        for v in d["items"]:
            if v["status"]["privacyStatus"] == "public" and seconds(v["contentDetails"]["duration"]) >= MIN_SECONDS:
                films.append(v)
    return films


def pin_state(video_id):
    """'ok' = course comment on top, 'not_top' = exists but not first, 'missing' = none."""
    d = public_get("commentThreads", part="snippet", videoId=video_id, maxResults=100, order="relevance")
    state = "missing"
    for i, t in enumerate(d.get("items", [])):
        s = t["snippet"]["topLevelComment"]["snippet"]
        if s.get("authorChannelId", {}).get("value") == CHANNEL and COURSE_LINK in s["textOriginal"]:
            return "ok" if i == 0 else "not_top"
    return state


def main():
    films = public_long_films(token())
    bad = []
    for v in sorted(films, key=lambda v: -int(v["statistics"].get("viewCount", 0))):
        st = pin_state(v["id"])
        if st != "ok":
            bad.append(dict(id=v["id"], title=v["snippet"]["title"], state=st,
                            views=int(v["statistics"].get("viewCount", 0))))
    if "--json" in sys.argv:
        print(json.dumps(dict(checked=len(films), missing=bad), ensure_ascii=False, indent=1))
    else:
        print(f"{len(films)} public long films checked, {len(films) - len(bad)} with the course comment on top")
        for b in bad:
            print(f"  {b['state'].upper():8} {b['id']}  {b['views']:>7} views  {b['title']}")
        if bad:
            print(f"\nPost as @thegoodtakeoff and pin: {COMMENT_TEXT}")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
