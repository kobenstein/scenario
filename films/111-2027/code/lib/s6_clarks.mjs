// S.17 · Out of your window and over the sleeping land to Jack Clark's house, much closer than before. Only its round window is awake: he walks past it with a tray and a small teapot. (Who the tea is for, we see in S.26)
import { circlePts, flatLook, form, glide, halo, limb, lin, mix, personS, prng, rgba, scaled, sh, STRIDE, W } from '../../../../bausatz/index.mjs';
import { candlelight, clarksHouse, flicker, roundWindow } from './clarks_house.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { land, sky } from './s6_cab.mjs';
import { neighbour, roundTree, standsAt } from './s6_house.mjs';
import { inSteps, underneath } from './s6_teile.mjs';

export function clarksPlan(s) {
  return { start: s.r('S.17'), name: s.w('Jack Clark'), house: s.w("Clark's house"), end: s.r('S.18') };
}
/** Where we end: so many px are one metre of the house, its middle and the ground under it on the screen */
export const CLOSE = { x: 836, y: 1186, k: 142 };
const F = 1250;
/** We never tilt, because the house is flat towards us: the horizon moves instead */
function flight(t, p) {
  const go = glide(t, [[p.start - 0.55, 0], [p.house - 0.02, 1]]);
  const calm = glide(t, [[p.house - 0.3, 0], [p.end + 0.6, 1]]);
  const far = Math.exp(mix(Math.log(168), Math.log(F / CLOSE.k), go)) * (1 - 0.025 * calm);
  const high = mix(17, 2.5, go ** 1.4);
  const horizon = mix(330, CLOSE.y - 2.5 * CLOSE.k, go ** 1.8);
  const side = mix(4, (W / 2 - CLOSE.x) / CLOSE.k, go);
  const see = eye({ at: [side, high, -far], f: F, cx: mix(538, W / 2, smooth(0, 0.42, go)), cy: horizon, near: 0.5 });
  see.horizon = horizon;
  see.go = go;
  return see;
}
/** Where the house stands then: [x, y, k], and its round window as { x, y, r, frame } */
export const clarksAt = (t, s) => flight(t, clarksPlan(s))([0, 0, 0]).slice(0, 3);
export const clarksWindow = (t, s) => roundWindow(...clarksAt(t, s));

const GROVE = [[-15, 14, 9], [14.5, 9, 8.4], [-22, 26, 11], [23, 22, 10.5], [-11.5, 6, 6.2], [31, 6, 8], [-34, 8, 9]];
const BEFORE = [[-9.5, -9, 5.6], [15.5, -14, 6.4], [-21, -26, 7], [27, -34, 7.5], [-13, -48, 6.6], [12, -66, 6.8], [-34, -70, 8], [36, -84, 8]];
const OTHERS = [[-48, 30, 0.5, 1.1], [52, 44, -0.5, 1.2], [-30, -60, 0.3, 1], [44, -44, -0.4, 1], [84, 20, -0.6, 1.2], [-86, -16, 0.6, 1.2]];
/** Hollyhocks at the edge of his garden, close to us and still dark: [x, z, high, bend] in metres */
const STEMS = [[1.7, -6.8, 2.74, -0.05], [2.42, -6.95, 3.02, 0.08], [1.93, -6.72, 2.98, 0.05], [2.62, -6.7, 2.7, 0.06], [2.17, -6.62, 2.8, 0.09]];
const petals = (x, y, r, turn) => Array.from({ length: 45 }, (_, i) => {
  const angle = (i / 45) * 2 * Math.PI;
  const wide = r * (1 + 0.11 * Math.abs(Math.cos(2.5 * angle + turn)));
  return [x + wide * Math.cos(angle), y + 0.9 * wide * Math.sin(angle)];
});
function hollyhocks(c, see, t) {
  const [, , near] = see([2.2, 0, -6.7]);
  if (near < 60) return;
  const there = lin(60, 170, near);
  const random = prng(1709);
  const path = (shapes) => (q) => shapes.forEach((points) => { points.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); });
  for (const [x, z, high, bend] of STEMS) { // stem by stem, the nearer ones over the others
    const at = (up) => see([x + (bend + 0.02 * Math.sin(1.1 * t + 5 * x)) * (up / high) ** 2, up, z]);
    const [topX, topY, k] = at(high);
    const [green, flowers, inner, hearts] = [[], [], [], []];
    green.push(limb([at(1), at(0.7 * high), at(high)].map(([a, b]) => [a, b]), [0.02 * k, 0.016 * k, 0.007 * k], 24));
    for (let i = 0; i < 15; i++) {
      const [side, tilt, size] = [i % 2 ? 1 : -1, random(), random()];
      const [sx, sy] = at(high - 0.02 - 0.052 * i - 0.0012 * i * i);
      const r = Math.min(0.074, 0.012 + 0.0075 * i) * (0.86 + 0.28 * size) * k;
      const [ox, oy] = [sx + side * r * (0.5 + 0.35 * tilt), sy + 0.1 * r];
      if (i < 4) green.push(circlePts(ox, oy, r, 16));
      else { flowers.push(petals(ox, oy, r, 6 * tilt)); inner.push(petals(ox - 0.06 * r, oy + 0.05 * r, 0.62 * r, 6 * tilt)); hearts.push(circlePts(ox - 0.08 * r, oy + 0.08 * r, 0.2 * r, 12)); }
    }
    const [left, right] = [topX - 0.13 * k, topX + 0.13 * k];
    form(c, path(green), rgba('#12123f', there), sh(left, 0, topX + 0.03 * k, 0, '#5a3a62', 0.8 * there));
    for (const [shapes, tone, warm, cold] of [[flowers, '#211b60', '#c0705c', '#5a68c8'], [inner, '#1a1652', '#7d4664', '#39408e']]) form(c, path(shapes), rgba(tone, there), sh(left - 0.02 * k, topY + 0.5 * k, topX + 0.03 * k, topY + 0.46 * k, warm, 0.85 * there), sh(right + 0.03 * k, topY, topX, topY + 0.1 * k, cold, 0.7 * there));
    form(c, path(hearts), rgba('#e0a050', 0.5 * there));
  }
}
// ── he is still up ──
const DARK = flatLook('#43182f');
/** A tray with a small teapot and a cup, dark as he is */
function tray(c, x, y, w, h) {
  const foot = y + h - 14;
  form(c, (q) => q.roundRect(x - 52, foot, w + 104, 18, 9), DARK.shoe);
  form(c, (q) => { q.ellipse(x + 62, foot - 40, 54, 44, 0, 0, 7); q.closePath(); }, DARK.shoe);
  form(c, limb([[x + 104, foot - 34], [x + 138, foot - 48], [x + 152, foot - 84]], [17, 11, 8], 20), DARK.shoe);
  form(c, limb([[x + 22, foot - 74], [x - 26, foot - 62], [x - 22, foot - 22], [x + 20, foot - 14]], [8, 8, 8, 8], 24), DARK.shoe);
  form(c, circlePts(x + 62, foot - 90, 13, 16), DARK.shoe);
  form(c, [[x + 176, foot - 46], [x + 236, foot - 46], [x + 226, foot], [x + 186, foot]], DARK.shoe);
}
/** On the words "Jack Clark's house" he walks past his own window, dark before the candle. In metres from the middle of the pane */
function walksPast(c, t, p) {
  const far = 1.3 * (t - p.name - 0.72);
  if (Math.abs(far) > 1.62) return;
  personS(c, -far, 1.3, 1.92, { t, flip: true, ph: far / (STRIDE * 1.92), amp: 1, bow: 0.05, nod: -0.25, look: DARK, arms: 'carry', load: tray, loadH: 130 });
}
/** What is behind the round window: the curtains with the candle, he himself, and his shadow that runs along over the curtains */
function hisWindow(c, t, p) {
  candlelight(c, t, { figure: (q) => walksPast(q, t, p) });
  c.save();
  c.globalAlpha *= 0.34;
  walksPast(c, t, p);
  c.restore();
}
/** The moon stands on the right: its light on the edges of the roof and the chimney, and small in the pane of the wide window. In metres, like the house */
function moonlight(ctx, x, y, k) {
  const cold = '#aebcff';
  scaled(ctx, x, y, k, (c) => {
    form(c, [[2.1, -9.6], [3.0, -9.6], [3.0, -6.36], [2.1, -7.54]], null, sh(3.04, 0, 2.66, 0, cold, 0.9)); // down to the roof, which stands before it
    form(c, (q) => q.rect(2.0, -9.78, 1.1, 0.24), null, sh(3.14, 0, 2.6, 0, '#dfe4ff', 0.9));
    form(c, [[0, -10.3], [5.02, -3.74], [4.98, -3.2], [0, -9.76]], null, sh(2.5, -7.04, 2.12, -6.75, '#8296f0', 0.85));
    form(c, limb([[0.02, -10.29], [2.5, -7.03], [5.0, -3.75]], [0.02, 0.03, 0.036], 20), '#c9d2ff');
    form(c, limb([[4.72, -4.42], [8.9, -2.94]], [0.02, 0.034], 12), cold);
    halo(c, 2.58, -2.32, 0.34, '#8fa4f0', 0.55, { grain: 0 });
    form(c, circlePts(2.58, -2.32, 0.1, 24), '#cdd6ff');
  });
}
/** The whole picture: the night outside. t runs through the flight */
export function clarksNight(ctx, t, s) {
  const p = clarksPlan(s);
  const see = flight(t, p);
  sky(ctx, see.horizon, 1);
  land(ctx, see, 1);
  // the moon, high on the right
  const [mx, my] = [mix(1150, 1590, see.go), mix(60, 196, see.go)];
  halo(ctx, mx, my, 300, '#8fa4f0', 0.4, { grain: 0.4 });
  form(ctx, circlePts(mx, my, 46, 60), '#e6e4fb', sh(mx + 60, my - 20, mx - 26, my + 12, '#7f86d8', 0.95));
  const things = [
    ...OTHERS.map(([x, z, turn, size]) => ({ z, draw: () => neighbour(ctx, see, standsAt([x, z], turn, size), 0.5) })),
    ...GROVE.map(([x, z, high], i) => ({ z, draw: () => roundTree(ctx, see, [x, z], high, i % 4) })),
    { z: 0, draw: () => {
      const [x, y, k] = see([0, 0, 0]);
      underneath(ctx, x + k, y, 9 * k, '#05061f', 0.7, 0.08);
      clarksHouse(ctx, x, y, k, t, { inside: (c) => hisWindow(c, t, p) });
      moonlight(ctx, x, y, k);
      halo(ctx, x, y + 0.6 * k, 6 * k, '#e08a4a', 0.35 * flicker(t), { flat: 0.16, grain: 0.6 });
    } },
    ...BEFORE.map(([x, z, high], i) => ({ z, draw: () => roundTree(ctx, see, [x, z], high, i % 4) })),
  ].sort((one, other) => other.z - one.z);
  for (const { z, draw } of things) if (z - see.at[2] > 2.5) draw();
  hollyhocks(ctx, see, t);
}
/** S.17 */
export const clarks = (ctx, t, s) => clarksNight(ctx, t, s);
