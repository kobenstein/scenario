// 2.38 and 2.39 · Where the grey road ends, a desk begins, at night. Four heavy packs of paper fall on one pile, and the pile throws the shadow of a skyscraper (s2_pile.mjs).
// Then the lamp sinks like a sun, the shadow grows over you and over everything, we look up, and what is left of the tower are its lit windows: the stars. Up there hang two rings of light that look exactly the same.
// The desk is measured in centimetres: y = 0 is the wood, z goes away from us, the lens hangs over it like a plane over a city.
import { blob, canvas, form, H, halo, limb, lin, memo, mix, mixHex, personF, prng, rgba, sh, soft, trace, W, words } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { STANDING } from './s2_dead.mjs';
import { grassOverUs } from './s2_lying.mjs';
import { above, DARK, landBelow, night, starsSeen } from './s2_outside.mjs';
import { pageOn } from './s2_page.mjs';
import { ACROSS, cast, DIR, LAMP, lampOnWood, ownOf, pile, pileHigh, pileShadow, windowsOf, windowTone } from './s2_pile.mjs';
import { roadPicture } from './s2_road.mjs';
import { box } from './solid.mjs';
import { betweenTheRings, sheetOnRing, twoRings } from './two_rings.mjs';

const TURN = 2 * Math.PI;
export function deskPlan(s) {
  const [desk, sky] = [timesOf(s, '2.38', '2.39'), timesOf(s, '2.39', '2.40')];
  return {
    a: desk.a, b: sky.a, end: sky.b, paper: desk.w('paper'), lying: desk.w('lying'), desk: desk.w('desk'), lamp: desk.w('paper') - 0.32,
    down: sky.w('down'), wait: sky.w('the wait'), protects: sky.w('protects'), looks: sky.w('looks'), like: sky.w('like'), signature: sky.w('signature'),
  };
}

// ── the desk ──
const FAR = 190; // here it ends
/** The lens drifts in over the desk and rises a little with the pile */
const deskPose = (t, q) => {
  const u = lin(q.a - 0.6, q.b + 0.5, t);
  return { at: [mix(-2.5, 2.5, u), mix(61, 64, u), mix(-10, -14, u)], pitch: mix(-0.5, -0.475, u) };
};
const overDesk = (t, q) => eye({ ...deskPose(t, q), f: 1500 });
/** true if what stands there is in front of our eye: on the ways to and from the desk we pass over it */
const ahead = (see, x, z) => see([x, 0, z])[3] > 30;

const GRAIN = () => memo('grain of the desk', () => {
  const random = prng(2383);
  return Array.from({ length: 240 }, () => { const z = 30 + 160 * random() ** 1.3; return { x: -130 + 260 * random(), z, long: 9 + 40 * random(), wide: 0.12 + 0.24 * random(), bend: 0.9 * (random() - 0.5), dark: random() < 0.6 }; });
});
const SHEETS = [{ x: -36, z: 122, turn: 0.5, seed: 2 }, { x: 54, z: 100, turn: -0.42, seed: 4 }, { x: 47, z: 63, turn: 0.3, seed: 1 }];
/** edge = where the desk ends on the screen, room 0..1 = the dark room behind it is there */
function wood(ctx, see, light, edge, room) {
  if (room > 0) {
    ctx.save();
    ctx.globalAlpha *= room;
    form(ctx, (c) => c.rect(-60, -60, W + 120, Math.min(H + 60, edge) + 62), DARK, sh(0, edge + 10, 0, edge - 240, '#2b2470', 0.8));
    ctx.restore();
  }
  if (edge > H + 50) return;
  form(ctx, (c) => c.rect(-60, edge, W + 120, H + 120 - edge), '#4a457c', sh(0, edge - 10, 0, edge + 300, '#2a2664', 0.8), sh(0, H + 60, 0, 640, '#2a2664', 0.75));
  ctx.save();
  if (room <= 0) { ctx.beginPath(); ctx.rect(-60, edge, W + 120, H + 120 - edge); ctx.clip(); } // without a room behind it only the wood catches the light
  lampOnWood(ctx, see, light);
  ctx.restore();
  const seen = (z) => see([0, 0, z])[3] > 8;
  const line = (x0, x1, z, bend) => Array.from({ length: 9 }, (_, i) => [mix(x0, x1, i / 8), z + bend * Math.sin((i / 8) * Math.PI), Math.sin((i / 8) * Math.PI)]);
  for (const { x, z, long, wide, bend, dark } of GRAIN()) {
    if (!seen(z - 1)) continue;
    const points = line(x, x + long, z, bend);
    form(ctx, [...points.map(([a, b, thick]) => see([a, 0, b + (wide / 2) * thick])), ...points.toReversed().map(([a, b, thick]) => see([a, 0, b - (wide / 2) * thick]))], rgba(dark ? '#251a52' : '#ffdcae', (dark ? 0.32 : 0.12) * mix(0.8, 1, light)));
  }
  for (const z of [40, 68, 95, 126, 160]) {
    if (!seen(z - 1)) continue;
    const [a, b, c, d] = [see([-190, 0, z + 0.22]), see([190, 0, z + 0.22]), see([190, 0, z - 0.22]), see([-190, 0, z - 0.22])];
    form(ctx, [a, b, c, d], rgba('#1a1446', 0.75));
    form(ctx, [d, c, [c[0], c[1] + 2.4], [d[0], d[1] + 2.4]], rgba('#ffdcae', 0.16 + 0.12 * light));
  }
  form(ctx, (c) => c.rect(-60, edge - 3, W + 120, 7), rgba(mixHex('#7d6cb4', '#e0a884', Math.round(8 * light) / 8), 0.6));
}
/** A thing on the wood that stands upright: its shadow as an outline of points [x, y, z] */
const throws = (ctx, see, points, a) => form(ctx, (c) => blob(c, points.map((point) => see(cast(point))), { k: 0.3 }), rgba('#1d1650', a));
/** A mug, as far away as a cooling tower, and its steam before the room behind it */
function mug(ctx, see, t, light, steam) {
  const [x, z] = [-55, 150];
  if (!ahead(see, x, z)) return;
  const [mx, my, mk] = see([x, 0, z]);
  const [, ty] = see([x, 10.5, z]);
  form(ctx, [[-3, 0, 4], [-3, 10, 4], [3, 10, -4], [3, 0, -4]].map(([dx, y, dz]) => see(cast([x + dx, y, z + dz]))), rgba('#1d1650', 0.55 * light));
  if (steam) for (let i = 0; i < 9; i++) {
    const rise = (0.13 * t + i / 9) % 1;
    halo(ctx, mx + 10 * Math.sin(1.1 * t + 5 * rise) * rise + 26 * rise, ty - 8 - 210 * rise, 22 + 54 * rise, '#b9a8e6', 0.3 * smooth(0, 0.16, rise) * (1 - rise) ** 1.3, { op: 'source-over', grain: 0.08 });
  }
  form(ctx, (c) => { c.ellipse(mx + 5.2 * mk, mix(ty, my, 0.45), 2.9 * mk, 3.1 * mk, 0, 0, TURN); c.ellipse(mx + 5.2 * mk, mix(ty, my, 0.45), 1.7 * mk, 1.9 * mk, 0, TURN, 0, true); }, '#2f5f8e', sh(mx + 8 * mk, 0, mx + 4 * mk, 0, '#ffc98a', 0.7 * light));
  form(ctx, (c) => { c.moveTo(mx - 4.9 * mk, ty); c.lineTo(mx - 4.4 * mk, my); c.ellipse(mx, my, 4.4 * mk, 1.7 * mk, 0, Math.PI, 0, true); c.lineTo(mx + 4.9 * mk, ty); c.closePath(); }, '#2c5f94', sh(mx - 5 * mk, 0, mx + 1 * mk, 0, '#161a5c', 0.9), sh(mx + 5 * mk, 0, mx + 1.4 * mk, 0, '#ffc98a', 0.75 * light));
  form(ctx, (c) => c.ellipse(mx, ty, 4.9 * mk, 1.8 * mk, 0, 0, TURN), '#6f93c8', sh(mx - 5 * mk, 0, mx + 5 * mk, 0, '#2a3a8a', 0.7));
  form(ctx, (c) => c.ellipse(mx, ty + 0.25 * mk, 4.2 * mk, 1.4 * mk, 0, 0, TURN), '#22123c', sh(mx + 4 * mk, ty, mx, ty, '#a8643e', 0.6 * light));
}
/** Two books, a cliff in the dark */
function books(ctx, see, light) {
  const [bx, bz] = [70, 152];
  if (!ahead(see, bx, bz)) return;
  for (const [y, wide, tone, dark, turn] of [[0, 25, '#54479e', '#221d60', 0.24], [5, 21, '#2f6a92', '#152a66', 0.1]]) {
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const to = ([o, u, r]) => see([bx + r * c + o * s, y + u, bz + r * s - o * c]);
    const [dx, dz] = [see.at[0] - bx, see.at[2] - bz];
    const from = [-(dz * c - dx * s), see.at[1] - y, dx * c + dz * s];
    box(ctx, to, from, [[-8, 8], [0, 5], [-wide / 2, wide / 2]], { out: [tone, ([a, , , d]) => sh(d[0], d[1] + 4, a[0], a[1], dark, 0.8), ([a, b]) => sh(b[0], 0, a[0], 0, '#ffc98a', 0.3 * light)], left: [tone, ([a, b]) => sh(a[0], 0, b[0], 0, '#ffd9a0', 0.5 * light)], right: dark, top: [mixHex(tone, '#ffffff', 0.16), ([a, b, c2]) => sh(a[0], a[1], c2[0], b[1], '#ffc98a', 0.4 * light)] });
  }
}
/** A pencil, long as a felled tree */
function pencil(ctx, see, light) {
  const [tip, end] = [[-60, 71], [-29, 88]];
  if (!ahead(see, ...tip)) return;
  const at = (u, up = 0) => { const p = see([mix(tip[0], end[0], u), 0.45 + up, mix(tip[1], end[1], u)]); return [p[0], p[1]]; };
  const k = see([-45, 0, 79])[2];
  form(ctx, limb([0, 0.5, 1].map((u) => see([mix(tip[0], end[0], u) + DIR[0], 0, mix(tip[1], end[1], u) + DIR[1]]).slice(0, 2)), [0.44 * k, 0.44 * k], 12), rgba('#1a1446', 0.5));
  form(ctx, limb([at(0.13), at(0.55), at(0.9)], [0.5 * k, 0.5 * k, 0.48 * k], 12), '#2f8fa6', sh(...at(0.4, -0.8), ...at(0.4, 0.5), '#0e2f62', 0.85), sh(...at(0.62, 1), ...at(0.6, 0.1), '#c9f4ff', 0.3 + 0.6 * light));
  form(ctx, limb([at(0.88), at(0.93)], [0.52 * k, 0.52 * k], 6), '#c9a24a');
  form(ctx, limb([at(0.94), at(1)], [0.49 * k, 0.46 * k], 6), '#d9809a');
  form(ctx, limb([at(0), at(0.14)], [0.05 * k, 0.49 * k], 10), '#e9cfa6', sh(...at(0.05, -0.8), ...at(0.05, 0.5), '#8f6a6a', 0.7));
  form(ctx, limb([at(-0.005), at(0.035)], [0.04 * k, 0.13 * k], 6), '#1a1446');
}
function sheets(ctx, see, light) {
  for (const { x, z, turn, seed } of SHEETS) {
    if (!ahead(see, x, z - 12)) continue;
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const point = (lift) => (u, v) => { const [a, b] = [(u - 0.5) * 15, (0.5 - v) * 20]; return see([x + a * c - b * s + DIR[0] * lift, 0, z + a * s + b * c + DIR[1] * lift]).slice(0, 2); };
    const under = point(0.8);
    form(ctx, [under(0, 0), under(1, 0), under(1, 1), under(0, 1)], rgba('#1a1446', 0.4));
    pageOn(ctx, point(0), { seed, steps: 14, light: () => mix(-0.55, -0.12, light) });
  }
}
/** Low mist over the wood, as over land that we see from a plane */
const mist = () => soft('mist over the desk', 900, 240, (c) => {
  for (const [x, y, r, flat, a] of [[300, 130, 250, 0.2, 0.5], [560, 110, 290, 0.17, 0.6], [440, 150, 180, 0.24, 0.5], [700, 140, 160, 0.2, 0.4]]) halo(c, x, y, r, '#c3b2ea', a, { flat, op: 'source-over', grain: 0.1 });
}, 9, 4);
function wisps(ctx, t, q) {
  for (const [x, y, wide, a, speed] of [[-240, 560, 900, 0.34, 20], [1240, 742, 1000, 0.36, -26], [420, 912, 1150, 0.42, 34]]) {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.drawImage(mist(), x + speed * (t - q.a), y, wide, 0.27 * wide);
    ctx.restore();
  }
}
/** You, as small as a chess piece, on the wood before the pile. The shadow comes and lies down over you */
const YOU = [-18, 61.5];
function youDownHere(ctx, see, t, covered, light) {
  if (!ahead(see, ...YOU)) return;
  const [x, y, k] = see([YOU[0], 0, YOU[1]]);
  if (covered < 1 && light > 0) throws(ctx, see, [[-1, 0], [-0.9, 4.4], [0, 5.5], [0.9, 4.4], [1, 0]].map(([side, up]) => [YOU[0] + side * ACROSS[0], up, YOU[1] + side * ACROSS[1]]), 0.8 * light * (1 - covered));
  const l = mix(0.2, 0.95, light * (1 - 0.8 * covered));
  personF(ctx, x, y, 5.8 * k, { t, look: CAST.you, back: 1, turn: 0.35, nod: -1.7, arms: 'down', l: 0.25, r: Math.round(l * 12) / 12, shade: Math.round(12 * mix(0.35, 0.7, covered)) / 12 });
}

/** 2.38. see = another eye than the one over the desk, lamp = where the lamp is and how bright, room 0..1 = the dark room behind the desk, haze 0..1 = mist over it and the dark corners */
export function deskPicture(ctx, t, s, { see, lamp = LAMP, room = 1, haze = 1 } = {}) {
  const q = deskPlan(s);
  const from = see ?? overDesk(t, q);
  const edge = from([0, 0, FAR])[1];
  const light = smooth(q.lamp, q.lamp + 0.26, t) * lamp.light;
  wood(ctx, from, light, edge, room);
  if (edge < H + 50) {
    mug(ctx, from, t, light, room > 0);
    books(ctx, from, light);
    sheets(ctx, from, light);
    pencil(ctx, from, light);
    if (light > 0) {
      pileShadow(ctx, from, t, q, { lamp, a: 0.94 * light });
      if (lamp === LAMP) for (const { quad, bright } of windowsOf(from, t, q)) form(ctx, quad, rgba(windowTone(bright), bright * light));
    }
    youDownHere(ctx, from, t, smooth(21, 27, pileHigh(t, q)), light);
    if (ahead(from, 10, 72)) pile(ctx, from, t, q, light);
  }
  hazeOver(ctx, t, q, haze);
}
/** Mist over the desk and the dark corners of the picture, a 0..1 */
function hazeOver(ctx, t, q, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  wisps(ctx, t, q);
  halo(ctx, 60, 90, 900, '#0b0c38', 0.62, { op: 'source-over', grain: 0.12 });
  halo(ctx, 1880, 1030, 620, '#0b0c38', 0.5, { op: 'source-over', grain: 0.12 });
  ctx.restore();
}

/** 2.37 → 2.38: the last light is out. We look down on the asphalt and go back from it, and where the road ends a desk begins: its far edge is the edge of the road */
export const roadIsADesk = {
  k: 'fn',
  lead: 0.56,
  dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const { at: [x, high, z], pitch } = deskPose(t, deskPlan(s));
    const [tilt, gone] = [smooth(0, 0.84, u), smooth(0.02, 1, u)];
    const metre = high / STANDING.high; // of the road, in centimetres of the desk
    const now = mix(FAR - STANDING.kerb * metre, z, gone);
    roadPicture(ctx, t, s, { tilt, pitch, back: (FAR - now) / metre - STANDING.kerb });
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba(DARK, 0.9 * smooth(0, 0.8, u))); // it gets night over the road
    const see = eye({ at: [x, high, now], pitch: pitch * tilt, f: 1500, cx: mix(STANDING.cx, W / 2, tilt), cy: mix(STANDING.cy, H / 2, tilt) });
    deskPicture(ctx, t, s, { see, room: smooth(0.5, 1, u), haze: smooth(0.4, 1, u) });
    return undefined;
  },
};

// ── the two rings ──
/** How far the camera has come up between the two: it waits below, and with "the wait that protects" it rises */
const riseAt = (t, q) => 0.06 * lin(q.b, q.wait, t) * (1 - smooth(q.wait - 0.1, q.like, t)) + smooth(q.wait - 0.25, q.signature - 0.05, t);
export const ringsLens = (t, q) => betweenTheRings(Math.min(1, riseAt(t, q)), { drift: 0.2 * Math.sin(0.4 * (t - q.b)) });
/** "From down here": for these words we lie in the grass, and with "the wait" we get up */
const lyingThere = (ctx, lens, t, q, lit) => grassOverUs(ctx, lens, t, { down: q.b + 0.02, up: q.wait - 0.04, lit });
/** Where the paper on the right ring is on the screen, as point(u, v). off 0..1 = how far it has slid over the edge */
export const ringsSheet = (t, s, off) => sheetOnRing(ringsLens(t, deskPlan(s)), t, { off });
/** sheet 0..1 = the paper on the right ring, off = how far it has slid over the edge, word 0..1 = what is written over them, lit = light of both rings */
export function ringsPicture(ctx, t, s, { sheet = 1, off = 0, word = 1, lit = 1 } = {}) {
  const q = deskPlan(s);
  const see = ringsLens(t, q);
  night(ctx, see, t);
  landBelow(ctx, above(see), t);
  twoRings(ctx, see, t, { lit: [lit, lit], there: [1, sheet], off, nod: -0.1 + 0.08 * Math.sin(0.8 * t), note: smooth(q.like, q.like + 0.5, t) * (0.5 + 0.5 * Math.sin(2.2 * t)) });
  lyingThere(ctx, see, t, q, lit);
  if (word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  const label = (list, x) => words(ctx, t, list, x, 176, { size: 84, lead: 0, dur: 0.32 });
  label([{ w: 'PROTECTS', t: q.protects }, { w: 'YOU', t: q.protects + 0.34 }], 208);
  label([{ w: 'NEEDS', t: q.like + 0.24 }, { w: 'A', t: q.signature - 0.24 }, { w: 'SIGNATURE', t: q.signature - 0.12 }], 1052);
  ctx.restore();
}

/** 2.38 → 2.39: the lamp sinks behind the pile like a sun. The shadow of the tower grows over everything, that is the night. We look up from the desk, and the lit windows go up with us: they are the stars */
export const shadowIsTheNight = {
  k: 'fn',
  lead: 0.66,
  dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = deskPlan(s);
    const lens = ringsLens(t, q);
    const sinks = smooth(0, 0.6, u);
    const lamp = { high: mix(LAMP.high, 30, sinks), away: mix(LAMP.away, 12, sinks), light: 1 - smooth(0.24, 0.58, u) };
    const pose = deskPose(t, q);
    const see = eye({ ...pose, pitch: mix(pose.pitch, 0.44, smooth(0.36, 0.92, u)), f: 1500 });
    const rise = smooth(0.14, 0.4, u); // the night behind the desk: it has the stars, and the two rings come up over the edge of the desk when we look up
    if (rise < 1) deskPicture(ctx, t, s, { see, lamp, haze: 0 }); // the mist comes at the very end, over both
    if (rise > 0) {
      ctx.save();
      ctx.globalAlpha *= rise;
      night(ctx, lens, t, { stars: smooth(0.6, 1, u) });
      twoRings(ctx, lens, t, { lit: [smooth(0.56, 0.94, u), smooth(0.56, 0.94, u)], a: 1 });
      ctx.restore();
      if (see([20, 40, 84])[1] < H + 60) { // the desk with all that stands on it, as one dark shape before the sky
        const [picture, own] = memo('desk before the night', () => canvas(W + 120, H + 120));
        own.reset();
        own.translate(60, 60);
        deskPicture(own, t, s, { see, lamp, room: 0, haze: 0 });
        own.globalCompositeOperation = 'source-atop';
        own.fillStyle = rgba('#15134a', 0.84 * smooth(0.14, 0.56, u)); // the dark of the shadow is everywhere now
        own.fillRect(-60, -60, W + 120, H + 120);
        ctx.drawImage(picture, -60, -60);
      }
    }
    // every window goes up to a star of its own
    const stars = starsSeen(lens);
    for (const { quad, middle: [mx, my], bright, i } of windowsOf(see, t, q, { ...lamp, high: mix(LAMP.high, 66, sinks), away: mix(LAMP.away, 60, sinks) })) {
      const late = 0.14 * ownOf(i);
      const drift = smooth(0.3 + late, 0.82 + late, u);
      const star = stars[(i * 37) % stars.length];
      const [x, y] = [mix(mx, star[0], drift), mix(my, star[1], drift)];
      const small = mix(1, 0.1, smooth(0, 0.7, drift));
      ctx.fillStyle = rgba(mixHex(windowTone(bright), '#eef6ff', Math.round(12 * drift) / 12), bright * (1 - 0.3 * drift) * (1 - smooth(0.95, 1, u)));
      ctx.beginPath();
      if (small > 0.24) trace(ctx, quad.map(([px, py]) => [x + (px - mx) * small, y + (py - my) * small]));
      else ctx.arc(x, y, mix(4.5, star[2], smooth(0.6, 1, drift)), 0, TURN);
      ctx.fill();
    }
    hazeOver(ctx, t, q, 1 - smooth(0.02, 0.34, u));
    lyingThere(ctx, lens, t, q, smooth(0.56, 0.94, u));
    return undefined;
  },
};
