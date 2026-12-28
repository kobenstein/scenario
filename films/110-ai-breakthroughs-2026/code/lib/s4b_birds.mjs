// Rows 4.37 to 4.39, one shot. Five wires in the evening sky and exactly a hundred birds, twenty on each. The wind turns and they fly off without a sound, three stay. In the morning light they come back one by one, until there are forty-four.
// Whoever does not come back is not shown.
import {
  blob, circlePts, form, H, halo, lin, limb, memo, mix, mixHex, osc, plate, prng, q4, rgba, s2, scaled, sh, spring, trace, W, words,
} from '../../../../bausatz/index.mjs';
import { art } from '../../../../bausatz/index.mjs';
import { cord, hammockScene } from './s4b_hammock.mjs';
import { gloom, sheet, way } from './s4b_parts.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.37'), hundred: w('a hundred', '4.37'), found: w("when it's found", '4.37'),
    b: s.r('4.38'), three: w('about three', '4.38'), alive: w('still alive', '4.38'),
    c: s.r('4.39'), early: w('early', '4.39'), place: w('one place', '4.39'), many: w('forty', '4.39'), e: s.r('4.40'),
  };
};

// ── the five wires come from a mast close to us and run into the depth on the right ──
const sizeAt = (u) => mix(1.42, 0.7, u ** 0.8);
/** A point on wire k at u = 0 … 1, and how large things are there. It sways with whoever sits down or leaves */
export function wire(k, u, t = 0) {
  const x = mix(150, W + 40, u ** 1.12);
  const y = mix(196 + k * 122, 330 + k * 60, u) + 58 * 4 * u * (1 - u) + 4 * Math.sin(t * 1.5 + k + u * 4);
  return [x, y];
}
const EVENING = [[0, '#3c1c56'], [0.3, '#8b3474'], [0.58, '#d8627f'], [0.8, '#f8a588'], [1, '#ffe0a8']];
const MORNING = [[0, '#4a5cae'], [0.3, '#8a74bf'], [0.58, '#dc95b2'], [0.8, '#fbc596'], [1, '#ffefc2']];
const LOW = [1500, 880]; // where the sun is, behind the hills
const sky = (which) => memo(`4b birds sky ${which}`, () => plate(W + 160, H + 160, (x, y) => (
  0.04 + 0.5 * (y / (H + 160)) ** 1.3 + 0.52 * Math.exp(-((Math.hypot((x - 80 - LOW[0]) / 1.5, y - 80 - LOW[1]) / 560) ** 2))
), which ? MORNING : EVENING, { grain: 0.26, seed: 371 + which }));
/** Long thin clouds, lit from below */
const clouds = (which) => art(`4b birds clouds ${which}`, W + 400, 700, (c) => {
  const random = prng(3711);
  for (let i = 0; i < 9; i++) {
    const [x, y, long, thick] = [random() * W, mix(60, 620, random()), mix(260, 700, random()), mix(10, 26, random())];
    form(c, limb([[x, y], [x + long * 0.3, y - thick * 0.8], [x + long * 0.7, y + thick * 0.4], [x + long, y - 4]], [2, thick, thick * 0.7, 2], 30), rgba(which ? '#ffffff' : '#7a2f6e', which ? 0.2 : 0.4), sh(0, y + thick * 1.2, 0, y - thick * 0.4, which ? '#ffe9b8' : '#ffa98c', 0.8));
  }
}, 0.7);
const hills = (which) => art(`4b birds hills ${which}`, W + 160, 330, (c) => {
  const [far, near, edge] = which ? ['#9a86b8', '#5d5a92', '#ffe9c0'] : ['#7a2f63', '#381844', '#ffbf8e'];
  form(c, (q) => { q.moveTo(0, 150); q.quadraticCurveTo(500, 60, 980, 130); q.quadraticCurveTo(1500, 190, W + 160, 90); q.lineTo(W + 160, 330); q.lineTo(0, 330); q.closePath(); }, far, sh(1500, 60, 1300, 260, edge, 0.7));
  form(c, (q) => { q.moveTo(0, 240); q.quadraticCurveTo(700, 160, 1200, 226); q.quadraticCurveTo(1700, 270, W + 160, 190); q.lineTo(W + 160, 330); q.lineTo(0, 330); q.closePath(); }, near, sh(1600, 170, 1300, 330, edge, 0.4));
  const random = prng(3712);
  for (let i = 0; i < 40; i++) { const x = random() * (W + 160); const y = 246 - 40 * Math.sin((x / (W + 160)) * Math.PI) * 0.8; form(c, circlePts(x, y, mix(8, 26, random()), 12), near); }
}, 1);
function mast(ctx, light) {
  form(ctx, [[-90, -90], [120, -90], [138, H + 90], [-90, H + 90]], '#24112f', sh(150, 500, 20, 520, light, 0.75, 1.8));
  for (let k = 0; k < 5; k++) {
    const y = 196 + k * 122;
    form(ctx, [[40, y - 12], [176, y - 9], [176, y + 7], [40, y + 14]], '#2f1839', sh(190, y, 60, y, light, 0.7));
    form(ctx, (c) => blob(c, [[134, y - 8, 1], [138, y - 34], [156, y - 40], [172, y - 34], [174, y - 8, 1]]), '#54324f', sh(186, y - 20, 140, y - 20, '#ffeccc', 0.85));
  }
}

// ── the birds ──
const BIRDS = memo('4b birds', () => {
  const random = prng(37100);
  return Array.from({ length: 100 }, (_, i) => {
    const [k, j] = [Math.floor(i / 20), i % 20];
    return { k, u: 0.045 + (0.87 * (j + 0.5 + 0.44 * (random() - 0.5))) / 20, faces: random() < 0.55 ? 1 : -1, plump: mix(0.92, 1.12, random()), p: random() * 7, leaves: random(), up: random(), swoop: random(), comes: random() };
  });
});
/** The three that stay, one near, one in the middle, one far */
const STAY = [26, 50, 94];
/** The forty-one that come back, in the order in which they land */
const RETURN = memo('4b birds return', () => {
  const random = prng(37110);
  const free = BIRDS.map((_, i) => i).filter((i) => !STAY.includes(i));
  const order = free.map((i) => [random(), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
  return order.slice(0, 41);
});
const DARK = '#22102f';
/** A bird that sits, its feet at 0, 100 units high. look −1..1 turns the head, puff = it takes a breath */
function sitting(c, { look = 0, puff = 0, squat = 0, light }) {
  c.translate(0, squat * 10);
  form(c, [[-6, 0], [-3, 0], [-2, -16], [-6, -16]], DARK);
  form(c, [[5, 0], [8, 0], [6, -16], [2, -16]], DARK);
  form(c, (q) => blob(q, [[-20, -26], [-34, 4], [-46, 34, 1], [-34, 34, 1], [-18, 2]]), DARK, sh(-50, 20, -24, 10, light, 0.4));
  form(c, (q) => blob(q, [[-24, -30], [-10, -12], [12, -14], [27 + 3 * puff, -38], [25 + 3 * puff, -64], [14, -80], [-6, -74], [-22, -52]]), DARK, sh(44, -50, 8, -44, light, 0.8));
  form(c, circlePts(8 + 5 * look, -84, 17, 22), DARK, sh(8 + 5 * look + 26, -88, 2, -80, light, 0.75));
  form(c, look >= 0 ? [[22 + 5 * look, -90], [38 + 5 * look, -84], [22 + 5 * look, -80]] : [[-6 + 5 * look, -90], [-22 + 5 * look, -84], [-6 + 5 * look, -80]], '#6b3a3c');
}
/** A bird in the air, seen from the side, its middle at 0. beat = where its wings are, −1 below … 1 above */
function flying(c, beat, light) {
  form(c, (q) => blob(q, [[-52, -2, 1], [-26, -9], [6, -15], [34, -12], [44, -3], [30, 7], [0, 11], [-26, 5], [-54, 8, 1]]), DARK, sh(60, 0, 6, 0, light, 0.6));
  form(c, [[42, -8], [56, -3], [42, 1]], '#6b3a3c');
  for (const [dx, far] of [[7, 1], [0, 0]]) form(c, (q) => blob(q, [[-14 + dx, -6], [-34 + dx, -50 * beat - 4], [-24 + dx, -92 * beat - 6, 1], [6 + dx, -56 * beat - 6], [20 + dx, -6]]), far ? '#3a1d47' : DARK, sh(40, -90 * beat, -10, -20 * beat, light, 0.5));
}
/** Where bird i is: null = not here, else { x, y, size, sits, … } */
function birdAt(i, t, m) {
  const b = BIRDS[i];
  const [x, y] = wire(b.k, b.u, t);
  const size = sizeAt(b.u) * 0.62 * b.plump;
  if (STAY.includes(i)) return { x, y, size, sits: 1, squat: 0 };
  const off = m.b + 0.04 + 0.42 * b.u + 0.34 * b.leaves; // the wind comes from the left
  if (t < off) return { x, y, size, sits: 1, squat: s2(lin(off - 0.16, off - 0.02, t)) };
  const flown = t - off;
  if (flown < 1.35) {
    const way1 = 0.35 * flown + flown ** 2.1;
    return { x: x + (640 + 560 * b.up) * way1, y: y - (420 + 640 * b.swoop) * way1 * (1 - 0.18 * flown) - 40 * Math.sin(Math.min(1, flown * 3) * Math.PI), size: size * (1 + 0.1 * flown), sits: 0, dir: 1, tilt: -0.55 + 0.3 * b.up, beat: Math.sin(flown * (19 + 5 * b.up) + 1.2) };
  }
  const place = RETURN.indexOf(i);
  if (place < 0) return null;
  const lands = mix(m.early + 0.12, m.many + 0.34, (place / 40) ** 0.82); // one after the other, the last one on "forty-four"
  const FLIGHT = 0.95;
  if (t < lands - FLIGHT) return null;
  if (t < lands) {
    const v = 1 - (lands - t) / FLIGHT;
    const e = 1 - (1 - v) ** 2.2;
    const [fx, fy] = [x + (b.up < 0.5 ? 900 : 620) * (b.comes < 0.72 ? 1 : -1), y - 460 - 260 * b.swoop];
    const dir = fx > x ? -1 : 1;
    return { x: mix(fx, x, e), y: mix(fy, y - 34 * size, e) + 70 * Math.sin(Math.PI * e), size, sits: 0, dir, tilt: mix(0.45, -0.5, s2(lin(0.55, 1, v))), beat: Math.sin(v * 24 + b.p) };
  }
  return { x, y: y + 9 * (1 - spring(t - lands, 2.6, 5)), size, sits: 1, squat: 1 - s2(lin(lands, lands + 0.25, t)), fresh: 1 };
}
/** All birds. came(i) 0 … 1 = how far bird i has come on its first way to the wire, 1 = it has always been there */
function birds(ctx, t, m, light, came = () => 1) {
  for (let i = 0; i < 100; i++) {
    const v = came(i);
    if (v <= 0) continue;
    const it = birdAt(i, t, m);
    if (it && v < 1) {
      const { up, swoop, faces, p } = BIRDS[i];
      const left = (1 - v) ** 2;
      Object.assign(it, { x: it.x - faces * (260 + 320 * up) * left, y: it.y - 30 * it.size - (420 + 260 * swoop) * left, sits: 0, dir: faces, tilt: mix(0.4, -0.45, v), beat: Math.sin(v * 15 + p) });
    }
    if (!it || it.x < -140 || it.x > W + 140 || it.y < -140) continue;
    const { p, faces } = BIRDS[i];
    const moment = Math.floor((t + p) / 1.7 + p);
    const look = it.sits ? mix(((moment * 37) % 3) - 1, (((moment + 1) * 37) % 3) - 1, s2(lin(0.86, 1, ((t + p) / 1.7 + p) % 1))) : 0;
    scaled(ctx, it.x, it.y, it.size, (c) => {
      if (it.sits) sitting(c, { look: look * faces, puff: Math.sin(t * 2.3 + p), squat: it.squat, light });
      else flying(c, it.beat, light);
    }, it.sits ? 0.05 * Math.sin(t * 1.3 + p) : it.tilt * it.dir, it.sits ? faces < 0 : it.dir < 0);
  }
}
function wires(ctx, t, colour, points = (k) => Array.from({ length: 49 }, (_, i) => wire(k, i / 48, t))) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let k = 0; k < 5; k++) {
    ctx.beginPath();
    trace(ctx, points(k), false);
    ctx.lineWidth = 7;
    ctx.strokeStyle = colour;
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffd9b0';
    ctx.stroke();
  }
  ctx.restore();
}

export function birdScene(ctx, t, s, { bare = 0, upTo = 100 } = {}) {
  const m = when(s);
  const dawn = s2(lin(m.alive + 0.3, m.early + 0.1, t));
  const drift = 26 * lin(m.a - 1, m.e + 1, t);
  for (const [which, a] of [[0, 1], [1, dawn]]) {
    if (a <= 0 || (which === 0 && dawn >= 1)) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    const nearer = 1 + 0.4 * (swayAt(t, m)[2] - 1); // sky and hills come closer too, slower than the wires
    ctx.translate(EYE[0], EYE[1]);
    ctx.scale(nearer, nearer);
    ctx.translate(-EYE[0], -EYE[1]);
    ctx.drawImage(sky(which),-80, -80 - 40 * (1 - dawn) * which);
    ctx.drawImage(clouds(which), -200 - 18 * (t - m.a), 60, W + 400, 700);
    halo(ctx, LOW[0], LOW[1] + mix(30, -60, dawn), 620, which ? '#fff2c0' : '#ffc08a', 0.5, { grain: 0.2 });
    ctx.drawImage(hills(which), -80, 830 - 0.4 * drift, W + 160, 330);
    ctx.restore();
  }
  ctx.save();
  sway(ctx, t, m);
  if (!bare) wires(ctx, t, '#2a1335');
  mast(ctx, mixHex('#ff9f86', '#ffe2b4', dawn));
  if (upTo) birds(ctx, t, m, mixHex('#ffb48c', '#fff0c8', dawn));
  ctx.restore();
  gloom(ctx, 1250, 700, { a: mix(0.65, 0.95, dawn), near: mix(400, 330, dawn), far: 1450, tone: mixHex('#6a3a78', '#4a3f86', dawn) });
  if (!bare) captions(ctx, t, m, dawn);
}
/** The slow way of the camera towards the wires: [right, down, larger], about the point EYE. From there all forty-four stay in the picture to the end */
const EYE = [620, 470];
const swayAt = (t, m) => { const v = lin(m.a - 1, m.e + 1, t); return [-34 * v + 2 * osc(t, 1, 3), -30 * v, 1 + 0.15 * v]; };
const swayed = ([x, y], t, m) => { const [dx, dy, k] = swayAt(t, m); return [EYE[0] + dx + (x - EYE[0]) * k, EYE[1] + dy + (y - EYE[1]) * k]; };
function sway(ctx, t, m) {
  const [dx, dy, k] = swayAt(t, m);
  ctx.translate(EYE[0] + dx, EYE[1] + dy);
  ctx.scale(k, k);
  ctx.translate(-EYE[0], -EYE[1]);
}
function captions(ctx, t, m, dawn = 0) {
  const line = (from, to, list) => {
    if (t < from - 0.2 || t > to) return;
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(to - 0.3, to, t));
    words(ctx, t, list, 1110, 868, { size: 126, align: 'center', color: mixHex('#28062e', '#33205c', dawn), dur: 0.35 });
    ctx.restore();
  };
  line(m.hundred, m.b + 0.05, [{ w: '100 PEOPLE', t: m.hundred, e: m.hundred + 0.5 }, { w: '· FOUND LATE', t: m.found, e: m.found + 0.5 }]);
  line(m.b, m.c + 0.05, [{ w: '5 YEARS LATER:', t: m.b + 0.12, e: m.b + 0.7 }, { w: '3', t: m.three + 0.32, e: m.three + 0.6 }]);
  line(m.early, m.e + 9, [{ w: 'FOUND EARLY:', t: m.early, e: m.early + 0.5 }, { w: '44', t: m.many, e: m.many + 0.4 }]);
}
/** All birds that sit on the wires at the end, for the way into the ball of paper: [x, y, size] */
export const lastBirds = (t, s) => {
  const m = when(s);
  const larger = swayAt(t, m)[2];
  return [...STAY, ...RETURN].map((i) => { const b = BIRDS[i]; return [...swayed(wire(b.k, b.u, t), t, m), sizeAt(b.u) * 0.62 * b.plump * larger]; });
};
export const drawBird = (c, beat, light = '#fff0c8') => flying(c, beat, light);
/** Those of the forty-four that still sit. waits(place) says it for each place in lastBirds() */
export function sittingBirds(ctx, t, s, waits) {
  const m = when(s);
  const order = [...STAY, ...RETURN];
  ctx.save();
  sway(ctx, t, m);
  birds(ctx, t, m, '#fff0c8', (i) => { const place = order.indexOf(i); return place >= 0 && waits(place) ? 1 : 0; });
  ctx.restore();
}

// ── 4.36 ⇒ 4.37: the camera looks up, the cords of the hammock are pulled straight and are the five wires ──
export const cordsToWires = way(0.35, 1.25, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const rise = q4(lin(0.02, 0.86, u));
  ctx.drawImage(sheet(2, (c) => hammockScene(c, t, s, { bare: u > 0.1 ? 1 : 0 })), 0, rise * H);
  const above = sheet(3, (c) => birdScene(c, t, next, { bare: 1, upTo: 0 }));
  ctx.drawImage(above, 0, (rise - 1) * H);
  halo(ctx, W / 2, rise * H, 1300, '#ffd9b0', 0.6 * Math.sin(Math.PI * u), { flat: 0.16, grain: 0.1 }); // evening haze where the crown meets the sky
  const tight = q4(lin(0.06, 0.8, u));
  const twang = 26 * Math.sin(u * 40) * Math.sin(Math.PI * lin(0.7, 1, u)) * (1 - u);
  wires(ctx, t, '#4c2c3f', (k) => Array.from({ length: 49 }, (_, i) => {
    const [a, b] = [cord(k, i / 48, 0.16 * Math.sin(t * 1.5)), swayed(wire(k, i / 48, t), t, m)];
    return [mix(a[0], b[0], tight), mix(a[1], b[1], tight) + twang * Math.sin((Math.PI * i) / 48)];
  }));
  ctx.save(); // they come down on the wires one after the other, on both sides at once
  sway(ctx, t, m);
  birds(ctx, t, m, '#ffb48c', (i) => { const from = 0.36 + 0.34 * BIRDS[i].leaves; return lin(from, from + 0.25, u); });
  ctx.translate(0, (rise - 1) * H); // the words come with the sky
  captions(ctx, t, m);
  ctx.restore();
  return null;
});
