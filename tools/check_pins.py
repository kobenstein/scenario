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
  python3 tools/check_pins.py --chrome [VIDEO_ID ...]
      # checks nothing itself: prints a script for Chrome, for accounts without YT_API_KEY
      # (Konto B). Open https://www.youtube.com/robots.txt in an own tab and run it there. It
      # reads the comments as a viewer sees them, plays no sound and really sees the pin.
      # Without VIDEO_ID it covers every public long film.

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

CHROME_JS = """window.pins = 'still running';
(async () => {
  const ids = __IDS__;
  const html = await (await fetch('/watch?v=' + ids[0], {credentials: 'omit'})).text();
  const clientVersion = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)[1];
  const next = async body => (await fetch('/youtubei/v1/next?prettyPrint=false', {
    method: 'POST', credentials: 'omit', headers: {'content-type': 'application/json'},
    body: JSON.stringify({context: {client: {clientName: 'WEB', clientVersion, hl: 'en'}}, ...body}),
  })).json();
  const state = async id => {
    const page = await next({videoId: id});
    const rows = page.contents?.twoColumnWatchNextResults?.results?.results?.contents ?? [];
    const box = rows.map(r => r.itemSectionRenderer).find(s => s?.sectionIdentifier === 'comment-item-section');
    const token = box?.contents?.[0]?.continuationItemRenderer?.continuationEndpoint?.continuationCommand?.token;
    if (!token) return 'no_comments';
    const list = await next({continuation: token});
    const own = (list.frameworkUpdates?.entityBatchUpdate?.mutations ?? [])
      .map(m => m.payload?.commentEntityPayload)
      .filter(c => c?.author?.channelId === '__CHANNEL__' && c.properties.content.content.includes('__LINK__'));
    const pinned = JSON.stringify(list).match(/"pinnedText":"[^"]*","commentId":"([^"]+)"/)?.[1];
    if (!own.length) return 'missing';
    if (own.length > 1) return 'double';
    return own[0].properties.commentId === pinned ? 'ok' : 'not_pinned';
  };
  const bad = {}, queue = [...ids];
  await Promise.all([1, 2, 3, 4, 5].map(async () => {
    while (queue.length) {
      const id = queue.shift(), s = await state(id).catch(e => 'error: ' + e.message);
      if (s !== 'ok') bad[id] = s;
    }
  }));
  window.pins = JSON.stringify({checked: ids.length, bad});
})().catch(e => { window.pins = 'error: ' + e.message; });
'started'"""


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


def chrome_script(ids):
    js = CHROME_JS.replace("__IDS__", json.dumps(ids))
    return js.replace("__CHANNEL__", CHANNEL).replace("__LINK__", COURSE_LINK)


def main():
    if "--chrome" in sys.argv:
        ids = [a for a in sys.argv[1:] if a != "--chrome"] or [v["id"] for v in public_long_films(token())]
        print(chrome_script(ids))
        print(f"\n// Read the result after about 20 s ({len(ids)} films): window.pins", file=sys.stderr)
        return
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
