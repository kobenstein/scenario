// The day itself: the chain from the machine to the hole (4.31, 4.32), the no with decimals (4.33), and the torn country from above (4.34).
import { art, clamp, form, halo, H, lin, mix, mixHex, P, personF, personS, plate, rgba, ring, sh, STRIDE, trace, type, W, words } from '../../../../bausatz/index.mjs';
import { chances, clipboard, clod, CLOD_KINDS, crowd, floorEdge, machine, pillar, placed, TONE, WHO } from './signs.mjs';
import { above, flatOn, lettered } from './s2_parts.mjs';
import { filmed, ground, INK, inside, longShadow, masked, pool, rect, settle, sleeveArm, track } from './s4_parts.mjs';

// ── 4.31, 4.32 · one thing pushes the next ──
const TOP = 330; // upper side of the floor
const GROUND = 880;
const PILLARS = [1180, 1720, 2260, 3560, 4100];
const GAP = 2920; // the middle of the hole
const cellar = () => art('129e under the floor', 4600, 1300, (c) => { // origin −300 / −140
  c.drawImage(plate(4600, 1300, (x, y) => { const up = y < 470; const far = Math.exp(-(((x - 900) / 1500) ** 2)); return up ? 0.2 + 0.55 * far * Math.exp(-(((y - 430) / 300) ** 2)) : 0.1 + 0.42 * far * Math.exp(-(((y - 1000) / 330) ** 2)); }, [[0, '#080e1e'], [0.3, '#1a2a49'], [0.65, '#4a6385'], [1, '#aebecb']], { grain: 0.26, seed: 431 }), 0, 0);
  c.translate(300, 140);
  form(c, [[-300, GROUND - 4], [2560, GROUND - 4], [2620, GROUND + 40], [2540, GROUND + 90], [2600, 1200], [-300, 1200]], '#2c3f60', sh(500, GROUND - 12, 500, GROUND + 110, '#8ba0bb', 0.7), sh(2700, 0, 2300, 0, '#070d1c', 0.9));
  form(c, [[3260, 1200], [3210, GROUND + 70], [3250, GROUND - 4], [4300, GROUND - 4], [4300, 1200]], '#1a2742', sh(0, GROUND - 12, 0, GROUND + 80, '#4f678a', 0.6));
}, 0.75);
const bench = (ctx) => { // where he works: a bench with a vice, its lamp
  form(ctx, rect(560, 700, 300, 26), '#8a6a4c', sh(0, 696, 0, 724, '#e6c090', 0.85));
  for (const x of [584, 812]) form(ctx, rect(x, 726, 24, GROUND - 726), '#5d4738', sh(x - 4, 0, x + 14, 0, '#c79a6a', 0.6));
  form(ctx, [[640, 700], [640, 664], [668, 664], [668, 684], [700, 684], [700, 664], [728, 664], [728, 700]], '#8fa2bd', sh(0, 660, 0, 690, '#ffffff', 0.7));
};
const holeAt = (t, s) => { // half the width of the hole, and of the disc in it
  const breaks = s.w('out, too') - 0.05;
  const opens = 1 - (1 - lin(breaks, breaks + 0.5, t)) ** 2;
  const grows = settle(s.w('machines take', 1) - 0.2, s.w('bigger') + 0.1, t) * 0.55 + settle(s.w('bigger') - 0.05, s.w('hole') + 0.35, t) * 0.45;
  return { breaks, opens, half: 190 * opens + 330 * grows, grows };
};
export const chainShot = filmed(track((s) => [[s.a - 0.7, 760, 600, 1.14], [s.w('take') + 0.1, 860, 590, 1.1, (u) => u], [s.w('stop') + 0.1, 1240, 560, 1.06], [s.w('later') + 0.35, 2060, 520, 1.0], [s.w('out, too') + 0.1, 2700, 500, 1.02], [s.w('machines take', 1) + 0.1, 2900, 480, 0.98], [s.b + 0.7, 2920, 480, 0.9, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(cellar(), -300, -140, 4600, 1300);
  const [shove, hit, stop, later] = [s.w('take') - 0.05, s.w('work') + 0.25, s.w('stop') - 0.05, s.w('few')];
  // the disc rolls in and pushes him off his place
  const roll = settle(s.a - 0.1, shove, t) * 340 + 420 * (1 - (1 - lin(shove, hit, t)) ** 2) + 60 * settle(hit, stop, t);
  const dx = -60 + roll;
  bench(ctx);
  const moved = Math.max(0, dx + 150 - 720 + 160);
  const [mx, mh] = [790 + moved * 0.72, 470];
  const { half, opens, breaks, grows } = holeAt(t, s);
  // the pillars are his paychecks. the first one gets the push, the others stop growing and crumble one after the other
  const broken = (i) => (i === 0 ? lin(stop - 0.12, stop + 0.75, t) : i < 3 ? lin(later + 0.05 + 0.42 * i, later + 1.0 + 0.42 * i, t) : lin(breaks - 0.3 + 0.2 * (i - 3), breaks + 0.7 + 0.2 * (i - 3), t));
  const sags = 26 * settle(stop, later, t) + 60 * settle(later + 0.6, breaks, t);
  const drop = (x) => sags * Math.exp(-(((x - 2300) / 1500) ** 2));
  const hole = opens > 0 ? { from: GAP - half, to: GAP + half, u: 0.4 * opens } : null;
  PILLARS.forEach((x, i) => { const snapped = broken(i); pillar(ctx, x, GROUND + 8, 92, GROUND + 8 - TOP - 40 - 12 * (snapped > 0 ? 1 : 0), { kind: 'checks', broken: snapped, haze: i > 2 ? 0.35 : 0, den: 1 }); });
  const F = floorEdge(ctx, -400, TOP, 5000, { thick: 46, hole, sag: 0, beams: 58, light: [900, 900], den: 1 });
  // those who still sit up there
  const v = chances(432, 30);
  for (let i = 0; i < 9; i++) { const x = 300 + i * 430 + 120 * v[i]; if (Math.abs(x - GAP) < 330) continue; const tip = lin(-150, 60, half - Math.abs(x - GAP)); const side = Math.sign(GAP - x); if (tip >= 1) continue; clod(ctx, x + side * 130 * tip, F.top(x) + 2 + 900 * tip * tip, 250 + 60 * v[i + 10], { kind: CLOD_KINDS[(i * 3) % CLOD_KINDS.length], seed: 1 + (i % 4), ground: false, haze: 0.35, den: 1, rot: 0.014 * ring(t - stop - 0.2 * i, 4, 3) + 0.9 * side * tip }); }
  // you walk on it
  const walk = lin(later - 0.4, breaks - 0.1, t);
  const fall = Math.max(0, t - breaks - 0.12);
  const yx = mix(2380, GAP - 20, walk);
  const yh = 300;
  if (fall < 1.4) placed(ctx, yx + 10 * fall, F.top(Math.min(yx, GAP - half)) + 4 + (opens > 0 ? 1500 * fall * fall : 0) , 1, 0.9 * fall, (c) => personS(c, 0, 0, yh, { t, ph: ((yx - 2380) / (STRIDE * yh)), amp: walk < 1 ? Math.min(1, walk * 8) * (1 - lin(0.92, 1, walk)) : 0, arms: fall > 0 ? 'open' : 'down', act: Math.min(1, fall * 5), wind: Math.min(1, fall * 4), nod: fall > 0 ? 0.6 : 0.05, l: 0.5, r: 0.8, shade: 0.65 }));
  // pieces of the floor go with you
  if (opens > 0 && fall < 1.6) for (let i = 0; i < 11; i++) { const px = GAP - 180 + i * 36; if (Math.abs(px - GAP) > half) continue; const age = Math.max(0, fall - 0.04 * Math.abs(i - 5)); placed(ctx, px + (i - 5) * 22 * age, TOP + 20 + 1500 * age * age, 1, (i - 5) * 0.7 * age, (c) => form(c, rect(-17, -30, 34, 86), TONE.plank[0], sh(-20, 0, 6, 0, TONE.plank[1], 0.9))); }
  machine(ctx, dx, GROUND - 146, 146, { t, rot: roll / 146, glow: 0.9, den: 1.5 });
  form(ctx, (q) => q.ellipse(mx + 10, GROUND + 4, 130, 13, 0, 0, 7), rgba('#0a1222', 0.5));
  const pushed = lin(shove - 0.1, shove + 0.2, t);
  personS(ctx, mx + 60, GROUND + 6, mh, { t, ...crowd(3), flip: true, arms: pushed > 0 ? 'open' : 'desk', act: pushed, lean: 0.75 * pushed * (1 - 0.6 * lin(stop, stop + 0.6, t)), bow: 0.18 * (1 - pushed), nod: -0.2 + 0.4 * pushed, amp: 0.5 * pushed * (1 - lin(hit, hit + 0.3, t)), ph: -moved / (STRIDE * mh), l: 0.9, r: 0.25, shade: 0.7 });
  // the disc comes up in the gap, and both grow by the same
  const rise = settle(s.w('And the more') - 0.25, s.w('machines take', 1) + 0.15, t);
  if (rise > 0) {
    const r = Math.max(60, half - 26);
    const y = mix(1350, TOP + 90 + 60 * grows, rise);
    machine(ctx, GAP, y, r, { t, rot: 0.2 * t, glow: 0.55, den: 1.5 });
    const both = lin(s.w('bigger') - 0.1, s.w('hole') + 0.1, t);
    if (both > 0) for (const side of [-1, 1]) { const x = GAP + side * (half + 4); form(ctx, rect(x - 3, TOP - 70, 6, 60), rgba(P.cream, both)); }
  }
}, (t, s) => [960, 480, 1500, 0.35]);
/** The disc in the gap, for the way out */
export const discOutline = chainShot.on((t, s) => { const { half, grows } = holeAt(t, s); return Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI - Math.PI / 2; return [GAP + (half - 30) * Math.cos(a), TOP + 90 + 60 * grows + (half - 30) * Math.sin(a)]; }); });

// ── 4.33 · the same no ──
const tableArt = () => ground('table of the no', (x, y) => (x + 0.12 * (y - 540) < 1560 ? 0.16 + 0.55 * pool(760, 470, 640, 1.4)(x, y) : 0.03), [[0, '#070c1a'], [0.18, '#141f39'], [0.5, '#30466b'], [1, '#7f97b3']], { w: 2400, h: 1300, seed: 433 });
const NO = { x: 210, y: 640, size: 500, sheet: [120, 190, 1250, 640] };
const ROW = { x: 1000, step: 172, speed: 500 }; // the zeros come out behind the dot and run to the right
const rowAt = (t, s) => { const run = Math.max(0, t - s.w('afraid') - 0.02); return ROW.speed * (run - 0.2 * (1 - Math.exp(-5 * run))); };
export const noShot = filmed(track((s) => [[s.a - 0.6, 700, 480, 1.6], [s.a + 0.45, 720, 490, 1.5, (u) => u], [s.w('afraid') + 0.1, 860, 500, 1.04], [s.w('only with') + 0.1, 930, 505, 1.02, (u) => u], [s.b + 0.6, 1180, 540, 1.06, (u) => u]], undefined), (ctx, t, s) => {
  ctx.drawImage(tableArt(), -240, -110);
  form(ctx, [[1622, -110], [1636, -110], [1480, 1190], [1466, 1190]], '#a9bccf', sh(1660, 0, 1500, 0, '#ffffff', 0.4)); // the edge of the table
  const [x, y, w, h] = NO.sheet;
  placed(ctx, 745, 510, 1, -0.045, (c) => {
    c.translate(-745, -510);
    form(c, rect(x + 26, y + 34, w, h), rgba('#060b18', 0.5));
    form(c, rect(x, y, w, h), '#e6dcc4', sh(x - 40, y - 60, x + w * 0.6, y + h, '#fffaf0', 0.9), sh(x + w + 40, y + h + 60, x + w * 0.6, y + h * 0.3, '#94889c', 0.7));
    for (const fx of [x + w / 3, x + (2 * w) / 3]) form(c, rect(fx, y, 3, h), rgba('#8c7f92', 0.45));
    type(c, 'NO.', NO.x, NO.y, { size: NO.size, color: INK });
  });
  // the zeros: they run over the sheet, over the table, over its edge
  const gone = rowAt(t, s);
  for (let i = 0; i < 12; i++) {
    const way = gone - ROW.step * i;
    if (way <= 0) continue;
    const at = ROW.x + way;
    const fall = Math.max(0, at - 1590) / ROW.speed;
    if (fall > 1.4) continue;
    const size = NO.size * 0.72 * Math.max(0.06, 1 - 0.62 * fall);
    const grow = 1 - (1 - Math.min(1, way / 120)) ** 3;
    const y0 = 604 - 0.045 * (at - 1010) + 330 * fall * fall + 16 * Math.sin(i * 2.3) * Math.min(1, fall * 4);
    placed(ctx, at, y0 - 0.36 * size, Math.max(0.02, grow), -0.045 + 2.4 * fall * (i % 2 ? 1 : -0.7), (c) => { c.globalAlpha *= clamp(1.5 - fall * 0.95); type(c, '0', 0, 0.36 * size, { size, align: 'center', color: at < 1390 ? INK : mixHex('#dfe8ee', '#5f7898', clamp(fall)) }); });
  }
}, [820, 480, 1300, 0.62]);
/** The inside of a zero on its way, for the way out */
export const zeroOutline = noShot.on((t, s) => { const i = Math.round((rowAt(s.b - 0.45, s) - 60) / ROW.step); const x = ROW.x + rowAt(t, s) - ROW.step * i; const y = 604 - 0.045 * (x - 1010) - 130; return Array.from({ length: 60 }, (_, k) => { const a = (k / 60) * 2 * Math.PI - Math.PI / 2; return [x + 34 * Math.cos(a), y + 98 * Math.sin(a)]; }); });

// ── 4.34 · the torn country ──
const COAST = [[-124.7, 48.4], [-123, 48.3], [-122.7, 49], [-116, 49], [-110, 49], [-104, 49], [-97.2, 49], [-95.1, 49.3], [-92.5, 48.4], [-89.6, 48], [-88.3, 47.4], [-85, 46.7], [-83.6, 45.8], [-83.4, 44.2], [-82.5, 43], [-83.2, 41.9], [-81.5, 41.6], [-79, 42.7], [-79, 43.3], [-76.4, 43.6], [-75.2, 44.9], [-71.5, 45], [-70.3, 46.2], [-69.2, 47.4], [-67.8, 47], [-67, 44.8], [-69.8, 43.8], [-70.7, 42.6], [-70, 41.8], [-73.8, 40.7], [-74.1, 39.6], [-75.4, 38.4], [-76, 36.8], [-75.6, 35.3], [-77.9, 33.9], [-79.6, 32.8], [-81.3, 31.2], [-81, 29.2], [-80.1, 26.8], [-80.6, 25.2], [-81.8, 26.2], [-82.7, 28], [-83.8, 29.9], [-85.6, 29.9], [-88, 30.3], [-89.4, 29.2], [-91.3, 29.4], [-94, 29.6], [-95.9, 28.6], [-97.3, 27.4], [-97.2, 25.9], [-99.3, 26.6], [-101.3, 29.7], [-103, 29], [-104.6, 29.8], [-106.5, 31.8], [-108.2, 31.4], [-111, 31.4], [-114.7, 32.6], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-123.7, 38.9], [-124.3, 40.4], [-124.1, 43], [-123.9, 46.1]];
const toFloor = ([lon, lat]) => { const [n, rad] = [0.616, Math.PI / 180]; const rho = 1.28 - (lat - 38.5) * rad; const a = n * (lon + 96) * rad; return [rho * Math.sin(a) * 33, (rho * Math.cos(a) - 1.28) * 33 + 0.2]; };
const LAND = COAST.map(toFloor);
const PIT = { x: 0.6, y: 0.4, a: 5.1, b: 3.6 };
const DESK = (() => { // the boards of the land: rows across, their ends torn round the pit
  const v = chances(434, 991);
  const list = [];
  for (let row = -18; row <= 18; row++) for (let i = -9; i <= 9; i++) {
    const pick = (n) => v[(((row * 61 + i * 17 + n * 131) % 991) + 991) % 991];
    const y = row * 0.62;
    const x = i * 2.7 + (row % 2 ? 1.3 : 0) + 0.7 * (v[(row + 40) * 7] - 0.5);
    const far = Math.hypot((x + 1.35 - PIT.x) / PIT.a, (y + 0.31 - PIT.y) / PIT.b) + 0.22 * (pick(1) - 0.5);
    list.push({ x, y, w: 2.7, d: 0.62, far, tone: pick(2), hang: pick(3), tilt: (pick(4) - 0.5) });
  }
  return list;
})();
const MINE = { x: -3.95, y: 2.7 }; // where you stand
const voidArt = () => ground('under the country', (x, y) => 0.05 + 0.5 * pool(1010, 560, 760, 1.5, 2.2)(x, y), [[0, '#050914'], [0.4, '#0f1a33'], [1, '#2c4468']], { seed: 435 });
const landCam = (t, s) => {
  const fly = settle(s.w('find') - 0.15, s.w('single') + 0.5, t);
  const drift = lin(s.a - 0.6, s.b + 0.5, t);
  const k = Math.exp(mix(Math.log(330), Math.log(65), fly)) * (1 + 0.05 * (1 - fly) * lin(s.a - 0.5, s.w('find'), t)) * (1 - 0.09 * lin(s.w('single'), s.b, t));
  return { tilt: mix(0.62, 1.16, fly), rot: mix(-0.3, 0.02, fly) + 0.05 * drift, k, at: [mix(MINE.x + 1.2, 0, fly), mix(MINE.y - 1.1, 0.35, fly)], px: [960, mix(560, 552, fly)] };
};
export function landShot(ctx, t, s) {
  const S = above(landCam(t, s));
  ctx.drawImage(voidArt(), 0, 0);
  const dark = lin(s.w('half') - 0.12, s.w('gone') + 0.15, t);
  const edge = LAND.map(([x, y]) => S.p(x, y));
  // its thickness, down into the night
  for (let i = 7; i > 0; i--) form(ctx, LAND.map(([x, y]) => S.p(x, y, -i * 0.11)), mixHex('#7a4c2b', '#0b1122', i / 7));
  // under the pit: what is left of the pillars, small and far below
  const seen = (x, y) => Math.hypot((x - PIT.x) / PIT.a, (y - PIT.y) / PIT.b);
  masked(ctx, edge, (c) => {
    c.fillStyle = '#060a17';
    c.fillRect(0, 0, W, H);
    halo(c, ...S.p(PIT.x, PIT.y, -4), 5 * S.k, '#2f5078', 0.7);
    for (const [x, y, h] of [[-1.6, -0.6, 2.2], [1.9, 0.9, 1.6], [2.9, -1.2, 2.6], [0, 1.6, 1.2], [0.5, -1.4, 1.9]]) { const [px, py] = S.p(x, y, -4); pillar(c, px, py, 0.5 * S.k, Math.max(8, h * S.k * S.up + 0.3 * S.k), { kind: 'checks', haze: 0.55, den: 0.5 }); form(c, rect(px - 0.3 * S.k, py - 0.5 * S.k, 0.6 * S.k, 0.52 * S.k), null, sh(0, py, 0, py - 0.5 * S.k, '#1b3050', 1)); }
    for (const b of DESK) {
      if (b.far < 1) continue;
      const [cx, cy] = S.p(b.x + b.w / 2, b.y + b.d / 2);
      if (cx < -500 || cx > W + 500 || cy < -300 || cy > H + 300) continue;
      const goes = clamp((dark * 1.5 - 0.5 * (1 - (b.x + 14) / 28) - 0.12 * b.tone) * 2.2) * (b.x + 0.9 * Math.sin(b.y * 1.7) > PIT.x - 0.6 ? 1 : 0.0);
      const light = clamp(0.74 - 0.03 * Math.hypot(b.x + 5, b.y - 1) + 0.24 * (b.tone - 0.5));
      const lit = light < 0.5 ? mixHex('#8a5a30', '#cf9638', light * 2) : mixHex('#cf9638', '#fbe2a0', light * 2 - 1);
      const base = mixHex(lit, mixHex('#1c2648', '#2f3c66', b.tone), goes);
      const loose = b.far < 1.18 ? 1 : 0;
      const lets = b.far < 1.3 && b.hang > 0.45 ? Math.max(0, t - mix(s.w('find'), s.b + 0.4, (b.hang - 0.45) / 0.55)) : 0; // one after the other lets go
      if (lets > 1.3) continue;
      const sinks = loose * (0.25 + 0.5 * b.hang) * (1 + 0.25 * Math.sin(t * 1.9 + b.tone * 9)) + 1.1 * lets * lets;
      const deep = 5 * Math.max(0, lets - 0.25) ** 2; // then all of it falls
      const gap = 0.03;
      const inner = b.x + b.w / 2 < PIT.x ? 1 : 0; // which end hangs into the pit
      const quad = [[b.x + gap, b.y + gap, inner ? 0 : -sinks], [b.x + b.w - gap, b.y + gap, inner ? -sinks : 0], [b.x + b.w - gap, b.y + b.d - gap, inner ? -sinks : 0], [b.x + gap, b.y + b.d - gap, inner ? 0 : -sinks]].map(([x, y, z]) => S.p(x, y, z - deep));
      c.save();
      c.globalAlpha *= 1 - lin(0.7, 1.25, lets);
      if (b.far < 1.4) form(c, quad.map(([px, py]) => [px, py + 0.13 * S.k]), '#2c1a22');
      c.fillStyle = base;
      c.beginPath();
      trace(c, quad);
      c.fill();
      c.restore();
    }
  });
  // a light edge on the lit half, so the outline reads
  ctx.save();
  ctx.lineWidth = Math.max(2, 0.05 * S.k);
  ctx.lineJoin = 'round';
  const glow = ctx.createLinearGradient(S.p(-14, 0)[0], 0, S.p(14, 0)[0], 0);
  for (const [at, colour, a] of [[0, P.g0, 0.9], [0.45, P.g1, 0.7], [0.56, mixHex(P.g1, '#5f7ab0', dark), 0.7], [1, mixHex(P.g2, '#4a6496', dark), 0.6]]) glow.addColorStop(at, rgba(colour, a));
  ctx.strokeStyle = glow;
  ctx.beginPath();
  trace(ctx, edge);
  ctx.stroke();
  ctx.restore();
  // the question lies on the country
  S.floor(ctx, 0, (c) => lettered(c, -10.6, -3.5, (q) => {
    words(q, t, [{ w: 'COMES', t: s.w('single') }, { w: 'IN:', t: s.w('single') + 0.2 }], 0, 0, { size: 235, color: '#4a2413' });
  }));
  const blank = lin(s.w('single') + 0.4, s.w('country'), t);
  if (blank > 0) form(ctx, flatOn(S, rect(-0.9, -3.42, 9.8 * blank, 0.17)), P.cream);
  // you, at the rim, with the bill in your hand
  const [mx, my] = S.p(MINE.x, MINE.y);
  const high = Math.max(1.9 * S.k * Math.max(0.5, S.up + 0.18), 74);
  longShadow(ctx, mx, my, high, -1.5, 0.42, '#1e1020', 0.6);
  personF(ctx, mx, my, high, { t, back: 1, arms: 'none', nod: -0.5 + 0.35 * settle(s.w('find'), s.w('trillions'), t), l: 0.95, r: 0.35, shade: 0.7 });
  const at = { x: mx + 0.33 * high, y: my - 0.52 * high + 2 * Math.sin(t * 1.3), w: 0.36 * high, rot: 0.1 };
  clipboard(ctx, at.x, at.y, at.w, { rot: at.rot, heads: [0, 1, 0], headTexts: ['', '', ''], pen: false, t, shadow: 0, den: 1.5, rows: at.w > 150 ? [{ col: 'all', at: 1, text: 'COMES IN:', size: 150, bold: true }] : [] });
  const [ux, uy] = [at.w / 1000, at.w / 1000];
  placed(ctx, at.x, at.y, 1, at.rot, (c) => { form(c, rect(-400 * ux, 20 * uy, 780 * ux, 12 * uy), INK); });
  sleeveArm(ctx, [[mx + 0.13 * high, my - 0.77 * high], [mx + 0.2 * high, my - 0.6 * high], [at.x - 0.13 * high, at.y + 0.12 * high]], high, WHO.you.look, { lit: 0.4 });
  sleeveArm(ctx, [[mx - 0.13 * high, my - 0.77 * high], [mx - 0.2 * high, my - 0.6 * high], [mx - 0.17 * high, my - 0.42 * high]], high, WHO.you.look, { lit: 1 });
}
