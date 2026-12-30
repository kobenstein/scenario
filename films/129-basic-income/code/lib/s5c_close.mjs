// The floor closes over the hole and you stand in the middle of it (5.64), half the light goes out (5.65). Then you look back: everybody here has something to work with (5.66), only two at the far edge have not (5.67).
import { form, lin, mix, P, personF, personS, personT, q4, rgba, s2, sh, stage, STRIDE, W, xo } from '../../../../bausatz/index.mjs';
import { chances, clod, crowd, floorEye, pillar, WHO } from './signs.mjs';
import { floorWords } from './s2_parts.mjs';
import { extra } from './s3b_parts.mjs';
import { nightfall, rect, settle } from './s4_parts.mjs';
import { couple, gardenBench, INK, lit, stars, turnInto, walksOn } from './s5c_parts.mjs';

// ── 5.64, 5.65 · the hole closes (the same floor as in 5.58) ──
const FLOOR = { x0: -14, x1: 15, z0: -6, z1: 40, plank: 0.55, long: 3.6, seed: 1, tones: ['#33404e', '#b57f2c', '#f2cf78'], fog: '#0b1d36' };
const HOLE = { x: 0.7, z: 7.6 };
const luck = chances(FLOOR.seed, 199);
const pick = (i, k) => luck[(((i * 31 + k * 17) % 199) + 199) % 199];
const YOU = 6.9; // metres in front of the camera's zero, where you walk
const closeStage = (t, s) => {
  const up = lin(s.a - 0.5, s.b + 0.8, t);
  const rise = s2(up);
  return stage({ x: mix(0.35, 0.6, rise), h: mix(4.7, 3.7, rise), d: mix(7, 8.2, up), yh: mix(-110, 210, rise), f: 1700 });
};
const youAt = (t, s) => mix(-3.0, 0.75, lin(s.a - 0.1, s.w('dollars') + 0.1, t));
export const closeShot = (ctx, t, s) => {
  const S = closeStage(t, s);
  ctx.drawImage(lit('above the floor', W, 1500, [[1000, 640, 330, 2.6, 0.5]], { stops: [[0, INK], [0.35, '#0f1d44'], [0.65, '#2b4468'], [1, '#c79a62']], seed: 641 }), 0, S.yh - 660, W, 1500);
  if (S.yh > 0) stars(ctx, t, { h: Math.max(20, S.yh - 30), count: 50, seed: 642 });
  for (const [x, z, kind, seed] of [[-9, 60, 'houses', 3], [13, 66, 'town', 5]]) clod(ctx, ...S.pt(x, 3.4 + 0.12 * Math.sin(t + seed), z), 6 * S.k(z), { kind, seed, haze: 0.6, den: 1 });
  const done = lin(s.a - 0.45, s.w('dollars') - 0.15, t);
  // new pillars first, then the boards come up onto them, just before your feet
  for (const [i, [x, z]] of [[-1.7, 8.8], [1.9, 9], [0.1, 6.2], [3.4, 7.2]].entries()) {
    const up = xo(lin(0.12 * i, 0.12 * i + 0.4, done));
    if (up <= 0 || done > 0.98) continue;
    const k = S.k(z);
    const [px, top] = S.pt(x, -0.1, z);
    pillar(ctx, px, top + 5 * k, 0.8 * k, 5 * k * up, { kind: i % 2 ? 'gold' : 'checks' });
  }
  floorEye(ctx, S, { ...FLOOR, light: [mix(1, 0.8, done), mix(2, 7, done), mix(11, 24, s2(done))], gone: (i, k) => {
    const [cx, cz] = [(i + 0.5) * FLOOR.plank, -6 + (k + 0.5 + pick(i, 5)) * FLOOR.long];
    if (Math.hypot((cx - HOLE.x) / 3.5, (cz - HOLE.z) / 2.2) >= 1) return 0;
    const at = 0.66 * lin(-2.9, 4.3, cx) + 0.12 * pick(i, k + 40);
    return 1 - q4(lin(at, at + 0.22, done));
  } });
  const said = settle(s.w('twenty-three') - 0.15, s.w('hundred') + 0.2, t);
  floorWords(ctx, S, '$2,300', 0.75, 2.4 - 0.7 * (1 - said), 2.5, { color: '#4a2412', align: 'center', a: Math.min(1, said * 1.6), long: 1.3 });
  // you walk onto it, stop in the middle and close your jacket
  const at = youAt(t, s);
  const k = S.k(YOU);
  const [x, y] = S.pt(at, 0, YOU);
  const h = 2.7 * k;
  form(ctx, [[x - 0.2 * k, y], [x + 0.2 * k, y], [x - 1.0 * k, y + 1.15 * k], [x - 1.5 * k, y + 1.0 * k]], rgba('#1a1230', 0.4));
  const stopped = s.w('dollars') + 0.1;
  const turn = settle(stopped, stopped + 0.4, t);
  const light = { t, look: WHO.you.look, l: 0.8, r: 0.8, shade: 0.5 };
  if (closeShot.gone); // the way on draws you
  else if (t < stopped) personS(ctx, x, y, h, { ...light, ph: ((at + 3) * 1) / (STRIDE * 2.7) + 0.4, amp: 0.95 * Math.min(1, (stopped - t) * 7) });
  else if (turn < 1) personT(ctx, x, y, h, { ...light, u: turn });
  else personF(ctx, x, y, h, { ...light, arms: 'carry', hold: settle(s.r('5.65') + 0.02, s.w('stopped') + 0.1, t), nod: -0.35 * settle(s.r('5.65') + 0.1, s.w('stopped') + 0.2, t), turn: 0.35 * settle(s.w('stopped') + 0.1, s.b, t) });
  // half of the light goes out, one lamp after the other
  const dark = 0.5 * settle(s.r('5.65') + 0.1, s.r('5.65') + 0.32, t) + 0.5 * settle(s.w('stopped') + 0.05, s.w('stopped') + 0.3, t);
  nightfall(ctx, x, y - 0.45 * h, 900, 0.72 * dark, INK);
};
const youBox = (t, s) => { const S = closeStage(t, s); const [x, y] = S.pt(youAt(t, s), 0, YOU); return [x, y, 2.7 * S.k(YOU)]; };
/** The stack and the glass lie down as two boards */
export const columnsLieDown = (columns) => turnInto({
  from: columns, lead: 0.5, dur: 1.15, fit: 'w', fade: [0.1, 0.78],
  to: (t, s) => { const S = closeStage(t, s); return [-3.3, -2.2].map((x) => [S.pt(x, 0, 9.4), S.pt(x + 1.06, 0, 9.4), S.pt(x + 1.06, 0, 5.6), S.pt(x, 0, 5.6)]); },
  paint: (ctx, outline, i, share) => { const ys = outline.map(([, y]) => y); const [top, bottom] = [Math.min(...ys), Math.max(...ys)]; form(ctx, outline, i ? P.g3 : '#d8b97c', sh(0, top - 20, 0, mix(bottom, top, 0.3), i ? P.g1 : '#fff0cc', 0.85 - 0.5 * share), sh(0, bottom + 30, 0, mix(bottom, top, 0.4), '#7a4c2a', 0.4 + 0.3 * share)); },
});

// ── 5.66, 5.67 · who is on the floor ──
const metal = ['#8f9ac6', '#eef2ff', '#39427a'];
/** What they hold, origin in the hand, in the units of a body */
const TOOLS = [
  (c) => { form(c, rect(-9, -560, 18, 900), '#a8713f', sh(-12, 0, 6, 0, '#ffd9a0', 0.8)); form(c, [[-70, 330], [70, 330], [92, 440], [-92, 440]], '#d0a052', sh(-90, 320, 20, 400, '#fff0c0', 0.8)); },
  (c) => { form(c, rect(-120, 60, 240, 130), '#3c6a86', sh(-130, 50, 20, 130, '#c5e6f2', 0.8)); form(c, rect(-120, 104, 240, 12), '#1c3450'); c.strokeStyle = metal[0]; c.lineWidth = 16; c.strokeRect(-56, 8, 112, 54); },
  (c) => { form(c, rect(-9, -90, 18, 190), '#a8713f', sh(-12, 0, 6, 0, '#ffd9a0', 0.8)); form(c, rect(-64, -136, 128, 52), metal[0], sh(-70, -140, 30, -100, metal[1], 0.9)); },
  (c) => { form(c, (q) => q.roundRect(-110, 50, 220, 170, 26), '#7a4c46', sh(-120, 40, 40, 160, '#f0b98a', 0.8)); c.strokeStyle = '#4a2c3a'; c.lineWidth = 15; c.beginPath(); c.arc(0, 54, 54, Math.PI, 0); c.stroke(); },
  (c) => { form(c, (q) => q.ellipse(40, -34, 190, 26, 0, 0, 7), metal[0], sh(0, -66, 0, -24, metal[1], 0.9)); for (const x of [-60, 50, 140]) form(c, rect(x, -110, 50, 78), '#bfe4ee', sh(x - 4, 0, x + 34, 0, '#ffffff', 0.9)); },
];
const FOLK = [[-3.4, 5.4, 0], [-1.7, 8.4, 3], [-0.2, 5.6, 1], [1.4, 9.6, 2], [2.3, 6.1, 4], [3.9, 8.2, 0], [4.9, 5.5, 3], [6.5, 7.5, 1], [7.6, 5.7, 2], [8.9, 9, 0], [9.9, 6.3, 4], [-4.8, 9.4, 2], [0.3, 13, 1], [3.1, 13.4, 3], [6.2, 12.6, 2], [9.3, 13.6, 1], [11.4, 8, 3]];
const BENCH = { x: 18.2, z: 5.2 };
const folkStage = (t, s) => {
  const over = settle(s.w('want to') + 0.05, s.w('two') + 0.15, t);
  const on = lin(s.a - 0.7, s.b + 0.7, t);
  const near = lin(s.r('5.67') + 0.2, s.b + 0.7, t);
  return stage({ x: mix(1.9 + 1.4 * on, BENCH.x - 0.35, over), h: mix(2.5, 2.1, over), d: mix(1.9 - 0.4 * on, 1.1, over) - 1.5 * near, yh: mix(300, 290, over), f: 1700 });
};
const WATCHER = { x: 1.05, z: 0.35 };
const watcherAt = (t, s) => { const S = folkStage(t, s); return [S.X(WATCHER.x, WATCHER.z), S.Y(0, WATCHER.z), 1.8 * S.k(WATCHER.z)]; };
const drawBench = (ctx, S, t, bare = false) => {
  const k = S.k(BENCH.z);
  const [x, y] = S.pt(BENCH.x, 0, BENCH.z);
  form(ctx, (q) => q.ellipse(x, y + 0.02 * k, 1.35 * k, 0.16 * k, 0, 0, 7), rgba(INK, 0.45));
  gardenBench(ctx, x, y, 1.8 * k, { den: 0.75, sitters: bare ? null : (c) => couple(c, x, y + 0.04 * k, 1.8 * k, { t, l: 0.7, r: 0.6 }) });
};
export const folkShot = (ctx, t, s) => {
  const S = folkStage(t, s);
  ctx.drawImage(lit('over the floor', 3000, 1500, [[900, 700, 400, 2.4, 0.5]], { stops: [[0, INK], [0.35, '#101d4a'], [0.65, '#33406e'], [1, '#d3a164']], seed: 643 }), -(S.x - 1.9) * 50 - 200, S.yh - 690, 3000, 1500);
  stars(ctx, t, { x: -(S.x * 24) % 400 - 100, w: W + 700, h: S.yh - 30, count: 70, seed: 644 });
  floorEye(ctx, S, { x0: -9.9, x1: 20.35, z0: -3, z1: 24, light: [mix(3.4, BENCH.x, lin(6, 17, S.x)), 6, 8], tones: ['#3a3350', '#b57f2c', '#f6d586'], fog: '#15204c', seed: 4, edge: 0.1 });
  for (const [x, z, tool] of FOLK.toSorted((a, b) => b[1] - a[1])) {
    const k = S.k(z);
    const [px, py] = S.pt(x, 0, z);
    if (px < -200 || px > W + 200) continue;
    const i = Math.round(x * 3 + 20);
    const who = crowd(i);
    form(ctx, [[px - 0.18 * k, py], [px + 0.18 * k, py], [px + 0.1 * k, py + 0.5 * k], [px - 0.4 * k, py + 0.5 * k]], rgba(INK, 0.35));
    extra(ctx, `g folk ${i} ${tool}`, px, py, (1.74 + 0.12 * (i % 3) / 2) * k, 0.018 * Math.sin(t * 1.4 + i), (c) => personF(c, 0, 0, 1000, { look: who.look, hair: who.hair, turn: ((i * 7) % 9) / 9 - 0.5, arms: 'hold', raise: tool === 4 ? 0.5 : 0.12, thing: TOOLS[tool], l: 0.8, r: 0.6, shade: 0.5 }));
  }
  drawBench(ctx, S, t, folkShot.gone);
  const [x, y, h] = watcherAt(t, s);
  if (x > -500 && !folkShot.gone) personF(ctx, x, y, h, { t, look: WHO.you.look, back: 1, away: 0.75, turn: 0.35 + 0.25 * lin(s.w('want to') - 0.2, s.w('want to') + 0.4, t), arms: 'pocket', l: 0.35, r: 0.9, shade: 0.7 });
  const alone = settle(s.r('5.67') + 0.1, s.w('done') + 0.2, t);
  nightfall(ctx, S.X(BENCH.x, BENCH.z), S.Y(0.9, BENCH.z), 1250, 0.55 * alone, INK);
};
/** You turn round on the spot and come close */
export const turnBack = walksOn({
  at: youBox, then: watcherAt, hide: [closeShot, folkShot], lead: 0.45, dur: 1.15,
  draw: (ctx, x, y, h, share, t) => { const light = { t, look: WHO.you.look, l: mix(0.8, 0.35, share), r: 0.85, shade: 0.6 }; const u = s2(lin(0.05, 0.85, share)); if (u < 0.5) personT(ctx, x, y, h, { ...light, u: 1 - 2 * u }); else personT(ctx, x, y, h, { ...light, u: 2 * u - 1, back: 1 }); },
});
/** Between the feet of the two on the screen, and the height of somebody standing there */
export const benchPlace = (t, s) => { const S = folkStage(t, s); const k = S.k(BENCH.z); return [S.X(BENCH.x, BENCH.z), S.Y(0, BENCH.z) + 0.04 * k, 1.8 * k]; };
