// 4.50 · What does it look like when one of those years finally lands? We look up along the cone of light over the switch, and it comes out of heavy clouds, in the rain. The one glow becomes two, they sink out of the clouds, and a huge plane comes straight at us. Its beams graze the tower.
// 4.51 · We fly on to the tower. A light goes on in its cabin, and on the frosted glass stand three shadows (s4_shadows.mjs).
// In metres: the tower (s1_tower.mjs, the same as in 1.40) stands at [0, 0, 0]. We start beside the runway, 175 m away from it.
import { art, circlePts, clamp, form, glide, H, halo, lin, mix, mixHex, orb, prng, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { plane } from './plane.mjs';
import { closeTower } from './s1_tower.mjs';
import { rain, rayInto } from './s4_beam.mjs';
import { gear } from './s4_crossing.mjs';
import { hardCamera, hardPicture, hardPlan, NIGHT } from './s4_hardyes.mjs';
import { cabin, cotAt } from './s4_shadows.mjs';
import { snapshot } from './s4_tiles.mjs';

export function stormPlan(s) {
  const start = s.r('4.50');
  const next = s.r('4.51');
  return { start, out: s.w('finally lands'), lands: s.w('lands and'), over: next - 0.27, on: next + 0.42, does: next + 1.65, end: s.T.MR(4) };
}
const FOCUS = 1560;
const STAND = [-58, 2, -165]; // where we stand
const NEAR = [-4, 27, -60]; // and where we are at last, in front of the cabin
const HIGH_UP = 0.5; // how far we look up at first, in radians
const LEVEL = 0.335; // and later on
/** How far we look up: from the switch (0) up into the clouds, then down with the lights that sink out of them */
const pitchAt = (t, p) => glide(t, [[p.start - 0.3, 0], [p.start + 0.94, HIGH_UP], [p.out + 0.35, LEVEL]]);
/** When the lights have passed over us we fly to the tower */
export function stormCamera(t, p) {
  const pitch = pitchAt(t, p);
  const goes = smooth(p.over - 0.32, p.on + 0.4, t);
  const closer = lin(p.on + 0.1, p.end + 0.5, t); // to the end we come nearer to the three
  const at = STAND.map((value, axis) => mix(value, NEAR[axis], goes) + [1, 6, 15][axis] * closer);
  const [dx, dy, dz] = cotAt(at).map((value, axis) => value - at[axis]);
  const turns = smooth(p.over - 0.32, p.on + 0.1, t);
  return eye({ at, pitch: mix(pitch, Math.atan2(dy, Math.hypot(dx, dz)), turns), yaw: mix(0, Math.atan2(dx, dz), turns), f: FOCUS, cx: 960, cy: 566, near: 0.5 });
}

// ── the clouds: a ceiling that hangs down in heaps, far ones low and small, near ones high and huge ──
const LONG = 3200; // px, a row is a strip that repeats
/** y = its lower edge when we look up by LEVEL · size of its heaps · drift in px per second · colours: tone, light from the airport below, darkness above */
const ROWS = [
  { y: 772, size: 27, count: 31, drift: 3, tone: '#5a4f9e', lit: '#a08ad0', shade: '#443c8a' },
  { y: 692, size: 50, count: 19, drift: 5, tone: '#443f8d', lit: '#867bc6', shade: '#312f78' },
  { y: 578, size: 92, count: 11, drift: 8, tone: '#302f79', lit: '#6a66b8', shade: '#1f2060' },
  { y: 412, size: 165, count: 7, drift: 13, tone: '#202362', lit: '#4e51a4', shade: '#121547' },
  { y: 180, size: 280, count: 5, drift: 21, tone: '#141848', lit: '#373c8c', shade: '#0a0d33' },
  { y: -190, size: 330, count: 5, drift: 27, tone: '#0f123c', lit: '#2b2f78', shade: '#080a29' },
];
const STRIP = { over: 330, under: 2.1 }; // px above the line, and how many sizes below it
/** A lobe of cloud that hangs down [x, y, radius]: its belly catches the light, upwards it breaks up in grain, so that no ball is to be seen. rim 0..1 = how bright its lower edge is */
function lobe(c, [x, y, r], [edge, body, above], rim) {
  const thin = Math.min(0.05 * r, 8);
  form(c, circlePts(x, y, r, 72), null, sh(x, y + 0.75 * r, x, y + 0.1 * r, mixHex(body, edge, rim), 1));
  form(c, circlePts(x, y - thin, r - 0.2 * thin, 72), null, sh(x, y + 0.1 * r, x, y - 0.8 * r, above, 1), orb(x, y + 0.8 * r, 1.36 * r, body, 1, 0.9));
}
/** One row of heaps. Every heap has seven big lobes, and small ones hang on them. warm = the same heaps with a lamp behind them: they burn */
const heaps = (n, warm) => {
  const { size, count, tone, lit, shade } = ROWS[n];
  return art(`ceiling ${n} ${warm}`, LONG, STRIP.over + STRIP.under * size, (c) => {
    const [random, small] = [prng(4500 + n), prng(4600 + n)];
    const list = Array.from({ length: count }, (_, i) => {
      const middle = ((i + 0.6 * random()) / count) * LONG;
      const [tall, wide, foot] = [0.4 + 0.75 * random(), 1.75 + 0.9 * random(), STRIP.over - size * 0.55 * random()];
      const crowns = Array.from({ length: 7 }, (__, j) => {
        const out = (j - 3) / 3 + 0.12 * (random() - 0.5);
        return [middle + out * wide * size, foot + size * tall * Math.max(0, 1 - out * out) - 0.2 * size * random(), size * (0.98 - 0.42 * Math.abs(out)) * (0.72 + 0.42 * random())];
      });
      const lobes = crowns.toSorted((one, other) => other[1] + other[2] - one[1] - one[2]).flatMap(([x, y, r]) => [[x, y, r, 0.75], ...Array.from({ length: 3 }, (__, j) => { // the higher ones are nearer and hang in front of the low ones
        const [turn, own, out] = [(j - 1) * 0.85 + 0.7 * (small() - 0.5), r * (0.32 + 0.28 * small()), r * (0.98 + 0.08 * small())];
        return [x + (out - own) * Math.sin(turn), y + (out - own) * Math.cos(turn), own, 0.3];
      })]);
      return { crowns, lobes, foot, middle, half: wide * size, low: Math.max(...crowns.map(([, y, r]) => y + r)) };
    }).sort((one, other) => other.foot - one.foot);
    const colours = warm ? ['#ffe2a0', '#9a6898', '#4c3880'] : [lit, tone, shade];
    const roof = Array.from({ length: Math.ceil(LONG / size) + 3 }, (_, i) => [(i - 1) * size, STRIP.over - (0.95 + 0.3 * small()) * size, 0.95 * size, 0.2]);
    form(c, (q) => q.rect(0, 0, LONG, STRIP.over - 0.95 * size), colours[2]);
    for (const own of roof) lobe(c, own, colours, own[3]); // so that there is no gap between the heaps
    for (const { crowns, lobes, foot, middle, half, low } of list) for (const shift of [-LONG, 0, LONG]) {
      if (middle + shift < -2 * half || middle + shift > LONG + 2 * half) continue;
      for (const [x, y, r, rim] of lobes) lobe(c, [x + shift, y, r], colours, rim);
      form(c, (q) => { for (const [x, y, r] of lobes) { q.moveTo(x + shift + r, y); q.arc(x + shift, y, r, 0, 7); } }, null, // one light for the whole heap, and one darkness above it
        sh(0, low + 0.2 * size, 0, foot, colours[0], warm ? 0.7 : 0.55), sh(0, foot - 1.1 * size, 0, foot + 0.5 * size, colours[2], 1));
    }
  }, 1);
};
/** Draws the rows from … to for this camera */
function ceiling(ctx, t, see, from, to, warm = false) {
  const sinks = FOCUS * Math.tan(see.pitch - LEVEL);
  for (let n = from; n <= to; n++) {
    const { y, size, drift, shade } = ROWS[n];
    const top = Math.round(y + sinks - STRIP.over);
    const high = STRIP.over + STRIP.under * size;
    if (top > H + 40 || top + high < -40) continue;
    const x = -((((400 * n + drift * (t - 760) + see.yaw * FOCUS) % LONG) + LONG) % LONG);
    for (let i = 0; i < 2; i++) if (x + i * LONG < W + 40) ctx.drawImage(heaps(n, warm), x + i * LONG, top, LONG + 1, high);
    if (top > -40) form(ctx, (c) => c.rect(-40, -40, W + 80, top + 41), warm ? '#3a2c74' : shade);
  }
}
/** The air below the clouds, brighter towards the horizon, and the dark airfield below it, on which the tower stands */
function air(ctx, see) {
  const line = 566 + FOCUS * Math.tan(see.pitch);
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#564b9e', sh(0, line + 60, 0, line - 420, '#a385c6', 0.8), sh(0, line - 1100, 0, line - 330, '#1c1d58', 0.95));
  if (line < H + 40) form(ctx, (c) => c.rect(-40, line, W + 80, H + 80 - line), '#1b1650', sh(0, line, 0, line + 90, '#4a3a86', 0.8));
}

// ── the plane ──
const LIGHTS = [-1, 1].map((side) => [7.4, -1.7, 3.3 * side]);
/** Where it is, in metres from where we stand. First it is a glow far away in the clouds, at the place of the lamp over the switch. Then it comes straight at us: it stays at the same place in the picture and only grows, until it passes over our heads */
export function planeAt(t, p) {
  const at = glide(t, [
    [p.start - 1.3, [0, 640, 687]], [p.start + 0.5, [0, 352, 380]], [p.out - 0.05, [-10, 57, 117]], [p.lands, [-9.2, 36, 67]], [p.over, [-7.6, 14.5, 6]], [p.over + 0.5, [-6, 3, -48]],
  ]).map((value, axis) => value + STAND[axis]);
  return place({ at, heading: Math.atan2(-111, 2.4), climb: -0.09, bank: 0.018 * Math.sin(1.9 * t) + 0.011 * Math.sin(3.1 * t + 1), size: 1 });
}
/** The two landing lights on the screen: [x, y, px per m, depth] */
const lampsOf = (see, where) => LIGHTS.map((light) => see(where.put(light)));
/** The plane itself, dark in the rain, with its wheels down */
function hull(ctx, t, see, where, a) {
  const picture = snapshot('plane in the storm', (c) => {
    gear(c, see, where);
    plane(c, see, where, { t, lit: 0.9, bright: 0.1 });
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#0b0d38', 0.72);
    c.fillRect(0, 0, W, H);
    for (const [x, y, k, deep] of lampsOf(see, where)) if (deep > 1) halo(c, x, y, 4.4 * k, '#ffcf86', 0.7, { op: 'source-atop', grain: 0.2 }); // no wider, or the whole belly shines like a third beam
  });
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(picture, 0, 0, W, H);
  ctx.restore();
}

// ── its light ──
const GOLD = '#ffe0a0';
/** The two beams: apex, direction (0 = straight down, positive = to the right), half their width in radians, how strong. Far away in the cloud both come from one glow, or their edges would lie side by side like glass */
function beamsOf(t, p, see) {
  const swing = glide(t, [[p.out - 0.5, 0], [p.lands - 0.2, 0.3], [p.over - 0.25, 0.75], [p.over + 0.12, 1.75]]);
  const wide = glide(t, [[p.start + 0.8, 0.285], [p.out, 0.2], [p.over, 0.17]]); // at first exactly as wide as the cone over the switch, it is the same light
  const a = 1 - smooth(p.over - 0.02, p.over + 0.3, t);
  const lamps = lampsOf(see, planeAt(t, p));
  const middle = (lamps[0][0] + lamps[1][0]) / 2;
  const apart = s2(lin(p.out - 0.95, p.out - 0.05, t));
  return lamps.map(([x, y, k, deep], i) => ({ x: mix(middle, x, apart), y, k, deep, turn: (i ? -0.8 : 1) * swing, wide, a })).sort((one, other) => one.turn - other.turn);
}
function drawBeams(ctx, beams, a, colour) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen'; // gold on violet stays light and does not turn grey
  for (const { x, y, turn, wide, a: own } of beams) {
    if (own <= 0) continue;
    const at = (angle, long) => [x + long * Math.sin(angle), y + long * Math.cos(angle)];
    rayInto(ctx, [[x, y], at(turn - wide, 2600), at(turn + wide, 2600)], [x, y], at(turn, 1500), [[colour, 1]], a * own, 0.5);
  }
  ctx.restore();
}
/** The same beams while the lamps are still inside the cloud: round [x, y] they are lost in its glow, and they get clear on their way down into the rain. deep 0..1 = how far inside */
function beamsInCloud(ctx, beams, a, [x, y], reach, deep) {
  const cloud = snapshot('cloud round the lamps', (c) => halo(c, x, y, reach, '#ffffff', deep, { op: 'source-over', grain: 0.4 })); // on a canvas of its own: destination-out only works where the origin has not been moved
  const page = snapshot('beams that come out of the cloud', (c) => {
    drawBeams(c, beams, a, GOLD);
    c.globalCompositeOperation = 'destination-out';
    c.drawImage(cloud, 0, 0);
  });
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(page, 0, 0, W, H);
  ctx.restore();
}
/** What we see of the lamps themselves: a glare that grows as they come closer */
function glare(ctx, beams, sharp) {
  for (const { x, y, k, deep, a } of beams) {
    if (deep < 2 || a <= 0) continue;
    const r = clamp(9 * k, 70, 900);
    halo(ctx, x, y, r, '#ffc873', 0.62 * a * Math.max(0.25, sharp), { grain: 0.3 });
    if (sharp <= 0) continue;
    halo(ctx, x, y, 0.36 * r, '#fff3cf', 0.95 * a * sharp, { grain: 0 });
    form(ctx, circlePts(x, y, clamp(0.55 * k, 3, 46) * sharp, 26), '#fffdf0');
  }
}

// ── the picture ──
/** The beam that passes over the tower: power 0..1, across 0..1 from left to right */
const grazeAt = (t, p) => ({ power: smooth(p.over - 0.34, p.over - 0.04, t) * (1 - smooth(p.over + 0.1, p.over + 0.42, t)), across: s2(lin(p.over - 0.34, p.over + 0.36, t)) });
/** The tower stands dark in the rain, the beam draws its edges, and at last a light goes on in it */
function darkTower(ctx, see, t, p) {
  const graze = grazeAt(t, p);
  const on = lin(p.on, p.on + 0.16, t);
  const picture = snapshot('tower in the storm', (c) => {
    closeTower(c, see, [0, 0], t, { glow: on });
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba('#0b0c34', mix(0.72, 0.5, on));
    c.fillRect(0, 0, W, H);
    const [x, y, k] = see([0, 50, 0]);
    if (graze.power > 0) halo(c, x + mix(-30, 30, graze.across) * k, y, 34 * k, '#ffe0a0', 0.85 * graze.power, { op: 'source-atop', grain: 0.25 });
    if (on > 0) halo(c, x, y - 2 * k, 40 * k, '#e08a4a', 0.4 * on, { op: 'source-atop', grain: 0.25 });
  });
  ctx.drawImage(picture, 0, 0, W, H);
  cabin(ctx, see, t, { on, times: p, graze });
}
/** Everything of 4.50 and 4.51 */
export function stormPicture(ctx, t, p, see = stormCamera(t, p)) {
  const where = planeAt(t, p);
  const beams = beamsOf(t, p, see);
  const [mx, my] = [(beams[0].x + beams[1].x) / 2, (beams[0].y + beams[1].y) / 2];
  const flies = t < p.over + 0.3 && beams[0].deep > 1;
  const free = s2(lin(p.out - 0.2, p.out + 0.12, t)); // the lamps come out of the cloud
  const past = s2(lin(p.out - 0.15, p.out + 0.3, t)); // 0 = the lamps are still inside the cloud, 1 = they have left it behind
  const near = s2(lin(p.out - 0.04, p.out + 0.46, t)); // the plane itself comes out of the mist
  const light = mix(0.5, 0.64, free);
  air(ctx, see);
  ceiling(ctx, t, see, 0, 5);
  const burns = flies ? 1 - smooth(p.out, p.lands + 0.3, t) : 0;
  if (burns > 0) { // the heaps round the lamps burn, and below them the last heap that the light has to go through
    const reach = mix(560, 760, lin(p.start + 0.4, p.out, t));
    const page = snapshot('burning clouds', (c) => ceiling(c, t, see, 2, 5, true));
    const lit = snapshot('clouds with a lamp behind them', (c) => {
      halo(c, mx, my, reach, '#ffffff', 1, { op: 'source-over', grain: 0.5 });
      halo(c, mx, my + 0.78 * reach, 0.8 * reach, '#ffffff', 0.7, { op: 'source-over', grain: 0.5 });
      c.globalCompositeOperation = 'source-in';
      c.drawImage(page, 0, 0);
    });
    ctx.save();
    ctx.globalAlpha *= burns;
    ctx.drawImage(lit, 0, 0);
    ctx.restore();
    halo(ctx, mx, my, 0.8 * reach, '#ffb866', 0.55 * (1 - free), { grain: 0.3 });
  }
  if (flies) {
    if (near > 0) hull(ctx, t, see, where, near);
    glare(ctx, beams, free);
    if (past < 1) beamsInCloud(ctx, beams, light, [mx, my], 520, 1 - past);
    else drawBeams(ctx, beams, light, GOLD);
  }
  darkTower(ctx, see, t, p);
  // the rain: it shines where a beam goes through it. In front of the three shadows there is none
  const lamp = lin(p.on - 0.1, p.on + 0.2, t);
  const shines = (point) => {
    const [x, y] = see(point);
    if (lamp > 0 && Math.hypot((x - 950) / 480, (y - 580) / 330) < lamp) return 0;
    for (const { x: lx, y: ly, turn, wide, a } of beams) if (a > 0.1 && Math.abs(Math.atan2(x - lx, y - ly) - turn) < wide) return 1;
    return 0.3;
  };
  const [x, y, z] = see.at;
  rain(ctx, see, t, { room: [[x - 15, x + 15], [y - 5, y + 19], [z + 2.5, z + 26]], count: 640, lit: shines, slant: 0.1, long: 0.55, speed: 11, colour: '#f1ecff' });
}
export function storm(ctx, t, s) {
  stormPicture(ctx, t, stormPlan(s));
}

// ── up along the light ──
/** We look up along the cone. The switch and the hall sink out of the picture, from above the clouds come into it, and the lamp was a light in the sky all the time */
export const upTheLight = {
  k: 'fn', lead: 0.3, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = hardPlan(s);
    const p = stormPlan(timesOf(s, '4.50', '4.51'));
    const night = 1 - smooth(0.34, 0.78, u); // first the hall gets dark, then the sky comes: only the light and the rain are there all the time
    if (night < 1) stormPicture(ctx, t, p);
    if (night > 0) form(ctx, (c) => c.rect(-20, -20, W + 40, H + 40), rgba(NIGHT, night));
    const back = 1 - smooth(0.04, 0.42, u); // as long as it is 1 the night still covers the whole sky
    if (u < 0.9) hardPicture(ctx, t, old, hardCamera(t, old, { tilt: pitchAt(t, p), rises: 7 * smooth(0.05, 1, u) }), { back, beam: 1 - smooth(0.42, 0.9, u) });
  },
};
