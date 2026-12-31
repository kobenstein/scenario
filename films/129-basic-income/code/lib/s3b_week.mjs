// The working week gets a little shorter: the parking meter (3.51, 3.52), forty hours (3.53), a hundred lockers (3.54).
import { art, bk, castShadow, clamp, form, H, halo, kf, lin, mix, mixHex, orb, P, personF, personS, plate, q4, rgba, ring, s2, scaled, sh, stage, type, W, words } from '../../../../bausatz/index.mjs';
import { car, chances, crowd, TONE, WHO } from './signs.mjs';
import { cloud, INK, line, onWall, rect, roundIt, settle, skewed } from './s3b_parts.mjs';

// ── 3.51, 3.52 · the parking meter ──
const METER = { x: 1210, y: 356, r: 178 };
/** The street on a working day: the sun stands on the left, out of the picture */
const streetArt = () => art('129d street', W + 200, H, (c) => {
  c.drawImage(plate(W + 200, 780, (x, y) => 0.95 - 0.55 * (y / 780) ** 0.8 - 0.32 * lin(200, 2100, x), [[0, '#4a5aa8'], [0.35, '#7d82c4'], [0.7, '#c9a6b4'], [1, '#f0c79a']], { grain: 0.2, seed: 301 }), 0, 0);
  // the works: saw-tooth roofs, brick, tall windows that catch the morning
  const wall = ['#6a4c86', '#d99a7c', '#2e2a68'];
  for (let i = 0; i < 7; i++) {
    const x = 560 + i * 236;
    form(c, [[x, 330], [x, 214], [x + 236, 330]], wall[0], sh(x - 4, 0, x + 70, 0, '#f3bf92', 0.9), sh(x + 240, 330, x + 90, 240, wall[2], 0.8));
  }
  form(c, rect(560, 326, 1700, 420), wall[0], sh(540, 0, 980, 0, wall[1], 0.75), sh(0, 770, 0, 520, wall[2], 0.8));
  for (let i = 0; i < 9; i++) {
    const x = 610 + i * 186;
    form(c, (q) => { q.moveTo(x, 640); q.lineTo(x, 420); q.arc(x + 58, 420, 58, Math.PI, 0); q.lineTo(x + 116, 640); q.closePath(); }, '#2c3078', sh(x - 10, 360, x + 90, 560, '#ffd7a0', 0.85));
    c.fillStyle = rgba('#3a2f70', 0.85);
    for (const dx of [36, 76]) c.fillRect(x + dx, 364, 5, 276);
    for (const y of [430, 500, 570]) c.fillRect(x, y, 116, 5);
  }
  c.fillStyle = rgba('#3a2a66', 0.35);
  for (let y = 338, n = 0; y < 740; y += 17, n++) for (let x = 562 + (n % 2) * 20; x < 2200; x += 41) if ((x * 7 + y * 3) % 5 > 2) c.fillRect(x, y, 38, 2.5);
  // the chimney far left, a tree
  form(c, [[330, 740], [346, 130], [404, 130], [424, 740]], '#7a5a92', sh(326, 0, 376, 0, '#ffd2a0', 0.9), sh(430, 0, 384, 0, '#3a2f70', 0.8));
  form(c, rect(338, 128, 74, 20), '#d99a7c');
  // pavement on the far side, kerb, road, pavement in front of us
  form(c, rect(0, 700, W + 200, 60), '#a08cb4', sh(0, 690, 900, 700, '#f3cfae', 0.8), sh(0, 768, 0, 730, '#5a4c88', 0.7));
  form(c, rect(0, 756, W + 200, 170), '#4a4684', sh(0, 740, 1100, 900, '#9d86aa', 0.55), sh(0, 940, 0, 850, '#2a2860', 0.6));
  for (let x = 40; x < W + 200; x += 330) form(c, [[x, 838], [x + 170, 838], [x + 158, 850], [x - 12, 850]], '#e6cfae');
  form(c, rect(0, 920, W + 200, 22), '#d8b9b0', sh(0, 948, 0, 926, '#6a5a94', 0.9));
  form(c, rect(0, 940, W + 200, 200), '#8d7aa8', sh(0, 930, 1500, 1010, '#e9c4a4', 0.75), sh(0, 1100, 0, 990, '#4a4080', 0.7));
  line(c, [[300, 942], [180, 1080]], rgba('#4a4080', 0.5), 4);
  line(c, [[1040, 942], [1010, 1080]], rgba('#4a4080', 0.5), 4);
  line(c, [[1700, 942], [1780, 1080]], rgba('#4a4080', 0.5), 4);
}, 1);
const skyClouds = () => art('129d street clouds', 900, 240, (c) => {
  cloud(c, [[130, 150, 60], [210, 110, 84], [310, 140, 70], [390, 164, 44]], '#e7c4bc', '#fff3dc', '#9a90c4');
  cloud(c, [[610, 96, 40], [670, 74, 54], [740, 92, 44]], '#dbb9bc', '#fff0d8', '#948cc2');
}, 1);
/** The cast head of the meter. Its window is left open: the dial moves behind it */
const meterArt = (c) => {
  const [cx, cy] = [330, 330];
  const metal = ['#5a66ac', '#ffe2b4', '#232a6c'];
  form(c, rect(cx - 34, 690, 68, 420), metal[0], sh(cx - 40, 0, cx - 2, 0, metal[1], 0.85), sh(cx + 40, 0, cx + 6, 0, metal[2], 0.9));
  form(c, [[cx - 96, 660], [cx + 96, 660], [cx + 50, 716], [cx - 50, 716]], metal[0], sh(cx - 100, 0, cx - 20, 0, metal[1], 0.8), sh(cx + 100, 700, cx + 10, 680, metal[2], 0.9));
  form(c, (q) => {
    q.moveTo(cx - 232, 640);
    q.lineTo(cx - 232, cy - 10);
    q.bezierCurveTo(cx - 232, 30, cx + 232, 30, cx + 232, cy - 10);
    q.lineTo(cx + 232, 640);
    q.quadraticCurveTo(cx + 230, 674, cx + 190, 674);
    q.lineTo(cx - 190, 674);
    q.quadraticCurveTo(cx - 230, 674, cx - 232, 640);
    q.closePath();
    q.moveTo(cx - METER.r - 6, cy + 16); // the other way round, so it stays open
    q.lineTo(cx + METER.r + 6, cy + 16);
    q.arc(cx, cy, METER.r + 6, 0, Math.PI, true);
    q.closePath();
  }, metal[0], sh(cx - 250, 60, cx - 60, 220, metal[1], 0.95), sh(cx + 260, 700, cx + 60, 420, metal[2], 0.95));
  c.strokeStyle = TONE.brass[0];
  c.lineWidth = 12;
  c.beginPath();
  c.arc(cx, cy, METER.r + 12, Math.PI, 0);
  c.lineTo(cx + METER.r + 12, cy + 22);
  c.lineTo(cx - METER.r - 12, cy + 22);
  c.closePath();
  c.stroke();
  form(c, (q) => q.roundRect(cx - 192, 386, 384, 126, 10), '#efe0bd', sh(cx - 200, 380, cx + 60, 500, '#fff8e2', 0.9), sh(cx + 210, 520, cx + 90, 460, '#b0907c', 0.6));
  form(c, (q) => q.roundRect(cx - 74, 556, 148, 60, 12), '#1b2160', sh(cx, 620, cx, 576, '#5a66ac', 0.6));
  form(c, rect(cx - 40, 582, 80, 9), '#05071d');
  for (const [x, y] of [[cx - 206, 640], [cx + 206, 640]]) form(c, (q) => q.arc(x, y, 9, 0, 7), metal[2], orb(x - 3, y - 3, 8, metal[1], 0.8));
};
/** 0 = a full week, 1 = less. It hesitates before it gives in */
const needleAt = (t, s) => kf(t, [[s.w('But if'), 0.02], [s.w('get by') + 0.3, 0.12, s2], [s.w('wouldn’t') - 0.1, 0.2, s2], [s.w('do less') + 0.35, 0.66, s2], [s.w('did') - 0.12, 0.6, s2], [s.w('did') + 0.1, 0.94, q4]])
  + 0.035 * ring(t - s.w('did') - 0.1, 4, 5) + 0.012 * Math.sin(t * 9) * settle(s.w('do less'), s.w('do less') + 0.4, t);
export const dialOutline = Array.from({ length: 31 }, (_, i) => [METER.x - Math.cos((i / 30) * Math.PI) * (METER.r + 6), METER.y - Math.sin((i / 30) * Math.PI) * (METER.r + 6)]);
dialOutline.push([METER.x + METER.r + 6, METER.y + 16], [METER.x - METER.r - 6, METER.y + 16]);
export function streetShot(ctx, t, s) {
  const run = t - s.a;
  ctx.drawImage(streetArt(), -60 - 7 * run, 0);
  ctx.drawImage(skyClouds(), 470 + 30 * run, 6);
  // the others go in through the gate
  for (let i = 0; i < 6; i++) {
    const x = 760 + i * 196 + run * 58 + (i % 2) * 60;
    personS(ctx, x, 748, 172 + (i % 3) * 8, { t: t + i, ...crowd(i * 5 + 1), ph: x / (0.6 * 176), amp: 1, l: 1, r: 0.2 });
  }
  // the car at the kerb: the shape of the seam 3.50 → 3.51
  form(ctx, [[340, 758], [970, 758], [1120, 792], [450, 792]], rgba('#1e1c56', 0.6));
  ctx.drawImage(art('129d car', 700, 360, (c) => scaled(c, 350, 330, 2.95, (q) => car(q, 0, 0, 1)), 1), 290, 430);
  // what the meter says
  const [cx, cy] = [METER.x, METER.y];
  const less = needleAt(t, s);
  const step = ring(t - s.w('did'), 5, 6);
  ctx.save();
  ctx.translate(0, 3 * step);
  const shift = (q, dx) => { q.moveTo(cx + dx - 34, 1040); q.lineTo(cx + dx + 40, 1040); q.lineTo(cx + 700, 1180); q.lineTo(cx + 540, 1180); q.closePath(); };
  form(ctx, (q) => shift(q, 0), rgba('#2a2464', 0.55));
  form(ctx, dialOutline, '#efe0bd', sh(cx - 200, cy - 180, cx + 40, cy, '#fffbe8', 0.9), sh(cx + 200, cy + 30, cx + 60, cy - 60, '#b0907c', 0.55));
  form(ctx, (q) => { q.moveTo(cx, cy); q.arc(cx, cy, METER.r - 12, Math.PI, Math.PI * 1.36); q.closePath(); }, '#e5b04a', sh(cx - 180, cy, cx - 40, cy - 40, P.g1, 0.8));
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * (0.06 + 0.088 * i);
    const long = i % 5 === 0 ? 34 : 20;
    line(ctx, [[cx - Math.cos(a) * (METER.r - 14), cy - Math.sin(a) * (METER.r - 14)], [cx - Math.cos(a) * (METER.r - 14 - long), cy - Math.sin(a) * (METER.r - 14 - long)]], INK, i % 5 === 0 ? 7 : 4);
  }
  const a = Math.PI * mix(0.94, 0.06, less);
  form(ctx, (q) => { const [dx, dy] = [Math.sin(a) * 9, Math.cos(a) * 9]; q.moveTo(cx - dx, cy + dy * -1); q.lineTo(cx - Math.cos(a) * (METER.r - 30), cy - Math.sin(a) * (METER.r - 30)); q.lineTo(cx + dx, cy + dy); q.closePath(); }, '#2b46a8');
  form(ctx, (q) => q.arc(cx, cy, 22, 0, 7), TONE.brass[0], sh(cx - 20, cy - 20, cx + 10, cy + 8, TONE.brass[1], 0.9));
  ctx.drawImage(art('129d meter', 660, 1110, meterArt, 1.5), cx - 330, cy - 330, 660, 1110);
  words(ctx, t, [{ w: 'WORK', t: s.w('do less') - 0.12 }, { w: 'LESS?', t: s.w('do less') + 0.24 }], cx, cy + 141, { size: 78, align: 'center', color: INK });
  // the crank at its side, and your hand on it
  const turn = -0.32 + 0.5 * less;
  const axle = [cx + 236, cy + 262];
  const knob = [axle[0] + 100 * Math.sin(turn + 0.62), axle[1] - 100 * Math.cos(turn + 0.62)];
  form(ctx, (q) => q.roundRect(cx + 226, axle[1] - 26, 34, 52, 8), TONE.brass[2], sh(0, axle[1] - 30, 0, axle[1] + 6, TONE.brass[0], 0.9));
  line(ctx, [axle, knob], TONE.brass[2], 22);
  line(ctx, [[axle[0] - 3, axle[1] - 3], [knob[0] - 3, knob[1] - 3]], TONE.brass[0], 13);
  form(ctx, (q) => q.arc(...knob, 21, 0, 7), TONE.board[0], orb(knob[0] - 7, knob[1] - 8, 20, TONE.board[1], 1));
  const h = 800;
  const reach = [0.186 * h, 0.655 * h]; // where the hand of personS({ arms: 'pull' }) is
  const you = [knob[0] + reach[0], 1046];
  const dip = (you[1] - reach[1] - knob[1]) / -0.8; // he goes down with the crank
  form(ctx, [[you[0] - 60, you[1] - 6], [you[0] + 70, you[1] - 6], [you[0] + 420, 1130], [you[0] + 240, 1130]], rgba('#2a2464', 0.5));
  personS(ctx, ...you, h, { t, ...WHO.you, flip: true, arms: 'pull', dip: clamp(dip, -30, 60), lean: 0.12 - 0.2 * less, nod: 0.1, l: 0.35, r: 1, front: 0.6 });
  ctx.restore();
}

// ── 3.53 · forty hours, five rows ──
const WEEK = (t, s) => { const u = settle(s.a - 0.9, s.b + 0.5, t); return stage({ x: mix(3.4, 4.2, u), h: 9.9, d: mix(10.6, 9.5, u), yh: mix(-640, -732, u), f: 1400 }); };
const TILE = { w: 1.28, d: 1.08, gap: 0.06, far: 4 * 1.08 };
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const cornerOf = (i) => { const [day, hour] = [Math.floor(i / 8), i % 8]; return [hour * TILE.w - 1.3, TILE.far - day * TILE.d]; };
/** The four corners of tile i on the screen, clockwise from the far left one. lift = radians it has turned up round its right edge */
const tileQuad = (S, i, lift = 0) => {
  const [x, z] = cornerOf(i);
  const [w, g] = [TILE.w - TILE.gap, TILE.gap / 2];
  const right = x + g + w;
  const at = (across, away) => S.pt(right - across * w * Math.cos(lift), across * w * Math.sin(lift), away);
  return [at(1, z + TILE.d - g), at(0, z + TILE.d - g), at(0, z + g), at(1, z + g)];
};
const LOOSE = [39, 38];
const goldOf = (i) => { const [day, hour] = [Math.floor(i / 8), i % 8]; return mixHex('#f0c25e', '#b8782e', Math.round((0.09 * hour + 0.1 * (day * 0.7) + 0.12 * ((i * 7) % 3)) * 16) / 16); };
const paintTile = (ctx, quad, tone) => {
  const [a, b, c, d] = quad;
  form(ctx, quad.map(([x, y]) => [x + 3, y + 13]), '#4a2c3a');
  form(ctx, quad, tone, sh(a[0] - 30, a[1] - 30, mix(a[0], c[0], 0.55), mix(a[1], c[1], 0.7), P.g1, 0.62), sh(c[0] + 20, c[1] + 24, mix(c[0], a[0], 0.4), mix(c[1], a[1], 0.45), '#8a5422', 0.5));
  line(ctx, [d, a, b], rgba('#fff3c4', 0.8), 3);
};
const hallFloorArt = () => art('129d week floor', W + 400, H, (c) => {
  c.drawImage(plate(W + 400, H, (x, y) => 0.16 + 0.62 * Math.exp(-((Math.hypot((x - 640) * 0.62, y - 260) / 620) ** 1.8)), [[0, '#1a1c5c'], [0.45, '#3f3a88'], [0.8, '#8a6a9c'], [1, '#c79a9c']], { grain: 0.24, seed: 311 }), 0, 0);
}, 1);
export const carried = { tiles: false, rest: 0, doors: false };
export function weekShot(ctx, t, s) {
  const S = WEEK(t, s);
  ctx.drawImage(hallFloorArt(), -200 - 40 * settle(s.a - 0.9, s.b + 0.5, t), 0);
  // the light of the hall windows wanders over it, from Monday to Friday
  const wander = (t - s.a) * 0.34;
  const bars = () => { for (let i = 0; i < 4; i++) { const x = -5.4 + i * 3.4 + wander; form(ctx, [S.pt(x, 0, 6.4), S.pt(x + 1.7, 0, 6.4), S.pt(x + 3.3, 0, -1.6), S.pt(x + 1.6, 0, -1.6)], rgba('#ffe3a8', 0.13)); } };
  bars();
  const opens = [s.w('one to'), s.w('two hours')].map((when, i) => Math.max(0, bk(lin(when - 0.1, when + 0.62, t), 0.9)) * (i ? 1.05 : 2.75) + (i ? 0.07 * Math.sin(t * 5.4) * settle(when + 0.5, when + 0.9, t) : 0));
  ctx.save();
  if (carried.tiles) ctx.globalAlpha *= carried.rest;
  if (!carried.tiles || carried.rest > 0) for (let i = 0; i < 40; i++) {
    if (LOOSE.includes(i)) continue;
    const wave = Math.max(0, Math.sin(((t - s.w('average')) * 11 - i * 0.24) * 1)) * (t > s.w('average') + i * 0.022 && t < s.w('average') + i * 0.022 + 0.28 ? 1 : 0);
    paintTile(ctx, tileQuad(S, i).map(([x, y]) => [x, y - 9 * wave]), goldOf(i));
    if (i % 8 === 0) { const q = tileQuad(S, i); skewed(ctx, q[0], q[1], q[3], 200, 170, (c) => type(c, DAYS[i / 8], 22, 106, { size: 62, font: 'sans', weight: 700, sp: 2, color: '#6a3f1c' })); }
  }
  ctx.restore();
  bars();
  // under a tile lies grass, with the sun on it
  LOOSE.forEach((i, n) => {
    const under = tileQuad(S, i);
    const [a, , c] = under;
    const mid = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
    const stays = 1 - lin(s.b - 0.5, s.b - 0.12, t); // it fades while the tiles get up
    if (opens[n] > 0.02 && stays > 0) {
      ctx.save();
      ctx.globalAlpha *= stays;
      form(ctx, under, '#5f8a4a', sh(a[0], a[1] - 10, c[0], c[1], '#dfe48a', 0.85));
      ctx.save();
      ctx.beginPath();
      under.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.clip();
      const blades = chances(20 + n, 60);
      for (let b = 0; b < 30; b++) { const [x, y] = [mix(a[0], c[0], blades[b]), mix(a[1] + 14, c[1] + 16, blades[b + 30])]; line(ctx, [[x, y], [x + 5 * Math.sin(t * 2 + b), y - 24]], b % 3 ? '#86ad55' : '#3f6a48', 4); }
      for (let b = 0; b < 5; b++) { const [x, y] = [mix(a[0] + 20, c[0] - 20, blades[b * 5]), mix(a[1] + 26, c[1] - 6, blades[b * 5 + 2])]; form(ctx, (q) => q.arc(x, y, 7, 0, 7), P.cream); form(ctx, (q) => q.arc(x, y, 3, 0, 7), P.g2); }
      form(ctx, under, null, sh(a[0], a[1] - 12, a[0], a[1] + 26, '#24304a', 0.7));
      ctx.restore();
      ctx.restore();
    }
    halo(ctx, mid[0], mid[1], 330, '#e8f08c', 0.55 * clamp(opens[n]) * stays);
  });
  // where it says so: painted on the floor in front of the week
  const flat = (x, z, size, draw) => { const [o, ax, ay] = [S.pt(x, 0, z), S.pt(x + 1, 0, z), S.pt(x, 0, z - 0.72)]; skewed(ctx, o, ax, ay, 100, 100, (c) => draw(c, size)); };
  flat(-1.25, TILE.far + TILE.d + 0.16, 56, (c, size) => words(c, t, [{ w: 'ON', t: s.w('On average') }, { w: 'AVERAGE', t: s.w('average') }], 0, 0, { size, color: P.cream, font: 'sans', weight: 700, sp: 7 }));
  flat(-1.25, -0.62, 82, (c, size) => words(c, t, [{ w: '1–2', t: s.w('one to') }, { w: 'HOURS', t: s.w('hours') }, { w: 'LESS', t: s.w('less') - 0.45 }, { w: 'A', t: s.w('a week') }, { w: 'WEEK', t: s.w('week') }], 0, 0, { size, color: P.cream }));
  // you stand beside it and look into the gap
  const you = [cornerOf(39)[0] + TILE.w + 1.5, 1.7];
  castShadow(ctx, S, ...you, { light: [-6, 7, 9], a: 0.7, col: '#1c1a52' });
  ctx.save();
  if (carried.tiles) ctx.globalAlpha *= carried.rest;
  if (!carried.tiles || carried.rest > 0) LOOSE.forEach((i, n) => paintTile(ctx, tileQuad(S, i, opens[n]), goldOf(i)));
  ctx.restore();
  personF(ctx, ...S.pt(you[0], 0, you[1]), 1.75 * S.k(you[1]) * 0.96, { t, ...WHO.you, turn: -0.75, nod: mix(0, -0.7, settle(s.w('one to') - 0.2, s.w('one to') + 0.3, t)), l: 1, r: 0.2 });
}

// ── 3.54 · a hundred lockers ──
const ROOM = (t, s) => { const u = settle(s.a - 0.7, s.b + 0.6, t); return stage({ x: mix(7.6, 6.9, u), h: 1.42, d: mix(9.6, 8.7, u), yh: 560, f: 1500, rot: mix(-0.6, -0.5, u), pivot: [7.4, 0] }); };
const BOX = { w: 0.72, h: 0.6, cols: 20, rows: 5, foot: 0.12 };
const wallPt = (S, x, y, out = 0) => { const [X, Z] = S.turn(x, -out); return S.pt(X, y, Math.max(Z, 0.3 - S.d)); };
const doorQuad = (S, i, pad = 0.035) => {
  const [col, row] = [i % BOX.cols, Math.floor(i / BOX.cols)];
  const [x, y] = [col * BOX.w, BOX.foot + (BOX.rows - 1 - row) * BOX.h];
  return [wallPt(S, x + pad, y + BOX.h - pad), wallPt(S, x + BOX.w - pad, y + BOX.h - pad), wallPt(S, x + BOX.w - pad, y + pad), wallPt(S, x + pad, y + pad)];
};
const SHUT = [27, 52, 71, 33];
const lockerRoom = () => art('129d locker room', W, H, (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.12 + 0.5 * Math.exp(-((Math.hypot((x - 700) * 0.6, y - 120) / 460) ** 1.8)), [[0, '#151a58'], [0.5, '#39408c'], [1, '#8a86bc']], { grain: 0.24, seed: 321 }), 0, 0);
}, 1);
const headline = () => art('129d locker words', 1300, 116, (c) => {
  type(c, 'ABOUT 4 FEWER IN 100 HAD A JOB', 0, 90, { size: 104, color: P.cream });
}, 1.5);
/** What is in a locker that somebody uses: a coat and a lunch box in lamp light */
const paintLocker = (ctx, quad, i, used) => {
  const [a, b, c, d] = quad;
  const lit = Math.round(used * 8) / 8;
  form(ctx, quad, mixHex('#2b3480', i % 3 ? '#e0a044' : '#d28f3a', lit), lit > 0.4 ? sh(a[0], a[1] - 10, a[0], mix(a[1], d[1], 0.9), P.g1, 0.6 * lit) : sh(a[0], a[1] - 6, b[0], c[1], '#6673c0', 0.6));
  const at = (u, v) => [mix(mix(a[0], b[0], u), mix(d[0], c[0], u), v), mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v)];
  if (used > 0.5) {
    const tone = ['#4a3560', '#27406a', '#5a3a4c', '#3a2f70'][i % 4];
    form(ctx, [at(0.36, 0.12), at(0.46, 0.12), at(0.6, 0.27), at(0.64, 0.8), at(0.18, 0.8), at(0.22, 0.27)], tone);
    form(ctx, [at(0.64, 0.68), at(0.9, 0.68), at(0.9, 0.92), at(0.64, 0.92)], '#7a3b17');
  } else {
    for (const v of [0.18, 0.28, 0.38]) form(ctx, [at(0.26, v), at(0.74, v), at(0.74, v + 0.045), at(0.26, v + 0.045)], '#151a58');
    form(ctx, [at(0.82, 0.48), at(0.89, 0.48), at(0.89, 0.62), at(0.82, 0.62)], TONE.brass[0]);
  }
};
const wallOfLockers = (ctx, S, swing) => {
  const [x1, top] = [BOX.cols * BOX.w, BOX.foot + BOX.rows * BOX.h];
  const quad = (x0, y0, xx, y1) => [wallPt(S, x0, y1), wallPt(S, xx, y1), wallPt(S, xx, y0), wallPt(S, x0, y0)];
  form(ctx, quad(-0.1, 0, x1 + 0.1, top + 0.06), '#232a72', sh(500, 0, 1500, 0, '#4a52a4', 0.5));
  if (!carried.doors) for (let i = 0; i < 100; i++) paintLocker(ctx, doorQuad(S, i), i, 1 - (swing[i] ?? 0));
};
const shutting = (t, s) => Object.fromEntries(SHUT.map((i, n) => [i, lin(0.55, 0.75, lin(s.w('four') - 0.12 + n * 0.2, s.w('four') + 0.3 + n * 0.2, t))]));
export function lockerShot(ctx, t, s) {
  const S = ROOM(t, s);
  ctx.drawImage(lockerRoom(), 0, 0);
  const floor = Math.round(wallPt(S, 0, 0)[1]);
  form(ctx, [[-20, floor], wallPt(S, 0, 0), wallPt(S, BOX.cols * BOX.w, 0), [W + 20, 1100], [-20, 1100]], '#4a4888', sh(900, 640, 900, 1040, '#caa07c', 0.6), sh(0, 1120, 0, 960, '#1b1e5c', 0.8));
  wallOfLockers(ctx, S, shutting(t, s));
  const said = [[s.w('Out of') + 0.55, 0], [s.w('about'), 0.02], [s.w('about') + 0.22, 0.2], [s.w('four') + 0.25, 0.265], [s.w('fewer') + 0.3, 0.46], [s.w('had') - 0.05, 0.61], [s.w('job') + 0.05, 1]];
  const shown = kf(t, said.map(([when, share]) => [when, share, s2]));
  if (shown > 0) {
    const top = BOX.foot + BOX.rows * BOX.h + 0.2;
    ctx.save();
    ctx.beginPath();
    const edge = wallPt(S, 0.4 + 9.4 * shown, top)[0];
    ctx.rect(-50, -50, edge + 50, H + 100);
    ctx.clip();
    onWall(ctx, S, headline(), [0.4, 0], [9.8, 0], top, top + 0.84);
    ctx.restore();
  }
  // the doors of the four swing shut
  SHUT.forEach((i, n) => {
    const u = lin(s.w('four') - 0.12 + n * 0.2, s.w('four') + 0.3 + n * 0.2, t);
    if (u >= 1 || carried.doors) return;
    const [col, row] = [i % BOX.cols, Math.floor(i / BOX.cols)];
    const [x, y] = [col * BOX.w, BOX.foot + (BOX.rows - 1 - row) * BOX.h];
    const a = mix(1.9, 0, bk(u, 0.6)) * settle(s.a + 0.6, s.a + 1, t);
    if (a < 0.02) return;
    const [dx, out] = [Math.cos(a) * (BOX.w - 0.06), Math.sin(a) * (BOX.w - 0.06)];
    form(ctx, [wallPt(S, x + 0.03, y + BOX.h - 0.03), wallPt(S, x + 0.03 + dx, y + BOX.h - 0.03, out), wallPt(S, x + 0.03 + dx, y + 0.03, out), wallPt(S, x + 0.03, y + 0.03)], '#4a56a8', sh(...wallPt(S, x, y + BOX.h), ...wallPt(S, x + BOX.w, y, out), '#aab4ea', 0.7));
  });
  // the shift goes past them to work
  for (let i = 0; i < 5; i++) {
    const x = -2.6 + i * 2.5 + (t - s.a) * 0.72 + (i % 2) * 0.5;
    const out = 1.5 + 0.8 * (i % 3);
    const [fx, fy] = wallPt(S, x, 0, out);
    const [, hy] = wallPt(S, x, 1.72 + 0.08 * (i % 2), out);
    const h = fy - hy;
    form(ctx, [[fx - 0.1 * h, fy - 3], [fx + 0.1 * h, fy - 3], [fx + 0.34 * h, fy + 0.26 * h], [fx + 0.1 * h, fy + 0.26 * h]], rgba('#15184e', 0.5));
    personS(ctx, fx, fy, h, { t: t + i, ...crowd(i * 7 + 3), ph: (t - s.a) * 0.72 / (0.6 * 1.75) * 0.95 + i * 0.3, amp: 1, l: 0.9, r: 0.35 });
  }
}
/** The locker we fly into: one of the four, dark now */
export const darkLocker = (t, s) => doorQuad(ROOM(t, s), 52, 0.02);
export const darkLockerRect = (t, s) => roundIt(darkLocker(t, s), 1.3);

/** 3.53 → 3.54: the forty tiles rise from the floor, split up and are the hundred lockers */
export const tilesToLockers = (to) => ({ k: 'fn', lead: 0.55, dur: 1.3, fn(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [A, B] = [WEEK(t, s), ROOM(t, to.s)];
  carried.tiles = u >= 0.12;
  carried.rest = 1 - lin(0.12, 0.24, u); // their thickness goes softly
  if (u < 0.62) before(ctx);
  carried.tiles = false;
  carried.doors = true;
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.18, 0.6, u));
  after(ctx);
  ctx.restore();
  carried.doors = false;
  ctx.save();
  ctx.globalAlpha *= lin(0, 0.12, u);
  for (let i = 0; i < 100; i++) {
    const from = i % 40;
    const way = q4(clamp((u - 0.0022 * (99 - i) * 0.9) / 0.78));
    const q0 = tileQuad(A, from, from === 39 ? 2.75 : from === 38 ? 1.05 : 0);
    const q1 = doorQuad(B, i);
    const hop = 120 * Math.sin(Math.PI * way);
    const quad = q0.map(([x, y], k) => [mix(x, q1[k][0], way), mix(y, q1[k][1], way) - hop]);
    if (way < 0.02 && i >= 40) continue;
    form(ctx, quad, mixHex(goldOf(from), i % 3 ? '#e0a044' : '#d28f3a', Math.round(way * 8) / 8), sh(quad[0][0], quad[0][1] - 10, quad[3][0], mix(quad[0][1], quad[3][1], 0.9), P.g1, 0.6));
  }
  ctx.restore();
  if (u > 0.8) { // the coats are in them, and people pass in front
    ctx.save();
    ctx.globalAlpha *= lin(0.8, 0.98, u);
    after(ctx);
    ctx.restore();
  }
  return undefined;
} });
