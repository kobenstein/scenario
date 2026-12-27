// Place 20 on the green felt, rows 2.01 to 2.03: one ride of one camera. The die rolls in, turns out to be a virus, comes over to our side, a program writes one out of four letters,
// hundreds lie there dull, sixteen of them work, and then they all sit round your chair and wait.
import {
  at, bk, clamp, form, glide, H, halo, lin, limb, memo, mix, orb, osc, personF, prng, q4, ring, s2, sh, type, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { LINE, WHO } from './look.mjs';
import { ALL, arm, contact, eye, hull, litPlate, turnBy } from './s2a_parts.mjs';
import { CORNERS, die, dullDie, EDGES, height, LIES, ONE, roll, shadowOf, times, turn } from './s2a_die.mjs';

const FELT = [[0, '#020b0c'], [0.3, '#062021'], [0.62, '#0f473f'], [0.85, '#1f6f58'], [1, '#4f9a6c']];
/** Where things happen on the felt, in radii of the die */
const X = 3.2; // the column in which everything happens
const LINE_Z = 2.5; // the chalk line between their side and ours
const DOG = [X, 5.2]; // where it sits down next to your hand
const LETTERS = [X, 4.4, -9]; // where the letters fold up
const YOU = [X, -56];

const cells = memo('2a cells on the felt', () => {
  const random = prng(2016);
  const all = [];
  for (let row = 0; row < 12; row++) {
    for (let column = 0; column < 24; column++) {
      const [a, b, c] = [random(), random(), random()];
      all.push({ x: X - 27 + column * 2.36 + (row % 2) * 1.1 + a * 0.9, z: -38 + row * 2.15 + b * 0.8, kind: Math.floor(c * 8), order: a + b });
    }
  }
  return all;
});
/** Fifteen of them work, and the one made of letters. They lie well apart all over the field */
const WORK = [[2, 1], [5, 4], [4, 8], [8, 2], [9, 6], [7, 10], [11, 9], [12, 4], [14, 1], [15, 7], [17, 10], [18, 3], [20, 6], [21, 9], [16, 5]].map(([column, row]) => row * 24 + column);
const slotInRows = (i) => [X - 9.1 + (i % 8) * 2.6, i < 8 ? -12 : -9.3];
/** Round your chair, open towards us */
const slotRound = (i) => {
  const angle = (((20 + (i % 8) * 15) * Math.PI) / 180) * (i < 8 ? -1 : 1);
  return [YOU[0] + 10.6 * Math.sin(angle), YOU[1] + 10.2 * Math.cos(angle)];
};

/** On which word what happens */
const when = (s) => ({
  cut: s.a, still: s.w('twenty') + 0.05, virus: s.w('virus') - 0.04, over: s.w('on our side') - 0.08, sits: s.w('side') + 0.32,
  writes: s.r('2.02') - 0.32, folds: s.w('whole viruses') + 0.05, solid: s.w('scratch') + 0.1, drops: s.w('scratch') + 0.62, sixteen: s.w('sixteen'), worked: s.w('worked'),
  up: s.r('2.03') - 0.42, sit: s.w('sit up'), rest: s.w('the rest'),
});

function camera(t, w) {
  const keys = [
    [w.cut, [0, 0.9, 0, 960, 400, Math.log(210), 58]],
    [w.still, [2.9, 0.9, 0, 960, 420, Math.log(226), 58]],
    [w.virus, [X, 0.9, 0.1, 960, 490, Math.log(236), 57]],
    [w.sits, [X + 0.7, 0.9, 4.4, 930, 560, Math.log(168), 56]],
    [w.writes + 0.95, [X, 1.6, -1.4, 960, 560, Math.log(146), 57]],
    [w.folds + 0.55, [X, 4.4, -9, 960, 520, Math.log(158), 57]],
    [w.drops - 0.05, [X, 4, -9.2, 960, 520, Math.log(150), 57]],
    [w.sixteen + 0.42, [X, 0, -15, 960, 520, Math.log(41), 58]],
    [w.up, [X, 0, -15.6, 960, 526, Math.log(42.5), 57]],
    [w.sit + 0.12, [X, 0, YOU[1], 960, 716, Math.log(75), 21]],
    [w.rest + 1.2, [X, 0, YOU[1], 960, 724, Math.log(79), 20]],
  ];
  const [ax, ay, az, px, py, k, up] = glide(t, keys);
  return eye({ at: [ax, ay, az], px: [px, py], k: Math.exp(k), up, far: 62 });
}

const feltPlate = () => litPlate('felt', 3300, 2400, [1650, 1200], 720, FELT, { flat: 0.8, low: 0, high: 1, power: 1.7, grain: 0.34, seed: 21 });

/** Fibres and crumbs of chalk, so that one sees the ground move */
const fluff = memo('2a fluff', () => {
  const random = prng(77);
  return Array.from({ length: 460 }, () => ({ x: X - 9 + random() * 18, z: -14 + random() * 23, a: random() * 3.1, long: 0.08 + random() * 0.14, light: random() }));
});

function ground(ctx, cam, t, w) {
  const lift = lin(56, 12, cam.up);
  const along = mix(mix(mix(0.9, 3.4, s2(lin(w.virus, w.sits, t))), -15, s2(lin(w.writes, w.sixteen, t))), YOU[1], s2(lin(w.up, w.sit, t)));
  const [px, py] = cam.see([mix(1.4, X + 0.6, s2(lin(w.cut, w.virus, t))), 0, along]);
  form(ctx, ALL, FELT[0][1]);
  ctx.drawImage(feltPlate(), px - 1650 - 200 * lift, py - 1200 * (1 - 0.4 * lift) - 60, 3300 + 400 * lift, 2400 * (1 - 0.4 * lift));
  if (cam.k > 60 && cam.up > 40) {
    ctx.save();
    ctx.lineCap = 'round';
    for (const { x, z, a, long, light } of fluff) {
      const [ax, ay, k] = cam.see([x, 0, z]);
      if (ax < -40 || ax > W + 40 || ay < -40 || ay > H + 40) continue;
      const [bx, by] = cam.see([x + Math.cos(a) * long, 0, z + Math.sin(a) * long]);
      ctx.globalAlpha = (light > 0.5 ? 0.3 : 0.5) * lin(60, 110, cam.k);
      ctx.strokeStyle = light > 0.5 ? '#8ccfa0' : '#031414';
      ctx.lineWidth = 0.022 * k;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }
    ctx.restore();
  }
  // the chalk line, drawn by hand, twice
  const chalk = (shift, wide, a) => {
    const points = Array.from({ length: 200 }, (_, i) => cam.see([X - 26 + i * 0.27, 0, LINE_Z + shift + 0.05 * Math.sin(i * 0.31) + 0.018 * Math.sin(i * 1.27 + 40 * shift)]));
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.strokeStyle = '#dfe9cf';
    ctx.lineWidth = wide * cam.k;
    ctx.lineCap = 'round';
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.restore();
  };
  if (cam.k > 60 && cam.up > 40) {
    chalk(0, 0.075, 0.6 * lin(60, 100, cam.k));
    chalk(0.05, 0.03, 0.8 * lin(60, 100, cam.k));
    chalk(-0.045, 0.02, 0.4 * lin(60, 100, cam.k));
  }
}

/** Ico letters: every edge carries three of them, in the order in which the chain folds up */
const BASES = ['A', 'C', 'G', 'T'];
const places = memo('2a letters on edges', () => {
  // walk along the edges as long as there is one left, so that neighbours in the chain stay neighbours
  const left = EDGES.map(([a, b]) => [a, b]);
  const path = [];
  let here = 0;
  while (left.length) {
    let next = left.findIndex(([a, b]) => a === here || b === here);
    if (next < 0) next = 0;
    let [a, b] = left.splice(next, 1)[0];
    if (b === here) [a, b] = [b, a];
    path.push([a, b]);
    here = b;
  }
  const random = prng(419);
  return path.flatMap(([a, b]) => [0.28, 0.72].map((u) => ({ at: CORNERS[a].map((v, k) => mix(v, CORNERS[b][k], u)), sign: BASES[Math.floor(random() * 4)] })));
});
const TINTS = { A: '#dffaff', C: '#8fe9ff', G: '#bff3e2', T: '#74d3f2' };
/** The chain before it folds: out of the upper edge of the die, up over the felt, with two kinks */
const bends = memo('2a chain', () => {
  const points = Array.from({ length: 241 }, (_, i) => glide(i / 240, [
    [0, [DOG[0], 1.9, DOG[1] - 0.6]], [0.14, [X - 0.3, 2.2, 2.6]], [0.34, [X - 3.6, 2.4, 0]], [0.56, [X + 3.6, 2.8, -2.4]], [0.76, [X - 3.4, 3.4, -5.2]], [0.92, [X + 2, 4, -7.6]], [1, [X, 4.4, -9]],
  ]));
  const far = [0];
  points.slice(1).forEach((p, i) => far.push(far[i] + Math.hypot(p[0] - points[i][0], p[2] - points[i][2])));
  return points.map((p, i) => [far[i] / far.at(-1), p]);
});
/** The same bends at even steps, so the letters keep their distance */
const chain = (share) => {
  const u = clamp(share);
  const i = Math.max(1, bends.findIndex(([far]) => far >= u));
  const [[a, from], [b, to]] = [bends[i - 1], bends[i]];
  return from.map((v, k) => mix(v, to[k], (u - a) / (b - a || 1)));
};

function letters(ctx, cam, t, w) {
  const gone = lin(w.solid + 0.1, w.solid + 0.5, t);
  if (t < w.writes || gone >= 1) return;
  const tip = lin(w.writes, w.folds + 0.12, t);
  const spin = times(turn([0, 1, 0], (t - w.folds) * 1.5), turn([1, 0, 0.3], 0.5));
  const size = 1.95;
  const list = places.map(({ at: [a, b, c], sign }, i) => {
    const u = 1 - i / (places.length - 1); // the first letters are the ones that are farthest up
    if (tip * 1.02 < 1 - u + 0.0) return null;
    const born = s2(lin(0, 0.05, tip * 1.02 - (1 - u)));
    const start = chain(1 - u);
    start[1] += 0.12 * Math.sin(t * 3 + i * 0.5);
    const fold = q4(lin(w.folds + 0.3 * (1 - i / places.length), w.folds + 0.62 + 0.3 * (1 - i / places.length), t));
    const [ra, rb, rc] = spin.map((row) => row[0] * a + row[1] * b + row[2] * c);
    const goal = [LETTERS[0] + ra * size, LETTERS[1] + rb * size, LETTERS[2] + rc * size];
    const [x, y, k, depth] = cam.see(start.map((v, axis) => mix(v, goal[axis], fold)));
    return { x, y, k, depth, sign, born, back: fold > 0.5 && rc * cam.cos + rb * cam.sin < 0 };
  }).filter(Boolean).sort((a, b) => a.depth - b.depth);
  // while they fold up, thin threads of light show the edges they sit on
  const edges = s2(lin(w.folds + 0.45, w.folds + 0.95, t)) * (1 - gone);
  if (edges > 0) {
    const corners = CORNERS.map(([a, b, c]) => spin.map((row) => row[0] * a + row[1] * b + row[2] * c)).map(([a, b, c]) => cam.see([LETTERS[0] + a * size, LETTERS[1] + b * size, LETTERS[2] + c * size]));
    ctx.save();
    ctx.lineCap = 'round';
    for (const [a, b] of EDGES) {
      const near = lin(-1.6, 1.6, (corners[a][3] + corners[b][3]) / 2 - cam.see(LETTERS)[3]);
      ctx.globalAlpha = edges * mix(0.14, 0.75, near);
      ctx.strokeStyle = LINE.light;
      ctx.lineWidth = mix(1.5, 3.5, near);
      ctx.beginPath();
      ctx.moveTo(corners[a][0], corners[a][1]);
      ctx.lineTo(corners[b][0], corners[b][1]);
      ctx.stroke();
    }
    ctx.restore();
  }
  for (const { x, y, k, sign, born, back } of list) {
    type(ctx, sign, x, y + 0.2 * k, { size: 0.6 * k * born * (1 - 0.7 * gone), align: 'center', color: back ? '#2b8ba6' : TINTS[sign], a: (back ? 0.7 : 1) * (1 - gone) });
  }
  // the line that writes them runs ahead and goes out when the last letter stands
  const reach = Array.from({ length: 40 }, (_, i) => cam.see(chain(clamp(tip - 0.2 + (i / 39) * 0.2))));
  line(ctx, reach, { t, w: 5, a: s2(lin(w.writes, w.writes + 0.15, t)) * (1 - s2(lin(w.folds + 0.1, w.folds + 0.4, t))) });
  halo(ctx, ...cam.see(LETTERS).slice(0, 2), 3.6 * cam.k, LINE.base, 0.3 * s2(lin(w.folds, w.solid, t)) * (1 - gone), { grain: 0.15 });
}

/** Where the first die is and how it has turned */
function firstDie(t, w) {
  const u = lin(w.cut, w.still, t);
  const rest = X * (1 - u) ** 2.1;
  const tumble = times(roll([1, 0], -rest / 0.88), turn([0, 1, 0], -1.6 * rest / X));
  const spikes = t < w.virus ? 0 : clamp(bk(lin(w.virus, w.virus + 0.4, t), 2.4), 0, 1.3);
  const over = s2(lin(w.over, w.sits, t)) * 0.55 + xo(lin(w.over + 0.1, w.sits + 0.1, t)) * 0.45;
  const back = DOG[1] * (1 - over);
  const cuddle = 0.1 * ring(t - w.sits, 2.1, 3.2);
  const way = times(roll([0, 1], -back / 1.15 * 1.27), times(turn([0, 0, 1], cuddle), tumble));
  const hop = 0.5 * Math.abs(Math.sin(u * 9.5)) * (1 - u) ** 1.6;
  return { x: X - rest + 0.55 * cuddle, z: DOG[1] * over, way, spikes, y: height(way) * (1 + 0.29 * spikes) + hop };
}

/** One of the sixteen: where it is, how it has turned, how far its light is on */
function worker(i, t, w) {
  const turnedOn = w.sixteen + 0.02 + (i / 16) * 0.62;
  const field = i ? cells[WORK[i - 1]] : { x: LETTERS[0], z: -9.2, kind: 0 };
  const [rx, rz] = slotInRows((i * 5) % 16);
  const [hx, hz] = slotRound((i * 5) % 16);
  const first = q4(lin(turnedOn + 0.1, turnedOn + 0.8, t));
  const second = s2(lin(w.up - 0.12 + 0.012 * i, w.sit + 0.25 + 0.03 * (i % 5), t));
  const place = [mix(mix(field.x, rx, first), hx, second), mix(mix(field.z, rz, first), hz, second)];
  const legs = [[rx - field.x, rz - field.z, first], [hx - rx, hz - rz, second]];
  const eager = t > w.sit + 0.4 ? 0.09 * osc(t, 1, i * 1.3, 3.1) : 0;
  let way = times(turn([0, 0, 1], eager), turn([0, 1, 0], i * 0.8));
  for (const [dx, dz, u] of [...legs].reverse()) {
    const long = Math.hypot(dx, dz) || 1;
    way = times(roll([dx / long, dz / long], (-long * (1 - u)) / 1.1), way);
  }
  return { x: place[0], z: place[1], way, on: s2(lin(turnedOn, turnedOn + 0.2, t)), kind: field.kind };
}

/** The shadow that the lamp throws from a die onto the felt */
function shadow(ctx, cam, { x, y, z }, r, options, strength = 1) {
  if (strength <= 0) return;
  const outline = hull(shadowOf([x, y, z], r, options).map((p) => cam.see(p).slice(0, 2)));
  const [mx, my] = outline.reduce(([a, b], [c, d]) => [a + c / outline.length, b + d / outline.length], [0, 0]);
  for (const [grow, a] of [[1.12, 0.3], [1, 0.62]]) {
    ctx.save();
    ctx.globalAlpha *= a * strength;
    form(ctx, outline.map(([px, py]) => [mx + (px - mx) * grow, my + (py - my) * grow]), '#021011');
    ctx.restore();
  }
}
function onFelt(ctx, cam, { x, y, z }, r, options) {
  const [px, py, k] = cam.see([x, y, z]);
  die(ctx, px, py, r * k, { up: cam.up, ...options });
}

/** A stool with a back, its seat and rungs in the picture's own measure: 1 = height of a sitting body from foot to seat */
function chair(ctx, cam, front) {
  const [x, z] = YOU;
  const wood = ['#5a3a2a', '#d99a5c', '#1f1418'];
  const bar = (a, b, r) => {
    const [p, q] = [cam.see(a), cam.see(b)];
    const wide = r * p[2];
    const outline = limb([p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], q].map(([u, v]) => [u, v]), [wide, wide, wide], 10);
    const flat = Math.abs(p[0] - q[0]) > Math.abs(p[1] - q[1]);
    form(ctx, outline, wood[0], flat ? sh(0, p[1] - wide, 0, p[1] + wide * 0.3, wood[1], 0.9) : sh(p[0] - wide, 0, p[0] + wide * 0.4, 0, wood[1], 0.9), flat ? sh(0, p[1] + wide, 0, p[1], wood[2], 0.8) : sh(p[0] + wide, 0, p[0], 0, wood[2], 0.8));
  };
  if (!front) {
    for (const side of [-1, 1]) {
      bar([x + side * 1.3, 0, z - 1.2], [x + side * 1.18, 6, z - 1.3], 0.13);
    }
    for (const high of [4.1, 4.9, 5.7]) bar([x - 1.2, high, z - 1.3], [x + 1.2, high, z - 1.3], 0.15);
    const seat = [[-1.45, -1.2], [1.45, -1.2], [1.62, 1], [-1.62, 1]].map(([a, b]) => cam.see([x + a, 2.95, z + b]).slice(0, 2));
    form(ctx, seat, '#7a4d33', sh(seat[0][0], 0, seat[1][0], 0, '#e8b06d', 0.6));
    const lip = [[-1.62, 2.95], [1.62, 2.95], [1.62, 2.65], [-1.62, 2.65]].map(([a, b]) => cam.see([x + a, b, z + 1]).slice(0, 2));
    form(ctx, lip, wood[0], sh(0, lip[0][1], 0, lip[2][1] + 10, wood[1], 0.5));
    for (const side of [-1, 1]) bar([x + side * 1.4, 2.7, z + 0.9], [x + side * 1.62, 0, z + 1.1], 0.14);
    bar([x - 1.5, 1.05, z + 1], [x + 1.5, 1.05, z + 1], 0.12);
  }
}

/** You, on the edge of the chair, feet off the ground. up 0..1 = how straight you sit */
function seated(ctx, cam, t, w) {
  const [x, z] = YOU;
  const straight = t < w.sit ? 0 : bk(lin(w.sit, w.sit + 0.34, t), 2.2);
  const [px, py, k] = cam.see([x, 1.16, z + 1.05]);
  const tall = 7 * k * (0.945 + 0.055 * straight);
  const { look, hair } = WHO.you;
  const shape = [[-2.6, 1.4], [2.6, 1.4], [4.9, -2.6], [-0.2, -3.4]].map(([a, b]) => cam.see([x + a, 0, z + b]).slice(0, 2));
  form(ctx, shape, '#021011bb'.slice(0, 7), null);
  chair(ctx, cam, false);
  personF(ctx, px, py, tall, { t, look, hair, sit: 1, arms: 'none', nod: mix(-0.5, 0.05, clamp(straight)) + osc(t, 0.05), turn: 0.35 * osc(t, 1, 3, 1.4) * lin(w.sit + 0.5, w.sit + 1, t), l: 1, r: 0.45, shade: 0.5 });
  ctx.save();
  ctx.translate(px, py + 0.212 * tall);
  ctx.scale(tall / 1000, tall / 1000);
  for (const side of [-1, 1]) arm(ctx, look, [side * 98, -768], [side * 168, -494], { bend: -side, rim: -1, turn: Math.PI / 2, thumb: side, lit: side < 0 ? 1 : 0.3 });
  ctx.restore();
}

/** The lamp over the table: seen only when the camera comes down */
function lampAbove(ctx, cam, t) {
  const seen = lin(40, 16, cam.up);
  if (seen <= 0) return;
  const [x, y] = [cam.see([YOU[0], 0, YOU[1]])[0] + 20, mix(-420, 64, s2(seen))];
  halo(ctx, x, y + 40, 1050, '#ffc88a', 0.3 * seen, { grain: 0 });
  form(ctx, [[x - 360, y + 26], [x + 360, y + 26], [x + 1050, 1100], [x - 1050, 1100]], null, (c) => {
    c.globalCompositeOperation = 'screen';
    const beam = c.createLinearGradient(0, y, 0, 900);
    beam.addColorStop(0, `rgba(255,200,130,${0.2 * seen})`);
    beam.addColorStop(1, 'rgba(255,200,130,0)');
    c.fillStyle = beam;
    c.fillRect(0, 0, W, H);
  });
  form(ctx, (c) => {
    c.moveTo(x - 470, y + 30);
    c.bezierCurveTo(x - 380, y - 170, x - 160, y - 230, x, y - 230);
    c.bezierCurveTo(x + 160, y - 230, x + 380, y - 170, x + 470, y + 30);
    c.ellipse(x, y + 30, 470, 44, 0, 0, Math.PI);
  }, '#0d4038', sh(x - 500, y - 100, x - 120, y - 20, '#58b28c', 0.55), sh(x + 480, y, x + 120, y - 30, '#041a1b', 0.9));
  form(ctx, (c) => c.ellipse(x, y + 30, 448, 34, 0, 0, 7), '#ffd9a0', orb(x, y + 30, 330, '#fff6dd', 0.9));
}

/** 16 WORKED, chalked on the felt */
function sixteenWorked(ctx, cam, t, w) {
  const list = [['16', w.sixteen + 0.04], ['WORKED', w.worked - 0.02]];
  const size = 4.4;
  const widths = list.map(([text]) => widthOf(ctx, text, { size, sp: 0.06 }));
  let x = X - (widths[0] + widths[1] + 1.1) / 2;
  list.forEach(([text, start], i) => {
    const u = xo(lin(start, start + 0.4, t));
    if (u > 0 && cam.up > 30) {
      const [px, py, k] = cam.see([x, 0, -4.7]);
      ctx.save();
      ctx.transform(1, 0, 0, cam.sin * 1.06, px, py);
      ctx.beginPath();
      ctx.rect(-0.4 * k, -4 * k, (widths[i] + 0.9) * k, 5.2 * k);
      ctx.clip();
      type(ctx, text, 0, (1 - u) * 4.4 * k, { size: size * k, sp: 0.06 * k, color: i ? '#f3efe2' : '#ffe79a' });
      ctx.restore();
    }
    x += widths[i] + 1.1;
  });
}

/** Your hand on the felt: a finger scratches the die as if it were a dog */
function yourHand(ctx, cam, t, w) {
  const come = xo(lin(w.over - 0.25, w.sits + 0.1, t));
  if (come <= 0 || cam.k < 70) return;
  const [x, y, k] = cam.see([DOG[0] + 3.55, 0, DOG[1] + 0.35 + (1 - come) * 3.4]);
  const size = 3.6 * k;
  if (y > H + size) return;
  const pet = s2(lin(w.sits - 0.05, w.sits + 0.25, t)) * (0.5 + 0.5 * Math.sin((t - w.sits) * 13));
  const options = { look: WHO.you.look, pose: mixPose(POSE.relaxed, POSE.flat, 0.35 + 0.2 * pet), yaw: 188, pitch: 16, roll: -34 - 5 * pet, t, l: 1, r: 0.25, elbow: [x + 2.2 * k, y + 6 * k] };
  contact(ctx, x + 0.3 * k, y + 0.1 * k, 2.2 * k, '#021011', 0.75, 0.8);
  hand(ctx, x, y, size, options);
}

/** Rows 2.01 to 2.03, the whole ride */
export function feltRide(ctx, t, s) {
  const w = when(s);
  const cam = camera(t, w);
  ground(ctx, cam, t, w);
  const wide = lin(90, 60, cam.k) + lin(50, 30, cam.up);
  const inField = (cell) => {
    const [x, y, k] = cam.see([cell.x, 0.85, cell.z]);
    return x > -200 && x < W + 200 && y > -200 && y < H + 200 && k < 260 ? [x, y, k] : null;
  };
  const workers = Array.from({ length: 16 }, (_, i) => worker(i, t, w));
  if (t > w.writes - 0.5 && (wide > 0 || cam.see([X, 0, -13])[1] > -200)) {
    cells.forEach((cell, i) => {
      const place = !WORK.includes(i) && inField(cell);
      if (place) ctx.drawImage(dullDie(cell.kind), place[0] - 1.5 * place[2], place[1] - 1.5 * place[2], 3.4 * place[2], 3 * place[2]);
    });
  }
  sixteenWorked(ctx, cam, t, w);

  if (cam.see([DOG[0], 0, DOG[1]])[1] < H + 500) {
    const first = firstDie(t, w);
    shadow(ctx, cam, first, 1, { turn: first.way, spikes: first.spikes });
    onFelt(ctx, cam, first, 1, { turn: first.way, spikes: first.spikes, kind: 'ivory' });
    yourHand(ctx, cam, t, w);
  }
  letters(ctx, cam, t, w);

  if (t > w.solid - 0.1) {
    const grown = s2(lin(w.solid - 0.05, w.solid + 0.45, t));
    const fall = lin(w.drops, w.drops + 0.42, t) ** 2;
    const lampOn = s2(lin(w.up + 0.2, w.sit, t));
    const list = workers.map(({ x, z, way, on, kind }, i) => {
      const hovering = i ? 0 : mix(LETTERS[1], 0, fall);
      const spin = i ? way : times(way, turn([0, 1, 0], (1 - fall) * (t - w.folds) * 1.5));
      const size = i ? mix(0.35, 1, on) : mix(0.04, 1, grown) * mix(1.6, 1, fall);
      return { x, z, on, kind, i, hovering, size, y: hovering + height(spin) * 1.27 * size, place: inField({ x, z }), options: { turn: spin, spikes: i ? on : grown, kind: 'gold', numbers: 0 } };
    }).filter(({ i, place }) => place && (i || grown > 0)).sort((a, b) => a.z - b.z);
    for (const one of list) {
      const { place, i, on, kind, hovering } = one;
      if (i && on < 1) ctx.drawImage(dullDie(kind), place[0] - 1.5 * place[2], place[1] - 1.5 * place[2], 3.4 * place[2], 3 * place[2]);
      if (on > 0) halo(ctx, place[0], place[1] - hovering * place[2] * cam.cos, 2.6 * place[2], '#f7c948', 0.42 * (i ? on : grown) * (1 - 0.5 * lampOn), { grain: 0.2 });
      if (on > 0 || !i) shadow(ctx, cam, one, one.size, one.options, (i ? on : grown) * (1 - 0.7 * lin(0, 4.4, hovering)));
    }
    let you = lampOn > 0;
    for (const one of list) {
      if (you && one.z > YOU[1]) {
        seated(ctx, cam, t, w);
        you = false;
      }
      if (!one.i || one.on > 0) onFelt(ctx, cam, one, one.size, one.options);
    }
    if (you) seated(ctx, cam, t, w);
  }
  lampAbove(ctx, cam, t);
}

export { ONE, LIES, turnBy };
