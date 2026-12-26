// S.22 and S.23 · New Year's Eve 2027 at the harbour. The tallest house of the city counts with its windows, and all the others count with it.
// Round its spire hang ten cyan rings, a tree of light. With every number the uppermost falls into the next one, until all ten lie in one another. At midnight the outermost is gold, springs open and is a firework.
import {
  art, blob, canvas, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, personF, prng, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { POSE } from '../../../../bausatz/hands.mjs';
import { eye } from './eye.mjs';
import { smooth } from './passage.mjs';
import { skyRing } from './ring.mjs';
import { fullArm } from './s3_teile.mjs';
import { glance } from './s6_teile.mjs';

const BEAT = 0.5;
const COUNT = 10;
export function midnightPlan(s) {
  const one = s.we('down to one') - 0.36;
  const at = (n) => one - BEAT * (n - 1);
  return { a: s.r('S.22'), one, at, midnight: s.w('Midnight'), end: s.r('S.24') };
}

// ── the harbour, seen from the quay ──
export const SHORE = 846; // where the houses stand on the water
const MIDDLE = 960;
const MARGIN = { x: 330, y: 190 }; // the picture goes on outside, for the moment when the camera pulls back
const [LEFT, RIGHT, TOP, BOTTOM] = [-MARGIN.x, W + MARGIN.x, -MARGIN.y, H + MARGIN.y];
const sheet = (key, draw) => art(key, W + 2 * MARGIN.x, H + 2 * MARGIN.y, (c) => { c.translate(MARGIN.x, MARGIN.y); draw(c); }, 1);
const lay = (ctx, picture, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(picture, LEFT, TOP); ctx.restore(); };

const TONES = { // dusk = as it stands far away behind the year, before anybody has a light on
  dusk: { far: ['#3a2c6a', '#8a5a86', '#2c2560'], wall: '#2b235e', lit: '#7c5488', edge: '#a87a9e', dark: '#201c50', pane: '#231d54' },
  cyan: { sky: ['#121a5c', '#070a2e', '#2c6fae'], far: ['#24388a', '#5aa6d0', '#182062'], wall: '#262c7c', lit: '#57b4d8', edge: '#a4eeff', dark: '#0d1040', pane: '#141852', sea: ['#141d62', '#0a0e3a', '#2f79ae'] },
  gold: { sky: ['#291a60', '#0f0b36', '#b8553e'], far: ['#54306a', '#e8945a', '#2c1a52'], wall: '#4e2f68', lit: '#f59f4c', edge: '#ffe6ae', dark: '#1b1040', pane: '#28184c', sea: ['#2c1c5a', '#130d38', '#c66a44'] },
};
const WARM = ['#ffd98c', '#ffbd62', '#ffe9b8'];

const sky = (tone) => sheet(`sky of New Year's Eve ${tone}`, (c) => {
  const [base, top, low] = TONES[tone].sky;
  form(c, (q) => q.rect(LEFT, TOP, RIGHT - LEFT, BOTTOM - TOP), base, sh(0, TOP, 0, 520, top, 0.95), sh(0, SHORE + 40, 0, 330, low, 0.85));
  const random = prng(2201);
  for (let i = 0; i < 220; i++) { const [x, y, r] = [mix(LEFT, RIGHT, random()), mix(TOP, 560, random()), 0.8 + 1.8 * random() ** 3]; form(c, circlePts(x, y, r, 8), rgba('#dfe9ff', 0.3 + 0.6 * random())); }
});

// ── the houses ──
const COLUMNS = 9;
const HOUSES = [ // [middle, width, roof, crown]
  [668, 128, 604, 'step'], [517, 142, 462, 'mast'], [364, 130, 634, 'flat'], [206, 152, 520, 'point'], [44, 138, 418, 'step'], [-108, 142, 590, 'tank'], [-262, 140, 486, 'mast'],
  [1254, 130, 622, 'tank'], [1402, 140, 496, 'point'], [1555, 132, 648, 'step'], [1706, 146, 444, 'mast'], [1866, 142, 584, 'flat'], [2020, 140, 508, 'point'], [2174, 142, 620, 'step'],
];
const gridOf = ([x, wide, roof]) => {
  const pitch = (wide - 12) / COLUMNS;
  return { rows: Math.floor((SHORE - roof - 24) / pitch), pane: (i, row) => [x - wide / 2 + 6 + (i + 0.17) * pitch, roof + 13 + (row + 0.14) * pitch, 0.66 * pitch, 0.72 * pitch] };
};
const TOWER = { half: 200, roof: 500, columns: 21, storey: 14.4, first: 2, high: 20 };
const towerPane = (i, row) => {
  const pitch = (2 * TOWER.half - 20) / TOWER.columns;
  return [MIDDLE - TOWER.half + 10 + (i + 0.15) * pitch, TOWER.roof + 12 + (row + 0.13) * TOWER.storey, 0.7 * pitch, 0.72 * TOWER.storey];
};
const TOWER_ROWS = Math.floor((SHORE - TOWER.roof - 26) / TOWER.storey);

/** Many windows at once, sorted by the colour of their light. list = [[column, storey], …] */
function windows(c, list, pane, colours, a = 1) {
  if (a <= 0 || !list.length) return;
  c.save();
  c.globalAlpha *= a;
  colours.forEach((colour, tone) => {
    c.fillStyle = colour;
    c.beginPath();
    for (const [i, row] of list) if ((i * 7 + row * 13 + ((i * row) % 5)) % colours.length === tone) c.rect(...pane(i, row));
    c.fill();
  });
  c.restore();
}
/** The numbers of the small houses: five windows wide and seven storeys high, the ten is nine wide */
const SMALL = Object.fromEntries(Object.entries({
  1: '00100 01100 00100 00100 00100 00100 01110', 2: '01110 10001 00001 00110 01000 10000 11111', 3: '11110 00001 00001 01110 00001 00001 11110', 4: '00010 00110 01010 10010 11111 00010 00010',
  5: '11111 10000 11110 00001 00001 10001 01110', 6: '00110 01000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000', 8: '01110 10001 10001 01110 10001 10001 01110',
  9: '01110 10001 10001 01111 00001 00010 01100', 10: '010001110 110010001 010010001 010010001 010010001 010010001 111001110',
}).map(([n, lines]) => {
  const rows = lines.split(' ');
  const left = (COLUMNS - rows[0].length) / 2;
  return [n, rows.flatMap((line, row) => [...line].flatMap((on, i) => (on === '1' ? [[left + i, 2 + row]] : [])))];
}));
/** The number of the tower: the heavy numerals of the kit, seen through its windows */
const large = (n) => memo(`number ${n} in the windows of the tower`, () => {
  const [wide, high] = [1100, 640];
  const [, c] = canvas(wide, high);
  type(c, String(n), 40, 560, { size: 700, font: 'sans', weight: 800, sp: 26, color: '#ffffff' });
  const { data } = c.getImageData(0, 0, wide, high);
  const filled = (x, y) => data[4 * (y * wide + x) + 3];
  let [x0, x1, y0, y1] = [wide, 0, high, 0];
  for (let y = 0; y < high; y += 2) for (let x = 0; x < wide; x += 2) if (filled(x, y) > 128) [x0, x1, y0, y1] = [Math.min(x0, x), Math.max(x1, x), Math.min(y0, y), Math.max(y1, y)];
  const pitch = (2 * TOWER.half - 20) / TOWER.columns;
  const columns = Math.min(TOWER.columns - 2, Math.round((((x1 - x0) / (y1 - y0)) * TOWER.high * TOWER.storey * 1.04) / pitch));
  const left = Math.round((TOWER.columns - columns) / 2);
  const list = [];
  for (let row = 0; row < TOWER.high; row++) for (let i = 0; i < columns; i++) {
    let [sum, count] = [0, 0];
    for (let y = mix(y0, y1, row / TOWER.high); y < mix(y0, y1, (row + 1) / TOWER.high); y += 4) for (let x = mix(x0, x1, i / columns); x < mix(x0, x1, (i + 1) / columns); x += 4) { sum += filled(Math.round(x), Math.round(y)); count++; }
    if (sum / count > 122) list.push([left + i, TOWER.first + row]);
  }
  return list;
});
const every = (columns, rows, keep) => { const list = []; for (let row = 0; row < rows; row++) for (let i = 0; i < columns; i++) if (keep(i, row)) list.push([i, row]); return list; };

function paintFar(c, tone) {
  const [base, lit, dark] = TONES[tone].far;
  const random = prng(2215);
  const outline = [[LEFT, SHORE + 8]];
  const panes = [];
  for (let x = LEFT; x < RIGHT;) {
    const [wide, high] = [38 + 62 * random(), 92 + 150 * random() ** 1.6];
    outline.push([x, SHORE - high], [x + wide, SHORE - high]);
    for (let y = SHORE - high + 12; y < SHORE - 20; y += 13) for (let u = x + 7; u < x + wide - 9; u += 11) if (random() < 0.3) panes.push([u, y, 4.5, 5.5]);
    x += wide + (random() < 0.4 ? 12 * random() : 0);
  }
  outline.push([RIGHT, SHORE + 8]);
  form(c, outline.map(([x, y]) => [x, y, 1]), base, sh(0, SHORE + 10, 0, SHORE - 130, lit, 0.5), sh(0, SHORE - 260, 0, SHORE - 90, dark, 0.7));
  if (tone === 'dusk') return;
  c.fillStyle = rgba('#ffcf86', 0.62);
  c.beginPath();
  for (const pane of panes) c.rect(...pane);
  c.fill();
}
const far = (tone) => sheet(`the far houses ${tone}`, (c) => paintFar(c, tone));
function crownOf(c, [x, wide, roof, kind], { wall, edge, lit }) {
  const towards = x < MIDDLE ? 1 : -1; // the side that looks to the tower catches its light
  const light = [sh(x + towards * 0.5 * wide, 0, x - towards * 0.3 * wide, 0, lit, 0.7)];
  const up = (points) => form(c, points.map(([dx, dy]) => [x + dx * wide, roof + dy, 1]), wall, ...light);
  if (kind === 'step') { up([[-0.34, 2], [-0.34, -20], [0.34, -20], [0.34, 2]]); up([[-0.18, -18], [-0.18, -36], [0.18, -36], [0.18, -18]]); }
  if (kind === 'point') up([[-0.5, 1], [-0.12, -46], [0, -74], [0.12, -46], [0.5, 1]]);
  if (kind === 'tank') { up([[-0.2, 2], [-0.2, -10], [0.2, -10], [0.2, 2]]); form(c, (q) => blob(q, [[x - 0.24 * wide, roof - 10], [x - 0.24 * wide, roof - 38], [x, roof - 54], [x + 0.24 * wide, roof - 38], [x + 0.24 * wide, roof - 10], [x, roof - 7]]), wall, ...light); }
  if (kind === 'mast') { up([[-0.28, 2], [-0.22, -22], [0.22, -22], [0.28, 2]]); form(c, limb([[x, roof - 20], [x, roof - 96]], [3.4, 1.2], 8), wall, sh(x + towards * 5, 0, x - towards * 1, 0, edge, 0.9)); }
}
function paintHouses(c, tone) {
  const t = TONES[tone];
  const random = prng(2230);
  for (const house of HOUSES) {
    const [x, wide, roof] = house;
    const towards = x < MIDDLE ? 1 : -1;
    const [inner, outer] = [x + (towards * wide) / 2, x - (towards * wide) / 2];
    crownOf(c, house, t);
    form(c, [[outer, SHORE + 6, 1], [outer, roof, 1], [inner, roof, 1], [inner, SHORE + 6, 1]], t.wall, sh(outer, 0, mix(outer, inner, 0.7), 0, t.dark, 0.75), sh(inner, 0, mix(inner, outer, 0.55), 0, t.lit, 0.8), sh(0, SHORE + 20, 0, mix(SHORE, roof, 0.45), t.dark, 0.85));
    const { rows, pane } = gridOf(house);
    const lights = new Map();
    const on = (i, row) => { const key = i + 100 * row; if (!lights.has(key)) lights.set(key, random() < 0.34); return tone !== 'dusk' && lights.get(key) && (row < 1 || row > 9); };
    windows(c, every(COLUMNS, rows, (i, row) => !on(i, row)), pane, [t.pane]);
    windows(c, every(COLUMNS, rows, on), pane, WARM, 0.85);
    form(c, limb([[outer, roof], [inner, roof]], [1.6, 2.6], 4), rgba(t.edge, 0.8));
    form(c, limb([[inner, roof], [inner, SHORE - 90]], [2.4, 0.8], 8), rgba(t.edge, 0.75));
  }
}
const houses = (tone) => sheet(`houses at the harbour ${tone}`, (c) => paintHouses(c, tone));
function paintTower(c, tone) {
  const t = TONES[tone];
  const { half, roof } = TOWER;
  const tier = (wide, from, to) => form(c, [[MIDDLE - wide, from, 1], [MIDDLE - wide, to, 1], [MIDDLE + wide, to, 1], [MIDDLE + wide, from, 1]], t.wall, sh(MIDDLE - wide - 4, 0, MIDDLE - 0.35 * wide, 0, t.lit, 0.6), sh(MIDDLE + wide + 4, 0, MIDDLE + 0.35 * wide, 0, t.lit, 0.6), sh(0, to - 4, 0, to + 40, t.edge, 0.55));
  tier(56, roof - 40, roof - 74);
  tier(104, roof - 20, roof - 50);
  tier(152, roof + 2, roof - 24);
  form(c, [[MIDDLE - half, SHORE + 6, 1], [MIDDLE - half, roof, 1], [MIDDLE + half, roof, 1], [MIDDLE + half, SHORE + 6, 1]], t.wall, sh(MIDDLE - half - 8, 0, MIDDLE - 0.3 * half, 0, t.lit, 0.65), sh(MIDDLE + half + 8, 0, MIDDLE + 0.3 * half, 0, t.lit, 0.65), sh(0, SHORE + 30, 0, 740, t.dark, 0.85), sh(0, roof - 14, 0, roof + 60, t.edge, 0.45));
  const random = prng(2240);
  const on = tone === 'dusk' ? [] : every(TOWER.columns, TOWER_ROWS, (i, row) => row >= TOWER.first + TOWER.high && random() < 0.5);
  const lit = new Set(on.map(([i, row]) => i + 100 * row));
  windows(c, every(TOWER.columns, TOWER_ROWS, (i, row) => !lit.has(i + 100 * row)), towerPane, [t.pane]);
  windows(c, on, towerPane, WARM);
  for (const [wide, y] of [[half, roof], [152, roof - 24], [104, roof - 50], [56, roof - 74]]) form(c, limb([[MIDDLE - wide, y], [MIDDLE + wide, y]], [2.6, 2.6], 4), rgba(t.edge, 0.9));
  for (const side of [-1, 1]) form(c, limb([[MIDDLE + side * half, roof], [MIDDLE + side * half, SHORE]], [3, 1.4], 6), rgba(t.edge, 0.8));
}
const tower = (tone) => sheet(`the tower at the harbour ${tone}`, (c) => paintTower(c, tone));
/** The spire on its roof, the peg on which the rings hang */
const SPIRE = { foot: TOWER.roof - 70, tip: 42 };
function paintSpire(c, tone) {
  const t = TONES[tone];
  form(c, limb([[0, SPIRE.foot + 10], [0, mix(SPIRE.foot, SPIRE.tip, 0.5)], [0, SPIRE.tip]], [15, 7, 2.2], 30), t.wall, sh(-15, 0, 1, 0, t.edge, 0.9), sh(16, 0, 6, 0, t.lit, 0.8));
  form(c, circlePts(0, SPIRE.tip, 7, 20), { gold: '#fff3c8', cyan: '#dffaff', dusk: '#c9a0b8' }[tone]);
}
const spire = (tone) => art(`the spire at the harbour ${tone}`, 80, SPIRE.foot - SPIRE.tip + 60, (c) => { c.translate(40, 40 - SPIRE.tip); paintSpire(c, tone); }, 1);
/** At midnight all windows go on, from the tower to both sides */
const allWindows = () => sheet('all windows at the harbour', (c) => {
  const random = prng(2250);
  for (const house of HOUSES) { const { rows, pane } = gridOf(house); windows(c, every(COLUMNS, rows, () => random() < 0.8), pane, ['#ffd98c', '#ffbd62', '#fff0c4']); }
  windows(c, every(TOWER.columns, TOWER_ROWS, () => random() < 0.94), towerPane, ['#ffe39a', '#ffc764', '#fff4cf']);
});
function windowsOn(ctx, gone) {
  const [down, reach] = [370 * lin(-0.03, 0.16, gone), 1500 * smooth(0.06, 0.62, gone)]; // first down the tower, storey by storey, then over to the others
  if (down <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(MIDDLE - TOWER.half, TOWER.roof, 2 * TOWER.half, down);
  if (reach > TOWER.half) ctx.rect(MIDDLE - reach, TOP, 2 * reach, BOTTOM - TOP);
  ctx.clip();
  lay(ctx, allWindows());
  ctx.restore();
}

// ── the water ──
const sea = (tone) => sheet(`the harbour water ${tone}`, (c) => {
  const [base, dark, lit] = TONES[tone].sea;
  form(c, (q) => q.rect(LEFT, SHORE, RIGHT - LEFT, BOTTOM - SHORE), base, sh(0, BOTTOM - 60, 0, SHORE + 40, dark, 0.9), sh(0, SHORE - 6, 0, SHORE + 70, lit, 0.7));
  form(c, limb([[LEFT, SHORE + 3], [RIGHT, SHORE + 3]], [3, 3], 4), rgba(TONES[tone].dark, 0.9)); // the edge of the other bank
});
const DASHES = (() => {
  const random = prng(2260);
  return Array.from({ length: 330 }, (_, i) => { const deep = random() ** 1.35; return { u: 2 * random() - 1, y: SHORE + 12 + 330 * deep, wide: (16 + 40 * random()) * (0.6 + 1.5 * deep), high: 1.7 + 4.4 * deep, phase: 6.28 * random(), pace: 1.6 + 2 * random(), kind: i % 3 }; });
})();
/** The lights of the city on the water: strokes that swing and flicker */
function glitter(ctx, t, { colour, middle = MIDDLE, half, a, from = 0, until = 1 }) {
  if (a <= 0) return;
  const count = DASHES.length;
  for (let bright = 0; bright < 3; bright++) {
    ctx.fillStyle = rgba(colour, a * [0.95, 0.62, 0.34][bright]);
    ctx.beginPath();
    for (let i = Math.floor(from * count); i < until * count; i++) {
      const { u, y, wide, high, phase, pace } = DASHES[i];
      const shine = 0.5 + 0.5 * Math.sin(pace * t + phase);
      if (Math.floor(shine * 2.999) !== 2 - bright) continue;
      const x = middle + u * half + 7 * Math.sin(0.9 * t + phase);
      const long = wide * (0.45 + 0.55 * shine);
      ctx.moveTo(x - long, y);
      ctx.quadraticCurveTo(x, y - high, x + long, y);
      ctx.quadraticCurveTo(x, y + high, x - long, y);
    }
    ctx.fill();
  }
}

// ── the rings ──
const SEE = eye({ at: [0, 2, -420], pitch: 0.13823, f: 2200, near: 1 });
const RINGS = { r: 38, smaller: 3.15, low: 79.5, step: 8 };
const heightOf = (level) => RINGS.low + (level - 1) * RINGS.step;
const onScreen = (level) => SEE([0, heightOf(level), 0])[1];
const FALL = 0.26;
/** What the count is at time t: n = the number, since = seconds since it came, left = seconds until the next one */
function countAt(t, p) {
  const n = clamp(Math.ceil((p.one - t) / BEAT) + 1, 1, COUNT);
  return { n, since: t - p.at(n), left: n > 1 ? p.at(n - 1) - t : p.midnight - t };
}
/** The light when a ring has hit the next one: there within three frames, then it goes down again */
const flare = (since) => s2(lin(-0.02, 0.075, since)) * Math.exp(-6 * Math.max(0, since - 0.05));
/** Where ring j hangs (1 = the lowest and widest). As many levels as the number says, the uppermost holds all that have fallen */
function ringsAt(t, p) {
  const { n, since, left } = countAt(t, p);
  const begun = t >= p.at(COUNT);
  const falls = begun && n > 1 ? clamp((FALL - left) / FALL) ** 2 : 0;
  return Array.from({ length: COUNT }, (_, i) => {
    const level = Math.min(i + 1, n);
    const later = 0.035 * (n - level);
    const push = begun && n < COUNT && since > later ? Math.exp(-(since - later) * 8) * Math.sin((since - later) * 25) : 0; // the blow goes down through all of them
    return { j: i + 1, h: heightOf(level) - (level === n ? RINGS.step * falls : 0) - 2.7 * push * 0.82 ** (n - level), light: level === n && begun && n < COUNT ? flare(since) : 0 };
  });
}
/** joined 0..1 = how far all of them have opened into the outermost */
function ring(ctx, { j, h, light }, part, tone, { a = 1, wide = 1, joined = 0 } = {}) {
  const heavy = (j === 1 ? 1 : 0.58) + 0.9 * joined;
  skyRing(ctx, SEE, { at: [0, h, 0], r: mix(RINGS.r - RINGS.smaller * (j - 1), RINGS.r, joined) * wide, w: 2.6 * heavy, tall: 1.8 * heavy, part, tone, lit: 0.86 + 0.14 * light, a });
}

// ── the firework ──
const COLOURS = { gold: ['#ffe9a8', '#f6b63e'], cream: ['#fffdf0', '#ffd98c'], cyan: ['#e6fbff', '#55c8ea'], rose: ['#ffe3e0', '#ef8fa8'], violet: ['#efe4ff', '#a58af0'] };
/** Sparks whose tails run out to nothing, all in one path. list = [[tail, head, size], …] in px, wide = half their width at the head */
export function comets(ctx, list, colour, wide) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (const [[x0, y0], [x1, y1], size = 1] of list) {
    const r = Math.max(0.9, wide * size);
    const turn = Math.atan2(y1 - y0, x1 - x0);
    ctx.moveTo(x0, y0);
    ctx.arc(x1, y1, r, turn - Math.PI / 2, turn + Math.PI / 2);
    ctx.closePath();
  }
  ctx.fill();
}
/** One blossom of light: from its middle the sparks fly out, slow down and sink. at = [x, y] in px, since = seconds since it burst, r = how wide it gets */
export function burst(ctx, [x, y], since, r, colour = 'gold', { rays = 40, seed = 1, life = 1.7, droop = 1, a = 1 } = {}) {
  if (since <= 0 || since >= life) return;
  const [bright, deep] = COLOURS[colour];
  const random = prng(2300 + seed);
  const out = (u) => 1 - Math.exp(-3.6 * u);
  const dying = a * (1 - s2(lin(0.5 * life, life, since)));
  const back = 0.06 + 0.26 * lin(0, 0.4, since) + 0.2 * lin(0.4, life, since); // how long the trails are, in seconds
  if (since < 0.5) halo(ctx, x, y, 0.95 * r, deep, 0.62 * a * lin(0, 0.05, since) * (1 - lin(0.05, 0.5, since)), { grain: 0.5 });
  halo(ctx, x, y, 1.4 * r, deep, 0.28 * dying, { grain: 0 });
  for (const [layer, count, reach, wide] of [[0, rays, 1, 0.0125], [1, Math.round(rays * 0.62), 0.62, 0.0105], [2, Math.round(rays * 0.34), 0.32, 0.009]]) {
    const sparks = Array.from({ length: count }, (_, i) => {
      const [turn, long, size] = [(i + 0.5 * (layer % 2) + 0.3 * (random() - 0.5)) / count, reach * (0.88 + 0.24 * random()), 0.75 + 0.5 * random()];
      const angle = turn * 2 * Math.PI;
      const put = (u) => [x + r * long * out(u) * Math.cos(angle), y + r * long * out(u) * Math.sin(angle) + droop * 0.2 * r * u * u];
      return [put(Math.max(0, since - back)), put(since), size, put(Math.max(0, since - 0.45 * back))];
    });
    comets(ctx, sparks, rgba(deep, 0.85 * dying), wide * r);
    comets(ctx, sparks.map(([, head, size, middle]) => [middle, head, size]), rgba(bright, dying), 0.8 * wide * r);
    comets(ctx, sparks.map(([, [hx, hy], size]) => [[hx - 0.1, hy], [hx, hy], size]), rgba('#ffffff', dying), 0.55 * wide * r);
  }
}
const SPRING = 0.24; // so long the golden ring is a ring before it springs open
/** The golden ring springs open: from all round it the sparks shoot up and out like the crown of a drop, and rain down over the roofs */
function crownOfSparks(ctx, since) {
  if (since <= 0 || since >= 1.7) return;
  const dying = 1 - s2(lin(0.7, 1.7, since));
  const random = prng(2350);
  const out = (u) => (1 - Math.exp(-2.6 * u)) / 2.6;
  const back = 0.06 + 0.24 * lin(0, 0.3, since) - 0.12 * lin(0.6, 1.4, since);
  const rays = Array.from({ length: 132 }, (_, i) => {
    const inner = i % 3;
    const [angle, away, up, size] = [((i + 0.5 * random()) / 132) * 2 * Math.PI, [330, 210, 110][inner] * (0.75 + 0.5 * random()), [150, 215, 270][inner] * (0.75 + 0.45 * random()), 0.7 + 0.6 * random()];
    const from = RINGS.r * [1, 0.94, 0.88][inner];
    const put = (u) => SEE([(from + away * out(u)) * Math.cos(angle), heightOf(1) + up * out(u) - 34 * u * u, (from + away * out(u)) * Math.sin(angle)]);
    return [put(Math.max(0, since - back)), put(since), size, put(Math.max(0, since - 0.45 * back))];
  }).filter(([tail, head]) => tail[3] > 40 && head[3] > 40);
  const wide = 1 - 0.3 * lin(0.6, 1.7, since);
  comets(ctx, rays, rgba('#e8892c', 0.7 * dying), 8.5 * wide);
  comets(ctx, rays, rgba('#ffd06a', 0.95 * dying), 6 * wide);
  comets(ctx, rays.map(([, head, size, middle]) => [middle, head, size]), rgba('#fff7da', dying), 5 * wide);
}
const SHOW = [ // where, when after midnight, how wide, colour, rays
  [[470, 210], 0.42, 340, 'cream', 40], [[1470, 190], 0.56, 360, 'gold', 42], [[130, 40], 0.86, 290, 'cyan', 34], [[1810, 70], 1.02, 300, 'rose', 34],
  [[960, 40], 1.2, 410, 'gold', 46], [[300, 300], 1.62, 310, 'gold', 38], [[1660, 290], 1.95, 320, 'cream', 38], [[720, 130], 2.3, 350, 'rose', 40],
  [[1230, 110], 2.65, 350, 'gold', 40], [[470, 180], 3.05, 340, 'gold', 38], [[1480, 210], 3.4, 340, 'cyan', 40], [[960, 90], 3.75, 400, 'cream', 44], [[210, 220], 4.1, 310, 'gold', 38], [[1720, 170], 4.45, 330, 'gold', 40], [[760, 160], 4.8, 350, 'gold', 42], [[1210, 120], 5.2, 350, 'cream', 42], [[430, 240], 5.6, 330, 'rose', 38], [[1560, 230], 6.0, 330, 'gold', 40],
];
/** The whole show over the city. t = film time */
export function firework(ctx, t, p, a = 1) {
  SHOW.forEach(([at, later, r, colour, rays], i) => burst(ctx, at, t - p.midnight - later, r, colour, { rays, seed: i, a, life: 1.8 }));
}
/** The light they throw on everything: [[x, y] in px of the city, colour, strength 0..1] of all blossoms that have just opened */
export const flashes = (t, p) => SHOW.map(([at, later, , colour]) => [at, COLOURS[colour][1], t - p.midnight - later]).filter(([, , since]) => since > 0 && since < 1.7).map(([at, colour, since]) => [at, colour, lin(0, 0.07, since) * Math.exp(-2.2 * since)]);
export function confetti(ctx, t, p) {
  const since = t - p.midnight - 0.1;
  if (since <= 0) return;
  const random = prng(2360);
  const COLOUR = ['#ffd98c', '#fff3e0', '#8fe6ff', '#c9b4ff', '#f2a0b0'];
  const come = s2(lin(0, 0.25, since));
  for (let i = 0; i < 70; i++) {
    const [x0, up, phase, near0] = [mix(-200, W + 200, random()), 420 + 520 * random(), 7 * random(), 0.7 + 0.9 * random()];
    const x = x0 + 60 * Math.sin(1.3 * since + phase);
    const y = 1060 - up * (1 - Math.exp(-3 * since)) + 60 * near0 * since * since * 0.8;
    const turn = Math.sin(5 * since + phase);
    ctx.fillStyle = rgba(COLOUR[i % 5], 0.95 * come);
    ctx.beginPath();
    ctx.ellipse(x, y, 9 * near0, 9 * near0 * (0.2 + 0.5 * Math.abs(turn)), phase + turn, 0, 7);
    ctx.fill();
  }
}

// ── the people on the quay, from behind ──
const COATS = { // [coat, its lit edge, its shadow] before and after midnight
  cyan: [['#1f2470', '#86d8f2', '#0c0f3c'], ['#33205f', '#8fc8f0', '#130e38'], ['#14406a', '#96ecff', '#0a1f42'], ['#43254f', '#a0c4ee', '#1a1034']],
  gold: [['#2b2566', '#ffc27a', '#120f3c'], ['#40245c', '#ffbe80', '#170f38'], ['#1f3c62', '#ffd090', '#0e1c40'], ['#552a4c', '#ffc88c', '#1f1134']],
};
const SKIN = { cyan: ['#5a3a50', '#9adcf0', '#20163c'], gold: ['#8a5440', '#ffd09a', '#321a30'] };
const HATS = [null, ['#7f6fd0', '#e2d8ff', '#352a78'], ['#1f9ab8', '#c4f7ff', '#0f3f68'], ['#e3dcf4', '#ffffff', '#7f74b8'], ['#c86a90', '#ffd8e2', '#5c2a58']];
const QUAY = [ // x and height of the head, size, coat, hair, hat, turn of the head, left arm, right arm: 0 none, 1 fist, 2 open hand, 3 with a sparkler · child = sits on the shoulders
  { x: 716, y: 930, k: 0.66, coat: 1, hair: 'bob', hat: 0, turn: 0.2 }, { x: 838, y: 942, k: 0.62, coat: 2, hair: 'short', hat: 2, turn: 0.1, left: 1 }, { x: 1082, y: 944, k: 0.62, coat: 0, hair: 'curl', hat: 0, turn: -0.1 }, { x: 1196, y: 930, k: 0.66, coat: 3, hair: 'short', hat: 3, turn: -0.2, right: 2 },
  { x: 270, y: 924, k: 0.82, coat: 0, hair: 'bun', hat: 0, turn: 0.35, right: 1 }, { x: 560, y: 926, k: 0.86, coat: 2, hair: 'short', hat: 0, turn: 0.2, child: 1 }, { x: 1352, y: 926, k: 0.84, coat: 1, hair: 'bob', hat: 4, turn: -0.2, left: 2, right: 2 }, { x: 1664, y: 922, k: 0.82, coat: 2, hair: 'short', hat: 0, turn: -0.3, left: 1 },
  { x: -40, y: 922, k: 0.84, coat: 3, hair: 'curl', hat: 0, turn: 0.4 }, { x: 1978, y: 924, k: 0.84, coat: 0, hair: 'short', hat: 1, turn: -0.4, left: 1 }, { x: -260, y: 926, k: 0.84, coat: 1, hair: 'short', hat: 2, turn: 0.4, right: 1 }, { x: 2190, y: 926, k: 0.84, coat: 3, hair: 'bob', hat: 0, turn: -0.4 },
  { x: 108, y: 968, k: 1.24, coat: 2, hair: 'short', hat: 1, turn: 0.45, right: 3, near: 1 }, { x: 410, y: 996, k: 1.14, coat: 3, hair: 'bob', hat: 0, turn: 0.3, near: 1 }, { x: 1506, y: 992, k: 1.16, coat: 0, hair: 'curl', hat: 0, turn: -0.3, right: 1, near: 1 }, { x: 1826, y: 966, k: 1.26, coat: 1, hair: 'short', hat: 2, turn: -0.45, left: 3, near: 1 },
  { x: -170, y: 980, k: 1.2, coat: 0, hair: 'short', hat: 0, turn: 0.4, near: 1 }, { x: 2104, y: 980, k: 1.2, coat: 2, hair: 'bun', hat: 0, turn: -0.4, near: 1 },
];
const lookOf = (one, tone) => dress(COATS[tone][one.coat], SKIN[tone], { hair: tone === 'gold' ? '#1c1236' : '#0e1238' });
export function paperHat(c, kind, tone, tilt) { // over a head whose middle is at the origin
  const [base, lit, dark] = HATS[kind];
  c.save();
  c.rotate(tilt);
  form(c, [[-52, -44, 1], [2, -208, 1], [54, -44, 1], [0, -30]], base, sh(-58, -60, 4, -80, lit, 0.85), sh(62, -60, 8, -90, dark, 0.8));
  for (const [x, y, r] of [[-14, -74, 8], [16, -92, 7], [-4, -122, 6.5], [6, -156, 5], [28, -58, 7]]) form(c, circlePts(x, y, r, 14), rgba(tone === 'gold' ? '#ffe6ae' : '#dffaff', 0.75));
  form(c, circlePts(2, -210, 15, 18), tone === 'gold' ? '#ffdf9a' : '#c8f4ff', sh(8, -198, 0, -214, dark, 0.6));
  c.restore();
}
const LOW = 700; // how much of a figure below the middle of its head is painted, in its own units
const figure = (i, tone) => {
  const one = QUAY[i];
  const { k } = one;
  return art(`somebody on the quay ${i} ${tone}`, 560 * k, (560 + LOW) * k, (c) => {
    const look = lookOf(one, tone);
    personF(c, 280 * k, (560 + 922) * k, 1000 * k, { t: i, back: 1, ...glance(one.turn), look, hair: one.hair, arms: one.child ? 'carry' : 'down', loadW: 200, nod: 0.32, l: 0.95, r: 0.95, shade: 0.95 });
    if (one.child) scaled(c, 280 * k, (560 + 922) * k, k, (q) => onShoulders(q, tone));
    if (one.hat) scaled(c, 280 * k, 560 * k, k, (q) => paperHat(q, one.hat, tone, 0.12 * Math.sign(one.turn || 1)));
  }, 1);
};
/** A small child that sits on somebody's shoulders, both arms in the air, in the units of the one who carries it. Its back hides his head */
function onShoulders(c, tone) {
  const [coat, wool] = tone === 'gold' ? [['#9b86d8', '#ffe3b4', '#43307a'], ['#f2e6d8', '#fffdf4', '#a5789a']] : [['#7f7fdc', '#d2f2ff', '#30307e'], ['#dfe4f6', '#ffffff', '#6f78c0']];
  const look = dress(coat, SKIN[tone], { hair: '#1c1440' });
  scaled(c, 0, -528, 0.6, (q) => {
    for (const side of [-1, 1]) fullArm(q, look, [side * 98, -756], [side * 178, -1066], { pose: POSE.spread, side: side < 0 ? 'left' : 'right', yaw: 180, pitch: 0.6, roll: side * 20 }, { elbow: [side * 208, -900], size: 124, sun: [side * 0.7, -0.7], shine: 1, rim: 0.5, shade: 0.9 });
    form(q, (path) => blob(path, [[-120, -560], [-132, -470], [-84, -408], [0, -396], [84, -408], [132, -470], [120, -560], [0, -600]]), look.legs[0], sh(-140, 0, -84, 0, coat[1], 0.6), sh(140, 0, 84, 0, coat[1], 0.6)); // it sits
    q.save();
    q.beginPath();
    q.rect(-300, -1200, 600, 690);
    q.clip();
    personF(q, 0, 0, 1000, { t: 1.3, back: 1, away: 1, short: 1, look, hair: 'short', arms: 'none', turn: 0.15, nod: 0.3, l: 1, r: 1, shade: 0.9 });
    q.restore();
    form(q, limb([[-104, -522], [0, -508], [104, -522]], [17, 18, 17], 16), coat[0], sh(-126, 0, -70, 0, coat[1], 0.8), sh(126, 0, 70, 0, coat[1], 0.8)); // the hem of its jacket
    const [cap, capLit, capDark] = wool; // a knitted cap with a thick bobble
    form(q, (path) => blob(path, [[-82, -900], [-86, -960], [-54, -1022], [0, -1042], [54, -1022], [86, -960], [82, -900], [0, -884]]), cap, sh(-92, 0, -40, 0, capLit, 0.9), sh(92, 0, 40, 0, capLit, 0.9), sh(0, -880, 0, -960, capDark, 0.8));
    form(q, limb([[-84, -904], [0, -890], [84, -904]], [19, 20, 19], 16), capLit, sh(0, -872, 0, -906, capDark, 0.75));
    form(q, circlePts(4, -1062, 36, 30), cap, sh(-30, -1090, 6, -1060, capLit, 0.9), sh(34, -1030, 0, -1066, capDark, 0.7));
  });
}
/** One arm that points up, its shoulder in the middle of the sheet */
const REACH = [66, -318]; // from the shoulder to the palm
const upArm = (i, side, tone) => {
  const one = QUAY[i];
  const { k } = one;
  return art(`an arm on the quay ${i} ${side} ${tone}`, 520 * k, 640 * k, (c) => {
    const kind = side < 0 ? one.left : one.right;
    const how = kind === 2 ? { pose: POSE.spread, yaw: 180, roll: side * 14 } : kind === 3 ? { pose: POSE.grip, yaw: 180, roll: side * -14 } : { pose: POSE.fist, yaw: 180, roll: side * 4 };
    scaled(c, 260 * k, 540 * k, k, (q) => fullArm(q, lookOf(one, tone), [0, 0], [side * REACH[0], REACH[1]], { ...how, side: side < 0 ? 'left' : 'right', pitch: 0.6 }, { elbow: [side * 96, -150], size: 122, sun: [side * 0.7, -0.7], shine: 1, rim: 0.5, shade: 0.9 }));
  }, 1);
};
/** A stick that burns with golden sparks: from the hand to the star at its end */
function sparkler(ctx, [x, y], [tipX, tipY], t, k, seed) {
  form(ctx, limb([[x, y], [tipX, tipY]], [2.6 * k, 2 * k], 6), '#c9b48c');
  halo(ctx, tipX, tipY, 150 * k * (0.95 + 0.05 * Math.sin(7 * t + seed)), '#ffb84a', 0.75, { grain: 0.3 });
  const random = prng(2390 + seed);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#ffe6a4';
  ctx.lineWidth = 2.6 * k;
  ctx.beginPath();
  for (let i = 0; i < 17; i++) { // every ray grows and shrinks at its own pace, none of them jumps or turns
    const [angle, phase, pace, long] = [((i + 0.7 * random()) / 17) * 2 * Math.PI, 6.28 * random(), 7 + 5 * random(), 0.7 + 0.5 * random()];
    const [from, to] = [13 * k, (24 + 46 * long * (0.5 + 0.5 * Math.sin(pace * t + phase)) ** 1.5) * k];
    ctx.moveTo(tipX + from * Math.cos(angle), tipY + from * Math.sin(angle));
    ctx.lineTo(tipX + to * Math.cos(angle), tipY + to * Math.sin(angle));
  }
  ctx.stroke();
  ctx.restore();
  form(ctx, circlePts(tipX, tipY, 11 * k, 18), '#fffdf0');
}
export function quay(ctx, t, p) {
  const { gone, begun, since, both } = momentAt(ctx, t, p);
  QUAY.forEach((one, i) => {
    const { x, y, k } = one;
    const later = 0.05 * ((i * 7) % 4);
    let [body, pump] = [2.4 * Math.sin(1.4 * t + i), 0];
    if (gone > later) { const u = ((gone - later) % 0.64) / 0.64; const strong = Math.exp(-0.45 * gone); body -= 44 * k * Math.sin(Math.PI * u) * strong; pump = 0.12 * Math.sin(2 * Math.PI * u) * strong; } // at midnight everybody jumps
    else if (begun && since > later * 0.5) { const u = since - later * 0.5; pump = -Math.exp(-u * 7) * Math.sin(u * 13) * 0.24; body -= 12 * k * Math.exp(-u * 8) * Math.sin(Math.min(Math.PI, u * 13)); } // they count along with their fists
    const [ox, oy] = [x, y + body];
    for (const side of [-1, 1]) {
      const kind = side < 0 ? one.left : one.right;
      if (!kind) continue;
      const [sx, sy] = [ox + side * 96 * k, oy + 166 * k];
      const turn = side * (pump + 0.03 * Math.sin(1.1 * t + 2 * i));
      ctx.save();
      ctx.translate(sx, sy + 34 * k * Math.abs(pump));
      ctx.rotate(turn);
      both((tone) => upArm(i, side, tone), (picture) => ctx.drawImage(picture, -260 * k, -540 * k));
      if (kind === 3) sparkler(ctx, [side * (REACH[0] - 4) * k, (REACH[1] + 26) * k], [side * (REACH[0] - 34) * k, (REACH[1] - 190) * k], t, k, i);
      ctx.restore();
    }
    both((tone) => figure(i, tone), (picture) => ctx.drawImage(picture, ox - 280 * k, oy - 560 * k));
  });
}

// ── all together, in screen px. Every picture goes on outside the frame by MARGIN ──
/** What everybody needs to know about one moment. both(picture, draw) paints a picture in the light before and after midnight, one over the other while the light changes */
function momentAt(ctx, t, p) {
  const gone = t - p.midnight;
  const gold = s2(lin(-0.04, 0.16, gone)); // the light changes with the ring
  const { n, since } = countAt(t, p);
  const begun = t >= p.at(COUNT) - 0.02;
  const both = (picture, draw) => {
    if (gold < 1) draw(picture('cyan'));
    if (gold > 0) { ctx.save(); ctx.globalAlpha *= gold; draw(picture('gold')); ctx.restore(); }
  };
  const comes = begun ? lin(-0.02, 0.07, since) : 0;
  const lights = [[n, comes * (1 - lin(0, 0.12, gone))], [n + 1, begun && n < COUNT ? 1 - comes : 0]].filter(([, a]) => a > 0); // which numbers stand in the windows, and how bright
  return { gone, gold, n, since, begun, both, all: (picture) => both(picture, (made) => lay(ctx, made)), flash: begun && n < COUNT && gone < 0 ? flare(since) : 0, lights, shine: Math.max(0, ...lights.map(([, a]) => a)) };
}
export function skyAtMidnight(ctx, t, p) {
  const { gone, all } = momentAt(ctx, t, p);
  all(sky);
  if (gone > 0) firework(ctx, t, p);
}
/** The light round the rings on the night sky */
const ringsLight = (ctx, a) => halo(ctx, MIDDLE, 300, 760, '#37bde0', a, { flat: 0.82, grain: 0.5 });
export function housesAtMidnight(ctx, t, p) {
  const { gone, gold, n, both, all, flash, lights, shine } = momentAt(ctx, t, p);
  ringsLight(ctx, (0.5 + 0.2 * flash) * (1 - gold));
  if (gold > 0) halo(ctx, MIDDLE, 430, 820, '#ff8a2a', (0.5 - 0.2 * smooth(0.5, 2, gone)) * gold, { flat: 0.6, grain: 0.35 });
  all(far);
  all(houses);
  all(tower);
  // the count: whole windows go on and off
  halo(ctx, MIDDLE, 672, 330, '#ff9d3c', (0.42 + 0.3 * flash) * shine, { grain: 0.4 });
  for (const [number, a] of lights) {
    windows(ctx, large(number), towerPane, ['#ffe49c', '#ffd070', '#fff3cc'], a);
    for (const house of HOUSES) windows(ctx, SMALL[number], gridOf(house).pane, ['#ffc873', '#ffb352', '#ffdc9c'], a);
  }
  windowsOn(ctx, gone);
  // the rings round the spire
  const joined = smooth(-0.44, -0.04, gone); // just before midnight all ten open into the widest, and there is only one
  const open = s2(lin(SPRING - 0.03, SPRING + 0.1, gone));
  const shines = s2(lin(-0.08, 0.04, gone));
  const rings = open < 1 ? ringsAt(t, p).filter(({ j }) => j === 1 || joined < 1) : [];
  const halves = (part) => {
    for (const one of rings) {
      if (shines < 1) ring(ctx, one, part, 'cyan', { a: 1 - open, joined });
      if (shines > 0 && one.j === 1) ring(ctx, { ...one, light: 1 }, part, 'gold', { a: shines * (1 - open), wide: 1 + 0.5 * open, joined });
    }
  };
  halves('back');
  both(spire, (picture) => ctx.drawImage(picture, MIDDLE - 40, SPIRE.tip - 40));
  halves('front');
  if (flash > 0.02) halo(ctx, MIDDLE, onScreen(n), 300 - 12 * n, '#8fe6ff', 0.6 * flash, { flat: 0.32, grain: 0.3 });
  if (gone > -0.12) halo(ctx, MIDDLE, onScreen(1), 430, '#ffc25e', 0.62 * s2(lin(-0.12, 0.08, gone)) * Math.exp(-Math.max(0, gone - SPRING) * 2.6), { flat: 0.75, grain: 0.3 });
  crownOfSparks(ctx, gone - SPRING + 0.04);
}
/** The water with all these lights */
export function seaAtMidnight(ctx, t, p) {
  const { gold, all, shine } = momentAt(ctx, t, p);
  all(sea);
  glitter(ctx, t, { colour: '#ffc46a', half: 215, a: 0.8 * shine + 0.2 * (1 - gold), until: 0.36 });
  if (gold < 1) glitter(ctx, t, { colour: '#7fdcf6', half: 620, a: 0.5 * (1 - gold), from: 0.36, until: 0.74 });
  if (gold > 0) glitter(ctx, t, { colour: '#ffcf80', half: 1240, a: 0.85 * gold, from: 0.2 });
}
/** The city with its tower, the count and the firework */
export function cityAtMidnight(ctx, t, p) {
  skyAtMidnight(ctx, t, p);
  housesAtMidnight(ctx, t, p);
  seaAtMidnight(ctx, t, p);
}

// ── the same city, small and far away behind the year of S.21 ──
/** Where it stands there, as a transform: a quarter as large, its shore on the horizon */
export const FAR_AWAY = [0.25, 0, 0, 0.25, 1812 - 0.25 * MIDDLE, 486 - 0.25 * SHORE];
const smallCity = (tone) => art(`the city far away ${tone}`, 0.25 * (RIGHT - LEFT), 0.25 * (SHORE + 20), (c) => scaled(c, -0.25 * LEFT, 0, 0.25, (q) => {
  paintFar(q, tone);
  paintHouses(q, tone);
  paintTower(q, tone);
  const rings = tone === 'dusk' ? [] : Array.from({ length: COUNT }, (_, i) => ({ j: i + 1, h: heightOf(i + 1), light: 0 }));
  for (const one of rings) ring(q, one, 'back', 'cyan');
  scaled(q, MIDDLE, 0, 1, (z) => paintSpire(z, tone));
  for (const one of rings) ring(q, one, 'front', 'cyan');
}), 1);
/** night 0..1 = how many lights are on */
export function cityFarAway(ctx, night) {
  const [, , , , x, y] = FAR_AWAY;
  ctx.drawImage(smallCity('dusk'), x + 0.25 * LEFT, y);
  if (night <= 0) return;
  ctx.save();
  ctx.globalAlpha *= night;
  scaled(ctx, x, y, 0.25, (c) => ringsLight(c, 0.5));
  ctx.drawImage(smallCity('cyan'), x + 0.25 * LEFT, y);
  ctx.restore();
}

/** The camera of both rows: it comes closer with the count and pulls back at midnight. As { size, x, y }: the point x, y stays where it is */
export function midnightCamera(t, p) {
  const near = 1 + 0.05 * smooth(p.a - 0.4, p.midnight, t);
  const { n, since } = countAt(t, p);
  const bump = t > p.at(COUNT) && n < COUNT && t < p.midnight ? 0.008 * Math.exp(-since * 7) : 0;
  const wide = smooth(p.midnight + 0.06, p.midnight + 1.0, t);
  return { size: mix(near + bump, 0.82, wide), x: MIDDLE, y: mix(620, 640, wide) };
}
/** S.22 and S.23 */
export function midnight(ctx, t, s) {
  const p = midnightPlan(s);
  const { size, x, y } = midnightCamera(t, p);
  ctx.save();
  ctx.transform(size, 0, 0, size, x * (1 - size), y * (1 - size));
  cityAtMidnight(ctx, t, p);
  quay(ctx, t, p);
  confetti(ctx, t, p);
  ctx.restore();
}
