// Film 115 · beats: read the picture out of the scenes, row by row, for docs/shots.md (tools/shots115.py).
//   node tools/beats115.mjs  →  data/beats.json  { rowId: { type, shot, shows } }
// For every row (data/rows.json, timed by the real timing file): the shot that covers the row start (its id, type and stage, i.e. the
// kit drawing its background uses), and the labels / names / numbers / quotes that appear on that row (elements whose anchor falls inside
// the row). So the shot table can never drift from the film.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const CODE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
process.chdir(CODE);
const { build } = await import(path.join(CODE, 'film.mjs'));
const K = await import(path.join(CODE, 'lib/f115_kit.mjs'));
const f = await build();
const R = f.R, L = f.list;
const ids = Object.keys(R).sort((a, b) => R[a] - R[b]);
const STAGES = ['city', 'door', 'room', 'dna', 'archive', 'bench', 'sky', 'crowd', 'glassCase', 'chart', 'maya', 'pages', 'balls', 'planets', 'entryCard', 'grid', 'coins', 'padlock'];
const stageOf = (sp) => {
  const src = [sp.bg, ...(sp.els || []).map((e) => e.f)].filter(Boolean).map(String).join('\n');
  const hit = STAGES.find((n) => new RegExp(`\\b(K\\.)?${n}\\(`).test(src));
  if (hit) return hit;
  if ((sp.els || []).some((e) => e.k === 'grid')) return 'grid';
  if ((sp.els || []).some((e) => e.k === 'say' || (e.k === 'fn' && /quotePlate/.test(String(e.f))))) return 'quote';
  if ((sp.els || []).some((e) => e.k === 'name')) return 'name';
  return 'night';
};
const textOf = (e) => (e.k === 'name' ? `${e.n} (${e.role})` : e.k === 'num' ? `${e.pre || ''}${e.v}${e.suf || ''}` : e.k === 'icon' ? `[${e.n}]` : e.k === 'disc' ? '[machine]'
  : e.k === 'say' ? '«VO words»' : e.k === 'grid' ? `[grid ${e.n || 270}]` : e.k === 'fig' ? `[${e.who}]` : typeof e.s === 'string' ? e.s : '');
const out = {};
for (let i = 0; i < ids.length; i++) {
  const id = ids[i], t0 = R[id], t1 = i + 1 < ids.length ? R[ids[i + 1]] : f.T.duration;
  const s = L.find((x) => t0 + .05 >= x.a && t0 + .05 < x.b) || L[L.length - 1];
  const h = { ...s.h, id: s.id };
  const shows = [];
  for (const e of s.spec.els || []) {
    let a; try { a = K.at(h, e.at, h.a); } catch { a = null; }
    if (a == null || !(a >= t0 - .3 && a < t1 - .3)) continue;
    const tx = textOf(e); if (tx && !shows.includes(tx)) shows.push(tx);
  }
  out[id] = { type: s.type, shot: `${s.id} · ${stageOf(s.spec)}`, shows: shows.join(' · ').replace(/\|/g, '/') };
}
fs.writeFileSync(path.join(CODE, 'data/beats.json'), JSON.stringify(out, null, 0));
console.log(`beats: ${Object.keys(out).length} rows, ${L.length} shots → data/beats.json`);
