#!/usr/bin/env python3
"""YouTube description for #111 "AI Insiders: 2027 Will Feel Like 10 Years" (The Good Takeoff), text v7.

Chapter times come from code/audio/timing.json (id of the first line of each chapter), so the description can be
rebuilt whenever the cut changes. Head lines (sponsor, course, error line) are imported from tools/check_descriptions.py,
so they always match the channel check exactly (REGELN §12, §8.15). Sources: skript/ampelseite-v7.md and its second check.

Usage: python3 films/111-2027/verpackung/beschreibung.py [path/to/timing.json]
Writes films/111-2027/verpackung/beschreibung.txt and checks tags.txt. Exit 0 = everything fits.
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, os.path.join(REPO, "tools"))
from check_descriptions import COURSE, ERROR_LINE, SPONSOR, head_ok  # noqa: E402

LIMIT = 4850   # REGELN §12: total ≤ ~4,850 characters (YouTube limit 5,000)
TAG_LIMIT = 450
SEARCH_TERM = "AI in 2027"

# Chapters: (id of the line that opens the chapter, title)
CHAPTERS = [
    ("H.01", "AI in 2027: ten years packed into one"),
    ("1.01", "Six years of poker in one weekend"),
    ("1.24", "Jack Clark's AI predictions for 2027"),
    ("2.01", "A personal cancer vaccine waits for the FDA"),
    ("2.23", "Why the second vaccine trial was stopped"),
    ("2.35", "Dead time: the wait that protects nobody"),
    ("3.01", "Fusion in 2027: building a star near Boston"),
    ("3.22", "When your boss is an AI: Luna's store"),
    ("3.36", "Companies without people"),
    ("4.01", "Will AI still need you? Ask Tokyo"),
    ("4.28", "Who decides, AI or a human?"),
    ("5.01", "KJ: ten years in one, and the hardest yes"),
    ("S.01", "What's waiting for your yes"),
]

HOOK = (
    "AI in 2027 is going to feel like ten times this year, says Jack Clark, one of the people behind these machines. "
    "So the machines get ten years, and you get one. Where do the other nine go?"
)

# The predictions as a plain list, so viewers can see at a glance what 2027 may bring (Lino, 27.12.2026).
PREDICTIONS = """AI PREDICTIONS FOR 2027
• April: a discovery made with AI that later wins a Nobel Prize (Jack Clark's hunch)
• By June 28: the FDA aims to decide on a personal skin cancer vaccine
• By July: AI finishes a five-week programming job, on a good day, if the pace holds
• By November: companies run by AI take in tens of millions (Clark)
• During 2027: a furnace near Boston should light a small star for ten seconds"""

IN_THIS_FILM = (
    "Also in this film: a store with an AI as the boss, an office in Tokyo whose machines complain "
    "about humans, and parents with the hardest yes of all."
)

MADE = ("Every animation in this film was built from scratch, in code. "
        "Clips marked ORIGINAL FOOTAGE or AUDIO are real recordings, credited below. The narration uses a synthetic "
        "voice. " + ERROR_LINE)

SOURCES = """SOURCES (2026 unless noted)

The ten years
• Jack Clark, Sky News, Dec 15: https://youtu.be/4JYEDaWYfY0
• Import AI 458, May 26: https://jack-clark.net/2026/05/26/import-ai-458-reckoning-with-the-future-and-a-singularity-story/
• Import AI 484, Dec 7: https://jack-clark.net/2026/12/07/import-ai-484-semi-autonomous-ai-research-googles-cell-llm-and-a-love-letter-for-an-ai/
• Noam Brown's poker bot, Dec 21: https://the-decoder.com/openais-gpt-ada-solves-a-research-problem-that-stumped-an-expert-for-years/
• METR, five weeks by July, Nov 20: https://metr.org/blog/2026-11-20-q4-2026-capability-update/
• METR, two years in one, Nov 5: https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/

The vaccine
• FDA date, Dec 22: https://onclive.com/view/fda-grants-priority-review-to-intismeran-pembrolizumab-in-melanoma
• The program, Sep 2: https://bostonglobe.com/2026/09/02/business/moderna-magic-algorithm/
• Dr. Weber, 2024: https://cancerletter.com/obituary/20240906_5/
• The stopped trial, Aug 31: https://european-biotechnology.com/latest-news/biontech-cancer-vaccine-trial-halted-after-survival-imbalance/

The star
• First light in 2027, Nov 2: https://blog.cfs.energy/how-cfs-will-rev-up-our-sparc-tokamak-for-its-q1-fusion-moment/
• Google DeepMind, 2025: https://deepmind.google/blog/bringing-ai-to-the-next-generation-of-fusion-energy/

Machines as bosses
• Luna, Apr 10: https://andonlabs.com/blog/andon-market-launch
• NYT via The Star, Aug 5: https://thestar.com.my/tech/tech-news/2026/08/05/these-employees-like-their-ai-boss-its-shop-is-kind-of-a-disaster
• 15 companies, Dec 4: https://andonlabs.com/evals/mmm-bench
• Delaware's draft law, Dec 16: https://delawarepublic.org/science-health-tech/2026-12-16/delawares-ai-commission-to-seek-independent-review-of-draft-legislation-on-ai-managed-companies
• NEC, Tokyo (Japanese), Dec 14: https://ai.watch.impress.co.jp/docs/news/2164602.html
• The Friday survey (Japanese), Dec 5: https://youtu.be/RyaiJ5eVm24

The human yes
• BCG, Sep 30: https://bcg.com/press/30september2026-ai-starting-to-pay-off-companies-generate-value
• Insurers' promise, 2025: https://ahip.org/news/press-releases/health-plans-take-action-to-simplify-prior-authorization
• 29 seconds, 2024: https://business.optum.com/en/insights/automating-prior-authorization-process.html

KJ
• New England Journal of Medicine, 2025: https://pmc.ncbi.nlm.nih.gov/articles/PMC12713542/
• Reader's Digest, Jul 24: https://rd.com/article/saving-baby-kj/
• The tower, Jan 28: https://inquirer.com/health/chop-patient-tower-construction-kj-muldoon-20260128.html

ORIGINAL FOOTAGE
• Jack Clark, Institute for Ethics in AI, Oxford: https://youtu.be/8zIcP5WlShw
• Dr. Jeffrey Weber, NYU Langone Health: https://youtu.be/3xfZDKrZxPo
• Marty Makary, FDA: https://youtu.be/hPT6X4SKOjw
• Commonwealth Fusion Systems: https://youtu.be/ksSr4mREK6I
• Kyle Muldoon, Children's Hospital of Philadelphia: https://youtu.be/mUQWWLErLaY"""

DISCLOSURE = (
    "Disclosure: This film was researched and written with the help of Claude, an AI model made by Anthropic. "
    "Jack Clark co-founded Anthropic. Facts as of Dec 27, 2026."
)

# Sponsors: regeln/sponsoren-aktiv.md read for the release day -> no bookings, so no sponsor link
# beyond the Passionfroot line. Add one here (paragraph after the course line) if that changes.
SPONSOR_LINES = []


def timing_path():
    return sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "code", "audio", "timing.json")


def tc(sec):
    s = int(sec)  # floor: a chapter never starts after its first word
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}" if s >= 3600 else f"{s // 60}:{s % 60:02d}"


def chapter_lines(t):
    start = {line["id"]: line["start"] for line in t["lines"]}
    rows = [[start[anchor], title] for anchor, title in CHAPTERS]
    rows[0][0] = 0.0
    for (a, _), (b, title) in zip(rows, rows[1:]):
        if b - a < 10:
            sys.exit(f"Chapter {title!r} starts {b - a:.1f} s after the previous one (needs ≥ 10 s)")
    if t["duration"] - rows[-1][0] < 10:
        sys.exit("Last chapter shorter than 10 s")
    return [f"{tc(s)} {title}" for s, title in rows]


def check_tags():
    path = os.path.join(HERE, "tags.txt")
    tags = [x.strip() for x in open(path).read().replace("\n", ",").split(",") if x.strip()]
    # YouTube counts quotes around tags with spaces, plus the separating commas
    used = sum(len(x) + (2 if " " in x else 0) for x in tags) + len(tags) - 1
    problems = []
    if tags[0] != SEARCH_TERM:
        problems.append(f"first tag must be the search term {SEARCH_TERM!r}")
    if not 5 <= len(tags) - 1 <= 10:
        problems.append(f"{len(tags) - 1} related tags (need 5–10)")
    if used > TAG_LIMIT:
        problems.append(f"{used} characters (limit {TAG_LIMIT})")
    return tags, used, problems


def main():
    tp = timing_path()
    t = json.load(open(tp))
    chapters = chapter_lines(t)
    paras = [HOOK, SPONSOR, COURSE, *SPONSOR_LINES, PREDICTIONS, IN_THIS_FILM, MADE,
             "CHAPTERS\n" + "\n".join(chapters), SOURCES, DISCLOSURE]
    desc = "\n\n".join(paras) + "\n"

    problems = []
    if not head_ok(desc):
        problems.append("head (hook / sponsor / course) does not pass check_descriptions.head_ok")
    if SEARCH_TERM not in HOOK.split(". ")[0]:
        problems.append("search term not in the first sentence")
    if len(desc) > LIMIT:
        problems.append(f"{len(desc)} characters (limit {LIMIT})")
    if "corrections get pinned" in desc.lower() or "buymeacoffee" in desc.lower():
        problems.append("old error line or donation link")
    for p in ("<", ">"):
        if p in desc:
            problems.append(f"YouTube rejects {p!r} in descriptions")
    tags, tag_len, tag_problems = check_tags()
    problems += [f"tags: {p}" for p in tag_problems]

    with open(os.path.join(HERE, "beschreibung.txt"), "w") as f:
        f.write(desc)
    print(f"timing: {tp}")
    print(f"beschreibung.txt: {len(desc)} characters, {len(chapters)} chapters")
    print("\n".join("  " + c for c in chapters))
    print(f"tags.txt: {len(tags)} tags, {tag_len} characters")
    if problems:
        print("PROBLEMS:\n  " + "\n  ".join(problems))
        return 1
    print("OK: head, search term, length, chapters, tags")
    return 0


if __name__ == "__main__":
    sys.exit(main())
