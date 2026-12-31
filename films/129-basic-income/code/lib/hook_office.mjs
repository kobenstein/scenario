// The first pictures of the hook: the hall where a machine works at your desk (H.01), and the desks that become a tower (H.05, H.06).
import { art, bk, blob, canvas, castShadow, clamp, flatLook, form, H, halo, lin, memo, mix, orbitStage, osc, P, personF, plate, q4, rgba, s2, sh, stage, type, W, words, spoken, xo } from '../../../../bausatz/index.mjs';
import { aiFigure, chances, crowd, densityFor, machine, mug, placed, stamp, TONE } from './signs.mjs';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

// ── H.01 · your desk, and what sits over it ──
const HALL = stage({ h: 1.45, d: 6.5, yh: 470 });
const DISC = { x: 0.95, y: 2.36, z: 0, r: 292 };
const LAMP = HALL.pt(DISC.x, DISC.y, DISC.z);
const STRIP = { x: 0.95, w: 1.06, top: 0.78, z: -0.56 }; // the paper: over the edge of the desk and along the floor to us
const FLOOR_Y = HALL.Y(0, 13);
const hallBack = () => memo('129 hall', () => plate(W, H, (x, y) => {
  const near = Math.hypot(x - LAMP[0], (y - LAMP[1]) * 1.1);
  return 0.09 + 0.62 * Math.exp(-((near / 560) ** 1.35)) + 0.05 * (y > 300 && y < FLOOR_Y ? 1 : 0);
}, [[0, P.ink], [0.18, '#0c1444'], [0.45, '#123a72'], [0.75, '#1f7fa0'], [1, '#6fd3e6']], { grain: 0.3 }));
const hallFloor = () => memo('129 hall floor', () => plate(W, H - FLOOR_Y, (x, y) => {
  const depth = (HALL.h * HALL.f) / Math.max(1, y + FLOOR_Y - HALL.yh);
  const across = (x - W / 2) / (HALL.f / depth);
  const away = Math.hypot(across - DISC.x, depth - HALL.d);
  return 0.08 + 0.72 * Math.exp(-((away / 2.7) ** 1.5));
}, [[0, P.ink], [0.25, '#0c1444'], [0.55, '#15497f'], [0.85, '#2c94b4'], [1, '#8fe0ee']], { grain: 0.3, seed: 3 }));

/** When the stamp comes down. The strip moves on by one slip between two hits. */
const HITS = [-0.25, 0.85, 1.75, 2.62];
const SLIP = 0.78; // metres of one pay slip
const slipArt = () => art('129 pay strip', 530, 390 * 5, (c) => {
  const [paper, lit, dark] = TONE.paper;
  form(c, rect(0, 0, 530, 1950), paper, sh(-30, 0, 220, 0, lit, 0.8), sh(570, 0, 400, 0, dark, 0.5));
  for (let i = 0; i < 5; i++) {
    const y = i * 390;
    type(c, 'PAY SLIP', 40, y + 76, { size: 48, font: 'sans', weight: 700, sp: 9, color: '#3a3060' });
    c.fillStyle = rgba('#3a3060', 0.45);
    c.fillRect(40, y + 98, 450, 4);
    type(c, 'RENT', 265, y + 300, { size: 226, align: 'center', color: '#2a2146' });
    c.setLineDash([12, 12]);
    c.strokeStyle = rgba('#3a3060', 0.55);
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(0, y + 386);
    c.lineTo(530, y + 386);
    c.stroke();
    c.setLineDash([]);
    for (const x of [14, 516]) for (let k = 0; k < 10; k++) form(c, (q) => q.arc(x, y + 20 + k * 39, 6, 0, 7), rgba('#3a3060', 0.45));
  }
}, 1.5);

/** The same strip pressed flat for the floor, where one slip is only about 90 px deep: shrunk once and well, so the letters keep smooth edges */
const FLAT = 0.34;
const flatSlip = () => memo('129 pay strip flat', () => {
  let picture = slipArt();
  for (const share of [0.58, FLAT]) {
    const [next, c] = canvas(530, Math.round(1950 * share));
    c.imageSmoothingQuality = 'high';
    c.drawImage(picture, 0, 0, next.width, next.height);
    picture = next;
  }
  return picture;
});

/** Outline of the whole visible strip on the screen, for the way into H.02 */
export const stripOutline = () => {
  const k = HALL.k(STRIP.z);
  const [x, y] = HALL.pt(STRIP.x, STRIP.top, STRIP.z);
  const half = (STRIP.w / 2) * k;
  const z = -2.62;
  const [nx, ny] = [HALL.X(STRIP.x, z), HALL.Y(0, z)];
  const wide = (STRIP.w / 2) * HALL.k(z);
  return [[x - half, y], [x + half, y], [x + half, HALL.Y(0, STRIP.z)], [nx + wide, ny], [nx - wide, ny], [x - half, HALL.Y(0, STRIP.z)]];
};

function desk(ctx, S, x, z, wide, colours, legs = true) {
  const [base, lit, dark] = colours;
  const k = S.k(z);
  const [px, py] = S.pt(x, 0.76, z - 0.5);
  const near = S.k(z - 0.5);
  form(ctx, [S.pt(x - wide / 2, 0.76, z + 0.5), S.pt(x + wide / 2, 0.76, z + 0.5), S.pt(x + wide / 2, 0.76, z - 0.5), S.pt(x - wide / 2, 0.76, z - 0.5)], base, sh(px, py - 0.4 * k, px, py + 0.3 * k, lit, 0.95));
  form(ctx, rect(px - (wide / 2) * near, py, wide * near, 0.055 * near), lit, sh(px + 0.9 * wide * near, 0, px, 0, dark, 0.8));
  if (!legs) return;
  form(ctx, rect(px - (wide / 2 - 0.06) * near, py + 0.055 * near, (wide - 0.12) * near, 0.5 * near), dark, sh(0, py, 0, py + 0.3 * near, base, 0.55));
  for (const side of [-1, 1]) form(ctx, rect(px + side * (wide / 2 - 0.08) * near - 0.035 * near, py + 0.05 * near, 0.07 * near, 0.71 * near), dark, sh(0, py, 0, py + 0.6 * near, base, 0.7));
}

/** What the way into H.02 carries itself, so the hall leaves it out for that moment */
export const carried = { strip: false };

export function hallShot(ctx, t, s) {
  const hit = HITS.findLast((when) => t >= when) ?? HITS[0];
  const next = HITS.find((when) => t < when) ?? Infinity;
  const drop = t > next - 0.16 ? lin(next - 0.16, next, t) ** 2 : 1 - q4(lin(hit + 0.08, hit + 0.42, t)); // 1 = the stamp is down
  const moved = HITS.reduce((sum, when) => sum + q4(lin(when + 0.34, when + 0.78, t)), 0);
  const push = s2(lin(s.a, s.b, t));
  ctx.save();
  ctx.translate(960, 560);
  ctx.scale(1 + 0.045 * push, 1 + 0.045 * push);
  ctx.translate(-960 - 14 * push, -560);
  ctx.drawImage(hallBack(), 0, 0);
  // beams of the ceiling run to the vanishing point
  for (const [x, z] of [[-9, 0], [-5.4, 0], [5.6, 0], [9.4, 0]]) form(ctx, [HALL.pt(x, 4.6, -1), HALL.pt(x + 0.5, 4.6, -1), HALL.pt(x + 0.5, 4.6, 13), HALL.pt(x, 4.6, 13)], '#0a1140', sh(LAMP[0], LAMP[1], LAMP[0] + 760 * Math.sign(x), LAMP[1], '#1d5c8c', 0.55));
  // the far desks: the same machines are still dark
  for (const [z, xs] of [[9.5, [-7.6, -4.4, -1.2, 5.2, 8.4]], [4.6, [-5.4, -2.35, 4.5, 7.4]]]) {
    for (const x of xs) {
      const k = HALL.k(z);
      const [px, py] = HALL.pt(x, 0, z);
      form(ctx, rect(px - 0.02 * k, 0, 0.04 * k, py - 2.6 * k), '#0b1546');
      machine(ctx, px, py - 2.05 * k + osc(t, 2, x), 0.62 * k, { on: 0.22 + 0.1 * Math.sin(t * 0.8 + x), glow: 0.5 });
      desk(ctx, HALL, x, z, 1.9, ['#13246a', '#2c6b9c', '#0a1140']);
      form(ctx, rect(px - 0.3 * k, py - 1.22 * k, 0.6 * k, 0.4 * k), '#0b1546', sh(px - 0.3 * k, py - 1.3 * k, px, py - k, '#1f4f86', 0.7));
    }
    if (z > 5) ctx.drawImage(hallFloor(), 0, FLOOR_Y);
  }
  // the machine over your desk
  halo(ctx, LAMP[0], LAMP[1] + 200, 900, P.c2, 0.32);
  form(ctx, rect(LAMP[0] - 17, -80, 34, 200), '#0d3a5c', sh(LAMP[0] + 20, 0, LAMP[0] - 6, 0, P.c3, 0.8));
  const k = HALL.k(0);
  const deskY = HALL.Y(0.78, -0.1);
  desk(ctx, HALL, 0.95, 0, 3.1, ['#1f6f92', '#a5ecf4', '#0c2350']);
  const head = mix(deskY - 128, deskY - 26, drop) - 0.02 * k;
  form(ctx, rect(LAMP[0] - 21, LAMP[1] + DISC.r - 40, 42, head - LAMP[1] - DISC.r + 50), '#2c94b4', sh(LAMP[0] - 24, 0, LAMP[0] + 8, 0, P.c0, 0.9), sh(LAMP[0] + 28, 0, LAMP[0], 0, P.c5, 0.8));
  machine(ctx, LAMP[0], LAMP[1] - 5 * drop, DISC.r, { t, glow: 0.75 });
  // the paper goes over the edge and along the floor to us
  if (!carried.strip) paperStrip(ctx, moved);
  // stamp, nameplate, mug
  form(ctx, (q) => q.roundRect(LAMP[0] - 92, head, 184, 34, 8), '#1f7fa0', sh(0, head - 6, 0, head + 24, P.c0, 0.9), sh(LAMP[0] + 100, 0, LAMP[0] + 30, 0, P.c5, 0.75));
  const [nx, ny] = HALL.pt(2.05, 0.76, -0.2);
  form(ctx, [[nx - 62, ny - 48], [nx + 62, ny - 48], [nx + 72, ny], [nx - 72, ny]], TONE.brass[0], sh(nx - 80, 0, nx + 20, 0, '#e8fbff', 0.8), sh(nx, ny + 6, nx, ny - 24, TONE.brass[2], 0.7));
  type(ctx, 'YOU', nx, ny - 11, { size: 38, align: 'center', color: '#1a1444' });
  mug(ctx, ...HALL.pt(-0.18, 0.77, -0.1), 74, { flip: true });
  // you
  const X = -1.52;
  const Z = -1.9;
  const feet = HALL.pt(X, 0, Z);
  const tall = 1.75 * HALL.k(Z);
  const figure = { t, back: 1, away: 0.75, turn: 0.3, nod: 0.25, arms: 'down', lean: osc(t, 6) };
  castShadow(ctx, HALL, X, Z, { light: [DISC.x, DISC.y, 0], tip: [feet[0] - 560, 1180], col: '#070d33', a: 0.9, fig: (q) => personF(q, 0, 0, 1000, { ...figure, look: flatLook('#070d33') }) });
  personF(ctx, ...feet, tall, { ...figure, l: 0.05, r: 1, shade: 0.75 });
  halo(ctx, feet[0] + 118, feet[1] - tall * 0.62, 210, P.c1, 0.28);
  // the edge of a partition right in front of the lens
  form(ctx, [[1690, -40], [1960, -40], [1960, 1120], [1742, 1120]], '#060a26', sh(1680, 0, 1790, 0, '#1f6f92', 0.8));
  ctx.restore();
}
/** The printed strip: a little on the desk, over its edge, then on the floor. moved = how many slips it has run */
function paperStrip(ctx, moved) {
  const paper = slipArt();
  const at0 = STRIP.w * (paper.height / paper.width);
  const slip = ((moved * SLIP) % SLIP) / at0;
  const kz = HALL.k(STRIP.z);
  const [px, py] = HALL.pt(STRIP.x, STRIP.top, STRIP.z);
  const wide = STRIP.w * kz;
  const hang = HALL.Y(0, STRIP.z) - py;
  const share = STRIP.top / at0;
  form(ctx, [HALL.pt(STRIP.x - STRIP.w / 2, STRIP.top, -0.1), HALL.pt(STRIP.x + STRIP.w / 2, STRIP.top, -0.1), [px + wide / 2, py + 1], [px - wide / 2, py + 1]], '#fff3d2', sh(0, py - 60, 0, py - 24, '#b9d8dc', 0.6));
  ctx.drawImage(paper, 0, (0.4 - slip) * paper.height, paper.width, share * paper.height, px - wide / 2, py, wide, hang + 1);
  form(ctx, rect(px - wide / 2, py, wide, hang), null, sh(0, py + hang + 6, 0, py + hang * 0.55, '#7d6a80', 0.55), sh(0, py - 4, 0, py + 22, '#ffffff', 0.7));
  const floorPaper = { x: STRIP.x, z: STRIP.z - 2.3, w: STRIP.w, d: 2.3 };
  const long = (2.3 / at0) * 1950;
  const from = (0.4 - slip + share) * 1950;
  form(ctx, [HALL.pt(STRIP.x - 0.5, 0, STRIP.z), HALL.pt(STRIP.x + 0.62, 0, STRIP.z), HALL.pt(STRIP.x + 0.7, 0, -2.9), HALL.pt(STRIP.x - 0.44, 0, -2.9)], rgba(P.ink, 0.45));
  laySlice(ctx, flatSlip(), from, long, floorPaper);
}
/** The part of the strip that lies on the floor. from, long = rows of the long picture; the slips repeat, so it never runs out */
function laySlice(ctx, picture, from, long, { x, z, w, d }) {
  const shareAt = (y) => clamp((z + d - ((HALL.h * HALL.f) / (y - HALL.yh) - HALL.d)) / d);
  const bottom = Math.min(H + 30, HALL.Y(0, z));
  for (let y = HALL.Y(0, z + d); y < bottom; y++) {
    const [row, next] = [y, y + 1].map((at) => ((from + shareAt(at) * long) / 1950) * picture.height);
    const depth = z + d - shareAt(y + 0.5) * d;
    const high = Math.max(1, next - row);
    ctx.drawImage(picture, 0, row % (picture.height - high), picture.width, high, HALL.X(x - w / 2, depth), y, w * HALL.k(depth), 1.8);
  }
}

// ── H.05, H.06 · desks to the horizon, which stand up and are the floors of a tower ──
const GRID = { x: 4.3, z: 4.4, rows: 15 };
const TOWER = { left: 842, right: 1846, ground: 1012, floors: 6, floor: 154, middle: 1344, step: 164, k: 56 };
/** One desk with whoever has it, in units of a metre × 100. state 'dark' | 'cyan' (the machine works) | 'warm' (a ceiling lamp, people work) */
const cellArt = (state) => (c) => {
  c.translate(170, 300);
  const [base, lit, dark] = { dark: ['#141c58', '#22357c', '#0a0f36'], cyan: ['#1f7fa0', '#c6f6fb', '#0c3560'], warm: ['#b8743c', '#ffe3a0', '#4a2838'] }[state];
  if (state !== 'dark') halo(c, 0, -120, 170, state === 'cyan' ? P.c2 : P.amber, 0.6);
  form(c, rect(-84, -76, 168, 9), lit);
  form(c, rect(-78, -67, 156, 36), base, sh(0, -72, 0, -30, dark, 0.7));
  for (const x of [-78, 70]) form(c, rect(x, -40, 8, 40), dark);
  form(c, rect(-44, -128, 88, 50), dark, sh(-50, -140, 20, -90, base, 0.7));
  if (state !== 'warm') for (let i = 0; i < 4; i++) form(c, rect(-34, -120 + i * 10, [52, 38, 60, 30][i], 4), rgba(state === 'cyan' ? P.c0 : '#5f7fd0', 0.75));
  if (state === 'cyan') placed(c, 0, -214, 1, 0, (q) => machine(q, 0, 0, 62, { glow: 0.7 }));
  if (state === 'dark') placed(c, 0, -214, 1, 0, (q) => machine(q, 0, 0, 62, { on: 0.05, glow: 0 }));
};
const cell = (ctx, state, x, y, k, a) => {
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= a;
  const size = k / 100;
  stamp(ctx, `office ${state}`, 340, 330, cellArt(state), x - 170 * size, y - 300 * size, size, densityFor(size * 1.01));
  ctx.restore();
};
const PEOPLE = 9;
const worker = (ctx, i, x, y, k, a, dashed = 0) => {
  const size = k / 100;
  const n = i === 'you' ? i : ((i % PEOPLE) + PEOPLE) % PEOPLE;
  if (a > 0.01) {
    ctx.save();
    ctx.globalAlpha *= a;
    stamp(ctx, `office worker ${n}`, 100, 190, (c) => personF(c, 50, 180, 172, { ...(n === 'you' ? {} : crowd(n * 3 + 1)), back: 1, l: 1, r: 1 }), x - 50 * size, y - 180 * size, size);
    ctx.restore();
  }
  if (dashed > 0.01) {
    ctx.save();
    ctx.globalAlpha *= dashed;
    stamp(ctx, `office nobody ${n === 'you'}`, 100, 190, (c) => {
      c.translate(50, 180);
      c.strokeStyle = n === 'you' ? P.g1 : P.cream;
      c.lineWidth = 4;
      c.setLineDash([9, 7]);
      c.beginPath();
      blob(c, [[-28, -52, 1], [-23, -98], [-19, -138], [-7, -146], [-11, -160], [0, -174], [11, -160], [7, -146], [19, -138], [23, -98], [28, -52, 1]]);
      for (const side of [-1, 1]) { c.moveTo(side * 14, -50); c.lineTo(side * 12, 0); }
      c.stroke();
    }, x - 50 * size, y - 180 * size, size);
    ctx.restore();
  }
};

const field = () => memo('129 field', () => plate(W, H, (x, y) => 0.16 + 0.4 * Math.exp(-((Math.abs(y - 120) / 260) ** 1.4)) + 0.26 * Math.exp(-((Math.hypot((x - 960) * 0.7, (y - 860) * 1.5) / 460) ** 2)), [[0, P.ink], [0.3, '#0b1240'], [0.6, '#173a7a'], [1, '#3f8fb8']], { grain: 0.26, seed: 7 }));
const nightTown = () => art('129 night town', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.5 * (y / H) ** 1.6 + 0.1 * Math.exp(-((Math.hypot(x - 1340, y - 540) / 700) ** 2)), [[0, P.ink], [0.4, '#101858'], [1, '#33307e']], { grain: 0.26, seed: 8 }), 0, 0);
  const lights = chances(77, 60);
  for (let i = 0; i < 15; i++) {
    const x = -30 + i * 140;
    const h = 170 + 330 * lights[i];
    form(c, rect(x, H - h, 128, h), '#131a58', sh(x + 128, 0, x + 20, 0, '#2c3488', 0.6), sh(0, H, 0, H - 220, '#0b1040', 0.7));
  }
}, 1);

/** The painted fire wall beside the tower: whose warning it is stands there from the first word on */
const wallArt = () => art('129 fire wall', 760, 900, (c) => {
  form(c, rect(0, 0, 760, 900), '#2b2f7c', sh(780, 300, 180, 300, '#c98a56', 0.62), sh(0, 920, 0, 420, '#0f1448', 0.8));
  c.strokeStyle = rgba('#0f1448', 0.42);
  c.lineWidth = 3;
  for (let y = 0; y < 900; y += 30) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(760, y);
    for (let x = (y / 30) % 2 ? 0 : 38; x < 760; x += 76) { c.moveTo(x, y); c.lineTo(x, y + 30); }
    c.stroke();
  }
  form(c, rect(-12, -16, 784, 22), '#454a9c', sh(790, 0, 100, 0, '#e2a263', 0.8));
}, 1);

/**
 * H.05 (up = 0) and H.06 (up = 1) in one: the rows of desks tip up and are the floors of the tower. So the way between them has no seam.
 * a = start of H.05, words of both come from the rows
 */
export function offices(ctx, t, T, when, up) {
  const closer = nearer(t, when);
  ctx.save();
  ctx.translate(AIM[0] * (1 - closer), AIM[1] * (1 - closer));
  ctx.scale(closer, closer);
  drawOffices(ctx, t, T, when, up);
  ctx.restore();
}
const AIM = [40, 600];
/** While the tower stands, the camera goes slowly towards it */
const nearer = (t, when) => 1 + 0.1 * lin(when.a6 + 0.3, when.half + 4.5, t);
/** The lower half of the tower on the screen at t */
export const towerHalf = (t, when) => rect(TOWER.left, TOWER.ground - (TOWER.floors / 2) * TOWER.floor, TOWER.right - TOWER.left, (TOWER.floors / 2) * TOWER.floor).map((point) => point.map((v, axis) => AIM[axis] + (v - AIM[axis]) * nearer(t, when)));
function drawOffices(ctx, t, T, when, up) {
  const m = q4(up);
  ctx.drawImage(nightTown(), 0, 0);
  if (m < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - s2(lin(0.1, 0.85, m));
    ctx.drawImage(field(), 0, 0);
    ctx.restore();
  }
  const back = q4(lin(when.learned - 0.1, when.once + 0.35, t));
  const breath = 0.03 * lin(when.once, when.once + 2, t);
  const S = orbitStage({ at: [0, 0], px: [960, mix(850, 770, back)], k: Math.exp(mix(Math.log(330), Math.log(112), back)) * (1 - breath), tilt: mix(0.2, 0.4, back) });
  // the shell of the tower
  if (m > 0.02) {
    const grown = s2(lin(0.25, 1, m));
    const top = TOWER.ground - TOWER.floors * TOWER.floor;
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.3, 0.9, m));
    const rise = (1 - grown) * 260;
    form(ctx, rect(TOWER.left - 30, top - 30 + rise, TOWER.right - TOWER.left + 60, 1200), '#1a1c5e', sh(TOWER.left - 60, 0, TOWER.left + 60, 0, '#5a5fc0', 0.5));
    for (let i = 0; i < TOWER.floors; i++) {
      const y = TOWER.ground - i * TOWER.floor;
      const gone = i < TOWER.floors / 2 ? s2(lin(0, 0.5, t - when.half - (TOWER.floors / 2 - 1 - i) * 0.42)) : 0;
      form(ctx, rect(TOWER.left, y - TOWER.floor + 14, TOWER.right - TOWER.left, TOWER.floor - 14), '#8a4a3c', sh(0, y - TOWER.floor, 0, y - 20, '#ffcf86', 0.8));
      if (gone > 0) form(ctx, rect(TOWER.left, y - TOWER.floor + 14, TOWER.right - TOWER.left, TOWER.floor - 14), rgba('#0c1244', 0.9 * gone));
    }
    ctx.restore();
  }
  for (let row = GRID.rows - 1; row >= -1; row--) {
    const Z = row * GRID.z;
    if (Z + S.d < 0.9) continue;
    const k0 = S.k(Z);
    const y0 = S.Y(0, Z);
    const inTower = row >= 0 && row < TOWER.floors;
    const reach = Math.min(16, Math.ceil(1000 / (k0 * GRID.x)) + 1);
    const y1 = TOWER.ground - row * TOWER.floor;
    const gone = inTower && row < TOWER.floors / 2 ? s2(lin(0, 0.5, t - when.half - (TOWER.floors / 2 - 1 - row) * 0.42)) : 0;
    for (let n = -reach; n <= reach; n++) {
      const stays = inTower && n >= -3 && n < 3;
      const x = mix(S.X(n * GRID.x, Z), TOWER.middle + (n + 0.5) * TOWER.step, m);
      const y = mix(y0, inTower ? y1 : row < 0 ? 1500 : y1 + 0, m);
      const k = Math.exp(mix(Math.log(k0), Math.log(TOWER.k), m));
      const mine = row === 0 && n === 0;
      const shown = (stays ? 1 : 1 - s2(lin(0.05, 0.6, m))) * (mine ? 1 : 1 - s2(lin(330, 470, k0))); // whoever would pass right in front of the lens is not there yet
      if (shown <= 0.01 || x < -k * 2 || x > W + k * 2) continue;
      const far = Math.hypot(n * GRID.x, Z);
      const lit = mine ? s2(lin(when.once5, when.once5 + 0.4, t)) : s2(lin(0, 0.35, t - when.everywhere - far * 0.0105));
      const warm = s2(lin(0.45, 0.95, m));
      const aside = mix(1.35 * lit + (mine ? 0 : 0.2), 0.62, m) * (n % 2 ? -1 : 1);
      if (mine && m < 0.5) { // its light falls on the floor in front of your desk, and your shadow into the room
        const fresh = lit * (1 - lin(0.1, 0.5, m));
        halo(ctx, x, y + 0.35 * k, 3.1 * k, P.c2, 0.75 * fresh, { flat: 0.3 });
        form(ctx, [[x - 1.86 * k, y - 0.02 * k], [x - 1.54 * k, y - 0.02 * k], [x - 3.1 * k, y + 0.95 * k], [x - 4.1 * k, y + 0.95 * k]], rgba('#050822', 0.6 * fresh));
      }
      ctx.save();
      ctx.globalAlpha *= shown;
      cell(ctx, 'dark', x, y, k, Math.max(1 - warm, gone));
      cell(ctx, 'cyan', x, y, k, lit * (1 - warm));
      cell(ctx, 'warm', x, y, k, warm * (1 - 0.94 * gone));
      if (mine) {
        const you = { t, back: 1, lean: 4 * Math.sin(t), l: 0.6 };
        if (m < 1) personF(ctx, x + mix(-1.7, -0.62, m) * k, y, 1.75 * k, { ...you, turn: 0.5, away: 0.7 });
        else worker(ctx, 'you', x - 0.62 * k, y, k, 1 - gone, gone);
      } else worker(ctx, n * 5 + row * 3 + 90, x + (aside + 0.035 * m * Math.sin(t * 1.3 + n * 2.1 + row)) * k, y + 0.1 * k, k, 1 - gone, gone);
      ctx.restore();
    }
    if (m > 0.3 && inTower) form(ctx, rect(TOWER.left - 30, y1, TOWER.right - TOWER.left + 60, 14), rgba('#2c2f86', s2(lin(0.5, 1, m))), sh(TOWER.left - 40, 0, TOWER.right, 0, '#7f7fd0', 0.4 * s2(lin(0.5, 1, m))));
  }
  if (m <= 0) return;
  // the marks at the tower
  const top = TOWER.ground - TOWER.floors * TOWER.floor;
  const slab = s2(lin(0.6, 1, m));
  ctx.save();
  ctx.globalAlpha *= slab;
  form(ctx, rect(TOWER.left - 44, top - 6, TOWER.right - TOWER.left + 88, 20), '#4a4fae', sh(0, top - 10, 0, top + 12, '#e2a263', 0.6));
  ctx.restore();
  // the wall comes up with the floors
  const wx = 52;
  const wy = mix(1120, 74, xo(lin(0.35, 1, up)));
  ctx.drawImage(wallArt(), wx, wy, 760, 900);
  const say = (from, to, x, y, options) => words(ctx, t, spoken(T, from, to, when.a6 - 0.2, options.map), wx + x, wy + y, options);
  const start = when.a6;
  type(ctx, 'DARIO AMODEI', wx + 48, wy + 128, { size: 104, color: P.g1, a: lin(0.5, 0.8, up) });
  type(ctx, 'ANTHROPIC, WHICH BUILT CLAUDE', wx + 52, wy + 178, { size: 30, font: 'sans', weight: 600, sp: 3, a: lin(0.5, 0.8, up) });
  if (t > start) {
    say('warns', undefined, 48, 292, { size: 70, map: { 0: 'WARNS:' } });
    say('half', undefined, 42, 478, { size: 210, color: P.g1 });
    say('entry-level', 'jobs', 50, 540, { size: 31, font: 'sans', weight: 700, sp: 2, map: { 0: 'OF ALL ENTRY-LEVEL' } });
    say('could be gone', undefined, 48, 646, { size: 88 });
    say('by twenty thirty', undefined, 48, 762, { size: 100, color: P.g1, map: { 1: '2030', 2: '' } });
  }
  halo(ctx, wx + 700, wy + 330, 620, P.amber, 0.22 * slab);
  builtClaude(ctx, t, when);
  machineComes(ctx, t, when);
}
/** What his company built: Claude comes up beside the name on "built", looks up at it, and is gone again before the numbers. It has no part in what happens in the tower. */
function builtClaude(ctx, t, when) {
  const comes = bk(lin(when.built - 0.12, when.built + 0.42, t), 1.3) * (1 - q4(lin(when.half - 0.62, when.half - 0.12, t)));
  if (comes <= 0) return;
  const greets = Math.sin(Math.PI * lin(when.built + 0.25, when.built + 0.95, t));
  const [x, y] = [600, 1030 + 560 * (1 - comes)];
  form(ctx, (q) => q.ellipse(x, 1028, 78 * clamp(comes), 12, 0, 0, 7), rgba('#070d33', 0.6 * lin(0.4, 1, comes)));
  aiFigure(ctx, x, y, 420, { who: 'claude', t, arms: 'hold', raise: 0.62 * greets + 0.05 * greets * Math.sin(t * 16), turn: -0.25, nod: 0.3, tilt: -0.07, glow: 0.7, l: 0.6, r: 1 });
}
const SHAFT = 848; // where the machine hangs, half in front of the tower
/** Any machine, on a cable from the roof: it stops at one floor after the other, shines into it, and nobody sits there any more */
function machineComes(ctx, t, when) {
  const levels = [2, 1, 0].map((i) => TOWER.ground - i * TOWER.floor - 72);
  const stops = levels.map((_, i) => when.half + i * 0.42);
  const start = stops[0] - 1.05;
  if (t < start) return;
  let y = mix(-190, levels[0], q4(lin(start, stops[0] + 0.04, t)));
  for (const i of [1, 2]) y = mix(y, levels[i], s2(lin(stops[i] - 0.26, stops[i] + 0.04, t)));
  y += 5 * Math.sin(Math.max(0, t - stops[2]) * 2.1);
  const x = SHAFT + 7 * Math.sin((t - start) * 2.3) * Math.exp(-0.5 * (t - start));
  form(ctx, rect(x - 5, -120, 10, y + 60), '#0d3a5c', sh(x + 8, 0, x - 4, 0, P.c3, 0.85));
  // the light it throws into the floor it is at
  levels.forEach((level, i) => {
    const shines = s2(lin(stops[i] - 0.14, stops[i] + 0.1, t)) * (1 - s2(lin(stops[i] + 0.34, stops[i] + 0.95, t)));
    if (shines <= 0) return;
    const reach = mix(x, TOWER.right, q4(lin(stops[i] - 0.14, stops[i] + 0.4, t)));
    const [top, bottom] = [level - 68, level + 70];
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[x + 20, level - 44], [reach, top], [reach, bottom], [x + 20, level + 44]], rgba(P.c4, 0.5 * shines), sh(x, 0, x + 620, 0, P.c2, 0.5 * shines));
    ctx.restore();
  });
  const works = Math.max(...stops.map((at) => Math.sin(Math.PI * lin(at - 0.12, at + 0.34, t))));
  machine(ctx, x, y, 80 + 7 * works, { t, glow: 0.8 + 0.5 * works });
}
