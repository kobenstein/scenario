// 4.06 and 4.11 to 4.13 · The boss of the department: the highest chair, the largest desk, behind it the lights of Tokyo. Then the chair turns round.
// Metres: x to the right, y up, z away from us. The front of the desk stands at z = 0. Everything of his is five times as large as at the other desks.
import { collar } from '../../../../bausatz/coat.mjs';
import {
  circlePts, clamp, dress, form, glide, H, halo, handShape, kf, limb, lin, mix, mixHex, orb, P, personF, prng, rgba, s2, scaled, sh, spring, type, W, words,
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
const STANDS = [2.72, 0, -2.1];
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
/** The paper that hangs over the front of the desk. It rolls further down for the question, and he pulls it up when he answers */
function petition(ctx, see, t, p) {
  const away = s2(lin(p.twenty - 0.5, p.twenty + 0.1, t));
  if (away >= 1) return;
  const [wide, x] = [6.7, -2.6];
  const deep = 100 * mix(0.66, 1.74, s2(lin(p.anything - 0.5, p.anything - 0.06, t)));
  const half = wide * 50;
  onFace(ctx, toDesk(see), [0.16, BOSS.top + 0.012, x], (c) => {
    c.save();
    c.beginPath();
    c.rect(-half - 30, -1.4, 2 * half + 80, 400);
    c.clip();
    c.translate(0, -away * (deep + 14));
    const curl = 7 + 3 * Math.sin(1.3 * t);
    form(c, [[-half + 9, 4], [half + 13, 4], [half + 13, deep + 10], [-half + 9, deep + 10]], rgba('#070a30', 0.55));
    form(c, (q) => { q.moveTo(-half, -1.2); q.lineTo(half, -1.2); q.lineTo(half, deep); q.bezierCurveTo(half * 0.4, deep + curl, -half * 0.4, deep - curl * 0.4, -half, deep + 2); q.closePath(); }, '#f3ead8', sh(0, deep + 10, 0, deep * 0.35, '#b79fc4', 0.6), sh(half, 0, half * 0.2, 0, P.c1, 0.3), sh(0, 0, 0, 14, '#ffffff', 0.7));
    type(c, 'DECEMBER', -half + 26, 46, { size: 34, font: 'sans', weight: 700, sp: 2.4, color: '#5a4fa0', a: lin(p.december - 0.02, p.december + 0.2, t) });
    words(c, t, [{ w: 'ANYTHING', t: p.anything, e: p.anything + 0.3 }, { w: 'STUCK?', t: p.stuck, e: p.stuck + 0.3 }], -half + 24, 122, { size: 66, font: 'sans', weight: 800, sp: 0.4, color: '#1a1f66' });
    c.restore();
  });
}
/** A way from … to that is pulled towards over, u 0..1 */
const arched = (from, over, to, u) => from.map((value, i) => mix(mix(value, over[i], u), mix(over[i], to[i], u), u));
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
  arm(1, arched([138, -606], [231, -713], [160, -848], up), arched([134, -466], [380, -760], [183, -960], up), mix(31, 28, up), r, -up);
  collar(c, VISITOR, seenFrom(Math.PI), { l, r }); // the hood lies over his shoulders
  c.restore();
}
/** The visitor, seen from behind: a small bow, then he raises his hand and looks up. Where the machine looks it becomes light */
function visitor(ctx, see, t, p, looksDown) {
  const [x, y, k] = see(STANDS);
  const high = 1.74 * k;
  if (y - high > H + 40 || see(STANDS)[3] < 1) return;
  const [dx, dy, dk] = see([BOSS.chair[0], 6.56, 4.4]);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const wide = 1.35 * k;
  const rim = Array.from({ length: 13 }, (_, i) => { const angle = mix(1.62, 0.16, i / 12); return [dx + 2.76 * dk * Math.cos(angle), dy + 2.76 * dk * Math.sin(angle)]; });
  const beam = [...rim, [x + wide, y], [x + 0.6 * wide, y + 0.12 * wide], [x - 0.6 * wide, y + 0.12 * wide], [x - wide, y]];
  if (looksDown > 0) form(ctx, beam, null, sh(dx, dy, x, y + 0.5 * k, '#3fa9cc', 0.62 * looksDown, 1.6));
  ctx.restore();
  halo(ctx, x, y, 1.5 * k, P.c2, 0.35 + 0.55 * looksDown, { flat: 0.16, grain: 0.3 });
  halo(ctx, x, y - 0.95 * k, 1.5 * k, P.c2, 0.25 + 0.4 * looksDown, { grain: 0.35 });
  longShadow(ctx, [x, y], see([3.52, 0, -4.45]), high, (c, look) => personF(c, 0, 0, 1000, { t, back: 1, hair: 'short', arms: 'down', look }), { colour: '#05082a', a: mix(0.4, 0.8, looksDown), wide: 1.05 }); // away from the disc
  halo(ctx, x - 0.06 * k, y + 0.012 * k, 0.6 * k, '#05082a', 0.95, { flat: 0.17, op: 'source-over', grain: 0.4 });
  const bow = s2(lin(p.december - 0.1, p.december + 0.35, t)) * (1 - s2(lin(p.december + 0.6, p.asked - 0.05, t)));
  const raise = s2(lin(p.asked - 0.12, p.asked + 0.3, t)) * (1 - s2(lin(p.stuck + 0.6, p.stuck + 1.2, t)));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, 1 - 0.07 * bow);
  const u = high / 1000;
  const light = { l: 0.9, r: 0.4 };
  personF(ctx, 0, 0, high, { look: VISITOR, t, back: 1, nod: mix(-0.9 * bow, 0.95, s2(lin(p.asked - 0.2, p.asked + 0.35, t))), hair: 'short', arms: 'none', ...light });
  scaled(ctx, 0, 0, u, (c) => visitorsArms(c, t, raise, light));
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
  draw(folders.filter((one) => one.share <= 0.3)); // still at their pile: we look up from below, and the edge of the desk hides what lies behind it
  desk(ctx, see, 1);
  petition(ctx, see, t, p);
  draw(folders.filter((one) => one.share > 0.02 && one.deep <= 4.4), (one) => s2(lin(0.02, 0.28, one.share))); // they come out in front of it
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
