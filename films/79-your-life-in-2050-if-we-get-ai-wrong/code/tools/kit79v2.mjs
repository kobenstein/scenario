// Film 79 v2 · kit gallery (the v2 additions: cylinder, street50 variants, v2 explainers). One still per plate into $OUT
// (default /tmp/claude-0/f79v2/kit/) + a half-size copy s_<name>.jpg; then build a sheet with ffmpeg tile (see docs/BRIEF-builders.md).
// usage: node tools/kit79v2.mjs [name,name…] [--t 12.3]
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
import { W, H } from '../engine.mjs';
import { finish } from '../lib/f10_editorial.mjs';
import * as K from '../lib/f79_kit.mjs';
import * as Y from '../lib/f79_cyl.mjs';
import * as S5 from '../lib/f79_street50.mjs';
import * as X2 from '../lib/f79_x2.mjs';
const OUT = (process.env.OUT || '/tmp/claude-0/f79v2/kit/').replace(/\/?$/, '/'); fs.mkdirSync(OUT, { recursive: true });
const { cam3 } = K;
export const PLATES = {
  cylinder: (c, t) => { K.dusk(c, t); Y.cylinder(c, t, 330, 330, 220, { rot: .2, loaded: 2 }); Y.cylinder(c, t, 860, 330, 220, { rot: .5, tilt: .6, loaded: 0, lit: [0, 1, 1, 1, 1, 1] }); Y.cylinder(c, t, 1450, 330, 220, { rot: 1.1, loaded: 1, spd: 22 });
    Y.clockToCyl(c, t, 330, 820, 180, .5, {}); Y.clockToCyl(c, t, 760, 820, 180, .15, {}); Y.bulletSide(c, 1150, 820, 1.4, {}); Y.revolverTop(c, t, 1620, 820, .8, {}); },
  st_empty: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('empty'), { v: 'empty', clock: { x: 960, y: 1040, s: .9 } }),
  st_machine: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('machine'), { v: 'machine', gone: 1 }),
  st_overgrown: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('overgrown'), { v: 'overgrown', swing: 1 }),
  st_dark: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('dark'), { v: 'dark', alert: 1 }),
  st_fading: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('fading'), { v: 'fading', fade: (i) => (i % 3 === 0 ? .55 : 0) }),
  st_today: (c, t) => S5.street50(c, t, cam3({ z: -300, y: -20 }), S5.look('today'), { v: 'today' }),
  x_plan: (c, t) => { K.dusk(c, t); X2.plan(c, t, { x: W / 2, y: H / 2, s: 1, lit: 7, clock: 1 }); },
  x_table: (c, t) => { K.dusk(c, t); X2.table(c, t, { x: W / 2, y: H * .5, s: 1, felt: 1, seats: 1, you: 1, players: 1, asked: 0 }); Y.cylinder(c, t, W / 2, H * .5, 90, { loaded: 3, tilt: .5 }); },
  x_scale: (c, t) => { K.dusk(c, t); X2.scale100(c, t, { x0: 260, x1: 1660, y: 560, u: 1, marks: [{ v: 10, lab: 'MEDIAN 10 %' }, { v: 18, lab: 'AVERAGE 18 %', hot: true }, { v: 100 / 6, lab: '1 IN 6', ring: true }] }); },
  x_board: (c, t) => { K.dusk(c, t); X2.board(c, t, { u: 1 }); },
  x_ways: (c, t) => { K.dusk(c, t); X2.fourWays(c, t, { u: 1, hi: 0 }); },
  x_ladder: (c, t) => { K.dusk(c, t); X2.ladder(c, t, { u: 1 }); },
  x_waffle: (c, t) => { K.dusk(c, t); X2.waffle(c, t, { x: 560, y: 220, n: 100, hot: 77, split: 47, u: 1, labels: ['SLOW DOWN 47 %', 'STOP 30 %'] }); },
  x_residents: (c, t) => { K.dusk(c, t); X2.residents(c, t, { x: W / 2, y: 800, w: 1200, n: 12, lit: (i) => (i < 6 ? 1 : 0), you: 4 }); X2.quote(c, t, { x: 300, y: 260, w: 1320, text: 'human extinction or similarly permanent and severe disempowerment', who: 'THE SURVEY QUESTION · AI IMPACTS · ESPAI 2024', u: 1 }); },
};
const argv = process.argv.slice(2), ti = argv.indexOf('--t'), T0 = ti >= 0 ? Number(argv[ti + 1]) : 12.3;
const names = argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--t');
const want = names ? names.split(',') : Object.keys(PLATES);
const cv = createCanvas(W, H), ctx = cv.getContext('2d'), small = createCanvas(960, 540), sx = small.getContext('2d');
for (const k of want) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#060a24'; ctx.fillRect(0, 0, W, H);
  try { PLATES[k](ctx, T0); } catch (e) { console.error(k, e.stack); continue; }
  finish(ctx, T0, K.PRINT79);
  fs.writeFileSync(OUT + k + '.jpg', await cv.encode('jpeg', 88));
  sx.drawImage(cv, 0, 0, 960, 540); fs.writeFileSync(OUT + 's_' + k + '.jpg', await small.encode('jpeg', 85));
  console.log(OUT + k + '.jpg');
}
