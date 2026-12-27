// 2.07 to 2.09 · One place in the blue hour, over your house. An old plane has flown the same round so often that its line has become a ship's rope. Then nine more come up behind the hill, all at once, and it gets crowded over your roof.
import {
  art, at as rises, blob, circlePts, clamp, form, glide, H, halo, limb, lin, mix, orb, P, prng, rgba, s2, scaled, sh, W, words,
} from '../../../../bausatz/index.mjs';
import { mixPose, POSE, turnTo } from '../../../../bausatz/hands.mjs';
import { personF } from '../../../../bausatz/index.mjs';
import { eye, outline, place, together } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { plane } from './plane.mjs';
import { circling, LEVELS, skyRing, flightAngle } from './ring.mjs';
import { dust, INNER, machineAt } from './s2_dust.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { oldPlane } from './s2_oldplane.mjs';
import { clipped, fullArm } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
/** The round of the old plane, in metres: height, radius, half the thickness of the rope, and how many turns of its strands lie on it */
const ROPE = { y: LEVELS[0].y, r: LEVELS[0].r, thick: 0.43, strands: 72 };
const NIGHT = '#0a1840';

/** When what happens in 2.07 to 2.09 */
export function ropePlan(s) {
  const row = timesOf(s, '2.07', '2.10');
  const [second, third] = [s.r('2.08'), s.r('2.09')];
  return { a: row.a, air: row.w('air') - 0.12, since: row.w('since'), tilt: second - 0.35, nine: row.w('nine') - 0.04, all: row.w('all at'), third, crowded: row.w('crowded'), house: row.w('house'), end: row.b };
}

/** One camera for all three rows: under the great loop, then down to the hill behind the house, then back until you stand in front of it */
function camera(t, p) {
  const [x, y, z, pitch, yaw, f] = glide(t, [
    [p.a - 0.5, [0.4, 1.7, -26.2, 0.336, 0, 2250]], [p.tilt, [-0.2, 1.7, -25.5, 0.35, 0, 2250]],
    [p.tilt + 1.05, [5, 1.9, -19.6, 0.156, 0, 1400]], [p.third - 0.15, [5.5, 1.95, -18.8, 0.164, 0, 1410]],
    [p.third + 0.95, [6.6, 1.7, -25, 0.345, 0.09, 940]], [p.end + 0.6, [6.2, 1.7, -24, 0.352, 0.09, 955]],
  ]);
  return eye({ at: [x, y, z], pitch, yaw, f });
}
/** The lit window of your house on the screen: its middle, half its width and half its height in px */
export function windowAt(t, s) {
  const [x, foot, k] = camera(t, ropePlan(s))([0, 0, 0]); // the house stands flat on the screen, in the size of its foot
  return { x, y: foot - 3.62 * k, w: 1.1 * k, h: 0.62 * k };
}
/** A direction in the sky on the screen: az to the right, el up, in radians */
const towards = (see, az, el) => see([see.at[0] + 9000 * Math.sin(az) * Math.cos(el), see.at[1] + 9000 * Math.sin(el), see.at[2] + 9000 * Math.cos(az) * Math.cos(el)]);

// ── sky, hills, house ─────────────────────────────────────────

const cloud = (n) => art(`cloud of the blue hour ${n}`, 1040, 460, (c) => {
  const random = prng(40 + 9 * n);
  const lumps = Array.from({ length: 15 }, (_, i) => {
    const u = (i + 0.5) / 15;
    const r = 34 + (62 + 66 * random()) * Math.sin(Math.PI * u) ** 0.8;
    return circlePts(90 + 860 * u, 372 - r * (0.75 + 0.6 * random() * Math.sin(Math.PI * u)), r, 44);
  });
  clipped(c, (q) => q.rect(0, 0, 1040, 380), (q) => {
    form(q, together(lumps), '#3f69ad', sh(0, 400, 0, 236, '#f0b193', 0.75), sh(980, 60, 420, 330, '#22407f', 0.8), sh(180, 60, 380, 260, '#bcd2ee', 0.85));
    for (const [i, lump] of lumps.entries()) if (i % 2) form(q, lump, null, sh(lump[0][0] - 60, lump[0][1] - 20, lump[0][0] + 20, lump[0][1] + 90, '#d6e3f4', 0.34));
  });
});
const CLOUDS = [[-0.4, 0.33, 0.86, 0], [0.36, 0.44, 0.7, 1], [0.03, 0.66, 0.95, 2], [0.5, 0.2, 0.72, 2], [-0.56, 0.14, 0.62, 1], [-0.5, 0.66, 0.8, 0], [0.62, 0.72, 0.8, 1]];
/** The sky, bright over the horizon. lamps 0..1 = the nine behind the hill light it up */
function sky(ctx, see, t, lamps) {
  const [k, line] = [see.f / 1400, towards(see, see.yaw, 0)[1]];
  form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), NIGHT, sh(0, line, 0, line - 1150 * k, '#2c5ca6', 1), sh(0, line, 0, line - 500 * k, '#86a9d0', 0.92), sh(0, line + 30, 0, line - 230 * k, '#ffc58c', 0.95));
  const random = prng(7);
  for (let i = 0; i < 70; i++) {
    const [az, el, size, phase] = [(random() - 0.5) * 1.7, 0.36 + 0.7 * random(), random(), 7 * random()];
    const [x, y] = towards(see, az, el);
    if (x < -10 || x > W + 10 || y < -10 || y > H) continue;
    form(ctx, circlePts(x, y, 1.2 + 2.2 * size * size, 8), rgba('#ecf6ff', Math.round((0.35 + 0.5 * size) * (0.7 + 0.3 * Math.sin(1.3 * t + phase)) * 20) / 20));
  }
  for (const [az, el, size, n] of CLOUDS) {
    const [x, y] = towards(see, az - 0.004 * (t - 244), el);
    const wide = 1040 * size * k * 0.74;
    if (x < -wide || x > W + wide || y > H + 300 || y < -300) continue;
    ctx.drawImage(cloud(n), x - wide / 2, y - wide * 0.3, wide, wide * (460 / 1040));
  }
  if (lamps > 0) {
    const [x, y] = towards(see, 0.13, 0.05);
    halo(ctx, x, y + 40, 1150 * k, '#5fb0f0', 0.34 * lamps, { flat: 0.5 });
    halo(ctx, x, y + 60, 760 * k, '#ffc98a', 0.5 * lamps, { flat: 0.34 });
  }
}
/** A chain of hills far away. height(az) in radians */
function chain(ctx, see, height, base, lit, alpha) {
  const line = Array.from({ length: 49 }, (_, i) => { const az = see.yaw - 0.95 + (1.9 * i) / 48; return towards(see, az, height(az)).slice(0, 2); });
  const top = Math.min(...line.map(([, y]) => y));
  if (top > H + 40) return;
  form(ctx, [...line, [W + 400, H + 90], [-400, H + 90]], base, sh(0, top - 10, 0, top + 190, lit, alpha));
}
const ridge = (az) => 0.05 + 0.017 * Math.sin(2.3 * az + 0.6) + 0.008 * Math.sin(6.1 * az + 2);

/** Your house as in the hook, in summer: shingles instead of snow, no wreath. x, y = middle of its foot, k = px per metre */
function homeInSummer(ctx, x, y, k, t, behind) {
  scaled(ctx, x, y, k, (c) => {
    for (let i = 0; i < 5; i++) { // smoke, the wind takes it to the left
      const rise = (t * 0.2 + i / 5) % 1;
      form(c, circlePts(1.9 - 3 * rise ** 1.4, -6.9 - 1.7 * rise + 0.1 * Math.sin(t * 2 + i), 0.2 + 0.6 * rise, 24), rgba('#a9b6dc', 0.36 * (1 - rise) * Math.min(1, rise * 7)));
    }
    form(c, (q) => q.rect(1.5, -6.9, 0.78, 3), '#4a3a72', sh(1.5, 0, 2, 0, '#a48fce', 0.7), sh(2.4, 0, 2.05, 0, '#1a1744', 0.8));
    form(c, (q) => q.rect(1.4, -7.02, 0.98, 0.2), '#6d5a9a');
    form(c, [[-3.2, 0.3], [-3.2, -3], [0, -6.2], [3.2, -3], [3.2, 0.3]], '#3f4a94', sh(0, 0.4, 0, -2.4, '#141b4e', 0.9), sh(3.4, 0, 0.6, 0, '#141b4e', 0.8), sh(-3.4, -2, -1.4, -2, '#8390d8', 0.6), orb(0, -3.6, 2.7, '#ffb257', 0.7));
    for (let i = 1; i < 26; i++) form(c, (q) => q.rect(-3.2 + Math.max(0, i * 0.24 - 3), -0.24 * i, 6.4 - 2 * Math.max(0, i * 0.24 - 3), 0.026), rgba('#10143f', 0.5)); // boards
    form(c, (q) => { q.moveTo(-2.5, 0.05); q.lineTo(-2.5, -1.7); q.arc(-1.95, -1.7, 0.55, Math.PI, TURN); q.lineTo(-1.4, 0.05); }, '#8a86cc', sh(-1.35, 0, -2.1, 0, '#4a4596', 0.8));
    form(c, (q) => { q.moveTo(-2.36, 0.05); q.lineTo(-2.36, -1.68); q.arc(-1.95, -1.68, 0.41, Math.PI, TURN); q.lineTo(-1.54, 0.05); }, '#7a2f4e', sh(-1.5, 0, -2.1, 0, '#3a1436', 0.8));
    form(c, (q) => q.arc(-1.66, -0.86, 0.045, 0, 7), P.g2);
    form(c, circlePts(1.75, -1.25, 0.56, 40), '#8a86cc');
    form(c, circlePts(1.75, -1.25, 0.45, 40), '#e8a24e', sh(1.75, -0.8, 1.75, -1.7, '#a05a2c', 0.8));
    form(c, (q) => { q.rect(1.72, -1.72, 0.06, 0.94); q.rect(1.28, -1.28, 0.94, 0.06); }, '#8a86cc');
    form(c, (q) => q.rect(-1.23, -4.37, 2.46, 1.5), '#b3aee6', sh(1.3, 0, 0.5, 0, '#5b56a8', 0.8)); // bedroom window with its curtains
    form(c, (q) => q.rect(-1.1, -4.24, 2.2, 1.24), P.g1, sh(0, -2.95, 0, -4, '#e08a42', 0.85), orb(0.2, -4.1, 1.1, P.g0, 0.9));
    for (const side of [-1, 1]) form(c, [[side * 1.1, -4.24], [side * 0.55, -4.24], [side * 0.78, -3.5], [side * 0.92, -3], [side * 1.1, -3]], '#c9713f', sh(side * 1.1, 0, side * 0.6, 0, '#7a3b17', 0.7));
    form(c, (q) => { q.rect(-0.03, -4.24, 0.06, 1.24); q.rect(-1.1, -3.65, 2.2, 0.055); }, '#7d78c4');
    form(c, (q) => q.rect(-1.36, -2.98, 2.72, 0.16), '#c9c4f0', sh(1.4, 0, 0, 0, '#5b56a8', 0.7));
    for (const side of [-1, 1]) { // the two slopes of the roof
      const slope = [[0, -6.74], [side * 4.02, -2.66], [side * 4.02, -2.3], [side * 3.72, -2.3], [0, -6.12]];
      form(c, slope, side < 0 ? '#6e78c8' : '#3b3f86', side < 0 && sh(-3.4, -4.4, -1.4, -4.2, '#cfe0ff', 0.7), sh(0, -5.9, 0, -6.6, '#23235e', 0.4));
      if (behind > 0) form(c, limb([[side * 0.02, -6.74], [side * 4.02, -2.66]], [0.045, 0.045], 4), rgba('#d8f4ff', 0.95 * behind)); // the light of the nine along the roof
    }
  });
}
/** The hill on which your house stands, with its grass. gust 0..1 presses the grass to the left */
function homeHill(ctx, see, t, gust, behind) {
  const crest = Array.from({ length: 41 }, (_, i) => { const x = -46 + 2.3 * i; return see([x, -0.15 - 0.006 * (x - 2) ** 2 + 0.12 * Math.sin(x * 0.7), 8]); });
  const top = Math.min(...crest.map(([, y]) => y));
  if (top > H + 30) return;
  const [hx, hy, k] = see([0, 0, 0]);
  form(ctx, [...crest.map(([x, y]) => [x, y]), [W + 900, H + 90], [-900, H + 90]], '#123244', sh(0, top - 6, 0, top + 200, '#3a7a86', 0.65), sh(0, H + 60, 0, hy + 60, '#061226', 0.9), orb(hx, hy + 0.6 * k, 6.5 * k, '#d98a4a', 0.55), behind > 0 && sh(0, top - 4, 0, top + 46, '#c8f0ff', 0.8 * behind));
  const random = prng(12);
  const blades = [];
  for (let i = 0; i < 210; i++) {
    const [x, z, high, lean] = [-30 + 60 * random(), 7.6 - 17 * random() ** 1.6, 0.16 + 0.3 * random(), random()];
    const [sx, sy, sk] = see([x, -0.15 - 0.006 * (x - 2) ** 2 - 0.02 * (8 - z), z]);
    if (sx < -40 || sx > W + 40 || sy > H + 40) continue;
    const bend = 0.25 + lean * 0.3 + gust * (0.9 + 0.25 * Math.sin(9 * t + x * 1.3));
    blades.push(limb([[sx, sy + 2], [sx - 0.3 * bend * high * sk, sy - 0.62 * high * sk], [sx - bend * high * sk, sy - high * sk * (1 - 0.25 * bend)]], [0.03 * sk, 0.022 * sk, 0.004 * sk], 5));
  }
  if (blades.length) form(ctx, together(blades), rgba('#2f6f78', 0.9));
}

// ── the rope ──────────────────────────────────────────────────

/** One half of the round on the screen as rows { x, y, h } from angle a0 to a1 (0 = right, a quarter turn = behind the house). h = half its thickness in px */
function roundRows(see, a0, a1, count) {
  return Array.from({ length: count + 1 }, (_, i) => {
    const a = mix(a0, a1, i / count);
    const [x, y, k] = see([ROPE.r * Math.cos(a), ROPE.y + 0.12 * Math.sin(3 * a + 1), ROPE.r * Math.sin(a)]);
    return { x, y, h: ROPE.thick * k, a };
  });
}
/** One of the three strands is new: the old plane lays it down behind itself, and it gets as dull as the others. at = where the plane is on the round. Returns a function: place on the round → how new the strand is there, 0..1 */
const newStrand = (at, power = 1) => (a) => {
  const back = (((a - at) % TURN) + TURN) % TURN;
  return power * smooth(0.5, 0.66, back) * (1 - smooth(0.8, 2.7, back));
};
/**
 * A rope of three strands along rows { x, y, h, a }. a = its place on the round, so that the strands stay where they are.
 * strands 0..1 = how clearly its strands can be made out, tones = [base, light, dark], hairs = loose threads, fresh = see newStrand()
 */
function rope(ctx, rows, { strands = 1, tones = ['#62bcd6', '#e9fbff', '#0f3c68'], hairs = 1, shine = 1, fresh = () => 0 } = {}) {
  const last = rows.length - 1;
  const [a0, a1] = [rows[0].a, rows[last].a];
  const middle = Math.floor(last / 2);
  const upper = rows[middle + 1].x < rows[middle].x ? -1 : 1; // the same side all the way: at the ends of the round, where it turns back, the strands would cross otherwise
  const spot = (a, v, more = 0) => { // v −1 = upper edge … 1 = lower edge
    const at = clamp((a - a0) / (a1 - a0)) * last;
    const i = Math.min(last - 1, Math.floor(at));
    const [one, two, u] = [rows[i], rows[i + 1], at - i];
    const [dx, dy] = [two.x - one.x, two.y - one.y];
    const long = Math.hypot(dx, dy) || 1;
    const h = mix(one.h, two.h, u);
    const side = (v * h + more) * upper;
    return [mix(one.x, two.x, u) - (dy / long) * side, mix(one.y, two.y, u) + (dx / long) * side, h];
  };
  const step = TURN / ROPE.strands;
  const bulge = (a, v) => 1 + 0.075 * strands * Math.abs(Math.cos((Math.PI * a) / step + (v > 0 ? 0.62 : -0.62) * Math.PI));
  const count = Math.round(((a1 - a0) / step) * 7);
  const edge = (v, way) => Array.from({ length: count + 1 }, (_, i) => { const a = mix(a0, a1, way > 0 ? i / count : 1 - i / count); return spot(a, v * bulge(a, v)).slice(0, 2); });
  const [base, light, dark] = tones;
  form(ctx, [...edge(-1, 1), ...edge(1, -1)], base);
  form(ctx, [...edge(0.34, 1), ...edge(1, -1)], rgba(dark, 0.42));
  form(ctx, [...edge(0.7, 1), ...edge(1, -1)], rgba(dark, 0.45));
  form(ctx, [...edge(-1, 1), ...edge(-0.66, -1)], rgba(light, 0.4 * shine));
  if (strands <= 0) return;
  // S-shaped lines across the rope: gaps between its strands, light on every strand, thin yarns in it
  const [gaps, lights, yarns, laid] = [[], [], [], []];
  const first = Math.ceil(a0 / step) - 1;
  for (let i = first; i <= Math.floor(a1 / step) + 1; i++) {
    const line = (shift, low, high, wide) => {
      const way = Array.from({ length: 7 }, (_, j) => { const v = mix(low, high, j / 6); return [(i + shift) * step + 0.78 * step * Math.sin((v * Math.PI) / 2), v]; });
      if (way.every(([a]) => a <= a0) || way.every(([a]) => a >= a1)) return null;
      const points = way.map(([a, v]) => spot(clamp(a, a0, a1), v)); // where the two halves of the round meet, a strand runs along the joint
      const h = points[3][2];
      if (points[3][0] < -80 || points[3][0] > W + 80 || points[3][1] < -80 || points[3][1] > H + 80) return null;
      const [one, two] = [way[3][0] - step / 2, way[3][0] + step / 2].map((a) => spot(clamp(a, a0, a1), 0));
      const room = clamp(Math.hypot(two[0] - one[0], two[1] - one[1]) / (1.1 * h), 0.28, 1); // at both ends of the round the strands stand close together, so all of them get thinner
      return limb(points.map(([x, y]) => [x, y]), wide.map((w) => Math.max(0.25, w * h * room)), 9);
    };
    gaps.push(line(0, -1.04, 1.04, [0.15, 0.075, 0.05, 0.075, 0.17]));
    lights.push(line(0.46, -0.84, 0.02, [0.02, 0.13, 0.15, 0.02]));
    for (const shift of [0.24, 0.72]) yarns.push(line(shift, -0.95, 0.95, [0.02, 0.026, 0.026, 0.02]));
    const power = i % 3 ? 0 : Math.round(24 * fresh((i + 0.48) * step)) / 24;
    if (power > 0) laid.push([line(0.48, -0.97, 0.97, [0.16, 0.3, 0.33, 0.3, 0.16]), power]);
  }
  const all = (list) => together(list.filter(Boolean));
  form(ctx, all(yarns), rgba(dark, 0.4 * strands));
  form(ctx, all(lights), rgba(light, 0.85 * strands * shine));
  for (const [strand, power] of laid) if (strand) form(ctx, strand, rgba('#f6feff', power));
  form(ctx, all(gaps), rgba(dark, 0.95 * strands));
  if (hairs <= 0) return;
  const random = prng(71);
  const loose = [];
  for (let i = 0; i < 90; i++) {
    const [where, side, long, curl] = [random(), random() < 0.5 ? -1 : 1, 0.25 + 0.6 * random(), random() - 0.5];
    const a = mix(a0, a1, where);
    const [x, y, h] = spot(a, side * 1.02);
    const [ex, ey] = spot(Math.min(a1, a + step * (0.3 + 0.8 * long)), side * (1.1 + 0.45 * long + 0.2 * curl));
    loose.push(limb([[x, y], [mix(x, ex, 0.6), mix(y, ey, 0.4)], [ex, ey]], [0.03 * h, 0.022 * h, 0.006 * h], 5));
  }
  form(ctx, together(loose), rgba(base, 0.9 * hairs));
}

/** How the far half of the round is drawn: a little darker, without loose threads */
const FAR = { hairs: 0, tones: ['#4a9dbd', '#c9f1fb', '#123f6c'] };

/** Where the old plane is on its round at time t. The angle runs backwards: in front it flies from the right to the left */
function roundOf(t, p) {
  const a = glide(t, [[p.a, 0.72], [p.a + 0.9, -0.3], [p.since + 0.75, -1.95], [p.nine + 0.1, -2.75], [p.nine + 1.9, -4.35], [p.third + 0.4, -5.3], [p.end + 0.8, -7.4]]);
  const chased = t > p.nine + 0.5 && t < p.third + 0.6 ? Math.sin(Math.PI * lin(p.nine + 0.5, p.third + 0.6, t)) : 0; // the nine come up right under it
  return { a, chased };
}
/** The old plane above its rope, and the fresh strand that runs from its tail down to the rope (laid 0..1 = how much of it can be seen). There it is one of the three, see newStrand() */
function flyer(ctx, see, t, p, laid = 1) {
  const { a, chased } = roundOf(t, p);
  const [up, tip] = [1.02 + chased * (0.9 + 0.8 * Math.sin(6.1 * t)), chased * 0.62 * Math.sin(5.3 * t + 1)];
  const at = [ROPE.r * Math.cos(a), ROPE.y + up, ROPE.r * Math.sin(a)];
  const strand = Array.from({ length: 15 }, (_, i) => {
    const [u, back] = [i / 14, mix(0.27, 0.68, i / 14)];
    const [x, y, k] = see([ROPE.r * Math.cos(a + back), mix(at[1] + 0.2, ROPE.y + 0.8 * ROPE.thick, u * u * (1.6 - 0.6 * u)), ROPE.r * Math.sin(a + back)]);
    return { x, y, r: Math.max(0.8, k * mix(0.022, 0.066, u)) };
  });
  form(ctx, limb(strand.map(({ x, y }) => [x, y]), strand.map(({ r }) => r), 40), rgba('#eefcff', laid));
  const [tx, ty] = [strand[0].x, strand[0].y];
  halo(ctx, tx, ty, 46, P.c1, 0.8);
  oldPlane(ctx, see, place({ at, heading: a - Math.PI / 2 + 0.25 * tip, bank: 0.1 + tip, climb: 0.05 + 0.18 * chased * Math.cos(6.1 * t), size: 0.21 }), { t });
}

// ── the nine ──────────────────────────────────────────────────

/** Where the nine hang in the sky at the end: to the right and up in degrees, and how far away in metres */
const FAN = [[-29, 23.6, 196], [-17, 26, 204], [-5.2, 24, 206], [7, 26, 204], [18.8, 24, 200], [30, 25.4, 194], [1.8, 12.4, 160], [14.6, 14.4, 164], [27, 12, 156]];
const RAD = Math.PI / 180;
/** The light in the air before one landing light. lamp, end = two points of its axis as see() gives them, power 0..1. It is gone before its far end, so that no edge of it stands in the sky. */
function beam(ctx, lamp, end, power) {
  const reach = 0.98 * Math.hypot(end[0] - lamp[0], end[1] - lamp[1]);
  if (reach < 4 || power <= 0) return;
  for (const [wide, light] of [[1, 0.42], [0.55, 0.5]]) {
    const cone = outline([...circlePts(lamp[0], lamp[1], 0.7 * lamp[2], 12), ...circlePts(end[0], end[1], 5.4 * wide * end[2], 24)].map(([x, y]) => [x, y, 1, 1]));
    form(ctx, cone, null, (c) => halo(c, lamp[0], lamp[1], reach, '#ffe9bf', light * power, { grain: 0.5 }));
  }
}
/** They switch on their landing lights behind the hill, all in the same moment, and rise */
function nine(ctx, see, t, p) {
  const since = t - p.nine;
  if (since <= 0 || t > p.third + 1.1) return;
  const over = smooth(p.third - 0.5, p.third + 0.75, t); // over our heads into their rings
  const flock = FAN.map(([az1, el1, far], i) => {
    const u = 1 - (1 - lin(0.16 + 0.03 * (i % 4), 2.6, since)) ** 2.4;
    const az = mix(0.62 * az1 + 3, az1, u) * RAD * (1 + 0.5 * over);
    const el = (mix(ridge((0.62 * az1 + 3) * RAD) / RAD - 0.15, el1, u) + 0.8 * since * u + 46 * over) * RAD;
    const away = far * mix(2.1, 1, u) * mix(1, 0.6, over) - 4 * since;
    const at = [5 + away * Math.sin(az) * Math.cos(el), 1.9 + away * Math.sin(el), -19.6 + away * Math.cos(az) * Math.cos(el)];
    return { power: clamp(since * 8 - 0.3 * (i % 3)), where: place({ at, heading: -Math.PI / 2 - 0.9 * az, climb: 0.08 + 0.26 * (1 - u), bank: 0.05 * Math.sin(1.7 * t + 2 * i) + 0.5 * az, size: 1 }) };
  });
  for (const { where, power } of flock) { // their beams first, so that no beam lies on a plane. They shine down to the ground before your house, one to the left and one to the right of the nose
    const middle = where.put([10, -2.2, 0]);
    for (const side of [-1, 1]) {
      const lamp = where.put([10, -2.2, 3.4 * side]);
      const ground = [see.at[0] + 0.45 * (lamp[0] - see.at[0]) + 27 * Math.sign(lamp[0] - middle[0]), -9, see.at[2] + 42];
      const end = see(lamp.map((value, n) => mix(value, ground[n], 0.68)));
      if (end[3] >= 6) beam(ctx, see(lamp), end, power * (1 - over));
    }
  }
  for (const { where, power } of flock) {
    plane(ctx, see, where, { t, bright: 0.05 });
    for (const side of [-1, 1]) {
      const [x, y, k] = see(where.put([10, -2.2, 3.4 * side]));
      halo(ctx, x, y, Math.max(44, 7.2 * k), '#ffd58a', 0.75 * power, { grain: 0.25 });
      halo(ctx, x, y, Math.max(20, 3 * k), '#fff6dc', 0.95 * power, { grain: 0 });
      form(ctx, circlePts(x, y, Math.max(3.4, 0.8 * k) * power, 18), '#fffdf2');
    }
  }
}

// ── you in the wind ───────────────────────────────────────────

const PETALS = [['#f4efe6', '#7f8fd0', P.g2], ['#7d9cff', '#2f3f9f', '#c9dcff'], ['#d9a6e4', '#6a4596', P.g1]];
/** One flower. bend 0..1 = how far the wind presses it to the left */
function flower(ctx, x, y, high, bend, kind, seed) {
  const [petal, shade, heart] = PETALS[kind];
  const tip = [x - 0.94 * high * Math.sin(1.15 * bend), y - high * Math.cos(1.05 * bend)];
  const middle = [x - 0.2 * high * bend, y - 0.56 * high];
  form(ctx, limb([[x, y], middle, tip], [0.02 * high, 0.014 * high, 0.011 * high], 14), '#2d6f6e', sh(x + 20, y, x - 10, y - high * 0.4, '#0d2c40', 0.8));
  for (const [share, side] of [[0.34, -1], [0.5, 1]]) {
    const [lx, ly] = [mix(x, middle[0], share * 1.6), mix(y, middle[1], share * 1.6)];
    const reach = 0.26 * high;
    form(ctx, (c) => blob(c, [[lx, ly, 1], [lx - reach * (0.45 - 0.2 * side), ly - reach * 0.34], [lx - reach * (0.95 + 0.3 * bend), ly - reach * (0.1 + 0.4 * side * (1 - bend))], [lx - reach * 0.5, ly + reach * 0.02]]), '#37837c', sh(lx, ly, lx - reach, ly, '#0f3346', 0.6));
  }
  const r = 0.15 * high;
  const count = kind === 1 ? 9 : 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * TURN + seed;
    const [px, py] = [Math.cos(a), Math.sin(a) * 0.82];
    const long = r * (1 + 0.32 * bend * -px); // the wind drags the petals along
    const [ex, ey] = [tip[0] + px * long - 0.35 * r * bend, tip[1] + py * long];
    form(ctx, limb([tip, [mix(tip[0], ex, 0.6), mix(tip[1], ey, 0.6)], [ex, ey]], [0.1 * r, 0.24 * r, 0.15 * r], 8), petal, sh(ex, ey, tip[0], tip[1], i % 2 ? shade : petal, 0.55));
  }
  form(ctx, circlePts(tip[0], tip[1], 0.3 * r, 20), heart, sh(tip[0] + 0.3 * r, tip[1] + 0.3 * r, tip[0], tip[1], P.g4, 0.6));
}
/** The flowers before your house and the petals that the wind tears off. there 0..1 lifts them into the picture */
function flowers(ctx, t, gust, there) {
  const random = prng(33);
  for (let i = 0; i < 17; i++) {
    const [x0, high, phase, turn] = [random(), random(), 7 * random(), 7 * random()];
    const x = 60 + (i / 16) * 1500 + 70 * (x0 - 0.5);
    const bend = 0.16 + gust * (0.62 + 0.2 * Math.sin(8.2 * t + phase) + 0.1 * Math.sin(13 * t + 2 * phase)) + 0.04 * Math.sin(1.7 * t + phase);
    const low = Math.abs(x - 800) < 290 ? 0.55 : 1; // free sight of the house
    flower(ctx, x, 1130 + 360 * (1 - there), (200 + 170 * high) * low, bend, i % 3, turn);
  }
  const torn = prng(5);
  for (let i = 0; i < 26; i++) {
    const [x0, y0, speed, spin, kind] = [torn(), torn(), torn(), torn(), torn()];
    const x = W + 100 - ((x0 * 2300 + (t - 250) * (560 + 420 * speed)) % 2300);
    const y = 420 + 560 * y0 - 0.12 * x + 40 * Math.sin(3 * t + 9 * y0);
    const a = 6 * t * (0.5 + spin) + 7 * x0;
    form(ctx, (c) => c.ellipse(x, y, 13 * (0.6 + 0.6 * spin), 7 * Math.abs(Math.sin(a)) + 2, a, 0, 7), rgba(PETALS[Math.floor(3 * kind)][0], 0.92 * there * clamp(gust * 1.6)));
  }
}
/** You from behind, both hands on your hood. x, y = your feet, h = your height in px */
function youInTheWind(ctx, x, y, h, t, gust) {
  scaled(ctx, x, y, h / 1000, (c) => {
    const shake = gust * (3 * Math.sin(17 * t) + 2 * Math.sin(29 * t));
    const arms = (part) => {
      for (const side of [1, -1]) {
        const name = side < 0 ? 'left' : 'right';
        const palm = [side * 72 - 16 * gust + shake * 0.5, -962 + 1.2 * Math.abs(shake)];
        fullArm(c, CAST.you, [side * 92 - 16 * gust, -760], palm, { pose: mixPose(POSE.flat, POSE.relaxed, 0.35), side: name, ...turnTo([-side * 0.5, -0.86, 0.05], [-side * 0.42, 0.1, -0.9], name), t }, { elbow: [side * 226 - 16 * gust + shake, -858 + 6 * Math.sin(9 * t + side)], size: 116, wide: [52, 44, 30], sun: [-0.25, -1], shine: 0.95, rim: 0.25, shade: 0.8, part }); // from above: so the light stays on the upper side of both arms while they shake
      }
    };
    arms('upper'); // the back hides where they grow out of the shoulders
    personF(c, 0, 0, 1000, { t, look: CAST.you, back: 1, hood: 1, arms: 'none', lean: -16 * gust, nod: 0.45, turn: -0.12, wind: 0.5 + 0.9 * gust + 0.25 * Math.sin(9 * t) * gust, l: 0.9, r: 0.25, shade: 0.85 });
    const [, lit, dark] = CAST.you.coat;
    const pull = -16 * gust;
    const flap = 5 * gust * Math.sin(9 * t);
    // the cloth of the back is pulled to the left by the wind, the hood by both hands
    for (const [x0, y0, x1, y1, x2, y2, thick] of [[96, -742, 30, -690, -52, -700, 7], [104, -668, 26, -620, -84, -640, 9], [108, -590, 20, -548, -96, -584, 9], [84, -520, 0, -486, -98, -520, 8], [-30, -742, -66, -716, -98, -722, 5]]) {
      const line = [[x0 + pull, y0], [x1 + pull + flap, y1 + flap], [x2 + pull - flap, y2]];
      form(c, limb(line, [1, thick, 1], 16), rgba(dark, 0.4));
      form(c, limb(line.map(([px, py]) => [px - 2, py + 9]), [1, thick * 0.8, 1], 16), rgba(lit, 0.42));
    }
    form(c, limb([[pull - 2, -1012], [pull + 7, -960], [pull + 4, -900], [pull, -846]], [1, 2.4, 2.4, 1], 16), rgba(dark, 0.5)); // seam of the hood
    for (const side of [1, -1]) form(c, limb([[side * 44 + pull, -946], [side * 25 + pull, -925 + flap], [side * 14 + pull, -884]], [1, 4, 0.8], 12), rgba(dark, 0.42));
    arms('below');
  });
}

// ── the pictures ──────────────────────────────────────────────

/** The shine of the near half of the rope in the air */
const ropeLight = (ctx, rows, a = 1) => { for (const i of [18, 48, 78]) halo(ctx, rows[i].x, rows[i].y, 5.5 * rows[i].h, P.c2, 0.34 * a, { flat: 0.6 }); };

/** 2.07 to 2.09. For the way in: round = false leaves away the rope and the old plane, 'far' paints only the half of the rope behind the house, laid 0..1 = how much of the new strand can be seen already */
export function overHome(ctx, t, s, { round = true, laid = 1 } = {}) {
  const p = ropePlan(s);
  const see = camera(t, p);
  const fresh = newStrand(roundOf(t, p).a, laid);
  const lamps = clamp((t - p.nine) * 5) * (1 - 0.75 * smooth(p.third - 0.2, p.third + 0.9, t));
  const gust = smooth(p.third + 0.05, p.crowded + 0.35, t) * (0.82 + 0.18 * Math.sin(2.6 * t));
  sky(ctx, see, t, lamps);
  chain(ctx, see, (az) => 0.075 + 0.02 * Math.sin(2.9 * az + 2.4) + 0.012 * Math.sin(7 * az), '#4470a6', '#a8bbd4', 0.5);
  nine(ctx, see, t, p);
  chain(ctx, see, ridge, '#0f2656', lamps > 0 ? '#6fa6dc' : '#2c4d86', 0.5 + 0.4 * lamps);
  // the round behind the house, and the nine rings above it
  const levels = t > p.third - 0.2 ? [9, 8, 7, 6, 5, 4, 3, 2, 1] : [];
  const there = (i) => smooth(p.third + 0.05 + 0.055 * i, p.third + 0.5 + 0.055 * i, t);
  for (const i of levels) skyRing(ctx, see, { at: [0, LEVELS[i].y, 0], r: LEVELS[i].r, w: 0.62, tall: 0.2, lit: 0.8, a: there(i), part: 'all' });
  if (round) rope(ctx, roundRows(see, 0, Math.PI, 72), { ...FAR, fresh });
  const behind = Math.sin(roundOf(t, p).a) > 0;
  if (behind && round === true) flyer(ctx, see, t, p);
  homeHill(ctx, see, t, gust, lamps);
  const [hx, hy, k] = see([0, 0, 0]);
  if (hy - 7.2 * k < H + 20) homeInSummer(ctx, hx, hy, k, t, lamps);
  if (round === true) {
    const rows = roundRows(see, Math.PI, TURN, 96);
    if (rows.some(({ y }) => y > -120)) {
      ropeLight(ctx, rows);
      rope(ctx, rows, { fresh });
    }
    if (!behind) flyer(ctx, see, t, p);
  }
  for (const i of levels) circling(ctx, see, { at: [0, LEVELS[i].y, 0], r: LEVELS[i].r, w: 0.62, angle: flightAngle(i, t, 0.9), a: there(i), size: 1.15 });

  // the words
  const shown = 1 - smooth(p.tilt - 0.05, p.tilt + 0.3, t);
  if (shown > 0 && t > p.air - 0.1) {
    ctx.save();
    ctx.globalAlpha *= shown;
    words(ctx, t, [{ w: '10', t: p.air }, { w: 'YEARS', t: p.air + 0.16 }], W / 2, 694 - 260 * smooth(p.tilt - 0.05, p.tilt + 0.5, t), { size: 196, align: 'center', lead: 0 });
    ctx.restore();
  }
  const more = 1 - smooth(p.third + 0.06, p.third + 0.34, t); // it stays while the camera already goes back
  if (more > 0 && t > p.nine) {
    ctx.save();
    ctx.globalAlpha *= more;
    words(ctx, t, [{ w: '+', t: p.nine + 0.02 }, { w: '9', t: p.nine + 0.02 }, { w: 'YEARS', t: p.nine + 0.5 }], 1340, 800, { size: 116, align: 'center', lead: 0 });
    words(ctx, t, [{ w: 'ALL', t: p.all }, { w: 'AT', t: p.all + 0.2 }, { w: 'ONCE', t: p.all + 0.32 }], 1340, 872, { size: 58, align: 'center', lead: 0, font: 'sans', weight: 700 });
    ctx.restore();
  }
  const come = rises(t, p.third + 0.05, 0.95, s2);
  if (come > 0) {
    flowers(ctx, t, gust, come);
    youInTheWind(ctx, 1500 + 900 * (1 - come), 1760 + 160 * (1 - come), 1330, t, gust);
  }
}

/** 2.06 → 2.07: the bright rim of the machine is the near half of the round. Its metal becomes strands, and from it the evening sky opens, up through the store and down through the machine. Then it gets thinner and draws together over your house */
export const rimIsTheRope = {
  k: 'fn',
  lead: 0.04,
  dur: 1.12,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = ropePlan(s);
    const see = camera(t, p);
    const m = machineAt(t, s);
    const behindIt = smooth(0.85, 0.98, u); // the far half goes behind the house as soon as it is in its place
    const laid = smooth(0.55, 0.95, u);
    const fresh = newStrand(roundOf(t, p).a, laid);
    const open = smooth(0.17, 0.66, u);
    const night = (c) => overHome(c, t, s, { round: behindIt > 0 ? 'far' : false, laid });
    if (open < 1) dust(ctx, t, s, { text: 1 - smooth(0.06, 0.25, u) });
    if (open >= 1) night(ctx);
    else if (open > 0) lightOver(ctx, 'the sky round the rope', night, ringOfLight(m.x, m.y, INNER * m.r - 620 * open, m.r + 660 * open, 16 + 150 * open));
    // the whole circle of the rim becomes the whole round: its lower part comes up from below and is the far half
    const move = smooth(0.25, 0.88, u);
    const share = (1 + INNER) / 2;
    const between = (rows, first, wide) => rows.map((row, i) => {
      const angle = first + (wide * i) / (rows.length - 1);
      return { a: row.a, x: mix(m.x + share * m.r * Math.cos(angle), row.x, move), y: mix(m.y + share * m.r * Math.sin(angle), row.y, move), h: mix((m.r * (1 - INNER)) / 2, row.h, move) };
    });
    const near = between(roundRows(see, Math.PI, TURN, 96), -Math.PI / 2 - 0.68, 1.36);
    const strands = smooth(0.04, 0.36, u); // they come out of the metal while the letters are still there, so that it is never only a flat band
    ctx.save();
    ctx.globalAlpha *= smooth(0.06, 0.24, u) * (1 - behindIt);
    if (move > 0 && behindIt < 1) rope(ctx, between(roundRows(see, 0, Math.PI, 72), -Math.PI / 2 + 0.68, TURN - 1.36), { ...FAR, strands, fresh });
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= smooth(0.06, 0.24, u);
    if (u > 0.6) ropeLight(ctx, near, smooth(0.6, 1, u));
    rope(ctx, near, { strands, hairs: smooth(0.6, 1, u), shine: smooth(0.1, 0.4, u), fresh });
    ctx.restore();
    if (u > 0.42) {
      const late = 1 - smooth(0.42, 0.98, u); // it comes in from the right and settles on its round
      ctx.save();
      ctx.translate(820 * late, -150 * late);
      flyer(ctx, see, t, p, smooth(0.84, 0.99, u)); // the strand needs its rope, and that arrives a little later
      ctx.restore();
    }
    return undefined;
  },
};
