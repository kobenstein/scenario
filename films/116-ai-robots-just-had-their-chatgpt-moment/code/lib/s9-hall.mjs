// 9.02: aisle after aisle the light under the roof goes out until only the narrow lights at the foot of the shelves are left. 9.03: the same aisles from straight above are a loom.
import { clamp, form, H, halo, lin, mix, mixHex, prng, rgba, s2, sh, W } from '../../../../bausatz/index.mjs';
import { came, crate, glowLines, graded, kept, KRAFT, lay, STEELS, TAR, within } from './s9.mjs';
import { eye, seen, solid, spots } from './s1.mjs';
import { part, plank } from './matter.mjs';
import { ROBOT_STRIDE, robotF, robotT, SHELL } from './signs.mjs';

// ── the hall, in metres: shelves on both sides of a middle aisle, in three blocks with cross aisles between them ──
const [FIRST, WIDE, PITCH, TALL] = [1.8, 2.1, 5.5, 2.7];
const SIDE = 7; // shelves on each side
const ROOF = 15.5;
const END = 92;
const BLOCKS = [[62, 86], [33, 57], [2, 28]];
const EDGE = FIRST + PITCH * SIDE + 1.5;
/** Where the lights at the foot of the shelves run */
const FEET = Array.from({ length: 2 * SIDE }, (_, i) => (i < SIDE ? -(FIRST + PITCH * (SIDE - 1 - i)) : FIRST + PITCH * (i - SIDE)));
const LOOK = {
  bright: { floor: [[0, '#5b5f9c'], [0.4, '#9a96c4'], [0.75, '#dccfd8'], [1, '#fff3d8']], top: '#c9bfd6', face: '#54508a', post: '#39427f', cartons: ['#c99a78', '#e0b48a', '#b9866e', '#d8c3b4', '#a5a0c8', '#efd9ae'], roof: '#7d80b4', beam: '#565b98', far: '#a9a3c9' },
  dark: { floor: [[0, '#070b2a'], [0.4, '#0d1642'], [0.75, '#1b3a72'], [1, '#2f8fae']], top: '#141d52', face: '#080d30', post: '#141e55', cartons: ['#2a2a5e', '#343063', '#24295c', '#3a3a70', '#1f2a60', '#453b68'], roof: '#0a1038', beam: '#060a28', far: '#0e1748' },
};
/** name = 'bright' | 'dark' · blocks = [[from, to], …] in metres, the far one first · end = where the last wall stands · only = 'room' | 'shelves' paints one of the two, so that something can lie on the floor between them */
export function hallOf(c, S, name, { blocks = BLOCKS, end = END, only = null } = {}) {
  if (only !== 'shelves') roomOf(c, S, name, end);
  if (only === 'room') return;
  const random = prng(9021);
  for (const [z0, z1] of blocks) {
    for (let k = SIDE - 1; k >= 0; k--) {
      for (const side of [-1, 1]) shelf(c, S, side, FIRST + PITCH * k, z0, z1, LOOK[name], random, name === 'dark');
    }
  }
}
function roomOf(c, S, name, END) {
  const look = LOOK[name];
  const dark = name === 'dark';
  const [cx, hy] = S.to(0, S.h, END);
  // roof with its beams, then the far wall
  form(c, plank(-120, -120, W + 240, hy + 160), look.roof, sh(0, -100, 0, hy, mixHex(look.roof, look.beam, 0.8), 0.8));
  for (let z = END; z > 4; z -= 6) solid(c, S, [[-EDGE, ROOF - 0.3, z], [EDGE, ROOF - 0.3, z], [EDGE, ROOF - 1.3, z], [-EDGE, ROOF - 1.3, z]], look.beam);
  solid(c, S, [[-EDGE, 0, END], [EDGE, 0, END], [EDGE, ROOF, END], [-EDGE, ROOF, END]], look.far, sh(cx, S.to(0, ROOF, END)[1], cx, S.to(0, 2, END)[1], look.roof, 0.7));
  // floor
  const value = dark ? spots(0.12, [cx, hy + 190, 900, 200, 0.2], [cx, 1050, 700, 260, 0.12]) : spots(0.42, [cx, hy + 260, 1100, 300, 0.42], [cx, 1080, 800, 300, 0.2]);
  within(c, (d) => seen(S, [[-EDGE, 0, -60], [EDGE, 0, -60], [EDGE, 0, END], [-EDGE, 0, END]]).forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)), () => graded(c, value, look.floor));
  for (const side of [-1, 1]) solid(c, S, [[side * EDGE, 0, END], [side * EDGE, 0, -60], [side * EDGE, ROOF, -60], [side * EDGE, ROOF, END]], look.far, sh(side < 0 ? -100 : W + 100, 0, cx, 0, look.beam, 0.8));
  // lamps under the roof, a row across every six metres
  for (let z = END - 4; z > 5; z -= 6) {
    for (let k = -3; k <= 3; k++) {
      const x = k * 11;
      if (!dark) halo(c, ...S.to(x, ROOF - 1.6, z), 90 + 1500 / (z + 4), '#fff0cf', 0.4, { flat: 0.6 });
      solid(c, S, [[x - 3.6, ROOF - 1.7, z], [x + 3.6, ROOF - 1.7, z], [x + 3.6, ROOF - 1.7, z - 0.9], [x - 3.6, ROOF - 1.7, z - 0.9]], dark ? '#1c2760' : '#fffbea');
    }
  }
}
function shelf(c, S, side, near, z0, z1, look, random, dark) {
  const [x, back] = [side * near, side * (near + WIDE)];
  const start = Math.max(z0, 1.2);
  const face = (a, b, y0, y1) => [[x, y0, a], [x, y0, b], [x, y1, b], [x, y1, a]];
  solid(c, S, [[x, 0, start], [back, 0, start], [back, TALL, start], [x, TALL, start]], look.post, sh(...S.to(x, 0, start), ...S.to(back, 0, start), look.face, 0.6));
  solid(c, S, face(start, z1, 0, TALL), look.face);
  for (let level = 0; level < 3; level++) {
    const foot = 0.22 + level * 0.84;
    for (let z = z1 - 0.2; z > start + 0.2;) {
      const long = 0.5 + 0.75 * random();
      if (random() > 0.12) solid(c, S, face(Math.max(start, z - long), z, foot, foot + 0.42 + 0.3 * random()), look.cartons[Math.floor(random() * 6)]);
      z -= long + 0.08;
    }
    solid(c, S, face(start, z1, foot - 0.09, foot), look.post);
  }
  if (dark) solid(c, S, face(start, z1, 0, 0.7), rgba('#1c86a8', 0.4));
  solid(c, S, [[x, TALL, start], [back, TALL, start], [back, TALL, z1], [x, TALL, z1]], look.top, sh(...S.to(x, TALL, z1), ...S.to(x, TALL, z0), look.face, 0.25));
  for (let z = z1 - 0.4; z > start + 0.5; z -= 1.5) { // cartons on top
    if (random() < 0.4) continue;
    const [a, b] = [x + side * (0.2 + 0.7 * random()), back - side * 0.2];
    const tint = look.cartons[Math.floor(random() * 6)];
    const rise = TALL + 0.35 + 0.3 * random();
    solid(c, S, [[a, TALL, z - 1], [a, TALL, z], [a, rise, z], [a, rise, z - 1]], mixHex(tint, look.face, 0.45));
    solid(c, S, [[a, TALL, z - 1], [b, TALL, z - 1], [b, rise, z - 1], [a, rise, z - 1]], mixHex(tint, look.face, 0.2));
    solid(c, S, [[a, rise, z - 1], [b, rise, z - 1], [b, rise, z], [a, rise, z]], mixHex(tint, look.top, 0.4));
  }
}
const S = eye({ at: [0, -7], h: 10.2, yh: 400, f: 1080 });
const hall = (name) => kept(`hall ${name}`, (c) => hallOf(c, S, name));
/** The narrow lights at the foot of the shelves as pairs on the screen: behind every block they stop for the cross aisle */
export const footLights = (S, blocks) => FEET.flatMap((x) => blocks.map(([z0, z1]) => seen(S, [[x, 0.06, z0], [x, 0.06, z1]]))).filter((pair) => pair.length > 1);
export const thin = ([a, b]) => Math.min(9, 0.7 + Math.abs(b[1] - a[1]) * 0.014);

/** Outline of the hall at a distance z: everything inside lies behind it */
const crossing = (z) => {
  const [a, b] = [S.to(-EDGE, ROOF, z), S.to(EDGE, 0, z)];
  return [a[0], a[1], b[0] - a[0], b[1] - a[1]];
};
const WALKERS = [[0, 34, -1, 0], [-4.6, 66, -1, 0.4], [4.7, 44, 1, 0.2], [10.2, 56, -1, 0.7], [-10, 48, 1, 0.5], [0.4, 74, 1, 0.9]];
function lowering(ctx, t, s) {
  const w = s.w('lights');
  const low = clamp((t - w + 0.25) / 1.35); // from the first lamp to the last
  lay(ctx, hall('bright'));
  const front = mix(END, 4, low ** 0.8);
  const steps = 16; // the dark comes in so many small steps, wider the farther away they are, that nobody sees an edge
  const share = (i) => s2(i / steps);
  if (low >= 1) lay(ctx, hall('dark'));
  else if (low > 0) for (let i = 0; i < steps; i++) {
    const z = front * 1.05 ** i;
    if (z < END) within(ctx, (c) => c.rect(...crossing(z)), () => lay(ctx, hall('dark'), (share(i + 1) - share(i)) / (1 - share(i))));
  }
  const glow = came(t, w + 0.35, 1.1);
  glowLines(ctx, footLights(S, BLOCKS), { on: glow, w: thin });
  for (const [x, z, way, phase] of WALKERS) {
    const at = z + way * 1.25 * (t - s.a) + 2 * phase;
    const k = S.size(x, at);
    const tone = low > 0.5 ? SHELL.moon : SHELL.day;
    halo(ctx, ...S.to(x, 0, at), 2.2 * k, '#37bde0', 0.6 * glow, { flat: 0.35 });
    robotF(ctx, ...S.to(x, 0, at), 1.6 * k, { who: tone, back: way > 0, ph: (1.25 * t) / (ROBOT_STRIDE * 1.6) + phase, amp: 1, mind: 1, eye: 1, left: { to: [-90, -520], bend: -1, pose: 'flat' }, right: { to: [90, -520], bend: 1, pose: 'flat' } });
    crate(ctx, S.to(x, 0, at)[0], S.to(x, 0.72, at)[1], 0.62 * k, 0.42 * k, { light: low > 0.5 ? KRAFT.night : KRAFT.dawn, label: false });
  }
}
/** A steel beam right in front of the lens, and we slowly sink past it */
function beam(ctx, t, s) {
  const y = mix(-70, -150, lin(s.a - 0.6, s.b, t));
  part(ctx, plank(-140, y, W + 280, 110), TAR, [960, 900], { edge: 0.08 });
  for (let i = 0; i < 9; i++) form(ctx, plank(60 + i * 226, y + 70, 16, 16, 8), rgba('#8ea2ee', 0.5));
}

// ── 9.03: the loom ──
const GAP = 146;
const WARP = Array.from({ length: 2 * SIDE }, (_, i) => W / 2 + (i - SIDE + 0.5) * GAP);
const [LANE, ROW] = [186, 88]; // from one shuttle to the next, and from row to row in the finished cloth
const REED = 610; // here the comb beats the row into the cloth
const PULSE = 0.8; // seconds from row to row
const YARN = [KRAFT.night, KRAFT.night, KRAFT.warm, KRAFT.night, TAR, KRAFT.night, STEELS];
const beat = (p) => Math.floor(p) + s2(clamp((p - Math.floor(p)) * 1.5));
const rowY = (p) => (p < 3 ? REED - (3 - p) * LANE : REED + (p - 3) * ROW);
/** One parcel lying across a warp thread */
function stitch(c, x, y, tone, grown) {
  const [w, h] = [196 * mix(0.6, 1, grown), 66 * mix(0.6, 1, grown)];
  form(c, plank(x - w / 2 + 7, y - h / 2 + 12, w, h, 6), rgba('#04061c', 0.5));
  part(c, plank(x - w / 2, y - h / 2, w, h, 5), tone, [500, -600], { edge: 0.05, wrap: 0.5, dark: 0.5 });
  form(c, plank(x - w * 0.055, y - h / 2, w * 0.11, h, 1), rgba(tone.lit, 0.35));
  form(c, plank(x + w * 0.17, y - h * 0.2, w * 0.2, h * 0.4, 2), rgba('#f3efe2', 0.5));
}
const loomFloor = () => kept('loom', (c) => {
  graded(c, spots(0.16, [960, 200, 1200, 420, 0.24], [300, 700, 800, 500, 0.12]), [[0, '#050824'], [0.4, '#0c1645'], [0.8, '#1a3270'], [1, '#2a5a90']]);
  for (const x of WARP) form(c, plank(x - 34, -120, 68, H + 240), rgba('#0a1138', 0.6), sh(x - 34, 0, x + 6, 0, '#2a5c98', 0.35));
});
const rowsAt = (t, s) => {
  const now = (t - s.a) / PULSE + 0.5;
  return Array.from({ length: 13 }, (_, i) => ({ n: Math.floor(now) - i, p: beat(now) - (Math.floor(now) - i), raw: now - (Math.floor(now) - i) }));
};
/** Where the shuttle of row n is, 0..1 across the frame. raw = rows since it set out */
const shuttleX = (n, raw) => {
  const u = lin(-0.1, 2.7, raw);
  return n % 2 ? mix(W + 330, -330, u) : mix(-330, W + 330, u);
};
export const BOX_TOP = 128; // the carton a shuttle carries
function loom(ctx, t, s) {
  lay(ctx, loomFloor());
  const rows = rowsAt(t, s);
  const parcels = (over) => {
    for (const { n, p, raw } of rows) {
      const y = rowY(p);
      if (y > H + 160) continue;
      WARP.forEach((x, i) => {
        if (((i + n) % 2 + 2) % 2 !== (over ? 0 : 1)) return;
        const front = shuttleX(n, raw); // it leaves a parcel on every thread it has passed
        const grown = raw >= 2.8 ? 1 : n % 2 ? 1 - lin(x - 150, x - 60, front) : lin(x + 60, x + 150, front);
        if (grown <= 0) return;
        const tone = YARN[(((Math.abs(i - 6.5) + Math.abs(((n % 8) + 8) % 8 - 4)) | 0) % 7)];
        ctx.save();
        if (!over) ctx.globalAlpha *= 0.55;
        stitch(ctx, x, y, tone, grown);
        ctx.restore();
      });
    }
  };
  parcels(false);
  glowLines(ctx, WARP.map((x) => [[x, -120], [x, H + 120]]), { w: 9, wide: 5 });
  parcels(true);
  // the comb that beats every new row down
  const now = (t - s.a) / PULSE + 0.5;
  const push = 26 * Math.sin(Math.PI * clamp((now - Math.floor(now)) * 1.5));
  const y = REED - 74 + push;
  form(ctx, plank(-140, y + 10, W + 280, 40), rgba('#04061c', 0.45));
  part(ctx, plank(-140, y, W + 280, 30, 8), STEELS, [500, -900], { edge: 0.12 });
  for (let i = 0; i < 2 * SIDE + 1; i++) part(ctx, plank(W / 2 + (i - SIDE) * GAP - 7, y + 14, 14, 46, 6), STEELS, [500, -900]);
  for (const row of rows) shuttle(ctx, t, row);
}
export function shuttle(ctx, t, { n, p, raw }) {
  if (raw < -0.1 || raw > 2.75) return;
  const [x, y] = [shuttleX(n, raw), rowY(p)];
  const way = n % 2 ? -1 : 1;
  const ph = (way * x) / (ROBOT_STRIDE * 470);
  halo(ctx, x, y, 300, '#37bde0', 0.42, { flat: 0.7 });
  form(ctx, plank(x - 105, y - 62, 210, 150, 70), rgba('#04061c', 0.42));
  robotT(ctx, x, y, 470, { angle: way > 0 ? 0 : Math.PI, who: SHELL.moon, lamp: [500, -600], ph, amp: 1, mind: 1, left: { to: [235, -72], pose: 'flat' }, right: { to: [235, 72], pose: 'flat' } });
  crateTop(ctx, x + way * 116, y, BOX_TOP);
}
/** A carton straight from above */
export function crateTop(ctx, x, y, w, light = KRAFT.warm) {
  part(ctx, plank(x - w / 2, y - w / 2, w, w, 4), light, [x - 400, y - 800], { edge: 0.04, wrap: 0.5, dark: 0.45 });
  form(ctx, plank(x - w * 0.055, y - w / 2, w * 0.11, w, 1), rgba(light.lit, 0.5));
  form(ctx, plank(x + w * 0.14, y + w * 0.1, w * 0.26, w * 0.2, 2), rgba('#f3efe2', 0.6));
}

/** 9.02 → 9.03: we rise under the roof and look down, the lights on the floor swing upright and are the threads of the loom */
const tipOver = () => ({ k: 'fn', lead: 0.62, dur: 1.15, fn(ctx, u, before, after) {
  const v = s2(u);
  const dusk = Math.min(lin(0, 0.42, u), 1 - lin(0.52, 1, u)) * 0.97;
  const cloth = u > 0.47;
  ctx.save();
  if (cloth) after(ctx);
  else {
    ctx.translate(0, 420 * s2(lin(0, 0.6, u)));
    before(ctx);
  }
  ctx.restore();
  form(ctx, plank(-120, -120, W + 240, H + 240), rgba('#070d33', Math.round(dusk * 32) / 32));
  const on = lin(0, 0.12, u) * (1 - lin(0.86, 1, u));
  const swung = FEET.map((x, i) => {
    const [a, b] = seen(S, [[x, 0.06, -4], [x, 0.06, BLOCKS[0][1]]]);
    const down = 420 * s2(lin(0, 0.6, u)) * (1 - v);
    return [[mix(a[0], WARP[i], v), mix(a[1] + down, H + 120, v)], [mix(b[0], WARP[i], v), mix(b[1] + down, -120, v)]];
  });
  glowLines(ctx, swung, { on, w: () => mix(4, 9, v) });
} });

/** The carton through which 9.03 leaves: [x, y, half width] */
export const lastBox = (t, s) => {
  const leaving = rowsAt(s.b - 0.2, s).filter(({ raw }) => raw > 0.2 && raw < 2.5).sort((a, b) => Math.abs(shuttleX(a.n, a.raw) - W / 2) - Math.abs(shuttleX(b.n, b.raw) - W / 2))[0].n;
  const row = rowsAt(t, s).find(({ n }) => n === leaving);
  return [shuttleX(row.n, row.raw) + (row.n % 2 ? -116 : 116), rowY(row.p), BOX_TOP / 2];
};

export const partHall = (toBox) => [
  { id: '9.02', way: [960, 420, 560],
    draw(ctx, t, s) {
      lowering(ctx, t, s);
      beam(ctx, t, s);
    },
    out: tipOver },
  { id: '9.03', draw: loom, out: toBox },
];