// 1.05 to 1.07 and 1.10 to 1.12, the table that grows: one plate in the kitchen, five, then it shoots through the barn door and across the yard. Nine leaves make it ten times as long, the apple tree counts the months, and it runs past the place where its end was expected.
import { at, bk, clamp, form, halo, lin, mix, osc, P, personF, rgba, s2, scaled, sh, trace } from '../../../../bausatz/index.mjs';
import { cardAt, CAST, cloth, dish, label, labelWidth, LINEN, matter, oval, part, PITCH, place, places, plank, robotS, SHELL, tableOn } from './signs.mjs';
import { flight, ghost, source } from './s4.mjs';
import { eye, eyeBetween, ground, lay, spots } from './s1.mjs';
import { appleTree, house, kitchen, leaf, longWall, outside, ROOM, treeShade, yardWall } from './s1-yard.mjs';
import { cardSpot, topCamera } from './s1-measure.mjs';

const SUN = [70, 16, -26]; // metres, low over the yard
const PLACES = 51;
const END = PLACES * PITCH + 0.62; // behind the last place there is room for the card
// ── 1.05 to 1.07 ──
const VIEWS = {
  one: { at: [0.42, -2.5], h: 1.24, yaw: 0, yh: 326, f: 1300 }, // so high that both lines on the cloth stand over the subtitles
  five: { at: [1.62, -3.35], h: 1.3, yaw: 0, yh: 410, f: 1300 },
  yard: { at: [34.15, -1.02], h: 1.62, yaw: -1.4, yh: 372, f: 1300 },
  rest: { at: [33.9, -0.98], h: 1.56, yaw: -1.4, yh: 372, f: 1300 },
};
const beats = (s) => [s.w('past'), s.w('april'), s.w('about', 1), s.w('forty')].map((time) => time + 0.04);
/** How far the table reaches, in metres: a leaf for every plate, then the shot out of the door */
function reach(t, s) {
  const five = 1 + beats(s).reduce((sum, time) => sum + s2(lin(time - 0.52, time, t)), 0);
  const go = lin(s.w('pi one') + 0.1, s.w('seven') + 0.1, t);
  return go > 0 ? mix(5 * PITCH, END + 3, go < 1 ? go ** 2.1 * (1 - go) + go * (1 - (1 - go) ** 1.7) : 1) : five * PITCH;
}
function viewAt(t, s) {
  const [back, go, end] = [s.r('1.06') - 0.1, s.w('pi one') + 0.05, s.w('seven') + 0.36];
  if (t < go) return eyeBetween({ ...VIEWS.one, h: VIEWS.one.h + 0.05 * lin(s.a, back, t) }, VIEWS.five, s2(lin(back, go - 0.25, t)));
  const way = lin(go, end, t);
  if (way < 1) { // beside its front edge at first, then the look turns back and we run out ahead of it
    const view = eyeBetween(VIEWS.five, VIEWS.yard, s2(way));
    const front = Math.min(reach(t, s), END);
    const ahead = mix(VIEWS.five.at[0] - 5 * PITCH, VIEWS.yard.at[0] - END, s2(lin(0.3, 1, way))) - 1.3 * Math.sin(Math.PI * lin(0, 0.6, way));
    return { ...view, yaw: VIEWS.yard.yaw * s2(lin(0.3, 0.98, way)), h: view.h + 0.5 * Math.sin(Math.PI * way), at: [front + ahead, mix(VIEWS.five.at[1], VIEWS.yard.at[1], s2(lin(0.42, 1, way)))] };
  }
  return eyeBetween(VIEWS.yard, VIEWS.rest, s2(lin(end, s.b + 0.4, t)));
}
/** Letters on the hanging cloth. u = middle, down = metres under the edge, size in metres */
function onHem(ctx, T, text, u, down, size, { a = 1, sans = false } = {}) {
  const [x, y] = T.spot(u, -T.width / 2 - 0.03, -down);
  const px = size * T.k(u, -T.width / 2);
  label(ctx, text, x, y, { size: px, align: 'center', color: '#fff3dc', a, ...(sans && { font: 'sans', weight: 700, sp: 2 }) });
}
/** The measure under the cloth's edge: a golden line with two hooks that reaches from the first plate to the last */
function bracket(ctx, T, to, a) {
  if (a <= 0) return;
  const k = T.k(0, -T.width / 2);
  const [x0, y0] = T.spot(0.02, -T.width / 2 - 0.05, -0.4);
  const [x1] = T.spot(to - 0.02, -T.width / 2 - 0.05, -0.4);
  ctx.save();
  ctx.globalAlpha *= a;
  const thick = Math.max(3, 0.012 * k);
  form(ctx, plank(x0, y0, x1 - x0, thick), P.g1);
  for (const x of [x0, x1 - thick]) form(ctx, plank(x, y0 - 0.06 * k, thick, 0.06 * k), P.g1);
  ctx.restore();
}
function growing(ctx, t, s) {
  const S = eye(viewAt(t, s));
  const camera = viewAt(t, s).at[0];
  const inside = camera < ROOM.right + 0.17;
  outside(ctx, S);
  if (inside) kitchen(ctx, S);
  else {
    house(ctx, S);
    yardWall(ctx, S);
    const [tx, ty] = S.to(24, 0, -3.4);
    if (S.depth(24, -3.4) > 1) appleTree(ctx, tx, ty, 4.1 * S.size(24, -3.4), { year: 1, t, lamp: [1700, -200] });
  }
  const far = reach(t, s);
  const length = Math.min(far, END);
  const lamp = inside ? [ROOM.right + 1.4, 3.4, -1.6] : SUN;
  const T = tableOn(S, { at: [0, 0], length, width: 0.96, lamp });
  cloth(ctx, T, { light: LINEN.dusk, sway: t, legs: '#1a1244' });
  const marks = [s.a, ...beats(s)];
  const flying = far > 5 * PITCH + 0.01;
  const steps = beats(s);
  // the robot stands at the end and deals the plates like cards
  const [rx, ry] = S.to(-0.5, 0, 0.02);
  const size = 1.62 * S.size(-0.5, 0.02);
  if (inside && rx > -500) {
    const deal = steps.reduce((sum, time) => sum + Math.sin(Math.PI * lin(time - 0.42, time + 0.12, t)), 0);
    robotS(ctx, rx, ry, size, { who: SHELL.hall, lamp: [2300, 260], bow: 0.05 + 0.08 * deal, nod: 0.12 - 0.2 * lin(s.w('pi one'), s.w('pi one') + 0.3, t), mind: 1, eye: 1, near: { to: [mix(214, 330, clamp(deal)), mix(-520, -610, clamp(deal))], pose: deal > 0.4 ? 'flat' : 'rest', angle: 0.1 }, far: { to: [120, -470], pose: 'rest' } });
  }
  places(T, flying ? Math.min(PLACES, Math.ceil(far / PITCH)) : 5, (i, u) => {
    const land = i < 5 ? marks[i] : null;
    const drop = i < 5 ? (i ? lin(land - 0.34, land, t) : 1) : clamp((far - (i + 1) * PITCH) / 1.5);
    if (drop <= 0) return;
    const since = Math.max(0, t - (land ?? t));
    const roll = i > 0 && i < 5 ? 0.16 * Math.exp(-6 * since) * Math.sin(27 * since) : 0;
    if (i > 0 && i < 5 && drop < 1) { // it sails over from his hand
      const from = 0.12;
      const lift = 0.16 + 0.42 * Math.sin(Math.PI * drop) * (1 - 0.3 * drop) - 0.16 * drop;
      ghost(ctx, lin(0, 0.25, drop), (c) => dish(c, T, mix(from, u, drop), -0.06 * (1 - drop * drop), { lift, roll: 0.35 * (1 - drop) }));
      return;
    }
    comesDown(ctx, T, u, drop, roll);
  });
  // its measure hangs under the edge of the cloth
  const first = 1 - lin(steps[0] - 0.52, steps[0] - 0.22, t);
  const [short, five] = [at(t, s.a + 0.15, 0.3, s2),at(t, s.w('forty') - 0.02, 0.24, s2)];
  bracket(ctx, T, Math.min(length, 5 * PITCH), clamp(short) * (1 - lin(s.w('pi one') + 0.05, s.w('pi one') + 0.25, t)));
  if (first > 0) onHem(ctx, T, '≈ 8 SEC', 0.31, 0.235, 0.185, { a: at(t, s.w('eight') - 0.12, 0.25, s2) * first });
  if (first > 0) onHem(ctx, T, '2025', 0.31, 0.325, 0.062, { a: short * first, sans: true });
  if (five > 0 && inside) onHem(ctx, T, '≈ 40 SEC · APRIL 2026', 2.5 * PITCH, 0.255, 0.25, { a: five * (1 - lin(s.w('pi one') + 0.12, s.w('pi one') + 0.32, t)) });
  // at the far end the card with its number comes down
  const land = s.w('seven') + 0.12;
  const fall = lin(land - 0.3, land, t);
  if (!inside && fall > 0) {
    const knock = bk(lin(land - 0.04, land + 0.3, t));
    cardAt(ctx, T, END - 0.3, 0.02, { size: 0.86, up: 0.9 * (1 - fall) ** 2, flap: 0.14 * Math.sin(Math.PI * knock) * (fall >= 1 ? 1 : 0), text: (c) => {
      label(c, 'π1', 0, -9, { size: 17, align: 'center', color: '#8a4f3a' });
      label(c, '≈ 7 MIN', 0, 16, { size: 29, align: 'center', color: P.ink });
    } });
  }
  const shown = s2(lin(s.w('forty') + 0.1, s.w('forty') + 0.4, t));
  if (shown > 0) {
    // on the right, where the wall is dark and later only sky lies behind it, not the tree
    form(ctx, plank(760, -120, 1300, 420), null, sh(1500, -10, 1420, 240, '#150e3c', 0.92 * shown));
    label(ctx, 'PHYSICAL INTELLIGENCE · π1 BLOG, “PHYSICAL TASK HORIZON” · 2026', 1856, 94, { size: 34, sp: 0.8, align: 'right', color: '#f0e6f6', a: shown }); // in the serif, because the small face has no π
  }
}
/** A place comes down on the cloth. drop 0..1: it and its shadow appear softly in the air, not from one frame to the next */
function comesDown(ctx, T, u, drop, roll = 0) {
  if (drop <= 0) return;
  const there = s2(lin(0, 0.55, drop));
  const near = T.k(u) > 110;
  if (near) { ghost(ctx, there, (c) => place(c, T, u, { drop, roll, full: true })); return; }
  ctx.save(); // far away nobody sees its layers
  ctx.globalAlpha *= there;
  place(ctx, T, u, { drop, roll, full: false });
  ctx.restore();
}

/** Its number: the white card flies over and is the cloth that hangs from the first table, still without a number, but with the measure under it */
export const cardToTable = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [cx, cy] = cardSpot(topCamera(t, s));
    const T = tableOn(eye(viewAt(t, next.s)), { at: [0, 0], length: PITCH, width: 0.96, lamp: SUN });
    const [left, top] = T.spot(0, -0.5, 0);
    const [right, low] = T.spot(PITCH, -0.52, -0.34);
    const goal = [(left + right) / 2, (top + low) / 2, (right - left) / 2, (low - top) / (right - left)];
    const flat = (v) => mix(0.42, goal[3], s2(v));
    flight(ctx, u, before, after, {
      a: [cx, cy, 200], b: goal.slice(0, 3), m: [960, 540, 620], edge: (r) => plank(-r, -r * 0.48, 2 * r, r * 0.96),
      carrier(c, [x, y, r], v) {
        const a = lin(0.02, 0.12, v) * (1 - lin(0.86, 0.98, v));
        if (a <= 0) return;
        const tall = 2 * r * flat(v);
        ghost(c, a, (d) => {
          part(d, plank(x - r, y - tall / 2, 2 * r, tall, 2), matter('#e0cbd0', '#fff6e2', '#8a6f9f', '#ffffff'), [x + 900, y - 900], { edge: 0.02, dark: 0.3 });
          label(d, 'ITS NUMBER', x, y + 0.12 * r, { size: 0.37 * r, align: 'center', color: P.ink, a: 1 - lin(0.4, 0.62, v) });
          d.globalAlpha *= lin(0.2, 0.4, v);
          const [under, thick] = [y + tall / 2 + 0.16 * r, 0.034 * r];
          form(d, plank(x - 0.95 * r, under, 1.9 * r, thick), P.g1);
          for (const hook of [x - 0.95 * r, x + 0.95 * r - thick]) form(d, plank(hook, under - 0.17 * r, thick, 0.17 * r), P.g1);
        });
      },
    });
  },
});
/** The plate nearest to us at the end of the long table, for the way into the pot */
export function lastPlate(t, s) {
  const T = tableOn(eye(viewAt(t, s)), { at: [0, 0], length: END, width: 0.96, lamp: SUN });
  const u = (PLACES - 1.5) * PITCH;
  const [x, y] = T.spot(u, -0.08);
  return [x, y, 0.135 * T.k(u), 0.42];
}

// ── 1.10: ten times longer ──
const FAR_BACK = 23.6; // metres in front of the table, so that all ten parts are in the picture
const AHEAD = { near: { h: 1.55, yh: 400 }, all: { at: [(870 * FAR_BACK) / 1300, -FAR_BACK], h: 2.6, yaw: 0, yh: 716, f: 1300 }, tree: { at: [28.9, -5.9], h: 2.0, yaw: 0, yh: 530, f: 1300 } };
/** We step back while the first plate stays at the left, out 0..1 */
function steppingBack(out) {
  const k = Math.exp(mix(Math.log(1300 / 3.5), Math.log(1300 / FAR_BACK), out));
  return { at: [(960 - mix(384, 90, out)) / k, -1300 / k], h: mix(AHEAD.near.h, AHEAD.all.h, out), yaw: 0, yh: mix(AHEAD.near.yh, AHEAD.all.yh, out), f: 1300 };
}
const leaves = (s) => Array.from({ length: 9 }, (_, i) => mix(s.w('seven') - 0.18, s.w('ten') + 0.02, i / 8)); // when each one clicks in
const TREE = [30.2, 1.5];
/** The third of the five plates while the picture still stands, as [x, y, r, flat] */
export function middleOfFive() {
  const T = tableOn(eye(steppingBack(0)), { at: [0, 0], length: 5 * PITCH, width: 0.96 });
  const [x, y] = T.spot(2.5 * PITCH, -0.08);
  return [x, y, 0.135 * T.k(0, -0.08), 0.24];
}
/** Before the long wall with everything on one line */
function tenTimes(ctx, t, s) {
  const clicks = leaves(s);
  const out = s2(lin(clicks[0] - 0.5, clicks[8] - 0.05, t));
  const walk = s2(lin(s.r('1.11') - 0.55, s.r('1.11') + 0.45, t));
  const S = eye(walk > 0 ? eyeBetween(AHEAD.all, AHEAD.tree, walk) : steppingBack(out));
  const [, foot] = S.to(0, 0, 3);
  longWall(ctx, foot);
  const kw = S.size(0, 3);
  const onWall = (x, y, text, size, colour, a) => { if (a > 0) label(ctx, text, S.to(x, y, 3)[0], S.to(x, y, 3)[1], { size: size * kw, align: 'center', color: colour, a }); };
  // how long it is by now, painted on the plaster over every leaf
  clicks.forEach((time, i) => onWall((i + 1.5) * 5 * PITCH, 1.9, `×${i + 2}`, 1.7, '#fff1da', at(t, time - 0.04, 0.16, s2) * (1 - at(t, s.w('ten') - 0.1, 0.16, s2))));
  const slam = bk(lin(s.w('ten') - 0.06, s.w('ten') + 0.26, t));
  if (slam > 0) {
    const [bx, by] = S.to(14.3, 3.5, 3);
    const size = 15 * kw * mix(1.2, 1, slam);
    ctx.save();
    ctx.globalAlpha *= clamp(slam * 1.6) * (1 - lin(0.2, 0.75, walk));
    label(ctx, '×10', bx + 0.012 * size, by + 0.016 * size, { size, align: 'center', color: '#4a2f6c' });
    label(ctx, '×10', bx, by, { size, align: 'center', color: '#fff4dc' });
    ctx.restore();
  }
  const [tx, ty] = S.to(TREE[0], 0, TREE[1]);
  const th = 4.7 * S.size(...TREE);
  const months = s.r('1.11');
  const year = 3 * lin(months + 0.02, s.w('months') + 0.5, t) ** 0.9;
  // the eight months stand on the wall beside the tree
  if (walk > 0) {
    const month = clamp(Math.floor(8.99 * lin(months + 0.05, s.w('months') + 0.42, t)), 0, 8);
    onWall(25.25, 3.42, ['APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'][month], 0.62, '#ffe2b8', s2(lin(0.4, 0.8, walk)));
    onWall(25.25, 2.42, '8 MONTHS', 1.08,'#fff4dc', at(t, s.w('eight') - 0.1, 0.25, s2));
  }
  treeShade(ctx, tx - 0.16 * th, foot, 0.94 * th, { year, a: 0.3 });
  appleTree(ctx, tx, ty, th, { year, t, lamp: [tx + 1500, ty - 1500] });
  falling(t, s).forEach(({ x, y, angle }) => { const [px, py] = S.to(x, y, 1); if (px > -80 && px < 2000) leaf(ctx, px, py, 0.2 * S.size(x, 1), angle); });
  // the table with its leaves
  const long = 5 * PITCH * (1 + clicks.reduce((sum, time) => sum + s2(lin(time - 0.2, time, t)), 0));
  const T = tableOn(S, { at: [0, 0], length: long, width: 0.96, lamp: [44, 9, -16] });
  cloth(ctx, T, { light: LINEN.dusk, sway: t, seams: clicks.map((_, i) => (i + 1) * 5 * PITCH), legs: '#1a1244' });
  places(T, Math.round(long / PITCH + 0.49), (i, u) => {
    if (u > long - 0.2) return;
    const time = i < 5 ? 0 : clicks[Math.floor(i / 5) - 1];
    const drop = i < 5 ? 1 : lin(time - 0.12, time + 0.12, t - 0.02 * (i % 5));
    comesDown(ctx, T, u, drop);
  });
  onHem(ctx, T, '≈ 40 SEC', 2.5 * PITCH, 0.255, 0.25, { a: 1 - lin(0.1, 0.4, out) });
  // he walks backwards and pulls the leaves out
  const [rx, ry] = S.to(long + 0.52, 0, 0);
  const pulling = clicks.reduce((sum, time) => sum + Math.sin(Math.PI * lin(time - 0.22, time + 0.04, t)), 0);
  robotS(ctx, rx, ry, 1.62 * S.size(long, 0), { who: SHELL.hall, flip: true, lamp: [rx + 900, ry - 900], ph: -long / (0.56 * 1.62), amp: clamp(pulling), bow: 0.1 - 0.16 * clamp(pulling), nod: -0.3 * at(t, s.w('eight') + 0.1, 0.4, s2), mind: 1, eye: 1, near: { to: [300, -478], pose: 'closed' }, far: { to: [290, -486], pose: 'rest' } });
}
/** The leaves of autumn: the last one of them becomes the card of the next picture */
function falling(t, s) {
  const start = s.w('eight') + 0.1;
  return Array.from({ length: 9 }, (_, i) => {
    const own = t - start - 0.09 * i;
    if (own < 0) return null;
    const x = TREE[0] - 1.6 + ((i * 0.618) % 1) * 3.1 - 0.75 * own + 0.18 * Math.sin(3.4 * own + i);
    const y = Math.max(i % 3 ? 0.8 : 0.02, 2.2 + 1.7 * ((i * 0.37) % 1) - 1.55 * own - 0.5 * own * own);
    return { x, y, angle: i + 2.2 * Math.sin(2.6 * own + i) };
  }).filter(Boolean);
}

// ── 1.12: past the place where its end was expected ──
const EVENING_SUN = [560, 330, 300];
const glowing = () => ground('sun behind levine', spots(0.16, [700, 420, 980, 520, 0.8, 1.5]), [[0, '#2a1d5e'], [0.35, '#6d4588'], [0.65, '#d67c74'], [1, '#ffd093']], { grain: 0.26 });
const HIS = { at: [0, -2.1], h: 1.3, yaw: 0, yh: 340, f: 1300 };
const HIS_CARD = -0.42; // metres: here the end was expected
function expected(ctx, t, s) {
  const drift = 0.25 * s2(lin(s.a, s.b, t));
  const S = eye({ ...HIS, at: [HIS.at[0] + drift, HIS.at[1] + 0.12 * lin(s.a, s.b, t)] });
  const [bx, by, br] = EVENING_SUN;
  lay(ctx, glowing(), -30 * drift);
  halo(ctx, bx, by, 760, '#ffe0a0', 0.55, { grain: 0.4 });
  part(ctx, oval([bx - 24 * drift, by + 5 * (t - s.a)], br, undefined, 0, 90), matter('#ffcf86', '#fff4cc', '#f09a6a', '#fffbe6'), [bx, -900], { edge: 0.03, wrap: 0.7 });
  [['#8a5488', 452, 34, 0.0031, 0], ['#54387a', 508, 26, 0.0052, 2]].forEach(([colour, y, high, rate, phase], i) => form(ctx, [...Array.from({ length: 50 }, (_, n) => { const x = -140 + n * 45; return [x - 40 * drift * (i + 1), y - high * (Math.sin(x * rate + phase) + 0.4 * Math.sin(x * rate * 2.7 + 1))]; }), [2100, 1300], [-140, 1300]], colour, sh(bx, y - 60, bx, y + 90, '#f0a07a', 0.5)));
  form(ctx, plank(-120, 560, 2200, 700), '#35245f', sh(960, 556, 960, 760, '#a8607a', 0.6));
  // the front of the table: it stops short of the card, then it runs away with him watching
  const [says, robots, faster] = [s.w('says'), s.w('robots'), s.w('faster')];
  const before = mix(-1.5, -0.55, s2(lin(s.a + 0.2, faster - 0.35, t)));
  const run = lin(faster - 0.12, s.w('thought') + 0.5, t);
  const front = before + 7.4 * (run < 1 ? run ** 1.5 * (1.6 - 0.6 * run) : 1);
  // the dashed card stands on its own little stand, on the spot he had marked
  const wind = lin(faster + 0.02, faster + 0.6, t);
  const [cx, cy] = S.to(HIS_CARD, 0.86, 0.56);
  const ck = S.size(HIS_CARD, 0.56);
  scaled(ctx, cx, cy, 1, (c) => {
    form(c, plank(-3.5, 0, 7, 0.86 * ck), rgba('#fff0d0', 0.9));
    dashedCard(c, 0.8 * ck, 'EXPECTED', { fill: 0.86 });
  }, Math.sin(3 * Math.PI * wind) * 0.2 * (1 - wind) + 0.012 * Math.sin(t * 1.7));
  const [px, py] = S.to(0.62, 0, 0.62);
  const tall = 1.84 * S.size(0.62, 0.62);
  const looks = clamp(mix(-0.55, 0.95, s2(lin(faster + 0.05, s.w('faster') + 0.75, t))) + 0.5 * at(t, s.w('professor'), 0.5, s2) * (1 - at(t, says, 0.5, s2)), -1, 1);
  const startled = Math.sin(Math.PI * lin(faster + 0.05, faster + 0.65, t));
  personF(ctx, px + 12 * startled + 3 * osc(t, 1, 2), py, tall, { ...CAST.levine, t, turn: looks, nod: 0.1 - 0.16 * startled, arms: 'pocket', lean: 10 * startled, l: 1, r: 0.15 });
  const long = 6 + front;
  const T = tableOn(S, { at: [-6, 0], length: long, width: 0.96, lamp: [-1.2, 2.2, 5] });
  cloth(ctx, T, { light: LINEN.dusk, sway: t, legs: '#1a1244' });
  places(T, Math.ceil(long / PITCH), (i, u) => {
    const gap = (long - u) / PITCH; // the plates come down right behind its edge
    if (gap < 0.5) return;
    comesDown(ctx, T, u, clamp((gap - 0.5) / 0.7));
  });
  const named = at(t, s.w('levine') - 0.1, 0.35, s2);
  // in the free sky beside his head: under the picture the table would run through it
  form(ctx, plank(1300, -120, 800, 620), null, sh(1980, 40, 1420, 330, '#2a1d5e', 0.8 * named));
  source(ctx, ['SERGEY LEVINE', 'CO-FOUNDER,', 'PHYSICAL INTELLIGENCE', 'PROFESSOR, UC BERKELEY', '2026'], 1412, 104, { a: named, color: '#f4ecf8' });
}
/** A card that is only an outline, w px wide, its foot in the origin */
export function dashedCard(ctx, w, text, { a = 1, fill = 0.34 } = {}) {
  const h = 0.4 * w;
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, plank(-w / 2, -h, w, h, 4), rgba('#2a1a56', fill));
  ctx.strokeStyle = '#fff3d8';
  ctx.lineWidth = Math.max(2.5, w * 0.011);
  ctx.setLineDash([w * 0.05, w * 0.034]);
  ctx.beginPath();
  trace(ctx, plank(-w / 2, -h, w, h, 4));
  ctx.stroke();
  const size = Math.min(0.62 * h, (0.84 * w) / labelWidth(ctx, text, { size: 1 }));
  label(ctx, text, 0, -h / 2 + 0.35 * size, { size, align: 'center', color: '#fff3d8' });
  ctx.restore();
}
/** The last leaf comes at us, turns pale and hollow, and is the dashed card */
const leafToCard = {
  k: 'fn', lead: 0.45, dur: 1.1,
  fn(ctx, u, before, after) {
    const from = [1190, 560, 34];
    const to = [755, 477, 195];
    flight(ctx, u, before, after, {
      a: from, b: to, m: [960, 520, 430], edge: (r) => oval([0, 0], r, r * 0.46, 0, 60),
      carrier(c, [x, y, r], v) {
        const [come, pale] = [lin(0, 0.08, v), s2(lin(0.36, 0.66, v))];
        if (v > 0.97) return;
        // never both at once: it comes before it turns pale, and it goes when only the card is left
        ghost(c, come * (1 - pale), (d) => leaf(d, x, y, 2 * r, mix(-1.4, 0, s2(lin(0, 0.5, v)))));
        if (pale > 0) scaled(c, x, y + 0.4 * r, 1, (d) => dashedCard(d, 2 * r, 'EXPECTED', { a: pale * (1 - lin(0.86, 0.97, v)), fill: 0.86 }));
      },
    });
  },
};
export const growingTable = { id: '1.05', draw: growing };
export const tenfold = { id: '1.10', draw: tenTimes, out: leafToCard };
export const levine = { id: '1.12', draw: expected };
