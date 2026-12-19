"""Build data/occupations.json: AI exposure per US occupation (SOC) with wave and tasks.

Sources (downloaded to a folder given as argv[1]):
- job_exposure.csv, task_penetration.csv: Anthropic Economic Index, labor_market_impacts/2026_12 (CC BY 4.0, O*NET data USDOL/ETA)
- onet_tasks.csv: Anthropic Economic Index release_2025_03_27/onet_task_statements.csv (O*NET, CC BY 4.0)
- gpts_occ.csv: OpenAI "GPTs are GPTs" data/occ_level.csv (MIT)
- bls.csv: Anthropic Economic Index release_2025_02_10/bls_employment_may_2023.csv
"""
import csv, json, sys, statistics, collections, re, os

src = sys.argv[1]
out = sys.argv[2]

ROBOT_PREFIXES = ("53-3", "53-7", "51-")  # driving, material moving, production: exposed to robots/autonomy, not chat
def norm(t): return re.sub(r"[^a-z0-9 ]", "", t.lower()).strip()

obs = {r["occ_code"]: (r["title"], float(r["observed_exposure"])) for r in csv.DictReader(open(f"{src}/job_exposure.csv"))}
theo = collections.defaultdict(list)
for r in csv.DictReader(open(f"{src}/gpts_occ.csv")):
    theo[r["O*NET-SOC Code"][:7]].append((float(r["dv_rating_beta"]) + float(r["human_rating_beta"])) / 2)
pen = {norm(r["task"]): float(r["penetration"]) for r in csv.DictReader(open(f"{src}/task_penetration.csv"))}
tasks = collections.defaultdict(list)
for r in csv.DictReader(open(f"{src}/onet_tasks.csv")):
    code = r["O*NET-SOC Code"][:7]
    p = pen.get(norm(r["Task"]))
    if p is not None and r["Task Type"] == "Core":
        tasks[code].append((p, r["Task"]))
emp = {}
for r in csv.DictReader(open(f"{src}/bls.csv")):
    pass  # file is by major group only; kept for weighting by group

def wave(t, o, code):
    if o >= 0.30: return 1
    if t >= 0.45 or o >= 0.12: return 2
    if t >= 0.25 or code.startswith(ROBOT_PREFIXES): return 3
    return 4

WAVES = {
    1: {"name": "Wave 1", "years": "2025–2028", "label": "already underway"},
    2: {"name": "Wave 2", "years": "2029–2033", "label": "next in line"},
    3: {"name": "Wave 3", "years": "2034–2040", "label": "when robots and agents mature"},
    4: {"name": "Wave 4", "years": "after 2040", "label": "among the last"},
}
occ = {}
for code, (title, o) in obs.items():
    t = statistics.mean(theo[code]) if theo.get(code) else None
    if t is None: continue
    ts = sorted(set(tasks.get(code, [])), reverse=True)
    occ[code] = {
        "title": title,
        "theoretical": round(t, 3),
        "observed": round(o, 3),
        "wave": wave(t, o, code),
        "robot_exposed": code.startswith(ROBOT_PREFIXES),
        "tasks_ai_does": [x[1] for x in ts if x[0] >= 0.25][:5],
        "tasks_still_human": [x[1] for x in sorted(ts) if x[0] <= 0.02][:5],
    }
# percentile ranks for "more exposed than X % of jobs"
score = {c: 0.5 * v["theoretical"] + 0.5 * v["observed"] for c, v in occ.items()}
ranked = sorted(score.values())
for c, v in occ.items():
    v["exposure_percentile"] = round(100 * sum(1 for s in ranked if s < score[c]) / len(ranked))
json.dump({"waves": WAVES, "sources": [
    "Anthropic Economic Index, labor market impacts, Dec 2026 (observed exposure), CC BY 4.0",
    "Eloundou et al., GPTs are GPTs (theoretical exposure, beta), MIT",
    "O*NET task statements, USDOL/ETA, CC BY 4.0"], "occupations": occ},
    open(out, "w"), indent=1, ensure_ascii=False)
c = collections.Counter(v["wave"] for v in occ.values())
print(len(occ), "occupations; waves", dict(sorted(c.items())), "; with task lists", sum(1 for v in occ.values() if v["tasks_ai_does"] or v["tasks_still_human"]))
