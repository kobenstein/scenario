#!/usr/bin/env python3
"""YouTube description for #111 "AI Insiders: 2027 Will Feel Like 10 Years" (The Good Takeoff).

Chapter times come from the film's timing.json (levels + lines), so the description can be
rebuilt whenever the cut changes (e.g. when the real interview clips replace the silent slots).
Head lines (sponsor, course, error line) are imported from tools/check_descriptions.py, so they
always match the channel check exactly (REGELN §12, §8.15).

Usage:
  python3 films/111-2027/verpackung/beschreibung.py [path/to/timing.json]
Default timing: films/111-2027/code/audio/timing.json if it exists (final master),
otherwise /tmp/claude-0/f111/audio/out/timing.json (placeholder mix).
Writes films/111-2027/verpackung/beschreibung.txt and checks tags.txt.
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

# Chapters: (anchor, title). Anchor "L:<level>" = start of that chapter level in timing.json,
# anything else = start of the one VO line whose text begins with this anchor.
CHAPTERS = [
    ("L:H", "AI in 2027: ten times this year, says Jack Clark"),
    ("L:1", "Why AI runs on a faster calendar than you"),
    ("L:2", "AI predictions 2027: March, a computer-designed pill"),
    ("On June twenty-eighth", "June: a personal cancer vaccine, AI in science"),
    ("July.", "July and November: 5 weeks of work, no staff"),
    ("L:3", "Will AI take your job in 2027? Daniel Kokotajlo"),
    ("The money seems to back", "Goldman Sachs: $1.8 trillion for AI, small job effect"),
    ("L:4", "How to get ahead of AI: get into the pilot"),
    ("December second.", "Europe's AI Act: a person stays in charge"),
    ("L:5", "Ege Erdil: AI could finish GTA 6 by end of 2027"),
    ("Gary Marcus will.", "AGI by 2027? The Gary Marcus vs Miles Brundage bet"),
    ("L:S", "What AI in 2027 means for you"),
]

HOOK = (
    "AI in 2027 will feel like ten times this year, says Anthropic co-founder Jack Clark. "
    "Here are the AI predictions for 2027 from insiders and skeptics: a Nobel-worthy discovery "
    "in April, companies with nobody on the payroll, AI research that runs on its own. "
    "Which pages of next year are firm, which are hope, and what a decade packed into one year "
    "means for your job."
)

IN_THIS_FILM = (
    "In this film: why AI keeps a calendar ten times faster than ours, the dates already set for 2027 "
    "(a computer-designed psoriasis pill, a personal skin-cancer vaccine, Europe's AI Act rules for "
    "hiring and loans), what Daniel Kokotajlo, Goldman Sachs and Ege Erdil expect for AI and jobs, "
    "and the bet between Gary Marcus and Miles Brundage on AGI by the end of 2027."
)

DISCLOSURE = (
    "Disclosure: this film was made with the help of Claude, an A.I. model made by Anthropic, "
    "whose co-founders Jack Clark and Jared Kaplan are quoted in it. Anthropic had no editorial input. "
    "Facts as of Dec 24, 2026."
)

MADE = ("Every animation in this film was built from scratch for it, in code. The narration uses a "
        "synthetic voice. Sources are listed below. " + ERROR_LINE)

QUESTION = "Which side of the bet would you back? Tell us below."

SOURCES = """SOURCES

Jack Clark and Anthropic
• Sky News interview, Dec 15, 2026: https://www.youtube.com/watch?v=4JYEDaWYfY0
• Interview transcript: https://vanja.io/get-some-sleep-2027/
• Dealroom, Dec 16, 2026: https://dealroom.co/news/182209-anthropic-s-clark-ai-in-2027-will-feel-like-10-times-this-year/
• Import AI 458, Clark's predictions: https://jack-clark.net/2026/05/26/import-ai-458-reckoning-with-the-future-and-a-singularity-story/
• Nature, Jared Kaplan, Dec 11, 2026: https://www.nature.com/articles/d41586-026-04061-4
• The Next Web, Dec 14, 2026: https://thenextweb.com/news/jared-kaplan-ai-discoveries-2027-nature-amodei-thin-skin

The AI calendar
• METR, Q4 2026 capability update: https://metr.org/blog/2026-11-20-q4-2026-capability-update/

Medicine in 2027
• Takeda, FDA priority review: https://www.takeda.com/newsroom/newsreleases/2026/fda-priority-review-zasocitinib-psoriasis/
• Takeda, head-to-head study: https://www.newswire.ca/news-releases/takeda-s-zasocitinib-achieved-significantly-greater-complete-skin-clearance-than-deucravacitinib-in-phase-3-psoriasis-study-promising-to-redefine-oral-treatment-expectations-816683667.html
• Schrödinger, how the pill was designed: https://www.schrodinger.com/design-of-a-highly-selective-allosteric-picomolar-tyk2-inhibitor-using-novel-fep-strategies/
• Merck, Dec 22, 2026: https://www.merck.com/news/merck-and-moderna-receive-u-s-fda-priority-review-for-intismeran-autogene-plus-keytruda-pembrolizumab-as-adjuvant-therapy-for-completely-resected-stage-iib-iv-melanoma/
• Moderna, AI picks the targets: https://modernatx.com/media-center/all-media/blogs/advancing-fight-against-cancer

AI and jobs
• Dwarkesh Podcast, Kokotajlo and Erdil: https://www.dwarkesh.com/p/daniel-kokotajlo-ege-erdil
• Lex Fridman, Kokotajlo transcript: https://lexfridman.com/daniel-kokotajlo-transcript
• Goldman Sachs Research, Nov 13, 2026: https://www.goldmansachs.com/insights/articles/the-global-economy-is-forecast-to-grow-2-point-8-percent-in-2027-as-oil-prices-decline

Rules
• EU AI Act: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
• AI Act, Article 14: https://artificialintelligenceact.eu/article/14/

The bet
• Gary Marcus and Miles Brundage: https://garymarcus.substack.com/p/where-will-ai-be-at-the-end-of-2027
• Gary Marcus at GITEX, Dec 2026: https://saudishopper.com.sa/en/gary-marcus-gitex-2026/

ORIGINAL FOOTAGE
• Jack Clark, Institute for Ethics in AI (University of Oxford): https://www.youtube.com/watch?v=8zIcP5WlShw
• Daniel Kokotajlo, Lex Fridman Podcast: https://www.youtube.com/watch?v=69lmLakvDdE
• Ege Erdil and Dwarkesh Patel, Dwarkesh Podcast: https://www.youtube.com/watch?v=TbKkN1cesTo"""

# Sponsors: regeln/sponsoren-aktiv.md read for 25.12.2026 -> no bookings, so no sponsor link
# beyond the Passionfroot line. Add one here (paragraph after the course line) if that changes.
SPONSOR_LINES = []


def timing_path():
    if len(sys.argv) > 1:
        return sys.argv[1]
    final = os.path.join(HERE, "..", "code", "audio", "timing.json")
    return final if os.path.exists(final) else "/tmp/claude-0/f111/audio/out/timing.json"


def tc(sec):
    s = int(sec)  # floor: a chapter never starts after its first word
    return f"{s // 3600}:{s % 3600 // 60:02d}:{s % 60:02d}" if s >= 3600 else f"{s // 60}:{s % 60:02d}"


def chapter_lines(t):
    vo = [ln for ln in t["lines"] if ln.get("kind") == "vo"]
    rows = []
    for anchor, title in CHAPTERS:
        if anchor.startswith("L:"):
            start = t["levels"][anchor[2:]]["start"]
        else:
            hits = [ln for ln in vo if ln["text"].startswith(anchor)]
            if len(hits) != 1:
                sys.exit(f"Anchor {anchor!r}: {len(hits)} matching lines (need exactly 1)")
            start = hits[0]["start"]
        rows.append([start, title])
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
    paras = [HOOK, SPONSOR, COURSE, *SPONSOR_LINES, IN_THIS_FILM, DISCLOSURE, MADE,
             "CHAPTERS\n" + "\n".join(chapters), QUESTION, SOURCES]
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
    print(f"timing: {tp} ({t.get('version', '')})")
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
