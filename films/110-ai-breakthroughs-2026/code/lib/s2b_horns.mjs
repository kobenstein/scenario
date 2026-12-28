// Row 2.51: the two loudest headlines of the year are two giant roosters, folded from newspaper. They crow through your open window until you push it down.
// The wall is cut open like a doll's house: on the left your room, on the right the street with the two of them. Metres, X = 0.55 is the inner side of the wall.
import {
  art, blob, circlePts, form, H, halo, limb, lin, memo, mix, osc, personS, plate, prng, q4, s2, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import { ALL, arm, box, camera, contact, gloom, grow, heard, inside, page, placed, put, ramp, through, way } from './s2b_parts.mjs';
import { sevenPots, sevenSmoke } from './s2b_pots.mjs';

const times = (s) => {
  const a = heard(s, '2.51');
  return { start: s.r('2.51') - 0.35, two: a('two loudest'), missing: a('missing'), list: a('this list'), purpose: a('purpose'), e: s.r('2.52') };
};

// ── newsprint ──
export const PAPER = { base: '#ebe7de', light: '#ffffff', shade: '#8d9bc2', dark: '#4a5688', ink: '#1a1c36', grey: '#b3b1b4' };
const PLUM = { base: '#95588f', light: '#f0c3d6', dark: '#4a2560' };
/** Columns of grey lines, w × h. What a newspaper looks like when nobody reads it */
export function columns(c, x, y, w, h, { count = 3, gap = 26, step = 17, thick = 6, seed = 1, colour = PAPER.grey } = {}) {
  const random = prng(seed * 101);
  const wide = (w - gap * (count - 1)) / count;
  for (let i = 0; i < count; i++) for (let yy = y; yy < y + h; yy += step) form(c, box(x + i * (wide + gap), yy, wide * (random() < 0.14 ? 0.35 + 0.5 * random() : 1), thick), colour);
}
const print = () => art('2b newsprint', 900, 900, (c) => {
  form(c, box(0, 0, 900, 900), PAPER.base);
  type(c, 'HUMAN-LEVEL', 20, 150, { size: 134, color: PAPER.ink });
  columns(c, 20, 190, 860, 250, { seed: 3 });
  type(c, 'AI IS HERE', 20, 580, { size: 148, color: PAPER.ink });
  columns(c, 20, 620, 860, 260, { seed: 4, count: 4 });
}, 1);
/** One fold of the bird: a flat piece of newspaper with its own light. turn, at = how the print runs on it */
function fold(c, points, tone, { turn = 0, at = [0, 0], k = 0.6, edge = 0.5 } = {}) {
  const [x0, y0] = [Math.min(...points.map((p) => p[0])), Math.min(...points.map((p) => p[1]))];
  inside(c, points, (q) => { q.save(); q.translate(x0, y0); q.rotate(turn); q.scale(k, k); q.drawImage(print(), at[0], at[1], 1500, 1500); q.restore(); });
  const xs = points.map((p) => p[0]);
  const [a, b] = [Math.min(...xs), Math.max(...xs)];
  if (tone > 0) form(c, points, `rgba(255,255,255,${tone * 0.5})`, sh(b, y0, mix(b, a, 0.5), y0 + 60, '#ffffff', tone));
  else form(c, points, `rgba(88,104,160,${-tone * 0.72})`, sh(a, y0 + 200, b, y0, PAPER.dark, -tone * edge));
  form(c, limb([points[0], points[1]], [3, 3], 4), 'rgba(255,255,255,0.8)');
}
const neck = () => art('2b rooster neck', 1300, 1500, (c) => {
  c.translate(500, 250);
  // the pleats of the neck fan out towards the breast, light and dark in turn
  const top = [[-104, 40], [-44, 70], [28, 74], [96, 40], [150, -30], [176, -90]];
  const low = [[-420, 1240], [-200, 1240], [40, 1240], [290, 1240], [540, 1240], [780, 1240]];
  const mids = [[-250, 520], [-130, 640], [30, 600], [190, 650], [330, 520], [450, 560]];
  for (let i = 0; i < 5; i++) fold(c, [top[i], top[i + 1], mids[i + 1], low[i + 1], low[i], mids[i]], [-0.75, 0.5, -0.5, 0.65, 0.9][i], { turn: 0.3 - 0.22 * i, at: [-120 - 90 * i, -200 * i], k: 0.62 });
}, 1.1);
const head = () => art('2b rooster head', 800, 800, (c) => {
  c.translate(400, 480);
  // the comb: five corners in one row, cut from the plum coloured pages
  const comb = [[-112, -120], [-176, -262], [-78, -236], [-96, -382], [2, -286], [22, -440], [86, -282], [168, -400], [160, -236], [262, -286], [186, -96]];
  form(c, [...comb, [60, -60]], PLUM.base, sh(-60, -440, 60, -170, PLUM.light, 0.85), sh(230, -60, 40, -200, PLUM.dark, 0.6));
  for (let i = 1; i < comb.length - 1; i += 2) form(c, [comb[i], comb[i + 1], [mix(comb[i][0], 40, 0.62), mix(comb[i][1], -90, 0.62)]], 'rgba(70,32,86,0.42)');
  fold(c, [[-150, -40], [-30, -196], [130, -160], [40, -20]], 0.7, { turn: -0.35, at: [-40, -330], k: 0.6 });
  fold(c, [[130, -160], [206, 0], [80, 118], [40, -20]], 0.95, { turn: 0.5, at: [-260, -100], k: 0.6 });
  fold(c, [[-150, -40], [40, -20], [80, 118], [-110, 96]], -0.55, { turn: 0.1, at: [-60, -160], k: 0.6 });
  // its eye is the full stop of a headline
  form(c, circlePts(-18, -86, 25, 30), PAPER.ink);
  form(c, circlePts(-26, -94, 8, 16), '#ffffff');
}, 1.1);
/** A rooster with its head at (x, y), k px per unit, about 1000 units from comb to breast, looks to the left. gape 0..1 = beak open, stretch 0..1 = it reaches up to crow */
export function rooster(ctx, x, y, k, t, { gape = 0, stretch = 0, dim = 0 } = {}) {
  const [dx, dy] = [-40 * stretch, -56 * stretch];
  put(ctx, x, y, k, (c) => {
    c.save();
    c.transform(1, 0, -0.03 * stretch, 1 + 0.05 * stretch, 0, 0);
    c.drawImage(neck(), -500, -250 - 30 * stretch, 1300, 1500);
    c.restore();
    c.translate(dx, dy);
    c.rotate(0.13 * stretch);
    // lower beak, wattles, upper beak
    c.save(); c.translate(-118, 40); c.rotate(-0.7 * gape); fold(c, [[14, -24], [-176, 18], [-120, 50], [6, 74]], -0.6, { k: 0.4, at: [-200, -500] }); c.restore();
    form(c, [[-128, 6], [-96, 74], [-40, 60], [-60, 0]], '#2c2a52');
    for (const [wx, swing] of [[-62, 0], [-22, 1.2]]) { c.save(); c.translate(wx, 84); c.rotate(0.3 * gape * Math.sin(t * 21 + swing) + 0.05); form(c, [[-26, 0], [26, 0], [50, 120], [4, 196], [-46, 116]], PLUM.base, sh(swing ? 60 : -60, 60, swing ? -20 : 20, 90, swing ? PLUM.light : PLUM.dark, 0.7)); c.restore(); }
    c.save(); c.translate(-124, -20); c.rotate(0.2 * gape); fold(c, [[10, -86], [-120, -62], [-222, 10], [-250, 92], [-178, 46], [8, 44]], 0.75, { k: 0.4, at: [-100, -120] }); fold(c, [[8, 44], [-178, 46], [-222, 10], [6, -10]], -0.65, { k: 0.4, at: [-300, -720] }); c.restore();
    c.drawImage(head(), -400, -480, 800, 800);
  });
  if (dim > 0) return;
}
/** Where the breast of the first rooster is on the screen: the headline that rolls out into the carpet */
export const BREAST = [[1330, 660], [1640, 660], [1700, 1040], [1290, 1040]];

// ── the room, cut open ──
const [WALL, OUT] = [0.55, 0.8];
const [SILL, LINTEL] = [0.86, 2.42];
const [NEAR, FAR] = [0, -1.7]; // the window runs from the cut into the depth
const BACK = -2.7;
const view = (t, m) => camera({ eye: [mix(-0.14, 0.02, lin(m.start, m.e, t)), 1.5, mix(5.25, 5, lin(m.start, m.e, t))], at: [0, 1.4, 0], f: 1700, cx: 960, cy: 545 });
const sky = () => memo('2b loud sky', () => plate(400, 340, (x, y) => 0.35 + 0.65 * Math.exp(-(((x - 330) / 230) ** 2 + ((y - 40) / 190) ** 2)), [[0, '#7f97cf'], [0.5, '#b9cbee'], [1, '#fdfbf2']], { grain: 0.25, seed: 251 }));
/** 1 = the storm of their crowing blows through the room, 0 = the window is down */
const stormAt = (t, m) => 1 - s2(lin(m.missing + 0.08, m.missing + 0.3, t));
/** How far the sash is down */
const sashAt = (t, m) => { const u = lin(m.missing - 0.06, m.missing + 0.2, t); return u * u; };
/** Both crow all the time, not quite together: [beak open, stretched] */
const crow = (t, own) => { const u = ((t + own) % 1.25) / 1.25; const up = s2(lin(0, 0.16, u)) * (1 - s2(lin(0.72, 0.96, u))); return [up * (0.86 + 0.14 * Math.sin(t * 44)), up]; };

/** A curtain: hung on a rod that runs into the depth from z0 to z1, streaming into the room or hanging down */
function curtain(ctx, cam, t, m, z0, z1, own, tones, long = 1.75) {
  const storm = stormAt(t, m);
  const since = t - m.missing - 0.14;
  const swings = since > 0 ? 0.55 * Math.exp(-2.2 * since) * Math.cos(since * 6.5 + own) : 0;
  const strips = 9;
  const steps = 15;
  const line = (i) => {
    const z = mix(z0, z1, i / strips);
    let [x, y] = [WALL - 0.06, LINTEL + 0.1];
    return Array.from({ length: steps + 1 }, (_, n) => {
      const share = n / steps;
      const at = cam.put([x, y, z + 0.07 * Math.sin(i * 2.4 + own) * (1 - storm) * share]).slice(0, 2);
      const wave = Math.sin(share * 7.5 - t * 15 + i * 0.42 + own) * (0.16 + 0.5 * share);
      const angle = storm * (1.36 + 0.72 * wave + 0.075 * (i - strips / 2) * (0.4 + share)) + (1 - storm) * (swings * (0.5 + share) + 0.05 * Math.sin(i * 2.1));
      x -= (Math.sin(angle) * long) / steps;
      y -= (Math.cos(angle) * long) / steps;
      return at;
    });
  };
  const lines = Array.from({ length: strips + 1 }, (_, i) => line(i));
  for (let i = 0; i < strips; i++) {
    const [a, b] = [lines[i], lines[i + 1]];
    const tone = tones[i % tones.length];
    form(ctx, [...a, ...b.toReversed()], tone, ...(i === 0 ? [sh(a[0][0], a[0][1], a[steps][0], a[steps][1], '#ffffff', 0.5)] : []));
  }
  form(ctx, limb(lines[0], Array(steps + 1).fill(3.2), 40), 'rgba(255,255,255,0.75)');
}
const FRONT = ['#c8d2ee', '#a9b7e0', '#dfe6f7'];
const REAR = ['#8f9fd0', '#7a8bc2', '#a5b3dd'];

/** Scraps of newspaper that fly through the room as long as it is loud, and sink down after */
function scraps(ctx, t, m) {
  const random = prng(2510);
  const storm = stormAt(t, m);
  const quiet = Math.max(0, t - m.missing - 0.1);
  for (let i = 0; i < 16; i++) {
    const [p, q, r, v] = [random(), random(), random(), random()];
    const clock = Math.min(t, m.missing + 0.2) - m.start;
    const x = 1130 - (((clock * (0.55 + 0.4 * v) + p) % 1) * 1290);
    const y = 170 + 560 * q + 70 * Math.sin(clock * (5 + 3 * r) + i) + (storm < 1 ? 780 * Math.min(1, quiet * (0.4 + 0.3 * r)) * (1 - q * 0.6) : 0);
    if (y > 1000) continue;
    put(ctx, x, Math.min(y, 965), 22 + 26 * r, (c) => {
      const flat = 0.35 + 0.65 * Math.abs(Math.sin(t * (4 + 5 * v) * (0.2 + 0.8 * storm) + i));
      form(c, [[-1, -0.7 * flat], [0.9, -0.8 * flat], [1.1, 0.6 * flat], [-0.8, 0.8 * flat]], i % 3 ? '#f3f0e8' : '#aab6da');
      if (r > 0.4) form(c, [[-0.6, -0.2 * flat], [0.6, -0.26 * flat], [0.6, 0.02 * flat], [-0.6, 0.06 * flat]], '#4a4c66');
    }, i + t * (3 * v - 1) * (0.15 + storm));
  }
}
function you(ctx, cam, t, m) {
  const walks = q4(lin(m.missing - 0.75, m.missing - 0.14, t));
  const [x, y, k] = cam.put([mix(-0.72, 0.1, walks), 0, -0.75]);
  const storm = stormAt(t, m);
  const pushes = lin(m.missing - 0.22, m.missing - 0.06, t);
  const down = sashAt(t, m);
  const rests = s2(lin(m.list - 0.1, m.list + 0.5, t));
  const h = 1.75 * k;
  contact(ctx, x - 20, y + 4, 0.7 * k, '#141b3c', 0.7, 0.2);
  put(ctx, x, y, h / 1000, (c) => {
    const shiver = storm * 5 * Math.sin(t * 31);
    const bow = 0.2 * storm + 0.16 * down * (1 - rests) - 0.03 * rests;
    const hip = [0, -502];
    const swing = ([px, py]) => { const [ax, ay] = [px - hip[0], py - hip[1]]; return [hip[0] + ax * Math.cos(bow) - ay * Math.sin(bow), hip[1] + ax * Math.sin(bow) + ay * Math.cos(bow)]; };
    // the palms: first a shield in front of the head, then on the sash, down with it, and at last they hang
    const handle = [250, mix(-905, -520, down)];
    const palm = (dx, dy) => { const shield = [196 + dx + shiver, -858 + dy]; const at = [mix(shield[0], handle[0], pushes), mix(shield[1], handle[1] + dy * 0.2, pushes)]; const hang = [30 + dx, -470]; return [mix(at[0], hang[0], rests), mix(at[1], hang[1], rests)]; };
    const look = WHO.you.look;
    // the hood tears at your neck like a flag
    const flag = Array.from({ length: 8 }, (_, i) => { const u = i / 7; const hang = 1 - storm; return [-52 - 260 * u * storm - 34 * u * hang, -806 + 40 * Math.sin(t * 19 - u * 5) * u * storm - 14 * storm + 118 * u * hang]; }).map(swing);
    arm(c, look, swing([14, -764]), palm(-14, 34), { far: true, bend: 1, rim: 1, lit: 0.5 });
    form(c, limb(flag, [44, 52, 50, 44, 40, 32, 24, 12], 40), look.coat[0], sh(0, -870, 0, -790, look.coat[1], 0.7), sh(0, -730, 0, -800, look.coat[2], 0.6));
    personS(c, 0, 0, 1000, { ...WHO.you, t, ph: walks * 0.62 + 0.02, amp: Math.sin(Math.PI * walks) * 0.8, bow, wind: storm, nod: -0.24 * storm + 0.05 * rests, turn: 1, arms: 'none', l: 0.1, r: 1, shade: 0.9, front: 1 });
    arm(c, look, swing([-10, -762]), palm(0, 0), { bend: 1, rim: 1, lit: 0.9 });
  });
}
/** Everything outside: sky, roofs, the two of them */
function street(ctx, t, m) {
  ctx.drawImage(sky(), 900, -60, 1120, 1200);
  halo(ctx, 1810, 60, 420, '#fffdf0', 0.7, { grain: 0.2 });
  form(ctx, [[1100, 1100], [1100, 800], [1240, 720], [1330, 790], [1330, 740], [1360, 740], [1360, 810], [1520, 830], [1650, 740], [1790, 830], [1960, 790], [1960, 1100]], '#6b7fb8', sh(1500, 1090, 1500, 800, '#3d4a86', 0.6));
  const back = q4(lin(m.missing - 0.04, m.missing + 0.2, t));
  const [ga, ua] = crow(t, 0.1);
  const [gb, ub] = crow(t, 0.72);
  ctx.save();
  rooster(ctx, 1790 + 14 * osc(t, 1, 0, 2), 300, 0.72, t, { gape: gb, stretch: ub });
  form(ctx, box(1500, -80, 500, H + 160), null, sh(1960, 1080, 1500, 500, '#7f93cc', 0.55));
  ctx.restore();
  rooster(ctx, 1408 + 186 * back - 18 * ua, 500, 0.92, t, { gape: ga, stretch: ua });
}
/** curtains: 0 = without the front one, a way draws it. words: 0 = without the type */
export function windowRoom(ctx, t, s, { front = 1, crowd = 1 } = {}) {
  const m = times(s);
  const cam = view(t, m);
  const { face } = cam;
  const storm = stormAt(t, m);
  const down = sashAt(t, m);
  street(ctx, t, m, crowd);
  // the room: back wall, ceiling, boards that run to the window
  const top = 2.95;
  face(ctx, [[-6, 0, BACK], [WALL, 0, BACK], [WALL, top, BACK], [-6, top, BACK]], '#5d6f9f', cam.sh([WALL, 1.6, BACK], [-1.4, 1.7, BACK], '#c3d0ef', 0.7), cam.sh([-3.8, 1, BACK], [-0.8, 1.2, BACK], '#27315f', 0.85));
  face(ctx, [[-6, top, BACK], [WALL, top, BACK], [WALL, top, 2.5], [-6, top, 2.5]], '#46557f', cam.sh([WALL, top, -1], [-2, top, -1], '#8fa2d0', 0.5));
  face(ctx, [[-6, 0, BACK], [WALL, 0, BACK], [WALL, 0, 3], [-6, 0, 3]], '#4c5a88', cam.sh([WALL, 0, -1.4], [-1.6, 0, -1], '#a9b9e2', 0.6), cam.sh([-3.6, 0, 1.4], [-0.6, 0, -0.6], '#1c2450', 0.85));
  for (let z = BACK; z < 2.4; z += 0.27) face(ctx, [[-6, 0.002, z], [WALL, 0.002, z], [WALL, 0.002, z + 0.014], [-6, 0.002, z + 0.014]], 'rgba(20,27,66,0.5)');
  face(ctx, [[-6, 0, BACK + 0.01], [WALL, 0, BACK + 0.01], [WALL, 0.14, BACK + 0.01], [-6, 0.14, BACK + 0.01]], '#8797c4', cam.sh([-2.4, 0, BACK], [WALL, 0, BACK], '#36427a', 0.7));
  // a picture that hangs askew in the wind
  const [px, py, pk] = cam.put([-2.75, 1.42, BACK + 0.02]);
  put(ctx, px, py, pk, (c) => { form(c, box(-0.34, 0, 0.68, 0.5), '#27315f'); form(c, box(-0.29, 0.05, 0.58, 0.4), '#8fa0cf', sh(0.3, 0, -0.1, 0.4, '#dbe4fa', 0.8)); form(c, [[-0.29, 0.45], [-0.1, 0.22], [0.04, 0.34], [0.16, 0.2], [0.29, 0.45]], '#4c5a90'); }, 0.2 * storm * Math.sin(t * 9) + 0.05 * (1 - storm));
  // sun through the window: a patch with the cross in it, their necks darken it as they move
  const fall = 0.98;
  const sun = (Y, Z) => [WALL - Y * fall, 0.004, Z + 0.1 * Y];
  const bars = [[SILL, mix(1.62, SILL + 0.02, down * 0.97)], [1.68, LINTEL]];
  for (const [low, high] of [[SILL, 1.6], [1.68, LINTEL]]) for (const [z0, z1] of [[NEAR - 0.05, -0.8], [-0.88, FAR]]) face(ctx, [sun(low, z0), sun(high, z0), sun(high, z1), sun(low, z1)], 'rgba(240,246,255,0.62)');
  if (bars[0][1] < 0) return;
  const dark = 0.24 + 0.12 * crow(t, 0.1)[1];
  face(ctx, [sun(1.0, -0.2), sun(1.75, -0.35 - dark), sun(1.55, -1.1), sun(0.86, -1.0)], 'rgba(50,62,120,0.5)');
  if (storm > 0.02) curtain(ctx, cam, t, m, FAR - 0.02, FAR - 0.3, 2.2, REAR, 1.6); else curtain(ctx, cam, t, m, FAR - 0.02, FAR - 0.34, 2.2, REAR, 2.1);
  // inner face of the wall with its opening, the reveal, the sash and its pane
  const wallTone = '#7788b8';
  const inner = (y0, y1, z0, z1) => face(ctx, [[WALL, y0, z0], [WALL, y1, z0], [WALL, y1, z1], [WALL, y0, z1]], wallTone, cam.sh([WALL, y0, z1], [WALL, y1, z0], '#46548a', 0.6));
  inner(0, SILL, NEAR, BACK);
  inner(LINTEL, top, NEAR, BACK);
  inner(SILL, LINTEL, FAR, BACK);
  face(ctx, [[WALL, SILL, FAR], [OUT, SILL, FAR], [OUT, LINTEL, FAR], [WALL, LINTEL, FAR]], '#e6ecfa', cam.sh([WALL, SILL, FAR], [OUT, 1.8, FAR], '#8fa0cf', 0.6));
  face(ctx, [[WALL - 0.1, SILL, NEAR], [OUT + 0.06, SILL, NEAR], [OUT + 0.06, SILL, FAR], [WALL - 0.1, SILL, FAR]], '#f4f6fc');
  const pane = (y0, y1, x) => {
    face(ctx, [[x, y0, NEAR], [x, y1, NEAR], [x, y1, FAR], [x, y0, FAR]], 'rgba(214,232,255,0.42)', cam.sh([x, y1, NEAR], [x, y0, FAR], '#ffffff', 0.5));
    for (const y of [y0, y1 - 0.07]) face(ctx, [[x, y, NEAR], [x, y + 0.07, NEAR], [x, y + 0.07, FAR], [x, y, FAR]], '#3a4780');
    face(ctx, [[x, y0, (NEAR + FAR) / 2], [x, y1, (NEAR + FAR) / 2], [x, y1, (NEAR + FAR) / 2 - 0.05], [x, y0, (NEAR + FAR) / 2 - 0.05]], '#3a4780');
    const [a, b] = [cam.put([x - 0.025, y1, NEAR]), cam.put([x + 0.03, y0, NEAR])]; // its frame where the saw went through
    form(ctx, box(a[0], a[1], b[0] - a[0], b[1] - a[1]), '#27315f', sh(b[0], 0, a[0], 0, '#dfe8ff', 0.6));
  };
  pane(1.64, LINTEL, OUT - 0.07);
  pane(mix(1.6, SILL, down), mix(2.36, 1.68, down), WALL + 0.07);
  // the cut through the wall itself, towards us
  for (const [y0, y1] of [[-0.4, SILL], [LINTEL, 3.6]]) {
    const [a, b] = [cam.put([WALL, y1, NEAR]), cam.put([OUT, y0, NEAR])];
    form(ctx, box(a[0], a[1], b[0] - a[0], b[1] - a[1]), '#1b2350', sh(b[0], 0, a[0], 0, '#4c5a94', 0.55));
  }
  const [fx, fy] = cam.put([-6, 0, 0]);
  if (fx > 5000) form(ctx, box(0, fy, W, 4), '#fff');
  you(ctx, cam, t, m);
  if (front) curtain(ctx, cam, t, m, NEAR + 0.32, NEAR - 0.02, 0, FRONT, storm > 0.02 ? 2.05 : 2.05);
  scraps(ctx, t, m);
  // when it shuts, a short jolt of air
  const jolt = t - m.missing - 0.2;
  if (jolt > 0 && jolt < 0.24) { const [x, y] = cam.put([WALL, SILL, NEAR]); ctx.save(); ctx.globalAlpha *= 1 - jolt / 0.24; for (const a of [2.6, 3.1, 3.6]) { const r = 40 + 420 * jolt; form(ctx, limb([[x + r * Math.cos(a), y + r * Math.sin(a)], [x + r * 1.5 * Math.cos(a), y + r * 1.5 * Math.sin(a)]], [7, 4], 6), '#ffffff'); } ctx.restore(); }
  // the back of your armchair, close to us and cut off
  form(ctx, (q) => blob(q, [[-120, 1200, 1], [-120, 800], [20, 726], [220, 742], [318, 850], [350, 1200, 1]], { k: 0.42 }), '#1d2553', sh(350, 780, 200, 900, '#8fa2d8', 0.6));
  gloom(ctx, 1180, 480, { near: 560, far: 1500, a: 0.5, tone: '#2f3a74' });
  const u = xo(lin(m.missing + 0.3, m.missing + 0.62, t));
  const v = xo(lin(m.list - 0.08, m.list + 0.24, t));
  type(ctx, 'NOT ON', 96, 290 - 24 * (1 - u), { size: 168, color: '#f6f8ff', a: u });
  type(ctx, 'THIS LIST', 96, 456 - 24 * (1 - v), { size: 168, color: '#f6f8ff', a: v });
}

/** The last grey smoke over the pots spreads into a cloth, the cloth flies past us, and it is the curtain at your window */
export const smokeToCurtain = way(0.35, 1.2, (ctx, u, { t, s, next }) => {
  const e = q4(lin(0, 0.52, u));
  const f = q4(lin(0.4, 1, u));
  if (f < 0.02) {
    const at = sevenSmoke(t, s);
    placed(ctx, (c) => sevenPots(c, t, s), grow(1, 1.35, e), at, at);
  } else ctx.drawImage(page(1, (c) => windowRoom(c, t, next)), 0, 0);
  // the cloth: a circle of smoke that grows until it is everywhere, then its left edge flies away to the right
  const [sx, sy] = sevenSmoke(t, s);
  const wave = (n, a) => a * Math.sin(n * 0.9 + t * 13);
  const r = grow(70, 1750, e);
  let cloth;
  if (f <= 0) cloth = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 6.2832; return [sx + r * Math.cos(a) * (1 + 0.05 * Math.sin(a * 5 + t * 9)), sy + r * 0.9 * Math.sin(a) * (1 + 0.05 * Math.sin(a * 4 - t * 7))]; });
  else { const edge = mix(-260, 2300, f); cloth = [...Array.from({ length: 14 }, (_, n) => [edge + wave(n, 90) + 260 * Math.sin((n / 13) * 3.1), -80 + (n / 13) * (H + 160)]), [W + 700, H + 80], [W + 700, -80]]; }
  ctx.save();
  ctx.globalAlpha *= Math.min(1, e * 5);
  form(ctx, cloth, '#a9b7e0', sh(sx - r, 0, sx, 0, '#e7ecfa', 0.6));
  inside(ctx, cloth, (c) => { // its folds
    for (let i = 0; i < 12; i++) {
      const x = -300 + i * 220 + 2400 * f;
      const own = Array.from({ length: 9 }, (_, n) => [x + 90 * Math.sin(n * 0.8 + t * 12 + i), -100 + n * 165]);
      form(c, limb(own, Array.from({ length: 9 }, (_, n) => 26 + 14 * Math.sin(n + i)), 40), i % 2 ? 'rgba(122,139,194,0.75)' : 'rgba(231,236,250,0.8)');
    }
  });
  ctx.restore();
  if (f < 0) through(ctx, ALL, page(2, () => {}));
});
export { ramp };
