// 5.02 · His body as a small work of glass and brass: golden water runs through it, a violet poison rises in it, and the only way out is shut, because one valve wheel is a letter that hangs upside down.
// It keeps the outline of the bundle from 5.01. Measures: three units are one pixel of the first frame of 5.01, (0, 0) = the middle of the bundle. The pipe behind the wheel is dry, it leads up the wall to the ten windows of 5.03.
import { art, blob, circlePts, form, halo, limb, lin, mix, orb, prng, rgba, ring, s2, sh, withUnit, words } from '../../../../bausatz/index.mjs';
import { smooth, timesOf } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { clipped } from './s3_teile.mjs';
import { BODY, cribCamera, cribPlan, cribPoint, cribRoom, cribWords, FOLDS, fromTheLamp, HEAD, POOL } from './s5_crib.mjs';
import { dadBehind, dadPlan, dadScene, lookIn } from './s5_jersey.mjs';
import { collar, elbows, flow, GOLD, pipeBack, pipeFront, streaks, track, VIOLET } from './s5_pipework.mjs';
import { BRASS, cruise, hump, letterWheel, once, ringGlow, step } from './s5_teile.mjs';
import { FRONT_VIEW, halfWords, HIS, inView, lampAt, nearTree, nightWindow, PANES, place, roofAndSky, wall, windowsPlan } from './s5_windows.mjs';

const TIMES = 3;
const MIDDLE = [935, 545];
const own = ([x, y]) => [(x - MIDDLE[0]) * TIMES, (y - MIDDLE[1]) * TIMES];
const BODY_OUT = BODY.map(own);
const BODY_IN = BODY_OUT.map(([x, y]) => { const long = Math.hypot(x + 5, y); return [-5 + (x + 5) * (1 - 19 / long), y * (1 - 19 / long)]; });
const HEAD_AT = [...own([HEAD.x, HEAD.y]), HEAD.r * TIMES];
const STRAPS = FOLDS.map((fold) => fold.map(own));

export const WHEEL = { x: 880, y: 262, r: 168 };
const R = 27; // half as thick as the pipes are
const LOOP = track([[66, -150], [66, -330], [700, -330], [700, -6], [386, -6]], 60);
const DRAIN = track([[128, 120], [128, WHEEL.y], [WHEEL.x, WHEEL.y]], 60);
const RISER = 1600;
const DRY = track([[WHEEL.x, WHEEL.y], [RISER, WHEEL.y], [RISER, -794], [PANES[4][0], -794]], 70);
const BRANCHES = PANES.map(([x, y]) => track([[x, -794], [x, y + 20]], 10));
const GOOD = [['C', 226, -330], ['G', 390, -330], ['T', 554, -330]];

export function pipesPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('5.02') - 0.2);
  const poison = w('poison');
  return { a: s.r('5.02'), body: w('body'), poison, runs: poison - 0.35, meets: poison + 0.95, itself: w('itself'), because: w('because'), wrong: w('wrong'), letter: w('letter'), out: s.r('5.03') - 0.98, end: s.r('5.03') };
}
/** The camera of 5.02 as the view of the wall. At first it sees the bundle where 5.01 left it */
export function pipesView(t, p) {
  const drift = t - p.a;
  const near = s2(lin(p.itself + 0.02, p.wrong + 0.02, t));
  const size = Math.exp(mix(Math.log(0.985), Math.log(1.36), near) + 0.012 * drift);
  return { size, x: mix(286, 762, near) + 6 * drift, y: mix(-4, 118, near) };
}

// ── what stands still ──
const REACH = { x: -420, y: -460, w: 1560, h: 940 };
const behind = () => art('the pipes, behind the water', REACH.w, REACH.h, (c) => {
  c.translate(-REACH.x, -REACH.y);
  form(c, (q) => blob(q, BODY_OUT.map(([x, y]) => [x + 26, y + 38])), rgba('#04061f', 0.6));
  form(c, circlePts(HEAD_AT[0] + 26, HEAD_AT[1] + 34, HEAD_AT[2], 60), rgba('#04061f', 0.6));
  pipeBack(c, LOOP, R);
  pipeBack(c, DRAIN, 1.25 * R);
  // the vessel: a rim of brass and dark glass
  form(c, circlePts(...HEAD_AT, 80), BRASS[0], sh(HEAD_AT[0] - 90, -100, HEAD_AT[0] + 10, 0, BRASS[1], 0.95), sh(HEAD_AT[0] + 90, 100, HEAD_AT[0] - 10, -10, BRASS[2], 1));
  form(c, circlePts(HEAD_AT[0], HEAD_AT[1], HEAD_AT[2] - 17, 80), '#0b1250', sh(HEAD_AT[0], -100, HEAD_AT[0], 20, '#03051c', 0.8));
  form(c, (q) => blob(q, BODY_OUT), BRASS[0], sh(-230, -210, 30, 20, BRASS[1], 0.95), sh(250, 200, -40, -40, BRASS[2], 1), sh(260, 230, 120, 90, BRASS[3], 0.7));
  form(c, (q) => blob(q, BODY_IN), '#0b1250', sh(0, -190, 0, -30, '#03051c', 0.8));
}, 1.45);
const before = () => art('the pipes, before the water', REACH.w, REACH.h, (c) => {
  c.translate(-REACH.x, -REACH.y);
  pipeFront(c, LOOP, R);
  pipeFront(c, DRAIN, 1.25 * R);
  elbows(c, LOOP, R);
  elbows(c, DRAIN, 1.25 * R);
  collar(c, 66, -172, Math.PI / 2, 34, 48, { bolts: true });
  collar(c, 128, 172, Math.PI / 2, 34, 56, { bolts: true });
  collar(c, 404, -6, 0, 34, 46, { bolts: true });
  for (const [, x, y] of GOOD) for (const s of [-1, 1]) collar(c, x + s * 76, y, 0, 18, 40);
  for (const s of [-1, 1]) collar(c, WHEEL.x + s * 196, WHEEL.y, 0, 26, 56, { bolts: true });
  // the shine on the glass of the vessel
  clipped(c, (q) => blob(q, BODY_IN), (q) => {
    form(q, limb([[-222, -6], [-150, -96], [-30, -140], [90, -158]], [3, 11, 11, 3], 40), rgba('#fffdf0', 0.62));
    form(q, limb([[-196, 66], [-80, 118], [60, 140]], [2, 6, 2], 30), rgba('#ffe9b0', 0.35));
  });
  form(c, limb([[HEAD_AT[0] - 66, HEAD_AT[1] + 16], [HEAD_AT[0] - 58, HEAD_AT[1] - 38], [HEAD_AT[0] - 10, HEAD_AT[1] - 70]], [2, 8, 2], 24), rgba('#fffdf0', 0.6));
  // straps where the blanket was wrapped, each with its rivets
  for (const strap of STRAPS) {
    const line = strap;
    form(c, limb(line.map(([x, y]) => [x + 7, y + 12]), [12, 12], 40), rgba('#2a1030', 0.5));
    form(c, limb(line, [12, 12], 40), BRASS[0], sh(-200, -200, 60, 60, BRASS[1], 0.8), sh(230, 180, 20, 0, BRASS[2], 0.9));
    form(c, limb(line.map(([x, y]) => [x - 3, y - 5]), [2.4, 2.4], 40), rgba('#fff6d8', 0.85));
    for (const [x, y] of [line[0], line.at(-1)]) form(c, circlePts(mix(x, 0, 0.09), mix(y, 0, 0.09), 6.5, 14), BRASS[3], sh(x - 6, y - 6, x + 3, y + 3, '#ffe9b0', 0.6));
  }
  // the collar between the body and the head
  form(c, limb([[214, -74], [226, 0], [212, 74]], [15, 17, 15], 30), BRASS[0], sh(200, -90, 226, 20, BRASS[1], 0.95), sh(238, 96, 222, 0, BRASS[2], 1));
}, 1.45);

// ── what flows ──
const swarm = () => once('drops of poison', () => {
  const random = prng(5023);
  return Array.from({ length: 26 }, (_, i) => ({ born: i * 0.128 + 0.1 * random(), x: mix(-150, 150, random()), y: mix(-92, 30, random()), r: 9 + 13 * random(), sway: random() * 7, slow: 0.75 + 0.5 * random() }));
});
/** How far the gold has run from the feet to the head: its x */
const goldEdge = (t, p) => mix(-300, 430, s2(lin(p.a - 0.655, p.a - 0.07, t)));
/** How high the poison stands in the body: the y of its surface */
const levelAt = (t, p) => 178 - 92 * smooth(p.poison + 0.5, p.because + 0.2, t) - 78 * smooth(p.because, p.end + 0.4, t);
function inside(c, t, p) {
  clipped(c, (q) => blob(q, BODY_IN), (q) => {
    const filled = s2(lin(p.a - 0.65, p.a + 0.15, t));
    const edge = goldEdge(t, p);
    const top = (x) => -98 + 5 * Math.sin(x * 0.022 - t * 2.6) + 3 * Math.sin(x * 0.05 + t * 1.9); // over it stays a little air
    form(q, (z) => {
      z.moveTo(-300, 220);
      for (let i = 0; i <= 24; i++) { const x = mix(-300, edge, i / 24); z.lineTo(x, top(x)); }
      z.bezierCurveTo(edge + 60, -40, edge - 40, 70, edge + 10, 220);
      z.closePath();
    }, GOLD[0], orb(-20, -20, 250, '#ffe38c', 0.95, 1.2), sh(0, 200, 0, 20, GOLD[2], 0.9), (z) => form(z, limb(Array.from({ length: 24 }, (_, i) => { const x = mix(-300, edge, i / 23); return [x, top(x) + 2]; }), [3.4, 3.4], 40), '#fffbe0'));
    for (let i = 0; i < 7; i++) { // it turns slowly
      const [rx, ry, phase] = [70 + 24 * i, 34 + 17 * i, i * 1.9 - t * (1.5 - 0.1 * i)];
      const line = Array.from({ length: 9 }, (_, k) => { const a = phase + k * 0.11; return [-5 + rx * Math.cos(a), -8 + ry * Math.sin(a)]; });
      form(q, limb(line, [0.5, 4.5 - 0.3 * i, 0.5], 26), rgba('#fff8d6', 0.75 * filled));
    }
    // the poison: it is born in the middle of the gold, and it sinks
    const level = levelAt(t, p);
    for (const { born, x, y, r, sway, slow } of swarm()) {
      const since = t - (p.poison - 0.62) - born;
      if (since <= 0) continue;
      const fall = 90 * Math.max(0, since * slow - 0.42) ** 1.7;
      const [px, py] = [x + 8 * Math.sin(t * 2 + sway), y + fall];
      if (py > level + 20) continue;
      const big = r * s2(lin(0, 0.5, since));
      form(q, circlePts(px, py, big, 22), VIOLET[0], sh(px - big, py - big, px, py, VIOLET[1], 0.95), sh(px + big, py + big, px, py, VIOLET[2], 0.9));
    }
    if (level < 172) {
      const surface = Array.from({ length: 22 }, (_, i) => { const x = mix(-280, 280, i / 21); return [x, level + 5 * Math.sin(x * 0.03 + t * 3.1) + 3 * Math.sin(x * 0.071 - t * 2.3)]; });
      form(q, [...surface, [290, 230], [-290, 230]], VIOLET[0], sh(0, level - 4, 0, level + 60, VIOLET[1], 0.8), sh(0, 210, 0, level + 20, VIOLET[2], 0.95));
      form(q, limb(surface, [3.4, 3.4], 40), rgba('#f3e0ff', 0.85));
    }
  });
  clipped(c, circlePts(HEAD_AT[0], HEAD_AT[1], HEAD_AT[2] - 17, 60), (q) => {
    const rise = mix(120, -52, s2(lin(p.a - 0.05, p.a + 0.75, t))) + 3 * Math.sin(t * 3);
    form(q, (z) => z.rect(150, rise, 280, 300), GOLD[0], orb(HEAD_AT[0] - 10, 0, 105, '#ffe99c', 0.95, 1.2), sh(HEAD_AT[0] + 60, 100, HEAD_AT[0], 10, GOLD[2], 0.9), (z) => form(z, (y) => y.rect(150, rise - 1, 280, 6), '#fffbe0'));
    for (let i = 0; i < 4; i++) { const phase = i * 1.7 + t * 1.2; form(q, limb(Array.from({ length: 7 }, (_, k) => [HEAD_AT[0] + (26 + 13 * i) * Math.cos(phase + k * 0.14), HEAD_AT[1] + (26 + 13 * i) * Math.sin(phase + k * 0.14)]), [0.5, 3.6, 0.5], 20), rgba('#fff8d6', 0.7)); }
  });
}
/** The wheel shakes when the water comes, and does not turn */
const shake = (t, p) => 0.13 * ring(t - p.meets, 3.6, 4.2) + 0.09 * ring(t - p.wrong + 0.05, 4, 4) + 0.05 * ring(t - p.letter - 0.45, 4, 4);

/** The whole wall with everything on it, as view sees it: for 5.02, for 5.03 and for the ways between. open 0..1 = the mouths of the pipes have become windows · lamp(i) = the light in window i · win = options for window i */
export function world(ctx, view, t, p, { open = 0, lamp = () => 1, win = () => ({}) } = {}) {
  const { left, right, top, foot } = inView(view);
  const sees = (x0, y0, x1, y1) => x1 > left && x0 < right && y1 > top && y0 < foot;
  place(ctx, view, (c) => {
    wall(c, view);
    roofAndSky(c, view);
    if (sees(REACH.x, REACH.y, REACH.x + REACH.w, REACH.y + REACH.h)) {
      halo(c, 40, -20, 760, '#ffb24e', 0.36 * s2(lin(p.a - 0.6, p.a + 0.3, t)), { grain: 0.4 });
      const ill = smooth(p.runs + 0.4, p.meets + 0.3, t);
      halo(c, 560, WHEEL.y, 620, '#7a3fd0', 0.62 * ill, { grain: 0.4 });
      c.drawImage(behind(), REACH.x, REACH.y, REACH.w, REACH.h);
      const runs = LOOP.long * smooth(p.a - 0.15, p.a + 1.1, t);
      flow(c, LOOP, R, 0, runs, GOLD);
      streaks(c, LOOP, R, 0, runs, 330 * (t - p.a) + 900, GOLD, { count: 9 });
      const far = (DRAIN.long - 60) * s2(lin(p.runs, p.meets, t)) ** 1.4;
      flow(c, DRAIN, 1.25 * R, 40, 40 + far, VIOLET);
      streaks(c, DRAIN, 1.25 * R, 60, 40 + far, 240 * Math.min(t, p.meets) + 16 * Math.sin(3 * t) + 900, VIOLET, { count: 6, a: 0.8 });
      inside(c, t, p);
      c.drawImage(before(), REACH.x, REACH.y, REACH.w, REACH.h);
      const lit = s2(lin(p.a + 0.35, p.a + 1.15, t));
      for (const [letter, x, y] of GOOD) letterWheel(c, x, y, 66, letter, 0, { lit: Math.round(8 * lit) / 8, plate: '#141a5c' });
    }
    // the dry pipe behind the wheel climbs the wall, and its ten ends …
    if (right > WHEEL.x) {
      const tones = open > 0 ? BRASS.map((tone, i) => step(tone, ['#26348e', '#6a7cda', '#111a5a', '#0a1040'][i], open, 10)) : BRASS;
      const glass = step('#1d2a80', '#1a2570', open, 10);
      for (const [i, branch] of BRANCHES.entries()) if (sees(PANES[i][0] - 60, -1100, PANES[i][0] + 60, -400)) pipeBack(c, branch, 17, { glass, to: branch.long - 40 });
      pipeBack(c, DRY, R, { glass });
      pipeFront(c, DRY, R, { a: 1 - 0.6 * open });
      elbows(c, DRY, R, tones);
      for (const [x] of PANES.slice(0, 5)) if (x + 60 > left && x - 60 < right) collar(c, x, -794, 0, 58, 36, { tones });
      for (let i = 1; i < 6; i++) { const [x, y, angle] = DRY.at(i * 330); if (sees(x - 60, y - 60, x + 60, y + 60)) collar(c, x, y, angle, 20, 37, { tones }); }
    }
    if (sees(WHEEL.x - 260, WHEEL.y - 260, WHEEL.x + 260, WHEEL.y + 260)) {
      letterWheel(c, WHEEL.x, WHEEL.y, WHEEL.r, 'A', Math.PI + shake(t, p), { ill: Math.round(8 * smooth(p.meets - 0.25, p.meets + 0.35, t)) / 8, plate: '#0c1148' });
    }
    // … are ten windows
    PANES.forEach(([x, y], i) => { if (sees(x - 200, y - 220, x + 200, y + 220)) nightWindow(c, i, { open, light: lamp(i), ...win(i) }); });
  });
  nearTree(ctx, view);
}
/** He has two of them, one from each parent, so the picture says "a wrong letter", as the voice does */
export function wrongWords(ctx, t, s, p, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  words(ctx, t, [{ w: 'A', t: p.wrong - 0.1 }, { w: 'WRONG', t: p.wrong + 0.02 }], 962, 214, { size: 164 });
  words(ctx, t, [{ w: 'LETTER', t: p.letter }], 962, 368, { size: 164, color: '#d9b4ff' });
  ctx.restore();
}
export function pipes(ctx, t, s) {
  const p = pipesPlan(s);
  world(ctx, pipesView(t, p), t, p);
  wrongWords(ctx, t, s, p, 1 - s2(lin(p.out - 0.02, p.out + 0.3, t)));
}
/** Behind one of the ten windows one sees Kyle, already in 5.03 */
function hisWindow(view, t, s) {
  const p = dadPlan(timesOf(s, '5.04', '5.05'));
  const inside = (c) => dadBehind(c, view, PANES[HIS], (q, size) => withUnit(size, () => dadScene(q, t, p, t > p.a ? s : null)));
  return (i) => (i === HIS ? { inside } : {});
}
export function windows(ctx, t, s) {
  const p = windowsPlan(s);
  world(ctx, FRONT_VIEW, t, pipesPlan(timesOf(s, '5.02', '5.03')), { open: 1, lamp: (i) => lampAt(t, p, i), win: hisWindow(FRONT_VIEW, t, s) });
  halfWords(ctx, t, s);
}
// ── 5.03 → 5.04: through the one window that stands open. It waits until WEEK has stood there for 0.8 seconds ──
export const throughHisWindow = {
  k: 'fn', lead: 0.31, dur: 1.18,
  fn(ctx, u, before, after, t, s) {
    const [p, q] = [pipesPlan(timesOf(s, '5.02', '5.03')), windowsPlan(s)];
    const goal = lookIn(PANES[HIS]);
    const go = cruise(u, 0.18, 0.25); // twenty-two times nearer, at most 12 % a frame
    const size = Math.exp(mix(Math.log(FRONT_VIEW.size), Math.log(goal.size), go));
    const [wx, wy] = PANES[HIS];
    const near = smooth(0, 0.72, u);
    const view = { size, x: wx - mix((wx - FRONT_VIEW.x) * FRONT_VIEW.size, (wx - goal.x) * goal.size, near) / size, y: wy - mix((wy - FRONT_VIEW.y) * FRONT_VIEW.size, (wy - goal.y) * goal.size, near) / size };
    world(ctx, view, t, p, { open: 1, lamp: (i) => lampAt(t, q, i), win: hisWindow(view, t, timesOf(s, '5.04', '5.05')) });
    halfWords(ctx, t, s, 1 - s2(lin(0, 0.22, u)));
  },
};

// ── 5.01 → 5.02: the light of the golden water runs through the bundle from the feet to the head, and where it has been the blanket is glass and brass. From there the wall with the pipes spreads over the room ──
const VESSEL = (c) => { blob(c, BODY_OUT); c.moveTo(HEAD_AT[0] + HEAD_AT[2], HEAD_AT[1]); c.arc(...HEAD_AT, 0, 2 * Math.PI); };
/** The view of the wall that sees the bundle at the same place as a camera of the crib, and the other way round */
const wallFrom = ({ size, x, y }) => ({ size: size / TIMES, x: TIMES * (POOL.x + (960 - x) / size - MIDDLE[0]), y: TIMES * (POOL.y + (540 - y) / size - MIDDLE[1]) });
export const bundleIsPipes = {
  k: 'fn', lead: 0.68, dur: 1.22,
  fn(ctx, u, before, after, t, s) {
    const next = timesOf(s, '5.02', '5.03');
    const [p, q] = [cribPlan(s), pipesPlan(next)];
    const [start, goal] = [cribCamera(t, p), pipesView(t, q)];
    const go = smooth(0, 1, u);
    const size = Math.exp(mix(Math.log(start.size), Math.log(goal.size * TIMES), go));
    const heart = [958, 545]; // this place of the bundle leads the camera
    const [ax, ay] = cribPoint(heart, start);
    const [bx, by] = [960 + (own(heart)[0] - goal.x) * goal.size, 540 + (own(heart)[1] - goal.y) * goal.size];
    const [hx, hy] = [mix(ax, bx, go), mix(ay, by, go)];
    const view = { size, x: hx - (heart[0] - POOL.x) * size, y: hy - (heart[1] - POOL.y) * size };
    fromTheLamp(ctx, view, (c) => cribRoom(c, t, p, smooth(0, 0.42, u)));
    cribWords(ctx, t, s, 1 - s2(lin(0, 0.2, u)));
    const wallView = wallFrom(view);
    const spread = smooth(0.26, 0.98, u);
    const edge = goldEdge(t, q);
    if (edge > -258 && spread < 0.6) place(ctx, wallView, (c) => clipped(c, VESSEL, (z) => clipped(z, (w) => w.rect(-400, -400, edge + 400, 800), (w) => {
      vessel(w, t, q);
      form(w, (v) => v.rect(edge - 70, -400, 72, 800), null, sh(edge + 2, 0, edge - 66, 0, '#fff6c8', 0.95));
    })));
    if (spread <= 0) return;
    const [r, softly] = [60 + 1500 * spread ** 1.35, 40 + 220 * spread];
    lightOver(ctx, 'bundle is pipes', (c) => world(c, wallView, t, q), ringOfLight(hx, hy, 0, r, softly));
    ringGlow(ctx, hx, hy, r + 0.3 * softly, 60 + softly, '#ffb256', 0.75 * hump(u, 0.22, 0.86)); // the edge of the new world glows as long as it runs
  },
};
/** Only the body and the head, with what is in them */
function vessel(c, t, p) {
  c.drawImage(behind(), REACH.x, REACH.y, REACH.w, REACH.h);
  inside(c, t, p);
  c.drawImage(before(), REACH.x, REACH.y, REACH.w, REACH.h);
}

// ── 5.02 → 5.03: along the dry pipe, up the wall. Its ten ends open and are ten windows ──
export const endsAreWindows = {
  k: 'fn', lead: 1, dur: 1.06,
  fn(ctx, u, before, after, t, s) {
    const [p, q] = [pipesPlan(s), windowsPlan(s)];
    const from = pipesView(t, p);
    const go = smooth(0, 1, u);
    const size = Math.exp(mix(Math.log(from.size), Math.log(FRONT_VIEW.size), smooth(0, 0.8, u)));
    const view = { size, x: mix(from.x, FRONT_VIEW.x, go), y: mix(from.y, FRONT_VIEW.y, smooth(0.06, 1, u)) };
    world(ctx, view, t, p, { open: smooth(0.42, 0.98, u), lamp: (i) => lampAt(t, q, i), win: hisWindow(view, t, s) });
    wrongWords(ctx, t, s, p, 1 - s2(lin(p.out - 0.02, p.out + 0.3, t)));
    halfWords(ctx, t, s);
  },
};
