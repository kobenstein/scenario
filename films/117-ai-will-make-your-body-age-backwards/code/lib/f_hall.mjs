// S.21 to S.26: a nursing home in 1990. The long hall in the late light, ten people around ninety, a blanket, iron, a leg that lifts, and the hall again from far away.
import { art, blob, circlePts, clamp, form, halo, limb, mix, personS, s2, spline, type, W } from '../../../../bausatz/index.mjs';
import { aged, blot, dusk, faded, lamplight, lineOf, motes, page } from './f_kit.mjs';
import { body, fade, flame, rim } from './signs.mjs';

/** Two views of the same room, metres → page. eye = height of the eye, back = metres further away */
const VIEWS = { door: { x: 1230, y: 430, f: 900, eye: 1.6, back: 0 }, far: { x: 960, y: 330, f: 980, eye: 3, back: 6.5 } };
const place = ({ x, y, f, eye, back }) => (mx, up, z) => { const k = f / (z + back); return [x + mx * k, y + (eye - up) * k, k]; };
const [LEFT, RIGHT, TOP, END] = [-4, 4.4, 5, 24];
const WINDOWS = Array.from({ length: 8 }, (_, i) => [2.5 + i * 2.55, 4.15 + i * 2.55]);
const SEATS = Array.from({ length: 10 }, (_, i) => 3.55 + i * 1.62);
/** Outline of the nearest whole window of the first view, for the way in from the sheet */
export const firstWindow = () => { const p = place(VIEWS.door); const [a, b] = WINDOWS[0]; return [p(LEFT, 4.3, a), p(LEFT, 4.3, b), p(LEFT, 1.25, b), p(LEFT, 1.25, a)].map(([x, y]) => [x, y]); };
const roomOf = (ctx, name) => page(ctx, `hall ${name}`, (c) => {
  const p = place(VIEWS[name]);
  const quad = (list) => list.map(([mx, up, z]) => p(mx, up, z).slice(0, 2));
  const near = name === 'door' ? 1.2 : -3.4;
  dusk(c, VIEWS[name].x, VIEWS[name].y, 900, [[0, '#33265a'], [0.5, '#7a5580'], [1, '#f0b888']], { flat: 0.8 });
  // ceiling, right wall, end wall, floor
  body(c, quad([[LEFT, TOP, near], [RIGHT, TOP, near], [RIGHT, TOP, END], [LEFT, TOP, END]]), '#5a447c', fade(VIEWS[name].x, VIEWS[name].y, VIEWS[name].x + 300, -160, '#e0a088', 0.7));
  body(c, quad([[RIGHT, TOP, near], [RIGHT, 0, near], [RIGHT, 0, END], [RIGHT, TOP, END]]), '#8a6284', fade(VIEWS[name].x, 460, W + 100, 520, '#ffd49c', 0.8), fade(W + 160, 300, W - 330, 500, '#2c2258', 0.85));
  body(c, quad([[LEFT, TOP, END], [RIGHT, TOP, END], [RIGHT, 0, END], [LEFT, 0, END]]), '#c98f88', fade(...p(LEFT, 2, END).slice(0, 2), ...p(RIGHT, 1, END).slice(0, 2), '#ffeab8', 0.9));
  { const [a, b, d, e] = quad([[-0.7, 2.6, END], [0.9, 2.6, END], [0.9, 0, END], [-0.7, 0, END]]); form(c, [a, b, d, e], '#6a4a78'); }
  body(c, quad([[LEFT, 0, near], [RIGHT, 0, near], [RIGHT, 0, END], [LEFT, 0, END]]), '#7a4e64', fade(VIEWS[name].x, VIEWS[name].y, VIEWS[name].x - 200, 1160, '#f6b888', 0.85));
  for (let i = 0; i <= 14; i++) { const mx = mix(LEFT, RIGHT, i / 14); const [a, b] = quad([[mx, 0, near], [mx, 0, END]]); lineOf(c, [a, b], [[2.4, 'rgba(60,34,70,.42)']]); }
  // the wall with the high windows, light in every one
  body(c, quad([[LEFT, TOP, near], [LEFT, 0, near], [LEFT, 0, END], [LEFT, TOP, END]]), '#54407a', fade(p(LEFT, 2, END)[0], 400, -100, 500, '#a87090', 0.7));
  { const [a, b, d, e] = quad([[LEFT, 0.95, near], [LEFT, 0.95, END], [LEFT, 0, END], [LEFT, 0, near]]); form(c, [a, b, d, e], '#40306a'); }
  for (const [from, to] of WINDOWS) {
    const glass = quad([[LEFT, 4.3, from], [LEFT, 4.3, to], [LEFT, 1.25, to], [LEFT, 1.25, from]]);
    body(c, glass, '#ffd58e', fade(glass[0][0], glass[0][1], glass[2][0], glass[2][1] + 60, '#fffbe4', 0.95), rim(glass, '#f0a060', 10, 0.5));
    lineOf(c, [...glass, glass[0]], [[p(LEFT, 0, from)[2] * 0.055, '#6a4a86']]);
    const mid = (from + to) / 2;
    for (const line of [[[LEFT, 4.3, mid], [LEFT, 1.25, mid]], [[LEFT, 3.3, from], [LEFT, 3.3, to]], [[LEFT, 2.3, from], [LEFT, 2.3, to]]]) lineOf(c, quad(line), [[p(LEFT, 0, mid)[2] * 0.035, '#6a4a86']]);
    const sill = quad([[LEFT, 1.25, from - 0.1], [LEFT, 1.25, to + 0.1], [LEFT + 0.34, 1.2, to + 0.1], [LEFT + 0.34, 1.2, from - 0.1]]);
    body(c, sill, '#b98a90', fade(sill[0][0], sill[0][1] - 20, sill[2][0], sill[2][1] + 20, '#fff0c4', 0.9));
    // the light on the floor
    const pool = quad([[-3.1, 0, from + 0.5], [1.7, 0, from + 1.5], [1.7, 0, to + 1.5], [-3.1, 0, to + 0.5]]);
    body(c, pool, null, fade(pool[0][0] - 60, 0, pool[2][0] + 260, 0, '#ffe6a4', 0.75, 1.4));
  }
  lamplight(c, `f hall ${name}`, ...(name === 'door' ? [640, 470] : [700, 420]), 1050, { flat: 0.75, floor: 0.08, amount: 0.8, dark: '#33286c', half: '#b094bc' }); // the late light comes in through the windows, the far wall and the ceiling lie in the evening
});
/** The beams between window and floor, as one soft picture over the people */
const beams = (ctx, name, a) => faded(ctx, a, (q) => page(q, `hall beams ${name}`, (c) => {
  const p = place(VIEWS[name]);
  for (const [from, to] of WINDOWS) { const quad = [[LEFT, 4.3, from], [LEFT, 4.3, to], [1.7, 0, to + 1.5], [1.7, 0, from + 1.5]].map((v) => p(...v).slice(0, 2)); body(c, quad, null, fade(quad[0][0], quad[0][1], quad[2][0], quad[2][1], '#ffe0a0', 0.3, 1.2)); }
}));
const chair = (c, x, y, h, { flip = 1, lit = 1 } = {}) => { // side view, the seat .265 h above the floor
  const w = h * 0.24;
  for (const [a, b, d, e] of [[-0.62, -0.72, 0.09, 0.72], [0.42, -0.265, 0.08, 0.265], [-0.6, -0.29, 1.12, 0.055], [-0.6, -0.72, 0.5, 0.06]]) body(c, (q) => q.rect(x + flip * a * w - (flip < 0 ? d * w : 0), y + b * h, d * w, e * h), '#6a4470', fade(x - w, y - h * 0.6, x + w * 0.5, y - h * 0.3, '#ffce94', 0.8 * lit));
};
const LOOKS10 = [['teal', 'white', 'bun'], ['plum', 'silver', 'short'], ['rose', 'white', 'curl'], ['slate', 'white', 'short'], ['moss', 'silver', 'bob'], ['sand', 'white', 'short'], ['sky', 'white', 'bun'], ['indigo', 'silver', 'short'], ['rose', 'silver', 'bob'], ['teal', 'white', 'short']];
/** people 0..1 = they are there · candles 0..1 = their candles on the sill · empty = the chairs on the other side */
export function hall(ctx, t, { view = 'door', candles = 0, empty = 0, dust = 1, people = 1 }) {
  roomOf(ctx, view);
  const p = place(VIEWS[view]);
  for (let i = 9; i >= 0; i--) {
    const z = SEATS[i];
    const [look, hair, cut] = LOOKS10[i];
    if (candles > 0) {
      const [cx, cy, k] = p(LEFT + 0.2, 1.24, z - 0.12);
      const high = k * (0.11 + 0.05 * ((i * 7) % 3)); // nearly down
      const wide = k * 0.13;
      body(ctx, (c) => c.roundRect(cx - wide / 2, cy - high, wide, high, 2), '#c98a5c', fade(cx + wide, 0, cx - wide * 0.2, 0, '#fff0c4', 0.7));
      flame(ctx, cx, cy - high, k * 0.24, { t: t + i, lit: candles, glow: 2.4 });
    }
    if (empty > 0) { const [x, y, k] = p(3.1, 0, z); blot(ctx, x, y, k * 0.42, k * 0.07, '#3a2458', 0.6); chair(ctx, x, y, k * 1.7, { flip: -1, lit: 0.9 }); }
    if (!people) continue;
    const [x, y, k] = p(-2.75, 0, z);
    const h = k * (1.62 + 0.08 * Math.sin(i * 3.1));
    blot(ctx, x + k * 0.3, y, k * 0.75, k * 0.09, '#3a2458', 0.65);
    chair(ctx, x, y, h);
    personS(ctx, x, y, h, { t: t + i * 1.3, look: aged(look, hair), hair: cut, sit: 1, arms: 'desk', nod: 0.05 + 0.08 * Math.sin(t * 0.8 + i * 2), turn: 0.8 + 0.2 * Math.sin(i * 5), lean: -0.1, l: 1, r: 0.05, shade: 0.9 });
    lineOf(ctx, spline([[x - h * 0.2, y - h * 0.7], [x - h * 0.17, y - h * 0.75], [x - h * 0.13, y - h * 0.7], [x - h * 0.115, y]], 20), [[h * 0.02, '#4a2c50'], [h * 0.007, '#ffcf98', 0.8]]); // the cane hangs on the back of the chair
  }
  beams(ctx, view, 0.9 + 0.1 * Math.sin(t * 0.7));
  if (dust > 0) motes(ctx, t, view === 'door' ? { x: 60, y: 60, w: 1300, h: 860 } : { x: 300, y: 80, w: 1200, h: 800 }, 60, '#fff0c4', 1.1);
  if (view !== 'door') return;
  page(ctx, 'hall frame', (c) => { // we stand in the door
    body(c, [[-140, -140], [58, -140], [40, 1220], [-140, 1220]], '#241c50', fade(70, 500, -40, 500, '#c98a8c', 0.6));
    body(c, [[W + 140, -140], [1806, -140], [1828, 1220], [W + 140, 1220]], '#2a2056', fade(1800, 500, 1890, 500, '#e8a890', 0.7));
    form(c, (q) => q.arc(1866, 640, 19, 0, 7), '#e0a850', fade(1850, 620, 1880, 650, '#fff4c4', 0.9));
  });
}

// ── S.23, S.24 · the blanket ──
const PATCHES = [['#8a5a86', '#e8b48c', '#4c7f8c', '#c98a4e', '#5d63a4'], ['#d9b48c', '#6a4a86', '#b0708a', '#3f6f86', '#e2c49a']].map((row) => row);
/** Page y at which the fringe comes to rest: under it one still sees the floor and their feet */
export const LAID = 846;
/** The patchwork blanket over the whole page. low = page y of its lower edge, off 0..1 = it is drawn away to the upper left, dark 0..1 = it gets quiet under it */
export function bigBlanket(ctx, t, { low, off = 0, dark = 0 }) {
  if (low < -120 || off >= 1) return;
  const wave = (x, k, amp = 1) => amp * (46 * Math.sin(x * 0.0031 + k * 0.9 + t * 1.6) + 20 * Math.sin(x * 0.0083 - t * 2.1 + k));
  const shift = [-3500 * off, -300 * off];
  ctx.save();
  ctx.translate(...shift);
  ctx.rotate(-0.16 * off);
  const n = 40;
  const edge = Array.from({ length: n + 1 }, (_, i) => { const x = -300 + (i * (W + 1000)) / n; return [x, low + wave(x, 0) + 90 * Math.sin((Math.PI * i) / n)]; });
  const shape = [[-300, -400], [W + 700, -400], ...edge.toReversed()];
  ctx.save();
  ctx.translate(0, 34);
  form(ctx, shape, 'rgba(24,14,52,.45)');
  ctx.restore();
  body(ctx, shape, '#4a3470', fade(300, -200, 1000, 1000, '#7d5a94', 0.7), fade(W + 300, 1200, 1000, 400, '#221a50', 0.9));
  ctx.save();
  ctx.beginPath();
  shape.forEach((q) => ctx.lineTo(...q));
  ctx.clip();
  const SIZE = 196; // patches sewn together, each hangs a little with the cloth
  const corner = (i, k) => { const x = -300 + i * SIZE; return [x + 10 * Math.sin(k * 1.7 + i), low - 62 - k * SIZE + 0.8 * wave(x, k * 0.8 + 0.4) + 90 * Math.sin((Math.PI * (x + 300)) / (W + 1000)) * (1 - 0.1 * k)]; };
  for (let k = 0; k < 7; k++) for (let i = 0; i < 15; i++) {
    const four = [corner(i, k), corner(i + 1, k), corner(i + 1, k + 1), corner(i, k + 1)];
    if (four.every(([, y]) => y + shift[1] < -160)) continue;
    form(ctx, four, PATCHES[(i + k) % 2][(i * 3 + k * 2) % 5]);
    const [mx, my] = four.reduce(([a, b], [x, y]) => [a + x / 4, b + y / 4], [0, 0]);
    const seam = four.map(([x, y]) => [mix(mx, x, 0.88), mix(my, y, 0.88)]);
    ctx.save();
    ctx.setLineDash([15, 12]);
    lineOf(ctx, [...seam, seam[0]], [[4.5, '#fff0cc', 0.62]]);
    ctx.restore();
    lineOf(ctx, [...four, four[0]], [[5, '#33235c', 0.7]]);
  }
  for (let k = 0; k < 7; k++) { // folds that hang like waves
    const y = low - 150 - k * 190;
    const line = Array.from({ length: 25 }, (_, i) => { const x = -300 + (i * (W + 1000)) / 24; return [x, y + wave(x, k + 1, 1.3) + 120 * Math.sin((Math.PI * i) / 24 + k)]; });
    const band = [...line, ...line.toReversed().map(([x, py]) => [x, py + 104])];
    body(ctx, band, null, fade(960, y - 30, 960, y + 190, '#ffd9a8', 0.4), fade(960, y + 230, 960, y + 60, '#2a1f58', 0.6));
  }
  if (dark > 0) { ctx.globalAlpha *= 0.42 * dark; ctx.fillStyle = '#1c1650'; ctx.fillRect(-400, -500, W + 1200, 2400); }
  ctx.restore();
  lineOf(ctx, edge, [[46, '#2a1f58'], [38, '#c98a5c'], [6, '#ffe9c0', 0.8]]);
  for (let i = 0; i < 90; i++) { const u = i / 90; const at = u * n; const j = Math.floor(at); const [x, y] = [mix(edge[j][0], edge[j + 1][0], at - j), mix(edge[j][1], edge[j + 1][1], at - j)]; lineOf(ctx, [[x, y + 14], [x + 9 * Math.sin(i + t * 2), y + 66]], [[8, i % 2 ? '#e0b080' : '#b87c62']]); }
  ctx.restore();
}
/** An iron disc from the front, r = radius, part 0..1 = how much of it is there, from below */
export const ironDisc = (ctx, x, y, r, { rot = 0, part = 1, glint = 0 } = {}) => {
  ctx.save();
  if (part < 1) { ctx.beginPath(); ctx.rect(x - r * 1.2, y + r - 2 * r * part, 2.4 * r, 2 * r * part + 8); ctx.clip(); }
  const size = r > 180 ? 640 : 300;
  const picture = art(`f disc ${size}`, size, size, (c) => {
    const m = size / 2;
    const k = m / 100;
    const ring = (rr) => (q) => q.arc(m, m, rr * k, 0, 7);
    body(c, ring(97), '#39407a', fade(m - 80 * k, m - 90 * k, m + 10 * k, m + 10 * k, '#ffd9a0', 0.9), fade(m + 90 * k, m + 90 * k, m, m, '#141438', 0.9), rim(ring(97), '#8f9ad0', 5 * k, 0.7));
    body(c, ring(78), '#2f3570', fade(m + 60 * k, m + 70 * k, m - 20 * k, m - 10 * k, '#a87a94', 0.6), fade(m - 74 * k, m - 74 * k, m - 6 * k, m - 6 * k, '#12122f', 0.9)); // a cast plate: a thick rim, a sunken face, letters that stand out of it
    c.strokeStyle = '#565fa6';
    c.lineWidth = 3 * k;
    c.beginPath();
    ring(41)(c);
    c.stroke();
    for (const [side, text] of [[-1, 'HEAVY'], [1, 'IRON']]) for (const [i, letter] of [...text].entries()) {
      const a = side * (-Math.PI / 2) * -1 + side * -1 * (i - (text.length - 1) / 2) * 0.34;
      c.save();
      c.translate(m + Math.cos(a) * 60 * k, m + Math.sin(a) * 60 * k);
      c.rotate(a + (side < 0 ? Math.PI / 2 : -Math.PI / 2));
      type(c, letter, 0, 9 * k, { size: 25 * k, font: 'sans', weight: 800, align: 'center', color: '#c9a690' });
      c.restore();
    }
    body(c, ring(30), '#4a5296', fade(m - 26 * k, m - 30 * k, m + 8 * k, m + 8 * k, '#ffe6b0', 0.9), rim(ring(30), '#1b1c48', 5 * k, 0.6));
    form(c, ring(11), '#100f2c');
  }, 1);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.drawImage(picture, -r, -r, 2 * r, 2 * r);
  ctx.rotate(-rot);
  if (glint > 0) { const a = -2.5 + 1.6 * glint; halo(ctx, Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88, r * 0.42, '#fff4d0', Math.sin(Math.PI * glint), { grain: 0.1 }); }
  ctx.restore();
};
export const DISCS = [[560, 610, 262], [1010, 672, 200], [1330, 724, 148]];
/** The iron on the floor and the marks on the wall. marks = 0 … 8 strokes, glint 0..1 runs over the discs, show(i) 0..1 = disc i is there */
export function iron(ctx, t, { marks, glint, show = () => 1 }) {
  page(ctx, 'iron wall', (c) => {
    dusk(c, 640, 330, 1080, [[0, '#231a4c'], [0.3, '#47336c'], [0.56, '#8a5a80'], [0.8, '#e09c80'], [1, '#ffdca0']], { flat: 0.8, base: 0.05 });
    form(c, (q) => q.rect(-140, 850, W + 280, 400), '#6a4260', fade(620, 830, 900, 1130, '#ffc58c', 0.85), fade(W + 140, 1000, 1300, 950, '#2a1c50', 0.8));
    for (let i = 0; i < 9; i++) lineOf(c, [[-140 + i * 260, 1240], [300 + i * 150, 850]], [[3, 'rgba(60,30,66,.5)']]);
    body(c, [[180, -140], [640, -140], [980, 850], [360, 850]], null, fade(300, 100, 1200, 700, '#ffe9b4', 0.4, 1.2)); // the light of a high window
  });
  for (let i = 0; i < 8; i++) { // chalk
    const go = clamp(marks - i);
    if (go <= 0) continue;
    const x = 1130 + i * 78 + (i > 3 ? 34 : 0);
    const line = [[x + 8, 190], [x + 3, 270], [x - 4, 380]];
    const cut = go < 1 ? line.map(([px, py]) => [px, 190 + (py - 190) * go]) : line;
    lineOf(ctx, cut, [[17, '#fdf1dc', 0.35], [11, '#fff8ea', 0.95]], { curved: true });
  }
  blot(ctx, 900, 872, 760, 44, '#241646', 0.75);
  DISCS.map((one, i) => [...one, i]).toReversed().forEach(([x, y, r, i]) => { if (show(i) > 0) ironDisc(ctx, x, y, r, { rot: 0.3 * i, glint: clamp(glint * 1.8 - 0.36 * i) % 1 }); });
  // a dumbbell lies close to us
  dumbbell(ctx, 1560, 960, 1);
}
function dumbbell(ctx, x, y, k) {
  blot(ctx, x, y + 74 * k, 360 * k, 34 * k, '#1c123c', 0.8);
  body(ctx, (c) => c.roundRect(x - 190 * k, y - 24 * k, 380 * k, 48 * k, 20), '#7a7fae', fade(x, y - 34 * k, x, y + 20 * k, '#ffe6b8', 0.85), fade(x, y + 40 * k, x, y - 6 * k, '#1d1c48', 0.7));
  for (const side of [-1, 1]) for (const [dx, w, h] of [[176, 50, 128], [232, 58, 176], [286, 40, 132]]) body(ctx, (c) => c.roundRect(x + side * dx * k - (w / 2) * k, y - (h / 2) * k, w * k, h * k, 14 * k), '#39407a', fade(x - 200, y - h * 0.6 * k, x + 60, y + h * 0.1 * k, '#ffd9a0', 0.8), fade(x + 200, y + h * 0.6 * k, x + side * dx * k, y, '#12122f', 0.85));
}

// ── S.25 · the leg ──
export const PULLEY = [1452, 92];
const BAR = 520; // height of the bar when the leg hangs
export const barAt = (up) => BAR - 190 * up;
/** up 0..1 = how far the leg is stretched · second, third 0..1 = the discs that join the first one (the third only by .74) */
export function theLeg(ctx, t, { up, second, third, first = 1 }) {
  page(ctx, 'leg room', (c) => {
    dusk(c, 420, 300, 1180, [[0, '#231a4c'], [0.3, '#4a3570'], [0.56, '#946082'], [0.8, '#eaa684'], [1, '#ffe2a6']], { flat: 0.85, base: 0.05 });
    form(c, (q) => q.rect(-140, 962, W + 280, 300), '#5a3a5e', fade(500, 950, 900, 1180, '#f0b088', 0.8), fade(W + 140, 1000, 1360, 980, '#231a4c', 0.8));
    for (const x of [1140, 1764]) body(c, (q) => q.rect(x - 15, 60, 30, 910), '#4a3a78', fade(x - 20, 0, x + 14, 0, '#ffce98', 0.8));
    body(c, (q) => q.rect(1110, 40, 684, 34), '#54438a', fade(1110, 30, 1110, 80, '#ffd8a0', 0.8));
  });
  // the chair, cut by the left edge
  body(ctx, (c) => c.roundRect(-160, 606, 760, 74, 30), '#6a3f72', fade(200, 590, 260, 690, '#ffcf98', 0.75));
  for (const x of [470, 60]) form(ctx, (c) => c.rect(x, 676, 34, 300), '#40306a', fade(x, 0, x + 34, 0, '#e8a890', 0.6));
  const knee = [640, 520];
  const angle = mix(1.5, 0.1, s2(up)); // from hanging down to nearly level
  const long = 420;
  const ankle = [knee[0] + Math.cos(angle) * long, knee[1] + Math.sin(angle) * long];
  const strap = [knee[0] + Math.cos(angle) * long * 0.86, knee[1] + Math.sin(angle) * long * 0.86];
  // the cable: from the ankle down to the floor, along it, up to the wheel and over it to the bar
  const [ax, ay] = [400, 934];
  const cable = [[7, '#2a1f50'], [3.4, '#f0cf9c', 0.9]];
  lineOf(ctx, [strap, [ax + 18, ay - 14]], cable);
  lineOf(ctx, [[ax, ay + 24], [1452, ay + 24]], cable);
  // thigh and shin in woollen trousers
  const coat = ['#4d6aa8', '#ffe2b4', '#22305f'];
  const thigh = limb([[-160, 500], [240, 508], knee], [150, 142, 98]);
  body(ctx, thigh, coat[0], fade(300, 350, 330, 520, coat[1], 0.85), fade(300, 680, 320, 540, coat[2], 0.85));
  const tense = 1 + 0.16 * up;
  body(ctx, limb([[240, 470], [460, 452], [600, 486]], [44, 58 * tense, 30]), '#5d7cba', fade(520, 380, 540, 470, '#fff0c8', 0.85 * up + 0.15)); // the muscle over the knee swells
  const [nx, ny] = [-Math.sin(angle), Math.cos(angle)];
  const on = (v, off) => [knee[0] + Math.cos(angle) * long * v + nx * off, knee[1] + Math.sin(angle) * long * v + ny * off];
  // slipper and ankle first, the trouser leg over them
  body(ctx, limb([on(0.8, 0), on(1.02, 0)], [38, 34]), '#b88668', fade(...on(0.9, -46), ...on(0.9, 10), '#ffdca8', 0.8));
  const foot = [on(0.99, 34), on(1.13, 38), on(1.17, -20), on(1.16, -120), on(1.1, -168), on(1.02, -150), on(1.0, -60)];
  body(ctx, (c) => blob(c, foot), '#8a4a5c', fade(...on(1.0, -160), ...on(1.14, -40), '#ffd6a0', 0.8), rim((c) => blob(c, foot), '#4a2450', 9, 0.6));
  const shin = limb([knee, on(0.4, 8), on(0.88, 0)], [98, 84, 62]);
  body(ctx, shin, coat[0], fade(...on(0.4, -110), ...on(0.4, 14), coat[1], 0.8), fade(...on(0.4, 120), ...on(0.4, 6), coat[2], 0.85));
  body(ctx, (c) => c.arc(knee[0], knee[1], 97, 0, 7), coat[0], fade(knee[0] - 10, knee[1] - 100, knee[0] - 6, knee[1] + 10, coat[1], 0.85));
  body(ctx, limb([on(0.86, -62), on(0.86, 62)], [24, 24]), '#d99a4a', fade(...on(0.86, -70), ...on(0.86, 30), '#fff0b8', 0.9)); // the strap
  // wheels of the pulley
  const turn = up * 5;
  for (const [x, y, r] of [[ax, ay, 26], [1452, ay, 26], [PULLEY[0], PULLEY[1] + 30, 46]]) {
    body(ctx, (c) => c.arc(x, y, r, 0, 7), '#c98a3c', fade(x - r, y - r, x + r * 0.3, y + r * 0.3, '#fff2bc', 0.9));
    for (let i = 0; i < 3; i++) lineOf(ctx, [[x, y], [x + Math.cos(turn + i * 2.1) * r * 0.78, y + Math.sin(turn + i * 2.1) * r * 0.78]], [[5, '#5a3044']]);
  }
  const bar = barAt(up);
  lineOf(ctx, [[1452, ay], [1452, bar + 16]], [[5, '#3a2c62', 0.5]]);
  lineOf(ctx, [[1452 - 40, PULLEY[1] + 30], [1452 - 40, bar]], cable);
  lineOf(ctx, [[1452 + 40, PULLEY[1] + 30], [1452 + 40, bar]], cable);
  body(ctx, (c) => c.roundRect(1160, bar - 15, 584, 30, 15), '#8a8fc0', fade(1300, bar - 20, 1310, bar + 14, '#ffe9bc', 0.9));
  // one disc, then two, then nearly three
  const slots = [[1262, first, 1], [1452, second, 1], [1642, third, 0.74]]; // 1 + 1.74 = the 174 percent more
  for (const [i, [x, come, part]] of slots.entries()) if (come > 0) {
    const y = bar + 118 + 700 * (1 - s2(come)); // from below the page
    if (part < 1) faded(ctx, 0.5 * s2(come), (c) => lineOf(c, circlePts(x, y, 88, 60), [[4, '#ffe0a8']]));
    ironDisc(ctx, x, y, 92, { rot: i, part, glint: clamp(come * 1.2 - 0.2) % 1 });
    lineOf(ctx, [[x, mix(y - 60, bar, s2(clamp(come * 1.5)))], [x, y - 60]], [[9, '#2a1f50'], [4, '#f0cf9c']]); // its cord climbs ahead of it to the bar
  }
}
