// Station C: two hundred dishes on a sheet of squared paper, seen across the table. One lamp from the left, a comb of pipettes that goes over the rows, and four dishes that leave them.
import { art, circlePts, clamp, form, halo, lin, memo, mix, mixHex, orbitStage, P, prng, q4, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { body, dish, fade, rim } from './signs.mjs';
import { box, faded, ground, near } from './c_kit.mjs';
import { small } from './c_props.mjs';

// One unit is the way from dish to dish: columns 0…19 along X, rows 0…9 into the depth.
const [COLUMNS, ROWS] = [20, 10];
const WIDE = 0.7;
const PAPER = [[-1, 10], [20, 10], [20, -1], [-1, -1]]; // from its far left corner on, clockwise
const LAMP = [-2.6, 2.4];
/** The four: column, row, and where on the table in front they come to stand */
const FEW = [[4, 3, 2.75, -3.0], [8, 6, 6.8, -4.0], [12, 2, 10.95, -3.0], [16, 5, 14.95, -3.9]];
const GROWN = 3; // how many units wide they are there

/** The camera over the table. at = floor point it looks at, px = where that lies on the page, k = px per unit there */
export const tableCam = ({ at, px, k, tilt, rot }) => orbitStage({ at, px, k, tilt, rot, f: 1500 });
/** Dish number i of the four, out 0..1 = its way to the front: [x, y, width, tilt] on the page */
export function fewAt(S, i, out) {
  const [column, row, x, z] = FEW[i];
  const e = q4(out);
  const [wx, wz] = [mix(column, x, e), mix(row, z, e)];
  const [px, py] = S.fl(wx, wz);
  const [, away] = S.turn(wx, wz);
  const size = Math.exp(mix(Math.log(WIDE), Math.log(GROWN), e));
  const lift = 2.1 * Math.sin(Math.PI * clamp(out * 1.02)) ** 0.8;
  return { x: px, y: py - lift * S.k(away), w: size * S.k(away), tilt: S.h / (S.d + away), foot: [wx, wz], size, lift };
}

const SHADE = '#3a1f5e';
/** Shadow of a round thing on the table: a sprite laid along the ray from the lamp. (x, z) = foot, r = radius, long = length, all in units */
function shadow(c, S, x, z, r, long, alpha, lift = 0) {
  const far = Math.hypot(x - LAMP[0], z - LAMP[1]) || 1;
  const [dx, dz] = [(x - LAMP[0]) / far, (z - LAMP[1]) / far];
  const [fx, fz] = [x + dx * lift * 0.9, z + dz * lift * 0.9];
  const a = S.fl(fx, fz);
  const b = S.fl(fx + dx * long, fz + dz * long);
  const side = S.fl(fx - dz * r, fz + dx * r);
  c.save();
  c.globalAlpha *= alpha;
  c.transform((b[0] - a[0]) / 300, (b[1] - a[1]) / 300, (side[0] - a[0]) / 60, (side[1] - a[1]) / 60, a[0], a[1]);
  c.drawImage(art('c dish shadow', 420, 140, (q) => {
    q.translate(70, 70);
    form(q, (p) => { p.arc(0, 0, 60, Math.PI / 2, -Math.PI / 2); p.lineTo(280, -56); p.arc(280, 0, 56, -Math.PI / 2, Math.PI / 2); p.closePath(); }, null, fade(40, 0, 345, 0, SHADE, 0.95));
  }), -70, -70, 420, 140);
  c.restore();
}
/** A small dish as it stands in the rows, lit from the left. kind 0…3, tilt in steps of 0.05 */
const rowDish = (kind, tilt, done) => art(`c row dish ${kind} ${tilt} ${done}`, 240, 200, (q) => {
  dish(q, 120, 110, 190, { tilt: tilt / 20, cells: 0.8, young: 0, lit: 0, seed: 11 + kind, spin: kind });
  const flat = tilt / 20;
  const top = 110 - 190 * 0.15 * Math.sqrt(1 - (flat * 0.9) ** 2);
  form(q, (p) => { p.ellipse(120, 110, 95, 95 * flat, 0, 0, Math.PI); p.ellipse(120, top, 95, 95 * flat, 0, Math.PI, 0); }, null, fade(18, 100, 96, 108, '#ffe3a4', 0.85), fade(226, 120, 130, 112, '#1c1350', 0.75), fade(120, 150, 120, 70, '#a58be0', 0.45), done && fade(120, 150, 120, 60, '#6fd6e6', 0.6));
  form(q, (p) => { p.ellipse(120, top, 95, 95 * flat, 0, Math.PI * 0.72, Math.PI * 1.36); p.ellipse(120, top, 88, 88 * flat, 0, Math.PI * 1.36, Math.PI * 0.72, true); }, '#fffbe8');
}, 1);

/**
 * The whole picture. S = tableCam() · sheet = options of squared(), null = no paper yet · grown 0..1 = the dishes are there · comb = the column over which the pipettes hang, −3 before … 24 after
 * few 0..1 = the four go to the front · works = [0..1 × 4] · count 0..1 = the number · source 0..1 · without = one of the four is left out
 */
export function dishTable(c, t, S, { sheet = {}, grown = 1, comb, few, works, count, source, without = -1 }) {
  ground(c, 'table room', (x, y) => 0.1 + 0.8 * near(x, y, 260, 40, 900, 0.5, 1.2), [[0, '#0d0b34'], [0.35, '#2a2068'], [0.7, '#6d4678'], [1, '#d99a72']]);
  c.drawImage(soft('c table city', W + 240, 260, (q) => { const random = prng(5); for (let i = 0; i < 46; i++) form(q, circlePts(random() * (W + 240), 40 + random() * 190, 8 + random() * 20, 24), ['#ffbf6e', '#f59a5c', '#8fb4e8'][i % 3]); }, 10), -120, -60, W + 240, 260);
  const table = [S.fl(-30, 13), S.fl(44, 13), [W + 500, 1500], [-500, 1500]];
  const [lx, ly] = S.fl(...LAMP);
  form(c, table, '#4a3478', fade(lx, ly, lx + 1500, ly + 60, '#a4688a', 0.85), fade(1980, 300, 1100, 500, '#221a58', 0.8));
  form(c, [table[0], table[1], [table[1][0], table[1][1] + 7], [table[0][0], table[0][1] + 7]], '#e8a980');
  if (sheet) squared(c, S, sheet);
  const lit = [...S.fl(LAMP[0] + 5.5, 3), 1050];
  halo(c, ...lit, '#ffcf80', 0.34, { flat: 0.5, grain: 0.3 });
  rows(c, t, S, { comb, few, grown });
  if (few > 0) ground(c, 'table evening', (x, y) => clamp(1.15 - near(x, y, 900, 860, 640, 0.62, 2.2) * 1.3), [[0, '#1d1458', 0], [1, '#1d1458', 0.62]], { alpha: s2(few) }); // the light stays in front
  if (few > 0) halo(c, 960, 800, 1300, '#f0964e', 0.42 * s2(few), { flat: 0.36, grain: 0.4 });
  if (count > 0) number(c, S, count, few);
  lamp(c, S);
  for (const i of [1, 3, 0, 2]) if (i !== without && few > 0) one(c, t, S, i, few, works[i]);
  if (source > 0) small(c, 'HUMAN SKIN CELLS IN A LAB · PNAS 2026', 64, 864, { a: s2(source), color: P.cream });
}

/** The squared paper on the table. from = [x, y, w, h] of the sheet when it still hangs on the wall, lies 0..1 = how far it has come down from there */
export function squared(c, S, { from = null, lies = 1 } = {}) {
  const e = from ? lies : 1;
  const at = (x, z) => { const to = S.fl(x, z); return e >= 1 ? to : [mix(from[0] + ((x + 1) / 21) * from[2], to[0], e), mix(from[1] + ((10 - z) / 11) * from[3], to[1], e)]; };
  const quad = PAPER.map(([x, z]) => at(x, z));
  const [lx, ly] = S.fl(...LAMP);
  const step8 = Math.round(e * 12) / 12;
  form(c, [quad[3], quad[2], [quad[2][0], quad[2][1] + 9], [quad[3][0], quad[3][1] + 9]], '#8a5a66');
  form(c, quad, mixHex('#f3e4bd', '#e3b98c', step8), fade(lx + 250, ly, lx + 1500, ly - 40, '#ffedbe', 0.95), fade(1960, 120, 900, 420, '#7a4c86', 0.75 * e ** 2));
  c.save();
  c.strokeStyle = '#a5603c';
  for (const [step, width, alpha] of [[0.5, 1.3, 0.3], [1, 2.4, 0.5]]) {
    c.save();
    c.globalAlpha *= alpha;
    c.lineWidth = width;
    c.beginPath();
    for (let x = -1 + step; x < 20; x += step) { c.moveTo(...at(x, -1)); c.lineTo(...at(x, 10)); }
    for (let z = -1 + step; z < 10; z += step) { c.moveTo(...at(-1, z)); c.lineTo(...at(20, z)); }
    c.stroke();
    c.restore();
  }
  c.restore();
}
function rows(c, t, S, { comb, few, grown }) {
  const list = memo('c rows', () => Array.from({ length: COLUMNS * ROWS }, (_, i) => ({ x: i % COLUMNS, z: ROWS - 1 - Math.floor(i / COLUMNS), kind: (i * 7 + Math.floor(i / COLUMNS)) % 4, late: ((i * 37) % 100) / 100 })));
  const there = (one) => s2(clamp(grown * 1.7 - 0.45 * (one.x / COLUMNS) - 0.25 * one.late));
  const gone = (one) => few > 0.06 && // until then the one that takes off is drawn over it
    FEW.some(([x, z]) => x === one.x && z === one.z);
  const seen = list.map((one) => { const [, away] = S.turn(one.x, one.z); const [px, py] = S.fl(one.x, one.z); return { ...one, px, py, k: S.k(away), tilt: S.h / (S.d + away) }; }).filter(({ px, py }) => px > -260 && px < W + 160 && py < 1200);
  for (const one of seen) if (!gone(one)) shadow(c, S, one.x, one.z, WIDE * 0.5, 0.5 + 0.052 * Math.hypot(one.x - LAMP[0], one.z - LAMP[1]), 0.8 * there(one));
  seen.toSorted((a, b) => a.py - b.py).forEach((one) => {
    if (gone(one)) { const w = one.k * WIDE; form(c, (q) => q.ellipse(one.px, one.py, w * 0.5, w * 0.5 * one.tilt, 0, 0, 7), 'rgba(120,64,70,.4)'); return; } // its print on the paper
    const since = comb - one.x; // columns since the drop fell
    const u = there(one);
    if (u <= 0) return;
    const w = one.k * WIDE * mix(0.5, 1, u);
    const tilt = Math.round(clamp(one.tilt, 0.2, 0.95) * 20);
    faded(c, u, (q) => q.drawImage(rowDish(one.kind, tilt, since > 0.35), one.px - (120 / 190) * w, one.py - (110 / 190) * w, (240 / 190) * w, (200 / 190) * w));
    if (since > 0 && since < 5) { // the drop spreads as a ring of light
      const ring = clamp(since / 3);
      halo(c, one.px, one.py - w * 0.08, w * (0.8 + 0.5 * ring), '#8fe6f0', 0.8 * (1 - since / 5), { flat: one.tilt, grain: 0.2 });
    }
  });
  if (comb > -6 && comb < 26) pipettes(c, t, S, comb);
}
/** Ten tips on one rail, one over every row */
function pipettes(c, t, S, x) {
  const at = (z, y) => { const [, away] = S.turn(x, z); const [px, py] = S.fl(x, z); return [px, py - y * S.k(away), S.k(away)]; };
  for (let row = ROWS - 1; row >= 0; row--) {
    const [px, tip, k] = at(row, 0.62);
    const [, neck] = at(row, 1.25);
    const [, top] = at(row, 2.05);
    form(c, [[px - 0.11 * k, neck], [px + 0.11 * k, neck], [px + 0.03 * k, tip], [px - 0.03 * k, tip]], '#bfe9ee', fade(px + 0.12 * k, neck, px - 0.05 * k, neck, '#4f7fa8', 0.7));
    form(c, box(px - 0.055 * k, mix(neck, tip, 0.35), 0.11 * k, (tip - neck) * 0.2), P.g2);
    form(c, box(px - 0.17 * k, top, 0.34 * k, neck - top), '#3c4a86', fade(px - 0.2 * k, 0, px + 0.04 * k, 0, '#ffdca4', 0.85), fade(px + 0.2 * k, 0, px, 0, '#141542', 0.7));
    const fall = ((x + row * 0.13) % 1 + 1) % 1; // a drop on its way down, one for every column
    const [, y] = at(row, mix(0.6, 0.12, fall * fall));
    form(c, (q) => q.ellipse(px, y, 0.045 * k, 0.07 * k, 0, 0, 7), P.g1);
  }
  const [a, b] = [at(-0.8, 2.05), at(9.8, 2.05)];
  const [a2, b2] = [at(-0.8, 2.6), at(9.8, 2.6)];
  const w = 0.3;
  const face = [[a[0] - w * a[2], a2[1]], [b[0] - w * b[2], b2[1]], [b[0] - w * b[2], b[1]], [a[0] - w * a[2], a[1]]];
  const front = [[a[0] - w * a[2], a2[1]], [a[0] + w * a[2], a2[1]], [a[0] + w * a[2], a[1]], [a[0] - w * a[2], a[1]]];
  const topside = [[a[0] - w * a[2], a2[1]], [b[0] - w * b[2], b2[1]], [b[0] + w * b[2], b2[1]], [a[0] + w * a[2], a2[1]]];
  const other = [[a[0] + w * a[2], a2[1]], [b[0] + w * b[2], b2[1]], [b[0] + w * b[2], b[1]], [a[0] + w * a[2], a[1]]];
  form(c, other, '#262c66');
  form(c, face, '#e9c795', fade(b[0], b[1], a[0], a[1], '#7a5a84', 0.6));
  form(c, topside, '#6b78b4', fade(a[0] - 60, a2[1], a[0] + 160, a2[1] - 60, '#ffe6b8', 0.8));
  body(c, front, '#2b3270', fade(front[0][0], 0, front[1][0], 0, '#ffd89c', 0.8), rim(front, '#ffeec4', 4, 0.8));
}
/** 200 CANDIDATES lies on the table in front of the rows, as if painted on it */
function number(c, S, count, few) {
  const a = s2(count * 1.6) * (1 - s2(lin(0, 0.35, few)));
  if (a <= 0) return;
  const [x, z] = [4, -3.45];
  const o = S.fl(x, z);
  const [right, up] = [S.fl(x + 1, z), S.fl(x, z + 1)];
  c.save();
  c.transform((right[0] - o[0]) / 100, (right[1] - o[1]) / 100, (o[0] - up[0]) / 100, (o[1] - up[1]) / 100, ...o);
  type(c, '200', -40 * (1 - q4(count)), 0, { size: 262, color: '#fff4d2', a });
  type(c, 'CANDIDATES', 376 - 40 * (1 - q4(count)), 0, { size: 88, font: 'sans', weight: 700, sp: 9, color: P.g1, a });
  c.restore();
}
/** One of the four, on its way or already in front */
function one(c, t, S, i, few, works) {
  const out = clamp(few * 1.36 - 0.12 * i);
  const { x, y, w, tilt, foot, size, lift } = fewAt(S, i, out);
  shadow(c, S, ...foot, size * 0.5, size * 0.5 + 1.2, 0.85 * lin(0, 0.06, few), lift);
  if (works > 0) { const [fx, fy] = S.fl(...foot); halo(c, fx, fy, w * 1.25, '#ffc25e', 0.75 * works, { flat: 0.55, grain: 0.35 }); }
  faded(c, lin(0, 0.06, few), (q) => dish(q, x, y, w, { t, tilt, cells: mix(0.75, 1, works), young: works, lit: 0.35 + 0.65 * works, seed: 3 + i, spin: 0.3 * i + 0.1 * t, slosh: 0.8 * Math.sin(out * 14) * (1 - out) }));
}
/** The lamp at the left edge: a dark shade, the warm inside and its beam in the dust */
function lamp(c, S) {
  const [fx, fy] = S.fl(...LAMP);
  const k = S.k(S.turn(...LAMP)[1]);
  const [x, y] = [Math.max(150, Math.min(330, fx)), fy - 3.9 * k];
  c.save();
  c.globalCompositeOperation = 'screen';
  form(c, [[x + 30, y + 40], [x + 150, y - 40], [x + 1750, y + 560], [x + 420, y + 1000]], null, fade(x + 40, y, x + 900, y + 430, '#6a3f24', 0.6));
  c.restore();
  scaled(c, x, y, k / 105, (q) => {
    halo(q, 60, 40, 420, '#ffd68a', 0.9, { grain: 0.3 });
    q.drawImage(art('c table lamp', 700, 700, (p) => {
      p.translate(420, 380);
      form(p, [[-420, -240], [-150, -190], [-150, -160], [-420, -206]], '#1c174e', fade(0, -250, 0, -190, '#8a6a9a', 0.7));
      const shade = [[-190, -190], [-60, -262], [150, -70], [20, 150], [-70, 90]];
      body(p, shade, '#2a2468', fade(-220, -160, -20, 20, '#7f74c0', 0.65), fade(140, 60, -20, -40, '#120f3a', 0.8), rim(shade, '#ffcf94', 6, 0.8));
      p.save();
      p.translate(85, 40);
      p.rotate(2.11);
      form(p, (g) => g.ellipse(0, 0, 128, 44, 0, 0, 7), '#ffedb8', fade(-130, 0, 40, 0, '#f0a04a', 0.7));
      p.restore();
      form(p, circlePts(92, 48, 34, 30), '#fffdf0');
    }), -420, -380, 700, 700);
  }, 0);
}
