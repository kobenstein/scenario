#!/usr/bin/env python3
"""Anteil-Check für Interview-Clips (regeln/clip-schritt.md).

Aufruf: python3 tools/clip_check.py <clips.json> <timing.json | Laufzeit in s>
Exit 1, wenn eine harte Grenze verletzt ist.
"""
import json
import re
import sys
from collections import defaultdict
from urllib.parse import parse_qs, urlparse


def source_key(c):
    """one key per source video: the YouTube video ID (watch?v=, youtu.be/, /shorts/, /embed/), so two clips of the
    same video count as ONE source even when their URLs differ by &t= / ?si= (film 117: C7 + C6). Other URLs without
    query and fragment."""
    url = str(c.get("url") or "")
    u = urlparse(url)
    host = (u.netloc or "").lower()
    if "youtube" in host or "youtu.be" in host:
        v = parse_qs(u.query).get("v")
        if v:
            return "youtube:" + v[0]
        m = re.search(r"(?:youtu\.be/|/shorts/|/embed/|/live/)([A-Za-z0-9_-]{11})", url)
        if m:
            return "youtube:" + m.group(1)
    if url:
        return f"{host}{u.path}".rstrip("/") or url
    m = re.match(r"\s*([A-Za-z0-9_-]{11})\b", str(c.get("source") or ""))   # "CIcRu_wUOE0 35:57-36:11"
    return "youtube:" + m.group(1) if m else "?"


def secs(t):
    if isinstance(t, (int, float)):
        return float(t)
    parts = [float(p) for p in str(t).split(":")]
    s = 0.0
    for p in parts:
        s = s * 60 + p
    return s


def film_duration(arg):
    try:
        return float(arg)
    except ValueError:
        pass
    with open(arg) as f:
        t = json.load(f)
    for key in ("duration", "total", "length", "total_duration"):
        if isinstance(t, dict) and key in t:
            return float(t[key])
    words = t.get("words") if isinstance(t, dict) else t
    if words:
        last = words[-1]
        return float(last.get("end", last.get("e", 0)))
    raise SystemExit("Laufzeit nicht gefunden: Sekunden direkt angeben")


def main():
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    with open(sys.argv[1]) as f:
        data = json.load(f)
    clips = data.get("clips", data if isinstance(data, list) else [])
    total = film_duration(sys.argv[2])
    errors, warns = [], []

    per_source = defaultdict(float)
    count_source = defaultdict(int)
    clip_sum = 0.0
    for c in clips:
        d = secs(c["out"]) - secs(c["in"])
        clip_sum += d
        per_source[source_key(c)] += d
        count_source[source_key(c)] += 1
        if d > 20:
            errors.append(f"{c['id']}: {d:.1f} s > 20 s")
        elif d > 15 or d < 4:
            warns.append(f"{c['id']}: {d:.1f} s außerhalb 4–15 s")
        if c.get("ampel") == "rot":
            errors.append(f"{c['id']}: Ampel rot, nur Zitatkarte")
        if not c.get("einordnung"):
            errors.append(f"{c['id']}: kein Einordnungssatz")
        if not c.get("transcript"):
            errors.append(f"{c['id']}: kein Transkript")
    for src, s in per_source.items():
        if count_source[src] > 2 or s > 20:
            errors.append(f"Quelle {src}: {count_source[src]} Clips, {s:.1f} s (max 2 / 20 s)")
        elif count_source[src] > 1:
            print(f"Quelle {src}: {count_source[src]} Clips, {s:.1f} s (max 2 / 20 s)")
    # at least 45 s of own film between two clips: only where the clips carry their FILM times (slot_start / slot_end, written by the
    # clips_json.py of films 105 / 117); in/out of the clip-schritt.md format are source timecodes and say nothing about the film
    timed = sorted((secs(c["slot_start"]), secs(c["slot_end"]), c["id"]) for c in clips if c.get("slot_start") is not None and c.get("slot_end") is not None)
    for (a0, a1, ida), (b0, b1, idb) in zip(timed, timed[1:]):
        if b0 - a1 < 45:
            errors.append(f"{ida} → {idb}: nur {b0 - a1:.1f} s eigener Film dazwischen (min 45 s)")
    if not 5 <= len(clips) <= 10:
        warns.append(f"{len(clips)} Clips (Ziel 5–10, REGELN §7)")

    share = clip_sum / total * 100 if total else 0
    if share > 10:
        errors.append(f"Anteil {share:.1f} % > 10 %")
    elif share > 8:
        warns.append(f"Anteil {share:.1f} % über Ziel 8 %")

    print(f"{len(clips)} Clips, {clip_sum:.1f} s von {total:.0f} s = {share:.1f} %")
    for c in clips:
        d = secs(c["out"]) - secs(c["in"])
        print(f"  {c['id']:4} {d:5.2f} s  {d / total * 100:4.2f} %  {source_key(c)}")
    for w in warns:
        print("GELB", w)
    for e in errors:
        print("ROT ", e)
    print("ROT" if errors else ("GELB" if warns else "GRÜN"))
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
