#!/usr/bin/env python3
"""YouTube description for #110 "The 30 Biggest AI Breakthroughs of 2026" (The Good Takeoff), text v4.

Chapter times come from code/audio/timing.json ("places", plus the first words of the one chapter without a number),
so the description can be rebuilt whenever the cut changes. Head lines (sponsor, course, error line) are imported from
tools/check_descriptions.py, so they always match the channel check exactly (REGELN §12, §8.15).
Sources: skript/ampelseite-v4.md, skript/belege-v4.md, verpackung/faktenstand.md. Footage: code/audio/README.md.

Only chapter lines may start with a time: YouTube reads any other line with a time in front as one more chapter,
and times that jump back switch all chapters off. So footage credits and the note on the score carry no times.

Usage: python3 films/110-ai-breakthroughs-2026/verpackung/beschreibung.py [path/to/timing.json]
Writes beschreibung.txt and tags.json (from tags.txt). Exit 0 = everything fits.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "tools"))
from check_descriptions import COURSE, ERROR_LINE, SPONSOR, head_ok  # noqa: E402

LIMIT = 4850   # REGELN §12: total ≤ ~4,850 characters (YouTube limit 5,000)
TAG_LIMIT = 450
SEARCH_TERM = "AI breakthroughs"

# (anchor, title). Anchor = place number in timing.json "places", or the first words of the chapter.
# The last three keep their secret: the film names them only at the end.
CHAPTERS = [
    ("start", "The biggest AI breakthroughs of 2026"),
    ("30", "30: Do earthquakes announce themselves?"),
    ("29", "29: The hidden sound in whale clicks"),
    ("28", "28: An AI drug in final trials"),
    ("27", "27: The price of an AI answer"),
    ("26", "26: A Roman riddle in stone"),
    ("25", "25: Dots that beat mathematicians"),
    ("24", "24: What one night of sleep reveals"),
    ("23", "23: New finds in Hubble's archive"),
    ("22", "22: Can the equations of water break?"),
    ("21", "21: Eight cells and a phone call"),
    ("20", "20: Viruses written by AI"),
    ("19", "19: A robot chemist decides alone"),
    ("18", "18: A protein that eats plastic"),
    ("17", "17: One molecule out of 46 billion"),
    ("16", "16: One shot for a whole virus family"),
    ("15", "15: A humanoid robot under $1,500"),
    ("14", "14: Robotaxis in Phoenix"),
    ("13", "13: The recipe that kept failing"),
    ("The two loudest", "Two AI headlines we left out"),
    ("12", "12: AI in the operating room"),
    ("11", "11: Fifteen years without a diagnosis"),
    ("10", "10: AI reads mammograms"),
    ("9", "9: What you're really made of"),
    ("8", "8: A hurricane before it existed"),
    ("7", "7: Fermat's Last Theorem in 11 days"),
    ("6", "6: Cracks behind the padlock"),
    ("5", "5: Fake cancer studies"),
    ("4", "4: Mary speaks through a brain implant"),
    ("3", "3: The book no one could open"),
    ("2", "2: The most famous riddle in math"),
    ("1", "1: Look at the scan again"),
]

HOOK = (
    "The 30 biggest AI breakthroughs of 2026, counted down to a scan you will see twice. "
    "This was the year artificial intelligence stopped talking and started discovering."
)

IN_THIS_FILM = (
    "In this film: AI discoveries in medicine, math and science, from a robot chemist to a brain implant. "
    "Thirty stories, one question: what else did we miss?"
)

MADE = ("Every animation was built from scratch, in code, even the scan. Clips marked ORIGINAL "
        "FOOTAGE or AUDIO are real recordings, credited below. The narration uses a synthetic voice. "
        "Not medical advice. " + ERROR_LINE)

# verpackung/faktenstand.md, "Vorschlag zu 9:29", without the time in front (see top of this file)
SCORE = (
    "The 63 percent: The score in this headline is GPT-6 Astra on ARC-AGI-3 (ARC Prize, September 3, 2026): 99.9% with "
    "OpenAI's own setup, 62.7% under the standard setup. Newer models have scored higher since, up to 86.6% standard "
    "(December 21). https://arcprize.org/blog/astra"
)

# One link per number, the strongest page of the fact check. 21 and 4: names changed / first name only, as in the reports.
SOURCES = [
    ("30", "https://doi.org/10.1038/s41467-026-72279-x"),
    ("29", "https://doi.org/10.1098/rspb.2025.2994"),
    ("28", "https://insilico.com/news/isn1009261-insilico-medicine-doses-first-patient-genesis-ipf-3"),
    ("27", "https://epoch.ai/publications/the-plunging-price-of-thought"),
    ("26", "https://scientificamerican.com/article/rules-of-mysterious-ancient-roman-board-game-decoded-by-ai"),
    ("25", "https://openai.com/index/model-disproves-discrete-geometry-conjecture/"),
    ("24", "https://doi.org/10.1038/s41591-025-04133-4"),
    ("23", "https://science.nasa.gov/missions/hubble/ai-unlocks-hundreds-of-cosmic-anomalies-in-hubble-archive"),
    ("22", "https://openai.com/index/navier-stokes-solution/"),
    ("21", "https://nytimes.com/2026/08/11/science/ai-infertile-men-sperm.html"),
    ("20", "https://doi.org/10.1126/science.aec2657"),
    ("19", "https://doi.org/10.1038/s41467-026-78271-9"),
    ("18", "https://doi.org/10.1038/s41467-026-78471-3"),
    ("17", "https://doi.org/10.1038/s44320-026-00206-9"),
    ("16", "https://doi.org/10.1016/j.jinf.2026.106759"),
    ("15", "https://technode.com/2026/10/30/noetix-rmb9998-humanoid-just-the-start/"),
    ("14", "https://waymo.com/blog/2026/12/2026-year-in-review/"),
    ("13", "https://doi.org/10.26434/chemrxiv.15012886/v1"),
    ("12", "https://ucl.ac.uk/news/2026/aug/first-patient-live-ai-assisted-sight-saving-brain-surgery"),
    ("11", "https://openai.com/index/diagnose-rare-childhood-diseases/"),
    ("10", "https://pubmed.ncbi.nlm.nih.gov/41620232"),
    ("9", "https://github.com/yang-mills-group/YM"),
    ("8", "https://techxplore.com/news/2026-11-ai-sharpens-hurricane-humans-shots.html"),
    ("7", "https://anthropic.com/research/formalizing-fermats-last-theorem"),
    ("6", "https://anthropic.com/news/joint-statement-cryptography"),
    ("5", "https://doi.org/10.1136/bmj-2025-087581"),
    ("4", "https://foxnews.com/health/michigan-grandmother-speaks-again-using-her-own-cloned-voice-groundbreaking-brain-implant-trial"),
    ("3", "https://scrollprize.org/firstscroll"),
    ("2", "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/"),
    ("1", "https://doi.org/10.1136/gutjnl-2025-337266"),
    ("1, study", "https://clinicaltrials.gov/study/NCT07324096"),
]

FOOTAGE = """ORIGINAL FOOTAGE
• Gašper Beguš, American Cetacean Society SF Bay: https://youtu.be/IvLRdEbecqs
• Tekedra Mawakana, Stanford GSB: https://youtu.be/j_7X7WZcCx8
• Catherine Brownstein, OpenAI Forum: https://youtu.be/SJJBPwlPpww
• Kevin Buzzard, aboutlogic: https://youtu.be/FapDpeOoumA
• Mary, Paradromics: https://youtu.be/BOYepHpDAns
• Martin Bridson, Numberphile (audio): https://youtu.be/pPIfPh8VCcI
• Ajit Goenka, Plain English: https://youtu.be/fjCf1dYe8NY"""

DISCLOSURE = (
    "Disclosure: Researched and written with the help of Claude, an AI model made by Anthropic. "
    "Anthropic's work appears at 7, 6 and 2. Facts as of Dec 28, 2026."
)

# Sponsors: regeln/sponsoren-aktiv.md read on Dec 28, 2026 -> no bookings, so no sponsor link
# beyond the Passionfroot line. Add one here (paragraph after the course line) if that changes.
SPONSOR_LINES = []


def timing_path():
    return sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "code", "audio", "timing.json")


def tc(sec):
    s = int(sec)  # floor: a chapter never starts after its first word
    return f"{s // 60}:{s % 60:02d}"


def start_of(t, anchor):
    if anchor == "start":
        return 0.0
    if anchor in t["places"]:
        return t["places"][anchor]
    want, words = anchor.split(), t["words"]
    hits = [words[i]["s"] for i in range(len(words)) if [w["w"] for w in words[i:i + len(want)]] == want]
    if len(hits) != 1:
        sys.exit(f"{anchor!r} found {len(hits)} times in timing.json (need exactly 1)")
    return hits[0]


def chapter_lines(t):
    rows = [(start_of(t, anchor), title) for anchor, title in CHAPTERS]
    for (a, _), (b, title) in zip(rows, rows[1:]):
        if int(b) - int(a) < 10:
            sys.exit(f"Chapter {title!r} starts {b - a:.1f} s after the previous one (needs ≥ 10 s)")
    if t["duration"] - rows[-1][0] < 10:
        sys.exit("Last chapter shorter than 10 s")
    return [f"{tc(s)} {title}" for s, title in rows]


def check_tags():
    raw = open(os.path.join(HERE, "tags.txt"), encoding="utf-8").read()
    tags = [x.strip() for x in raw.replace("\n", ",").split(",") if x.strip()]
    # YouTube counts quotes around tags with spaces, plus the separating commas
    used = sum(len(x) + (2 if " " in x else 0) for x in tags) + len(tags) - 1
    problems = []
    if not tags[0].startswith(SEARCH_TERM):
        problems.append(f"first tag must start with the search term {SEARCH_TERM!r}")
    if not 5 <= len(tags) - 1 <= 10:
        problems.append(f"{len(tags) - 1} related tags (need 5–10)")
    if used > TAG_LIMIT:
        problems.append(f"{used} characters (limit {TAG_LIMIT})")
    with open(os.path.join(HERE, "tags.json"), "w", encoding="utf-8") as f:
        f.write(json.dumps(tags, ensure_ascii=False) + "\n")
    return tags, used, problems


def main():
    tp = timing_path()
    t = json.load(open(tp, encoding="utf-8"))
    chapters = chapter_lines(t)
    sources = "SOURCES\n" + "\n".join(f"{n} · {url}" for n, url in SOURCES)
    paras = [HOOK, SPONSOR, COURSE, *SPONSOR_LINES, IN_THIS_FILM, MADE,
             "CHAPTERS\n" + "\n".join(chapters), SCORE, sources, FOOTAGE, DISCLOSURE]
    desc = "\n\n".join(paras) + "\n"
    size = len(desc.rstrip("\n").encode("utf-16-le")) // 2  # emoji count as two, the way YouTube Studio counts

    problems = []
    if not head_ok(desc):
        problems.append("head (hook / sponsor / course) does not pass check_descriptions.head_ok")
    if SEARCH_TERM not in HOOK.split(". ")[0]:
        problems.append("search term not in the first sentence")
    if size > LIMIT:
        problems.append(f"{size} characters (limit {LIMIT})")
    if {str(n) for n in range(1, 31)} - {n for n, _ in SOURCES}:
        problems.append("a number has no source")
    if [x for x in desc.splitlines() if re.match(r"\W*\d+:\d\d", x)] != chapters:
        problems.append("a line outside the chapters starts with a time")
    for p in ("<", ">"):
        if p in desc:
            problems.append(f"YouTube rejects {p!r} in descriptions")
    tags, tag_len, tag_problems = check_tags()
    problems += [f"tags: {p}" for p in tag_problems]

    with open(os.path.join(HERE, "beschreibung.txt"), "w", encoding="utf-8") as f:
        f.write(desc)
    print(f"timing: {os.path.relpath(tp, REPO)}")
    print(f"beschreibung.txt: {size} characters, {len(chapters)} chapters")
    print("\n".join("  " + c for c in chapters))
    print(f"tags.txt: {len(tags)} tags, {tag_len} characters")
    if problems:
        print("PROBLEMS:\n  " + "\n  ".join(problems))
        return 1
    print("OK: head, search term, length, chapters, sources, tags")
    return 0


if __name__ == "__main__":
    sys.exit(main())
