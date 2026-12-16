#!/usr/bin/env python3
"""Film 105 · extra map shapes for lib/f105_kit.mjs (same format as data/countries.json of film 102: {id: {name, rings: [[lon, lat, …]]}}).
  python3 -I tools/mapdata105.py STATES_TOPOJSON WORLD_TOPOJSON > data/shapes105.json
STATES_TOPOJSON = us-atlas@3 states-10m.json (ISC; US Census Bureau cartographic boundaries, public domain), WORLD_TOPOJSON = world-atlas
countries-50m.json (Natural Earth, public domain; a copy lives in films/07-the-limits-of-physics/code/data/). Writes the 50 US states + DC as
US-XX (postal code) and the countries Film 105 needs that film 102's file lacks (GHA Ghana, RUS Russia, plus West African neighbours for context).
Douglas-Peucker simplified, 2 decimals."""
import json, sys

POST = {'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA', 'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE',
        'District of Columbia': 'DC', 'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA',
        'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD', 'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN',
        'Mississippi': 'MS', 'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM',
        'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK', 'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI',
        'South Carolina': 'SC', 'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT', 'Virginia': 'VA', 'Washington': 'WA',
        'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY'}
WORLD = {'Ghana': 'GHA', 'Russia': 'RUS', "Côte d'Ivoire": 'CIV', 'Togo': 'TGO', 'Burkina Faso': 'BFA', 'Nigeria': 'NGA', 'Benin': 'BEN', 'Mali': 'MLI'}

def decode(topo):
    tr = topo.get('transform'); arcs = []
    for a in topo['arcs']:
        x = y = 0; pts = []
        for p in a:
            if tr: x += p[0]; y += p[1]; pts.append((x * tr['scale'][0] + tr['translate'][0], y * tr['scale'][1] + tr['translate'][1]))
            else: pts.append((p[0], p[1]))
        arcs.append(pts)
    def ring(idx):
        out = []
        for i in idx:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            out.extend(a if not out else a[1:])
        return out
    def rings(g):
        if g['type'] == 'Polygon': return [ring(r) for r in g['arcs']]
        if g['type'] == 'MultiPolygon': return [ring(r) for poly in g['arcs'] for r in poly]
        return []
    return rings

def dp(pts, tol):
    if len(pts) < 4: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); (x0, y0), (x1, y1) = pts[a], pts[b]; dx, dy = x1 - x0, y1 - y0; L = (dx * dx + dy * dy) ** .5 or 1e-12
        best, bi = -1, -1
        for i in range(a + 1, b):
            d = abs(dy * (pts[i][0] - x0) - dx * (pts[i][1] - y0)) / L
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]

def area(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2

def shapes(path, names, key, tol, min_area):
    topo = json.load(open(path)); rings = decode(topo); obj = next(iter(v for k, v in topo['objects'].items() if k in ('states', 'countries')))
    out = {}
    for g in obj['geometries']:
        nm = g.get('properties', {}).get('name')
        if nm not in names: continue
        rs = []
        for r in rings(g):
            if area(r) < min_area: continue
            m = len(r) // 2; r = dp(r[:m + 1], tol) + dp(r[m:], tol)[1:]   # closed ring: simplify the two halves (first == last point)
            if names[nm] == 'RUS': r = [(x + 360 if x < -100 else x, y) for x, y in r]   # Chukotka east of 180°: keep Russia continuous (no band across the map)
            if len(r) >= 4: rs.append([round(v, 2) for p in r for v in p])
        out[key(names[nm])] = {'name': nm, 'rings': rs}
    return out

if __name__ == '__main__':
    st, wd = sys.argv[1], sys.argv[2]
    res = shapes(st, POST, lambda c: 'US-' + c, .02, .004)
    res.update(shapes(wd, WORLD, lambda c: c, .03, .01))
    json.dump({'src': 'us-atlas@3 states-10m (ISC; US Census Bureau, public domain) · world-atlas countries-50m (Natural Earth, public domain) · simplified, Film 105',
               'shapes': res}, sys.stdout, separators=(',', ':'))
