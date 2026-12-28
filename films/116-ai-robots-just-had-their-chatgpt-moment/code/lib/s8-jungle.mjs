// 8.19 to 8.23: the stitches are pixels and one piece of the robot is missing, cyan ones fill it, a golden thread goes on after TRADE, and on the back of the cloth is a jungle that is pulled smooth from its edges.
import { art, clamp, even, form, freeze, H, halo, kf, lin, memo, mix, mixHex, orb, osc, P, personS, prng, q4, rgba, s2, scaled, sh, soft, spline, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { CAST, oval, part, plank } from './signs.mjs';
import { armTo, around, pageOf } from './s6.mjs';
import { nested, settled } from './hook-parts.mjs';
import { backWall, inside, lies, PLUM, TIMBER_DARK } from './s8.mjs';
import { CELL, CLOTH, clothSpot, inHole, needle, onCloth, robotSquares, sampler, sew, slack, SMALL, strand, TRADE_END, weave, woodenFrame, YARN } from './s8-stitch.mjs';

// ── 8.19, 8.20: from stitches to pixels ──
const BIG = { x: 640, y: 1880, h: 1720 };
const HEART = [BIG.x, BIG.y - 0.69 * BIG.h];
const CYANS = ['#3fc3dc', '#7fe3f2', '#239ab8'];
const viewOf = (t, s) => {
  const zoom = Math.exp(kf(t, [[s.a - 0.6, Math.log(3.6)], [s.w('protection') + 0.2, Math.log(3.1), s2], [s.w('missing') - 0.15, Math.log(1.02), q4], [s.b + 0.6, Math.log(0.98)]]));
  const near = clamp((zoom - 1) / 2.4);
  return { zoom, x: mix(580, 900, near), y: mix(592, 560, near) }; // where the hole in the robot is on the screen
};
function pixels(ctx, t, s) {
  const { zoom, x, y } = viewOf(t, s);
  form(ctx, plank(0, 0, W, H), '#100a30');
  const wave = (t - s.w('protection') - 0.35) * 1150; // from the hole outwards every stitch turns into a pixel
  const [fill0, fill1] = [s.w('And software') + 0.18, s.w('improves') + 0.42];
  const { body, hole } = memo('big robot in order', () => {
    const squares = robotSquares('big', BIG);
    return { body: squares.body, hole: squares.hole.map((square, i) => ({ ...square, i, colour: CYANS[(square.c * 5 + square.r * 3) % 3] })) };
  });
  const filled = lin(fill0, fill1, t) * hole.length;
  const seen = [(HEART[0] - x / zoom) / CELL, (HEART[1] - y / zoom) / CELL, (HEART[0] + (W - x) / zoom) / CELL, (HEART[1] + (H - y) / zoom) / CELL];
  const far = ({ c, r }) => Math.hypot((c + 0.5) * CELL - HEART[0], (r + 0.5) * CELL - HEART[1]);
  const spread = 1 - Math.exp(-3 * Math.max(0, t - fill1)); // then the new piece shines through the whole body
  ctx.save();
  ctx.translate(x - HEART[0] * zoom, y - HEART[1] * zoom);
  ctx.scale(zoom, zoom);
  ctx.save();
  ctx.globalAlpha *= 1 - 0.72 * s2(lin(200, 1200, wave));
  weave(ctx, 'night', [Math.max(-20, seen[0]), Math.max(-20, seen[1]), seen[2], seen[3]]);
  ctx.restore();
  const flash = (square) => Math.exp(-(((far(square) - (t - fill1) * 900) / 130) ** 2)) * (t > fill1 ? 1 : 0);
  sew(ctx, body, body.length, { seen, as: (square) => ({ pixel: s2(lin(0, 130, wave - far(square))), colour: flash(square) > 0.5 && (square.c + square.r) % 2 ? '#7fe3f2' : square.colour }) });
  // the hole itself: darker than the cloth, with a seam of torn threads round it
  sew(ctx, hole, hole.length, { seen, as: (square) => ({ pixel: 1, colour: '#0b0626', a: 0.85 }) });
  sew(ctx, hole, Math.ceil(filled), { seen, as: ({ i }) => ({ pixel: 1, a: clamp((filled - i) / 5) }) });
  if (filled < hole.length) sew(ctx, hole.filter(({ c, r }) => (c + r) % 4 === 0 && !isInner(c, r)), hole.length, { seen, as: () => ({ pixel: 1, colour: '#7f6fc4', a: 0.5 + 0.4 * Math.sin(t * 6) }) });
  ctx.restore();
  if (filled > 0) halo(ctx, x, y, 330 * zoom * (0.6 + 0.6 * (filled / hole.length)), P.c1, 0.42 * (filled / hole.length) * (1 + 0.3 * spread * Math.sin(t * 5)), { grain: 0.3 });
  // what is missing stands beside it, on a line of pixels
  const [first, second] = [s2(lin(s.w('missing') - 0.1, s.w('missing') + 0.16, t)), s2(lin(s.w('software') - 0.1, s.w('software') + 0.16, t))];
  const done = s2(lin(fill1 - 0.5, fill1, t));
  const words = 1 - lin(s.b - 0.5, s.b - 0.3, t); // gone before the look draws back
  const edge = 1180;
  for (let i = 0; i < 40; i++) if (first * 40 > i) form(ctx, plank(x + 146 + i * ((edge - x - 170) / 40), y - 5, 10, 10, 1.5), done > i / 40 ? '#7fe3f2' : '#2f3274');
  type(ctx, 'MISSING', edge, y - 26 + 14 * (1 - first), { size: 168, color: '#f3ecf2', a: first * (1 - 0.62 * done) * words });
  const tint = Math.round(12 * lin(fill0, fill0 + 0.35, t)) / 12;
  type(ctx, 'SOFTWARE', edge, y + 146 + 14 * (1 - second), { size: 168, color: mixHex('#f3ecf2', '#9cecf7', tint), a: second * words });
}
const isInner = (c, r) => [[-1, 0], [1, 0], [0, -1], [0, 1]].every(([dx, dy]) => inHole((((c + dx + 0.5) * CELL - BIG.x) * 1000) / BIG.h, (((r + dy + 0.5) * CELL - BIG.y) * 1000) / BIG.h + 690));

// ── 8.21: a new ending ──
const TURN = (t, s) => ({ x: 236 - 30 * lin(s.a - 0.6, s.b + 0.6, t), y: 506, w: 2304 });
const START = [(TRADE_END[0] + 1) * CELL + 10, (TRADE_END[1] + 0.5) * CELL];
const TRAIL = spline([START, [1530, 640], [1600, 560], [1690, 520], [1740, 590], [1680, 660], [1650, 600], [1740, 540], [1850, 560], [1940, 520], [2030, 540]], 400);
const plumWall = () => art('station 8 plum wall', W + 200, H + 200, (c) => backWall(c, 'station 8 plain plum', (x, y) => 0.12 + 0.7 * around(420, 240, 900, 0.8, 1.4)(x, y), PLUM));
function newEnding(ctx, t, s) {
  ctx.drawImage(plumWall(), -100, -100);
  const place = TURN(t, s);
  onCloth(ctx, place, (c) => {
    lies(c, plank(20, 30, CLOTH.w + 110, CLOTH.h + 110), 0.5);
    woodenFrame(c);
    sampler(c, { cyan: 1 });
    const from = s.w('needs a') - 0.2;
    const share = kf(t, [[from, 0], [s.w('new ending') + 0.3, 0.5, s2], [s.b - 0.3, 1, s2]]);
    const at = TRAIL[Math.min(TRAIL.length - 1, Math.floor(share * (TRAIL.length - 1)))];
    const next = TRAIL[Math.min(TRAIL.length - 1, Math.floor(share * (TRAIL.length - 1)) + 4)];
    const way = share < 0.985 ? Math.atan2(next[1] - at[1], next[0] - at[0]) : 0;
    if (share > 0) {
      const sewn = TRAIL.slice(0, Math.max(2, Math.floor(share * TRAIL.length)));
      const run = 17; // points of one running stitch: on top of the cloth, then under it
      for (let i = 0; i < sewn.length; i += run) {
        const piece = sewn.slice(i, i + run - 5);
        if (piece.length > 1) strand(c, piece, 13, YARN.gold, { shadow: 0.7 });
      }
      halo(c, ...at, 170, P.g1, 0.5, { grain: 0.3 });
    }
    // the needle comes over the cloth, sets in behind the last letter and pulls the thread along
    const come = s2(lin(from - 0.75, from, t));
    const turn = share > 0 ? way + 0.12 * Math.sin(t * 13) : mix(-0.6, 0.4, come);
    const long = 200;
    const eyeAt = [mix(START[0] - 700, at[0], come) + 26 * Math.cos(turn), mix(START[1] - 620, at[1], come) + 26 * Math.sin(turn)];
    if (come > 0) {
      const eye = needle(c, [eyeAt[0] + long * Math.cos(turn), eyeAt[1] + long * Math.sin(turn)], turn, long, { lamp: [900, -600], light: YARN.gold });
      strand(c, share > 0 ? slack(at, eye, 10, 10) : slack([eye[0] - 700, eye[1] - 300], eye, 160), 12, YARN.gold, { shadow: 0.9 });
    }
  });
}

// ── 8.22: the back of it ──
const CORE = [1010, 556];
const COLOURS = ['plum', 'petrol', 'apricot', 'lilac', 'indigo', 'plum', 'apricot', 'leaf'];
/** Yarn that wanders about: [points, thickness, colour] */
function tangle(seed, count, { x, y, reach, thick, loops = 5 }) {
  const random = prng(8200 + seed);
  return Array.from({ length: count }, (_, i) => {
    let [px, py, way] = [x + (random() - 0.5) * 2 * reach[0], y + (random() - 0.5) * 2 * reach[1], random() * 7];
    const points = [[px, py]];
    for (let k = 0; k < loops + 2; k++) {
      way += (random() - 0.5) * 3.6;
      const step = (0.35 + 0.5 * random()) * Math.min(...reach);
      [px, py] = [mix(px + Math.cos(way) * step, x, 0.12), mix(py + Math.sin(way) * step, y, 0.16)];
      points.push([px, py]);
    }
    return [spline(points, 26 * loops), thick[0] + random() ** 2 * (thick[1] - thick[0]), COLOURS[(i + seed) % COLOURS.length]];
  });
}
function knot(c, x, y, r, yarn, seed) {
  const random = prng(8400 + seed);
  lies(c, oval([x + r * 0.4, y + r * 0.5], r * 1.1, r), 0.4);
  part(c, oval([x, y], r, r * 0.92), yarn, [x - 700, y - 600], { edge: 0.05 });
  for (let i = 0; i < 7; i++) {
    const turn = random() * 3.1;
    const bend = (random() - 0.5) * r * 1.3;
    const across = [-0.94, -0.5, 0, 0.5, 0.94].map((u) => [u * r, bend * (1 - u * u)]);
    strand(c, spline(across.map(([px, py]) => [x + px * Math.cos(turn) - py * Math.sin(turn), y + 0.92 * (px * Math.sin(turn) + py * Math.cos(turn))]), 24), r * 0.27, yarn, { shadow: 0.25 });
  }
}
/** The cloth from behind, with the light of the other side in all its holes */
const backdrop = () => art('station 8 back of the cloth', W + 400, H + 400, (c) => {
  c.save();
  c.scale((W + 400) / (W + 200), (H + 400) / (H + 200));
  backWall(c, 'station 8 back glow', (x, y) => 0.1 + 0.8 * around(560, 360, 820, 0.8, 1.3)(x, y), [[0, '#1d1540'], [0.4, '#51305a'], [0.75, '#a8604e'], [1, '#f0b070']]);
  c.restore();
  for (let y = 0; y < H + 400; y += 27) for (let x = 0; x < W + 400; x += 27) {
    const near = Math.exp(-(((x - 660) / 900) ** 2) - ((y - 500) / 620) ** 2);
    form(c, oval([x, y], 1.6 + 2 * near), rgba('#ffe6b0', 0.12 + 0.75 * near));
  }
  // the letters from behind: the wrong way round and rough
  c.save();
  c.translate(W + 200, 360);
  c.scale(-2.1, 2.1);
  c.globalAlpha *= 0.5;
  for (const [i, x] of [0, 175, 350, 525, 700].entries()) for (let k = 0; k < 16; k++) strand(c, [[x + (k * 37) % 100, (k * 53) % 210], [x + (k * 37 + 60) % 110, (k * 53 + 70 + 8 * i) % 215]], 7, YARN.plum, { twist: false });
  c.restore();
}, 0.7);
const thicket = (name, list, knots) => art(`station 8 thicket ${name}`, W + 400, H + 400, (c) => {
  c.translate(200, 200);
  for (const [i, [points, w, colour]] of list.entries()) {
    strand(c, points, w, YARN[colour], { shadow: 0.8 });
    const tie = knots.find(([after]) => after === i);
    if (tie) knot(c, ...tie.slice(1), 10 * knots.indexOf(tie) + name.length);
  }
}, 1);
const farThicket = () => thicket('far', tangle(1, 46, { x: 960, y: 480, reach: [1150, 560], thick: [9, 24] }), [[12, 300, 260, 42, YARN.petrol], [25, 640, 180, 34, YARN.apricot], [40, 1650, 330, 50, YARN.lilac]]);
const midThicket = () => thicket('mid', [...tangle(2, 26, { x: 1240, y: 470, reach: [430, 420], thick: [16, 38], loops: 6 }), ...tangle(3, 8, { x: 300, y: 160, reach: [560, 230], thick: [18, 34] }), ...tangle(9, 7, { x: 1240, y: 520, reach: [260, 260], thick: [22, 40], loops: 7 })], [[8, 1180, 300, 92, YARN.plum], [16, 1420, 560, 116, YARN.apricot], [24, 1030, 250, 58, YARN.cyan], [33, 460, 130, 54, YARN.indigo], [38, 1220, 640, 78, YARN.lilac]]);
/** The path: a few very thick ropes along the ground */
const ropes = () => art('station 8 ropes', W + 400, 460, (c) => {
  c.translate(200, 60);
  form(c, [[-200, 150], [W + 200, 130], [W + 200, 400], [-200, 400]], '#241645');
  for (const [i, [y, w, colour]] of [[70, 74, 'indigo'], [132, 92, 'plum'], [206, 110, 'petrol'], [292, 130, 'plum']].entries()) strand(c, spline(Array.from({ length: 11 }, (_, k) => [-220 + k * 236, y + 20 * Math.sin(k * 1.4 + i * 2) + 6]), 120), w, YARN[colour], { shadow: 0.3 });
}, 1);
const nearThicket = () => soft('station 8 near yarn', W + 400, H + 400, (c) => {
  c.translate(200, 200);
  for (const [points, w, colour] of [[[[-160, 300], [60, 60], [330, -40], [560, -190]], 86, 'plum'], [[[-190, 1100], [30, 900], [110, 560], [-60, 260], [-190, 200]], 98, 'indigo'], [[[1640, -190], [1720, 110], [1960, 260], [2110, 220]], 92, 'petrol'], [[[1580, 1250], [1700, 1010], [1930, 900], [2110, 960]], 110, 'plum']]) strand(c, spline(points, 60), w, YARN[colour], { shadow: 0 });
}, 9, 3);
const walkAt = (t, s) => kf(t, [[s.r('8.22') - 0.7, 210], [s.w('messiest', 0) + 0.2, 640, (u) => u], [s.r('8.23') + 0.1, 900, s2]]);
const driftAt = (x) => (x - 620) * 0.12;
function yarnBehind(ctx, drift, far = 0, mid = 0) {
  ctx.drawImage(backdrop(), -200 - drift * 0.2, -200, W + 400, H + 400);
  ctx.drawImage(farThicket(), -200 - drift * 0.6, -200 + far);
  ctx.drawImage(midThicket(), -200 - drift, -200 + mid);
  ctx.drawImage(ropes(), -200 - drift, 720);
}
/** The same as one picture, for the time when nobody walks any more */
const yarnAtRest = (x) => art('station 8 yarn at rest', W + 400, H + 400, (c) => { c.translate(200, 200); yarnBehind(c, driftAt(x)); });
function jungle(ctx, t, s) {
  const x = walkAt(t, s);
  const drift = driftAt(x);
  const speed = clamp((walkAt(t + 0.05, s) - walkAt(t - 0.05, s)) / 22);
  const stop = s.r('8.23') + 0.1;
  const sway = 1 - s2(lin(stop - 0.8, stop, t));
  if (sway > 0) yarnBehind(ctx, drift, 3 * sway * osc(t, 1, 0, 0.7), 4 * sway * osc(t, 1, 1, 0.6));
  else ctx.drawImage(yarnAtRest(x), -200, -200);
  // you, small, with the golden thread
  const [foot, h] = [846, 340];
  const px = x - drift;
  halo(ctx, px, foot - 190, 330, P.amber, 0.4, { grain: 0.4 });
  lies(ctx, oval([px + 30, foot + 6], 100, 13), 0.6);
  const lamp = [px - 500, 60];
  const hand = [px + 116, foot - 206 + 8 * osc(t, 1, 0, 5)];
  const back = [px - 60, foot - 262];
  armTo(ctx, [px, foot, h], CAST.you, hand, { from: [6, -752], bend: 1, pose: 'reach', lamp, dim: 0.5, thick: 1.1 });
  personS(ctx, px, foot, h, { ...CAST.you, t, ph: x / (STRIDE * h), amp: speed, bow: 0.06, arms: 'none', l: 1, r: 0.3, shade: 0.55 });
  strand(ctx, spline([[-60, 700], [px * 0.4, 800 + 8 * osc(t, 1, 0, 1.2)], [px - 170, 742], [px - 50, foot - 230], [px + 34, foot - 214]], 80), 11, YARN.gold, { shadow: 0.9 });
  armTo(ctx, [px, foot, h], CAST.you, [px + 36, foot - 212], { from: [-10, -748], bend: 1, pose: 'closed', lamp, thick: 1.1 });
  halo(ctx, ...back, 60, P.g1, 0.2);
  ctx.drawImage(nearThicket(), -200 - drift * 2.4, -200 + 8 * osc(t, 1, 2, 0.5), W + 400, H + 400);
}

// ── 8.23: pulled smooth from the edges ──
export const ROW = 27; // px between two smooth threads
export const smoothColour = (i) => COLOURS[(((i * 5) % COLOURS.length) + COLOURS.length) % COLOURS.length];
const threadLight = () => art('station 8 light on the threads', W, H, (c) => form(c, plank(0, 0, W, H), null, sh(0, 0, 1500, 900, '#ffcf94', 0.22), sh(W, H, 600, 200, '#1d1540', 0.4)), 1);
/** Threads that run straight across and bend round what is still wild. round = [x, y, radius] */
export function smooth(ctx, t, [cx, cy, r]) {
  form(ctx, plank(0, 0, W, H), '#2d1c46');
  const order = Array.from({ length: Math.ceil(H / ROW) + 2 }, (_, i) => i).sort((a, b) => Math.abs(b * ROW - cy) - Math.abs(a * ROW - cy));
  for (const i of order) {
    const y = (i - 0.5) * ROW;
    const off = y - cy || 1;
    const points = Array.from({ length: 49 }, (_, k) => {
      const x = -40 + k * 42;
      return [x, cy + Math.sign(off) * Math.sqrt(off * off + (r * 1.03) ** 2 * Math.exp(-2.4 * ((x - cx) / (r * 1.06)) ** 4)) + 1.5 * Math.sin(t * 9 + i + x * 0.01) * Math.exp(-Math.abs(off) / 200)];
    });
    if (points.every(([, py]) => py < -14 || py > H + 14)) continue;
    strand(ctx, points, 23, YARN[smoothColour(i)], { shadow: 0 });
  }
  ctx.drawImage(threadLight(), 0, 0, W, H);
}
const WHOLE = 1400; // a core this large fills the picture
/** How large the wild core still is */
export const wildAt = (t, s) => [...CORE, kf(t, [[s.w('will shrink too') - 0.1, WHOLE],[s.w('will shrink too') + 0.75, 520, q4], [s.w('shrinks last') + 0.1, 500], [s.w('shrinks last') + 0.95, 236, s2], [s.b + 0.6, 224]])];
function wildCore(ctx, t, s, wild) {
  const [cx, cy, r] = wild;
  const k = mix(0.5, 1, r / WHOLE);
  const apart = s2(lin(WHOLE, 800, r)); // 0 = still the whole jungle, 1 = a ball among the threads
  const outline = even(Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 2 * Math.PI; const wide = r * (1 + 0.05 * Math.sin(i * 2.4 + t * 1.3) + 0.03 * Math.sin(i * 5.1)); return [cx + Math.cos(a) * wide, cy + Math.sin(a) * wide * 0.96]; }), 120, 0.5);
  lies(ctx, outline.map(([x, y]) => [x + 14, y + 20]), 0.5);
  const core = pageOf((c) => { // on a page of its own, because it is slow to cut out every single thread
    const mid = [walkAt(t, s) - 20, 640];
    scaled(c, apart * (cx - mid[0] * k), apart * (cy + 0.12 * r - mid[1] * k), k, (q) => jungle(q, t, s));
    form(c, plank(0, 0, W, H), null, orb(cx, cy, r * 1.02, '#ffcf94', 0.2 * apart), sh(cx + r, cy + r, cx - r * 0.2, cy, '#1d1540', 0.55 * apart));
  });
  inside(ctx, (c) => { outline.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }, (c) => c.drawImage(core, 0, 0, W, H));
  strand(ctx, slack([-40, cy + 0.36 * r], [cx - r * 0.92, cy + 0.36 * r], 6), 13, YARN.gold, { shadow: 0.9 }); // yours leads out of it
  for (let i = 0; i < 9; i++) { // loose ends that are still being pulled out
    const a = i * 0.7 + 0.4;
    const from = [cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.9];
    const side = Math.cos(a) < 0 ? -1 : 1;
    strand(ctx, spline([from, [from[0] + side * r * 0.2, from[1] + 26 * Math.sin(t * 8 + i)], [from[0] + side * r * 0.5, from[1] + 12 * Math.sin(t * 11 + i)]], 24), 14, YARN[COLOURS[i % 8]], { shadow: 0.5 });
  }
}
function theBack(ctx, t, s) {
  const wild = wildAt(t, s);
  if (wild[2] >= WHOLE) return jungle(ctx, t, s);
  smooth(ctx, t, wild);
  wildCore(ctx, t, s, wild);
}

// ── the ways between them ──
/** The large robot of pixels is the small one on the cloth */
const pixelsToCloth = (next) => ({
  k: 'fn', lead: 0.5, dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [place, view] = [TURN(t, next.s), viewOf(t, s)];
    const ratio = (SMALL.h * place.w) / CLOTH.w / (BIG.h * view.zoom);
    const chest = clothSpot(place, [SMALL.x, SMALL.y - 0.69 * SMALL.h]);
    const cell = { x: chest[0] + (W / 2 - view.x) * ratio, y: chest[1] + (H / 2 - view.y) * ratio, w: W * ratio };
    nested(ctx, s2(u), {
      cell, outer: after, inner: before, show: u < 0.94 ? 1 : 0,
      window: (c, v) => { // the edges close in on the robot and then on its new piece: the robot of stitches stands in the same place
        const go = s2(clamp(v * 1.7));
        const shut = 1 - s2(lin(0.42, 0.93, v));
        const wide = 0.29 * cell.w;
        const [left, right] = [mix(cell.x - cell.w / 2, chest[0] - wide * shut, go), mix(cell.x + cell.w / 2, chest[0] + wide * shut, go)];
        const [top, bottom] = [-0.28125, 0.28125].map((edge) => mix(chest[1], cell.y + edge * cell.w, shut));
        c.roundRect(left, top, right - left, bottom - top, Math.min((right - left) / 2, (bottom - top) / 2, cell.w * mix(0.3, 0.05, shut) * go));
      },
    });
  },
});
/** The frame turns round its upright axis, and we see its back */
const turnRound = {
  k: 'fn', lead: 0.5, dur: 1.25,
  fn(ctx, u, before, after) {
    const angle = Math.PI * s2(u);
    const front = angle < Math.PI / 2;
    const page = freeze(pageOf(front ? before : after));
    const lean = front ? angle : angle - Math.PI;
    ctx.drawImage(plumWall(), -100, -100);
    const draw = (x) => { const z = 1 + (x * Math.sin(lean)) / 2300; return [W / 2 + (x * Math.cos(lean)) / z, 1 / z]; };
    const strips = 48;
    for (let i = 0; i < strips; i++) {
      const [a, b] = [(i / strips - 0.5) * W, ((i + 1) / strips - 0.5) * W];
      const [[left, tall], [right]] = [draw(a), draw(b)];
      if (right - left < 0.1) continue;
      ctx.drawImage(page, a + W / 2, 0, W / strips, H, left, H / 2 - (H / 2) * tall, right - left + 0.8, H * tall);
    }
    const turned = Math.sin(angle);
    for (const side of front ? [] : [-1, 1]) { // the wood of the frame on both sides
      const [x, tall] = draw((side * W) / 2);
      const thick = 58 * turned;
      if (thick > 1) part(ctx, plank(x - thick / 2, H / 2 - (H / 2 + 30) * tall, thick, (H + 60) * tall, 3), TIMBER_DARK, [x - 500, 0], { edge: 0.12 });
    }
    form(ctx, plank(0, 0, W, H), rgba('#1d1540', 0.35 * turned));
  },
};

export default (T, onwards) => [
  { id: '8.19', draw: pixels, out: (next) => settled(pixelsToCloth(next), { first: 0.1 }) },
  { id: '8.21', draw: newEnding, out: settled(turnRound) },
  { id: '8.22', draw: theBack, out: onwards },
];
