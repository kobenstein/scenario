// Station C: the black wall with its 24 switches under the young embryo, the plank high over the dark, and the four switches that were real.
import { art, circlePts, clamp, form, H, halo, lin, LOOK, memo, mix, mixHex, P, personF, personS, prng, resample, s2, soft, spline, type, W } from '../../../../bausatz/index.mjs';
import { body, fade, rim } from './signs.mjs';
import { box, ground, near, on, shot } from './c_kit.mjs';
import { embryo, KITTEL, wallSwitch } from './c_props.mjs';

const COLUMNS = [236, 446, 656, 1264, 1474, 1684];
const ROWS = [186, 390, 594, 798];
const SWITCH_H = 176;
export const LANTERN = [960, 236, 104]; // the embryo
/** The four that were real, as [column, row] in the order in which they are named */
export const FOUR = [[2, 1], [3, 1], [2, 2], [3, 2]].map(([column, row]) => ({ x: COLUMNS[column], y: ROWS[row], column, row }));
const NAMES = ['OCT4', 'SOX2', 'KLF4', 'c-MYC'];
const ROW = 2; // the row that tips over and is the plank
export const rowBox = [120, ROWS[ROW] - 104, W - 240, 208];

/** glint(x, y) 0..1 = light in one knob · on = [0..1 × 4] how far the four are turned · light = the embryo */
export function wall(c, t, { light = 1, glint = null, on: turned = [0, 0, 0, 0], extra = 0, hide = false }) {
  ground(c, 'switch wall', (x, y) => 0.05 + 0.62 * near(x, y, LANTERN[0], LANTERN[1], 430, 1.15, 1.25) + 0.1 * near(x, y, 960, 1000, 700, 0.3), [[0, '#070720'], [0.25, '#161540'], [0.55, '#4a2f55'], [1, '#d08a4e']]);
  c.drawImage(art('c wall panels', W + 240, 1000, (q) => {
    q.translate(120, 60);
    for (const x of [131, 341, 551, 761, 1159, 1369, 1579, 1789]) {
      form(q, box(x - 2, -60, 5, 1000), '#05051a');
      form(q, box(x < 960 ? x + 3 : x - 5, -60, 3, 1000), '#6a4a68', fade(0, 940, 0, 400, '#141338', 0.9));
    }
  }, 1), -120, -60, W + 240, 1000);
  if (hide) return;
  COLUMNS.forEach((x, column) => ROWS.forEach((y, row) => {
    const k = FOUR.findIndex((one) => one.column === column && one.row === row);
    const up = k < 0 ? 0 : turned[k];
    const far = Math.hypot(x - LANTERN[0], y - LANTERN[1]);
    wallSwitch(c, x, y, SWITCH_H, { on: up, lit: Math.max(clamp(up * 1.2 - 0.2), glint ? glint(column, row) : 0), warm: (x < 960 ? 1 : -1) * clamp(1.15 - far / 900) });
  }));
  c.save(); // the cord it hangs from
  c.strokeStyle = '#0a0926';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(LANTERN[0], -130);
  c.lineTo(LANTERN[0], LANTERN[1] - LANTERN[2]);
  c.stroke();
  c.restore();
  if (light > 0) embryo(c, ...LANTERN, { t, lit: light, extra });
}
/** Somebody in a white coat in front of it, small, the head thrown back */
export function searcher(c, t, step) {
  const [x, y, h] = [960, 1006, 330];
  form(c, box(-130, 962, W + 260, 260), '#0a0926', fade(960, 940, 960, 1090, '#8a5a50', 0.7), fade(-60, 960, 700, 1010, '#070720', 0.9), fade(1980, 960, 1220, 1010, '#070720', 0.9));
  c.drawImage(soft('c searcher shadow', 340, 200, (q) => form(q, [[120, 20], [220, 20], [270, 190], [70, 190]], 'rgba(4,4,20,.85)'), 10), x - 170, y - 22, 340, 200);
  halo(c, x, y - 230, 300, '#e6a060', 0.25, { grain: 0.4 });
  personF(c, x + 10 * step, y, h, { t, look: KITTEL, back: 1, nod: 1, l: 0.45, r: 0.45, top: 1, shade: 0.9 });
}

// ── the plank ──
const PLANK = [[-240, 770], [1500, 806], [1500, 838], [-240, 812]]; // from the edge of the roof out over the dark
export const plankOutline = resample([[630, 788], PLANK[1], PLANK[2], PLANK[3], PLANK[0], [630, 788]], 160);
export const PANE = [500, 92, 920]; // the 16:9 window
/** wobble = px the free end swings · offer 0..1 = the hand held out · take 0..1 = the other one takes it */
export function plank(c, t, { wobble, offer, take, bare = false }) {
  ground(c, 'plank dark', (x, y) => 0.06 + 0.5 * near(x, y, 960, 350, 760, 0.7, 1.7), [[0, '#070720'], [0.35, '#191a4e'], [0.7, '#40306a'], [1, '#8a5a70']]);
  c.drawImage(art('c plank shaft', W + 240, H + 200, shaft), -120, -60, W + 240, H + 200);
  const [px, py, pw] = PANE;
  const ph = (pw * 9) / 16;
  halo(c, px + pw / 2, py + ph / 2, 900, P.amber, 0.42, { flat: 0.75, grain: 0.4 });
  form(c, box(px - 22, py - 22, pw + 44, ph + 44), '#17153f', rim(box(px - 22, py - 22, pw + 44, ph + 44), '#e0a066', 7, 0.8));
  form(c, box(px, py, pw, ph), '#ffe2a0', fade(px - 100, py + ph + 80, px + pw * 0.45, py + ph * 0.4, '#e89f5a', 0.9), fade(px + pw + 60, py - 40, px + pw * 0.6, py + ph * 0.5, '#f3bf78', 0.6));
  if (bare) return;
  const bend = (x) => wobble * clamp((x + 100) / 1600) ** 1.8;
  const at = (x) => mix(770, 806, (x + 240) / 1740) + bend(x);
  const xs = Array.from({ length: 18 }, (_, i) => mix(-240, 1500, i / 17));
  const board = [...xs.map((x) => [x, at(x)]), ...xs.toReversed().map((x) => [x, at(x) + mix(42, 30, (x + 240) / 1740)])];
  form(c, [[-240, 806], [150, 822], [96, 1300], [-240, 1300]], '#0c0b2e', fade(170, 820, 20, 900, '#6a4260', 0.7));
  personS(c, 768, at(768) + 4, 580, { t, look: KITTEL, arms: 'open', act: 0.12 + 0.8 * offer, bow: 0.03 + 0.07 * offer, away: 0.75, nod: 0.1, l: 0.1, r: 1, shade: 0.7, lean: 0.12 * Math.sin(wobble * 0.12) });
  personS(c, 1150, at(1150) + 4, 560, { t: t + 3, look: LOOK.indigo, flip: true, arms: 'open', act: 0.06 + 0.76 * take, bow: 0.02 + 0.05 * take, nod: 0.15 - 0.3 * (1 - offer) * Math.min(1, Math.abs(wobble) / 12), l: 0.1, r: 1, shade: 0.7, lean: -0.14 * Math.sin(wobble * 0.1) });
  body(c, board, '#6a4450', fade(0, 760, 0, 800, '#f2b878', 0.8), fade(-200, 0, 300, 0, '#2a1c48', 0.8), fade(1560, 0, 1200, 0, '#3a2450', 0.6));
  for (const [x, long] of [[180, 220], [560, 160], [900, 260], [1280, 140]]) form(c, [[x, at(x) + 14], [x + long, at(x + long) + 14], [x + long, at(x + long) + 17], [x, at(x) + 17]], 'rgba(36,20,56,.6)');
}
/** What lies under it: walls that go down and down, a few lit slits far below */
function shaft(c) {
  c.translate(120, 60);
  form(c, [[-120, 640], [520, 760], [620, 1160], [-120, 1160]], '#0d0c34', fade(560, 760, 200, 900, '#33285c', 0.7));
  form(c, [[2040, 600], [1420, 760], [1300, 1160], [2040, 1160]], '#0d0c34', fade(1380, 760, 1750, 900, '#33285c', 0.7));
  form(c, [[520, 760], [1420, 760], [1300, 1160], [620, 1160]], '#04041a', fade(960, 740, 960, 960, '#1d1a4c', 0.8));
  const random = prng(31);
  for (let i = 0; i < 34; i++) {
    const left = i % 2;
    const depth = random();
    const y = mix(800, 1090, depth);
    const x = left ? mix(120, 560, random() * 0.9) : mix(1370, 1800, random() * 0.9);
    const w = 16 + random() * 14;
    form(c, box(x, y, w, 7), i % 5 ? '#4a3868' : '#e0a25c');
  }
}

// ── the way of the grown cell ──
const TRACK = memo('c cell track', () => { // 90 points at even distances
  const fine = spline([[960, 802], [906, 722], [960, 640], [1016, 560], [966, 476], [934, 408], [960, 340]], 200);
  const along = fine.reduce((sum, [x, y], i) => [...sum, i ? sum[i - 1] + Math.hypot(x - fine[i - 1][0], y - fine[i - 1][1]) : 0], []);
  return Array.from({ length: 90 }, (_, i) => {
    const want = (along.at(-1) * i) / 89;
    const k = Math.max(1, along.findIndex((d) => d >= want - 1e-6));
    const share = (want - along[k - 1]) / (along[k] - along[k - 1]);
    return [mix(fine[k - 1][0], fine[k][0], share), mix(fine[k - 1][1], fine[k][1], share)];
  });
});
const WRINKLED = memo('c cell grown', () => { const random = prng(14); return resample(Array.from({ length: 16 }, (_, i) => { const a = -Math.PI / 2 + (i / 16) * 2 * Math.PI; const r = (i % 2 ? 0.86 : 1.1) + random() * 0.14; return [Math.cos(a) * r, Math.sin(a) * r]; }), 160); });
const ROUND = circlePts(0, 0, 1, 160);
const cellWay = (go) => { const line = TRACK; const at = clamp(go) * 89; const i = Math.min(88, Math.floor(at)); return [mix(line[i][0], line[i + 1][0], at - i), mix(line[i][1], line[i + 1][1], at - i)]; };
/** laid 0..1 = how much of the track glows · go 0..1 = where the cell is on it, it sheds wrinkles and corners on the way */
function cellTrack(c, t, { laid, go, seen }) {
  const line = TRACK;
  if (laid > 0) {
    const count = Math.max(2, Math.round(90 * laid));
    c.save();
    c.lineCap = 'round';
    for (const [width, colour, alpha] of [[30, '#c9822e', 0.25], [13, P.g3, 0.9], [4.5, P.g0, 0.95]]) {
      c.strokeStyle = colour;
      c.globalAlpha = alpha * clamp(laid * 6);
      c.lineWidth = width;
      c.beginPath();
      line.slice(0, count).forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
    }
    c.restore();
  }
  if (seen <= 0) return;
  const [x, y] = cellWay(go);
  const young = s2(lin(0.1, 0.9, go));
  const [grown, round] = [WRINKLED, ROUND];
  const r = mix(94, 42, young) * seen;
  const step = Math.round(young * 12) / 12;
  const shape = grown.map(([gx, gy], i) => [x + r * mix(gx, round[i][0], young) * (1 + 0.02 * Math.sin(t * 2 + i * 0.3)), y + r * mix(gy, round[i][1], young)]);
  halo(c, x, y, r * 3.4, '#e39a45', 0.25 + 0.4 * young, { grain: 0.35 });
  body(c, shape, mixHex('#7a6694', P.g2, step), fade(x + r * 0.8, y + r, x - r * 0.2, y - r * 0.2, mixHex('#2c2352', '#a8642a', step), 0.85), fade(x - r, y - r, x, y, mixHex('#c5b0d0', P.g0, step), 0.9), rim(shape, mixHex('#d8c4dc', P.g0, step), Math.max(3, r * 0.08), 0.8));
  form(c, circlePts(x + r * 0.06, y + r * 0.04, r * 0.3, 40), mixHex('#352a5c', '#b06a28', step));
  if (young < 1) {
    c.save();
    c.globalAlpha *= 0.75 * (1 - young);
    c.strokeStyle = '#2c2352';
    c.lineCap = 'round';
    c.lineWidth = r * 0.055;
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + 0.3;
      c.beginPath();
      c.moveTo(x + Math.cos(a) * r * 0.46, y + Math.sin(a) * r * 0.46);
      c.quadraticCurveTo(x + Math.cos(a + 0.35) * r * 0.62, y + Math.sin(a + 0.35) * r * 0.66, x + Math.cos(a + 0.1) * r * 0.88, y + Math.sin(a + 0.1) * r * 0.88);
      c.stroke();
    }
    c.restore();
  }
}
/** The wall seen from closer, without anybody in front of it */
export const close = (drift) => on(960, 470, 1.32 + 0.07 * drift, 960, 500);
export function realFour(ctx, t, { on: turned, names, light, laid, go, seen, extra, drift }) {
  shot(ctx, close(drift), (c) => {
    wall(c, t, { light, on: turned, extra });
    FOUR.forEach(({ x, y }, i) => {
      if (names[i] > 0) type(c, NAMES[i], x + (x < 960 ? 74 : -74), y + 13, { size: 40, font: 'sans', weight: 700, sp: 2, align: x < 960 ? 'left' : 'right', color: P.g0, a: s2(names[i]) });
    });
    cellTrack(c, t, { laid, go, seen });
  });
}
