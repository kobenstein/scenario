// 1.39 and 1.40 · One flight without a cut. The camera tilts from the plane down to the fence of the airport: everybody photographs the take-off, only you have turned round to the lights that do not come down.
// Then it rises over your shoulder, follows your eyes across the dark airfield and climbs up the tower to its glass.
import {
  art, clamp, form, H, halo, limb, lin, mix, P, personF, rgba, s2, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { dress } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { CAST } from './people.mjs';
import { smooth } from './passage.mjs';
import { arm } from './s1_teile.mjs';
import { closeTower, frosted, lights, shadow } from './s1_tower.mjs';
import { eveningSky, overhead, takeoffPlan, underEye, veils } from './s1_takeoff.mjs';
import { onSheet } from './sheet.mjs';
import { hills } from './trees.mjs';

const TURN = 2 * Math.PI;
export const fencePlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return {
    from: s.r('1.39'), less: w('less', 0, '1.39'), landing: w('landing', 0, '1.39'), so: s.r('1.40'), who: w('who', 0, '1.40'), sitting: w('sitting', 0, '1.40'), tower: w('tower', 0, '1.40'), why: w('why', 0, '1.40'), land: w('land', 0, '1.40'),
  };
};

// ── the world, in metres: the fence is right in front of us, the airfield behind it ──
const TOWER = [136, 620];
const HERE = [0, 1.5, 0];
const FAR = Math.hypot(...TOWER);
const FOOT = [TOWER[0] - 8, 2, TOWER[1] - 42];
const CLOSE = Math.hypot(8, 42);
/** Speeds up, stays even, slows down */
const even = (u, ramp = 0.3) => { const top = 1 / (1 - ramp); return u < ramp ? (top * u * u) / (2 * ramp) : u > 1 - ramp ? 1 - (top * (1 - u) ** 2) / (2 * ramp) : top * (u - ramp / 2); };
const LOOK = 0.106; // so high we look at the fence
/** Where the camera is at time t: { see, near, crown } — the last two for the lights over the tower */
export function flight(t, p) {
  const crane = smooth(p.so - 0.52, p.so + 0.16, t);
  const go = even(lin(p.so - 0.22, p.tower + 0.02, t));
  const climb = smooth(p.tower - 0.1, p.land + 0.16, t);
  const rest = lin(p.land - 0.4, p.land + 2.6, t);
  const away = Math.exp(mix(Math.log(FAR), Math.log(CLOSE), go)); // metres to the tower
  const q = (away - CLOSE) / (FAR - CLOSE);
  const push = 0.16 * lin(p.from, p.so, t);
  const start = [HERE[0] + 0.1 * push, HERE[1] + 3.3 * crane, HERE[2] + push];
  const a = FOOT.map((value, i) => mix(value, start[i], q));
  const b = [TOWER[0] - 4.4 + 1.6 * rest, 42 + 1.3 * rest, TOWER[1] - 61 + 3.4 * rest];
  const at = a.map((value, i) => mix(value, b[i], climb));
  const [dx, dz] = [TOWER[0] - at[0], TOWER[1] - at[2]];
  const far = Math.hypot(dx, dz);
  const f = mix(1500, 1000, smooth(0.15, 0.95, go));
  const aim = Math.atan2(mix(47, 60, climb) - at[1], far);
  const pitch = mix(mix(LOOK, aim, smooth(0.25, 0.92, go)), aim, climb);
  const beside = mix(mix(329, 60, smooth(0.2, 1, go)), 92, climb); // px, how far right of the middle the tower stands
  return { see: eye({ at, pitch, yaw: Math.atan2(dx, dz) - Math.atan(beside / f), f, near: 0.3 }), near: smooth(0.3, 1, go), crown: smooth(0.2, 1, climb), gone: crane };
}

// ── the airfield at night ──
const ridge = () => art('ridge behind the airfield', 3200, 160, (c) => { hills(c, 158, 3200, [['#6b478f', '#a8638f'], ['#3f327f', '#6b478f']], 23); }, 1);
const LAMPS = [ // [x, z, colour, size]
  ...Array.from({ length: 46 }, (_, i) => [[-34, 40 + 26 * i, 1], [8, 40 + 26 * i, 1]]).flat(),
  ...Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [mix(8, 128, u ** 1.4), mix(190, 560, u), 0]; }),
  ...Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [mix(26, 150, u ** 1.4), mix(180, 545, u), 0]; }),
];
/** A paved way on the ground between two lines of points [x, z], as much of it as lies in front of us */
function paved(ctx, see, left, right, tone, ...light) {
  const side = (points) => {
    const seen = points.map(([x, z]) => see([x, 0, z]));
    const out = [];
    for (let i = 0; i < points.length; i++) {
      if (seen[i][3] > 1.2) out.push(seen[i]);
      else if (seen[i + 1]?.[3] > 1.2) { // where it goes under us
        const share = (1.2 - seen[i][3]) / (seen[i + 1][3] - seen[i][3]);
        out.push(see([mix(points[i][0], points[i + 1][0], share), 0, mix(points[i][1], points[i + 1][1], share)]));
      }
    }
    return out;
  };
  const [a, b] = [side(left), side(right)];
  if (a.length < 2 || b.length < 2) return;
  form(ctx, [...a, ...b.toReversed()].map(([x, y]) => [clamp(x, -4000, 6000), Math.min(y, 5000)]), tone, ...light);
}
const RUNWAY = { left: [[-32, 34], [-32, 200], [-32, 1230]], right: [[6, 34], [6, 200], [6, 1230]] };
const taxi = (x0, x1, z0, z1) => Array.from({ length: 12 }, (_, i) => { const u = i / 11; return [mix(x0, x1, u ** 1.4), mix(z0, z1, u)]; });
const TAXIWAY = { left: taxi(10, 130, 188, 558), right: taxi(24, 148, 182, 547) };
function airfield(ctx, see, t) {
  const line = see([see.at[0] + 1e5 * Math.sin(see.yaw), 0, see.at[2] + 1e5 * Math.cos(see.yaw)])[1];
  if (line > H + 80) return;
  const turn = -see.yaw * see.f;
  ctx.drawImage(ridge(), -640 + turn * 0.9, line - 120, 3200, 128);
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 80 - line), '#2b2470', sh(0, line + 520, 0, line + 20, '#110f3c', 0.95), sh(0, line - 6, 0, line + 46, '#8a5796', 0.75));
  const shade = sh(0, line + 420, 0, line + 10, '#1b1650', 0.9);
  paved(ctx, see, RUNWAY.left, RUNWAY.right, '#4a4090', shade);
  paved(ctx, see, TAXIWAY.left, TAXIWAY.right, '#453b8c', shade);
  for (let z = 60; z < 900; z += 38) paved(ctx, see, [[-13.6, z], [-13.6, z + 20]], [[-12.4, z], [-12.4, z + 20]], '#a99ae0');
  for (let i = 0; i < 9; i++) paved(ctx, see, [[-30.6 + 4 * i, 40], [-30.6 + 4 * i, 66]], [[-28.6 + 4 * i, 40], [-28.6 + 4 * i, 66]], '#a99ae0');
  const [tx, ty, tk, deep] = see([TOWER[0], 0, TOWER[1]]);
  if (deep > 4) halo(ctx, tx, ty, 58 * tk, '#ff9d5c', 0.5, { flat: 0.12, grain: 0.5 });
  for (const [x, z, golden] of LAMPS) {
    const [px, py, k, far] = see([x, 0.4, z]);
    if (far < 1.5 || px < -40 || px > W + 40 || py > H + 40) continue;
    const r = Math.max(1.1, 0.3 * k);
    const [tone, glow] = golden ? [P.g0, '#ff9a3c'] : [P.c0, P.c2];
    const near = lin(1.0, 3.2, k);
    if (near > 0) { // the ground is wet: every lamp has a long light under it
      const long = Math.min(460, 34 * r) * (0.92 + 0.08 * Math.sin(t * 3 + x + z));
      halo(ctx, px + 2 * Math.sin(t * 2.3 + z), py + 0.42 * long, 0.6 * long, glow, 0.62 * near, { flat: 0.075, rot: Math.PI / 2, grain: 0.4 });
    }
    if (near > 0) halo(ctx, px, py, Math.min(90, 5.5 * r + 7), glow, 0.8 * near, { flat: 0.8, grain: 0.2 });
    form(ctx, (c) => c.ellipse(px, py, Math.min(26, r), Math.min(18, 0.8 * r), 0, 0, TURN), tone);
  }
}

// ── the people at the fence ──
const FENCE = 4.9;
const coats = [['#1c2458', '#ffc79a', '#0a0e2c'], ['#33204f', '#ffc0a4', '#160c2c'], ['#173a4f', '#ffd2a4', '#081a2a'], ['#2a2a6a', '#ffc79a', '#10103a'], ['#3a2440', '#ffc4a0', '#1a0d20']];
const skins = [['#a96f58', '#ffd9b4', '#54364e'], ['#c98f69', '#ffe2ba', '#6a4650'], ['#7a4a3e', '#ffc79a', '#3b2233']];
const PEOPLE = [ // [x, z, height, hair, turn, holds with one hand]
  [-3.0, 4.35, 1.78, 'short', 0.35], [-2.18, 4.45, 1.66, 'bun', 0.2], [-1.36, 4.3, 1.82, 'short', 0.1], [2.28, 4.45, 1.7, 'curl', -0.25], [3.0, 4.3, 1.8, 'short', -0.35],
  [-2.36, 3.5, 1.72, 'bob', 0.3], [-1.55, 3.42, 1.84, 'short', 0.2], [-0.72, 3.55, 1.64, 'curl', 0.05], [1.62, 3.5, 1.76, 'bob', -0.2], [2.45, 3.4, 1.86, 'short', -0.3],
].map(([x, z, tall, hair, turn], i) => ({ x, z, tall, hair, turn, i, look: dress(coats[i % 5], skins[(i * 2) % 3], { hair: ['#1a1234', '#2c1836', '#0f0b26', '#3a2038'][i % 4], jaw: i % 2 ? 0.93 : 1 }) }));
const YOU = { x: 0.52, z: 4.12, tall: 1.75 };

/** Somebody who holds a phone up over his head and looks at it. Units of the body, feet at 0. Returns where the lamp of the phone is, in units of the body */
function photographer(ctx, x, y, h, { t, i, look, hair, turn, wind }) {
  const sway = 7 * Math.sin(t * 0.9 + i * 1.7);
  const [px, py] = [sway + 10 * turn, -1086 + 6 * Math.sin(t * 1.3 + i)];
  const tip = 0.05 * Math.sin(t * 0.8 + i * 2.1);
  const [skin, bright, deep] = look.skin;
  personF(ctx, x, y, h, { t: t + i, look, hair, turn, nod: 0.62, arms: 'none', lean: 0.4 * sway, wind, l: 0.8, r: 0.65, shade: 0.8 });
  scaled(ctx, x, y, h / 1000, (c) => {
    halo(c, 0.6 * px, -950, 125, '#ffe2c0', 0.42, { grain: 0.3, op: 'source-atop' });
    for (const side of [-1, 1]) arm(c, look, [0.4 * sway + 90 * side, -782], [px + side * 78, py + 30 + side * 78 * tip], { bend: -side, hand: false, l: 0.75, r: 0.6, wide: [43, 36, 25] });
    c.translate(px, py);
    c.rotate(tip);
    for (const side of [-1, 1]) form(c, (q) => q.roundRect(side * 82 - 20, -26, 40, 74, 18), skin, sh(0, 56, 0, 0, deep, 0.8)); // the palms behind the phone
    form(c, (q) => q.roundRect(-88, -44, 176, 88, 15), '#2f3488', sh(0, 50, 0, -20, '#10123f', 0.85), sh(0, -48, 0, -26, '#ffc79a', 0.7));
    form(c, (q) => q.roundRect(-76, -34, 40, 40, 11), '#151848');
    form(c, (q) => { q.arc(-56, -14, 12, 0, TURN); }, '#0b0d30', sh(-66, -26, -52, -10, P.c1, 0.9));
    form(c, (q) => q.arc(-26, -22, 5, 0, TURN), '#8f95ea');
    for (const side of [-1, 1]) for (let n = 0; n < 3; n++) form(c, (q) => q.roundRect(side * 86 - (side > 0 ? 24 : 6), -20 + 19 * n, 30, 16, 8), skin, sh(0, -22 + 19 * n, 0, -10 + 19 * n, bright, 0.7), sh(side * 60, 0, side * 74, 0, deep, 0.5));
  });
  return [px - 26 * Math.cos(tip) + 22 * Math.sin(tip), py - 22 * Math.cos(tip) - 26 * Math.sin(tip)];
}
const FLASHES = [[6, 0.62], [3, 1.06], [8, 1.52], [2, 1.94]]; // [who, seconds after the start of the line]
const mesh = () => art('mesh of the fence', 3400, 460, (c) => { // 320 px per metre
  c.strokeStyle = '#8f8fe0';
  c.lineWidth = 2;
  c.beginPath();
  for (let x = -460; x < 3400; x += 44) { c.moveTo(x, 440); c.lineTo(x + 440, 0); c.moveTo(x, 0); c.lineTo(x + 440, 440); }
  c.stroke();
  form(c, (q) => q.rect(0, 0, 3400, 11), '#a9a4ec', sh(0, 14, 0, 2, '#3a3590', 0.8));
  for (let x = 130; x < 3400; x += 620) form(c, (q) => q.roundRect(x - 11, -10, 22, 480, 5), '#6a66c4', sh(x + 14, 0, x - 4, 0, '#2a2670', 0.9));
}, 1);
/** shade 0 … 1 = the shadow of the plane still lies on them, its edge runs from the far ones to the near ones */
function crowd(ctx, see, t, p, { shade = 0 } = {}) {
  const [fx, fy, fk, deep] = see([0, 1.36, FENCE]);
  if (deep > 0.8 && fy < H + 60) {
    ctx.save();
    ctx.globalAlpha *= 0.55;
    ctx.drawImage(mesh(), fx - (1700 / 320) * fk, fy, (3400 / 320) * fk, (460 / 320) * fk);
    ctx.restore();
  }
  const wind = 0.1 + 0.75 * Math.exp(-(((t - p.from - 0.45) / 0.4) ** 2));
  const lamps = [];
  onSheet(ctx, 'people at the fence', (c) => {
    const draw = ({ x, z, tall, i, ...rest }) => {
      const [sx, sy, k, far] = see([x, 1.3, z]);
      if (far < 0.8 || sy - 1.1 * k > H + 40 || sx < -500 || sx > W + 500) return;
      const blink = FLASHES.filter(([who]) => who === i).reduce((most, [, at]) => { const d = t - p.from - at; return Math.max(most, d < 0 ? 0 : d < 0.13 ? s2(d / 0.13) : Math.exp(-(d - 0.13) * 9)); }, 0);
      const [lx, ly] = photographer(c, sx, sy + 1.3 * k, tall * k, { t, i, ...rest, wind });
      if (blink > 0.03) lamps.push([sx + (lx * tall * k) / 1000, sy + 1.3 * k + (ly * tall * k) / 1000, blink, k]);
    };
    PEOPLE.slice(0, 5).forEach(draw);
    const [sx, sy, k, far] = see([YOU.x, 1.3, YOU.z]);
    if (far > 0.8 && sy - 0.6 * k < H + 40) {
      halo(c, sx + 40, sy - 0.3 * k, 1.0 * k, '#ffb45e', 0.28, { grain: 0.5 });
      const looks = smooth(p.from + 0.2, p.landing, t);
      personF(c, sx, sy + 1.3 * k, YOU.tall * k, { t, back: 1, look: CAST.you, hair: 'short', away: 0.96, turn: 0.1 + 0.3 * looks, nod: 0.1 + 0.35 * looks, arms: 'pocket', wind: 0.8 * wind, lean: -5 * looks, l: 0.45, r: 1, shade: 0.7 });
    }
    PEOPLE.slice(5).forEach(draw);
    if (shade > 0) {
      const edge = mix(1250, 380, shade);
      c.globalCompositeOperation = 'source-atop';
      c.save();
      c.setTransform(ctx.getTransform());
      sh(0, edge + 260, 0, edge, '#0b0930', 0.72)(c);
      c.restore();
    }
  });
  for (const [x, y, blink, k] of lamps) { // a flash lights up
    halo(ctx, x, y, 0.42 * k * (0.6 + 0.4 * blink), '#ffca7a', 0.7 * blink, { grain: 0.4 });
    halo(ctx, x, y, 0.13 * k, '#fff6e0', blink, { grain: 0 });
  }
}

/** Two trails of light hang in the air behind the engines and lead back down to the runway from which the plane has come. at = the camera, plane = its place */
function trails(ctx, see, { x, y, z }, a) {
  if (a <= 0) return;
  for (const side of [-6.9, 6.9]) {
    const points = [];
    const radii = [];
    for (let i = 0; i <= 46; i++) {
      const back = 7 + 430 * (i / 46) ** 2.2;
      const [px, py, k, deep] = see([x + side, Math.max(0.3, y - 3 - 0.075 * back), z + back]);
      if (deep < 1.2 || py < -1500 || py > H + 1500) continue;
      points.push([px, py]);
      radii.push(Math.min(60, 0.62 * k * Math.sin(Math.PI * Math.min(0.5, 0.02 + i / 30))));
    }
    if (points.length < 3) continue;
    form(ctx, limb(points, radii, 60), rgba('#7a6ae0', 0.42 * a));
    form(ctx, limb(points, radii.map((r) => 0.55 * r), 60), rgba('#6fdcf0', 0.5 * a));
    form(ctx, limb(points, radii.map((r) => 0.2 * r), 60), rgba('#f0ffff', 0.75 * a));
  }
}

/** Everything but the plane, for any camera of this flight */
function view(ctx, t, p, { see, near, crown, gone }, { high = null, ...options } = {}) {
  eveningSky(ctx, see, t);
  high?.(ctx);
  airfield(ctx, see, t);
  lights(ctx, see, t, TOWER, { near, crown });
  const reach = smooth(p.land + 0.5, p.land + 1.15, t);
  const lean = Math.sin(Math.PI * lin(p.why, p.land + 0.4, t)) ** 2;
  closeTower(ctx, see, TOWER, t, { glass: (c) => frosted(c, see, TOWER, t, { lamp: 0.94 + 0.06 * Math.sin(t * 2.1), draw: (q) => shadow(q, t, { reach, lean }) }) });
  if (gone < 0.999) crowd(ctx, see, t, p, options);
}
/** 1.39 and 1.40 */
export function fromFenceToTower(ctx, t, s) {
  const p = fencePlan(s);
  view(ctx, t, p, flight(t, p));
}

/** 1.38 → 1.39: the camera lies on the ground and lowers its eyes, the plane flies on over us, its shadow runs over the people at the fence */
export const tiltDown = {
  k: 'fn', lead: 0.14, dur: 1.04,
  fn: (ctx, u, before, after, t, s) => {
    const old = takeoffPlan(s);
    const p = { ...fencePlan(s) };
    const under = underEye(t, old);
    const now = flight(t, p);
    const w = smooth(0, 1, u);
    const look = { pitch: mix(under.pitch, now.see.pitch, w), roll: mix(under.roll, 0, w), yaw: 0, f: 1500, near: 0.3, cx: mix(under.cx, W / 2, w), cy: mix(under.cy, H / 2, w) };
    view(ctx, t, p, { ...now, see: eye({ ...look, at: now.see.at }) }, { shade: 1 - lin(0.55, 1, u), high: (c) => veils(c, eye({ ...look, at: under.at }), t, old, 1 - s2(lin(0.1, 0.75, u))) });
    const on = u * 1.04;
    const flown = 88 * on ** 1.75; // it starts gently
    const from = under.at; // the plane and its trails live in the world of 1.38, where the plane stands still at 0
    trails(ctx, eye({ ...look, at: from }), { x: 0, y: 7 * on * on, z: -flown }, s2(lin(0, 0.3, u)) * (1 - s2(lin(0.72, 1, u))));
    if (w < 0.8) overhead(ctx, t, old, eye({ ...look, at: from }), { sky: false, where: place({ at: [0, 7 * on * on, -flown], heading: -Math.PI / 2, climb: 0.1 * w }) });
  },
};
