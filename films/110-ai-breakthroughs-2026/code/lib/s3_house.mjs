// Place nine, rows 3.10 to 3.12: the house that physics built for seventy years on one equation, its foundation, and all of us on the roof.
// One world in px: x right, y up, y = 0 is the street, z away from us. One storey is STOREY high.
import {
  art, at, bk, blob, c3o, clamp, flatLook, form, H, halo, kf, lin, limb, memo, mix, mixHex, orb, personF, personS, plate, prng, rgba, rrPts, s2, scaled, sh, soft, type, W,
} from '../../../../bausatz/index.mjs';
import { handAt } from '../../../../bausatz/hands.mjs';
import { line, lit } from './line.mjs';
import { crowd, GOLD, WHO } from './look.mjs';
import { bathroomWindow, handNow, sceneHand, windowGlow } from './s3_force.mjs';
import * as my from './s3_parts.mjs';

const STOREY = 430;
const SLAB = 44; // the sheets that every floor is made of
const HALF = 640; // half the width of the house
const DEEP = 380; // of a room
const LENS = 1500;
const PERSON = 288;
const ROOF = 6 * STOREY + SLAB;
const WARM = ['#ffd9a0', '#ff9f4a'];

/** The eye: it stands at x, y · horizon = where its own height lies on screen · zoom */
const eye = ([x, y, horizon, zoom]) => {
  const k = (z) => (zoom * LENS) / (LENS + z);
  return { x, y, horizon, zoom, k, put: (px, py, z = 0) => [W / 2 + (px - x) * k(z), horizon + (y - py) * k(z)] };
};
function houseEye(t, s) {
  const [start, grown, down, land] = [s.a + 0.55, s.w('equations') + 0.45, s.w('without') - 1.15, s.w('foundation') + 0.1];
  const [cellar, up, near] = [s.w('Now a machine') - 0.35, s.w('relief') - 1.28, s.w('upstairs') - 0.7];
  const top = up + 2.05;
  const roof = [0, ROOF + 1019, -372, 1.35];
  const base = kf(t, [
    [start, [0, 304, 540, 1]], [grown, [0, ROOF - 0.55 * STOREY, 560, 0.84], (u) => u * u * (3 - 2 * u) * 0.55 + u * 0.45], [down, [0, ROOF - 0.5 * STOREY, 560, 0.84]], [land, [215, 118, 585, 1.5]],
    [cellar, [222, 110, 585, 1.53]], [cellar + 0.95, [0, -322, 404, 1]], [up, [0, -318, 402, 1.02]], [top, roof], [near, [0, ROOF + 1012, -368, 1.36]], [near + 1.05, [205, ROOF + 724, -532, 1.9]],
  ]);
  // on its two long ways the camera steps back until it sees the whole house. Close by, one lit floor after the other rushed past and flashed
  const away = Math.sin(Math.PI * s2(lin(down, land, t))) + Math.sin(Math.PI * s2(lin(up, top, t)));
  base[3] *= 1 - 0.56 * away;
  return Object.assign(eye(base), { dusk: 0.62 * Math.max(0, away) });
}
/** How far a storey has grown, 0..1 */
const grown = (i, t, s) => (i === 0 ? 1 : lin(0, 0.95, t - (s.a + 0.62 + (i - 1) * ((s.w('equations') - s.a - 0.35) / 5))));

// ── the evening round the house ──
const evening = () => memo('evening', () => plate(W + 200, 1500, (x, y) => clamp(y / 1500 + 0.06 * Math.sin(x * 0.0022 + 1)), [[0, '#0c123a'], [0.3, '#1c2560'], [0.55, '#453a80'], [0.78, '#8a5c90'], [1, '#d9977f']], { grain: 0.4 }));
const roofs = (key, seed, low, high, colour, light) => art(`roofs ${key}`, W + 400, 460, (c) => {
  const random = prng(seed);
  for (let x = -40; x < W + 420;) {
    const wide = mix(120, 260, random());
    const tall = mix(low, high, random());
    const top = 460 - tall;
    form(c, [[x, 470], [x, top], [x + wide / 2, top - 0.32 * wide], [x + wide, top], [x + wide, 470]], colour, sh(0, 470, 0, 200, mixHex(colour, '#0a0f2c', 0.6), 0.9), sh(x, 0, x + 0.3 * wide, 0, light, 0.4));
    for (let k = 0; k < 5; k++) if (random() < 0.5) form(c, rrPts(x + 18 + random() * (wide - 50), top + 20 + random() * (tall - 60), 15, 21, 2, 8), '#f1b36a');
    x += wide * 0.94;
  }
});
function outsideTheHouse(ctx, v) {
  const rise = clamp(v.y / ROOF, -0.2, 1.7);
  ctx.drawImage(evening(), -100, -430 + 330 * rise);
  const clouds = memo('evening clouds', () => soft('evening clouds', 2300, 900, (c) => {
    for (const [x, y, w, h] of [[300, 180, 460, 34], [520, 214, 380, 26], [1700, 120, 520, 36], [1500, 156, 300, 22], [1080, 420, 420, 30], [240, 640, 520, 38], [1840, 600, 440, 32], [1560, 800, 520, 36], [420, 850, 300, 26]]) for (const [dx, dy, k] of [[-0.24, 0.3, 0.7], [0.2, 0.1, 0.86], [0, -0.7, 0.5], [0.44, 0.8, 0.52]]) form(c, (q) => q.ellipse(x + dx * w, y + dy * h, (k * w) / 2, 0.52 * h, 0, 0, 7), '#8d6aa6', sh(x, y + 1.3 * h, x, y - h, '#e7a88f', 0.8));
  }, 13, 3));
  ctx.save();
  ctx.globalAlpha *= 0.5;
  for (const k of [-1, 0]) ctx.drawImage(clouds, -190, 40 + ((0.3 * v.y) % 900) + 900 * k, 2300, 900);
  ctx.restore();
  const [, street] = v.put(0, 0, 900);
  if (street > -200 && street < H + 900) {
    ctx.drawImage(roofs('far', 7, 70, 190, '#4b4684', '#f0a88a'), -200, street - 450, W + 400, 460);
    const [, near] = v.put(0, 0, 350);
    ctx.drawImage(roofs('near', 19, 90, 260, '#2a2c62', '#d98d7c'), -120, near - 456, W + 400, 460);
  }
}

// ── paper: every floor is a stack of sheets, more of them hang over its edge ──
const FORMULAS = ['D F = 0', 'L = FF / 4', 'F = dA + AA', 'm > 0', 'SU(3)', 'E = pc + m', 'S = tr FF', 'd F = J', 'N = 3', '9 - 1 = 8', 'A + dA', 'gap > 0'];
function sheetOf(c, x, y, w, h, turn, seed, tint = '#efe6cf') {
  const random = prng(seed);
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  form(c, [[5, 7], [w + 5, 7], [w + 5, h + 7], [5, h + 7]], 'rgba(8,10,40,.3)');
  form(c, [[0, 0], [w, 0], [w, h], [0, h]], tint, sh(0, -4, 0.7 * w, 0.9 * h, '#fffaf0', 0.85), sh(w, h, 0.3 * w, 0.3 * h, '#a49fc4', 0.6));
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  const size = Math.min(0.3 * w, 0.62 * h, 46);
  if (size < 26) form(c, [[0.1 * w, 0.4 * h], [0.8 * w, 0.4 * h], [0.8 * w, 0.52 * h], [0.1 * w, 0.52 * h]], '#7480b0'); // too flat to read: a stroke
  else for (let line = 0; line * size * 1.25 < h - size * 0.5; line++) type(c, FORMULAS[(seed * 5 + line * 7) % FORMULAS.length], 0.08 * w + random() * 0.12 * w, size * (1.05 + 1.25 * line), { size: size * mix(0.7, 1, random()), font: 'italic', color: '#27367c', a: 0.85 });
  c.restore();
}
/** The front edge of a floor: sheets on top of each other, others hanging over like shingles. 1280 px wide, SLAB + 60 high */
const slabFront = (i) => art(`floor of paper ${i}`, 2 * HALF + 120, 130, (c) => {
  c.translate(60, 10);
  const random = prng(100 + i);
  for (let k = 0; k < 9; k++) {
    const y = SLAB - 5 * (k + 1);
    form(c, [[-14 * random(), y], [2 * HALF + 14 * random(), y], [2 * HALF + 4, y + 5.4], [-4, y + 5.4]], k % 2 ? '#e4d7bd' : '#f3ead5', sh(2 * HALF, 0, 500, 0, '#8f83b0', 0.7));
  }
  form(c, [[-6, SLAB - 6], [2 * HALF + 6, SLAB - 6], [2 * HALF + 6, SLAB + 2], [-6, SLAB + 2]], '#9b8bab');
  for (let k = 0; k < 11; k++) sheetOf(c, -26 + k * 118 + 14 * (random() - 0.5), 9 + 8 * random(), 128, 70 + 16 * random(), 0.09 * (random() - 0.5), 300 + 20 * i + k, k % 3 ? '#efe6cf' : '#e2dbe6');
});
const wallTint = ['#8a6247', '#46608a', '#7b6547', '#4c5f9c', '#6a559a', '#35608f'];
const YEARS = ['1954', '1967', '1979', '1993', '2008', '2026'];
/** The back wall of a storey, papered with sheets */
const backWall = (i) => art(`back wall ${i}`, 2 * HALF, STOREY - SLAB, (c) => {
  const [w, h] = [2 * HALF, STOREY - SLAB];
  form(c, [[0, 0], [w, 0], [w, h], [0, h]], wallTint[i], sh(0, 0, 420, 0, '#1b1c4a', 0.8), sh(w, 0, w - 420, 0, '#1b1c4a', 0.8), orb(w / 2, 40, 620, WARM[0], 0.7), sh(0, h + 10, 0, h - 130, '#1b1c4a', 0.7));
  const random = prng(40 + i);
  for (const [x, y, sw, sh2] of [[470, 40, 170, 120], [660, 58, 200, 150], [880, 34, 150, 118], [1050, 62, 170, 140], [508, 182, 140, 96], [1086, 214, 130, 90]]) sheetOf(c, x + 20 * (random() - 0.5), y + 16 * (random() - 0.5), sw, sh2, 0.1 * (random() - 0.5), 700 + 31 * i + x);
}, 0.9);
/** The year of a storey on a sheet that hangs from a pole outside of the wall. swing in radians */
function yearSign(ctx, v, i, u, t) {
  const out = c3o(lin(0.5, 0.8, u));
  if (out <= 0) return;
  const [px, py] = v.put(-HALF - 24, (i + 1) * STOREY - 62);
  if (py < -260 || py > H + 60) return;
  scaled(ctx, px, py, v.zoom, (c) => {
    form(c, limb([[0, 0], [-150 * out, 0], [-300 * out, 0]], [6, 5, 5], 16), '#4a3f78', sh(0, -6, 0, 3, '#f0b48e', 0.8));
    if (u <= 0.62) return;
    const fall = lin(0.62, 0.95, u);
    for (const x of [-268, -62]) form(c, [[x - 1.5, 0], [x + 1.5, 0], [x + 1.5, 26], [x - 1.5, 26]], '#cbb9d6');
    c.translate(-165, 22);
    c.transform(1, 0, 0.05 * Math.sin(t * 1.5 + i) + 0.3 * (1 - bk(fall, 2)), Math.max(0.02, bk(fall, 1.4)), 0, 0);
    form(c, [[-122, 0], [122, 0], [126, 128], [-120, 132]], '#f3e9d2', sh(-126, 0, 60, 90, '#fffaf0', 0.95), sh(130, 140, -10, 50, '#a08fc0', 0.75));
    const seen = 1 - lin(730, 800, py); // on their way down they fade before they reach the subtitles
    if (seen > 0) type(c, YEARS[i], 2, 102, { size: 122, align: 'center', color: '#1b2769', a: seen });
  });
}

// ── what stands in the rooms, floor at y = 0, up is negative ──
const box = (c, x, y, w, h, colour, light = '#ffd9a0', dark = '#15173f') => form(c, rrPts(x, y, w, h, 5, 24), colour, sh(x - 4, 0, x + 0.4 * w, 0, light, 0.5), sh(x + w + 4, 0, x + 0.45 * w, 0, dark, 0.75), sh(0, y - 3, 0, y + 0.25 * h, light, 0.45));
function table(c, x, w, h = 112) {
  for (const lx of [x + 10, x + w - 20]) form(c, [[lx, -h], [lx + 11, -h], [lx + 8, 0], [lx + 2, 0]], '#33284e');
  box(c, x, -h - 10, w, 13, '#8d6a5c');
}
function screenOn(c, x, y, w, h, glow) {
  form(c, rrPts(x, y, w, h, 8, 24), '#241a3a', orb(x + w / 2, y + h / 2, 0.75 * w, glow, 0.9));
  for (let i = 0; i < 4; i++) form(c, [[x + 0.14 * w, y + (0.2 + 0.17 * i) * h], [x + (0.4 + 0.12 * ((i * 2) % 4)) * w, y + (0.2 + 0.17 * i) * h], [x + (0.4 + 0.12 * ((i * 2) % 4)) * w, y + (0.26 + 0.17 * i) * h], [x + 0.14 * w, y + (0.26 + 0.17 * i) * h]], '#ffe9c0');
}
const DEVICE = {
  tube: (c, x) => { // a terminal with a deep tube
    box(c, x, -212, 104, 90, '#b9a98f');
    screenOn(c, x + 11, -202, 78, 62, '#ffb35c');
    box(c, x - 16, -130, 124, 12, '#9c8b7a');
  },
  pc: (c, x) => {
    box(c, x - 6, -156, 118, 34, '#d5cbb6');
    box(c, x, -240, 104, 84, '#d9cfba');
    screenOn(c, x + 11, -230, 82, 62, '#a8c4ff');
  },
  laptop: (c, x) => {
    form(c, [[x, -122], [x + 14, -196], [x + 112, -196], [x + 98, -122]], '#c3c9da', sh(x, -196, x + 60, -130, '#ffffff', 0.8), sh(x + 112, 0, x + 40, 0, '#5a6799', 0.8));
    form(c, [[x - 30, -124], [x + 98, -124], [x + 98, -118], [x - 30, -118]], '#8f99b8');
  },
};
/** Somebody at a desk. x = left end of the desk, side −1: he sits on the right */
function atDesk(c, x, who, device, t, side = 1, sit = 1) {
  const flip = side < 0;
  const px = flip ? x + 268 : x - 40;
  if (sit) box(c, px - 34, -84, 68, 14, '#3d3560');
  if (sit) form(c, [[px - 5, -74], [px + 5, -74], [px + 5, 0], [px - 5, 0]], '#2a2447');
  personS(c, px, 0, PERSON, { ...who, t, sit, flip, arms: 'desk', nod: -0.35 + 0.1 * Math.sin(t * 1.7), l: 0.7, r: 0.8, shade: 0.6 });
  table(c, x + 10, 220);
  if (flip) c.save(), c.translate(2 * x + 240, 0), c.scale(-1, 1);
  DEVICE[device](c, x + 92);
  if (flip) c.restore();
}
/** A cabinet of the big machine, its two reels turn */
function cabinet(c, x, t, k) {
  box(c, x, -268, 128, 268, k % 2 ? '#6d84b8' : '#8298c6');
  form(c, rrPts(x + 12, -256, 104, 150, 6, 24), '#161a44');
  for (const [i, ry] of [-218, -146].entries()) {
    const angle = t * (i ? 3.1 : 2.6) + k;
    form(c, (q) => q.arc(x + 64, ry, 32, 0, 7), '#cdd6ec', sh(x + 30, ry - 30, x + 80, ry + 20, '#ffffff', 0.7), sh(x + 96, ry + 20, x + 50, ry, '#4a5a94', 0.8));
    for (let a = 0; a < 3; a++) form(c, (q) => q.arc(x + 64 + 18 * Math.cos(angle + a * 2.094), ry + 18 * Math.sin(angle + a * 2.094), 7.5, 0, 7), '#161a44');
    form(c, (q) => q.arc(x + 64, ry, 5, 0, 7), '#161a44');
  }
  for (let j = 0; j < 8; j++) form(c, [[x + 16 + 12 * j, -92], [x + 24 + 12 * j, -92], [x + 24 + 12 * j, -84], [x + 16 + 12 * j, -84]], Math.sin(t * 5 + j * 2.3 + k * 1.7) > 0.1 ? '#ffd28a' : '#33407c');
}
const SHIRT = { look: { ...crowd(3).look, coat: ['#ddd2bd', '#fff7e4', '#8a7f99'] }, hair: 'short', short: 1 };
const SHIRT_B = { look: { ...crowd(1).look, coat: ['#c9cfe2', '#ffffff', '#6d76a0'] }, hair: 'short', short: 1 };
/** A slide rule as long as an arm, its tongue slides */
const slideRule = (t) => (c, x, y, w) => {
  const slide = 42 * Math.sin(t * 2.2);
  form(c, [[x - w * 0.95, y + 4], [x + w * 0.95, y + 4], [x + w * 0.95, y + 76], [x - w * 0.95, y + 76]], '#f4ecd6', sh(0, y, 0, y + 60, '#fffdf4', 0.9), sh(0, y + 80, 0, y + 40, '#a08fae', 0.6));
  form(c, [[x - w * 0.95 + slide, y + 28], [x + w * 0.95 + slide, y + 28], [x + w * 0.95 + slide, y + 52], [x - w * 0.95 + slide, y + 52]], '#d9caa6');
  c.fillStyle = '#27367c';
  for (let i = 0; i < 30; i++) {
    c.fillRect(x - w * 0.9 + (i * 1.8 * w) / 30, y + 8, 3, i % 5 ? 10 : 18);
    c.fillRect(x - w * 0.9 + (i * 1.8 * w) / 30, y + 72, 3, i % 5 ? -10 : -17);
    c.fillRect(x - w * 0.9 + slide + (i * 1.8 * w) / 30, y + 30, 3, i % 5 ? 7 : 11);
  }
};
const paperPile = (c, x, y, w) => {
  for (let i = 0; i < 9; i++) form(c, [[x - w / 2 + (i % 3) * 6, y + 130 - i * 15], [x + w / 2 + (i % 2) * 8, y + 130 - i * 15], [x + w / 2 + (i % 2) * 8, y + 144 - i * 15], [x - w / 2 + (i % 3) * 6, y + 144 - i * 15]], i % 2 ? '#f4ecd6' : '#ddd1ba', sh(x + w / 2, 0, x, 0, '#8f83b0', 0.5));
};
/** What happens on every storey: draw(on, t, s), on(x, z, paint) paints with its origin on the floor */
const LIFE = [
  (on, t, s) => {
    on(-250, 250, (c) => { // a drawing table
      form(c, [[-90, 0], [-78, 0], [-20, -120], [-32, -120]], '#33284e');
      form(c, [[90, 0], [78, 0], [20, -120], [32, -120]], '#33284e');
      form(c, [[-130, -96], [120, -176], [128, -162], [-122, -82]], '#8d6a5c', sh(-130, -150, 0, -90, WARM[0], 0.7));
      sheetOf(c, -90, -124, 150, 26, -0.31, 4);
    });
    on(-420, 220, (c) => personS(c, 0, 0, PERSON, { ...SHIRT_B, t, arms: 'desk', bow: 0.25, nod: -0.5, l: 0.5, r: 0.9 }));
    on(120, 200, (c) => personF(c, 0, 0, PERSON, { ...SHIRT, t: t + 1, arms: 'carry', load: slideRule(t), loadW: 320, nod: -0.7, turn: 0.2, l: 0.7, r: 0.8 }));
    tapping(on, t, s);
  },
  (on, t) => {
    for (let k = 0; k < 4; k++) on(-60 + k * 148, 250, (c) => cabinet(c, 0, t, k));
    on(-230 + 14 * Math.sin(t), 130, (c) => personS(c, 0, 0, PERSON, { ...SHIRT_B, t, ph: t * 0.8, amp: 0.55, arms: 'carry', load: paperPile, loadH: 150, l: 0.5, r: 0.9 }));
  },
  (on, t) => {
    on(-330, 210, (c) => atDesk(c, 0, { ...crowd(4) }, 'tube', t));
    on(170, 230, (c) => atDesk(c, 0, { ...crowd(9) }, 'tube', t + 2, -1));
  },
  (on, t) => {
    on(-120, 220, (c) => atDesk(c, 0, { ...crowd(12) }, 'pc', t));
    on(330, 150, (c) => personF(c, 0, 0, PERSON, { ...crowd(7), t, arms: 'carry', load: paperPile, loadW: 230, nod: -0.4, turn: -0.5, l: 0.8, r: 0.5 }));
  },
  (on, t) => {
    on(-360, 230, (c) => atDesk(c, 0, { ...crowd(15) }, 'laptop', t));
    on(120, 250, (c) => atDesk(c, 0, { ...crowd(18) }, 'laptop', t + 1, -1));
  },
  (on, t) => {
    on(-200, 250, (c) => atDesk(c, 0, { ...crowd(21) }, 'laptop', t));
    on(230, 230, (c) => atDesk(c, 0, { ...crowd(6) }, 'laptop', t + 3, -1));
    on(-480, 120, (c) => personF(c, 0, 0, PERSON, { ...crowd(8), t, arms: 'phone', nod: -0.6, turn: 0.3, l: 0.3, r: 0.8 }));
  },
];
/** The one downstairs who does not trust the floor: he taps on it with his foot and listens */
function tapping(on, t, s) {
  const [one, two] = [s.w('foundation') + 0.08, s.w('holds') + 0.02];
  const knock = (when) => s2(lin(when - 0.3, when - 0.08, t)) * (1 - lin(when - 0.06, when + 0.02, t) ** 2);
  const lift = Math.max(knock(one), knock(two));
  const hears = s2(lin(two + 0.2, two + 0.6, t));
  on(300, -40, (c) => {
    personF(c, 0, 0, PERSON * 1.06, { ...crowd(2), short: 0, t, ph: 0.75, amp: 0.95 * lift, turn: mix(-0.1, 0.55, hears), nod: -0.75, arms: 'hold', raise: mix(0.05, 0.98, hears), lean: -16 * hears, l: 1, r: 0.35 });
    for (const when of [one, two]) {
      const u = lin(when, when + 0.5, t);
      if (u > 0 && u < 1) for (const side of [-1, 1]) form(c, (q) => q.ellipse(-20 + side * (18 + 60 * c3o(u)), -6 - 12 * u, 20 * (1 - 0.4 * u), 9 * (1 - 0.4 * u), 0, 0, 7), rgba('#e9ddc8', 0.7 * (1 - u)));
    }
  });
}

function storey(ctx, v, i, t, s) {
  const u = grown(i, t, s);
  if (u <= 0) return;
  const [y0, y1] = [i * STOREY + SLAB, (i + 1) * STOREY];
  if (v.put(0, y1 + 90)[1] > H + 40 || v.put(0, y0 - 130)[1] < -40) return;
  const walls = c3o(lin(0.12, 0.6, u));
  const top = mix(y0 + 2, y1, walls);
  const inner = HALF - 26;
  const quad = (points, colour, ...light) => form(ctx, points.map((p) => v.put(...p)), colour, ...light);
  const [, backTop] = v.put(0, top, DEEP);
  const [bx, backFoot] = v.put(-inner, y0, DEEP);
  const [bx1] = v.put(inner, y0, DEEP);
  ctx.drawImage(backWall(i), 0, 0, 2 * HALF * 0.9, (STOREY - SLAB) * 0.9 * walls, bx, backTop, bx1 - bx, backFoot - backTop);
  const [lx0] = v.put(-inner, y0, 0);
  const [rx0] = v.put(inner, y0, 0);
  quad([[-inner, y0, 0], [-inner, top, 0], [-inner, top, DEEP], [-inner, y0, DEEP]], mixHex(wallTint[i], '#1b1c4a', 0.45), sh(bx, 0, lx0, 0, WARM[0], 0.32));
  quad([[inner, y0, 0], [inner, top, 0], [inner, top, DEEP], [inner, y0, DEEP]], mixHex(wallTint[i], '#1b1c4a', 0.55), sh(bx1, 0, rx0, 0, WARM[0], 0.3));
  const [, floorNear] = v.put(0, y0, 0);
  if (floorNear > backFoot) quad([[-inner, y0, 0], [-inner, y0, DEEP], [inner, y0, DEEP], [inner, y0, 0]], '#7a5a5e', sh(W / 2, backFoot - 10, W / 2, floorNear + 30, '#e8b483', 0.75), sh(lx0, 0, lx0 + 300, 0, '#2a2450', 0.6), sh(rx0, 0, rx0 - 300, 0, '#2a2450', 0.6));
  const [, ceilNear] = v.put(0, y1, 0);
  if (walls === 1 && ceilNear < backTop) quad([[-inner, y1, 0], [-inner, y1, DEEP], [inner, y1, DEEP], [inner, y1, 0]], '#4a3a5e', sh(W / 2, backTop + 10, W / 2, ceilNear, '#c08a6a', 0.7));

  const life = bk(lin(0.5, 0.95, u), 1.3);
  if (u > 0.5) {
    const on = (x, z, draw) => {
      const [px, py] = v.put(x, y0, z);
      scaled(ctx, px, py, v.k(z), (c) => {
        c.scale(1, Math.max(0.02, life));
        draw(c);
      });
    };
    LIFE[i](on, t, s);
    // the lamp
    const [hx, hy] = v.put(0, y1, 200);
    const k = v.k(200);
    const light = lin(0.62, 0.7, u) * (0.75 + 0.25 * lin(0.76, 0.8, u));
    ctx.fillStyle = '#1b1c4a';
    ctx.fillRect(hx - 1.5 * k, hy, 3 * k, 44 * k);
    form(ctx, [[hx - 12 * k, hy + 40 * k], [hx + 12 * k, hy + 40 * k], [hx + 40 * k, hy + 70 * k], [hx - 40 * k, hy + 70 * k]], '#2f2a5a', sh(hx, hy + 74 * k, hx, hy + 48 * k, '#ffd9a0', 0.6 * light));
    halo(ctx, hx, hy + 78 * k, 330 * k, WARM[1], 0.42 * light, { grain: 0.5 });
    halo(ctx, hx, hy + 74 * k, 74 * k, '#fff2d8', 0.95 * light, { grain: 0.1 });
  }
}
/** The outer walls, piles of paper, and the floor on top of a storey */
function shell(ctx, v, i, t, s) {
  const u = i < 0 ? 1 : grown(i, t, s);
  if (u <= 0) return;
  const y0 = i * STOREY + SLAB;
  if (i >= 0) yearSign(ctx, v, i, u, t);
  const sheets = i < 0 ? 1 : lin(0.38, 1, u);
  const top = mix(y0, (i + 1) * STOREY, c3o(lin(0.12, 0.6, u)));
  if (i >= 0) for (const side of [-1, 1]) {
    const [x0, yTop] = v.put(side * HALF - 26, top);
    const [x1, yFoot] = v.put(side * HALF + 26, y0);
    if (yFoot < -20 || yTop > H + 20) continue;
    form(ctx, [[x0, yTop], [x1, yTop], [x1, yFoot], [x0, yFoot]], '#cdbfb6', sh(x0 - 6, 0, x1, 0, '#fff3dc', side < 0 ? 0.85 : 0.35), sh(x1 + 6, 0, x0, 0, '#5a4d86', side < 0 ? 0.4 : 0.85), (c) => {
      c.fillStyle = 'rgba(70,58,112,.42)';
      for (let y = yFoot; y > yTop; y -= 11 * v.zoom) c.fillRect(x0 + ((y * 7) % 5), y, x1 - x0, 1.8);
    });
  }
  if (sheets <= 0) return;
  // the sheets of the next floor fly in from both sides
  const picture = slabFront(i + 1);
  const [sx, sy] = v.put(-HALF - 60, (i + 1) * STOREY + SLAB + 10);
  if (sy > H + 40 || sy + 140 * v.zoom < 0) return;
  if (sheets === 1) {
    ctx.drawImage(picture, sx, sy, (2 * HALF + 120) * v.zoom, 130 * v.zoom);
    return;
  }
  const parts = 8;
  for (let k = 0; k < parts; k++) {
    const share = c3o(lin((0.55 * k) / parts, 0.45 + (0.55 * k) / parts, sheets));
    if (share <= 0) continue;
    const wide = (2 * HALF + 120) / parts;
    const from = k % 2 ? 1 : -1;
    const away = 1 - share;
    ctx.save();
    ctx.translate(sx + (k + 0.5) * wide * v.zoom + from * 900 * away, sy + 65 * v.zoom - 260 * away * (0.6 + 0.4 * Math.sin(k * 2.7)));
    ctx.rotate(from * 1.5 * away);
    ctx.drawImage(picture, k * wide, 0, wide, 130, (-wide / 2) * v.zoom, -65 * v.zoom, wide * v.zoom, 130 * v.zoom);
    ctx.restore();
  }
}

// ── 3.11 · the foundation ──
const COURSE = 120;
const WORDS = ['I', 'T', '', 'H', 'O', 'L', 'D', 'S'];
const STONES = Array.from({ length: 5 }, (_, row) => {
  const random = prng(60 + row);
  const shifted = row % 2 === 0;
  return Array.from({ length: shifted ? 9 : 8 }, (_, i) => {
    const wide = 160;
    const x0 = Math.max(-HALF, -HALF + (i - (shifted ? 0.5 : 0)) * wide);
    const x1 = Math.min(HALF, -HALF + (i + (shifted ? 0.5 : 1)) * wide);
    return { row, i, x0, x1, y: -row * COURSE, loose: [9 * (random() - 0.5), 8 * (random() - 0.5), 0.05 * (random() - 0.5)], letter: row === 1 ? WORDS[i] : '', tone: random() };
  });
}).flat();
const stone = (index, gold) => art(`stone ${index} ${gold}`, 184, 144, (c) => {
  const { x0, x1, letter, tone } = STONES[index];
  const wide = x1 - x0;
  c.translate(92, 72);
  const random = prng(index + 9);
  const [hw, hh] = [wide / 2 - 3, COURSE / 2 - 3];
  const rough = rrPts(-hw, -hh, 2 * hw, 2 * hh, 12, 40).map(([x, y]) => [x + 4 * (random() - 0.5), y + 4 * (random() - 0.5)]);
  const [base, light, dark] = gold ? [mixHex('#e2a935', '#f0be4c', tone), '#ffeeb0', '#8f5a18'] : [mixHex('#262a5e', '#30366f', tone), '#5b67a8', '#101233'];
  form(c, rough, base, sh(-hw, -hh, 0.5 * hw, 0.5 * hh, light, 0.8), sh(hw, hh, -0.2 * hw, -0.1 * hh, dark, 0.9), orb((tone - 0.5) * wide, 10, 60, light, 0.3));
  c.strokeStyle = rgba(dark, 0.6);
  c.lineWidth = 3;
  for (let k = 0; k < 3; k++) {
    const [px, py] = [mix(-0.5, 0.2, random()) * hw * 1.4, (random() - 0.5) * 80];
    c.beginPath();
    c.moveTo(px, py);
    c.lineTo(px + (0.1 + 0.2 * random()) * hw, py + 5 * random());
    c.stroke();
  }
  if (!letter || !gold) return;
  for (const [dx, dy, color] of [[5, 5, '#fff6cf'], [3, 4, '#fff6cf'], [-1.6, 0, '#4a2408'], [1.6, 0, '#4a2408'], [0, -1.2, '#4a2408']]) type(c, letter, dx, 47 + dy, { size: 138, align: 'center', color });
});
/** x of the line on the wall, and since when a stone is gold */
const reading = (t, s) => lin(s.w('machine') - 0.1, s.w('does') + 0.02, t);
function foundation(ctx, v, t, s) {
  const [, top] = v.put(0, 0);
  if (top > H) return;
  const [left, foot] = v.put(-HALF - 700, -5 * COURSE);
  const share = reading(t, s);
  const front = mix(-HALF - 60, HALF + 60, share);
  const [fx] = v.put(front, 0);
  form(ctx, [[-40, top], [W + 40, top], [W + 40, H + 60], [-40, H + 60]], '#0c0d2c', sh(0, top - 10, 0, top + 190, '#2a2450', 0.7));
  // earth to both sides
  for (const side of [-1, 1]) {
    const [ex] = v.put(side * (HALF + 6), 0);
    form(ctx, [[ex, top - 4], [side < 0 ? -60 : W + 60, top - 4], [side < 0 ? -60 : W + 60, H + 60], [ex, H + 60]], '#1d1838', sh(ex, 0, ex + side * 260, 0, '#090a24', 0.8), sh(0, top - 6, 0, top + 80, '#4a3a5e', 0.7));
  }
  const done = lin(0, 1, share);
  if (share > 0) halo(ctx, (left + fx) / 2 + 300, (top + foot) / 2, 900 * done + 60, '#b9781f', 0.55 * done, { grain: 0.7 });
  STONES.forEach((block, index) => {
    const middle = (block.x0 + block.x1) / 2;
    const [px, py] = v.put(middle, block.y - COURSE / 2);
    if (py < -90 || py > H + 90) return;
    const passed = reading(t - 0.09 - 0.05 * (block.row % 3), s);
    const since = lin(0, 0.045, passed - lin(-HALF - 60, HALF + 60, middle));
    const firm = bk(since, 2.2);
    const tremble = (1 - Math.min(1, firm)) * 1.4 * Math.sin(t * 9 + index * 2.1);
    const [dx, dy, turn] = block.loose;
    ctx.save();
    ctx.translate(px + (dx * (1 - firm) + tremble) * v.zoom, py + dy * (1 - firm) * v.zoom);
    ctx.rotate(turn * (1 - firm));
    ctx.scale(v.zoom, v.zoom);
    if (since < 1) ctx.drawImage(stone(index, 0), -92, -72);
    if (since > 0) {
      ctx.globalAlpha *= since;
      ctx.drawImage(stone(index, 1), -92, -72);
    }
    ctx.restore();
    if (since > 0 && since < 1) halo(ctx, px, py, 150 * v.zoom, GOLD.light, 0.6 * Math.sin(Math.PI * since), { grain: 0.2 });
  });
  if (share < 1) { // nobody can see down there before the line comes
    const from = share > 0 ? fx : left;
    form(ctx, [[from, top], [W + 40, top], [W + 40, foot + 4], [from, foot + 4]], null, sh(0, foot + 60, 0, top + 20, '#0a0a26', 0.96), sh(0, foot, 0, top - 200, '#0a0a26', 0.55));
  }
  // the cellar floor
  form(ctx, [[-40, foot], [W + 40, foot], [W + 40, H + 60], [-40, H + 60]], '#17153a', sh(0, foot - 4, 0, foot + 160, share > 0.98 ? '#7a5220' : mixHex('#2a2450', '#7a5220', Math.round(done * 8) / 8), 0.75));
  if (share > 0 && share < 1) {
    const ends = [[fx, top + 2], [fx, foot]];
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, W, foot - top);
    ctx.clip();
    lit(ctx, ...ends, { reach: 230, strength: 0.8, behind: 0.6 });
    ctx.restore();
    line(ctx, [[fx, top + 6], [fx, foot - 4]], { t, w: 6, a: Math.min(1, 14 * share, 14 * (1 - share)) });
  }
}
const CHECKERS = [WHO.colleague, crowd(5), WHO.colleagueB, crowd(16), crowd(11)];
const PLACES = [-470, -235, 0, 235, 470];
/** The five with their helmets, seen from behind: they knock at the wall one after the other, the fifth one twice */
function fiveCheck(ctx, v, t, s) {
  const first = s.w('five') + 0.02;
  const come = s2(lin(s.w('Now a machine') + 0.25, s.w('proof'), t));
  if (v.put(0, 0)[1] > H) return;
  const again = s.w('agree') + 0.34;
  CHECKERS.forEach((who, i) => {
    const [px, py] = v.put(mix(PLACES[i] + (i < 2.5 ? -900 : 900), PLACES[i], c3o(come)), -5 * COURSE - 8, -150);
    const h = PERSON * 1.14 * v.k(-150);
    const when = first + 0.3 * i;
    const hit = (moment) => Math.max(0, 1 - Math.abs(t - moment) / 0.1);
    const up = s2(lin(when - 0.34, when - 0.06, t)) * (1 - s2(lin((i === 4 ? again : when) + 0.2, (i === 4 ? again : when) + 0.52, t)));
    const beat = Math.max(hit(when), i === 4 ? hit(again) : 0);
    const nod = Math.max(0, Math.sin(Math.PI * lin(when + 0.3, when + 0.66, t))) + Math.max(0, Math.sin(Math.PI * lin(when + 0.72, when + 1.0, t))) * 0.7;
    const walking = come > 0 && come < 1 ? 0.8 : 0;
    ctx.save();
    castOnFloor(ctx, px, py, h);
    ctx.restore();
    const reach = up > 0.02;
    personF(ctx, px, py + 5 * nod, h, { ...who, back: 1, t: t + i, ph: come * 3 + i * 0.3, amp: walking * (1 - come), arms: reach ? 'reach' : 'down', raise: 0.36 * up + 0.05 * beat, lean: 5 * beat, nod: 0.25 - 1.1 * nod, l: 0.9, r: 0.5, shade: 0.7 });
    helmet(ctx, px + (5 * beat * h) / 1000, py + 5 * nod - h * 0.006 * Math.sin((t + i) * 1.85) + 9 * nod, h, i);
    if (beat > 0) {
      const [hx, hy] = [px + 0.196 * h, py - 0.79 * h];
      ctx.save();
      ctx.lineWidth = 4;
      for (const k of [0, 1]) {
        ctx.strokeStyle = rgba('#fff3c4', 0.8 * beat);
        ctx.beginPath();
        ctx.arc(hx, hy, 20 + 26 * (1 - beat) + 18 * k, -2.5, -0.6);
        ctx.stroke();
      }
      ctx.restore();
    }
  });
  const label = at(t, first - 0.05, 0.5);
  if (t <= first - 0.05) return;
  const [lx, ly] = v.put(0, -5 * COURSE - 74, -150);
  ctx.save();
  ctx.globalAlpha *= clamp(1.4 * label);
  type(ctx, '5', lx - 190, ly + 34 + 26 * (1 - label), { size: 126, color: '#ffe7a4', align: 'center' });
  type(ctx, 'PHYSICISTS', lx - 134, ly + 24 + 26 * (1 - label), { size: 46, font: 'sans', weight: 600, sp: 10, color: '#ffe7a4' });
  ctx.restore();
}
const castOnFloor = (ctx, x, y, h) => form(ctx, (c) => c.ellipse(x, y + 4, 0.17 * h, 0.035 * h, 0, 0, 7), 'rgba(6,6,28,.6)');
function helmet(ctx, x, y, h, i) {
  const [base, light, dark] = [['#dfe5f2', '#fff4d0', '#6d78a8'], ['#4b78c4', '#ffe9b4', '#1f3672'], ['#e9dfc8', '#fff4d0', '#8d7d92']][i % 3];
  scaled(ctx, x, y, h / 1000, (c) => {
    form(c, (q) => blob(q, [[-76, -944, 1], [-74, -1000], [-40, -1040], [0, -1050], [40, -1040], [74, -1000], [76, -944, 1]], { k: 0.45 }), base, sh(-78, -980, 10, -980, light, 0.95), sh(80, -960, 0, -980, dark, 0.85));
    form(c, (q) => blob(q, [[-92, -950], [-60, -962], [0, -966], [60, -962], [92, -950], [60, -936], [0, -932], [-60, -936]]), base, sh(-92, -950, 0, -950, light, 0.9), sh(94, -940, 0, -950, dark, 0.9));
    form(c, [[-9, -1056], [9, -1056], [11, -964], [-11, -964]], mixHex(base, dark, 0.25), sh(-10, -1000, 6, -1000, light, 0.8));
  });
}

// ── 3.12 · the roof ──
const TINY = 78;
const FAR = 1750; // depth of the roof
const LOOKS = 24;
const tiny = (i, pose, dark) => art(`tiny ${i} ${pose} ${dark}`, 100, 130, (c) => {
  c.translate(50, 122);
  c.scale(1.25, 1.25);
  const who = dark ? { ...crowd(i), look: flatLook('#4a3a78') } : crowd(i);
  const common = { t: i * 0.7, l: 1, r: 0.2, shade: 0.6 };
  if (pose === 'talk') personS(c, 0, 0, TINY, { ...who, ...common, arms: 'open', act: 0.6 });
  else if (pose === 'talk back') personS(c, 0, 0, TINY, { ...who, ...common, flip: true, l: 0.2, r: 1, nod: 0.2 });
  else if (pose === 'walk') personS(c, 0, 0, TINY, { ...who, ...common, ph: 0.15 + i * 0.1, amp: 0.9 });
  else if (pose === 'sit') personS(c, 0, -4, TINY, { ...who, ...common, sit: 1 });
  else if (pose === 'child') personF(c, 0, 0, TINY * 0.62, { ...who, ...common, arms: 'reach', raise: 0.9 });
  else personF(c, 0, 0, TINY, { ...who, ...common, arms: ['down', 'pocket', 'down', 'phone', 'pocket'][i % 5], turn: ((i * 7) % 5) / 2.5 - 1 });
}, 1.6);
const POSES = ['stand', 'talk', 'stand', 'walk', 'talk back', 'stand', 'child'];
/** Everybody on the roof: [x, z, kind of person, pose, phase] in little groups, back to front */
const EVERYBODY = memo('everybody on the roof', () => {
  const random = prng(2026);
  const all = [];
  for (let g = 0; g < 92; g++) {
    const [gx, gz] = [mix(-580, 580, random()), mix(70, FAR - 60, random() ** 0.9)];
    const size = 1 + Math.floor(random() * 5);
    for (let k = 0; k < size; k++) {
      const angle = random() * 6.28;
      const [x, z] = [gx + 52 * Math.cos(angle), gz + 60 * Math.sin(angle)];
      if (Math.abs(x) < 600 && z > 50 && !(x > -60 && x < 330 && z < 260)) all.push([x, z, Math.floor(random() * LOOKS), POSES[Math.floor(random() * POSES.length)], random() * 6.28]);
    }
  }
  return all.sort((a, b) => b[1] - a[1]);
});
/** Sheared shadow of anything flat: draw(ctx) paints it dark with its foot at (0, 0) */
const thrown = (ctx, x, y, size, draw) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.transform(size, 0, -1.9 * size, 0.42 * size * 0.62, 0, 0);
  ctx.globalAlpha *= 0.72;
  draw(ctx);
  ctx.restore();
};
const THINGS = {
  /** A clothes horse with washing */
  washing: (c, t) => {
    c.strokeStyle = '#e9e2f0';
    c.lineWidth = 2.4;
    c.beginPath();
    for (const x of [-52, 52]) {
      c.moveTo(x - 16, 0);
      c.lineTo(x + 12, -78);
      c.moveTo(x + 16, 0);
      c.lineTo(x - 12, -78);
    }
    for (const y of [-78, -72, -66]) {
      c.moveTo(-66, y);
      c.lineTo(66, y);
    }
    c.stroke();
    for (const [i, colour] of ['#f4efe2', '#7fa3d8', '#e3b7c2', '#f4efe2', '#8d7fc0'].entries()) {
      const x = -58 + i * 25;
      const blow = 3 * Math.sin(t * 2.4 + i);
      form(c, [[x, -78], [x + 21, -78], [x + 21 + blow, -36 + 5 * (i % 2)], [x + blow, -38 + 5 * (i % 2)]], colour, sh(x, 0, x + 14, 0, '#fff4d8', 0.7));
    }
  },
  stroller: (c) => {
    form(c, (q) => blob(q, [[-30, -46], [-22, -70], [6, -76], [10, -48], [34, -46], [26, -22], [-18, -22]]), '#4b62a8', sh(-34, -60, 0, -40, '#ffe3b0', 0.9), sh(34, -20, 0, -40, '#1d2860', 0.8));
    c.strokeStyle = '#d9d3e6';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-20, -22);
    c.lineTo(16, -6);
    c.moveTo(20, -22);
    c.lineTo(-14, -6);
    c.moveTo(34, -46);
    c.lineTo(52, -62);
    c.stroke();
    for (const x of [-18, 20]) form(c, (q) => q.arc(x, -7, 7, 0, 7), '#201d44', sh(x - 7, -8, x + 4, -6, '#f0c9a0', 0.8));
  },
  dog: (c, t) => {
    const wag = 0.35 * Math.sin(t * 11);
    form(c, (q) => blob(q, [[-24, -30], [8, -32], [20, -44], [36, -44], [44, -34], [30, -28], [22, -18], [18, 0], [11, 0], [9, -14], [-14, -14], [-18, 0], [-25, 0], [-28, -18]]), '#6b4a3e', sh(-30, -30, 10, -20, '#ffd9a6', 0.8));
    form(c, limb([[-26, -28], [-38, -38], [-46 + 10 * wag, -52]], [4, 3, 2], 12), '#6b4a3e');
    form(c, (q) => blob(q, [[22, -46], [16, -34], [24, -32]]), '#3c2830');
  },
  chair: (c) => {
    form(c, [[-34, -14], [6, -14], [40, -58], [34, -62], [2, -21], [-34, -21]], '#d9e0f0', sh(-34, -30, 10, -20, '#fff6dc', 0.9));
    for (const [a, b] of [[-28, -20], [0, 12]]) form(c, [[a, -14], [a + 5, -14], [b + 2, 0], [b - 3, 0]], '#4a4478');
  },
  plant: (c, t) => {
    form(c, [[-15, 0], [15, 0], [19, -24], [-19, -24]], '#8f7fb8', sh(-18, 0, 4, 0, '#ffe3b0', 0.8));
    for (let i = 0; i < 7; i++) form(c, limb([[0, -22], [(i - 3) * 9, -46 - 5 * (i % 2)], [(i - 3) * 16 + 2 * Math.sin(t + i), -58 - 12 * (i % 3)]], [4, 6, 1.5], 14), i % 2 ? '#2f7a63' : '#3f9474', sh(-40, -60, 10, -30, '#f4e6a4', 0.7));
  },
  chimney: (c) => {
    box(c, -30, -118, 60, 118, '#8a6b8c', '#ffd9a6');
    box(c, -36, -126, 72, 13, '#a88aa6', '#ffe3b8');
  },
  umbrella: (c) => {
    c.fillStyle = '#e6def0';
    c.fillRect(-2, -118, 4, 118);
    form(c, (q) => blob(q, [[-78, -86, 1], [-40, -118], [0, -128], [40, -118], [78, -86, 1], [40, -92], [0, -94], [-40, -92]], { k: 0.4 }), '#6d8fd0', sh(-80, -100, 0, -100, '#fff1cf', 0.95), sh(80, -90, 10, -100, '#2d4790', 0.8));
  },
};
const FURNITURE = [
  ['chimney', 440, 1560], ['washing', -300, 1420], ['plant', 80, 1380], ['umbrella', -470, 1180], ['chair', -400, 1120], ['washing', 330, 1010], ['chimney', -110, 960], ['stroller', -380, 760], ['plant', 560, 720], ['umbrella', 230, 640],
  ['chair', 330, 580], ['washing', -210, 470], ['dog', 60, 420], ['plant', -560, 330], ['stroller', 480, 300], ['dog', -330, 190], ['plant', 590, 120],
];
const cityBelow = () => soft('city below', W + 200, H, (c) => {
  form(c, [[0, 0], [W + 200, 0], [W + 200, H], [0, H]], '#2b2f6e', sh(0, 0, 900, 700, '#8a5c90', 0.8), sh(W, H, 700, 200, '#0f1440', 0.9));
  const random = prng(31);
  for (let i = 0; i < 150; i++) {
    const [x, y] = [random() * (W + 200), random() * H];
    const k = 0.45 + (0.75 * y) / H;
    const [w, h] = [mix(70, 170, random()) * k, mix(40, 90, random()) * k];
    form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], mixHex('#3c3f86', '#544c92', random()), sh(x, y, x + 0.5 * w, y, '#e09a86', 0.7));
    form(c, [[x + w, y], [x + w + 0.5 * w, y + 0.2 * h], [x + w + 0.5 * w, y + h], [x + w, y + h]], 'rgba(12,16,60,.6)');
    if (i % 3 === 0) halo(c, x + 0.3 * w, y + h, 26 * k, '#ffb765', 0.9, { grain: 0 });
  }
}, 8, 2);
function roofTop(ctx, v, t, s) {
  const [, near] = v.put(0, ROOF, 0);
  const [, far] = v.put(0, ROOF, FAR);
  if (v.y < ROOF || near < far) return;
  const show = lin(0, 500, v.y - ROOF);
  if (show > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-40, -40, W + 80, near + 40);
    ctx.clip();
    ctx.globalAlpha *= show;
    ctx.drawImage(cityBelow(), -100, 0, W + 200, H);
    ctx.restore();
  }
  const corner = (x, z, y = ROOF) => v.put(x, y, z);
  // the shadow of the house and the wall behind the roof
  form(ctx, [corner(-HALF, 0), corner(-HALF, FAR), corner(HALF, FAR), corner(HALF, 0)], '#a97b86', sh(-300, far, W * 0.62, near, '#fbd6a0', 0.95), sh(W * 1.05, near, W * 0.4, far, '#4c3d7a', 0.9), (c) => {
    c.strokeStyle = 'rgba(92,66,128,.34)';
    c.lineWidth = 3;
    c.beginPath();
    for (let z = 0; z <= FAR; z += 125) {
      c.moveTo(...corner(-HALF, z));
      c.lineTo(...corner(HALF, z));
    }
    for (let x = -HALF; x <= HALF; x += 128) {
      c.moveTo(...corner(x, 0));
      c.lineTo(...corner(x, FAR));
    }
    c.stroke();
  });
  for (const side of [-1, 1]) { // parapets
    form(ctx, [corner(side * HALF, 0), corner(side * HALF, FAR), corner(side * HALF, FAR, ROOF + 26), corner(side * HALF, 0, ROOF + 26)], side < 0 ? '#5a4686' : '#f0c79c', sh(0, far, 0, near, side < 0 ? '#3b2f6e' : '#ffe6b8', 0.8));
  }
  form(ctx, [corner(-HALF, FAR), corner(HALF, FAR), corner(HALF, FAR, ROOF + 26), corner(-HALF, FAR, ROOF + 26)], '#7d6296');

  const step = s.w('upstairs') + 0.16;
  /** Your one careful step runs over the roof as a wave: everybody hops a little */
  const hop = (x, z) => {
    const u = t - step - Math.hypot(x - 170, z) / 2600;
    return u > 0 && u < 0.3 ? 15 * Math.sin((Math.PI * u) / 0.3) : 0;
  };
  const shown = [
    ...EVERYBODY.map(([x, z, i, pose, phase]) => ({ x, z, draw: (dark) => (c) => {
      const swing = pose === 'child' ? 5 * Math.abs(Math.sin(t * 5 + phase)) : 0;
      c.drawImage(tiny(i, pose, dark), -50, -122 - swing, 100, 130);
    } })),
    ...FURNITURE.map(([name, x, z]) => ({ x, z, draw: (dark) => (dark ? null : (c) => THINGS[name](c, t)), wide: name === 'washing' ? 60 : 26 })),
  ].sort((a, b) => b.z - a.z);
  const visible = shown.map((thing) => ({ ...thing, at: corner(thing.x, thing.z), k: v.k(thing.z) })).filter(({ at: [px, py] }) => py > -60 && px > -150 && px < W + 150 && py < H + 120);
  form(ctx, [corner(-HALF, 0), corner(-HALF, FAR), corner(HALF, FAR), corner(HALF, 0)], null, (c) => { // long shadows, none beyond the edge
    for (const { at: [px, py], k, draw, wide } of visible) {
      const shadow = draw(true);
      if (shadow) thrown(c, px, py, 0.8 * k, shadow);
      else form(c, [[px - wide * k, py], [px + wide * k, py], [px + (wide + 150) * k, py - 22 * k], [px + (wide * 0.2 + 130) * k, py - 22 * k]], 'rgba(74,58,120,.6)');
    }
  });
  for (const { at: [px, py], k, draw, x, z } of visible) scaled(ctx, px, py - hop(x, z) * k, 0.8 * k, draw(false));
  // the front edge, and you on it
  const [ex, ey] = corner(-HALF - 30, 0, ROOF + 22);
  const [ex1] = corner(HALF + 30, 0);
  form(ctx, [[ex, ey], [ex1, ey], [ex1, ey + 30 * v.zoom], [ex, ey + 30 * v.zoom]], '#d9b0a2', sh(ex, ey, ex + 900, ey, '#ffe6b8', 0.9), sh(ex1, ey + 30, ex1 - 700, ey, '#7a5f9c', 0.8));
  const [yx, yy] = corner(170, -14, ROOF + 22);
  const k = v.k(-14);
  const lift = s2(lin(step - 0.42, step - 0.1, t)) * (1 - lin(step - 0.07, step, t) ** 2);
  const peek = s2(lin(s.w('all of us') - 0.2, s.w('all of us') + 0.3, t));
  thrown(ctx, yx, yy, k, (c) => personF(c, 0, 0, 96, { ...WHO.you, look: flatLook('#4a3a78'), t }));
  personF(ctx, yx, yy, 96 * k, { ...WHO.you, t, hood: 1, ph: 0.75, amp: 0.9 * lift, nod: mix(0, -1, peek), turn: mix(0.7, 0.1, peek), l: 1, r: 0.15, lean: -10 * peek });
  const dust = lin(step, step + 0.55, t);
  if (dust > 0 && dust < 1) for (const side of [-1, 1]) form(ctx, (c) => c.ellipse(yx + side * (10 + 44 * c3o(dust)) * k, yy - 5 * dust * k, 10 * (1 - 0.4 * dust) * k, 5 * (1 - 0.4 * dust) * k, 0, 0, 7), rgba('#fff0d8', 0.8 * (1 - dust)));
}

// ── the picture ──
/** The five pillars of the ground floor. u 0 = they still are the fingers of the hand, 1 = pillars */
const COLUMNS = [-430, -215, 0, 215, 430];
function pillars(ctx, v, u, fingers, t) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-100, -200, W + 200, v.put(0, SLAB - 20, 24)[1] + 200);
  ctx.clip();
  COLUMNS.forEach((x, i) => {
    const [px, foot] = v.put(x, SLAB, 24);
    const [, top] = v.put(x, STOREY, 24);
    if (foot < -40 || top > H + 40) return;
    const r = 27 * v.k(24);
    const from = fingers?.[i] ?? { root: [px, foot], tip: [px, top], r: [r, r] };
    const e = s2(lin(0.06 * i, 0.72 + 0.06 * i, u));
    const root = [mix(from.root[0], px, e), mix(from.root[1], foot, e)];
    const tip = [mix(from.tip[0], px, e), mix(from.tip[1], top - 10, e)];
    const shape = limb([root, [mix(root[0], tip[0], 0.5), mix(root[1], tip[1], 0.5)], tip], [mix(from.r[0], r, e), mix((from.r[0] + from.r[1]) / 2, r, e), mix(from.r[1], r, e)], 40);
    const stony = Math.round(s2(lin(0.45, 1, u)) * 16) / 16;
    form(ctx, shape, mixHex('#a8571f', '#d6c6ba', stony), sh(root[0] - 1.3 * r, 0, root[0] + 0.6 * r, 0, mixHex('#e79a3c', '#fff3dc', stony), 0.9), sh(root[0] + 1.4 * r, 0, root[0] - 0.2 * r, 0, mixHex('#5a2210', '#5a4d86', stony), 0.85), (c) => {
      c.strokeStyle = `rgba(70,58,112,${0.4 * stony})`; // paper as well: a pillar is a pile of sheets
      c.lineWidth = 1.8;
      c.beginPath();
      for (let y = foot; y > top; y -= 11 * v.zoom) {
        c.moveTo(px - 2 * r, y);
        c.lineTo(px + 2 * r, y);
      }
      c.stroke();
    });
    const light = 1 - s2(lin(0.55, 1, u));
    if (light <= 0) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (const [wide, colour, a, op] of [[15, '#f0ab38', 0.35, 'screen'], [6, GOLD.base, 1, 'source-over'], [2.6, GOLD.core, 1, 'source-over']]) {
      ctx.globalCompositeOperation = op;
      ctx.lineWidth = wide;
      ctx.strokeStyle = rgba(colour, a * light);
      ctx.beginPath();
      for (const k of [-1, 0, 1]) for (let j = 0; j <= 24; j++) {
        const q = j / 24;
        const w = mix(0.75, 0.55, q) * r * Math.sin(q * 9 + k * 2.1 + i + t * 1.6) * mix(from.r[0] / 27, 1, e) * 0.8;
        const [dx, dy] = [tip[0] - root[0], tip[1] - root[1]];
        const length = Math.hypot(dx, dy) || 1;
        ctx[j ? 'lineTo' : 'moveTo'](mix(root[0], tip[0], 0.04 + 0.92 * q) - (dy / length) * w, mix(root[1], tip[1], 0.04 + 0.92 * q) + (dx / length) * w);
      }
      ctx.stroke();
    }
    ctx.restore();
  });
  ctx.restore();
}
function street(ctx, v) {
  const [, y] = v.put(0, 0);
  if (y > H + 20 || y < -80) return;
  form(ctx, [[-40, y - 3], [W + 40, y - 3], [W + 40, y + 46 * v.zoom], [-40, y + 46 * v.zoom]], '#2a2450', sh(0, y - 6, 0, y + 30, '#8a5c74', 0.8));
}
function sceneHouse(ctx, t, s, { fingers = null, u = 1 } = {}) {
  const v = houseEye(t, s);
  outsideTheHouse(ctx, v);
  foundation(ctx, v, t, s);
  street(ctx, v);
  for (let i = 0; i < 6; i++) storey(ctx, v, i, t, s);
  pillars(ctx, v, u, fingers, t);
  shell(ctx, v, -1, t, s);
  for (let i = 0; i < 6; i++) shell(ctx, v, i, t, s);
  fiveCheck(ctx, v, t, s);
  roofTop(ctx, v, t, s);
  if (v.dusk > 0.01) { // while floor after floor goes by it is dimmer, light and dark lie closer together
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha *= v.dusk;
    ctx.fillStyle = '#4a4488';
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  // dust trickles into the dark when he taps
  for (const when of [s.w('foundation') + 0.08, s.w('holds') + 0.02]) {
    const q = t - when;
    if (q <= 0 || q > 0.9) continue;
    for (let k = 0; k < 9; k++) {
      const [dx, dy] = v.put(210 + 23 * k + 6 * Math.sin(k * 5), -10 - 420 * q * q * (0.7 + 0.08 * (k % 5)));
      form(ctx, (c) => c.arc(dx, dy, 2.6 + (k % 3), 0, 7), rgba('#e0c9b0', 0.8 * (1 - q / 0.9)));
    }
  }
}

/** 3.09 → 3.10: the ground comes up to the knuckles, and the five fingers straighten into the five pillars of the ground floor */
export const handToHouse = (next) => ({
  k: 'fn',
  lead: 0.62,
  dur: 1.15,
  fn(ctx, u, before, after, t, s) {
    const [sink, build] = [s2(lin(0, 0.43, u)), lin(0.42, 1, u)];
    const now = handNow(t, s);
    const low = 500 * sink; // the palm goes under completely, only the four fingers still stand out of the floor
    const v = houseEye(t, next);
    const [, floor] = v.put(0, SLAB, 24);
    // evening falls outside of the window, and the window opens over the whole picture
    const wide = Math.exp(1.55 * s2(lin(0, 0.8, u)));
    const dusk = s2(lin(0.12, 0.62, u));
    ctx.drawImage(my.sheet(0, (c) => outsideTheHouse(c, v)), 0, 0);
    if (dusk < 1) {
      ctx.save();
      ctx.globalAlpha *= 1 - dusk;
      scaled(ctx, W / 2, 440, wide, (c) => {
        c.translate(-W / 2, -440);
        c.drawImage(bathroomWindow(), -60, -60);
      });
      windowGlow(ctx);
      ctx.restore();
    }
    const at0 = handAt(now.x, now.y + low, now.size, now.options);
    const fingers = ['little', 'ring', 'middle', 'index', 'thumb'].map((name) => {
      const [tip, knuckle] = [at0[name], at0.knuckles[name]];
      if (name === 'thumb') return { root: [tip[0], floor + 90], tip: [tip[0], floor + 50], r: [32, 29] }; // it lies under the floor and comes up as a pillar
      const under = (floor + 34 - tip[1]) / (knuckle[1] - tip[1]); // its lower end hides in the floor, nothing ever floats
      return { root: [mix(tip[0], knuckle[0], under), floor + 34], tip: [tip[0], tip[1]], r: [30, 26] };
    });
    if (build <= 0) sceneHand(ctx, t, s, { low, bare: true });
    // the house comes up from below, first only its floor
    const rise = 420 * (1 - s2(lin(0.05, 0.42, u)));
    ctx.save();
    if (build <= 0) {
      ctx.translate(0, rise);
      foundation(ctx, v, t, next);
      street(ctx, v);
      shell(ctx, v, -1, t, next);
    } else {
      const inside = my.sheet(1, (c) => {
        outsideTheHouse(c, v);
        foundation(c, v, t, next);
        street(c, v);
        storey(c, v, 0, t, next);
        shell(c, v, 0, t, next);
      });
      const [, foot] = v.put(0, SLAB);
      const open = s2(lin(0, 0.8, build));
      ctx.save();
      ctx.beginPath();
      ctx.rect(-10, mix(foot, 0, open), W + 20, H);
      ctx.clip();
      ctx.drawImage(inside, 0, 0);
      ctx.restore();
      pillars(ctx, v, build, fingers, t);
      shell(ctx, v, -1, t, next);
      const covers = s2(lin(0.45, 0.92, build)); // the ceiling with its papers comes in front of the fingertips
      if (covers > 0) {
        ctx.save();
        ctx.globalAlpha *= covers;
        shell(ctx, v, 0, t, next);
        ctx.restore();
      }
    }
    ctx.restore();
  },
});

export const houseShots = (out) => [{ id: '3.10', draw: sceneHouse, out }];
