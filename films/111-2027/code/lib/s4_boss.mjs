// 4.06 and 4.11 to 4.13 · The boss of the department: the highest chair, the largest desk, behind it the lights of Tokyo. Then the chair turns round.
// Metres: x to the right, y up, z away from us. The front of the desk stands at z = 0. Everything of his is five times as large as at the other desks.
import { collar } from '../../../../bausatz/coat.mjs';
import {
  art, circlePts, clamp, dress, form, glide, H, halo, handShape, kf, limb, lin, memo, mix, mixHex, orb, P, personF, prng, rgba, s2, scaled, sh, spring, type, W, widthOf, words,
} from '../../../../bausatz/index.mjs';
import { breath } from '../../../../bausatz/person-parts.mjs';
import { seenFrom } from '../../../../bausatz/slices.mjs';
import { eye } from './eye.mjs';
import { spin, turbine } from './machine.mjs';
import { through, timesOf, zoomBetween } from './passage.mjs';
import { hoop } from './ring.mjs';
import { longShadow } from './s3_teile.mjs';
import { AWAY, backOfChair, chair, TO_US } from './s4_chair.mjs';
import { folder, laid, STUFFED } from './s4_folder.mjs';
import { CITY, cityPicture, zeroOnRack } from './s4_hall.mjs';
import { box, onFace } from './solid.mjs';

const TURN = 2 * Math.PI;
export const BOSS = { top: 3.2, half: 7.1, deep: 2.8, chair: [0.5, 0, 5.2], size: 1.25, wall: 12 };
const toDesk = (see) => ([out, up, right]) => see([right, up, -out]);

// ── his place at the window ──
/** The window front with the city behind it: the tower stands far on the left, the sign TOKYO already outside the picture */
function windows(ctx, see, t) {
  const { wall } = BOSS;
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#0c1042');
  const [l, top] = see([-30, 15.5, wall]);
  const [r, sill] = see([30, 1, wall]);
  const size = (1.55 * see.f) / 1250;
  const [, line] = see([see.at[0], see.at[1], see.at[2] + 5000]);
  const x = 322 - 132 * size; // far away: it stands still when we move
  ctx.save();
  ctx.beginPath();
  ctx.rect(l, top, r - l, sill - top);
  ctx.clip();
  ctx.fillStyle = '#0b1140';
  ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.drawImage(cityPicture(), x - (CITY.wide / 2) * size, line - CITY.line * size, CITY.wide * size, CITY.high * size);
  for (let i = 0; i < 16; i++) { // cars on the elevated road
    const way = (((i * 0.37 + t * (i % 2 ? 0.021 : -0.017)) % 1) + 1) % 1;
    form(ctx, circlePts(mix(-60, W + 60, way), line + (i % 2 ? 46 : 40) * size, 2.6 * size, 10), i % 2 ? '#ffe9b8' : '#ffb05c');
  }
  ctx.restore();
  for (let post = -24; post <= 24; post += 4.8) {
    const [px, , k] = see([post, 5, wall]);
    form(ctx, (c) => c.rect(px - 0.09 * k, top, 0.18 * k, sill - top), '#141958', sh(px + 0.1 * k, 0, px - 0.05 * k, 0, '#090c36', 0.9));
  }
  form(ctx, (c) => c.rect(-40, sill - 4, W + 80, 9), '#4c54b4');
  form(ctx, (c) => c.rect(-40, sill + 5, W + 80, H + 80 - sill), '#171c60', sh(0, H, 0, sill, '#090d3a', 0.9), sh(0, sill, 0, sill + 160, '#5a4796', 0.45)); // polished floor
}

/** The desk: dark lacquer with panels in its front. glow 0..1 = light of the machine on it */
function desk(ctx, see, glow) {
  const { top, half, deep } = BOSS;
  const to = toDesk(see);
  const from = [-see.at[2], see.at[1], see.at[0]];
  if (see.at[1] < top - 0.26) form(ctx, [[-half - 0.14, -0.14], [half + 0.14, -0.14], [half + 0.14, 0.05], [-half - 0.14, 0.05]].map(([x, z]) => see([x, top - 0.258, z])), '#0c1046'); // the slab stands out a little: from below
  box(ctx, to, from, [[-deep, 0], [0, top - 0.26], [-half, half]], { out: ['#262d8c', (q) => sh(...q[2].slice(0, 2), q[2][0], mix(q[2][1], q[1][1], 0.95), '#0b0f42', 0.95)], left: '#151a5a', right: '#151a5a' });
  onFace(ctx, to, [0, top - 0.26, 0], (c) => {
    form(c, (q) => q.rect(-half * 100, 0, half * 200, 16), rgba('#0a0d3a', 0.75)); // the shadow of the slab
    const wide = (half * 200 - 60) / 5;
    for (let n = 0; n < 5; n++) {
      const x = -half * 100 + 30 + n * wide;
      form(c, (q) => q.roundRect(x + 14, 44, wide - 28, 214, 6), '#1c226f', sh(0, 258, 0, 90, '#0b0f42', 0.9), sh(x + 14, 0, x + 30, 0, '#5560c8', 0.5));
      form(c, (q) => q.roundRect(x + 22, 52, wide - 44, 198, 4), '#2a3194', sh(0, 250, 0, 60, '#0e1249', 0.95), sh(0, 52, 0, 84, '#5a68d6', 0.55));
    }
  });
  box(ctx, to, from, [[-deep - 0.1, 0.14], [top - 0.26, top], [-half - 0.14, half + 0.14]], {
    out: [mixHex('#3f49ae', '#7f93f2', glow), (q) => sh(...q[2].slice(0, 2), ...q[1].slice(0, 2), '#2a3190', 0.8)], left: '#2a3190', right: '#2a3190',
    top: [mixHex('#232b80', '#2d3798', glow), (q) => sh(...q[2].slice(0, 2), ...q[1].slice(0, 2), mixHex('#4650b4', '#6b7ce6', glow), 0.7)],
  });
  if (see.at[1] > top && glow > 0) {
    const [x, y, k] = see([BOSS.chair[0], top, 1.7]);
    halo(ctx, x, y, 4.6 * k, P.c2, 0.85 * glow, { flat: clamp(((see.at[1] - top) / (1.7 - see.at[2])) * 1.1, 0.03, 0.5), grain: 0.25 });
  }
}
/** How far his disc has turned: it runs calmly, and faster for a moment when he shows himself */
const discTurn = (t, faster = null) => 1.9 * t + (faster === null ? 0 : 3.2 * (spin(t, faster, 1, 0.8) - spin(t, faster + 1.4, 1, 1.2)));
/** The dark glass before the blades, on which something can be written. Units: the radius of the disc is 500 */
function darkGlass(c, calm) {
  if (calm <= 0) return;
  c.save();
  c.globalAlpha *= calm;
  form(c, circlePts(0, 0, 446, 90), '#07173a', orb(0, 0, 440, '#0f4a74', 0.75));
  halo(c, 0, 0, 470, P.c2, 0.16, { grain: 0.4 });
  form(c, hoop(0, 0, 448, 440), '#7fe0ff');
  c.restore();
}

// ── what stands on the desk ──
/** The sign with his name: x = its middle, z = its foot */
function nameplate(ctx, see, x, z, light) {
  const [wide, high, back] = [4.5, 0.98, 0.34];
  const { top } = BOSS;
  const p = (right, up, deep) => see([x + right * wide, top + up, z + deep]);
  const [sx, sy, k] = p(0, 0, 0);
  form(ctx, (c) => c.ellipse(sx + 0.12 * k, sy + 1, wide * 0.53 * k, 0.09 * k, 0, 0, 7), rgba('#080b33', 0.6));
  const end = see.at[0] > x + wide / 2 ? 0.5 : see.at[0] < x - wide / 2 ? -0.5 : 0;
  if (end) form(ctx, [p(end, 0, 0), p(end, high, back), p(end, 0, 2 * back)], '#7a4f6a');
  const face = [p(-0.5, high, back), p(0.5, high, back), p(0.5, 0, 0), p(-0.5, 0, 0)];
  form(ctx, face, P.cream, sh(...face[2].slice(0, 2), mix(face[2][0], face[0][0], 0.6), mix(face[2][1], face[0][1], 0.6), '#cda98f', 0.6), sh(face[1][0], 0, mix(face[1][0], face[0][0], 0.6), 0, P.c1, 0.5 * light));
  const foot = [p(-0.506, 0.075, 0.02), p(0.506, 0.075, 0.02), p(0.506, 0, -0.02), p(-0.506, 0, -0.02)];
  form(ctx, foot, '#9a6a4c', sh(0, foot[2][1], 0, foot[0][1], '#4a2a44', 0.7));
  const long = Math.hypot(high, back);
  onFace(ctx, ([out, up, right]) => see([right, up, -out]), [-(z + back), top + high, x], (c) => {
    type(c, 'OSAMU ZENTAI', 0, 51, { size: 51, font: 'sans', weight: 800, sp: 1.2, align: 'center', color: '#1a1f66' });
    type(c, 'DEPARTMENT HEAD', 0, 86, { size: 25, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#3b3f93' });
  }, [back / long, -high / long, 0]);
}
/** The twenty folders wait in four piles of five, first at the back of the desk, in December at its front edge */
const STACKS = [[-5.75, 1.3], [-4.05, 1.6], [4.5, 1.6], [6, 1.3]];
const FOLDER_SIZE = 1.45;
function inPile(i, { shake = 0, front = false } = {}) {
  const [x, z] = STACKS[i % 4];
  const random = prng(520 + 331 * i);
  random();
  const askew = 0.2 * (random() - 0.5);
  return { at: [x + 0.12 * (random() - 0.5) + shake, BOSS.top + 0.06 + 0.116 * Math.floor(i / 4), front ? 0.66 : z], ahead: [Math.sin(askew), 0, Math.cos(askew)], out: [0, 1, 0] };
}

// ── 4.06 ──
export function bossPlan(s) {
  return { from: s.r('4.06'), osamu: s.w('Osamu'), machine: s.w('machine'), out: s.r('4.07') };
}
function bossCamera(t, p) {
  const [x, y, z, cy] = glide(t, [
    [p.from - 0.6, [0.5, 4.7, -8.3, 780]],
    [p.from + 0.1, [0.3, 4.65, -8.6, 772]],
    [p.from + 1.35, [-2.1, 4.2, -9.6, 712]],
    [p.out - 0.3, [-1.95, 4.2, -9.25, 712]],
    [p.out + 1, [-1.7, 4.3, -8, 700]],
  ]);
  return eye({ at: [x, y, z], f: 1430, cy, near: 0.05 });
}
/** 0 he looks out of the window … 1 he looks at us */
const roundTo = (t, p) => kf(t, [[p.machine - 0.6, 0], [p.machine - 0.44, -0.035, s2], [p.machine + 0.08, 1.03, s2], [p.machine + 0.3, 0.99, s2], [p.machine + 0.48, 1, s2]]);
export function boss(ctx, t, s) {
  const p = bossPlan(s);
  const see = bossCamera(t, p);
  const round = roundTo(t, p);
  const facing = s2(lin(0.45, 1, round));
  windows(ctx, see, t);
  chair(ctx, see, { at: BOSS.chair, size: BOSS.size, heading: mix(AWAY, TO_US, round), turn: discTurn(t, p.machine - 0.5), glow: 0.85 + 0.15 * Math.sin(2.6 * t) });
  desk(ctx, see, 0.2 + 0.8 * facing);
  for (let i = 0; i < 20; i++) { const { at, ahead, out } = inPile(i); folder(ctx, see, laid(at, ahead, out, FOLDER_SIZE), { dim: 0.2, thick: STUFFED }); }
  // a machine from the other desks pushes the sign along the edge. When the boss turns round, it hurries backwards and falls off the desk
  const [first, last, half, r] = [-9.4, -3.95, 2.25, 0.41];
  const push = glide(t, [[p.osamu - 0.8, first], [p.osamu - 0.42, -6.7], [p.osamu - 0.02, last], [p.osamu + 0.6, last]]);
  const settle = t > p.osamu ? 0.05 * (1 - spring(t - p.osamu, 3.4, 9)) : 0;
  nameplate(ctx, see, push + settle, 0.16, facing);
  const beside = last - half - r;
  const wheel = t < p.osamu ? push - half - r : beside - 0.1 * s2(lin(p.osamu + 0.05, p.osamu + 0.4, t)) + 0.012 * Math.sin(5 * (t - p.osamu)) - 2.6 * Math.max(0, t - p.machine - 0.02) ** 2 - 0.5 * s2(lin(p.machine, p.machine + 0.3, t));
  const edge = -BOSS.half - 0.14;
  const over = t > p.machine && wheel < edge ? (edge - wheel) / 1.9 : 0; // seconds since it has left the edge, roughly
  const [wx, wy, wk] = see([wheel, BOSS.top + r - 4.9 * over * over, 0.34]);
  if (wx > -90 && wy < H + 90) turbine(ctx, wx, wy, r * wk, { turn: wheel / r, blur: 0.1, lit: 0.95, glow: 0.4 });
}

/** The 0 of 0 PEOPLE is the back of a large chair */
export const zeroTurnsChair = {
  k: 'fn', lead: 0.45, dur: 0.98,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const seen = zeroOnRack(ctx, t, s);
    const there = backOfChair(bossCamera(t, bossPlan(timesOf(s, '4.06', '4.07'))), BOSS.chair, BOSS.size, BOSS.top);
    const now = zoomBetween(seen, there, s2(u));
    through(ctx, seen, now, before);
    const open = s2(lin(0.45, 1, u));
    const [wide, high] = [mix(0.82, 5, open) * now.r, mix(1, 4.4, open) * now.r];
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.06, 0.42, u));
    ctx.beginPath();
    ctx.roundRect(now.x - wide, now.y - high, 2 * wide, 2 * high, 0.92 * wide);
    ctx.clip();
    through(ctx, there, now, after);
    ctx.restore();
  },
};

// ── 4.11 to 4.13 ──
const VISITOR = dress(['#4350a4', '#c6f2ff', '#141a4c'], 'light', { hair: '#17132e' });
const STANDS = [-4.5, 0, -2.1]; // on the left: what he asks runs from him to the right, as one reads
export function askedPlan(s) {
  return { from: s.r('4.11'), december: s.w('December'), asked: s.w('asked'), boss: s.w('boss'), anything: s.w('anything'), stuck: s.w('stuck'), twenty: s.r('4.12'), once: s.r('4.13'), out: s.r('4.14') };
}
export function askedCamera(t, p) {
  const [x, y, z, cy] = glide(t, [
    [p.from - 0.6, [0.35, 1.5, -10, 780]],
    [p.asked, [0.1, 1.5, -10.4, 780]],
    [p.twenty - 0.3, [0, 1.55, -10.9, 780]],
    [p.twenty + 0.95, [0.1, 1.7, -12.1, 808]],
    [p.once + 0.75, [0.5, 6.35, -2.75, 540]],
    [p.out + 0.6, [0.5, 6.45, -1.95, 540]],
  ]);
  return eye({ at: [x, y, z], f: 1250, cy, near: 0.05 });
}
/** A calendar to tear leaves off, as large as everything of his. It stands at the back of the desk, on the left. half = half its width, high = how long a leaf is */
const CALENDAR = { x: -5, z: 2.05, half: 1.7, high: 2.6, foot: BOSS.top + 0.42 };
/** One leaf in cm, (0, 0) = the middle of its upper edge: the month, and under it five weeks */
function month(c, name) {
  const [w, h] = [CALENDAR.half * 200, CALENDAR.high * 100];
  form(c, (q) => q.rect(-w / 2, 0, w, h), '#ddd4f0', sh(0, h, 0, h * 0.2, '#7d74bd', 0.75), sh(w / 2, 0, w * 0.1, 0, P.c1, 0.4));
  form(c, (q) => q.rect(-w / 2, 0, w, 84), '#5046a8', sh(-w / 2, 0, w * 0.2, 0, '#2a2574', 0.8));
  type(c, name, 0, 61, { size: 55, font: 'sans', weight: 800, sp: 1.2, align: 'center', color: '#fff4d8' });
  for (let day = 0; day < 35; day++) form(c, (q) => q.roundRect(-w / 2 + 25 + (day % 7) * 42, 104 + 30 * Math.floor(day / 7), 34, 22, 3), day % 7 > 4 ? '#a99bd8' : '#8f86c8');
}
/** The two sides of a leaf as pictures: its front, and its back where the weeks shine through */
const leafSide = (name) => art(`calendar leaf ${name ?? 'back'}`, CALENDAR.half * 200, CALENDAR.high * 100, (c) => {
  const [w, h] = [CALENDAR.half * 200, CALENDAR.high * 100];
  if (name) { c.translate(w / 2, 0); month(c, name); return; }
  form(c, (q) => q.rect(0, 0, w, h), '#8f87d2', sh(0, 0, w * 0.7, h, '#5a52a8', 0.75), sh(w, h, w * 0.5, h * 0.3, '#c9c2f2', 0.5));
  for (let day = 0; day < 35; day++) form(c, (q) => q.roundRect(25 + (day % 7) * 42, 104 + 30 * Math.floor(day / 7), 34, 22, 3), rgba('#5a52a8', 0.28));
}, 1.4);
/** November is over: its leaf tears off, tips forward over the desk and sails to the floor in front of the visitor. It is a bent sheet, so we never see it as a mere line. */
function calendar(ctx, see, t, p, before) {
  const { x, z, half, high, foot } = CALENDAR;
  const own = t - p.from - 0.3;
  if (before) { // it stands behind the folders
    const to = toDesk(see);
    const [l, top] = see([x - half - 0.12, foot + high + 0.16, z]);
    const [r, low, k] = see([x + half + 0.12, BOSS.top, z]);
    form(ctx, (c) => c.roundRect(l, top, r - l, low - top, 0.09 * k), '#2c3190', sh(l, 0, mix(l, r, 0.4), 0, '#141858', 0.8), sh(r, 0, mix(r, l, 0.3), 0, P.c2, 0.45));
    onFace(ctx, to, [-z, foot + high, x], (c) => {
      month(c, 'DECEMBER');
      for (const side of [-1, 1]) { form(c, (q) => q.arc(side * 96, 4, 8, 0, 7), '#12164e'); form(c, (q) => q.roundRect(side * 96 - 4, -22, 8, 30, 4), '#b9b2ee', sh(side * 96 + 4, 0, side * 96 - 4, 0, '#4a45a0', 0.8)); }
    });
  }
  if (before !== own < 0.18) return; // once it has left the calendar, the leaf flies in front of everything on the desk
  const [cx, cy, cz, tip, sway, bend] = glide(Math.max(0, own), [
    [0, [x, foot + high / 2, z - 0.02, 0, 0, 0]],
    [0.18, [x + 0.1, foot + high / 2 + 0.28, z - 0.75, 0.2, 0.1, 0.7]],
    [0.42, [x + 1.3, foot + high / 2 - 0.1, -0.7, 0.72, 0.04, 1.1]],
    [0.7, [x + 3.1, 1.9, -1.5, 1.34, -0.2, 1.25]],
    [0.98, [x + 3, 0.12, -1.6, 1.52, -0.06, 0.5]],
    [1.25, [x + 2.95, 0.1, -1.6, 1.55, -0.03, 0.34]],
    [4, [x + 2.95, 0.1, -1.6, 1.55, -0.03, 0.34]],
  ]);
  const ROWS = 12;
  const right = [Math.cos(sway), Math.sin(sway), 0];
  const lines = [[cx, cy, cz]]; // from its middle the sheet bends to both ends
  const up = (row) => { const angle = tip + bend * (0.5 - (row + 0.5) / ROWS); return [-Math.sin(sway) * Math.cos(angle), Math.cos(sway) * Math.cos(angle), -Math.sin(angle)]; };
  for (let row = ROWS / 2 - 1; row >= 0; row--) lines.unshift(lines[0].map((value, i) => value + (high / ROWS) * up(row)[i]));
  for (let row = ROWS / 2; row < ROWS; row++) lines.push(lines.at(-1).map((value, i) => value - (high / ROWS) * up(row)[i]));
  const ends = lines.map((middle) => [-half, half].map((across) => see(middle.map((value, i) => value + across * right[i]))));
  if (ends.some((pair) => pair.some((point) => point[3] < 0.5))) return;
  if (cz < 0) { // its shadow on the floor
    const [sx, sy, sk] = see([cx, 0, cz]);
    halo(ctx, sx, sy, 1.9 * sk, '#05082a', 0.8 * (1 - clamp(cy / 4.5)), { flat: 0.2, op: 'source-over', grain: 0.5 });
  }
  const rows = Array.from({ length: ROWS }, (_, row) => ({ row, a: ends[row], b: ends[row + 1] })).toSorted((one, other) => other.a[0][3] - one.a[0][3]);
  for (const { row, a: [a, b], b: [c, d] } of rows) {
    const shown = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0; // do we see its front
    const picture = leafSide(shown ? 'NOVEMBER' : null);
    const [w, h] = [picture.width, picture.height / ROWS];
    const [mx, my] = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4];
    ctx.save();
    ctx.beginPath(); // every row is cut to its true outline, or the sides of the sheet would have steps
    for (const [x0, y0] of [a, b, d, c]) { const long = Math.hypot(x0 - mx, y0 - my) || 1; ctx.lineTo(x0 + (0.5 * (x0 - mx)) / long, y0 + (y0 > my ? 0.7 : -0.7)); }
    ctx.closePath();
    ctx.clip();
    ctx.transform((1.03 * (b[0] - a[0] + d[0] - c[0])) / 2 / w, (1.03 * (b[1] - a[1] + d[1] - c[1])) / 2 / w, (c[0] - a[0] + d[0] - b[0]) / 2 / h, (c[1] - a[1] + d[1] - b[1]) / 2 / h, mx, my);
    const [from, until] = [Math.max(0, row * h - 6), Math.min(picture.height, (row + 1) * h + 6)];
    ctx.drawImage(picture, 0, from, w, until - from, -w / 2, from - (row + 0.5) * h, w, until - from);
    ctx.restore();
  }
}
/** A way from … to that is pulled towards over, u 0..1 */
const arched = (from, over, to, u) => from.map((value, i) => mix(mix(value, over[i], u), mix(over[i], to[i], u), u));
/** His right wrist in the units of the body, up 0..1 = from hanging down to high above his head */
const wrist = (up) => arched([134, -466], [380, -760], [183, -960], up);
const raised = (t, p) => s2(lin(p.asked - 0.2, p.asked + 0.2, t)) * (1 - s2(lin(p.twenty - 0.4, p.twenty + 0.15, t)));
/**
 * What he asks is a strip of paper: he throws the roll up to the boss. On its way the paper grows from the size of a small human to the size of everything up there, and at the end the roll stands on the desk. When the boss answers, it is rolled up and gone.
 * u = 0 in his hand … 1 on the desk. at(u) → [x, y, z, half its height] in metres
 */
const TALL = 1.74;
const LINE = 'ANYTHING STUCK?';
const LETTER = { font: 'sans', weight: 800 };
const strip = (hand, until, t) => (u) => {
  const lift = 0.85 * Math.sin(Math.PI * clamp(until)) * (u / Math.max(0.05, until)) ** 2; // the flying roll takes it along in an arc
  const wave = 0.075 * Math.sin(8.4 * u - 2.6 * t) * Math.sin(Math.PI * clamp(u));
  const half = mix(0.29, 0.82, clamp(u)) * mix(0.22, 1, s2(lin(-0.03, 0.09, u))); // he has gathered its beginning in his hand
  return [mix(hand[0], 4.05, u), mix(hand[1], BOSS.top + 0.86, u) - 1.9 * u * (1 - u) + lift + wave, mix(hand[2], -0.5, u) + 0.8 * s2(lin(0.9, 1, u)), half];
};
const handAt = (up, t) => { const [x, y] = wrist(up); return [STANDS[0] + (x * TALL) / 1000, STANDS[1] + ((-y + 22 + breath(t)) * TALL) / 1000, STANDS[2]]; };
/** Where every letter stands on the strip: [letter, its place u, its size in px for every px of half the strip]. The letters grow with the paper */
const lettersOn = (ctx) => memo('letters of the question', () => {
  const see = eye({ at: [0.05, 1.5, -10.6], f: 1250, cy: 780, near: 0.05 });
  const place = strip(handAt(1, 0), 1, 0);
  const lay = (size) => {
    let u = 0.06;
    return [...LINE].map((letter) => {
      const [[x, y], [nx, ny, k]] = [see(place(u)), see(place(u + 0.02))];
      const wide = ((widthOf(ctx, letter, { ...LETTER, size: 100 }) + 3) / 100) * size * place(u)[3] * k / (Math.hypot(nx - x, ny - y) / 0.02);
      u += wide;
      return [letter, u - wide / 2, size, u];
    });
  };
  let size = 1.6;
  for (let i = 0; i < 24; i++) size *= Math.sqrt(0.875 / (lay(size).at(-1)[3] - 0.06)); // until the line ends just before the roll
  return lay(Math.min(size, 1.9));
});
function question(ctx, see, t, p) {
  const until = glide(t, [[p.asked + 0.02, 0], [p.asked + 0.3, 0.06], [p.anything - 0.1, 0.12], [p.anything + 0.4, 0.5], [p.stuck + 0.38, 1], [p.stuck + 2, 1]]);
  const from = s2(lin(p.twenty - 0.62, p.twenty - 0.06, t));
  const sunk = lin(p.twenty - 0.1, p.twenty + 0.16, t) ** 2;
  if (sunk >= 1) return;
  const place = strip(handAt(raised(t, p), t), until, t);
  /** A point of the strip on the screen: its middle, the direction it runs in, half its height in px */
  const point = (u) => {
    const [x, y, z, half] = place(u);
    const [[sx, sy, k], [ax, ay], [bx, by]] = [see([x, y, z]), see(place(u - 0.01)), see(place(u + 0.01))];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    return { x: sx, y: sy, dx: (bx - ax) / long, dy: (by - ay) / long, half: half * k };
  };
  const [first, last] = [from < until ? from : until, until];
  if (last - first > 0.004) {
    const spots = Array.from({ length: 49 }, (_, i) => point(mix(first, last + 0.016, i / 48))); // it goes on a little behind the roll
    const sheet = [...spots.map(({ x, y, dx, dy, half }) => [x + dy * half, y - dx * half]), ...spots.toReversed().map(({ x, y, dx, dy, half }) => [x - dy * half, y + dx * half])];
    ctx.save(); // its shadow on the front of the desk
    ctx.beginPath();
    ctx.rect(-40, see([0, BOSS.top, -0.14])[1], W + 80, see([0, 0, 0])[1] - see([0, BOSS.top, -0.14])[1]);
    ctx.clip();
    form(ctx, sheet.map(([x, y]) => [x + 16, y + 40]), rgba('#070a30', 0.55));
    ctx.restore();
    const [a, b] = [spots[0], spots.at(-1)];
    const waves = ctx.createLinearGradient(a.x, a.y, b.x, b.y); // where the paper leans towards the light it is bright
    for (let i = 0; i <= 14; i++) waves.addColorStop(i / 14, mixHex('#d9c9dd', '#fff6e4', clamp(0.62 + 0.55 * Math.cos(8.4 * mix(first, last, i / 14) - 2.6 * t + 0.6))));
    ctx.save();
    ctx.beginPath();
    sheet.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = waves;
    ctx.fill();
    ctx.clip();
    const middle = spots[24];
    form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), null, sh(middle.x + middle.half, middle.y + 1.4 * middle.half, middle.x, middle.y - 0.1 * middle.half, '#8f7fc0', 0.5));
    for (const [letter, u, size, end] of lettersOn(ctx)) {
      if (end < first || end > last + 0.06) continue;
      const { x, y, dx, dy, half } = point(u);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(dy, dx));
      type(ctx, letter, 0, 0.36 * size * half, { ...LETTER, size: size * half, align: 'center', color: '#1a1f66' });
      ctx.restore();
    }
    ctx.restore();
  }
  // the roll itself: it gets thinner while the paper runs off it, and thicker again when it is rolled up
  const { x, y, dx, dy, half } = point(until);
  const r = half * (0.42 - 0.17 * until + 0.17 * from);
  const spin = (until - from) * 26;
  ctx.save();
  if (sunk > 0) { ctx.beginPath(); ctx.rect(-40, -40, W + 80, see([0, BOSS.top, -0.14])[1] + 40); ctx.clip(); } // it goes down behind the edge of the desk
  const stood = t - p.stuck - 0.36;
  ctx.translate(x + 0.55 * r, y + sunk * 2.6 * half);
  ctx.rotate(mix(Math.atan2(dy, dx), 0, s2(until)) + (stood > 0 ? 0.07 * Math.exp(-5 * stood) * Math.sin(15 * stood) : 0));
  const tall = half * 1.02;
  if (until > 0.97) form(ctx, (c) => c.ellipse(0.5 * r, tall, 1.9 * r, 0.3 * r, 0, 0, 7), rgba('#070a30', 0.5));
  form(ctx, (c) => { c.moveTo(-r, -tall); c.ellipse(0, -tall, r, 0.24 * r, 0, Math.PI, 2 * Math.PI); c.lineTo(r, tall); c.ellipse(0, tall, r, 0.24 * r, 0, 0, Math.PI); c.closePath(); }, '#f3ead8', sh(r, 0, -0.5 * r, 0, '#8f7fc0', 0.9), sh(-r, 0, -0.3 * r, 0, '#ffffff', 0.6));
  for (let i = 0; i < 3; i++) { // the edge of the paper runs round with it
    const angle = (((spin + i * 2.1) % TURN) + TURN) % TURN;
    if (angle < Math.PI) form(ctx, (c) => c.rect(-r * Math.cos(angle) - 0.02 * r, -tall, Math.max(1, 0.05 * r * Math.sin(angle)), 2 * tall), rgba('#7d6fb4', 0.45 * Math.sin(angle)));
  }
  ctx.restore();
}
/** The arms of the visitor in the units of the body: at up = 0 they hang as the kit lets them hang, then the right hand goes up in an arc. The arm 'reach' of the kit begins with a bent elbow, that would be a jump */
function visitorsArms(c, t, up, { l, r }) {
  const [coat, lit, dark] = VISITOR.coat;
  const arm = (side, [ex, ey], [wx, wy], cuff, rim, thumb) => {
    const sleeve = limb([[side * 98, -768], [side * ex, ey], [side * wx, wy]], [47, 45, cuff]);
    const outer = Math.max(...sleeve.map(([x]) => side * x));
    form(c, sleeve, coat, sh(side * 40, -640, side * 160, -640, dark, 0.5), sh(side * (outer + 22), ey, side * (outer - 44), ey + 10, lit, rim));
    const angle = Math.atan2(wy - ey, side * (wx - ex));
    handShape(c, VISITOR, side * wx + 26 * Math.cos(angle), wy + 26 * Math.sin(angle), angle, side, 1, thumb);
  };
  c.save();
  c.translate(0, -breath(t));
  arm(-1, [138, -606], [134, -466], 31, l, 0);
  arm(1, arched([138, -606], [231, -713], [160, -848], up), wrist(up), mix(31, 28, up), r, -up);
  collar(c, VISITOR, seenFrom(Math.PI), { l, r }); // the hood lies over his shoulders
  c.restore();
}
/** Where the machine looks it becomes light: a cone from its disc down to the visitor */
function lookOnHim(ctx, see, looksDown) {
  const [x, y, k, deep] = see(STANDS);
  if (y - TALL * k > H + 40 || deep < 1) return;
  const [dx, dy, dk] = see([BOSS.chair[0], 6.56, 4.4]);
  const side = Math.sign(STANDS[0] - BOSS.chair[0]);
  const wide = 1.35 * k;
  if (looksDown > 0) {
    const rim = Array.from({ length: 13 }, (_, i) => { const angle = mix(1.62, 0.16, i / 12); return [dx + side * 2.76 * dk * Math.cos(angle), dy + 2.76 * dk * Math.sin(angle)]; });
    const beam = [...rim, [x + side * wide, y], [x + side * 0.6 * wide, y + 0.12 * wide], [x - side * 0.6 * wide, y + 0.12 * wide], [x - side * wide, y]];
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, beam, null, sh(dx, dy, x, y + 0.5 * k, '#3fa9cc', 0.62 * looksDown, 1.6));
    ctx.restore();
  }
  halo(ctx, x, y, 1.5 * k, P.c2, 0.35 + 0.55 * looksDown, { flat: 0.16, grain: 0.3 });
  halo(ctx, x, y - 0.95 * k, 1.5 * k, P.c2, 0.25 + 0.4 * looksDown, { grain: 0.35 });
}
/** The visitor, seen from behind: a small bow, then he throws his question up to the desk and looks after it, the end of the paper in his hand */
function visitor(ctx, see, t, p, looksDown) {
  const [x, y, k, deep] = see(STANDS);
  const high = TALL * k;
  if (y - high > H + 40 || deep < 1) return;
  longShadow(ctx, [x, y], see([STANDS[0] - 1.7, 0, STANDS[2] - 2.3]), high, (c, look) => personF(c, 0, 0, 1000, { t, back: 1, hair: 'short', arms: 'down', look }), { colour: '#05082a', a: mix(0.4, 0.8, looksDown), wide: 1.05 }); // away from the disc
  halo(ctx, x - 0.06 * k, y + 0.012 * k, 0.6 * k, '#05082a', 0.95, { flat: 0.17, op: 'source-over', grain: 0.4 });
  const bow = s2(lin(p.december - 0.1, p.december + 0.35, t)) * (1 - s2(lin(p.december + 0.6, p.asked - 0.05, t)));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 1 - 0.07 * bow);
  const u = high / 1000;
  const light = { l: 0.4, r: 0.9 };
  personF(ctx, 0, 0, high, { look: VISITOR, t, back: 1, nod: mix(-0.9 * bow, 0.95, s2(lin(p.asked - 0.2, p.asked + 0.35, t))), hair: 'short', arms: 'none', ...light });
  scaled(ctx, 0, 0, u, (c) => visitorsArms(c, t, raised(t, p), light));
  const [cx, cy] = [-137 * u, -430 * u]; // the briefcase in his left hand
  form(ctx, (c) => c.roundRect(cx - 86 * u, cy + 16 * u, 172 * u, 128 * u, 12 * u), '#8f5a46', sh(cx + 80 * u, cy + 140 * u, cx - 40 * u, cy + 30 * u, '#3a2142', 0.85), sh(cx - 86 * u, cy, cx - 30 * u, cy + 40 * u, '#e0a070', 0.7));
  form(ctx, (c) => c.rect(cx - 86 * u, cy + 66 * u, 172 * u, 9 * u), '#4a2a34');
  ctx.restore();
}
/** Four rings round his chair with five folders each: over the top of it and past the front of the desk, never before his disc. stretch 1 = on the ring */
const RINGS = Array.from({ length: 4 }, (_, i) => ({ wide: 4.75 + 1.05 * i, over: 4.6 + 0.22 * i, under: 3.15 + 0.2 * i, near: 1.6 + 0.45 * i, speed: 1.15 - 0.09 * i }));
const MIDDLE = [BOSS.chair[0], 6.6, 3.6];
const onRing = ({ wide, over, under, near }, angle, stretch = 1) => [MIDDLE[0] + stretch * wide * Math.cos(angle), MIDDLE[1] + stretch * (Math.sin(angle) > 0 ? over : under) * Math.sin(angle), MIDDLE[2] + near * Math.sin(angle)];
/** Folder i of the twenty: it rattles in its pile, rises round the disc to its ring and circles there */
function flying(i, t, p) {
  const ring = RINGS[i % 4];
  const [start, dur] = [p.twenty - 0.1 + 0.032 * (19 - i), 0.75];
  const share = s2(lin(start, start + dur, t));
  const rattle = s2(lin(p.stuck - 0.05, p.stuck + 0.15, t)) * (1 - s2(lin(p.stuck + 0.7, p.stuck + 1.3, t)));
  const pile = inPile(i, { shake: 0.04 * Math.sin(34 * t + 2 * i) * rattle, front: true });
  if (share <= 0) return { where: laid(pile.at, pile.ahead, pile.out, FOLDER_SIZE), share, deep: pile.at[2] };
  const own = (time) => (Math.floor(i / 4) / 5) * TURN + 0.4175 * (i % 4) + ring.speed * (time - p.twenty); // spread evenly a second later
  const [ux, uy] = [(pile.at[0] - MIDDLE[0]) / ring.wide, (pile.at[1] - MIDDLE[1]) / ring.under];
  const first = Math.atan2(uy, ux);
  const way = ((((own(start + dur) - first + Math.PI) % TURN) + TURN) % TURN) - Math.PI; // the short way round to its place
  const there = (time, done) => {
    const angle = first + (way + ring.speed * (time - start - dur)) * done;
    const at = onRing(ring, angle, mix(Math.hypot(ux, uy), 1, done));
    return [at[0], at[1], mix(pile.at[2], at[2], done)];
  };
  const at = there(t, share);
  const next = there(t + 0.04, s2(lin(start, start + dur, t + 0.04)));
  const ahead = next.map((value, axis) => value - at[axis]);
  const long = Math.hypot(...ahead) || 1;
  const turn = s2(lin(0, 0.6, share));
  return { where: laid(at, ahead.map((value, axis) => mix(pile.ahead[axis], value / long, turn)), [0, 1, 0].map((value, axis) => mix(value, [0, 0.5, -1][axis], turn)), FOLDER_SIZE), share, deep: at[2] };
}
export function asked(ctx, t, s) {
  const p = askedPlan(s);
  const see = askedCamera(t, p);
  windows(ctx, see, t);
  const looksDown = s2(lin(p.boss - 0.1, p.boss + 0.4, t)) * (1 - s2(lin(p.twenty - 0.5, p.twenty, t)));
  const number = s2(lin(p.twenty - 0.05, p.twenty + 0.28, t));
  const quote = s2(lin(p.once - 0.42, p.once - 0.12, t));
  const folders = Array.from({ length: 20 }, (_, i) => ({ i, ...flying(i, t, p) }));
  const draw = (list, shown = () => 1) => list.sort((a, b) => b.deep - a.deep || b.i - a.i).forEach((one) => {
    ctx.save();
    ctx.globalAlpha *= shown(one);
    folder(ctx, see, one.where, { dim: 0.02 * (one.i % 4), thick: STUFFED, lies: one.share < 0.02 });
    ctx.restore();
  });
  draw(folders.filter((one) => one.share > 0.3 && one.deep > 4.4));
  chair(ctx, see, {
    at: BOSS.chair, size: BOSS.size, heading: TO_US, turn: discTurn(t), bow: looksDown,
    paint(c) {
      darkGlass(c, number);
      type(c, '20', 0, 148, { size: 420, font: 'sans', weight: 800, sp: -6, align: 'center', color: '#fff0c2', a: number * (1 - quote) });
      if (quote > 0) saying(c, t, s, p, quote);
    },
  });
  calendar(ctx, see, t, p, true);
  draw(folders.filter((one) => one.share <= 0.3)); // still at their pile: we look up from below, and the edge of the desk hides what lies behind it
  desk(ctx, see, 1);
  lookOnHim(ctx, see, looksDown);
  question(ctx, see, t, p);
  draw(folders.filter((one) => one.share > 0.02 && one.deep <= 4.4), (one) => s2(lin(0.02, 0.28, one.share))); // they come out in front of it
  calendar(ctx, see, t, p, false);
  visitor(ctx, see, t, p, looksDown);
}
/** His answer, word by word with the voice. The name stands under it from the first word on */
function saying(c, t, s, p, shown) {
  const word = (phrase, written) => { const start = s.w(phrase); return { w: written, t: start, e: start + 0.24 }; };
  const lines = [
    [{ w: '“ONCE', t: p.once, e: p.once + 0.2 }], [word('you decide', 'YOU'), word('decide', 'DECIDE,')], [word('the machines can', 'THE'), word('machines can', 'MACHINES')],
    [word('can move', 'CAN'), word('move ahead', 'MOVE'), word('ahead', 'AHEAD')], [word('right away', 'RIGHT'), word('away', 'AWAY.”')],
  ];
  lines.forEach((line, i) => words(c, t, line, 0, -176 + 93 * i, { size: 86, font: 'sans', weight: 800, sp: -0.6, align: 'center', color: '#f2fdff', gap: 0.25 }));
  type(c, 'OSAMU ZENTAI', 0, 274, { size: 36, font: 'sans', weight: 800, sp: 1.6, align: 'center', color: '#8fe6ff', a: shown });
  type(c, 'TRANSLATED', 0, 318, { size: 29, font: 'sans', weight: 600, sp: 1.6, align: 'center', color: '#8fe6ff', a: 0.85 * shown });
}
