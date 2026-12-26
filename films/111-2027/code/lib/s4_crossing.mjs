// 4.27 · The camera comes down into the O. The hedges sink into the ground, their golden letters stay as paint, and the path widens into a taxiway. Nine huge planes roll in, nose to tail, and have to brake: a family of ducks waddles across, and behind the last duckling you.
// Same world as the garden (s4_garden.mjs): metres, you stand at (0, 0, 0), y = 0 is the ground. The ducks: s4_ducks.mjs.
import { art, circlePts, clamp, form, H, limb, lin, mix, orb, personT, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { eye, outline, place, together } from './eye.mjs';
import { CAST } from './people.mjs';
import { plane, skin } from './plane.mjs';
import { onBody, reachS, turned } from './s1_teile.mjs';
import { duck, groundShadowOf, twoSteps } from './s4_ducks.mjs';
import { snapshot } from './s4_tiles.mjs';

const TALL = 1.75;
/** The camera at the end: at the height of a duck. far = metres in front of you */
export const LOW = { height: 0.2, far: 3.4, x: -1.5, cy: 790, f: 830 };
/** The way from the camera to the sun is the same as in the garden: that many px to the right for every px of f */
export const SUN_AT = 0.4611;
/** Where a shadow falls, in metres for every metre of height */
const SHADOW = [-0.419 * 1.5, -0.908 * 1.5];

export function crossingPlan(s) {
  const start = s.r('4.27');
  return { start, dive: start - 0.3, sunk: start + 0.36, low: start + 1, come: start - 0.45, stop: s.w('wait') + 0.12, turn: start + 0.15, walk: s.w('the one who') - 0.1, decide: s.w('decide'), end: s.r('4.28') };
}

// ── the queue ──
const GAP = 48; // metres from nose to nose, a plane is 41 long
const HIGH = 5.5; // the middle of the tube above the ground
/** The way of the planes, one place for every metre from the first nose backwards: [x, z, direction]. It comes along the horizon from the left and turns towards us. */
const WAY = (() => {
  let [x, z] = [3.8, 5.5];
  const list = [];
  for (let i = 0; i < 1800; i++) {
    const turn = (mix(11, 64, s2(clamp(i / 290))) * Math.PI) / 180;
    list.push([x, z, turn]);
    x -= Math.sin(turn);
    z += Math.cos(turn);
  }
  return list;
})();
export const wayAt = (metre) => {
  const i = clamp(Math.floor(metre), 0, WAY.length - 2);
  return WAY[i].map((value, axis) => mix(value, WAY[i + 1][axis], metre - i));
};
/** How far plane i still has to roll. Each one brakes a little later than the one in front of it. */
const still = (t, p, i) => 820 * (1 - lin(p.come, p.stop, t - 0.055 * i)) ** 2.4;
function planeAt(t, p, i) {
  const [x, z, turn] = wayAt(GAP * i + still(t, p, i) + 20);
  const own = t - 0.055 * i - p.stop;
  const nod = own < 0 ? s2(lin(-0.75, -0.2, own)) : Math.exp(-4.2 * own) * Math.cos(9 * own); // the nose goes down while it brakes, and comes up again
  return { at: [x, HIGH - 0.2 * nod, z], heading: turn - Math.PI / 2, climb: -0.032 * nod, bank: 0.001 };
}
/** The kit's plane only flies: here are its wheels [ahead, radius, where across] and its legs [ahead, up, across] */
const WHEELS = [[15, 0.55, [-0.36, 0.36]], [-0.6, 0.72, [-3.7, -2.9]], [-0.6, 0.72, [2.9, 3.7]], [-2.3, 0.72, [-3.7, -2.9]], [-2.3, 0.72, [2.9, 3.7]]];
const LEGS = [[-1.45, -2.4, -3.3], [-1.45, -2.4, 3.3], [15, -2.6, 0]];
export function gear(ctx, see, where) {
  const to = (point) => see(where.put(point));
  for (const [ahead, up, side] of LEGS) {
    const [a, b] = [to([ahead, up, side]), to([ahead, -4.8, side])];
    if (b[3] < 1) continue;
    const wide = 0.17 * b[2];
    form(ctx, [[a[0] - wide, a[1]], [a[0] + wide, a[1]], [b[0] + wide, b[1]], [b[0] - wide, b[1]]], '#4a45a0', sh(b[0] + wide, 0, b[0] - wide * 0.4, 0, '#ffb98a', 0.8));
  }
  for (const [ahead, radius, sides] of WHEELS.toSorted((one, other) => to([other[0], -5, other[2][0]])[3] - to([one[0], -5, one[2][0]])[3])) {
    for (const side of sides) {
      const ring = (out) => Array.from({ length: 16 }, (_, i) => to([ahead + radius * Math.cos((i / 8) * Math.PI), -HIGH + radius + radius * Math.sin((i / 8) * Math.PI), side + out]));
      const [one, other] = [ring(-0.17), ring(0.17)];
      if (one.some((point) => point[3] < 0.6)) continue;
      const k = one[0][2];
      const [cx, cy] = to([ahead, -HIGH + radius, side]);
      form(ctx, together([outline([...one, ...other])]), '#15113e', sh(cx + radius * k, cy, cx + radius * 0.2 * k, cy, '#8a5a78', 0.7));
      if (k > 12) form(ctx, circlePts(cx - 0.12 * k, cy, radius * 0.42 * k, 12), '#8d8ad6', sh(cx - radius * k * 0.4, cy, cx + radius * k * 0.3, cy, '#4a45a0', 0.8));
    }
  }
}
/** Far away a plane is a picture, painted once for every two degrees of its turning: 9 px for a metre, it stands on the line y = 170 */
const SMALL = { k: 9, w: 460, h: 200, foot: 170 };
const smallPlane = (degrees) => art(`plane far away ${degrees}`, SMALL.w, SMALL.h, (c) => {
  const see = eye({ at: [0, 0.2, 0], f: 160 * SMALL.k, cx: SMALL.w / 2, cy: SMALL.foot - 0.2 * SMALL.k });
  const where = place({ at: [0, HIGH, 160], heading: (degrees * Math.PI) / 180, bank: 0.001 });
  gear(c, see, where);
  plane(c, see, where, { t: 1.2 * degrees, lit: 0.5 });
}, 2);
const TUBE = [20, 19.7, 19, 18, 16.6, 15, 13.2, 6, -4, -11, -14, -17, -19, -21];
/** The first one is so close that its round nose must be round, and the low sun draws a golden line along it */
function first(c, see, where, t, sunX, line) {
  gear(c, see, where);
  const near = s2(lin(8, 30, see(where.put([19, 0, 0]))[2]));
  const round = near > 0 && together(TUBE.slice(1).map((_, i) => outline([TUBE[i], TUBE[i + 1]].flatMap((ahead) => Array.from({ length: 56 }, (__, n) => see(where.put(skin(ahead, (n / 28) * Math.PI, 0.02))))))));
  if (near > 0) form(c, round, '#c4c2f4', sh(0, line - 60, 0, line - 420, '#5a5fc8', 0.9));
  plane(c, see, where, { t: 0.8 * t, lit: 0.55 });
  if (near <= 0) return;
  c.globalCompositeOperation = 'source-atop';
  const [edge, right] = [see(where.put([0, 3, 0]))[1], see(where.put(skin(12.4, 0.24)))[0]];
  form(c, (q) => q.rect(right, edge - 1.5, W, 3), rgba('#e8e5fd', near)); // where the kit's light ends on the tube, a hairline would show
  form(c, (q) => q.rect(0, 0, W, H), null,
    sh(0, line - 690, 0, line - 210, '#5b53c6', 0.8 * near), // its back mirrors the dark sky
    sh(sunX + 300, line - 90, sunX - 150, line - 360, '#ff9a72', 0.7 * near));
  c.globalCompositeOperation = 'destination-over';
  c.save();
  c.translate(4 * near, 0.5 * near);
  form(c, round, '#ffc27a');
  c.restore();
  c.globalCompositeOperation = 'source-over';
}
/** Plane i as a small picture. flat 0..1 = it is folded together towards the middle of its tube */
export function farPlane(c, see, t, p, i, flat = 0) {
  const spot = planeAt(t, p, i);
  const [x, y, k] = see([spot.at[0], 0, spot.at[2]]);
  const ray = Math.atan2(spot.at[2] - see.at[2], spot.at[0] - see.at[0]);
  const degrees = 2 * Math.round(((spot.heading - ray + Math.PI / 2) * 90) / Math.PI);
  const size = k / SMALL.k;
  const middle = y - HIGH * k;
  c.drawImage(smallPlane(degrees), x - (SMALL.w / 2) * size, mix(y - SMALL.foot * size, middle, flat), SMALL.w * size, SMALL.h * size * (1 - flat));
}
/** All nine, the last one first. Far away they stand in the warm air. keep(i) = plane i is still a plane, instead(ctx) draws what became of the far ones */
function queue(ctx, see, t, p, { sunX, line, keep = () => true, instead = null }) {
  const page = snapshot('nine planes', (c) => {
    for (let i = 8; i >= 0; i--) {
      if (i === 3) instead?.(c);
      if (!keep(i)) continue;
      const spot = planeAt(t, p, i);
      const [x, , k, deep] = see([spot.at[0], 0, spot.at[2]]);
      if (deep < 1 || x < -260 * (k / SMALL.k) || x > W + 260 * (k / SMALL.k)) continue;
      if (k < SMALL.k) farPlane(c, see, t, p, i);
      else if (i) {
        gear(c, see, place(spot));
        plane(c, see, place(spot), { t: 0.8 * t + 3 * i, lit: 0.55 });
      } else first(c, see, place(spot), t, sunX, line);
      if (!i) break;
      c.globalCompositeOperation = 'source-atop';
      c.fillStyle = rgba('#a4609c', 0.075);
      c.fillRect(0, line - 260, W, 460);
      c.globalCompositeOperation = 'source-over';
    }
  });
  ctx.drawImage(page, 0, 0, W, H);
}

// ── the ground ──
/** The taxiway. wide = metres from its middle to its edge. It lies on the ground of the camera `see` */
export function tarmac(ctx, see, { wide, line, sunX }) {
  if (wide <= 0) return;
  const at = (x, deep) => [W / 2 + ((x - see.at[0]) * see.f) / deep, line + (see.at[1] * see.f) / deep];
  const near = (see.at[1] * see.f) / (H + 60 - line); // so deep lies the lower edge of the picture
  form(ctx, [[W / 2 - 0.5, line], at(-wide, near), at(wide, near), [W / 2 + 0.5, line]], '#34297a',
    sh(0, H + 40, 0, line + 60, '#1c1450', 0.95),
    sh(0, line - 4, 0, line + 90, '#ff9c6a', 0.75),
    (c) => { c.save(); c.translate(sunX, line); c.scale(1, 0.62); form(c, (q) => q.rect(-W, -4, 2 * W, 900), null, orb(0, 0, 620, '#ffb45e', 0.85)); c.restore(); }); // the low sun shines on it
}
/** The painted line that the planes follow: it would lead them right through the family. Places on the ground [x, z] */
const PAINT = (() => {
  const wheel = wayAt(5);
  const [a, b, c, d] = [[wheel[0], wheel[1]], [wheel[0] + 1.9, wheel[1] - 9], [-0.9, 0.6], [-2.55, -3.05]];
  return Array.from({ length: 41 }, (_, i) => {
    const q = i / 40;
    const at = (axis) => (1 - q) ** 3 * a[axis] + 3 * (1 - q) ** 2 * q * b[axis] + 3 * (1 - q) * q * q * c[axis] + q ** 3 * d[axis];
    return [at(0), at(1)];
  });
})();
function paintedLine(ctx, see, share, line) {
  if (share <= 0) return;
  const edges = [0.085, -0.085].map((half) => PAINT.map(([x, z], i) => {
    const [[ax, az], [bx, bz]] = [PAINT[Math.max(0, i - 1)], PAINT[Math.min(PAINT.length - 1, i + 1)]];
    const long = Math.hypot(bx - ax, bz - az);
    return see([x - ((bz - az) / long) * half, 0, z + ((bx - ax) / long) * half]);
  }).filter((point) => point[3] > 0.3));
  ctx.save();
  ctx.globalAlpha *= share;
  form(ctx, [...edges[0], ...edges[1].reverse()], '#c98a34', sh(0, line, 0, line + 110, '#ffe08a', 0.95), sh(0, H, 0, line + 150, '#6b3a5e', 0.8));
  ctx.restore();
}
/** Under the first plane it is dark: its wheels and its tube stand between the sun and us */
function underThePlane(ctx, see, t, p) {
  const where = place(planeAt(t, p, 0));
  for (const [ahead, , side] of LEGS) {
    const [x, , z] = where.put([ahead, -HIGH, side]);
    if (z - see.at[2] > 1.5 && see([x, 0, z])[2] > 12) groundShadowOf(ctx, see, [x, z], [[0, 0.62], [1.2, 0.6], [1.35, 0.18], [2.6, 0.18]], SHADOW, { a: 0.62 });
  }
}

// ── the family ──
const HEADING = Math.PI + 0.72; // to the left and towards us
const [AWAY_X, AWAY_Z] = [Math.cos(HEADING), Math.sin(HEADING)];
/** One after another behind their mother: [metres behind her, metres to the side] */
const CHILDREN = [[0.33, 0.012], [0.53, -0.02], [0.74, 0.018], [0.94, -0.012], [1.2, 0.01]];
/** How far the family has come, in metres. The last one dawdles and then has to run. */
function walked(t, p, i) {
  const plain = 0.3 * (t - p.start) + 0.012 * Math.sin(2.1 * t + 1.7 * i);
  return i === 5 ? plain - 0.14 * s2(lin(p.start + 0.7, p.start + 2, t)) + 0.14 * s2(lin(p.start + 2.3, p.start + 3.1, t)) : plain;
}
function family(ctx, see, t, p) {
  for (let i = 5; i >= 0; i--) {
    const [behind, aside] = i ? CHILDREN[i - 1] : [0, 0];
    const gone = walked(t, p, i);
    const way = gone - behind;
    duck(ctx, see, {
      at: [-1.14 + way * AWAY_X - aside * AWAY_Z, -1.42 + way * AWAY_Z + aside * AWAY_X], heading: HEADING + 0.05 * Math.sin(1.3 * t + 2 * i),
      phase: gone / twoSteps(i > 0) + 0.37 * i, small: i > 0, sun: SHADOW, edge: i ? [-1.6, 1.6] : [-2.6, 2.4], size: i ? 1.06 + 0.03 * Math.sin(3 * i) : 1.04,
      look: i === 0 ? 0.6 * s2(lin(p.stop - 0.1, p.stop + 0.25, t)) * (1 - s2(lin(p.stop + 0.9, p.stop + 1.3, t))) : 0,
    });
  }
}

// ── you ──
const PROFILE = [[0, 0.05], [0.5, 0.08], [0.52, 0.15], [0.95, 0.17], [1.38, 0.18], [1.46, 0.08], [1.52, 0.07], [1.62, 0.11], [1.72, 0.07], [1.75, 0.02]];
/** Your long shadow in the low sun, at = [x, z] of your feet, look = { colour, a }. In the garden it falls the same way */
export const yourShadow = (ctx, see, at, look) => groundShadowOf(ctx, see, at, PROFILE, SHADOW, look);
/** Your mug, for once a dark blue one: a white one could not be seen in front of the white plane. (0, 0) = its middle, size = its width */
function blueMug(c, size, { steam = 0, t = 0 } = {}) {
  scaled(c, 0, 0, size / 100, (q) => {
    if (steam > 0) {
      for (const side of [-1, 1]) {
        const line = Array.from({ length: 8 }, (_, i) => [side * 16 + 10 * Math.sin(i * 0.85 - t * 2.6 + side), -56 - i * 19]);
        q.save();
        q.globalAlpha *= 0.55 * steam;
        form(q, limb(line, [2, 6, 8, 9, 8, 6, 4, 1]), '#b9abea');
        q.restore();
      }
    }
    form(q, limb([[-40, -24], [-66, -24], [-76, -4], [-66, 17], [-40, 19]], [8, 7.5, 7, 7.5, 8]), '#24379c', sh(-80, -20, -56, -4, '#8fa6ff', 0.8));
    form(q, (p) => { p.moveTo(-46, -46); p.lineTo(46, -46); p.lineTo(41, 40); p.quadraticCurveTo(40, 50, 30, 50); p.lineTo(-30, 50); p.quadraticCurveTo(-40, 50, -41, 40); p.closePath(); }, '#2c44b4', sh(-50, 0, -6, 6, '#16206e', 0.85), sh(50, -6, 14, 0, '#93a9ff', 0.95));
    form(q, (p) => p.ellipse(0, -46, 46, 11, 0, 0, 7), '#cdd6ff');
    form(q, (p) => p.ellipse(0, -44.5, 40, 8, 0, 0, 7), '#4a2716', sh(30, -48, -20, -42, '#a86a3c', 0.7));
  });
}
export function youCross(ctx, see, t, p) {
  const speed = 0.42;
  const gone = turned(t, [[p.walk, 0], [p.walk + 0.35, speed]]);
  const spot = [gone * AWAY_X, gone * AWAY_Z];
  const [x, y, k] = see([spot[0], 0, spot[1]]);
  yourShadow(ctx, see, spot, { a: 0.75 });
  const h = TALL * k;
  const turning = s2(lin(p.turn, p.turn + 0.45, t)); // from your back to your side
  if (turning < 1) {
    personT(ctx, x, y, h, { t, back: 1, u: 1 - turning, side: -1, look: CAST.you, l: 0.35, r: 1, shade: 0.7 });
    return;
  }
  const amp = 0.55 * s2(lin(p.walk, p.walk + 0.4, t));
  const step = gone / (0.6 * TALL);
  const up = s2(lin(p.turn + 0.45, p.turn + 0.75, t));
  const sip = s2(lin(p.start + 1.2, p.start + 1.6, t)) * (1 - s2(lin(p.start + 1.9, p.start + 2.25, t)));
  const cheers = s2(lin(p.decide - 0.2, p.decide + 0.12, t)) * (1 - s2(lin(p.decide + 0.85, p.decide + 1.2, t))); // you look back at the pilot and lift your mug
  const options = { t, flip: true, look: CAST.you, ph: step, amp, l: 1, r: 0.25, shade: 0.7, nod: 0.1 + 0.35 * sip + 0.45 * cheers, turn: 1 - 1.55 * cheers, lean: 0.12 * amp * Math.sin(2 * Math.PI * step) };
  const there = onBody([mix(mix(120, 92, sip), 158, cheers), mix(mix(-640, -862, sip), -800, cheers)], options);
  const [mx, my] = [x - (there[0] * h) / 1000, y + (there[1] * h) / 1000];
  reachS(ctx, x, y, h, options, {
    near: { to: [mx + 0.03 * h, my + 0.012 * h], there: up, bend: -1 },
    held: up > 0.35 ? (c) => scaled(c, mx, mix(y - 0.45 * h, my, up), 1, (q) => blueMug(q, 0.088 * h, { steam: up * (1 - sip), t }), -0.5 * sip) : null,
  });
}

/** Everything that lives on the taxiway. see = the camera over the ground, line = its horizon, sunX = where the sun stands, paint 0..1 = the line on the ground, keep and instead = for the planes that become something else in 4.28 */
export function crossing(ctx, see, t, p, { line, sunX, paint = 1, you = true, keep, instead }) {
  paintedLine(ctx, see, paint, line);
  underThePlane(ctx, see, t, p);
  queue(ctx, see, t, p, { sunX, line, keep, instead });
  if (you) youCross(ctx, see, t, p);
  family(ctx, see, t, p);
}
