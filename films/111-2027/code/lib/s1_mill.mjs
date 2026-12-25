// 1.01 and 1.02 · The notes from the box become the water on a mill wheel. The wheel is the machine, and the man who told us to sleep holds a sack under its flour.
// Then the wheel stops. It is a year without anything in it, as high as a barn, and you knock on it: hollow?
import {
  at, clamp, halo, H, lin, memo, mix, P, personS, plate, prng, ring, s2, scaled, W, form, circlePts, rgba, withUnit,
} from '../../../../bausatz/index.mjs';
import { complaints, officeCamera, officePlan } from './hook_office.mjs';
import { spin } from './machine.mjs';
import { CHUTE, flourStream, HUB, mill, millView, onTheWater, ringOnScreen, sack, WHEEL } from './mill.mjs';
import { DESKS, machineAt } from './office.mjs';
import { smooth, through } from './passage.mjs';
import { sector, yearRing } from './ring.mjs';
import { arm, CLARK, clarkS, groundShadow, leaf, step, turned } from './s1_teile.mjs';
import { CAST } from './people.mjs';

const TURN = 2 * Math.PI;

export function millPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('1.01') - 0.1);
  const starts = s.r('1.01');
  return {
    starts, awake: officePlan(s).machines, opens: starts - 0.14, man: w('man who'), told: w('told us'), makes: w('makes his'), living: w('living off'), machines: w('machines So'),
    so: w('So are those'), years: w('years even'), even: w('even real'), real: w('real Ask'), over: s.r('1.03'),
  };
}

// ── the camera ──
const FRONT = { x: 640, y: 500, r: 405, yaw: -0.04, low: 1.2, far: 3.4 };
const WORK = { x: 492, y: 482, r: 406, yaw: -0.72, low: 0.95, far: 3.3 };
const NEAR = { x: 1240, y: 236, r: 846, yaw: -0.24, low: 1.3, far: 2.7 };
const blend = (from, to, u) => Object.fromEntries(Object.keys(from).map((key) => [key, key === 'r' ? Math.exp(mix(Math.log(from.r), Math.log(to.r), u)) : mix(from[key], to[key], u)]));
function camera(t, p) {
  const work = { ...WORK, r: WORK.r * (1 + 0.011 * (t - p.told)), yaw: WORK.yaw + 0.012 * (t - p.told) };
  const near = { ...NEAR, r: NEAR.r * (1 + 0.02 * (t - p.years)), yaw: NEAR.yaw + 0.02 * (t - p.years) };
  const swing = smooth(p.starts - 0.02, p.told + 0.18, t);
  const goes = smooth(p.so - 0.62, p.years - 0.02, t);
  return blend(blend(FRONT, work, swing), near, goes);
}

/** The wheel: as fast as the machine on the desk it was, then heavy, then it stops */
const wheelTurn = (t, p) => spin(p.opens, p.awake, 5.2, 0.9) - turned(p.opens, keysOf(p)) + turned(t, keysOf(p));
const keysOf = (p) => [[p.opens - 0.2, 5.2], [p.opens + 0.2, 4.6], [p.told, 1.25], [p.so - 0.75, 1.2], [p.so + 0.42, 0]];

const sky = () => memo('sky over the mill', () => plate(W, H, (x, y) => clamp(y / 860) ** 1.1 - 0.1 * Math.exp(-(((x - 300) / 500) ** 2)), [[0, '#0b0f3c'], [0.45, '#2a2470'], [0.8, '#6d458c'], [1, '#b56f74']], { grain: 0.3, seed: 12 }));

/** Where you knock: on the outer edge of the ring, as high as your shoulder */
const KNOCK = { high: 1.4, z: -WHEEL.half };
KNOCK.x = -Math.sqrt(WHEEL.ring ** 2 - (HUB[1] - KNOCK.high) ** 2);

/** You at the foot of the wheel. First you only look up, then you step up to it, knock twice and listen */
function you(ctx, see, t, p) {
  const comes = s2(lin(p.so - 0.5, p.years - 0.2, t));
  const listens = s2(lin(p.even + 0.18, p.real + 0.12, t));
  const place = [mix(-3.45, KNOCK.x - 0.46, comes) + 0.13 * listens, 0, -1.6];
  const [x, y, k] = see(place);
  const h = 1.74 * k;
  const walk = Math.sin(Math.PI * comes);
  const swing = (hit) => Math.max(0, 1 - Math.abs(t - hit + 0.1) / 0.1); // the fist swings back, then it hits
  const back = Math.max(swing(p.years), swing(p.even));
  const pose = { t, ph: 0.25 + (comes * 0.34) / (0.6 * 1.74), amp: 0.3 * walk, lean: mix(0.35, -0.25, comes) * (1 - listens), bow: 0.0001 + 0.15 * listens, nod: mix(0.75, 0.1, comes) - 0.25 * listens, turn: mix(1, 0.28, listens), l: 0.35, r: 1, shade: 0.6, front: 0.8, arms: 'none', look: CAST.you };
  const shadowTip = [x - 1.35 * k, y + 0.5 * k];
  groundShadow(ctx, [x, y], shadowTip, h, (c, look) => personS(c, 0, 0, 1000, { ...pose, look, arms: 'down' }), { a: 0.6 });
  const target = see([KNOCK.x - 0.03, KNOCK.high, KNOCK.z]);
  const up = s2(lin(p.years - 0.5, p.years - 0.16, t));
  const unit = h / 1000;
  const [tx, ty] = [(target[0] - x) / unit, (target[1] - y) / unit];
  const knuckle = [tx - 24 - 70 * back, ty + 12 * back]; // the fist at the ring
  const ear = [46, -900]; // later the hand behind the ear, when he has bent forward
  const near = [mix(mix(12, knuckle[0], up), ear[0], listens), mix(mix(-456, knuckle[1], up), ear[1], listens)];
  scaled(ctx, x, y, unit, (c) => arm(c, CAST.you, [18 + 60 * pose.bow, -756], [mix(34, tx - 16, listens), mix(-456, ty + 130, listens)], { back: true, bend: -1, palm: listens > 0.5 ? -1.35 : null }));
  personS(ctx, x, y, h, pose);
  scaled(ctx, x, y, unit, (c) => arm(c, CAST.you, [-8 + 290 * Math.sin(pose.bow), -758], near, { l: 0.2, r: 0.9, thumb: 0.5, bend: listens > 0 ? 1 : -1, palm: listens > 0.5 ? -1.9 : null })); // the elbow points back; at the ring the arm is straight, so it can change sides there
}

/** The ring of gold that the wheel becomes, laid into the circle of its wooden ring */
export function ringNow(t, p) {
  const see = millView(camera(t, p));
  const spot = ringOnScreen(see);
  const shakes = 3.2 * (ring(t - p.years, 8, 7) + ring(t - p.even, 8, 6));
  return { ...spot, x: spot.x + shakes, see };
}
function goldRing(ctx, t, p) {
  const gold = smooth(p.so - 0.1, p.years - 0.1, t);
  if (gold <= 0) return;
  const { x, y, a, b } = ringNow(t, p);
  const r = Math.hypot(...a);
  ctx.save();
  ctx.transform(a[0] / 500, a[1] / 500, b[0] / 500, b[1] / 500, x, y);
  withUnit(r / 500, () => {
    ctx.save();
    if (gold < 1) sector(ctx, 0.5 - gold / 2, 0.5 + gold / 2); // the gold runs up on both sides
    yearRing(ctx, 0, 0, 500, { gold: 1, marks: 1, years: 0, glow: 0.75 });
    ctx.restore();
    for (const hit of [p.years, p.even]) { // the knock runs round the ring like the tone round a bell
      const since = t - hit;
      if (since <= 0 || since > 0.95) continue;
      for (const way of [-1, 1]) {
        const angle = Math.PI * 0.72 + way * since * 5.4;
        halo(ctx, 462 * Math.cos(angle), 462 * Math.sin(angle), 150 + 90 * since, '#fff0c4', 0.95 * s2(lin(0, 0.17, since)) * (1 - since / 0.95), { grain: 0.4 });
      }
    }
  });
  ctx.restore();
}
/** Dust that the knocking shakes from the ring */
function dust(ctx, t, p) {
  const see = millView(camera(t, p));
  const random = prng(18);
  for (const hit of [p.years, p.even]) {
    for (let i = 0; i < 26; i++) {
      const [angle, size, late, side] = [-2.75 + 1.9 * random(), 0.012 + 0.03 * random(), 0.12 * random(), random()];
      const since = t - hit - late;
      if (since <= 0 || since > 1.1) continue;
      const [x, y, k] = see([WHEEL.ring * 0.9 * Math.sin(angle) + 0.12 * (side - 0.5) * since, HUB[1] + WHEEL.ring * 0.9 * Math.cos(angle) - 1.9 * since * since, -WHEEL.half - 0.05]);
      ctx.fillStyle = rgba(P.g1, 0.85 * (1 - since / 1.1));
      ctx.beginPath();
      ctx.arc(x, y, size * k, 0, 7);
      ctx.fill();
    }
  }
}

/** The mill at any time from its first moment in the whirl of paper to the knock */
export function theMill(ctx, t, s, { papers = null } = {}) {
  const p = millPlan(s);
  const see = millView(camera(t, p));
  ctx.drawImage(sky(), -30, -30, W + 60, H + 60);
  const stops = smooth(p.so - 0.5, p.so + 0.62, t);
  const water = 1 - smooth(p.so - 0.75, p.so + 0.25, t);
  const flour = at(t, p.makes - 0.14, 0.4, s2) * (1 - smooth(p.so - 0.7, p.so - 0.1, t));
  const glow = 0.22 + 0.78 * at(t, p.makes - 0.5, 0.6, s2);
  const pulse = 0.35 * Math.max(0, 1 - Math.abs(t - p.machines - 0.1) / 0.28);
  mill(ctx, {
    see, t, turn: wheelTurn(t, p), water, between: () => dim(ctx, 0.62 * stops), flour, glow: glow * (1 - 0.6 * stops), text: 'HIS LIVING', there: at(t, p.living - 0.05, 0.22, s2),
    lit: (0.86 + pulse) * (1 - stops), blur: 0.2 + 0.3 * lin(p.told, p.opens, t), wood: 1 - smooth(p.so + 0.12, p.so + 0.8, t), machine: 1 - smooth(p.so + 0.3, p.years - 0.02, t),
  });
  goldRing(ctx, t, p);
  you(ctx, see, t, p);
  if (t > p.so - 0.7) dust(ctx, t, p);
  hisLiving(ctx, see, t, p, flour);
  papers?.(ctx, see);
}

/** The wall sinks into the night, so that only the ring shines */
function dim(ctx, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(memo('dark over the wall', () => plate(W, H, (x, y) => clamp(0.35 + 0.65 * Math.hypot((x - 1100) / 1150, (y - 560) / 760)), [[0, '#17154f'], [1, '#0a0a30']], { grain: 0.4 })), -30, -30, W + 60, H + 60);
  ctx.restore();
}
/** The man in petrol under the chute, his open sack and the full ones behind him */
function hisLiving(ctx, see, t, p, flour) {
  const shakes = 0.05 * ring(t - p.machines, 3.4, 5);
  const [sx, sy, sk] = see([CHUTE.to[0], 0, CHUTE.to[2] - 0.08]);
  if (sx > W + 700) return;
  const full = 0.06 + 0.7 * smooth(p.makes + 0.15, p.so + 0.1, t);
  for (const [x, z, h, seed] of [[10.75, -1.95, 1.08, 3], [11.75, -2.4, 1.04, 1], [11.2, -3.35, 1.12, 2]]) {
    const [bx, by, bk] = see([x, 0, z]);
    sack(ctx, bx, by, h * bk, { seed, l: 1, r: 0.15 });
  }
  const [mx, my, mk] = see([CHUTE.to[0] + 0.6, 0, CHUTE.to[2] - 0.2]);
  const h = 1.84 * mk;
  const looksUp = between01(t, p.living - 0.1, p.machines + 0.5);
  const pose = { t, flip: true, arms: 'desk', nod: -0.42 + 0.75 * looksUp, lean: 0.12 - 0.3 * shakes, l: 0.25, r: 1, shade: 0.7, front: 1 };
  groundShadow(ctx, [mx, my], [mx + 1.3 * mk, my + 0.36 * mk], h, (c, look) => clarkS(c, 0, 0, 1000, { ...pose, look }), { a: 0.55 });
  sack(ctx, sx, sy, 1.12 * sk, { full, open: 1, hang: 1, gold: 0.4 + 0.6 * clamp(full * 3), l: 0.45, r: 1, lean: shakes });
  const [ex, ey, ek] = see(CHUTE.to);
  if (flour > 0) flourStream(ctx, t, [ex, ey], [sx, sy - (1.0 + 0.11 * full) * sk], 0.5 * ek, { u: flour, falls: lin(p.makes, p.makes + 0.3, t) ** 1.6 });
  clarkS(ctx, mx, my, h, pose);
}
const between01 = (t, from, to) => s2(lin(from, from + 0.35, t)) * (1 - s2(lin(to, to + 0.4, t)));

// ── out of the box: every note is caught by the machine, goes round it with the others like one wreath, and is water ──
/** Few and large, spread evenly and all lying in the direction in which they fly: a crowd of small white ones, each turning on its own, flickers */
const LEAVES = 112;
const SWIRL = (() => {
  const random = prng(90210);
  return Array.from({ length: LEAVES }, (_, i) => {
    const band = 2 * ((i * 0.618034) % 1) - 1;
    return { angle: ((i + 0.7 * (random() - 0.5)) / LEAVES) * TURN, band: 0.42 * Math.sign(band) * Math.abs(band) ** 1.2 + 0.02, size: 1.3 + 0.7 * random(), lean: 0.9 * (random() - 0.5), sways: 1.1 + 0.9 * random(), phase: random() * TURN, late: random(), side: 1.8 * random() - 0.9, i };
  });
})();
const ROUND = 1.75; // radians per second
const START = 1.0; // seconds before the row begins: the box is said and read by then
export const paperToWater = {
  k: 'fn', lead: START, dur: 3.3, // until the last note has gone down in the foam
  fn(ctx, u, before, after, t, s) {
    const p = millPlan(s);
    const p0 = p.starts - START;
    // 1. we fly to the first desk, until its machine is as large as the mill wheel will be
    const see = officeCamera(Math.min(t, p.starts + 0.2), s);
    const [mx, my, mk] = see(machineAt(DESKS[0]));
    const seen = { x: mx, y: my, r: 0.41 * mk };
    const target = ringOnScreen(millView(camera(t, p)), WHEEL.machine);
    const goal = { x: target.x, y: target.y, r: Math.hypot(...target.a) };
    const flies = smooth(p0, p.opens + 0.12, t);
    const r = Math.exp(mix(Math.log(seen.r), Math.log(goal.r), flies));
    const share = (r - seen.r) / (goal.r - seen.r);
    const now = { x: mix(seen.x, goal.x, share), y: mix(seen.y, goal.y, share), r };
    const grown = Math.max(0, (t - p.opens + 0.1) / 0.9);
    const opens = clamp(grown);
    // 2. round the machine the notes whirl, and inside their ring the mill already stands
    const edge = goal.r * mix(1.02, 5.4, grown ** 1.7);
    if (opens < 1) through(ctx, seen, now, (c) => complaints(c, t, s));
    if (opens > 0) {
      ctx.save();
      if (opens < 1) {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const angle = (i / 80) * TURN;
          const rr = edge * (1 + 0.035 * Math.sin(angle * 7 + t * 9) + 0.02 * Math.sin(angle * 13 - t * 7));
          ctx.lineTo(goal.x + rr * Math.cos(angle), goal.y + rr * Math.sin(angle));
        }
        ctx.clip();
      }
      theMill(ctx, t, s);
      ctx.restore();
    }
    // 3. the notes themselves: out of the slot into the whirl, with it outwards, and those on the way of the water turn into it
    whirl(ctx, t, p, p0, seen, now, edge, opens, goal);
  },
};
function whirl(ctx, t, p, p0, seen, now, edge, opens, goal) {
  const size = goal.r / 324;
  const wheel = millView(camera(t, p));
  for (const { angle, band, size: big, lean, sways, phase, late, side, i } of SWIRL) {
    const joins = lin(p0 + 0.02 + 0.55 * late, p0 + 0.5 + 0.55 * late, t); // on its way from the box to the wheel
    if (joins <= 0) continue;
    const turnAt = (time) => angle + ROUND * (time - p0) + 0.5 * band;
    const turnNow = turnAt(t);
    const radius = Math.max(now.r * 1.06, edge) * (1 + mix(0.3, 0.42, opens) * band) + 14;
    let [x, y] = [now.x + radius * Math.cos(turnNow), now.y + radius * Math.sin(turnNow)];
    if (joins < 1) {
      const box = { x: now.x + ((800 - seen.x) * now.r) / seen.r, y: now.y + ((590 - seen.y) * now.r) / seen.r };
      const go = s2(joins);
      [x, y] = [mix(box.x, x, go), mix(box.y, y, go) - 300 * Math.sin(Math.PI * go) * (1 - 0.5 * go)];
    }
    const px = 74 * big * size * mix(0.45, 1, joins) * (1 + 1.5 * opens);
    const spinNow = turnNow + Math.PI / 2 + mix(2.4 * lean, lean, joins) + 0.22 * Math.sin(sways * t + phase);
    const tilt = 0.42 + 0.5 * Math.sin(1.3 * sways * t + 2 * phase);
    // the light comes from the top right, where the water will be. Down on the left the paper lies in the blue of the night
    const lies = 0.5 + 0.5 * Math.cos(turnNow + 0.9);
    const paper = step('#e9dfd6', step('#7f7ac2', '#c9c0e4', lies, 8), s2(lin(0.15, 0.8, joins)), 8);
    const look = { paper, shade: '#6e68b4', lit: step('#a9a4e0', '#fff3e0', lies, 8) };
    // whoever is over the water when the wheel stands there slips onto it and runs down with it
    const slips = p.opens + 0.05 + 0.3 * late;
    const above = (((turnAt(slips) + Math.PI / 2) % TURN) + TURN + Math.PI) % TURN - Math.PI; // from the top of the wheel, clockwise
    if (i % 3 && above > -1.5 && above < 1.4) {
      const flows = lin(slips, slips + 0.34, t);
      if (flows > 0) {
        const first = above < 0.2 ? 0.55 + 0.1 * above : 0.55 + 0.16 * above; // share of the way on which the paper lands
        const runs = first + 0.3 * (t - slips);
        const go = s2(flows);
        const [wx, wy, wk] = wheel(onTheWater(Math.min(1, runs), side, { up: 0.08 }));
        const [nx, ny] = wheel(onTheWater(Math.min(1, runs + 0.012), side, { up: 0.08 }));
        ctx.save();
        ctx.globalAlpha *= 1 - s2(lin(0.93, 1, runs)); // in the foam it is gone
        const way = Math.atan2(ny - wy, nx - wx);
        const off = spinNow - way;
        leaf(ctx, mix(x, wx, go), mix(y, wy, go), mix(px, 0.66 * wk, go), way + Math.atan2(Math.sin(off), Math.cos(off)) * (1 - go), mix(tilt, 0.2, go), s2(lin(0.5, 1, flows)), look);
        ctx.restore();
        continue;
      }
    }
    if (x < -400 || x > W + 400 || y < -400 || y > H + 400) continue;
    leaf(ctx, x + 0.06 * px, y + 0.1 * px, px, spinNow, tilt, 0, { lines: false, paper: '#1c1a52', shade: '#1c1a52', lit: '#1c1a52' }); // its shadow on the leaf below
    leaf(ctx, x, y, px, spinNow, tilt, 0, look);
  }
}
void form; void circlePts; void CLARK;
