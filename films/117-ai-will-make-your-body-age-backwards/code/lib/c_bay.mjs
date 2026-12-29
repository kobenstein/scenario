// Station C: a night full of levers, the fog over the bay with the tips of the bridge, the laboratory behind the window, and two hundred dishes seen from right above.
import { art, blob, circlePts, clamp, form, H, halo, lin, memo, mix, P, prng, q4, s2, scaled, soft, type, W } from '../../../../bausatz/index.mjs';
import { body, dish, fade, hoop, rim } from './signs.mjs';
import { box, clipTo, faded, ground, near, on, shot } from './c_kit.mjs';
import { lever, LEVERS, small } from './c_props.mjs';

const open = (points) => (c) => blob(c, points, { close: false });
const smooth = (points) => (c) => blob(c, points);
export const START = [960, 460, 260]; // the hoop on both sides of the break

// ── levers as stars ──
const STARS = memo('c lever stars', () => {
  const random = prng(41);
  const list = [];
  for (let tries = 0; list.length < 230 && tries < 9000; tries++) {
    const depth = random() ** 1.7; // 0 far … 1 near
    const [x, y] = [-160 + random() * (W + 320), -120 + random() * (H + 240)];
    const size = mix(0.09, 0.62, depth);
    if (list.every((one) => Math.hypot(one.x - x, one.y - y) > 150 * (one.size + size) + 26)) list.push({ x, y, size, depth, rot: random() * 6.28, kind: Math.floor(random() * LEVERS), late: random(), turn: random() - 0.5 });
  }
  return list.toSorted((a, b) => a.depth - b.depth);
});
export const nightSky = (c) => ground(c, 'lever night', (x, y) => 0.1 + 0.5 * near(x, y, 960, 460, 900, 0.8, 1.6), [[0, '#05051c'], [0.35, '#0f1140'], [0.7, '#23246a'], [1, '#3b3a8c']]);
/** The levers that hang in the night. r = radius of the hoop: what lies inside it is lit. sink 0..1 = they go down as lights to the height `floor` */
export function leverStars(c, t, { r, sink = 0, grow = 0, floor = 700 }) {
  for (const one of STARS) {
    const spread = 1 + 0.12 * grow * (0.3 + one.depth);
    const [x, y0] = [START[0] + (one.x - START[0]) * spread, START[1] + (one.y - START[1]) * spread + 5 * Math.sin(t * 0.7 + one.late * 6)];
    const fall = s2(clamp((sink - 0.32 * one.late) / 0.62));
    const inside = clamp((r - Math.hypot(x - START[0], y0 - START[1])) / 70 + 0.5);
    const y = mix(y0, floor + 260 * one.depth * one.late, fall * fall);
    const lit = Math.round((0.06 + 0.94 * inside) * 6) / 6;
    if (inside > 0.02 && fall < 1) halo(c, x, y, 210 * one.size * (1 - 0.6 * fall), P.g2, 0.4 * inside * (0.8 + 0.2 * Math.sin(t * 3 + one.late * 9)) * (1 - fall), { grain: 0.25 });
    const small01 = 1 - 0.75 * fall;
    if (fall < 0.98) faded(c, (0.35 + 0.65 * Math.max(inside, one.depth)) * (1 - fall ** 3), (q) => lever(q, x, y, one.size * small01, { kind: one.kind, lit, rot: one.rot + one.turn * t * 0.25 + fall * one.turn * 3, sharp: Math.ceil(one.size * 6) / 4 }));
  }
}

// ── the bay ──
/** back 0..1 = the camera has gone back through the window into the laboratory · order 0..1 = the levers are in line · name 0..1 */
const TOWERS = [[640, 560, 1], [1470, 640, 0.66]];
function tower(c, x, foot, k) {
  const w = 118 * k;
  const top = foot - 520 * k;
  const lit = fade(x + w, foot - 200, x - w * 0.4, foot - 300, '#e99a58', 0.9);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) { // the legs get slimmer in steps
      const [a, b] = [top + i * 128 * k, top + (i + 1) * 128 * k + 6];
      const half = (13 + i * 4) * k;
      form(c, box(x + side * w * 0.5 - half, a, half * 2, i === 3 ? 400 : b - a), '#4a2a3e', lit, fade(0, foot + 160, 0, foot - 200, '#241a48', 0.7));
    }
  }
  for (let i = 0; i < 4; i++) {
    const y = top + (26 + i * 128) * k;
    form(c, box(x - w * 0.5, y, w, 40 * k), '#54303f', lit, fade(0, y + 44 * k, 0, y, '#241a48', 0.5));
    form(c, box(x - w * 0.5, y + 6 * k, w, 4 * k), '#ffc88c', fade(x - w, 0, x + w * 0.4, 0, '#7a4a48', 0.8));
  }
}
const cable = (x0, y0, x1, y1, sag) => Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [mix(x0, x1, u), mix(y0, y1, u) + sag * 4 * u * (1 - u)]; });
function bay(c, t, { name = 0, glow = 1, still = 1 }) {
  nightSky(c);
  ground(c, 'bay sky', (x, y) => 0.16 + 0.62 * near(x, y, 1080, 690, 900, 0.36, 1.5), [[0, '#0b0c34'], [0.3, '#1d2262'], [0.6, '#4a4a92'], [0.85, '#a67f96'], [1, '#f0b98c']], { alpha: still });
  ground(c, 'bay moon', (x, y) => near(x, y, 920, 300, 260, 1, 1.2), [[0, '#6a78c8', 0], [1, '#dfe4ff', 0.6]], { alpha: still });
  form(c, circlePts(920, 300, 46, 60), '#f2eee2', fade(970, 340, 920, 300, '#b9b4d6', 0.7));
  c.drawImage(art('c bay bridge', W + 300, 1000, (q) => {
    q.translate(150, 0);
    const hills = [[-160, 610], [90, 560], [330, 590], [560, 545], [820, 600], [1080, 560], [1330, 520], [1600, 560], [1850, 510], [2080, 560], [2080, 1000, 1], [-160, 1000, 1]];
    body(q, smooth(hills), '#2b2e74', fade(0, 520, 0, 700, '#77689e', 0.6), rim(open(hills.slice(0, 10)), '#b79ab4', 5, 0.6, { open: true }));
    const [[ax, ay, ak], [bx, by, bk]] = TOWERS;
    const [ta, tb] = [ay - 520 * ak + 6, by - 520 * bk + 6];
    q.lineCap = 'round';
    for (const [points, width] of [[cable(-620, 330, ax, ta, 330), 11], [cable(ax, ta, bx, tb, 330), 9], [cable(bx, tb, 2150, 640, 120), 7]]) {
      const deck = 760;
      points.forEach(([x, y], i) => { if (i % 2 === 0) { q.strokeStyle = '#8a5a58'; q.globalAlpha = 0.6; q.lineWidth = 2.6; q.beginPath(); q.moveTo(x, y); q.lineTo(x, deck); q.stroke(); } });
      q.globalAlpha = 1;
      for (const [w, colour, down] of [[width, '#4a2a3e', 0], [width * 0.4, '#f2a868', -width * 0.24]]) { q.strokeStyle = colour; q.lineWidth = w; q.beginPath(); points.forEach(([x, y]) => q.lineTo(x, y + down)); q.stroke(); }
    }
    tower(q, bx, by, bk);
    tower(q, ax, ay, ak);
    for (const [x, y] of [[ax, ay - 528 * ak], [bx, by - 528 * bk]]) { halo(q, x, y, 70, '#ffd890', 0.9); form(q, circlePts(x, y, 7, 20), '#fff4c8'); }
  }), -150, 0, W + 300, 1000);
  // fog in layers, lit by the city beneath
  [[560, 0.35, '#6d6fb0', 1], [655, 0.6, '#5a5ca4', 2], [770, 1, '#3f4390', 3]].forEach(([y, speed, colour, k]) => {
    const drift = 600 * Math.sin((t * 16 * speed) / 600); // to and fro, so it never has to start anew
    c.drawImage(soft(`c fog ${k}`, 3400, 640, (q) => {
      const random = prng(60 + k);
      const crest = Array.from({ length: 15 }, (_, i) => [-100 + i * 258, 120 + 60 * Math.sin(i * 1.7 + k) + random() * 50]);
      form(q, smooth([...crest, [3600, 700, 1], [-200, 700, 1]]), colour, fade(0, 60, 0, 330, ['#d8b6c0', '#a58db8', '#7a78bc'][k - 1], 0.75), fade(0, 640, 0, 300, '#23266a', 0.8));
    }, 20 + k * 5), -740 + drift * 0.5, y - 60, 3400, 640);
    const random = prng(80 + k);
    for (let i = 0; i < 9; i++) { // the city under it
      const [x, r] = [random() * W, 110 + random() * 130];
      halo(c, x + drift * 0.1, y + 90 + random() * 120, r, '#ffc074', 0.32 * glow, { flat: 0.42, grain: 0.3 });
    }
  });
  if (name > 0) type(c, 'SAN FRANCISCO', 1836 + 24 * (1 - q4(name)), 190, { size: 124, align: 'right', color: P.cream, a: s2(name * 1.5), sp: 3 });
}

const PANE = [70, 64, 900, 580]; // the window as seen from the room
export const SHEET = [1090, 70, 740, 590]; // the squared paper
const curveAt = (u) => [SHEET[0] + 80 + u * (SHEET[2] - 170), SHEET[1] + 470 - 370 / (1 + Math.exp(-(u - 0.56) * 9))];
const RANKED = memo('c ranked levers', () => { const random = prng(17); return Array.from({ length: 13 }, (_, i) => ({ u: i / 12, from: [SHEET[0] + 70 + random() * (SHEET[2] - 140), SHEET[1] + 70 + random() * (SHEET[3] - 140)], kind: i % LEVERS, rot: random() * 6, late: random() })); });
/** In the laboratory. read 0..1 = the way of the hoop along the curve · tired, hope 0..1 = the look at the dish, a few cells that might */
export function bayLab(ctx, t, { back, name, read, tired, hope }) {
  const [px, py, pw] = PANE;
  const inner = on(960, 540, 0.46, px + pw / 2, py + 290); // the bay as it lies behind the window
  const cam = { s: Math.exp(mix(Math.log(1 / inner.s), 0, back)) };
  // the camera draws back until the window is one part of the room
  const e = (1 / cam.s - inner.s) / (1 - inner.s);
  const at = [mix(inner.x + 960 * inner.s, 960, e), mix(inner.y + 540 * inner.s, 540, e)];
  const view = on(at[0], at[1], cam.s, 960, 540);
  shot(ctx, view, (c) => {
    c.save();
    clipTo(c, box(px, py, pw, PANE[3]));
    shot(c, inner, (q) => bay(q, t, { name }));
    c.restore();
    if (back <= 0) return;
    room(c, t, { back, read, tired, hope });
  });
}
function room(c, t, { back, read, tired, hope }) {
  const [px, py, pw, ph] = PANE;
  const bar = (q, part) => body(q, part, '#2c2a6c', fade(px + pw + 40, 0, px + 200, 0, '#8a7ab4', 0.7), rim(part, '#b9a8d4', 4, 0.6));
  faded(c, s2(lin(0, 0.3, back)), (q) => bar(q, box(px + pw / 2 - 9, py, 18, ph)));
  c.drawImage(art('c lab room', W + 400, H + 400, (q) => {
    q.translate(200, 200);
    q.save();
    q.beginPath();
    q.rect(-200, -200, W + 400, H + 400);
    q.moveTo(px, py);
    q.lineTo(px, py + ph);
    q.lineTo(px + pw, py + ph);
    q.lineTo(px + pw, py);
    q.closePath();
    q.clip();
    form(q, box(-200, -200, W + 400, H + 400), '#17164a', fade(1500, 80, 900, 700, '#4a4386', 0.6), fade(-100, 1100, 300, 500, '#0b0b30', 0.8));
    halo(q, 1460, 380, 760, '#e8a56a', 0.35, { grain: 0.4 });
    q.restore();
    const frame = [box(px - 26, py - 26, pw + 52, 26), box(px - 26, py, 26, ph), box(px + pw, py, 26, ph)];
    frame.forEach((part) => bar(q, part));
    // sill and table are one board
    form(q, box(-200, py + ph + 40, W + 400, 700), '#12123c', fade(1450, 700, 1000, 1000, '#7a5468', 0.6));
    body(q, box(-200, py + ph, W + 400, 58), '#3a3478', fade(1500, py + ph, 300, py + ph, '#e2a878', 0.7), fade(0, py + ph + 62, 0, py + ph + 24, '#191846', 0.8));
  }, 0.9), -200, -200, W + 400, H + 400);
  paper(c, t, read);
  halo(c, 520, 800, 520, '#c98a78', 0.22 + 0.25 * tired, { flat: 0.4 });
  dish(c, 520, 868, 640, { t, tilt: 0.33, cells: 0.75, young: 0, slosh: 0, lit: 0.35, seed: 6 });
  microscope(c);
  if (hope > 0) for (const [dx, dy, late] of [[-150, -36, 0], [60, -66, 0.3], [140, -14, 0.6], [-30, -22, 0.45]]) { const u = s2(clamp(hope * 2 - late)); halo(c, 520 + dx, 842 + dy, 74, P.g1, 0.8 * u, { flat: 0.55, grain: 0.2 }); form(c, (q) => q.ellipse(520 + dx, 842 + dy, 20 * u, 9 * u, 0, 0, 7), '#ffeab0'); }
}
/** A microscope at the edge of the table, close and dark */
function microscope(c) {
  c.drawImage(art('c microscope', 560, 640, (q) => {
    q.translate(-1400, -470);
    const parts = [box(1500, 1016, 380, 60), [[1800, 1020], [1860, 1020], [1870, 760], [1800, 640], [1740, 640], [1800, 780]], box(1540, 900, 260, 24), box(1610, 924, 90, 40)];
    parts.forEach((part) => body(q, part, '#1a1a52', fade(1500, 600, 1700, 900, '#7a78b8', 0.5), fade(1900, 1090, 1700, 900, '#08082a', 0.8), rim(part, '#a9a4dc', 5, 0.6)));
    scaled(q, 1690, 700, 1, (r) => { for (const [x, y, w, h] of [[-40, -210, 80, 70], [-32, -150, 64, 170], [-46, 10, 92, 50], [-22, 60, 44, 70]]) body(r, box(x, y, w, h), '#24246a', fade(-50, 0, 20, 0, '#a5a3e0', 0.7), fade(60, 0, 0, 0, '#0b0b34', 0.8), rim(box(x, y, w, h), '#b9b4e8', 4, 0.6)); }, 0.34);
  }), 1400, 470, 560, 640);
}
function paper(c, t, read) {
  const [x, y, w, h] = SHEET;
  c.drawImage(art('c squared paper', w + 60, h + 60, (q) => {
    q.translate(20 - x, 20 - y);
    form(q, box(x + 14, y + 20, w, h), 'rgba(6,6,30,.5)');
    form(q, box(x, y, w, h), '#efdfb8', fade(x + w, y - 40, x + 200, y + 300, '#fffbe8', 0.9), fade(x - 40, y + h + 40, x + 240, y + 260, '#b99a94', 0.65));
    for (let i = 1; i < w / 14.8; i++) { q.fillStyle = i % 5 ? 'rgba(196,124,64,.28)' : 'rgba(176,100,48,.62)'; q.fillRect(x + i * 14.8, y, i % 5 ? 1.6 : 2.6, h); }
    for (let i = 1; i < h / 14.8; i++) { q.fillStyle = i % 5 ? 'rgba(196,124,64,.28)' : 'rgba(176,100,48,.62)'; q.fillRect(x, y + i * 14.8, w, i % 5 ? 1.6 : 2.6); }
  }), x - 20, y - 20, w + 60, h + 60);
  const at = clamp(read) * 1.12 - 0.04;
  c.save();
  c.lineCap = 'round';
  c.strokeStyle = '#2f3a86';
  c.lineWidth = 7;
  c.beginPath();
  for (let u = -0.04; u <= Math.min(1.04, at); u += 0.02) c.lineTo(...curveAt(u));
  c.stroke();
  c.restore();
  const place = curveAt(clamp(at, -0.02, 1.04));
  const seen = s2(clamp(read * 9)) * (1 - s2(lin(0.95, 1, read)));
  if (seen > 0) hoop(c, ...place, 82, { tilt: 0.42, part: 'back', lit: seen, t, thick: 0.05 });
  for (const one of RANKED) {
    const settled = q4(clamp((at - one.u) / 0.12 + 0.35));
    const goal = curveAt(one.u);
    const px = mix(one.from[0], goal[0], settled);
    const py = mix(one.from[1], goal[1], settled) - 30 * Math.sin(Math.PI * settled);
    const top = one.u > 0.72 ? settled : 0;
    if (top > 0) halo(c, px, py, 92, '#e08a20', 0.5 * top, { op: 'source-over', grain: 0.3 });
    lever(c, px, py, mix(0.34, 0.4, settled), { kind: one.kind, lit: Math.round((0.2 + 0.8 * top) * 6) / 6, rot: mix(one.rot, 0.12, settled), sharp: 1 });
  }
  if (seen > 0) hoop(c, ...place, 82, { tilt: 0.42, part: 'front', lit: seen, t, thick: 0.05 });
}

// ── two hundred dishes ──
const STEP = 76;
const [GX, GY] = [394, 122];
const FEW = [[3, 2], [8, 7], [12, 3], [17, 6]];
export const BIG = [[330, 540], [750, 540], [1170, 540], [1590, 540]].map(([x, y]) => [x, y, 360]);
/** sweep = x of the light that passes · few 0..1 = the four move out and are large · works = [0..1 × 4] · count 0..1 the number, alone = only the last dish is left out for the way on */
export function dishes(c, t, { sweep, few, works, count, source, without = -1 }) {
  ground(c, 'dish table', (x, y) => 0.12 + 0.86 * near(x, y, 760, 60, 1050, 0.82, 1.7), [[0, '#0b0b30'], [0.35, '#24226a'], [0.7, '#5c4a94'], [1, '#b98aa0']]); // one lamp, from the upper left
  const back = s2(few);
  for (let row = 0; row < 10; row++) {
    for (let column = 0; column < 20; column++) {
      const which = FEW.findIndex(([a, b]) => a === column && b === row);
      const [x, y] = [GX + column * STEP, GY + row * STEP];
      if (which >= 0 && few > 0) { form(c, circlePts(x, y, 27, 24), `rgba(8,8,36,${0.6 * back})`); continue; }
      const pass = Math.exp(-(((x - sweep) / 90) ** 2));
      const kind = (row * 7 + column * 3) % 4;
      const lit = Math.round(pass * 5);
      faded(c, 1 - 0.7 * back, (q) => q.drawImage(miniDish(kind, lit), x - 36, y - 36, 72, 72));
    }
  }
  if (count > 0) {
    const a = s2(count * 1.4) * (1 - s2(lin(0, 0.5, few)));
    if (a > 0) {
      type(c, '200', 60 - 20 * (1 - q4(count)), 470, { size: 178, color: P.cream, a });
      type(c, 'CANDIDATES', 64 - 20 * (1 - q4(count)), 520, { size: 34, font: 'sans', weight: 700, sp: 4, color: P.g1, a });
    }
  }
  if (few > 0) FEW.forEach(([column, row], i) => {
    if (i === without) return;
    const e = q4(clamp(few * 1.3 - 0.1 * i));
    const [x, y, w] = [mix(GX + column * STEP, BIG[i][0], e), mix(GY + row * STEP, BIG[i][1], e), Math.exp(mix(Math.log(60), Math.log(BIG[i][2]), e))];
    form(c, (q) => q.ellipse(x + 34 * e, y + 52 * e, w * 0.53, w * 0.53, 0, 0, 7), `rgba(5,5,26,${0.6 * e})`);
    dish(c, x, y, w, { t, tilt: 1, cells: mix(0.55, 1, works[i]), young: works[i], lit: 0.5 + 0.5 * works[i], seed: 3 + i, spin: 0.3 * i + 0.05 * t });
  });
  if (source > 0) small(c, 'HUMAN SKIN CELLS IN A LAB · PNAS 2026', 64, 874, { a: s2(source) });
}
const miniDish = (kind, lit) => art(`c mini dish ${kind} ${lit}`, 72, 72, (q) => {
  form(q, circlePts(39, 41, 30, 40), 'rgba(4,4,24,.55)');
  const path = circlePts(36, 36, 29, 48);
  const tone = ['#4a4590', '#544c9a', '#5c4f92', '#423f88'][kind];
  body(q, path, tone, lit && ((p) => faded(p, lit / 6, (r) => { r.fillStyle = '#4fb8d8'; r.fillRect(0, 0, 72, 72); })), fade(60, 60, 30, 30, '#26246a', 0.7), rim(path, '#a9b4ee', 4, 0.9));
  const random = prng(kind + 5);
  for (let i = 0; i < 9; i++) { const [a, r] = [i * 2.4 + kind, 5 + 15 * Math.sqrt(random())]; form(q, circlePts(36 + Math.cos(a) * r, 36 + Math.sin(a) * r, 3.4, 12), '#9184b8'); }
}, 2);
