#!/usr/bin/env node
// Which 800-frame shards (tools/shards.sh grid) must be re-rendered after the clips arrive? Prints their indices, one per line.
//   node tools/affected.mjs OLD_TIMING.json NEW_TIMING.json [SHARD=800]
// = every shard within ±3 s of a clip slot (footage, lower third, HUD fade) + everything from the first moment the new timing differs
// from the old one (real clip lengths shift all later rows).
import { timing } from '../lib/kit.mjs';
const [, , oldF, newF, sh = '800'] = process.argv, SHARD = Number(sh), N = timing(newF), O = timing(oldF);
const total = Math.round(N.duration * 30), nS = Math.ceil(total / SHARD), hit = new Set();
const mark = (t0, t1) => { for (let i = 0; i < nS; i++) if (i * SHARD < t1 * 30 && (i + 1) * SHARD > t0 * 30) hit.add(i); };
for (const id of ['C1', 'C2', 'C3', 'C4', 'C6']) { const c = N.clip(id); if (c) mark(c.start - 3, c.end + 3); }
let first = null;
for (const id of ['C1', 'C2', 'C3', 'C4', 'C6']) { const a = O.clip(id), b = N.clip(id); if (a && b && (Math.abs(a.start - b.start) > .03 || Math.abs(a.end - b.end) > .03) && (first == null || b.start < first)) first = b.start; }
if (first == null && Math.abs(O.duration - N.duration) > .03) first = 0;
if (first != null) mark(first - 3, 1e9);
console.log([...hit].sort((a, b) => a - b).join('\n'));
