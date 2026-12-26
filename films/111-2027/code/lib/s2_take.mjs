// 2.01 · The nine lights still circle, closer than before the break. Your hand takes one plane out of its ring like a model, turns it over, and in its belly the medicine glows that was made for one person.
import { circlePts, clamp, form, halo, lin, LOOK, mix, mixHex, orb, P, rgba, s2, scaled, sh, trace, xo } from '../../../../bausatz/index.mjs';
import { aim, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { ampoule } from './ampoule.mjs';
import { eye, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { plane, skin } from './plane.mjs';
import { flightAngle, holding, LEVELS } from './ring.mjs';
import { dusk } from './sky.mjs';
import { fullArm, gripAround } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
const F = 1500;
const SIZE = 0.1025; // the planes are as large as models here: 4 metres against rings of 16
const LEVEL = 5; // the ring it is taken from
const CAMERA = { x: -1.05, y: 18.6, z: -23.4, line: 965 };

/** When what happens in 2.01 */
export function takePlan(s) {
  const row = s.id === '2.01' ? s : timesOf(s, '2.01', '2.02');
  const grab = row.w('Take') + 0.12;
  return { begin: row.a - 1.4, grab, lift: grab + 0.1, doors: row.w('cancer') + 0.02, close: row.w('cancer') + 0.1, end: row.b };
}

/** We come nearer until the hand has it, then the camera stands still and the plane comes to us */
function camera(t, { begin, grab }) {
  const back = 9.4 * (1 - s2(lin(begin - 0.5, grab + 0.5, t)));
  return eye({ at: [CAMERA.x + 0.1 * Math.sin(0.7 * t), CAMERA.y + 0.05 * Math.sin(0.9 * t), CAMERA.z - back], f: F, cy: CAMERA.line - 14 * back });
}

/** Where the plane is: on its ring, then in your hand. Returns place(…) for plane(). A plane metre is `px` wide at the end of the way */
function heroAt(see, t, { begin, grab, lift, close }) {
  const { y, r } = LEVELS[LEVEL];
  const speed = 0.86;
  const flown = t < grab ? t - grab : 0.16 * (1 - Math.exp(-(t - grab) / 0.16)); // your hand stops it, it still pulls a little
  const angle = -1.86 - speed * flown;
  const ring = [(r - 0.4) * Math.cos(angle), y + 0.1, (r - 0.4) * Math.sin(angle)];
  const heading = angle - Math.PI / 2;
  const taken = smooth(lift, lift + 0.95, t);
  const nearer = smooth(close, close + 1.05, t);
  const px = Math.exp(mix(mix(Math.log(12), Math.log(25), taken), Math.log(52), nearer));
  const deep = (F * SIZE) / px;
  const [sx, sy] = [mix(930, 985, nearer) + 10 * Math.sin(1.3 * t), mix(515, 590, nearer) + 8 * Math.sin(1.7 * t + 1)];
  const held = [see.at[0] + ((sx - 960) * deep) / F, see.at[1] - ((sy - CAMERA.line) * deep) / F, see.at[2] + deep];
  const turned = smooth(lift + 0.02, lift + 0.92, t);
  const swing = 0.07 * Math.exp(-3.2 * Math.max(0, t - lift - 0.75)) * Math.sin(9 * Math.max(0, t - lift - 0.75));
  return place({
    at: ring.map((value, i) => mix(value, held[i], taken)),
    heading: mix(heading, -Math.PI, turned) + 0.05 * Math.sin(1.1 * t) * turned,
    climb: 1.36 * turned + swing,
    bank: mix(0.3, 1.5, turned) - swing,
    size: SIZE,
  });
}

// ── the belly with its two doors ──
const BAY = { at: 1.7, half: 6.5, wide: 0.92 };
/** A place on the belly: a −1 … 1 along the bay, c −1 … 1 across it */
const belly = (a, c, more = 0) => skin(BAY.at + a * BAY.half, -Math.PI / 2 + c * BAY.wide, more);
/** The rim of the bay as an oval, grow = larger than the opening */
const oval = (grow = 1, more = 0.02) => Array.from({ length: 56 }, (_, i) => {
  const angle = (i / 56) * TURN;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return belly(grow * Math.sign(cos) * Math.abs(cos) ** 0.72, (grow > 1 ? 1 + (grow - 1) * 1.7 : grow) * Math.sign(sin) * Math.abs(sin) ** 0.78, more);
});

/** Two doors in the belly slide open, behind them the ampoule stands in its own light. open 0..1 */
function bay(ctx, see, where, t, open) {
  const to = (point) => see(where.put(point));
  const flat = (points) => points.map(to).map(([x, y]) => [x, y]);
  const [nose, tail] = [to(belly(1, 0)), to(belly(-1, 0))];
  const [one, other] = [to(belly(0, -1)), to(belly(0, 1))];
  const [mx, my] = [(nose[0] + tail[0]) / 2, (nose[1] + tail[1]) / 2];
  const long = Math.hypot(nose[0] - tail[0], nose[1] - tail[1]);
  const facing = clamp((Math.hypot(one[0] - other[0], one[1] - other[1]) / long) * 3.2 - 0.25); // as long as we see it from the side there is only a crack of light
  form(ctx, flat(oval(1.17)), rgba('#4650bd', facing), sh(tail[0], tail[1], nose[0], nose[1], '#1f2578', 0.7), sh(one[0], one[1], mx, my, '#8d97f2', 0.55));
  if (facing <= 0) return;
  const light = s2(clamp(open * 1.5));
  if (light > 0) halo(ctx, mx, my, long * mix(0.5, 1.25, light), '#ff9f45', 0.62 * light, { grain: 0.3 });
  form(ctx, flat(oval(1.045)), mixHex('#8d97f2', '#ffe3a3', Math.round(light * 12) / 12), sh(tail[0], tail[1], nose[0], nose[1], '#5a49a0', 0.5));
  form(ctx, flat(oval(1)), '#2b1440', light > 0 && orb(mx, my, long * 0.62, '#f08a3c', 0.95 * light), light > 0 && orb(mx, my, long * 0.3, P.g2, 0.8 * light),
    ...[-0.62, -0.21, 0.21, 0.62].map((a) => (c) => form(c, flat([belly(a, -1.1), belly(a + 0.035, -1.1), belly(a + 0.035, 1.1), belly(a, 1.1)]), rgba('#5a2a3f', 0.55))));
  if (light > 0) ampoule(ctx, mx, my, long * 0.86, t, { turn: Math.atan2(nose[1] - tail[1], nose[0] - tail[0]) + Math.PI / 2, glow: 0.35 + 0.65 * light, shine: light });
  for (const side of [-1, 1]) { // the doors: they slide apart, and at last we see them only from their edge
    const edge = mix(0, 1.12, open);
    const out = mix(1, 1.2, open);
    const rows = Array.from({ length: 25 }, (_, i) => -1 + i / 12);
    const wide = (a) => Math.max(0, 1 - Math.abs(a) ** (1 / 0.72 * 2)) ** 0.39;
    const inner = rows.map((a) => belly(a, side * Math.min(edge, Math.max(edge * 0.98, wide(a))), 0.05));
    const outer = rows.map((a) => belly(a, side * Math.max(edge, wide(a) * out), 0.05)).reverse();
    const [ix, iy] = to(belly(0, side * edge));
    const [ox, oy] = to(belly(0, side * out));
    form(ctx, flat([...inner, ...outer]), '#4650bd', sh(ox, oy, mix(ox, ix, 0.8), mix(oy, iy, 0.8), '#232a80', 0.8), sh(ix, iy, mix(ix, ox, 0.35), mix(iy, oy, 0.35), light > 0 ? '#ffd48a' : '#99a2f6', 0.9));
  }
}

// ── your hand ──
const CLOSED = mixPose(POSE.bottle, POSE.mug, 0.35);
const OPEN = mixPose(POSE.reach, POSE.mug, 0.35);
/** Your right arm with the yellow sleeve, its fist round the tail of the plane. part 'behind' = everything, 'front' = the fingers that lie before the plane */
function yourArm(ctx, see, where, t, { begin, grab }, part) {
  const to = (point) => see(where.put(point));
  const [gx, gy, k] = to([-12.8, 0.3, 0]);
  const [ax, ay] = to([-6, 0, 0]);
  const [bx, by] = to([-17, 0.9, 0]);
  let bar = Math.atan2(ay - by, ax - bx);
  if (bar < 0) bar += TURN;
  const size = 33 * k * SIZE;
  const coming = 1 - s2(lin(begin + 0.15, grab - 0.03, t)) ** 0.8;
  const closed = xo(lin(grab - 0.12, grab + 0.12, t));
  const fore = bar + mix(0.66, 0.78, closed) + 0.25 * coming;
  const how = { ...gripAround('right', fore, bar, { pose: CLOSED, name: 'take' }), t };
  const palm = aim([gx + 1050 * coming, gy + 640 * coming + 0.12 * size * (1 - closed)], 'grip', size, how);
  const unit = size / 118;
  const at = palm.map((value) => value / unit);
  const elbow = [at[0] - 420 * Math.cos(fore), at[1] - 420 * Math.sin(fore)]; // it comes from where we stand, so it gets wider towards us and its elbow is outside
  const shoulder = [elbow[0] - 170 * Math.cos(fore - 0.2), elbow[1] - 170 * Math.sin(fore - 0.2)];
  const sun = [Math.cos(fore - 1.3), Math.sin(fore - 1.3)]; // the glow of the evening and of the plane lies on the lower side of the sleeve and stays there while the arm swings
  scaled(ctx, 0, 0, unit, (c) => fullArm(c, LOOK.yellow, shoulder, at, { ...how, pose: mixPose(OPEN, CLOSED, closed), only: part === 'behind' ? 'behind' : undefined }, { elbow, wide: [110, 96, 32], sun, shine: 0.95, rim: 0.35, shade: 0.75, part: part === 'behind' ? 'all' : 'front' }));
}

/** 2.01 */
export function take(ctx, t, s) {
  const p = takePlan(s);
  const see = camera(t, p);
  dusk(ctx, see, t);
  const where = heroAt(see, t, p);
  const away = smooth(p.lift, p.lift + 0.9, t);
  const shiver = 0.5 * Math.exp(-5 * Math.max(0, t - p.lift)) * Math.sin(30 * Math.max(0, t - p.lift));
  holding(ctx, see, t, {
    levels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    lit: (i) => (i === LEVEL ? 1 - 0.55 * away + 0.3 * shiver : 1 - 0.35 * away),
    moving: (i) => (i === LEVEL ? 0 : 1 - 0.2 * away), angle: (i) => flightAngle(i, t), size: 1.15,
  });
  if (away > 0) form(ctx, (c) => c.rect(-60, -60, 2040, 1200), rgba('#0a0f3c', 0.5 * away)); // what lies behind it steps back
  const open = s2(lin(p.doors, p.doors + 0.42, t));
  const [bx, by, k] = see(where.put([1, -3, 0]));
  halo(ctx, bx, by, 19 * k * SIZE, '#ff9f45', 0.85 * (1 - open), { grain: 0.3 }); // its belly glows already, so we know which one it is
  yourArm(ctx, see, where, t, p, 'behind');
  plane(ctx, see, where, { t, who: (i, side) => (side < 0 && i === 6 ? 'somebody' : 'nobody'), bright: 0 });
  bay(ctx, see, where, t, open);
  yourArm(ctx, see, where, t, p, 'front');
}

/** Middle and height of the ampoule at time t, for the way into the next picture */
export function ampouleInPlane(t, s) {
  const p = takePlan(s);
  const see = camera(t, p);
  const where = heroAt(see, t, p);
  const [nose, tail] = [see(where.put(belly(1, 0))), see(where.put(belly(-1, 0)))];
  return { x: (nose[0] + tail[0]) / 2, y: (nose[1] + tail[1]) / 2, h: 0.86 * Math.hypot(nose[0] - tail[0], nose[1] - tail[1]) };
}

/** A soft round light that grows until it fills the picture. share 0..1 of the way from radius r0 to beyond the corners */
export function lightFills(ctx, x, y, r, { tone = '#f3b45c', bright = '#fff0c8', a = 1 } = {}) {
  if (r <= 0 || a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, circlePts(x, y, r, 72), tone, orb(x, y, r * 0.95, bright, 0.95));
  ctx.restore();
}
export const outlineOf = (points) => (c) => trace(c, points);
