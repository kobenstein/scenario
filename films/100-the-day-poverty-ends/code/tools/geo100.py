#!/usr/bin/env python3
"""Build data/geo100.json for film 100 from Natural Earth (public domain) GeoJSON.
usage: python3 -I geo100.py NE_DIR OUT.json
- land: ne_110m_land rings (no Antarctica, no specks), Douglas-Peucker simplified, 2 decimals
- countries: named outlines (ne_50m for small / close-up countries, ne_110m for the rest)
- continents: union of ne_110m countries per CONTINENT by cancelling shared edges (no shapely needed)
- groups: country lists for region highlights (West Africa, East + South Asia)
"""
import json, sys, math, collections

NE, OUT = sys.argv[1], sys.argv[2]
load = lambda f: json.load(open(f'{NE}/{f}.geojson'))

def dp(pts, tol):
    if len(pts) < 4: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); (x1, y1), (x2, y2) = pts[a], pts[b]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy); best, bi = -1, -1
        for i in range(a + 1, b):
            x, y = pts[i]; d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / L if L > 1e-9 else math.hypot(x - x1, y - y1)
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]

def area(r): return abs(sum(r[i][0] * r[(i + 1) % len(r)][1] - r[(i + 1) % len(r)][0] * r[i][1] for i in range(len(r)))) / 2

def rings(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates'][0]]
    return [p[0] for p in geom['coordinates']]

def clean(r, tol, nd=2):
    r = r[:-1] if r[0] == r[-1] else r
    s = dp(r + [r[0]], tol)[:-1] if tol > 0 else r
    out = []
    for x, y in s:
        p = [round(x, nd), round(y, nd)]
        if not out or out[-1] != p: out.append(p)
    return out

# ---- land (world map)
land = []
for f in load('ne_110m_land')['features']:
    for r in rings(f['geometry']):
        if max(p[1] for p in r) < -55: continue          # Antarctica
        if area(r) < 1.5: continue                       # specks
        land.append(clean(r, .12))

# ---- countries
c110 = {f['properties']['NAME']: f for f in load('ne_110m_admin_0_countries')['features']}
c50 = {f['properties']['NAME']: f for f in load('ne_50m_admin_0_countries')['features']}
WANT50 = {   # key: (NE name, simplify tolerance in degrees, min ring area)
    'togo': ('Togo', .01, 0), 'benin': ('Benin', .02, 0), 'ghana': ('Ghana', .02, 0), 'burkina': ('Burkina Faso', .03, 0),
    'niger': ('Niger', .04, 0), 'nigeria': ('Nigeria', .03, 0), 'mali': ('Mali', .05, 0), 'ivorycoast': ("Côte d'Ivoire", .03, 0),
    'liberia': ('Liberia', .03, 0), 'sierraleone': ('Sierra Leone', .03, .01), 'guinea': ('Guinea', .03, .01), 'guineabissau': ('Guinea-Bissau', .03, .02),
    'senegal': ('Senegal', .03, 0), 'gambia': ('Gambia', .02, 0), 'mauritania': ('Mauritania', .05, 0), 'cameroon': ('Cameroon', .04, 0),
    'chad': ('Chad', .05, 0), 'kenya': ('Kenya', .03, .01), 'india': ('India', .04, .05), 'mexico': ('Mexico', .06, .05),
    'barbados': ('Barbados', .002, 0), 'indonesia': ('Indonesia', .07, .1), 
}
countries = {}
for k, (nm, tol, amin) in WANT50.items():
    f = c50.get(nm)
    if not f: raise SystemExit('missing ' + nm)
    rs = [clean(r, tol, 3) for r in rings(f['geometry']) if area(r) >= amin]
    countries[k] = [r for r in rs if len(r) >= 3]

# ---- groups for highlights (ne_110m outlines, keyed by ISO_A3)
def g110(pred, tol=.1):
    out = {}
    for nm, f in c110.items():
        p = f['properties']
        if pred(p): out[p['ADM0_A3'].lower()] = [clean(r, tol) for r in rings(f['geometry']) if area(r) >= .05]
    return out
eastsouth = g110(lambda p: p['CONTINENT'] == 'Asia' and p['REGION_WB'] in ('East Asia & Pacific', 'South Asia'), .12)
westaf = [k for k in ('mauritania', 'senegal', 'gambia', 'guineabissau', 'guinea', 'sierraleone', 'liberia', 'ivorycoast', 'mali', 'burkina', 'ghana', 'togo', 'benin', 'niger', 'nigeria')]

# ---- continents by cancelling shared edges (ne_110m is topologically consistent)
def union(polys):
    cnt = collections.Counter(); seq = []
    key = lambda p: (round(p[0], 5), round(p[1], 5))
    for r in polys:
        r = r[:-1] if r[0] == r[-1] else r
        for i in range(len(r)):
            a, b = key(r[i]), key(r[(i + 1) % len(r)])
            if a == b: continue
            cnt[frozenset((a, b))] += 1; seq.append((a, b))
    nxt = {}
    for a, b in seq:
        if cnt[frozenset((a, b))] == 1: nxt.setdefault(a, []).append(b)
    out, used = [], set()
    for a in list(nxt):
        for b0 in nxt[a]:
            if (a, b0) in used: continue
            ring = [a]; cur, nb = a, b0
            while (cur, nb) not in used:
                used.add((cur, nb)); ring.append(nb); cur = nb
                cand = [x for x in nxt.get(cur, []) if (cur, x) not in used]
                if not cand: break
                nb = cand[0]
            if len(ring) > 3: out.append([list(p) for p in ring])
    return out
cont = collections.defaultdict(list)
for nm, f in c110.items():
    p = f['properties']; c = p['CONTINENT']
    if c in ('Antarctica', 'Seven seas (open ocean)'): continue
    cont[c] += rings(f['geometry'])
NAMES = {'Africa': 'africa', 'Europe': 'europe', 'Asia': 'asia', 'North America': 'namerica', 'South America': 'samerica', 'Oceania': 'australia'}
continents = {}
for c, k in NAMES.items():
    rs = sorted(union(cont[c]), key=area, reverse=True)
    rs = [clean(r, .15) for r in rs if area(r) > (3 if k != 'australia' else 1)]
    continents[k] = rs
json.dump({'source': 'Natural Earth (public domain) 1:110m admin-0 (continents, regions), 1:50m admin-0 (countries)', 'countries': countries,
           'continents': continents, 'eastsouthasia': eastsouth, 'westafrica': westaf}, open(OUT, 'w'), separators=(',', ':'))
n = lambda rs: sum(len(r) for r in rs)

for k, v in countries.items(): print(' ', k, len(v), 'rings', n(v), 'pts')
for k, v in continents.items(): print(' continent', k, len(v), 'rings', n(v), 'pts', [len(r) for r in v[:4]])
print(' eastsouthasia', len(eastsouth), sum(n(v) for v in eastsouth.values()), 'pts')
import os; print('bytes', os.path.getsize(OUT))
