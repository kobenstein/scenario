// 2.24 · One low lamp swings in front of two ampoules from two companies. Their shadows go over the wall, pass each other and come to rest one on the other: practically sisters.
// Everything is measured in px of the screen.
import { canvas, clamp, form, H, halo, limb, memo, mix, mixHex, morph, prng, resample, rgba, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { ampoule, AMPOULE, ampoulePoints, ROSE } from './ampoule.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { BRASS, bulb, glowOf } from './s2_bulb.mjs';
import { crossOnTheScreen, flight } from './s2_closed.mjs';

const TABLE = 792; // y where the wall meets the table
/** The two ampoules: middle, foot, height. The first one is the medicine we know */
const [KNOWN, OTHER] = [{ x: 1492, foot: 888, h: 344 }, { x: 1304, foot: 856, h: 326 }];
/** Where the lamp comes to rest, and where the two shadows then lie. reach = how far each of them swings */
const REST = { lamp: [1672, 486], cord: 1180, shadow: 1044, foot: 800, reach: [392, -392, -164] };
const SHADOW = 624;

/** When what happens in 2.24 */
function sistersPlan(s) {
  const row = timesOf(s, '2.24', '2.25');
  return { a: row.a, b: row.b, loose: row.a + 0.72, same: row.w('same'), idea: row.w('idea'), two: row.w('two'), companies: row.w('two') + 0.16 };
}
/** The swing of the lamp: 1 = where it is let go (on the left), 0 = where it comes to rest */
const swing = (t, q) => { const since = Math.max(0, t - q.loose); return Math.cos((2 * Math.PI * since) / 3.1) * Math.exp(-since / 1.95); };
/** The lamp and the two shadows at time t */
function hanging(t, q) {
  const u = swing(t, q);
  const dx = -REST.reach[0] * u;
  const lamp = [REST.lamp[0] + dx, REST.lamp[1] - (REST.cord - Math.sqrt(REST.cord ** 2 - dx ** 2))];
  const cast = (reach, high, lean) => ({ x: REST.shadow - reach * u, h: high, turn: lean * u });
  return { u, lamp, shadows: [cast(REST.reach[1], SHADOW, 0.05), cast(REST.reach[2], SHADOW * 0.985, 0.022)] };
}

/** The outline of one shadow as points. more = px wider on every side */
function shadowPoints({ x, h, turn }, more = 0) {
  const k = h / AMPOULE.high;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const foot = AMPOULE.foot * k;
  return resample(ampoulePoints(more / k).map(([px, py]) => [px * k, py * k - foot]).map(([px, py]) => [x + px * cos - py * sin, REST.foot + px * sin + py * cos]), 180);
}
/** The soft edge of a shadow, from its outermost layer inwards: [px wider than the outline, how much of the dark this layer adds]. So many thin layers that nobody sees a step */
const SOFT_EDGE = Array.from({ length: 16 }, (_, i) => {
  const dark = (n) => 0.89 * s2((n + 1) / 16); // how dark it is altogether after layer n
  return [18 - 1.3 * i, 1 - (1 - dark(i)) / (1 - dark(i - 1))];
});
/** Soft dark shapes on the wall, `shapes(more)` → list of outlines. Where they lie on each other they are not darker: there is only one lamp */
export function castOnTheWall(ctx, shapes, a = 1, tone = '#28154f') {
  for (const [more, share] of SOFT_EDGE) {
    ctx.fillStyle = rgba(tone, share * a);
    ctx.beginPath();
    for (const points of shapes(more)) {
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    }
    ctx.fill();
  }
}
/** The light that has gone through the glass: gold in the shadow above and below the label */
function goldInside(ctx, { x, h, turn }, a) {
  if (a <= 0) return;
  const k = h / AMPOULE.high;
  ctx.save();
  ctx.translate(x, REST.foot);
  ctx.rotate(turn);
  ctx.scale(k, k);
  ctx.translate(0, -AMPOULE.foot);
  ctx.globalAlpha *= a;
  ctx.beginPath();
  ctx.moveTo(-0.17, -0.14);
  ctx.bezierCurveTo(-0.15, -0.25, 0.15, -0.25, 0.17, -0.14);
  ctx.closePath();
  ctx.roundRect(-0.185, 0.285, 0.37, 0.2, 0.05);
  ctx.clip();
  halo(ctx, 0, 0.1, 0.62, '#ff9a4a', 0.75, { grain: 0.25 });
  halo(ctx, 0.02, 0.4, 0.26, '#ffd98c', 0.85, { grain: 0 });
  halo(ctx, 0.02, -0.17, 0.2, '#ffd98c', 0.8, { grain: 0 });
  ctx.restore();
}

/** The wall in the light of the lamp. at = where it is brightest */
function wall(ctx, [x, y]) {
  const shine = (r, colour, a) => (c) => halo(c, x, y, r, colour, a, { grain: 0.16, op: 'source-over' });
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), '#231a56', shine(1650, '#5b3074', 0.95), shine(1130, '#a9566f', 0.85), shine(800, '#e08a5c', 0.85), shine(520, '#ffc27c', 0.85), shine(270, '#fff0c6', 0.8));
}
const grainOfTheTable = () => memo('grain of the lamp table', () => {
  const random = prng(224);
  return Array.from({ length: 22 }, () => [random(), random(), random(), random()]);
});
/** The table with the two ampoules on it. down = px it still stands below its place, q as from hanging() */
function table(ctx, t, { lamp, u }, down = 0) {
  if (down >= 600) return;
  ctx.save();
  ctx.translate(0, down);
  form(ctx, (c) => c.rect(-60, TABLE, W + 120, H + 520 - TABLE), '#1d1246', (c) => halo(c, lamp[0] - 160, TABLE + 60, 980, '#c5664c', 0.9, { flat: 0.4, grain: 0.3, op: 'source-over' }), (c) => halo(c, lamp[0] - 110, TABLE + 66, 520, '#ffb56e', 0.85, { flat: 0.32, grain: 0.3, op: 'source-over' }), (c) => {
    for (const [at, from, long, thick] of grainOfTheTable()) form(c, limb([[-60 + 2040 * from, TABLE + 12 + 280 * at ** 1.4], [200 + 2040 * from + 500 * long, TABLE + 14 + 280 * at ** 1.4], [500 + 2040 * from + 900 * long, TABLE + 11 + 280 * at ** 1.4]], [0.4, 1 + 1.6 * thick, 0.4], 24), rgba('#170c3a', 0.55));
  }, sh(0, H + 40, 0, TABLE + 130, '#120a34', 0.95));
  form(ctx, limb([[-60, TABLE + 1], [lamp[0] - 300, TABLE + 1], [W + 60, TABLE + 1]], [1.2, 3, 1.2], 30), rgba('#ffdca4', 0.75));
  for (const [one, look] of [[OTHER, { label: paperOfTheOther, cap: ROSE }], [KNOWN, {}]]) {
    const lean = (one.x - lamp[0]) / 1000; // its shadow on the table runs away from the lamp
    form(ctx, (c) => { c.moveTo(one.x - 0.2 * one.h, one.foot - 6); c.lineTo(one.x + 0.2 * one.h, one.foot - 6); c.lineTo(one.x + 0.24 * one.h + 150 * lean, TABLE); c.lineTo(one.x - 0.24 * one.h + 150 * lean, TABLE); c.closePath(); }, rgba('#1d0f42', 0.5));
    form(ctx, (c) => c.ellipse(one.x, one.foot - 2, 0.25 * one.h, 0.034 * one.h, 0, 0, 7), rgba('#170c3a', 0.75));
    ampoule(ctx, one.x, one.foot - one.h / 2, one.h, t, { glow: 0.92, shine: 0.55, turn: 0, ...look });
    halo(ctx, one.x - 40 * (1 - u), one.foot + 20, 0.5 * one.h, '#ffcf7a', 0.5, { flat: 0.2, grain: 0.1 });
  }
  ctx.restore();
}
/** The label of the other company: a paler paper with a line, a bar and two lines, no words */
function paperOfTheOther(c) {
  const [top, foot] = [AMPOULE.label[0] - 0.015, AMPOULE.label[1] - 0.02];
  form(c, (q) => { q.moveTo(-0.245, top); q.quadraticCurveTo(0, top + 0.012, 0.245, top); q.lineTo(0.245, foot); q.quadraticCurveTo(0, foot + 0.012, -0.245, foot); q.closePath(); }, '#f6e4e2', sh(0.25, 0, 0.1, 0, '#d8a9a0', 0.8), sh(-0.25, 0, -0.17, 0, '#ecc9bd', 0.6),
    (q) => { q.fillStyle = '#7c4a72'; q.beginPath(); for (const [x, y, wide, high] of [[-0.12, 0.06, 0.24, 0.018], [-0.17, 0.11, 0.34, 0.07], [-0.12, 0.215, 0.24, 0.015], [-0.09, 0.25, 0.18, 0.015]]) q.roundRect(x, top - 0.02 + y, wide, high, 0.007); q.fill(); });
}
/** The lamp on its cord. there 0..1 = how much of cord and socket is there: at 0 it is only a ball of light */
function lampOn(ctx, [x, y], there = 1) {
  const k = 540;
  glowOf(ctx, x, y, 58, 1, 0.9);
  const neck = [x + (REST.lamp[0] - x) * 0.13, y - 0.31 * k];
  ctx.save();
  ctx.globalAlpha *= there;
  form(ctx, limb([[mix(x, REST.lamp[0], 0.82), -80], [mix(neck[0], REST.lamp[0], 0.3), mix(neck[1], -80, 0.3)], neck], [3.4, 3.4, 3.4], 30), '#241552');
  const lean = Math.atan2(REST.lamp[0] - x, 1000);
  ctx.translate(neck[0], neck[1]);
  ctx.rotate(lean);
  form(ctx, (c) => c.roundRect(-34, -10, 68, 74, 14), '#3a2358', sh(-36, 0, 10, 0, '#160c3a', 0.9), sh(36, 0, 6, 0, '#ffb46a', 0.7), sh(0, 70, 0, 20, '#ffcf8a', 0.7));
  form(ctx, (c) => c.roundRect(-26, 58, 52, 16, 5), BRASS.base, sh(0, 76, 0, 58, BRASS.lit, 0.9));
  ctx.restore();
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(lean * there);
  if (there > 0.5) {
    ctx.save();
    ctx.globalAlpha *= clamp(2 * there - 1);
    bulb(ctx, 0, -0.228 * k, k, { lit: 1, tilt: Math.PI, turn: 0.6 });
    ctx.restore();
  }
  halo(ctx, 0, 0, 84, '#fffdf0', 1 - 0.25 * there, { grain: 0 });
  ctx.restore();
}

/** What is written on the dark side of the wall */
function saying(ctx, t, q) {
  words(ctx, t, [{ w: 'SAME', t: q.same }, { w: 'IDEA', t: q.idea }], 104, 262, { size: 142, lead: 0 });
  words(ctx, t, [{ w: 'TWO', t: q.two }, { w: 'COMPANIES', t: q.companies }], 110, 358, { size: 72, lead: 0 });
}

/** The two shadows as they lie on the wall at time t, for the picture that comes after them: outlines(more) = [one, the other], cast(ctx, shapes, a) = draws any outlines in the same way */
export function sistersShadows(t, s) {
  const { shadows } = hanging(t, sistersPlan(s));
  return { outlines: (more = 0) => shadows.map((one) => shadowPoints(one, more)), cast: castOnTheWall };
}

/** 2.24. down, there, word = what is not there yet while we come from the X, shapes = other outlines instead of the shadows, gold 0..1 = the light in them, raise = px the lamp has been pulled up, lamp = false: somebody else paints it */
export function sistersPicture(ctx, t, s, { down = 0, there = 1, word = 1, shapes = null, gold = 1, raise = 0, lamp = true } = {}) {
  const q = sistersPlan(s);
  const now = hanging(t, q);
  wall(ctx, [mix(now.lamp[0], 1250, 0.72), 470 - 0.5 * raise]);
  castOnTheWall(ctx, shapes ?? ((more) => now.shadows.map((one) => shadowPoints(one, more))));
  for (const one of now.shadows) goldInside(ctx, one, gold);
  table(ctx, t, now, down);
  if (lamp) lampOn(ctx, [now.lamp[0], now.lamp[1] - raise], there);
  if (word <= 0) return;
  ctx.save();
  ctx.globalAlpha *= word;
  saying(ctx, t, q);
  ctx.restore();
}

/** 2.23 → 2.24: the lamps of the X go out from the tips inwards, only the one in the middle stays. It is the lamp in front of a wall, and the two dark beams are shadows on it: they close like scissors and are the shadows of two ampoules */
export const beamsAreShadows = {
  k: 'fn',
  lead: 0,
  dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const q = sistersPlan(s);
    const { lamp, shadows } = hanging(t, q);
    const cross = crossOnTheScreen(t, s);
    const near = Math.exp(mix(0, Math.log(1.34), s2(clamp(u / 0.6))));
    const go = s2(clamp(u / 0.5));
    const at = [mix(cross.middle[0], lamp[0], go), mix(cross.middle[1], lamp[1], go)];
    const placed = ([x, y]) => [at[0] + (x - cross.middle[0]) * near, at[1] + (y - cross.middle[1]) * near];
    // the X, as it was, and the night over it
    if (u < 0.62) {
      through(ctx, { x: cross.middle[0], y: cross.middle[1], r: 1 }, { x: at[0], y: at[1], r: near }, (c) => flight(c, t, s, { word: 1 - smooth(0, 0.2, u), alive: (arm, n) => 1 - smooth(0.02 + 0.045 * (6 - n), 0.12 + 0.045 * (6 - n), u) * (n ? 1 : 0) }));
      form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#0c0a34', 0.94 * smooth(0.04, 0.42, u)));
    }
    // the wall comes out of the dark around the lamp
    const [picture, c] = memo('the wall in its growing light', () => canvas(W + 120, H + 120));
    c.reset();
    c.save();
    c.translate(60, 60);
    const close = s2(clamp((u - 0.3) / 0.6));
    const beams = (more) => cross.beams(more / near).map((points) => resample(points.map(placed), 180));
    const shapes = (more) => { const from = beams(more); return shadows.map((one, i) => morph(from[i], shadowPoints(one, more), close)); };
    sistersPicture(c, t, s, { down: 600 * (1 - smooth(0.36, 0.94, u)), lamp: false, word: 0, shapes, gold: smooth(0.86, 1, u) });
    c.restore();
    const reach = mix(40, 2300, smooth(0.1, 0.74, u) ** 1.4);
    const fade = c.createRadialGradient(at[0] + 60, at[1] + 60, mix(0.35, 0.96, smooth(0.6, 0.98, u)) * reach, at[0] + 60, at[1] + 60, reach);
    fade.addColorStop(0, 'rgba(0,0,0,1)');
    fade.addColorStop(0.5, 'rgba(0,0,0,.72)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalCompositeOperation = 'destination-in';
    c.fillStyle = fade;
    c.fillRect(0, 0, W + 120, H + 120);
    ctx.save();
    ctx.globalAlpha *= smooth(0.06, 0.18, u);
    ctx.drawImage(picture, -60, -60);
    ctx.restore();
    if (u < 0.7) castOnTheWall(ctx, shapes, smooth(0.1, 0.34, u) * (1 - smooth(0.55, 0.7, u)), mixHex('#161850', '#28154f', close));
    ctx.save();
    ctx.globalAlpha *= smooth(0, 0.12, u); // it takes the place of the lamp in the middle, before the wall comes out behind it
    lampOn(ctx, at, smooth(0.42, 0.8, u));
    ctx.restore();
    return undefined;
  },
};
