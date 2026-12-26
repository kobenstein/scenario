// 1.38 · The golden disc of the prize fans out into blades, it is the engine of a plane, and the plane takes off right over our heads. On its wings stands what the insiders call it.
import {
  art, form, H, halo, limb, lin, memo, mix, P, plate, prng, rgba, s2, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { lookAt, place } from './eye.mjs';
import { layOn } from './mill.mjs';
import { smooth, through, zoomBetween } from './passage.mjs';
import { plane } from './plane.mjs';
import { prizeDisc, prizeSeen, rowPlan } from './s1_row.mjs';
import { onSheet } from './sheet.mjs';

const TURN = 2 * Math.PI;
const RAD = Math.PI / 180;
export const takeoffPlan = (s) => {
  const w = (phrase, nth, from) => s.T.G(phrase, nth, s.r(from) - 0.1);
  return { from: s.r('1.38'), insiders: w('insiders', 0, '1.38'), takeoff: w('takeoff', 0, '1.38'), next: s.r('1.39'), landing: w('landing', 0, '1.39'), tower: s.r('1.40') };
};

// ── the evening sky for any height of the camera: 1375 px are one radian ──
const DEGREE = 24;
const dome = () => memo('evening from the horizon to the zenith', () => plate(W + 200, 90 * DEGREE, (x, y) => {
  const up = 90 - y / DEGREE + 5 * ((x - 700) / 1100) ** 2;
  return Math.min(1, Math.max(0, up) / 90) ** 0.5;
}, [[0, '#f09a80'], [0.16, '#d9718c'], [0.27, '#a5559c'], [0.4, '#6d449f'], [0.56, '#3f2f8a'], [0.75, '#221c64'], [1, '#141348']], { grain: 0.26, seed: 138 }));
const stars = () => memo('stars over the take-off', () => {
  const random = prng(1380);
  return Array.from({ length: 260 }, () => { const [round, high] = [random() * TURN, Math.asin(0.24 + 0.76 * random())]; return { to: [9000 * Math.cos(high) * Math.sin(round), 9000 * Math.sin(high), 9000 * Math.cos(high) * Math.cos(round)], size: random() ** 3, phase: random() * 7 }; });
});
/** Returns the height of the horizon on the screen */
export function eveningSky(ctx, see, t, { a = 1 } = {}) {
  const line = see.pitch < 1.2 ? see([1e5 * Math.sin(see.yaw), 0, 1e5 * Math.cos(see.yaw)])[1] : 1e4;
  const drawn = Math.min(line, 540 + see.pitch * DEGREE * 57.3 + 300);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.fillStyle = '#141348';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(dome(), -100, Math.round(drawn) - 90 * DEGREE);
  for (const { to, size, phase } of stars()) {
    const [x, y, , deep] = see(to);
    if (deep < 1 || x < -10 || x > W + 10 || y < -10 || y > H + 10) continue;
    ctx.fillStyle = rgba(P.c0, Math.round((0.35 + 0.35 * Math.sin(t * (1.2 + size) + phase)) * 20) / 20);
    ctx.beginPath();
    ctx.arc(x, y, 1.1 + 2.2 * size, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  return line;
}
// thin clouds high above, they lie on a plane 300 m over us
const veil = () => soft('veils over the take-off', 2600, 2600, (c) => {
  const random = prng(381);
  for (let i = 0; i < 34; i++) {
    const [x, y, long, thick] = [200 + 1900 * random(), 100 + 2400 * random(), 500 + 700 * random(), 16 + 60 * random() ** 2];
    c.globalAlpha = 0.18 + 0.32 * random();
    form(c, limb([[x, y], [x + 0.3 * long, y - 60], [x + 0.65 * long, y - 60], [x + long, y - 150]], [1, thick, 0.7 * thick, 1], 40), ['#4c3aa0', '#6f47a8', '#9a549f'][Math.floor(random() * 3)]);
  }
}, 12, 4);

// ── the plane over us. It flies towards us, its right wing is on the left side of the picture ──
const PLANE = place({ at: [0, 0, 0], heading: -Math.PI / 2 });
const ENGINE = [9.2, -3.3, -6.9]; // the engine on the right side of the picture
const CLOSE = 6.5; // m in front of it at the beginning
const BESIDE = -4.8; // m, how far beside its middle the camera ends
/** The camera swings from the front of the engine down under the plane. zoom = the engine larger than it would be from there, x and y = where it stands on the screen */
export function underEye(t, p) {
  const swing = smooth(p.from + 0.1, p.takeoff - 0.06, t);
  const angle = 87.2 * RAD * swing ** 0.92;
  const rise = 4.2 * lin(p.takeoff - 0.4, p.next + 0.8, t) ** 1.4;
  const far = mix(CLOSE, 27, swing ** 1.25) + rise;
  const pivot = [mix(ENGINE[0], 0.2, smooth(0.08, 0.8, swing)), mix(ENGINE[1], -1.4, swing), 0];
  const across = smooth(0.02, 0.75, swing);
  const stand = mix(ENGINE[2], BESIDE, across); // never exactly under the plane: there its shades would jump from one side to the other
  const from = [pivot[0] + far * Math.cos(angle), pivot[1] - far * Math.sin(angle), stand];
  const f = 1500 * Math.exp(mix(Math.log(FULL / ((1.42 * 1500) / CLOSE)), 0, smooth(p.from + 0.04, p.from + 0.78, t)));
  const look = { f, roll: mix(0, -0.11, swing) + 0.02 * Math.sin(1.1 * (t - p.from)), near: 0.3 };
  const [x, y] = lookAt(PLANE.put(from), PLANE.put([pivot[0], pivot[1], stand]), look)(PLANE.put([pivot[0], pivot[1], mix(ENGINE[2], 0, across)]));
  const middle = { cx: W - x, cy: H - y }; // the picture is shifted so that the plane still flies in its middle
  return Object.assign(lookAt(PLANE.put(from), PLANE.put([pivot[0], pivot[1], stand]), { ...look, ...middle }), middle);
}
const FULL = 1180; // px, radius of the engine when it fills the picture
const letters = (word) => art(`on the wing ${word}`, 1110, 350, (c) => {
  const style = { size: 470, font: 'serif', sp: word === 'OFF' ? 60 : 26, align: 'center', color: '#fff0c4' };
  type(c, word, 555 + style.sp / 2, 336, style);
}, 1.2);
const underWing = (right) => mix(-1.98, -0.2, (Math.abs(right) - 2.3) / 17.3);
/** The thin clouds high above, for a camera that looks up */
export function veils(ctx, see, t, p, a = 1) {
  const [vx, vy, vk, deep] = see([0, 300, 40]);
  if (deep < 40 || a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(vx, vy);
  ctx.rotate(see.roll);
  const size = 0.3 * vk;
  ctx.drawImage(veil(), -1300 * size, (-1300 + 260 * (t - p.from)) * size, 2600 * size, 2600 * size);
  ctx.restore();
}
/** plane.mjs shades the swelling at the root of a wing along a line that stands upright. From below that line is only a few px long, and the shade jumps from one side to the other. For us it goes from the middle of the belly outwards */
const outwards = ([ahead, up, right]) => (Math.abs(right) !== 2.4 ? [ahead, up, right] : up === -2.7 ? [ahead, -2.7, right / 6] : up === -1 ? [ahead, -1.9, right * 1.42] : [ahead, up, right]);
/** on 0 … 1 = the words on the wings shine · where = the place of the plane */
export function overhead(ctx, t, p, see, { on = s2(lin(p.takeoff - 0.95, p.takeoff - 0.6, t)), sky = true, where = PLANE } = {}) {
  if (sky) {
    eveningSky(ctx, see, t);
    veils(ctx, see, t, p);
  }
  onSheet(ctx, 'plane over us', (c) => {
    plane(c, see, { ...where, put: (point) => where.put(outwards(point)) }, { t, lit: 1, bright: 0.2 });
    c.globalCompositeOperation = 'source-atop'; // the last light comes from the horizon behind its tail
    const tail = see(where.put([-22, 0, 0]));
    const nose = see(where.put([10, 0, 0]));
    if (tail[3] > 1 && nose[3] > 1) {
      const low = s2(lin(0.5, 1.2, see.pitch));
      if (low > 0) sh(tail[0], tail[1], mix(tail[0], nose[0], 0.75), mix(tail[1], nose[1], 0.75), '#ff9a72', 0.6 * low)(c);
    }
    if (on > 0) for (const side of [1, -1]) {
      const [gx, gy, gk, deep] = see(where.put([-2.6, -1.4, 9 * side]));
      if (deep > 1) halo(c, gx, gy, 7.6 * gk, '#ff9d5c', 0.5 * on, { op: 'source-atop', flat: 0.62, grain: 0.45, rot: 0.1 * side + see.roll });
    }
    c.globalCompositeOperation = 'source-over';
  });
  if (on <= 0) return;
  ctx.save();
  ctx.globalAlpha *= on;
  onSheet(ctx, 'words on the wings', (c) => { // on a sheet of their own: half transparent tiles would show where they overlap
    for (const [word, side] of [['TAKE', 1], ['OFF', -1]]) {
      const at = (u, v) => { const right = side * (side > 0 ? mix(14.6, 3.5, u) : mix(3.5, 14.6, u)); const foot = -3.55 - 0.127 * (Math.abs(right) - 3.5); return see(where.put([foot + 3.5 * (1 - v), underWing(right) - 0.06, right])); };
      const corners = [at(0, 0), at(1, 0), at(0, 1), at(1, 1)];
      if (corners.some((one) => one[3] < 0.5)) continue;
      if (Math.hypot(corners[0][0] - corners[2][0], corners[0][1] - corners[2][1]) > 6) layOn(c, letters(word), at, 24, 2);
    }
  });
  ctx.restore();
}
/** 1.38 */
export function takeOff(ctx, t, s) {
  const p = takeoffPlan(s);
  overhead(ctx, t, p, underEye(t, p));
}

/** The gold of the disc, cut along the blades of the turbine: sweep 0 = still one disc … 1 = every piece has closed like a fan */
function goldenBlades(ctx, { x, y, r }, sweep, turn) {
  const blades = 18;
  const edge = (start, offset) => Array.from({ length: 15 }, (_, i) => { // the same curve as the blades in machine.mjs
    const radius = 500 * (i / 14);
    const share = Math.min(1, Math.max(0, (radius - 112) / 326));
    const angle = start - 0.62 * share ** 1.25 + offset;
    return [x + (r / 500) * radius * Math.cos(angle), y + (r / 500) * radius * Math.sin(angle)];
  });
  const [opens, closes] = [(sweep * TURN) / blades, TURN / blades + 0.004];
  const pieces = Array.from({ length: blades }, (_, i) => { // out along one blade, a stretch of the rim, back along the next
    const start = turn + (i / blades) * TURN;
    const [lead, trail] = [edge(start, opens), edge(start, closes)];
    const rim = Array.from({ length: 9 }, (_, n) => { const angle = start - 0.62 + mix(opens, closes, (n + 1) / 10); return [x + r * Math.cos(angle), y + r * Math.sin(angle)]; });
    return { lead, trail, outline: [...lead, ...rim, ...trail.toReversed()] };
  });
  ctx.save();
  ctx.beginPath();
  for (const { outline } of pieces) { outline.forEach(([px, py], i) => ctx[i ? 'lineTo' : 'moveTo'](px, py)); ctx.closePath(); }
  ctx.clip(); // not inside another clip: with three of them in one another a corner of the light was missing in one picture
  prizeDisc(ctx, x, y, r, 1);
  for (const { lead, trail, outline } of pieces) {
    const [a, b] = [lead[9], trail[9]];
    form(ctx, outline, null, sh(b[0], b[1], mix(b[0], a[0], 0.9), mix(b[1], a[1], 0.9), P.g4, 0.8 * Math.min(1, 4 * sweep)), sh(a[0], a[1], mix(a[0], b[0], 0.35), mix(a[1], b[1], 0.35), P.g0, 0.8 * Math.min(1, 4 * sweep)));
  }
  ctx.restore();
}

/** 1.37 → 1.38: we shoot at the golden prize, it fans out into blades, and it is an engine */
export const prizeToEngine = {
  k: 'fn', lead: 0.42, dur: 0.86,
  fn: (ctx, u, before, after, t, s) => {
    const p = takeoffPlan(s);
    const row = rowPlan(s);
    const seen = prizeSeen(t, row);
    const share = lin(p.from - 0.42, p.from + 0.16, t);
    const now = zoomBetween(seen, { x: W / 2, y: H / 2, r: FULL }, 1 - (1 - share) * (1 - share) * (1 + 2 * share) + 0 * share);
    const covered = now.r > 1102 + Math.hypot(now.x - W / 2, now.y - H / 2);
    if (!covered) through(ctx, seen, now, (c) => before(c));
    const sweep = s2(lin(p.from - 0.12, p.from + 0.3, t));
    if (sweep > 0) {
      ctx.save();
      if (!covered) { ctx.beginPath(); ctx.arc(now.x, now.y, now.r, 0, TURN); ctx.clip(); }
      ctx.translate(now.x, now.y);
      ctx.scale(now.r / FULL, now.r / FULL);
      ctx.translate(-W / 2, -H / 2);
      after(ctx);
      ctx.restore();
    }
    if (sweep > 0 && sweep < 0.995) goldenBlades(ctx, now, sweep, t * 7);
  },
};
