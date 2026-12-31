// The two boards are back (5.93). What that costs: a very long freight train behind the toy locomotive, for a couple that does not exist (5.94). Each of the three couples a wagon to it (5.95), the floor carries it all (5.96, 5.97).
import { art, form, halo, lin, mix, P, personF, rgba, s2, sh, stage, type, W, H, words, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, clod, crowd, figureOf, floorEdge, placed, rail, TONE, train } from './signs.mjs';
import { above, flatOn } from './s2_parts.mjs';
import { extra } from './s3b_parts.mjs';
import { filmed, nightfall, rect, settle, track } from './s4_parts.mjs';
import { couple, coupleBox, gardenBench, handbag, INK, lit, outlineOfTwo, pencilHand, PRINT, stars, turnInto, upright } from './s5c_parts.mjs';
import { crowdOf, gap, goldenFloor, PAIR } from './s5c_street.mjs';

// ── 5.93 · the boards are back ──
const mendStage = (t, s) => { const on = lin(s.a - 0.7, s.b + 0.8, t); return stage({ x: mix(0.18, -0.12, on), h: mix(1.75, 2.0, on), d: -(PAIR.z - mix(4.5, 5.3, on)), yh: mix(170, 215, on), f: 1700 }); };
const landings = (s) => [s.w('two of') + 0.1, s.w('at least') + 0.22];
export const mendShot = (ctx, t, s) => {
  const S = mendStage(t, s);
  ctx.drawImage(lit('mended night', W, 1500, [[960, 640, 360, 2.6, 0.5]], { stops: [[0, INK], [0.4, '#101d4a'], [0.7, '#33406e'], [1, '#c79a62']], seed: 782 }), 0, S.yh - 660, W, 1500);
  stars(ctx, t, { h: S.yh, count: 40, seed: 783 });
  goldenFloor(ctx, S);
  const boards = landings(s).map((when, side) => {
    const go = lin(when - 0.62, when, t);
    const after = Math.max(0, t - when);
    return { deep: 3.4 * (1 - go) ** 1.7 + 0.03 * Math.sin(after * 26) * Math.exp(-8 * after), tip: (side ? 0.7 : -0.9) * (1 - go), roll: 0.7 * (1 - go) * (side ? 1 : -1) };
  });
  if (boards.some(({ deep }) => Math.abs(deep) > 0.001)) gap(ctx, S, t, boards);
  for (const when of landings(s)) { const after = t - when; if (after > 0 && after < 0.6) halo(ctx, ...S.pt(when === landings(s)[0] ? -0.28 : 0.28, 0, PAIR.z - 0.9), 0.9 * S.k(PAIR.z), P.g1, 0.7 * lin(0, 0.12, after) * (1 - lin(0.12, 0.6, after)), { flat: 0.4 }); }
  crowdOf(ctx, S, t, { sit: (x, y, k) => {
    const calm = settle(landings(s)[1], landings(s)[1] + 0.45, t);
    const nudge = Math.max(0, t - landings(s)[1]);
    const lift = 0.02 * Math.sin(nudge * 18) * Math.exp(-6 * nudge);
    const feet = { amp: 0.3 * (1 - calm), ph: 0.42 * t, nod: mix(-0.45, 0.05, calm) };
    gardenBench(ctx, x, y - lift * k, 1.8 * k, { den: 1, sitters: mendShot.gone ? null : (c) => couple(c, x, y + (0.04 - lift) * k, 1.8 * k, { t, l: 0.8, r: 0.8, her: feet, him: { ...feet, ph: 0.42 * t + 0.3 } }) });
  } });
  // and their little train runs over the place
  const z = PAIR.z - 0.95;
  const k = S.k(z);
  const [, y] = S.pt(0, 0, z);
  const run = lin(s.w('as well') - 0.2, s.b + 0.75, t);
  const out = settle(s.w('at least') + 0.25, s.w('as well') + 0.1, t);
  if (out > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-20, y - 40, (W + 40) * out, 100); ctx.clip(); rail(ctx, -20, W + 20, y, 1.4); ctx.restore(); }
  const x = mix(-300, 2050, run ** 0.9);
  const size = 0.82 * k;
  form(ctx, (c) => c.ellipse(x - size * 0.6, y + 16, size * 1.4, 12, 0, 0, 7), rgba(INK, 0.3 * out));
  for (const [i, kind] of ['loco', 'wagon', 'gold'].entries()) train(ctx, x - i * size * 1.1, y, size, { kind, roll: x, t: i ? 0 : t, lights: i ? 0 : 0.7, den: 2 });
  nightfall(ctx, S.X(PAIR.x, PAIR.z), S.Y(0.8, PAIR.z), 1350, mix(0.62, 0.35, settle(landings(s)[1], landings(s)[1] + 0.8, t)), INK);
};
const mendPlace = (t, s) => { const S = mendStage(t, s); const k = S.k(PAIR.z); return [S.X(PAIR.x, PAIR.z), S.Y(0, PAIR.z) + 0.04 * k, 1.8 * k]; };
/** From the step they sit down on their bench again */
export const sitAgain = (place, shot) => turnInto({
  from: (t, s) => { const [x, y, h] = place(t, s); return [upright(x, y, 0.66 * h, h)]; }, to: (t, s) => [coupleBox(...mendPlace(t, s))], hide: [shot, mendShot], lead: 0.5, dur: 1.15, most: 1.08,
  paint: (ctx, outline, i, share, t) => { const [[x0, y0], [x1], [, y1]] = outline; const down = s2(share); couple(ctx, (x0 + x1) / 2, y1, (y1 - y0) / mix(1, 0.82, share), { t, gap: 0.32, bag: false, l: 0.7, r: 0.85, her: { sit: down, turn: mix(0.45, 0.18, share) }, him: { sit: down, turn: mix(0.45, -0.18, share) } }); const h = (y1 - y0) / mix(1, 0.82, share); ctx.save(); ctx.globalAlpha *= settle(0.75, 1, share); handbag(ctx, (x0 + x1) / 2 - 0.16 * h, y1 - 0.27 * h, 0.2 * h); ctx.restore(); },
});

// ── 5.94 · up to $190 billion a year ──
const LINE = 800;
const LOADS = [['UP TO', 'up to'], ['$190', 'hundred and'], ['BILLION', 'billion'], ['A YEAR', 'a year']];
const CAR = 470;
const SEAT = 5150;
const nightArt = () => lit('freight night', 7600, 1700, [[900, 700, 420, 2, 0.4], [2600, 700, 420, 2, 0.45], [SEAT, 640, 460, 1.4, 0.7]], { stops: [[0, INK], [0.35, '#131f52'], [0.7, '#4a4a7a'], [1, '#d3a26a']], seed: 941, den: 0.5, left: -900 });
export const freightShot = filmed(track((s) => [
  [s.a - 0.7, 460, 620, 1.1], [s.w('cost') + 0.1, 720, 600, 1.0, (u) => u], [s.w('hundred and') + 0.2, 1000, 590, 0.94, (u) => u], [s.w('a year') + 0.35, 1560, 590, 0.94, (u) => u], [s.w('to spend') + 0.1, 3900, 590, 0.98], [s.w('couple') + 0.2, SEAT - 60, 530, 1.06], [s.b + 0.7, SEAT, 520, 1.15, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(nightArt(), -900, -300, 7600, 1700);
  stars(ctx, t, { x: -400, y: -100, w: 6400, h: 560, count: 150, seed: 942 });
  for (const [x, y, w, kind, seed] of [[300, 300, 260, 'houses', 3], [1900, 240, 220, 'shop', 5], [3300, 320, 300, 'town', 6], [4300, 260, 200, 'doctor', 8]]) clod(ctx, x, y + 8 * Math.sin(t + seed), w, { kind, seed, haze: 0.6, den: 1 });
  floorEdge(ctx, -900, LINE + 6, 7600, { thick: 64, foot: 620, den: 1, light: [SEAT, 900], pillars: Array.from({ length: 13 }, (_, i) => ({ x: -500 + i * 560, kind: ['checks', 'glass', 'gold'][i % 3], w: 92 })) });
  rail(ctx, -900, 6700, LINE, 1.3);
  const roll = -150 * (t - s.a);
  const front = 330 + roll;
  train(ctx, front, LINE, 400, { kind: 'loco', flip: true, roll: -roll, t, lights: 0.9, den: 1.5 });
  for (let i = 0; i < 9; i++) {
    const x = front + 450 + i * (CAR + 30);
    const load = LOADS[i];
    form(ctx, rect(x - CAR / 2 - 34, LINE - 52, 40, 10), '#241a3a');
    if (!load) { train(ctx, x, LINE, CAR, { kind: 'gold', roll: -roll, den: 1.5, flip: true }); continue; }
    train(ctx, x, LINE, CAR, { kind: 'wagon', roll: -roll, den: 1.5, flip: true });
    const said = s.w(load[1]);
    const pop = xo(lin(said - 0.12, said + 0.4, t));
    const top = LINE - 236 - 210 * pop;
    if (pop > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(x - 260, 200, 520, LINE - 236 - 200); ctx.clip();
      form(ctx, rect(x - 214, top, 428, 230), P.g3, sh(x - 230, top - 20, x + 60, top + 150, P.g0, 0.9), sh(x + 240, top + 240, x + 40, top + 110, P.g5, 0.6));
      type(ctx, load[0], x, top + 156, { size: load[0].length > 6 ? 126 : 146, align: 'center', color: '#4a2412' });
      ctx.restore();
    }
  }
  // the two it is for
  const gone = settle(s.w('made up') - 0.12, s.w('made up') + 0.35, t);
  halo(ctx, SEAT, LINE - 200, 620, P.g1, 0.35);
  gardenBench(ctx, SEAT, LINE + 8, 640, { den: 1.5, sitters: (c) => { c.save(); c.globalAlpha *= 1 - 0.93 * gone; couple(c, SEAT, LINE + 22, 640, { t, l: 0.9, r: 0.6 }); c.restore(); } });
  outlineOfTwo(ctx, SEAT, LINE + 22, 640, { a: gone, t, width: 7 });
  words(ctx, t, [{ w: 'MADE', t: s.w('made up') }, { w: 'UP', t: s.w('up', 1) }], SEAT, 236, { size: 116, align: 'center', color: P.cream });
}, [960, 560, 1500, 0.45, INK]);

// ── 5.95 · each of them brings a wagon ──
const billArt = () => art('129g bill flat', 1500, 900, (c) => {
  form(c, rect(0, 0, 1500, 900), TONE.paper[0], sh(-60, -60, 800, 500, '#fff8e4', 0.8), sh(1560, 960, 800, 500, '#8d7090', 0.6));
  const v = chances(951, 60);
  for (let i = 0; i < 13; i++) { const y = 60 + i * 64; if (i > 4 && i < 8) continue; form(c, rect(70, y, 250 + 240 * v[i], 20), rgba(PRINT, 0.5)); form(c, rect(1030 - 120 * v[i + 20], y, 180 + 120 * v[i + 20], 20), rgba(PRINT, 0.5)); form(c, rect(50, y + 40, 1400, 3), rgba(PRINT, 0.25)); }
}, 1);
const addCam = (t, s) => { const on = lin(s.a - 0.7, s.b + 0.8, t); const sum = settle(s.w('and i had') - 0.1, s.w('added up') + 0.1, t); return above({ tilt: mix(mix(0.6, 0.72, on), 0.86, sum), rot: mix(-0.1, 0.02, on), k: mix(mix(196, 206, on), 212, sum), at: [mix(mix(1.3, 1.0, on), 1.3, sum), mix(-0.1, 0.0, sum)], px: [960, 560] }); };
const GIFTS = [['claude', 'each', 1.55], ['astra', 'of them', 3.35], ['gemini', 'way', 5.15]];
export const addShot = (ctx, t, s) => {
  const S = addCam(t, s);
  ctx.drawImage(lit('table of the bill', W, H, [[960, 480, 520, 1.6, 0.6]], { stops: [[0, '#0c1030'], [0.4, '#2a2358'], [0.75, '#7a5562'], [1, '#d9a56e']], seed: 952 }), 0, 0, W, H);
  form(ctx, flatOn(S, [[-4.9, -2.7], [5.5, -2.7], [5.5, 3.5], [-4.9, 3.5]]), rgba(INK, 0.4));
  S.floor(ctx, 0, (c) => c.drawImage(billArt(), -5, -2.8, 10.3, 6.18));
  S.floor(ctx, 0.01, (c) => { for (let x = -8; x < 9; x += 0.34) form(c, rect(x, -0.2, 0.13, 0.46), '#4a2c3a'); for (const y of [-0.12, 0.13]) form(c, rect(-8, y, 17, 0.045), TONE.steel[0]); });
  const drift = -0.34 * (t - s.a);
  const w = 1.62;
  const foot = (x) => { const [px, py] = S.p(x, 0.06, 0); return [px, py]; };
  const slant = Math.atan(Math.tan(S.rot) * Math.sin(S.tilt));
  const car = (kind, x) => { const [px, py] = foot(x); placed(ctx, px, py, 1, slant, (c) => { form(c, (q) => q.ellipse(0, 4, w * 0.5 * S.k, 0.09 * S.k, 0, 0, 7), rgba(INK, 0.35)); train(c, 0, 0, w * S.k, { kind, flip: true, roll: -x * S.k, t: kind === 'loco' ? t : 0, lights: kind === 'loco' ? 0.7 : 0, den: 2 }); }); };
  const list = [];
  list.push(() => car('loco', -3.5 + drift), () => car('gold', -1.75 + drift));
  for (const [i, [who, phrase, home]] of GIFTS.entries()) {
    const said = s.w(phrase);
    const go = lin(said - 0.32, said + 0.2, t);
    const x = mix(home + 0.8, i * 1.75 + drift, s2(go));
    const lean = Math.sin(Math.PI * Math.min(1, go));
    const stay = settle(said + 0.25, said + 0.9, t);
    const [ax, ay] = S.p(x + 0.95 + 0.7 * stay, -0.35 - 0.9 * stay, 0);
    form(ctx, (c) => c.ellipse(ax, ay, 0.26 * S.k, 0.09 * S.k, 0, 0, 7), rgba(INK, 0.4));
    aiFigure(ctx, ax, ay, 1.6 * S.k, { who: figureOf(who), t: t + i, arms: stay < 0.1 ? 'carry' : 'down', lean: -30 * lean, ph: go * 1.6 + stay, amp: Math.max(lean, Math.sin(Math.PI * stay)), turn: -0.55 * (1 - stay), nod: -0.15, glow: 0.6 });
    list.push(() => car('gold', x));
    const click = t - said - 0.2;
    if (click > 0 && click < 0.4) list.push(() => halo(ctx, ...S.p(x - 0.87, 0, 0.2), 90 + 160 * click, P.g0, 1 - click / 0.4));
  }
  for (const draw of list) draw();
  // and every line is ticked again
  const run = lin(s.w('everything') - 0.15, s.b + 0.3, t) * 6;
  const TICK = [[0, 0], [0.13, 0.16], [0.42, -0.22]];
  const tickAt = (row, [dx, dy]) => S.p(3.45 + dx, -2.8 + (60 + (8 + row) * 64 + 10) * (6.18 / 900) + dy, 0);
  const between = Math.min(4, Math.floor(run));
  let tip = tickAt(between, TICK[0]);
  for (let row = 0; row < 5; row++) {
    const u = lin(0.25, 0.75, run - row);
    const path = TICK.map((point) => tickAt(row, point));
    if (run > row) tip = [0, 1].map((axis) => (u < 0.35 ? mix(path[0][axis], path[1][axis], u / 0.35) : mix(path[1][axis], path[2][axis], (u - 0.35) / 0.65)));
    if (u <= 0) continue;
    Object.assign(ctx, { strokeStyle: '#1f7a68', lineWidth: 0.065 * S.k, lineCap: 'round', lineJoin: 'round' });
    ctx.beginPath(); ctx.moveTo(...path[0]); ctx.lineTo(...(u < 0.35 ? tip : path[1])); if (u >= 0.35) ctx.lineTo(...(run - row < 1 ? tip : path[2])); ctx.stroke();
  }
  if (run - between > 0.75 && between < 4) { const next = tickAt(between + 1, TICK[0]); tip = tip.map((value, axis) => mix(value, next[axis], settle(0.75, 1, run - between))); } // on to the next line
  const come = settle(s.w('and i had') - 0.1, s.w('everything') - 0.05, t);
  if (come > 0) { const part = run - between; const free = Math.max(1 - settle(0.08, 0.25, part), settle(0.75, 0.92, part)); pencilHand(ctx, tip[0] + 700 * (1 - come), tip[1] + 600 * (1 - come), 470, { look: crowd(8).look, lift: Math.max(1 - come, mix(0.08, 0.5, free)), l: 0.85, r: 0.2 }); }
  nightfall(ctx, 900, 540, 1300, 0.78, INK);
};

// ── 5.96, 5.97 · it holds ──
const EDGE = { y: 520, thick: 170 };
/** Who is out on the floor: in twos and threes, small and tall, some on a crate: [x, height, turn, arms, sits on a crate] */
const STANDING = [[-330, 306, 0.5, 'pocket'], [-238, 286, -0.5, 'carry'], [-20, 298, 0.35, 'down', 1], [66, 176, -0.5, 'down'], [262, 318, 0.1, 'pocket'], [476, 292, 0.55, 'carry'], [560, 312, -0.55, 'down'], [642, 188, -0.4, 'down'], [838, 296, 0.6, 'pocket'], [1330, 300, -0.6, 'down', 1], [1504, 314, 0.5, 'carry'], [1590, 284, -0.5, 'pocket'], [1786, 182, 0.4, 'down'], [1860, 304, -0.3, 'down'], [2060, 310, 0.2, 'carry']];
export const holdShot = filmed(track((s) => [[s.a - 0.7, 900, 560, 1.22], [s.w('holds') + 0.2, 960, 540, 1.1], [s.r('5.97') + 0.3, 1060, 580, 1.0], [s.b + 0.7, 1130, 600, 1.09, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(lit('under the edge', 2900, 1700, [[1000, 330, 420, 2.4, 0.62], [1100, 900, 500, 1.4, 0.25]], { stops: [[0, INK], [0.35, '#14205a'], [0.7, '#54507e'], [1, '#e0ac70']], seed: 961, left: -450 }), -450, -250, 2900, 1700);
  stars(ctx, t, { x: -300, y: -200, w: 2600, h: 520, count: 70, seed: 962 });
  for (const [x, y, w, kind, seed] of [[180, 900, 240, 'houses', 3], [1960, 940, 280, 'town', 6]]) clod(ctx, x, y + 8 * Math.sin(t + seed), w, { kind, seed, haze: 0.6, den: 1 });
  const load = Math.exp(-(((t - s.w('holds') + 0.12) / 0.5) ** 2));
  const F = floorEdge(ctx, -450, EDGE.y, 2900, { thick: EDGE.thick, foot: 640, den: 1, beams: 60, sag: 26 * load, light: [980, 800], pillars: [-180, 260, 700, 1140, 1580, 2020].map((x, i) => ({ x, kind: ['glass', 'checks', 'gold'][i % 3], w: 118 })) });
  const run = 330 * (t - s.a);
  // everybody on it
  for (const [i, [x, h, turn, arms, crate = 0]] of STANDING.entries()) {
    const who = crowd(i * 5 + 2);
    const y = F.top(x) + 4;
    if (crate) form(ctx, rect(x - 48, y - 72, 96, 72), '#7a4c3a', sh(x - 54, y - 80, x + 20, y - 20, '#e9b783', 0.8), sh(x + 60, y, x + 10, y - 40, '#2b1a32', 0.6));
    extra(ctx, `g hold ${i}`, x, y, h, (crate ? 0.008 : 0.022) * Math.sin(t * 1.6 + i * 1.7), (c) => personF(c, 0, 0, 1000, { look: who.look, hair: who.hair, turn, arms, sit: crate, l: 0.8, r: 0.6, shade: 0.5 }));
  }
  gardenBench(ctx, 1080, F.top(1080) + 2, 320, { den: 0.75, sitters: (c) => couple(c, 1080, F.top(1080) + 6, 320, { t }) });
  // the train in front of them
  const cars = ['loco', 'gold', 'gold', 'gold', 'gold'];
  rail(ctx, -450, 2450, EDGE.y + 2, 1);
  cars.forEach((kind, i) => { const x = 1330 - run + i * 262; train(ctx, x, F.top(x) + 4, 240, { kind, flip: true, roll: run, t: kind === 'loco' ? t : 0, lights: kind === 'loco' ? 0.9 : 0, den: 1.5 }); });
  // what still stands on its edge
  words(ctx, t, ['HALF', 'OF', 'ALL', 'PAY', 'GONE'].map((w, i) => ({ w, t: s.w(['half of', 'of all', 'all pay', 'pay gone', 'gone'][i]) })), 1090, EDGE.y + 128, { size: 132, align: 'center', color: '#4a2412' });
}, [960, 480, 1500, 0.42, INK]);
