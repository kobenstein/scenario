#!/usr/bin/env python3
"""Rohdaten fuer den Idea Dump (Jakob 22.12.2026): alle 3 Tage 10 neue Themen.

Sammelt automatisch, was sich per YouTube Data API holen laesst (Key setzt der Proxy):
  1. Eigener Kanal: Treffer (Aufrufe/Tag), die letzten 14 Titel (Wiederholungs-Schutz, REGELN §16)
  2. Ausreisser bei Konkurrenz + Nachbarn (analyse/konkurrenz/stammdaten.csv), letzte 30 Tage
  3. Zuschauer-Kommentare mit Fragen/Wuenschen unter unseren letzten Filmen
  4. Jakobs Inspirations-Playlist (--playlist ID), falls gesetzt
  5. YouTube-Suchvorschlaege fuer Kern-Begriffe (heisse Keywords der Nische)
Nachrichten, Paper, Termine und das Bewerten macht danach Claude (Ablauf: tools/feedbackraum/README.md, Abschnitt Idea Dump).

Aufruf:  python3 tools/idea_dump.py [--playlist PLxxxx] [--out analyse/ideen]
Kosten: ~400 API-Einheiten (Tageskontingent 10.000), keine vidIQ-Credits.
"""
import argparse, csv, datetime as dt, json, os, re, statistics as st, sys, time
import urllib.parse, urllib.request, urllib.error

API = "https://www.googleapis.com/youtube/v3/"
OWN = "UCozIWUuVxpyDVkNUXaOqPFg"
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SEEDS = ["ai jobs", "ai future", "superintelligence", "agi", "ai 2027", "singularity", "ai news",
         "life in 2050", "ai explained", "ai robots", "ai and money", "ai longevity", "universal basic income ai"]
ASK = re.compile(r"\?|make a video|do a video|video (on|about)|please (cover|talk|explain)|next video|would love|what about|how about", re.I)
NOW = dt.datetime.now(dt.timezone.utc)


def api(ep, **p):
    url = API + ep + "?" + urllib.parse.urlencode(p)
    for a in range(4):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            body = e.read().decode(errors="replace")
            if e.code == 403 and "quota" in body.lower():
                sys.exit("API-Kontingent erschoepft")
            if e.code in (403, 404):
                return {"items": []}
            if a == 3:
                raise
        except Exception:
            if a == 3:
                raise
        time.sleep(2 ** a)


def uploads(cid, n=50):
    ch = api("channels", part="contentDetails,statistics,snippet", id=cid).get("items", [])
    if not ch:
        return None, []
    ch = ch[0]
    pl = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, tok = [], None
    while len(ids) < n:
        r = api("playlistItems", part="contentDetails", playlistId=pl, maxResults=min(50, n - len(ids)), **({"pageToken": tok} if tok else {}))
        ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
        tok = r.get("nextPageToken")
        if not tok:
            break
    return ch, videos(ids)


def iso_sec(d):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    return sum(int(x or 0) * k for x, k in zip(m.groups(), (3600, 60, 1))) if m else 0


def videos(ids):
    out = []
    for i in range(0, len(ids), 50):
        r = api("videos", part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50]))
        for v in r.get("items", []):
            pub = dt.datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00"))
            days = max((NOW - pub).total_seconds() / 86400, 0.5)
            views = int(v["statistics"].get("viewCount", 0))
            out.append({"id": v["id"], "title": v["snippet"]["title"], "pub": pub.date().isoformat(), "days": round(days, 1),
                        "views": views, "vpd": round(views / days), "sec": iso_sec(v["contentDetails"].get("duration")),
                        "ch": v["snippet"]["channelTitle"]})
    return out


def own():
    ch, vs = uploads(OWN, 120)
    long = [v for v in vs if v["sec"] > 180]
    return {"abos": ch["statistics"].get("subscriberCount") if ch else None,
            "top": sorted(long, key=lambda v: -v["views"])[:15],
            "recent": sorted(long, key=lambda v: v["pub"], reverse=True)[:14],
            "all_titles": [v["title"] for v in long]}


def outliers(path):
    rows = list(csv.DictReader(open(path)))
    found = []
    for r in rows:
        if r.get("naehe") not in ("direkt", "angrenzend", "referenz"):
            continue
        ch, vs = uploads(r["channel_id"], 25)
        if not ch or not vs:
            continue
        long = [v for v in vs if v["sec"] > 180] or vs
        med = st.median([v["views"] for v in long]) or 1
        subs = int(ch["statistics"].get("subscriberCount", 0) or 0)
        for v in long:
            if v["days"] > 30:
                continue
            x = v["views"] / med
            if x >= 3 or v["views"] >= 100000:
                found.append({**v, "x": round(x, 1), "abos": subs, "naehe": r["naehe"]})
    return sorted(found, key=lambda v: -(v["x"] * min(v["views"], 2e6)))[:30]


def comments(recent):
    out = []
    for v in recent[:10]:
        r = api("commentThreads", part="snippet", videoId=v["id"], order="relevance", maxResults=60, textFormat="plainText")
        for c in r.get("items", []):
            s = c["snippet"]["topLevelComment"]["snippet"]
            t = s["textDisplay"].strip()
            if "film-course" in t or s.get("authorChannelId", {}).get("value") == OWN:
                continue
            if ASK.search(t) and 25 < len(t) < 600:
                out.append({"film": v["title"], "likes": s.get("likeCount", 0), "text": t})
    return sorted(out, key=lambda c: -c["likes"])[:40]


def playlist(pid):
    ids, tok = [], None
    while len(ids) < 200:
        r = api("playlistItems", part="contentDetails", playlistId=pid, maxResults=50, **({"pageToken": tok} if tok else {}))
        ids += [i["contentDetails"]["videoId"] for i in r.get("items", [])]
        tok = r.get("nextPageToken")
        if not tok:
            break
    return videos(ids[-60:])


def suggest():
    out = {}
    for q in SEEDS:
        try:
            u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "ds": "yt", "q": q})
            with urllib.request.urlopen(u, timeout=20) as r:
                out[q] = json.loads(r.read().decode("utf-8", "replace"))[1][:10]
        except Exception as e:
            out[q] = [f"(Fehler {e})"]
    return out


def md(d):
    L = [f"# Idea-Dump-Rohdaten {d['date']}", ""]
    L += [f"## Eigener Kanal ({d['own']['abos']} Abos): Treffer nach Aufrufen", ""]
    L += [f"- {v['views']:,} ({v['vpd']}/Tag, {v['pub']}) {v['title']}" for v in d["own"]["top"]] + [""]
    L += ["## Letzte 14 Filme (nicht wiederholen, REGELN §16)", ""] + [f"- {v['pub']} {v['title']} ({v['views']:,})" for v in d["own"]["recent"]] + [""]
    L += ["## Ausreisser letzte 30 Tage (≥3× Kanal-Median oder ≥100k)", ""]
    L += [f"- ×{v['x']} · {v['views']:,} · {v['ch']} ({v['abos']:,} Abos, {v['naehe']}) · {v['pub']} · {v['title']} · https://youtu.be/{v['id']}" for v in d["outliers"]] + [""]
    L += ["## Zuschauer-Fragen und -Wünsche", ""] + [f"- ({c['likes']}♥, {c['film'][:40]}) {c['text'][:300]}" for c in d["comments"]] + [""]
    if d.get("playlist"):
        L += ["## Jakobs Inspirations-Playlist (neueste 60)", ""] + [f"- {v['title']} · {v['ch']} · {v['views']:,}" for v in d["playlist"]] + [""]
    L += ["## YouTube-Suchvorschläge (heiße Begriffe)", ""] + [f"- **{q}**: " + "; ".join(s) for q, s in d["suggest"].items()] + [""]
    return "\n".join(L)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--playlist")
    ap.add_argument("--out", default=os.path.join(ROOT, "analyse", "ideen"))
    ap.add_argument("--skip-outliers", action="store_true")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    d = {"date": NOW.date().isoformat()}
    d["own"] = own()
    d["outliers"] = [] if a.skip_outliers else outliers(os.path.join(ROOT, "analyse", "konkurrenz", "stammdaten.csv"))
    d["comments"] = comments(d["own"]["recent"])
    d["playlist"] = playlist(a.playlist) if a.playlist else []
    d["suggest"] = suggest()
    base = os.path.join(a.out, f"rohdaten-{d['date']}")
    json.dump(d, open(base + ".json", "w"), ensure_ascii=False, indent=1)
    open(base + ".md", "w").write(md(d))
    print(base + ".md")


if __name__ == "__main__":
    main()
