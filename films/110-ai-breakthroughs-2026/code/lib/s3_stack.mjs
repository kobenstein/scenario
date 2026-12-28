// Place five, rows 3.32 to 3.34: a hundred studies on the desk of the doctor, seen from the desk top. One is marked, then every sixth. In the end she knows where to look twice.
// World in decimetres, the desk top is Y = 0, X to the right, Z away from us. The lamp hangs to the right of the stack and throws its shadow across the desk to the left.
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import {
  art, blob, form, H, halo, handShape, kf, lin, limb, memo, mix, mixHex, orb, personF, prng, s2, scaled, sh, soft, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { AMBER, WHO } from './look.mjs';
import * as my from './s3_parts.mjs';
import { MARK, sandwich } from './s3_studies.mjs';

const COUNT = 100;
const THICK = 0.032;
const TOP = COUNT * THICK;
const LAMP = [5.2, 6.9, -0.5];

const when = (s) => memo('moments of the stack', () => ({
  a: s.r('3.32'), early: s.w('early'), one: s.w('one in a hundred'), glow: s.w('one in a hundred') + 0.1, by: s.w('By twenty'), year: s.w('twenty twenty-two'), six: s.w('one in six'), stops: s.w('one in six') + 0.12,
  back: s.r('3.34') - 0.14, but: s.w('but it tells'), pull: s.w('your doctor') - 0.3, careful: s.w('careful'), end: s.e('3.34'),
}));

// ── the stack ──
const [COS, SIN] = [Math.cos(1.02), Math.sin(1.02)];
/** A place in the stack: across and along its sheets, 0, 0 = the middle */
const lies = (a, b, y) => [a * COS + b * SIN, y, b * COS - a * SIN];
const CORNERS = [[-1.05, -1.5], [1.05, -1.5], [1.05, 1.5], [-1.05, 1.5]];
/** How crooked sheet i lies, and which cream it has. The one marked in the early years is number 63, later it is every sixth */
const SHEETS = memo('sheets of the stack', () => {
  const random = prng(63);
  return Array.from({ length: COUNT }, (_, i) => {
    const [a, b, tone, more] = [random(), random(), random(), random()];
    const cream = mixHex('#e3cfa4', '#fff1cd', tone);
    const loose = more > 0.86 ? 0.1 : 0.035;
    return { a: (a - 0.5) * loose, b: (b - 0.5) * loose, lit: cream, dim: mixHex('#2c4a4c', '#4d6a62', tone), first: i === 63, sixth: i % 6 === 3 };
  });
});
/** Where the wave stands that flicks through the stack, in sheets. Everything below it is already the year 2022 */
const waveAt = (t, m) => mix(-14, COUNT + 16, s2(lin(m.by - 0.12, m.stops, t)));

/**
 * count = how many sheets lie there already · out(i) = how far sheet i has been pulled out to the right, 0..1
 * The right long side stands in the light, the left short one in the shadow
 */
function stack(ctx, cam, t, m, { count = COUNT, out = () => 0 } = {}) {
  const wave = waveAt(t, m);
  const side = (from, to, low, high, slip = [0, 0], push = 0) => [[from[0], low], [to[0], low], [to[0], high], [from[0], high]].map((_, i) => {
    const corner = i === 0 || i === 3 ? from : to;
    return lies(corner[0] + slip[0] + push, corner[1] + slip[1], i < 2 ? low : high);
  });
  const [A, B, C] = CORNERS;
  const full = Math.floor(count);
  if (full < 1) return;
  cam.face(ctx, side(A, B, 0, full * THICK), '#14282c');
  cam.face(ctx, side(B, C, 0, full * THICK), '#6d4b34');
  const glows = [];
  const lift = (i) => { // the wave opens the stack a little where it passes
    const d = i - wave;
    return Math.exp(-((d / 7) ** 2));
  };
  for (let i = 0; i < full; i++) {
    const { a, b, lit, dim, first, sixth } = SHEETS[i];
    const open = lift(i);
    const marked = first ? s2(lin(m.glow, m.glow + 0.4, t)) * (1 - s2(lin(3, 9, wave - i))) + (sixth ? s2(lin(2, 7, wave - i)) : 0) : sixth ? s2(lin(2, 7, wave - i)) : 0;
    const push = 0.16 * open * Math.sin(i * 1.9) + 1.6 * out(i);
    const y = i * THICK;
    const tone = Math.round(marked * 8) / 8;
    cam.face(ctx, side(A, B, y, y + THICK * 0.84, [a, b], push), mixHex(dim, '#5a3aa0', tone));
    cam.face(ctx, side(B, C, y, y + THICK * 0.84, [a, b], push), mixHex(lit, '#8b57e6', tone));
    if (marked > 0.02) glows.push([i, marked, push]);
  }
  // both sides as wholes: the light falls off towards the desk and round the corner
  const [bx] = cam.put(lies(...B, TOP / 2));
  const [cx] = cam.put(lies(...C, TOP / 2));
  const [ax] = cam.put(lies(...A, TOP / 2));
  const tall = full * THICK;
  const [, foot] = cam.put(lies(...B, 0));
  const [, head] = cam.put(lies(...B, tall));
  cam.face(ctx, side([B[0] + 0.04, B[1]], C, 0, tall), null, sh(0, foot + 20, 0, mix(foot, head, 0.55), '#7a4a34', 0.75), sh(bx - 10, 0, mix(bx, cx, 0.3), 0, '#8a5a3c', 0.55), sh(cx + 10, 0, mix(bx, cx, 0.55), 0, '#fff6dc', 0.45));
  cam.face(ctx, side(A, B, 0, tall), null, sh(ax - 10, 0, bx, 0, '#0f2227', 0.7), sh(0, foot + 10, 0, mix(foot, head, 0.6), '#0f2227', 0.6));
  // its upper side is the first page of a study
  const lid = CORNERS.map(([a, b]) => lies(a + 1.6 * out(full - 1), b, tall));
  if (cam.eye[1] > tall) {
    const [lx, ly] = cam.put(lies(0, 0, tall));
    cam.face(ctx, lid, '#f3dfb0', orb(lx + 160, ly - 20, 420, '#fffaea', 0.9));
    for (let k = 0; k < 9; k++) {
      const b = 1.05 - k * 0.24;
      cam.face(ctx, [[-0.78, b], [k % 4 === 3 ? 0.2 : 0.78, b], [k % 4 === 3 ? 0.2 : 0.78, b - 0.07], [-0.78, b - 0.07]].map(([a, z]) => lies(a + 1.6 * out(full - 1), z, tall)), 'rgba(43,34,80,.5)');
    }
  }
  for (const [i, u, push] of glows) {
    const [x, y, k] = cam.put(lies(B[0] + push, 0, (i + 0.5) * THICK));
    halo(ctx, x, y, 1.5 * k, '#a77bff', (SHEETS[i].first ? 0.5 : 0.22) * u, { flat: 0.24, grain: 0.3 });
  }
}
/** The convex outline of points on the screen */
function hull(points) {
  const sorted = [...points].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const half = (list) => {
    const edge = [];
    for (const p of list) {
      while (edge.length > 1) {
        const [a, b] = edge.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        edge.pop();
      }
      edge.push(p);
    }
    return edge.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}
/** Shadow of a box that stands on the desk: its corners and its height */
function shadow(ctx, cam, corners, tall, a = 0.8) {
  const [lx, ly, lz] = LAMP;
  const reach = Math.min(tall, ly - 0.55) / (ly - Math.min(tall, ly - 0.55));
  const points = corners.flatMap(([x, , z]) => [[x, z], [x + (x - lx) * reach, z + (z - lz) * reach]]);
  const ground = hull(points).map(([x, z]) => [x, 0.002, z]);
  const [near] = cam.put(corners[0]);
  cam.face(ctx, ground, null, (c) => {
    c.globalAlpha *= a;
    c.fillStyle = '#081a1f';
    c.fillRect(-2000, -2000, 6000, 6000);
  }, sh(near + 300, 0, near - 500, 0, '#040f14', 0.5));
}

// ── the desk and the room ──
const ROOM = { w: 4000, h: 1900, left: -17, top: 13.2 };
/** The wall behind the desk, a little out of focus: blinds with the noon behind them, a shelf with binders, a big plant in the dark corner. 100 px = 1 dm */
const room = () => soft('study of the doctor', ROOM.w, ROOM.h, (c) => {
  form(c, my.box(0, 0, ROOM.w, ROOM.h), '#0f3331', orb(2500, 900, 1300, '#3f6a4c', 0.8), sh(0, 0, 1300, 0, '#07191d', 0.95), sh(0, 0, 0, 500, '#07191d', 0.8));
  form(c, my.box(1790, 80, 760, 900), '#0b2627');
  for (let i = 0; i < 20; i++) form(c, my.box(1810, 100 + i * 43, 720, 27), '#5f8f86', sh(0, 96 + i * 43, 0, 122 + i * 43, '#e8f3cf', 0.7), sh(1790, 0, 2050, 0, '#2a5552', 0.7));
  form(c, my.box(2158, 80, 12, 900), '#0b2627');
  for (let i = 0; i < 13; i++) { // the plant
    const angle = -Math.PI * (0.08 + 0.84 * (i / 12));
    const long = 420 + 130 * Math.sin(i * 2.2);
    const [x, y] = [860 + long * Math.cos(angle), 1180 + long * Math.sin(angle)];
    form(c, limb([[860, 1200], [mix(860, x, 0.55), mix(1200, y, 0.7)], [x, y + 60]], [16, 62, 6], 20), '#1b4a40', sh(x + 160, y, x - 40, y + 80, '#4f8a63', 0.55), sh(860, 1300, 860, 900, '#07191d', 0.7));
  }
  for (const y of [360, 720]) {
    form(c, my.box(2760, y, 900, 26), '#6d4a34', sh(0, y - 4, 0, y + 20, '#e2a765', 0.7));
    const random = prng(y);
    for (let x = 2780; x < 3580;) {
      const [w, h, tone] = [48 + 34 * random(), 210 + 70 * random(), random()];
      form(c, my.box(x, y - h, w, h), ['#2f6a5e', '#8a5b3c', '#274a6a', '#b08c56', '#5a3a5e'][Math.floor(tone * 5)], sh(x - 6, 0, x + w * 0.6, 0, '#f0cf8a', 0.5), sh(0, y + 6, 0, y - 90, '#07191d', 0.5));
      form(c, my.box(x + w * 0.24, y - h * 0.62, w * 0.52, 60), '#e6d9b4');
      x += w + 5;
    }
  }
}, 9, 3);
const REAR = 5.2; // rear edge of the desk, she sits behind it
const wall = (ctx, cam) => cam.on(ctx, [0, 0, 16], (c) => c.drawImage(room(), ROOM.left, -ROOM.top, ROOM.w / 100, ROOM.h / 100));
function desk(ctx, cam) {
  const [lx, ly, k] = cam.put([LAMP[0] - 1.6, 0, LAMP[2]]);
  const [, back] = cam.put([0, 0, REAR]);
  cam.face(ctx, [[-19, 0, -9], [19, 0, -9], [19, 0, REAR], [-19, 0, REAR]], '#123b36', sh(0, back - 4, 0, back + 60, '#28564a', 0.7));
  ctx.save();
  ctx.beginPath();
  ctx.rect(-100, back, W + 200, H + 200);
  ctx.clip();
  halo(ctx, lx, ly, 9 * k, '#ffc673', 0.62, { flat: 0.3, grain: 0.7 });
  halo(ctx, lx, ly, 4.4 * k, '#ffe0a0', 0.62, { flat: 0.3, grain: 0.5 });
  ctx.restore();
}
/** The lamp: a brass hood on a jointed arm. Its foot stands behind the stack */
function lamp(ctx, cam) {
  const [x, y, k] = cam.put(LAMP);
  const knee = cam.put([8.6, 8.8, 1.4]);
  const foot = cam.put([8.9, 0, 2.2]);
  const [r] = [0.98 * k];
  form(ctx, limb([foot, [mix(foot[0], knee[0], 0.5), mix(foot[1], knee[1], 0.5)], knee], [0.07 * k, 0.07 * k, 0.07 * k], 12), '#6a5230', sh(foot[0] - 0.1 * k, 0, foot[0] + 0.05 * k, 0, '#ffe0a0', 0.9));
  form(ctx, limb([knee, [mix(x, knee[0], 0.5), mix(y, knee[1], 0.52)], [x + 0.3 * k, y - 0.9 * k]], [0.07 * k, 0.07 * k, 0.07 * k], 12), '#6a5230', sh(0, y - 2 * k, 0, y, '#ffe0a0', 0.7));
  form(ctx, (c) => c.ellipse(foot[0], foot[1], 0.9 * k, 0.24 * k, 0, 0, 7), '#4d3b27', sh(foot[0] - k, 0, foot[0], 0, '#f0c47c', 0.9));
  halo(ctx, x, y + 0.3 * k, 3.6 * k, AMBER.light, 0.5, { grain: 0.3 });
  form(ctx, (c) => blob(c, [[x - r, y, 1], [x - 0.62 * k, y - 0.62 * k], [x + 0.02 * k, y - 1.0 * k], [x + 0.5 * k, y - 0.98 * k], [x + 0.86 * k, y - 0.6 * k], [x + r, y, 1]]), '#8d6a36', sh(x - r, 0, x + 0.2 * k, 0, '#ffe2a2', 0.85), sh(x + r, 0, x, 0, '#3a2a22', 0.8));
  form(ctx, (c) => c.ellipse(x, y, r, 0.13 * k, 0, 0, 7), '#fff3cf');
}
const mug = () => soft('mug on the desk', 760, 620, (c) => {
  form(c, (q) => q.ellipse(560, 330, 120, 150, 0, 0, 7), '#0c2427');
  form(c, (q) => q.ellipse(560, 330, 74, 100, 0, 0, 7), '#1a4a42');
  form(c, [[80, 90], [520, 90], [490, 600], [110, 600]], '#0d2a2e', sh(530, 0, 380, 0, '#e6a75e', 0.95), sh(80, 0, 230, 0, '#050f13', 0.8));
  form(c, (q) => q.ellipse(300, 92, 220, 52, 0, 0, 7), '#143a3a', sh(520, 0, 330, 0, '#ffd08a', 0.9));
  form(c, (q) => q.ellipse(300, 100, 188, 38, 0, 0, 7), '#0a1a1c', sh(480, 90, 330, 100, '#7a4a28', 0.9));
}, 14, 3);

// ── the camera ──
const cameraAt = (t, m) => {
  const drift = t - m.a;
  const low = [-1.75 - 0.02 * drift, 0.62 + 0.012 * drift, -6.7, 0.0, -0.155, 1500];
  const [x, y, z, yaw, pitch, f] = kf(t, [
    [m.a - 1, low],
    [m.back, [low[0] + 0.12, low[1] + 0.06, -6.5, 0, -0.155, 1500], (u) => u],
    [m.back + 1.35, [2.5, 5.6, -10.2, -0.03, 0.15, 1500], (u) => mix(s2(u), xo(u), 0.12)],
    [m.end + 1, [2.35, 5.5, -9.7, -0.03, 0.15, 1500], (u) => u],
  ]);
  return my.camera({ at: [x, y, z], yaw, pitch, f });
};

// ── the words in the dark on the left ──
function numbersOnTheLeft(ctx, t, m, s) {
  const old = 1 - s2(lin(m.by - 0.1, m.by + 0.3, t));
  const gone = 1 - s2(lin(m.back - 0.2, m.back + 0.25, t));
  const small = { size: 46, font: 'sans', weight: 600, sp: 8, color: '#cfe0c4' };
  const [x, y] = [150, 330];
  /** A line that leaves upwards behind an edge, or comes from below it */
  const slot = (top, height, shift, draw) => {
    if (shift <= -1) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 30, top, 1100, height);
    ctx.clip();
    ctx.translate(0, shift * height);
    draw();
    ctx.restore();
  };
  if (old > 0) {
    slot(y - 46, 66, old - 1, () => type(ctx, 'EARLY 2000S', x, y, { ...small, a: s2(lin(m.early + 0.1, m.early + 0.4, t)) }));
    slot(y + 24, 260, old - 1, () => words(ctx, t, spokenWords(s, m.one, ['1', 'IN', '100'], 3), x - 8, y + 220, { size: 236, color: '#fff0c8', tint: (i) => (i === 0 ? '#b48cff' : '#fff0c8') }));
  }
  if (gone > 0) {
    slot(y - 46, 66, gone - 1, () => type(ctx, '2022', x, y, { ...small, a: s2(lin(m.year - 0.04, m.year + 0.24, t)) }));
    slot(y + 24, 260, gone - 1, () => words(ctx, t, spokenWords(s, m.six, ['1', 'IN', '6'], 2), x - 8, y + 220, { size: 236, color: '#fff0c8', tint: (i) => (i === 0 ? '#b48cff' : '#fff0c8') }));
  }
}
/** The written words 1, IN and the number on “one”, “in” and the word at place `last` after them */
function spokenWords({ T }, from, written, last) {
  const said = T.words.filter(({ s }) => s >= from - 0.01);
  return written.map((w, i) => ({ w, t: said[[0, 1, last][i]].s, e: said[[0, 1, last][i]].e }));
}

// ── the notes and the doctor ──
const NOTE = { w: 178, h: 62 };
const note = (kind) => art(`check this ${kind}`, NOTE.w + 20, NOTE.h + 24, (c) => {
  form(c, [[14, 14], [NOTE.w + 8, 12], [NOTE.w + 12, NOTE.h + 14], [10, NOTE.h + 10]], 'rgba(20,20,40,.35)');
  form(c, [[8, 6], [NOTE.w + 6, 4], [NOTE.w + 8, NOTE.h + 4], [8, NOTE.h + 6]], ['#c9b2ff', '#bba0fa', '#d6c4ff'][kind], sh(NOTE.w + 10, 0, 60, 0, '#f6eeff', 0.9), sh(0, 0, 40, 0, '#7a58c8', 0.7));
  type(c, 'CHECK THIS', 26, 46, { size: 25, font: 'sans', weight: 700, sp: 0.6, color: '#2e1764' });
}, 2);
/** Which sheet she takes, and how far it is on its way from the stack to the desk: [share of the way out, share of the way down] */
const TAKEN = 57;
const taking = (t, m) => ({ out: s2(lin(m.pull + 0.45, m.pull + 0.95, t)), over: s2(lin(m.pull + 0.8, m.pull + 1.4, t)), leaves: s2(lin(m.pull + 1.5, m.pull + 2.0, t)) });

function notes(ctx, cam, t, m, slides) {
  const start = m.back + 0.5;
  const marked = SHEETS.map((sheet, i) => ({ ...sheet, i })).filter(({ sixth }) => sixth);
  marked.forEach(({ i }, n) => {
    if (i === TAKEN) return;
    const u = s2(lin(0, 0.3, t - start - 0.05 * n));
    if (u <= 0) return;
    const along = [-1.12, 0.25, -0.45, 0.85][n % 4];
    const [x, y, k] = cam.put(lies(1.05 + 0.06 + 1.6 * slides(i), along, (i + 0.5) * THICK));
    const size = (k * 1.02) / 178;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.05 + 0.05 * Math.sin(i * 2.3) + 0.012 * Math.sin(t * 2.1 + i));
    ctx.scale(size * u, size);
    ctx.drawImage(note(n % 3), -10, -NOTE.h / 2 - 8, NOTE.w + 20, NOTE.h + 24);
    ctx.restore();
  });
}
const COAT = WHO.doctor.look;
/** She sits behind the desk. chew = her jaw, the sandwich goes up to her mouth */
function doctor(ctx, cam, t, m) {
  const u = taking(t, m);
  const bite = kf(t, [[m.careful - 0.5, 0], [m.careful - 0.1, 1, s2], [m.careful + 0.12, 1], [m.careful + 0.55, 0.12, s2]]);
  const aside = 7 * (1 - s2(lin(m.back - 0.1, m.back + 1.0, t))); // she comes into the picture from the right, by the breath of the camera
  const [x, y, k] = cam.put([4.5 + aside, -7.6, 6.8]);
  const h = 17.4 * k;
  const nod = kf(t, [[m.pull - 0.4, 0.1], [m.pull, -0.5, s2], [m.pull + 1.5, -0.62], [m.careful - 0.3, -0.05, s2]]);
  const look = kf(t, [[m.pull - 0.4, 0.1], [m.pull, -0.62, s2], [m.pull + 1.2, -0.3, s2], [m.careful - 0.2, 0.3, s2]]);
  personF(ctx, x, y, h, { ...WHO.doctor, t, sit: 1, arms: 'none', turn: look, nod, l: 1, r: 0.25, shade: 0.8, lean: -12 * u.out });
  // Her left arm, on our right: the elbow rests beside her on the desk, the forearm lies across to the sandwich in front of her, and for the bite only the forearm comes up
  scaled(ctx, x, y, h / 1000, (c) => {
    const waiting = 7 * Math.sin(t * 1.3) + 10 * u.out;
    const at = [mix(112, 92, bite), mix(-476 + waiting, -628, bite)];
    const elbow = [mix(224, 212, bite), mix(-392, -404, bite)];
    const away = Math.atan2(at[1] - elbow[1], at[0] - elbow[0]); // along the forearm
    const wrist = [at[0] - 26 * Math.cos(away), at[1] - 26 * Math.sin(away)];
    const [coat, lit, deep] = COAT.coat;
    form(c, limb([[98, -552], [mix(98, elbow[0], 0.55) + 22, mix(-552, elbow[1], 0.5)], elbow], [48, 47, 44], 34), coat, sh(262, -470, 176, -455, lit, 0.7), sh(70, -430, 176, -500, deep, 0.85), sh(200, -360, 190, -450, deep, 0.6));
    c.save();
    c.translate(at[0] - 32, at[1] - 28);
    c.rotate(mix(0.03, -0.12, bite));
    c.scale(-0.44, 0.44);
    c.drawImage(sandwich(t > m.careful + 0.02 ? 2 : 1), -185, -105, 370, 210);
    c.restore();
    const [nx, ny] = [Math.sin(away), -Math.cos(away)]; // across the forearm, towards the lower side
    form(c, limb([[elbow[0] + 8 * nx, elbow[1] + 8 * ny], [wrist[0] + 10 * nx, wrist[1] + 10 * ny]], [46, 31], 30), 'rgba(16,34,40,.35)');
    form(c, limb([elbow, wrist], [45, 29], 34), coat, sh(elbow[0] - 50 * nx, elbow[1] - 50 * ny, elbow[0] + 6 * nx, elbow[1] + 6 * ny, lit, 0.85), sh(elbow[0] + 48 * nx, elbow[1] + 48 * ny, elbow[0] - 6 * nx, elbow[1] - 6 * ny, deep, 0.75));
    form(c, limb([[wrist[0] - 7 * Math.cos(away), wrist[1] - 7 * Math.sin(away)], [wrist[0] + 5 * Math.cos(away), wrist[1] + 5 * Math.sin(away)]], [30, 29], 14), coat, sh(wrist[0] - 34 * nx, wrist[1] - 34 * ny, wrist[0] + 20 * nx, wrist[1] + 20 * ny, lit, 0.9)); // the cuff
    handShape(c, COAT, at[0], at[1], away, 1, 1, -1);
  });
  return { x, y, h, u, aside };
}
/** Her right arm comes over the desk to the stack, takes a sheet out of it and lays it down in front of us */
function takes(ctx, cam, t, m, { x, y, h, aside }, u) {
  const reach = s2(lin(m.pull, m.pull + 0.45, t)); // until then her hand rests on the desk
  const back = u.leaves;
  const spot = lies(1.05, 0.55, (TAKEN + 0.5) * THICK);
  const laid = [4.2, 0.05, 0.9];
  const away = [spot[0] + 1.5 * u.out, spot[1] + 0.35 * Math.sin(Math.PI * u.out) + 1.2 * u.over * (1 - u.over), spot[2] - 0.2 * u.out];
  const grip = away.map((v, i) => mix(v, laid[i], u.over));
  const waits = [4.4, 0.3, 3.4];
  const from = [waits[0] + aside, waits[1], waits[2]];
  const palm = grip.map((v, i) => mix(mix(from[i], v, reach), waits[i], back));
  const [px, py, k] = cam.put(palm);
  // the sheet with its note
  if (t > m.pull + 0.4) {
    const [sx, sy, sk] = cam.put(grip);
    const flat = mix(0.13, 0.4, u.over);
    const turn = mix(0.16, -0.06, u.over);
    ctx.save();
    ctx.translate(sx, sy);
    if (u.over > 0.4) contact(ctx, sk, flat, u.over);
    ctx.rotate(turn);
    const [w, d] = [3 * sk, 2.1 * sk * flat];
    form(ctx, [[-w * 0.5, 0], [w * 0.5, 0], [w * 0.5 - d * 0.34, -d], [-w * 0.5 + d * 0.5, -d]], '#cdb6ff', sh(w * 0.5, -d, 0, 0, '#fff6ff', 0.9), sh(-w * 0.5, 0, -w * 0.1, -d, '#7a55cc', 0.6));
    ctx.fillStyle = 'rgba(46,23,100,.5)';
    for (let i = 0; i < 6; i++) ctx.fillRect(-w * 0.34, -d * (0.2 + 0.11 * i), w * (i % 3 === 2 ? 0.36 : 0.62), Math.max(1.5, d * 0.03));
    const size = (sk * 1.1) / 178;
    ctx.scale(size, size);
    ctx.drawImage(note(0), -w / size / 2 - 30, -34, NOTE.w + 20, NOTE.h + 24);
    ctx.restore();
  }
  const shoulder = [x - 0.098 * h, y - 0.552 * h];
  const wrist = [px + 0.55 * k, py - 0.62 * k];
  const elbow = [mix(shoulder[0], wrist[0], 0.42) - 0.36 * k, mix(shoulder[1], wrist[1], 0.6) + 0.34 * k];
  const sleeve = limb([shoulder, elbow, wrist], [0.05 * h, 0.046 * h, 0.33 * k], 34);
  form(ctx, sleeve, COAT.coat[0], sh(0, shoulder[1] - 40, 0, elbow[1] + 10, COAT.coat[1], 0.7), sh(0, elbow[1] + 0.6 * k, 0, elbow[1] - 0.1 * k, COAT.coat[2], 0.85));
  hand(ctx, px + 0.24 * k, py - 0.3 * k, 1.75 * k, { look: COAT, pose: mixPose(POSE.pinch, POSE.rest, Math.max(back, 1 - reach)), yaw: -45, pitch: -20, roll: -138, elbow: [elbow[0], elbow[1]], t, l: 0.3, r: 0.9, top: 0.7, shade: 0.7 });
}
const contact = (ctx, k, flat, a) => form(ctx, [[-1.5 * k, 0.1 * k], [1.35 * k, 0.12 * k], [1.2 * k, -1.7 * flat * k], [-1.7 * k, -1.8 * flat * k]], `rgba(5,16,20,${0.55 * a})`);

/** The whole picture. count = how many sheets have landed, tip 0..1 = the stack loses its balance and slides towards us */
export function deskPicture(ctx, t, s, { count = COUNT, tip = 0 } = {}) {
  const m = when(s);
  const cam = cameraAt(t, m);
  wall(ctx, cam);
  const seated = t > m.back - 0.1; // until then the stack hides her
  const she = seated ? doctor(ctx, cam, t, m) : null;
  desk(ctx, cam);
  lamp(ctx, cam);
  const taken = taking(t, m);
  if (count >= 1) shadow(ctx, cam, CORNERS.map(([a, b]) => lies(a, b, 0)), Math.floor(count) * THICK);
  const slides = (i) => 2.6 * tip * (i / COUNT) ** 1.6;
  stack(ctx, cam, t, m, { count, out: (i) => slides(i) + (i === TAKEN && seated ? taken.out : 0) });
  if (seated) {
    notes(ctx, cam, t, m, slides);
    takes(ctx, cam, t, m, she, taken);
  }
  numbersOnTheLeft(ctx, t, m, s);
  const [cupX, cupY, cupK] = cam.put([-3.2, -0.5, -4.1]);
  const size = (cupK * 1.05) / 440;
  ctx.drawImage(mug(), cupX - 300 * size, cupY - 560 * size, 760 * size, 620 * size);
}
export const sceneStack = (ctx, t, s) => deskPicture(ctx, t, s);

/** 3.31 → 3.32: the paper leaves its hills, comes at us and lands as one neat stack */
const FLYING = memo('paper in the air', () => {
  const random = prng(331);
  return Array.from({ length: 96 }, (_, i) => {
    const [x, y, turn, tone, late, size] = Array.from({ length: 6 }, random);
    const [column, row] = [i % 12, Math.floor(i / 12)];
    return { from: [mix(-60, W + 60, x), mix(330, 1120, y)], mid: [(column + 0.5) * 174 - 84 + 60 * (x - 0.5), (row + 0.5) * 150 - 60 + 60 * (y - 0.5)], turn: (turn - 0.5) * 2.4, tone, late, size: mix(0.9, 1.25, size), i };
  });
});
/** kind 0 to 2 = in the light of the noodle hall, 3 to 5 = in the evening on the street */
export const flyingSheet = (kind) => art(`flying study ${kind}`, 300, 400, (c) => {
  const evening = kind > 2;
  form(c, my.box(0, 0, 300, 400), ['#cdbba6', '#b7a2b0', '#a58db0', '#a9b4c0', '#8496b4', '#6c82a8'][kind], sh(0, 0, 260, 240, evening ? '#f4e6b0' : '#efe0c0', 0.8), sh(320, 420, 80, 160, evening ? '#2f4a7c' : '#5b4680', 0.7));
  c.fillStyle = 'rgba(43,34,80,.5)';
  for (let k = 0; k < 11; k++) c.fillRect(36, 60 + k * 28, k % 4 === 3 ? 130 : 228, 8);
}, 1.4);
const paperFlies = (next) => ({
  k: 'fn',
  lead: 0.62,
  dur: 1.45,
  fn(ctx, u, before, after, t) {
    const m = when(next);
    const cam = cameraAt(t, m);
    const landed = FLYING.map(({ i, late }) => lin(0.42 + 0.34 * (i / 96) ** 0.8 + 0.03 * late, 0.62 + 0.37 * (i / 96) ** 0.8, u));
    if (u < 0.4) before(ctx);
    else deskPicture(ctx, t, next, { count: Math.min(COUNT, landed.filter((v) => v >= 1).length * (COUNT / 96)) });
    const order = [...FLYING].reverse();
    for (const { from, mid, turn, tone, late, size, i } of order) {
      const rise = s2(lin(0.1 * late, 0.32 + 0.07 * late, u));
      const land = s2(landed[i]);
      if (rise <= 0 || land >= 1) continue;
      const [ex, ey, ek] = cam.put(lies(0.5, 0, i * (COUNT / 96) * THICK));
      const [x, y] = [mix(mix(from[0], mid[0], rise), ex, land), mix(mix(from[1], mid[1], rise), ey, land)];
      const big = mix(mix(0.12, 1.25 * size, rise), (ek * 3) / 300, land);
      ctx.save();
      ctx.translate(x, y - 90 * Math.sin(Math.PI * land));
      ctx.rotate(mix(turn * mix(0.4, 0.3, rise) + 0.2 * Math.sin(u * 5 + i), 0, land));
      ctx.scale(big, big * mix(1, 0.03, land));
      ctx.drawImage(flyingSheet(Math.floor(tone * 3)), -150, -200, 300, 400);
      ctx.restore();
    }
    const between = s2(lin(0.06, 0.36, u)) * (1 - s2(lin(0.55, 0.95, u))); // hanging in front of the lens the sheets are in their own shade: pale paper everywhere flashed
    if (between > 0) {
      ctx.save();
      ctx.globalAlpha *= between;
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = '#8c7fc2';
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if (u >= 0.4) numbersOnTheLeft(ctx, t, m, next); // nothing flies in front of the words
  },
});

export { paperFlies };
export const stackShots = (out) => [{ id: '3.32', draw: sceneStack, out, fast: (s) => [[s.w('By twenty'), s.w('one in six')]] }];
/** For the way out of it: the stack as it stands at the end, and the camera */
export const atTheEnd = { cameraAt: (t, s) => cameraAt(t, when(s)), lies, TOP };
