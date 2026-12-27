#!/usr/bin/env python3
"""Prepare files for the feedback room (the Claude artifact "Feedbackraum"): preview encodes and the feed check.

How the room works and who publishes what: drafts/me-feedback-room-SKILL-v0.md. This tool only prepares files and
prints the database document. Claude uploads the files with the artifacts tool upload_asset and writes the document
with db_write; both are MCP tools, not reachable from Python.

Usage:
  python3 tools/feedback_room.py media SRC --kind video|audio|thumb --film f01 --v 2 [--variant A] [--note TEXT]
      [--words WORDS.json] --out DIR
  python3 tools/feedback_room.py feed --film f01 --q "github for marketers" [--q ...] [--n 18] --out DIR
  python3 tools/feedback_room.py export --film f01 --films F [--ideas F] [--media F] [--feedback F] [--jobs F]
      --out films/01-slug/room [--people films/people.json] [--no-release-check]

media  video: 1280x720 H.264 preview (CRF 26, AAC 96k, faststart), split into parts under 30 MB, plus a poster JPG.
       audio: AAC 128k mono in MP4 (upload_asset refuses MP3 and WAV). thumb: 1280x720 JPG.
       --words (video and audio): word times on this file's timeline, as align_ps.py writes them ({"words": [[w, s, e]]})
       or as build_vo.py writes timing.json ({"words": [{"w", "s", "e", "sec"}]}). Adds "sentences" to the doc: the
       room's script area highlights the sentence being spoken and takes feedback per sentence.
feed   YouTube Data API (YT_API_KEY): search per query, views and lengths, channel avatars. Downloads thumbnails
       (i.ytimg.com) and avatars (yt3.ggpht.com) as small JPGs; Shorts (under 2 minutes) are dropped.
export the backup of one film from the room into the repo: room.json (the raw documents) and log.md (readable:
       decisions, versions, open feedback, timeline with who and when, feedback numbered as in the room). The inputs
       are the files that db_get/db_list/db_query write with as_file (one per collection; several pages are fine,
       an empty collection has none). Names come from --people ({"user id": "Jakob"}); unknown ids are printed.
       Each version links its source file (src) in Release film-NN; the release is checked with gh api.
media and feed print {"files": [...], "doc": {...}}. Upload every file, then replace each file name in doc ("parts"[].file,
"poster", "thumb", "avatar") with the url upload_asset returned. Third-party thumbnails never go into the repo.
Put --out under the working directory (e.g. /home/user/fr-out/f01-v2): upload_asset refuses files under /tmp.
An upstream error exits non-zero: it is a failure, never "no data".
"""
import argparse
import datetime
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request

PART = 30 * 1024 * 1024
API = "https://youtube.googleapis.com/youtube/v3/"


def now():
    return datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def ff(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", path],
                         check=True, capture_output=True, text=True).stdout
    d = json.loads(out)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    return float(d["format"].get("duration") or 0), v.get("width"), v.get("height")


def encode_video(src, out, mb=None):
    """720p preview: CRF 26, or two passes that land on `mb` megabytes (grain slightly smoothed, it eats the bits)."""
    x264 = ["-c:v", "libx264", "-tune", "animation", "-pix_fmt", "yuv420p"]
    sound = ["-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart"]
    if not mb:
        return ff("-i", src, "-vf", "scale=-2:720", *x264, "-preset", "slow", "-crf", "26", *sound, out)
    kbps = int(mb * 8000 / probe(src)[0]) - 104  # sound and container
    if kbps < 300:
        sys.exit(f"--mb {mb} leaves only {kbps} kbit/s for the picture, take at least 300")
    with tempfile.TemporaryDirectory() as tmp:
        two = ["-i", src, "-vf", "scale=-2:720:flags=lanczos,hqdn3d=1.2:1:4:4", *x264, "-preset", "medium",
               "-b:v", f"{kbps}k", "-fps_mode", "vfr", *sound[:4], "-passlogfile", os.path.join(tmp, "pass")]
        ff(*two, "-pass", "1", "-f", "null", os.devnull)  # with sound: both passes must see the same frames
        ff(*two, "-pass", "2", *sound[4:], out)


def split(path):
    size = os.path.getsize(path)
    if size <= PART:
        return [path]
    parts, base = [], os.path.splitext(path)[0]
    with open(path, "rb") as f:
        while chunk := f.read(PART):
            p = f"{base}.part{len(parts) + 1}.mp4"
            open(p, "wb").write(chunk)
            parts.append(p)
    os.remove(path)
    return parts


ABBR = {"mr.", "mrs.", "ms.", "dr.", "vs.", "e.g.", "i.e.", "etc.", "st.", "no."}


def sentences(path):
    """Group word times into sentences: [{t0, t1, text, w: [[s, e], ...], sec}]. A sentence ends at . ? ! or an
    ellipsis when the next word starts a new sentence (capital, digit or quote) or the words run out."""
    rows = json.load(open(path))["words"]
    words = [(r["w"], r["s"], r["e"], r.get("sec")) if isinstance(r, dict) else (r[0], r[1], r[2], None) for r in rows]
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1][0] if i + 1 < len(words) else None
        end = re.search(r"[.?!\u2026][\"')\]\u201d\u2019]*$", w[0]) and w[0].lower() not in ABBR
        if nxt is None or (end and re.match(r"[A-Z0-9\"'\u201c\u2018(\[]", nxt)) or (cur and nxt and w[3] != words[i + 1][3]):
            out.append(cur)
            cur = []
    return [{"t0": round(c[0][1], 2), "t1": round(c[-1][2], 2), "text": " ".join(x[0] for x in c),
             "w": [[round(x[1], 2), round(x[2], 2)] for x in c], **({"sec": c[0][3]} if c[0][3] else {})} for c in out]


def media(a):
    os.makedirs(a.out, exist_ok=True)
    stem = f"{a.film}-{a.kind}{a.variant or ''}-v{a.v}"
    poster = None
    if a.kind == "video":
        out = os.path.join(a.out, stem + ".mp4")
        encode_video(a.src, out, a.mb)
        dur, w, h = probe(out)
        poster = os.path.join(a.out, stem + "-poster.jpg")
        ff("-ss", f"{min(1.0, dur / 10):.2f}", "-i", out, "-frames:v", "1", "-q:v", "4", poster)
        files, mime = split(out), "video/mp4"
    elif a.kind == "audio":
        out = os.path.join(a.out, stem + ".mp4")  # MP3 and WAV are not allowed asset types: AAC in MP4
        ff("-i", a.src, "-vn", "-ac", "1", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out)
        (dur, w, h), files, mime = probe(out), split(out), "audio/mp4"
    else:
        out = os.path.join(a.out, stem + ".jpg")
        ff("-i", a.src, "-vf", "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720", "-q:v", "3", out)
        dur, w, h, files, mime = 0, 1280, 720, [out], "image/jpeg"
    doc = {"film": a.film, "kind": a.kind, "variant": a.variant, "v": a.v, "note": a.note or "", "mime": mime,
           "w": w, "h": h, "dur": round(dur, 2), "bytes": sum(os.path.getsize(f) for f in files),
           "parts": [{"file": os.path.basename(f), "bytes": os.path.getsize(f)} for f in files],
           "poster": os.path.basename(poster) if poster else None, "src": os.path.basename(a.src), "at": now()}
    if a.words:
        doc["sentences"] = sentences(a.words)
    return {"files": files + ([poster] if poster else []), "doc": doc}


def get(path, **q):
    q["key"] = os.environ.get("YT_API_KEY") or sys.exit("missing env var YT_API_KEY")
    url = API + path + "?" + urllib.parse.urlencode(q)
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"YouTube HTTP {e.code} on {path}: {e.read().decode()[:600]}")


def fetch(url, out):
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            open(out, "wb").write(r.read())
        return True
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return False
        sys.exit(f"HTTP {e.code} on {url}")


def secs(iso):
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso or "")
    if not m:
        return 0
    d, h, mi, s = (int(x or 0) for x in m.groups())
    return d * 86400 + h * 3600 + mi * 60 + s


def feed(a):
    os.makedirs(a.out, exist_ok=True)
    ids = []
    for q in a.q:
        for it in get("search", part="snippet", type="video", maxResults=25, q=q, relevanceLanguage="en").get("items", []):
            vid = it["id"].get("videoId")
            if vid and vid not in ids:
                ids.append(vid)
    vids = []
    for i in range(0, len(ids), 50):
        vids += get("videos", part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50])).get("items", [])
    vids = [v for v in vids if secs(v["contentDetails"].get("duration")) >= 120][:a.n]
    chans = sorted({v["snippet"]["channelId"] for v in vids})
    avatars = {}
    for i in range(0, len(chans), 50):
        for c in get("channels", part="snippet", id=",".join(chans[i:i + 50])).get("items", []):
            avatars[c["id"]] = c["snippet"]["thumbnails"]["default"]["url"]
    files, out = [], []
    for v in vids:
        sn, vid = v["snippet"], v["id"]
        raw, thumb = os.path.join(a.out, vid + "-raw.jpg"), os.path.join(a.out, vid + ".jpg")
        tn = sn.get("thumbnails", {})
        urls = [tn[k]["url"] for k in ("maxres", "standard", "high", "medium") if k in tn]
        if not any(fetch(u, raw) for u in [f"https://i.ytimg.com/vi/{vid}/hq720.jpg"] + urls):
            sys.exit(f"no thumbnail for {vid}")
        ff("-i", raw, "-vf", "crop=iw:min(ih\\,iw*9/16),scale=640:360", "-q:v", "4", thumb)
        os.remove(raw)
        av = None
        if sn["channelId"] in avatars:
            av = os.path.join(a.out, "av-" + sn["channelId"] + ".jpg")
            if not os.path.exists(av):
                fetch(avatars[sn["channelId"]], av) or sys.exit(f"avatar missing for {sn['channelId']}")
                files.append(av)
        files.append(thumb)
        out.append({"id": vid, "title": sn["title"], "ch": sn["channelTitle"], "views": int(v["statistics"].get("viewCount", 0)),
                    "at": sn["publishedAt"], "dur": secs(v["contentDetails"]["duration"]), "desc": sn.get("description", "")[:180],
                    "thumb": os.path.basename(thumb), "avatar": os.path.basename(av) if av else None})
    return {"files": files, "doc": {"film": a.film, "at": now(), "queries": a.q, "videos": out}}


KINDS = {"idea": "Ideas", "audio": "Audio draft", "thumb": "Thumbnail", "video": "Film", "script": "Script"}
PLURAL = {"idea": "ideas", "audio": "audio drafts", "thumb": "thumbnails", "video": "videos", "script": "scripts"}
ORDER = ["idea", "audio", "thumb", "video"]
STATUS = {"open": "open", "queued": "in progress", "done": "done", "skip": "dropped"}
TAGS = {"ai": "Sounds like AI", "hard": "Hard to follow", "hooked": "I'm hooked"}


def praise(f):
    """A sentence ticked \"I'm hooked\" and nothing else: not a change request, so never open feedback."""
    tags = f.get("tags") or []
    return "hooked" in tags and "ai" not in tags and "hard" not in tags

JOBS = {"rework": "Work in feedback", "happy": "Happy with", "pick": "Pick handed to Claude",
        "upload": "Upload to YouTube", "feed": "Feed check reload"}
STEPS = ["Topic & titles", "Setup", "Script", "Fact check", "Thumbnails", "Listening draft", "Voice & sound",
         "Animation", "Mix & master", "Upload", "24 h check"]
SECTIONS = {"idea": "idea", "script": "script", "thumbs": "thumbnails", "film": "film"}
UTC = datetime.timezone.utc


def load(paths, skipped):
    """Documents from the files that db_get, db_list and db_query write with as_file: one JSON object a line."""
    docs = {}
    for path in paths or []:
        with open(path, encoding="utf-8") as fh:
            for line in fh:
                if not line.strip():
                    continue
                r = json.loads(line)
                if not isinstance(r.get("data"), dict):
                    skipped.append(r.get("id"))  # tooLarge: the read gave no data
                    continue
                docs[r["id"]] = {"id": r["id"], "updatedAt": r.get("updatedAt"), "version": r.get("version"),
                                 "data": r["data"]}
    return list(docs.values())


def when(d):
    for x in (d["data"].get("at"), d.get("updatedAt")):
        try:
            return datetime.datetime.fromisoformat(str(x).replace("Z", "+00:00")).astimezone(UTC)
        except ValueError:
            continue
    return datetime.datetime(1970, 1, 1, tzinfo=UTC)


def short(s, n=160):
    s = " ".join(str(s or "").split())
    return s if len(s) <= n else s[:n - 1].rstrip() + "…"


def cell(s, n=160):
    return short(s, n).replace("|", "\\|") or "—"


def mmss(t):
    t = max(0, int(float(t or 0)))
    return f"{t // 60}:{t % 60:02d}"


def label(m):
    """'Audio draft V2', 'Thumbnail A V1', 'Ideas V1' for a media or ideas document."""
    k = m.get("kind") or "idea"
    return f"{KINDS.get(k, k)}{' ' + m['variant'] if m.get('variant') else ''} V{m.get('v') or 1}"


def repo_name():
    url = subprocess.run(["git", "config", "--get", "remote.origin.url"], capture_output=True, text=True).stdout
    m = re.search(r"([\w.-]+)/([\w.-]+?)(?:\.git)?\s*$", url)
    return os.environ.get("GITHUB_REPOSITORY") or (f"{m[1]}/{m[2]}" if m else "")


def release_assets(repo, tag):
    """Asset names of Release `tag`. A release that does not exist yet has none; any other failure is an error."""
    try:
        r = subprocess.run(["gh", "api", f"repos/{repo}/releases/tags/{tag}", "--jq", ".assets[].name"],
                           capture_output=True, text=True, timeout=60)
    except (OSError, subprocess.TimeoutExpired) as e:
        return None, f"gh failed: {e}"
    if r.returncode == 0:
        return {x for x in r.stdout.split("\n") if x}, None
    err = " ".join((r.stderr or r.stdout).split())
    return (set(), None) if "404" in err or "Not Found" in err else (None, f"gh failed: {err[:300]}")


def export(a):
    skipped = []
    col = {k: load(getattr(a, k), skipped) for k in ("films", "ideas", "media", "feedback", "jobs")}
    film = next((d for d in col["films"] if d["id"] == a.film), None)
    if not film:
        sys.exit(f"no films/{a.film} document in --films: read it with db_get films/{a.film} (as_file)")
    fd = film["data"]
    for k in ("ideas", "media", "feedback", "jobs"):
        col[k] = sorted((d for d in col[k] if d["data"].get("film") == a.film), key=lambda d: (when(d), d["id"]))
    for d in col["media"]:
        for s in d["data"].get("sentences") or []:
            if isinstance(s, dict):
                s.pop("w", None)  # word times: bulky, rebuilt any time with align_ps.py
    try:
        with open(a.people, encoding="utf-8") as fh:
            people = json.load(fh)
    except FileNotFoundError:
        people = {}
    ids = sorted({d["data"].get("by") for k in ("feedback", "jobs") for d in col[k]} - {None, ""})
    unknown = [i for i in ids if i not in people]

    def who(i):
        return people.get(i) or (f"someone ({i[:10]}…)" if i else "someone")

    nn = f"{int(fd['no']):02d}" if str(fd.get("no", "")).isdigit() else re.sub(r"\D", "", a.film).zfill(2)
    tag, repo = f"film-{nn}", a.repo or repo_name()
    assets, rel_err = (None, None) if a.no_release_check else release_assets(repo, tag)
    rel_url = f"https://github.com/{repo}/releases"

    def file_link(m):
        src = m.get("src")
        if not src:
            return "—"
        link = f"[{src}]({rel_url}/download/{tag}/{urllib.parse.quote(src)})"
        if assets is None:
            return link
        return link + (" ✓" if src in assets else " (missing from the release)")

    docs = {d["id"]: d["data"] for d in col["media"] + col["ideas"]}
    order = sorted(col["feedback"], key=lambda d: "undefined" if "at" not in d["data"] else str(d["data"]["at"]))
    num = {d["id"]: i + 1 for i, d in enumerate(order)}  # same numbers as the room shows (#1, #2, …)

    def target(f):
        m = docs.get(f.get("media"))
        base = label(m) if m else f"{KINDS.get(f.get('kind'), f.get('kind'))} V{f.get('v') or 1}"
        k = f.get("kind")
        if k == "script":
            q = f" (\"{short(f.get('quote'), 90)}\")" if f.get("quote") else ""
            return f"the script of {base}, sentence {int(f.get('s') or 0) + 1}{q}"
        where = []
        if k in ("video", "audio") and f.get("t") is not None:
            where.append(f"at {mmss(f['t'])}")
        if f.get("x") is not None and f.get("y") is not None:
            where.append(f"spot {round(float(f['x']) * 100)}% / {round(float(f['y']) * 100)}% of the picture")
        if k == "idea" and f.get("variant"):
            base += f", option {f['variant']}"
        return ", ".join([base, *where])

    def state(f):
        st = f.get("status") or "open"
        return STATUS.get(st, st) + (f" in V{f['doneV']}" if st == "done" and f.get("doneV") else "")

    def fb_text(f, n):
        tags = f.get("tags") or []
        if "pick" in tags:
            t = f.get("title")
            out = (f"#{n} Pick: {short(f.get('quote'), 200)}" if f.get("quote") else
                   f"#{n} Pick {f.get('variant') or ''}{f', title {int(t) + 1}' if isinstance(t, int) else ''}")
            return out + (f". Note: \"{short(f.get('text'), 600)}\"" if f.get("text") else "")
        scope = f", for all {PLURAL.get(f.get('kind'), 'films')}" if f.get("scope") == "all" else ""
        ticks = ", ".join(TAGS[x] for x in tags if x in TAGS)
        out = f"#{n} on {target(f)}{scope}" + (f" · {ticks}" if ticks else "")
        return out + (f": \"{short(f.get('text'), 600)}\"" if f.get("text") else "")

    def job_text(j):
        t = j.get("type")
        what = JOBS.get(t, t or "job")
        if t == "happy":
            ms = [label(docs[x]) for x in str(j.get("mediaKey") or "").split(",") if x in docs]
            what += f" {SECTIONS.get(j.get('what'), j.get('what'))}" + (f" ({', '.join(ms)})" if ms else "")
        elif t == "rework":
            what += f" ({SECTIONS.get(j.get('sec'), j.get('sec') or 'all')}, {len(j.get('items') or [])} notes)"
        return what

    ev = []  # (time, line, follow-up lines)
    for d in col["ideas"]:
        m = d["data"]
        opts = ", ".join(f"{o.get('id')}{' (recommended)' if o.get('rec') else ''}"
                         for o in m.get("options") or [] if isinstance(o, dict))
        ev.append((when(d), f"Claude · {label(m)} in the room: options {opts or '—'}. {short(m.get('note'), 300)}", []))
    for d in col["media"]:
        m = d["data"]
        ev.append((when(d), f"Claude · {label(m)} in the room: {short(m.get('note'), 300) or 'no note'} · {file_link(m)}",
                   []))
    for d in col["feedback"]:
        f = d["data"]
        more = []
        if f.get("reply") or f.get("skill"):
            more.append(f"Claude{' (skill: ' + short(f['skill'], 80) + ')' if f.get('skill') else ''}: "
                        f"{short(f.get('reply'), 600)}")
        ev.append((when(d), f"**{who(f.get('by'))}** · {fb_text(f, num[d['id']])} · {state(f)}", more))
    for d in col["jobs"]:
        j = d["data"]
        note = f" {short(j.get('note'), 300)}" if j.get("note") else ""
        ev.append((when(d), f"**{who(j.get('by'))}** · {job_text(j)} · {j.get('state') or 'requested'}.{note}", []))
    step = int(fd["step"]) if str(fd.get("step", "")).isdigit() and 1 <= int(fd["step"]) <= 11 else None
    if step and fd.get("stepAt"):
        ev.append((when({"data": {"at": fd["stepAt"]}}),
                   f"Claude · Step {step} of 11 ({STEPS[step - 1]}): {short(fd.get('note'), 300)}", []))
    ev.sort(key=lambda e: e[0])

    title = fd.get("title") or (fd.get("yt") or {}).get("title") or a.film
    now_line = f"**Now:** step {step} of 11 ({STEPS[step - 1]}). " if step else "**Now:** "
    now_line += short(fd.get("note"), 300)
    if now_line[-1:] not in ".!?: ":
        now_line += "."
    if fd.get("wait"):
        need = ", ".join(SECTIONS.get(x, x) for x in fd.get("need") or [])
        now_line += f" Waiting for {str(fd['wait']).capitalize()}{': ' + need if need else ''}."
    if a.no_release_check:
        rel_line = "Release check skipped."
    elif rel_err:
        rel_line = f"Release check failed ({rel_err}): it is not known which files are in the release."
    elif not assets:
        rel_line = f"Release {tag} has no files yet: no version below is backed up there."
    else:
        srcs = {m["data"].get("src") for m in col["media"]} - {None, ""}
        miss = sorted(srcs - assets)
        rel_line = (f"Release {tag}: {len(srcs) - len(miss)} of {len(srcs)} source files there"
                    + (f"; missing: {', '.join(miss)}." if miss else "."))
    L = [f"# Film {nn} · {title}", "",
         "The Feedback Room record of this film: every version, pick, note and approval, oldest first. Times are UTC.",
         f"Exported {datetime.datetime.now(UTC):%d %b %Y, %H:%M} UTC with `python3 tools/feedback_room.py export`. "
         f"Raw data: [room.json](room.json). Files: Release [{tag}]({rel_url}/tag/{tag}). {rel_line}", "", now_line, ""]
    if skipped:
        L += [f"Not exported, too large to read: {', '.join(map(str, skipped))}.", ""]

    L += ["## Decisions", ""]
    dec = []
    for d in col["ideas"]:
        c = d["data"].get("chosen")
        if not isinstance(c, dict):
            continue
        o = next((x for x in d["data"].get("options") or [] if isinstance(x, dict) and x.get("id") == c.get("id")), {})
        tl = o.get("titles") or []
        ti = c.get("title")
        name = tl[ti] if isinstance(ti, int) and 0 <= ti < len(tl) else ""
        pk = [f for f in col["feedback"] if f["data"].get("media") == d["id"] and "pick" in (f["data"].get("tags") or [])
              and f["data"].get("variant") == c.get("id")]
        by = f"**{who(pk[-1]['data'].get('by'))}**" if pk else "Chosen"
        at = when(pk[-1]) if pk else when(d)
        dec.append((at, f"{by} · {label(d['data'])}: option {c.get('id')} ({short(o.get('angle'), 120)})"
                        + (f", title \"{name}\"" if name else "")))
    for d in col["jobs"]:
        j = d["data"]
        if j.get("type") in ("happy", "upload"):
            dec.append((when(d), f"**{who(j.get('by'))}** · {job_text(j)} · {j.get('state') or 'requested'}"))
    for d in col["feedback"]:
        f = d["data"]
        if f.get("scope") == "all" and "pick" not in (f.get("tags") or []):
            dec.append((when(d), f"**{who(f.get('by'))}** · Lesson: {fb_text(f, num[d['id']])} · {state(f)}"))
    L += [f"- {t:%d %b %H:%M} · {x}" for t, x in sorted(dec, key=lambda e: e[0])] or ["None yet."]

    L += ["", "## Versions", "", "| Version | In the room | What changed | File |", "|---|---|---|---|"]
    vs = sorted(col["ideas"] + col["media"], key=lambda d: (
        ORDER.index(d["data"].get("kind") or "idea") if (d["data"].get("kind") or "idea") in ORDER else 9,
        d["data"].get("variant") or "", int(d["data"].get("v") or 1)))
    L += [f"| {label(d['data'])} | {when(d):%d %b %H:%M} | {cell(d['data'].get('note'))} | {file_link(d['data'])} |"
          for d in vs] or ["| — | | Nothing in the room yet. | |"]

    op = [d for d in col["feedback"] if (d["data"].get("status") or "open") in ("open", "queued")
          and not ("pick" in (d["data"].get("tags") or []) and not d["data"].get("text"))
          and not praise(d["data"])]
    L += ["", f"## Open feedback ({len(op)})", ""]
    L += [f"- **{who(d['data'].get('by'))}** · {fb_text(d['data'], num[d['id']])} · {state(d['data'])}"
          for d in op] or ["None."]

    L += ["", "## Timeline"]
    day = None
    for t, x, more in ev:
        if t.date() != day:
            day = t.date()
            L += ["", f"### {t:%d %b %Y}", ""]
        L.append(f"- {t:%H:%M} · {x}")
        L += [f"  - {m}" for m in more]
    L.append("")

    raw = {"film": a.film, "exported": now(), "source": "Feedback Room (Claude artifact), collections films, ideas, "
           "media, feedback, jobs; media word times left out", "people": {i: people[i] for i in ids if i in people},
           "release": {"tag": tag, "assets": sorted(assets) if assets is not None else None, "error": rel_err},
           "films": film, **{k: col[k] for k in ("ideas", "media", "feedback", "jobs")}}
    body = json.dumps(raw, indent=1, ensure_ascii=False, sort_keys=True) + "\n"
    if len(body.encode()) > 1_000_000:
        sys.exit(f"room.json would be {len(body.encode()) / 1e6:.1f} MB: over the 1 MB limit for git")
    os.makedirs(a.out, exist_ok=True)
    paths = [os.path.join(a.out, "room.json"), os.path.join(a.out, "log.md")]
    with open(paths[0], "w", encoding="utf-8") as fh:
        fh.write(body)
    with open(paths[1], "w", encoding="utf-8") as fh:
        fh.write("\n".join(L))
    return {"files": paths, "counts": {k: len(col[k]) for k in ("ideas", "media", "feedback", "jobs")},
            "unknownPeople": unknown, "notExported": skipped,
            "release": {"tag": tag, "error": rel_err, "checked": not a.no_release_check}}


def main():
    p = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    sub = p.add_subparsers(dest="cmd", required=True)
    m = sub.add_parser("media")
    m.add_argument("src")
    m.add_argument("--kind", choices=["video", "audio", "thumb"], required=True)
    m.add_argument("--film", required=True)
    m.add_argument("--v", type=int, required=True)
    m.add_argument("--variant", choices=["A", "B", "C", "D"])
    m.add_argument("--note")
    m.add_argument("--words", help="word times for the script area (video and audio)")
    m.add_argument("--mb", type=float, help="video: target size in MB when the room is nearly full")
    m.add_argument("--out", required=True)
    f = sub.add_parser("feed")
    f.add_argument("--film", required=True)
    f.add_argument("--q", action="append", required=True)
    f.add_argument("--n", type=int, default=18)
    f.add_argument("--out", required=True)
    e = sub.add_parser("export")
    e.add_argument("--film", required=True)
    for k in ("films", "ideas", "media", "feedback", "jobs"):
        e.add_argument("--" + k, nargs="+", default=[], metavar="FILE", help=f"{k} documents (as_file output)")
    e.add_argument("--people", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "films",
                                                    "people.json"))
    e.add_argument("--repo", help="owner/name; default from the git remote")
    e.add_argument("--no-release-check", action="store_true")
    e.add_argument("--out", required=True)
    a = p.parse_args()
    if a.cmd == "media" and a.kind == "thumb" and not a.variant:
        p.error("--variant is required for thumbnails")
    if a.cmd == "media" and a.words and a.kind == "thumb":
        p.error("--words is for video and audio")
    print(json.dumps({"media": media, "feed": feed, "export": export}[a.cmd](a), indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
