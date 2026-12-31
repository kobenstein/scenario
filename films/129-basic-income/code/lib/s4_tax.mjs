// What a tax on huge fortunes fills (4.22, 4.23), three bills with an empty line, and a thimble (4.24, 4.25).
import { art, blob, bk, dress, form, halo, lin, mix, mixHex, orb, osc, P, rgba, ring, sh, type, words } from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { aiFigure, between, chances, jagged, pillar, placed, stamp, TONE } from './signs.mjs';
import { along } from './s3b_parts.mjs';
import { carried, COLD, filmed, fraction, ground, handOver, INK, inside, masked, nightfall, pool, rect, settle, track } from './s4_parts.mjs';
import { drawSign, signOutline, signShot } from './s4_rain.mjs';

// ── 4.22, 4.23 · the shaft ──
const HOLE = { l: 640, r: 1290, top: 214, foot: 866 };
const QUARTER = HOLE.foot - (HOLE.foot - HOLE.top) / 4;
const NICHES = [{ who: 'gemini', x: 505, y: 466, dir: 1 }, { who: 'claude', x: 505, y: 742, dir: 1 }, { who: 'chatgpt', x: 1425, y: 560, dir: -1 }];
const wallOf = (side, seed) => jagged([side < 0 ? HOLE.l : HOLE.r, 180], [side < 0 ? HOLE.l - 18 : HOLE.r + 22, 1000], 15, seed, 26);
const FLOOR = [[HOLE.l - 30, HOLE.foot - 30], [HOLE.l + 60, HOLE.foot + 4], [900, HOLE.foot - 8], [HOLE.r - 90, HOLE.foot + 6], [HOLE.r + 40, HOLE.foot - 26]]; // the bottom of the shaft
const earthArt = () => art('129e shaft', 2300, 1300, (c) => { // origin −190 / −110
  c.translate(190, 110);
  c.drawImage(ground('dusk over the shaft', (x, y) => 0.12 + 0.6 * pool(1500, 260, 600, 2)(x, y), [[0, COLD.deep], [0.4, '#40597c'], [1, '#aebdc8']], { w: 2300, h: 420, seed: 422 }), -190, -110);
  form(c, rect(HOLE.l - 60, 180, HOLE.r - HOLE.l + 120, 1100), '#131f3c', sh(0, 150, 0, 420, '#3c5376', 0.8), sh(0, 1000, 0, 760, '#070c1a', 0.9));
  for (const [x, foot, h] of [[760, 890, 250], [1160, 890, 330]]) pillar(c, x, foot, 74, h, { kind: 'checks', haze: 0.6 }); // the stumps of what carried it
  const v = chances(423, 200);
  for (const side of [-1, 1]) {
    const wall = wallOf(side, side < 0 ? 5 : 8);
    const far = side < 0 ? -190 : 2110;
    form(c, [[far, 180], ...wall, [far, 1000]], '#2b2c50', sh(side < 0 ? HOLE.l + 20 : HOLE.r - 20, 0, side < 0 ? HOLE.l - 150 : HOLE.r + 170, 0, '#66709a', 0.75), sh(0, 1050, 0, 560, '#0d1026', 0.9));
    inside(c, [[far, 180], ...wall, [far, 1000]], (q) => {
      for (let i = 0; i < 5; i++) form(q, (g) => { const y = 300 + i * 140; g.moveTo(-200, y); for (let x = -200; x <= 2120; x += 80) g.lineTo(x, y + 16 * Math.sin(x * 0.009 + i * 2)); for (let x = 2120; x >= -200; x -= 80) g.lineTo(x, y + 26 + 16 * Math.sin(x * 0.009 + i * 2 + 0.3)); }, rgba(i % 2 ? '#4a4a76' : '#1a1b3a', 0.55));
      for (let i = 0; i < 40; i++) form(q, (g) => g.ellipse(v[i] * 2300 - 190, 250 + 760 * v[i + 50], 10 + 26 * v[i + 100], 7 + 15 * v[i + 100], v[i + 150] * 3, 0, 7), i % 3 ? '#3c3d66' : '#171936');
    });
    if (side > 0) form(c, [...FLOOR, [2110, HOLE.foot - 26], [2110, 1300], [-190, 1300], [-190, HOLE.foot - 30]], '#20213f', sh(0, HOLE.foot - 20, 0, HOLE.foot + 90, '#4a4d78', 0.6));
    const [from, to] = side < 0 ? [-190, HOLE.l + 34] : [HOLE.r - 46, 2110];
    form(c, [[from, 178], [to, 178], ...jagged([to, 180], [to - side * 6, 222], 12, 3, 5), [from, 222]], TONE.plank[0], sh(0, 170, 0, 206, TONE.plank[1], 0.95), sh(0, 230, 0, 204, TONE.plank[2], 0.9));
    for (let x = from + 40; x < to; x += 118) form(c, rect(x, 180, 4, 42), rgba('#4a2a1e', 0.6));
  }
  for (const { x, y, dir } of NICHES) { // three small caves, lit from inside
    form(c, (q) => { q.moveTo(x - 130, y); q.lineTo(x - 130, y - 150); q.quadraticCurveTo(x - 120, y - 236, x, y - 240); q.quadraticCurveTo(x + 120, y - 236, x + 130, y - 150); q.lineTo(x + 130, y); q.closePath(); }, '#0e2a48', orb(x + dir * 60, y - 60, 230, '#3f86a8', 0.75));
    form(c, rect(x - 146 + (dir > 0 ? 0 : -20), y - 4, 312, 20), '#6b4a33', sh(0, y - 10, 0, y + 12, '#d8a86a', 0.8));
  }
}, 1);
const levelAt = (t, s) => { const full = lin(s.w('math') - 0.1, s.w('quarter') + 0.1, t); return HOLE.foot + 6 - (HOLE.foot + 6 - QUARTER) * (1 - (1 - full) ** 1.5) + 34 * settle(s.w('hard') + 0.1, s.w('throw'), t); };
const BUCKET = [[-150, -150], [150, -150], [112, 150], [-112, 150]];
const bucketPose = (t, s) => { const tip = settle(s.w('done') - 0.1, s.w('done') + 0.55, t) - settle(s.w('quarter') - 0.1, s.w('missing') + 0.4, t); return { x: 1140, y: 20 + 26 * tip + 6 * osc(t, 1) - 420 * settle(s.w('missing') + 0.2, s.w('best') + 0.5, t), rot: -1.62 * tip + 0.03 * Math.sin(t * 1.6) }; };
const bucket = (ctx, { x, y, rot }) => placed(ctx, x, y, 1, rot, (c) => {
  c.strokeStyle = '#9fb2c8';
  c.lineWidth = 9;
  c.beginPath();
  c.arc(0, -150, 150, Math.PI, 0);
  c.stroke();
  form(c, (q) => q.ellipse(0, -150, 150, 26, 0, 0, 7), P.g2, orb(-30, -156, 150, P.g0, 0.9));
  form(c, (q) => { q.moveTo(-150, -150); q.lineTo(-112, 150); q.quadraticCurveTo(0, 176, 112, 150); q.lineTo(150, -150); q.quadraticCurveTo(0, -112, -150, -150); }, '#7388a6', sh(-160, 0, 0, 0, '#e4ecf2', 0.9), sh(160, 0, 20, 0, '#22314e', 0.85));
  for (const yy of [-96, 96]) form(c, (q) => { const w = yy < 0 ? 144 : 118; q.moveTo(-w, yy); q.quadraticCurveTo(0, yy + 34, w, yy); q.lineTo(w - 2, yy + 14); q.quadraticCurveTo(0, yy + 48, -w + 2, yy + 14); }, '#4d6283');
});
const gold = (ctx, t, y) => { // the filled part of the shaft
  if (y > HOLE.foot + 4) return;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(HOLE.l - 40, 180);
  ctx.lineTo(HOLE.r + 50, 180);
  FLOOR.toReversed().forEach((point) => ctx.lineTo(...point));
  ctx.clip();
  const surface = Array.from({ length: 23 }, (_, i) => [HOLE.l - 30 + i * 32, y + 5 * Math.sin(i * 0.9 + t * 3.1) + 3 * Math.sin(i * 1.7 - t * 4)]);
  form(ctx, [...surface, [HOLE.r + 40, HOLE.foot + 40], [HOLE.l - 40, HOLE.foot + 40]], P.g3, sh(0, y - 10, 0, y + 60, P.g0, 0.95), sh(0, HOLE.foot + 60, 0, y + 60, P.g4, 0.8));
  ctx.restore();
  halo(ctx, (HOLE.l + HOLE.r) / 2, y, 520, P.amber, 0.42 * lin(HOLE.foot + 4, HOLE.foot - 60, y));
};
export const shaftShot = filmed(track((s) => [[s.a - 0.7, 1010, 348, 1.2], [s.w('done') + 0.5, 990, 340, 1.16, (u) => u], [s.w('covers'), 965, 560, 1.08], [s.w('best') + 0.1, 960, 556, 1.04, (u) => u], [s.w('collect') + 0.2, 900, 600, 1.16], [s.w('court'), 940, 545, 1.0], [s.b + 0.7, 970, 552, 1.04, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(earthArt(), -190, -110);
  const y = levelAt(t, s);
  const pose = bucketPose(t, s);
  // the stream out of the bucket
  const [open, stop] = [s.w('done') + 0.3, s.w('quarter') + 0.1];
  const [head, tail] = [lin(open, open + 0.42, t) ** 1.6, lin(stop, stop + 0.4, t) ** 1.6];
  if (head > 0 && tail < 1) {
    const [x0, y0] = [986, 178];
    const wide = 58 * lin(open, open + 0.5, t) * (1 - 0.6 * lin(stop - 0.6, stop, t));
    const point = (u) => [x0 - 70 * Math.sin(Math.min(1, u * 2.4) * Math.PI / 2), mix(y0, Math.min(y, HOLE.foot - 10) + 8, u)];
    const [a, b] = [tail, head];
    const line = Array.from({ length: 25 }, (_, i) => { const u = mix(a, b, i / 24); const [px, py] = point(u); const w = wide * (0.55 + 0.45 * u) * (1 + 0.1 * Math.sin(u * 22 - t * 16)); return [px, py, w]; });
    form(ctx, [...line.map(([px, py, w]) => [px - w / 2, py]), ...line.toReversed().map(([px, py, w]) => [px + w / 2, py])], P.g2, sh(860, 0, 930, 0, P.g0, 0.95), sh(1010, 0, 940, 0, P.g4, 0.6));
  }
  masked(ctx, [[HOLE.l - 40, 190], [HOLE.r + 40, 190], ...wallOf(1, 8), ...wallOf(-1, 5).toReversed()], (c) => { gold(c, t, y); if (head >= 1 && tail < 1) for (let i = 0; i < 6; i++) { const u = (t * 2.2 + i / 6) % 1; form(c, (q) => q.arc(916 + (i - 2.5) * 44 * u, y - 60 * u + 110 * u * u, 9 * (1 - u), 0, 7), P.g0); } });
  // the mark
  const mark = lin(s.w('maybe') - 0.1, s.w('quarter') + 0.15, t);
  if (mark > 0) { form(ctx, rect(mix(HOLE.r + 20, HOLE.l - 10, mark), QUARTER - 4, (HOLE.r - HOLE.l + 30) * mark, 8), P.cream); form(ctx, rect(HOLE.r + 10, QUARTER - 4, 250, 8), rgba(P.cream, mark)); }
  words(ctx, t, [{ w: 'ABOUT', t: s.w('maybe') - 0.05 }], 1344, QUARTER + 84, { size: 92 });
  const four = lin(s.w('quarter') - 0.1, s.w('quarter') + 0.25, t);
  if (four > 0) { ctx.save(); ctx.globalAlpha *= four; fraction(ctx, '1', '4', 1620, QUARTER + 86, 112, P.g0); ctx.restore(); }
  words(ctx, t, [{ w: 'AT', t: s.w('at best') - 0.05 }, { w: 'BEST', t: s.w('best') - 0.05 }], 1344, QUARTER + 148, { size: 52, font: 'sans', weight: 700, sp: 6 });
  // three of them measure it, each from its own place
  NICHES.forEach(({ who, x, y: foot, dir }, i) => {
    const at = s.w(['three', 'math', 'yearly'][i]);
    const come = settle(at - 0.75, at - 0.1, t);
    const tape = lin(at - 0.1, at + 0.7, t) ** 1.4;
    const no = settle(s.w('best') - 0.1, s.w('best') + 0.2, t);
    const px = x + dir * mix(-190, 62, come);
    inside(ctx, (q) => { q.rect(dir > 0 ? x - 130 : x - 400, foot - 300, 530, 306); }, (c) => aiFigure(c, px, foot, 204, { who, t: t + i, ph: come * 1.1, amp: Math.sin(Math.PI * come), flip: dir < 0, arms: come > 0.9 ? 'hold' : 'down', raise: 0.35 + 0.1 * no, turn: 0.7 * dir * (1 - no) + 0.5 * no * Math.sin(t * 7 + i), nod: -0.5 * (1 - no), talk: no * (i === 1 ? 0.8 : 0.4), glow: 0.8 }));
    if (tape > 0) { // a measuring tape with a weight, down to the gold
      const [hx, hy] = [px + dir * 62, foot - 86];
      const [ex, ey] = [Math.max(HOLE.l + 34 + i * 26, Math.min(HOLE.r - 44, hx + dir * 60)), mix(hy, y - 6, tape)];
      ctx.strokeStyle = P.c1;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.quadraticCurveTo(ex, hy - 8, ex, Math.max(hy, ey - 20));
      ctx.lineTo(ex, ey);
      ctx.stroke();
      for (let q = hy + 30; q < ey - 14; q += 26) form(ctx, rect(ex, q, 11 * dir, 3), P.c1);
      form(ctx, (q) => blob(q, [[ex, ey - 26], [ex + 13, ey], [ex, ey + 14], [ex - 13, ey]]), '#cfeef6', sh(ex - 14, 0, ex + 6, 0, '#ffffff', 0.8));
    }
  });
  // some of it runs away through the cracks
  const leak = lin(s.w('hard') - 0.1, s.w('collect') + 0.7, t);
  if (leak > 0) for (const [side, y0, length, drop, seed] of [[-1, 776, 460, 14, 3], [-1, 800, 250, 0, 6]]) {
    const start = side < 0 ? HOLE.l + 6 : HOLE.r - 6;
    const run = jagged([start, y0], [start + side * length, y0 + drop], 22, seed, 12).slice(0, Math.max(2, Math.ceil(12 * leak)));
    form(ctx, [...run.map(([px, py], i) => [px, py - 13 * (1 - i / 13)]), ...run.toReversed().map(([px, py], i) => [px, py + 13 * (i / run.length)])], P.g2, sh(0, y0 - 14, 0, y0 + 20, P.g0, 0.8));
  }
  words(ctx, t, [{ w: 'HARD', t: s.w('hard') - 0.05 }, { w: 'TO', t: s.w('hard to') + 0.2 }, { w: 'COLLECT', t: s.w('collect') - 0.05 }], 600, 856, { size: 46, font: 'sans', weight: 700, sp: 2, align: 'right' });
  if (!shaftShot.gone) bucket(ctx, pose);
  // a court closes the lid
  const slam = s.w('court') - 0.06;
  const shut = t < slam ? 0.12 * settle(s.w('And', 1) || slam - 0.6, slam - 0.1, t) : 0.12 + 0.88 * bk(lin(slam, slam + 0.34, t), 1.1);
  if (t > slam - 0.8) {
    const come = settle(slam - 0.8, slam - 0.2, t);
    placed(ctx, HOLE.l - 60, 176 + 5 * ring(t - slam - 0.2, 8, 6) - 560 * (1 - come), 1, -1.45 * (1 - shut), (c) => {
      form(c, (q) => q.roundRect(-16, -116, 906, 118, 12), '#36476c', sh(0, -126, 0, -50, '#a9bbd4', 0.85), sh(0, 10, 0, -56, '#0d1530', 0.85));
      form(c, (q) => q.arc(0, -56, 22, 0, 7), '#8fa2bd', sh(-20, -80, 4, -56, '#ffffff', 0.7));
      type(c, 'A COURT MIGHT THROW IT OUT', 48, -42, { size: 43, font: 'sans', weight: 700, sp: 0.5, color: P.cream });
      placed(c, 872, -58, 1, 0.1, (q) => { // the seal
        for (const dx of [-26, 14]) form(q, [[dx, 40], [dx + 34, 40], [dx + 40, 150], [dx + 18, 132], [dx - 2, 150]], '#4b64a6', sh(0, 30, 0, 110, '#a9bbea', 0.6));
        form(q, Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 2 * Math.PI; const r = 74 + (i % 2 ? 6 : 0); return [r * Math.cos(a), r * Math.sin(a)]; }), '#243a7c', sh(-80, -80, 10, 10, '#8ea9e0', 0.9), sh(80, 90, 10, 10, '#0c1536', 0.8));
        q.strokeStyle = '#c9d6f0'; q.lineWidth = 5; q.beginPath(); q.arc(0, 0, 54, 0, 7); q.stroke();
        q.lineWidth = 6; q.beginPath(); q.moveTo(0, -34); q.lineTo(0, 32); q.moveTo(-34, -22); q.lineTo(34, -22); q.moveTo(-18, 34); q.lineTo(18, 34); q.stroke(); // scales
        for (const side of [-1, 1]) form(q, (g) => { g.arc(side * 32, 0, 15, 0, Math.PI); g.closePath(); }, '#c9d6f0');
      });
    });
  }
}, [960, 520, 1350, 0.4]);
const bucketOutline = shaftShot.on((t, s) => { const { x, y, rot } = bucketPose(t, s); return BUCKET.map(([px, py]) => [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)]); });
/** The cardboard sign comes along and turns into the bucket */
export const signToBucket = (next, s) => handOver((flags) => along({ dir: [0, 1], lead: 0.5, dur: 1.2, flags, carry(ctx, u, share, t) {
  const to = bucketOutline(t, next.s);
  const from = signOutline(t, s);
  ctx.save();
  ctx.globalAlpha *= carried(u);
  form(ctx, between(from, to, share), mixHex('#a98458', '#7388a6', share), sh(500, 0, 1100, 300, mixHex('#ecd0a2', '#e4ecf2', share), 0.7), sh(1500, 0, 1000, 0, mixHex('#4f3a3a', '#22314e', share), 0.7));
  drawSign(ctx, t, s, share);
  inside(ctx, between(from, to, share), (c) => nightfall(c, 1060, 480, 1450, 0.42 * (1 - share))); // as dark as it was in its picture
  ctx.restore();
} }), [[shaftShot, 'gone'], [signShot, 'gone']]);
/** The seal on the lid, for the way out */
export const sealOutline = shaftShot.on(Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 2 * Math.PI - Math.PI / 2; return [HOLE.l - 60 + 872 + 70 * Math.cos(a), 118 + 70 * Math.sin(a)]; }));

// ── 4.24, 4.25 · three bills and a thimble ──
const deskRoom = () => ground('room of the three bills', (x, y) => 0.08 + 0.55 * pool(900, 420, 620, 1.7)(x, y) + 0.5 * pool(2300, 330, 420, 1.2)(x, y), [[0, COLD.ink], [0.35, '#22395a'], [0.7, '#56718f'], [1, '#b4c4cf']], { w: 3400, h: 1200, seed: 424 });
const planArt = (c, x, top) => {
  const y = top + 84; // the plan each of them holds, in units of its body
  form(c, rect(x - 235, y - 330, 470, 560), '#d9d2c0', sh(x - 260, y - 340, x + 60, y, '#fffaf0', 0.85), sh(x + 260, y + 240, x + 60, y, '#8d8296', 0.7));
  type(c, 'MY PLAN', x, y - 238, { size: 74, align: 'center', color: INK });
  for (const [i, long] of [330, 250, 300].entries()) form(c, rect(x - 190, y - 190 + i * 52, long, 13), '#8f94ad');
  type(c, 'WEALTH TAX', x - 194, y + 48, { size: 56, font: 'sans', weight: 700, color: INK });
  for (let i = 0; i < 8; i++) form(c, rect(x - 194 + i * 50, y + 118, 32, 8), '#5a6fa8'); // the line for it stays empty
};
/** None of them put it in: the pen goes through WEALTH TAX */
const crossedOut = (c, x, top, u) => {
  if (u <= 0) return;
  c.save();
  c.strokeStyle = '#2f55c4'; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 208, top + 118); c.lineTo(x - 208 + 416 * u, top + 118 - 14 * u); c.stroke();
  c.restore();
};
const THIMBLE = { x: 2330, y: 540, w: 210, h: 250 };
const thimbleSide = (() => { const { x, y, w, h } = THIMBLE; const r = w * 0.42; return [[x + w / 2, y - h], [x + r, y - r], ...Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [x + r * Math.cos(a), y - r + r * Math.sin(a)]; }), [x - w / 2, y - h]]; })();
const RIM = THIMBLE.y - THIMBLE.h;
const spoolArt = (c) => { // 330 × 430, says how small it all is
  form(c, (q) => q.roundRect(40, 50, 250, 330, 10), '#3c5a94', sh(30, 0, 150, 0, '#b8cbf2', 0.9), sh(300, 0, 160, 0, '#141f49', 0.9));
  for (let i = 0; i < 19; i++) form(c, rect(40, 58 + i * 17, 250, 4), rgba('#141f49', 0.45));
  for (const y of [8, 366]) form(c, (q) => q.roundRect(6, y, 318, 46, 12), '#a47a4c', sh(0, 0, 150, 0, '#f0d2a0', 0.9), sh(330, 0, 180, 0, '#4a3030', 0.85));
};
/** The thimble as it is painted, 420 × 500 in a sheet with 50 px at the sides and 60 above */
const SHEET = { w: 420, h: 500, left: 50, top: 60 };
const thimbleArt = () => art('129e thimble', 520, 580, (c) => {
  c.translate(260, SHEET.top + SHEET.h);
  const { w, h } = SHEET;
  const r = w * 0.42;
  const side = [[w / 2, -h], [r, -r], ...Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [r * Math.cos(a), -r + r * Math.sin(a)]; }), [-w / 2, -h]];
  form(c, side, '#8497b2', sh(-w * 0.5, 0, -w * 0.06, 0, '#f2f7fb', 0.95), sh(w * 0.5, 0, w * 0.02, 0, '#25324f', 0.95));
  inside(c, side, (q) => { for (let row = 0; row < 12; row++) { const py = -h + 134 + row * 34; const deep = Math.max(0, py + r) / r; const half = w * mix(0.485, 0.42, Math.min(1, row / 6)) * Math.sqrt(Math.max(0, 1 - deep ** 2)); for (let i = -9; i <= 9; i++) { const a = ((i + (row % 2) / 2) / 9) * (Math.PI / 2); const [px, squash] = [half * Math.sin(a), Math.cos(a) * 0.85 + 0.15]; form(q, (g) => g.ellipse(px, py + 10 * Math.cos(a), 11 * squash, 11, 0, 0, 7), rgba('#33456a', 0.85)); form(q, (g) => g.ellipse(px, py + 10 * Math.cos(a) + 11, 8 * squash, 2.6, 0, 0, 7), rgba('#eef5fa', 0.7)); } } });
  form(c, (q) => { q.moveTo(-w / 2 - 12, -h); q.quadraticCurveTo(0, -h + 74, w / 2 + 12, -h); q.lineTo(w / 2 + 7, -h + 44); q.quadraticCurveTo(0, -h + 118, -w / 2 - 7, -h + 44); q.closePath(); }, '#a9bacd', sh(-w / 2, 0, 0, 0, '#ffffff', 0.9), sh(w / 2, 0, 40, 0, '#3a4a6a', 0.9));
  form(c, (q) => q.ellipse(0, -h, w / 2 + 12, 38, 0, 0, 7), '#c9d6e2', sh(0, -h - 40, 0, -h, '#ffffff', 0.8));
  form(c, (q) => q.ellipse(0, -h + 3, w / 2 - 8, 29, 0, 0, 7), '#18233e', sh(w / 2, 0, 60, 0, '#6f86a6', 0.7));
}, 1);
const dropArt = () => art('129e drop in the thimble', 420, 60, (c) => form(c, (q) => q.ellipse(210, 30, SHEET.w / 2 - 10, 26, 0, 0, 7), P.g2, sh(30, 0, 250, 0, P.g0, 0.9)), 1);
/** Between thumb and forefinger of a hand as large as the thimble is small */
const HAND = (() => {
  const [size, look] = [1120, { pose: mixPose(POSE.pinch3, POSE.mug, 0.72), yaw: 90, roll: 40, pitch: 2, look: dress('slate', 'tan'), l: 0.75, r: 0.35 }];
  const { thumb, index } = handAt(0, 0, size, look);
  return { size, look, x: THIMBLE.x - (thumb[0] + index[0]) / 2, y: THIMBLE.y - 0.5 * THIMBLE.h - (thumb[1] + index[1]) / 2 };
})();
const handArt = (only) => art(`129e thimble hand ${only}`, 1100, 1200, (c) => { c.translate(550, 700); hand(c, 0, 0, HAND.size, { ...HAND.look, only }); }, 1);
const heldAt = (t, s) => { const [stocks, less] = [s.w('stocks'), s.w('less')]; return [5 * Math.sin(t * 1.1), 90 * (1 - settle(stocks - 0.5, stocks + 0.25, t)) + 6 * Math.sin(t * 1.7) + 16 * Math.max(0, ring(t - less - 0.02, 1.8, 5))]; };
const drawHand = (ctx, only) => ctx.drawImage(handArt(only), HAND.x - 550, HAND.y - 700, 1100, 1200);
export const billsShot = filmed(track((s) => [[s.a - 0.7, 830, 500, 1.12], [s.w('plan') - 0.1, 800, 506, 1.08, (u) => u], [s.w('stocks') + 0.1, 2080, 440, 1.0], [s.b + 0.8, 2140, 440, 1.07, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(deskRoom(), -300, -112);
  const none = s.w('none');
  ['claude', 'chatgpt', 'gemini'].forEach((who, i) => {
    const x = 330 + i * 480;
    const no = settle(none + 0.12 * i - 0.1, none + 0.12 * i + 0.15, t) * (1 - settle(s.w('plan') + 0.3, s.w('plan') + 0.7, t));
    halo(ctx, x, 260, 260, '#4f9ab8', 0.35);
    aiFigure(ctx, x, 1006 + 6 * Math.sin(t * 1.6 + i), 880, { who, t: t + i, arms: 'carry', loadW: 470, load: (c, px, top) => { planArt(c, px, top); crossedOut(c, px, top, lin(none + 0.12 * i, none + 0.12 * i + 0.28, t)); }, turn: no * 0.7 * Math.sin((t - none) * 9 + i) + 0.4 * settle(s.w('stocks') - 0.7, s.w('stocks'), t), talk: no, l: 0.7, r: 0.5, shade: 0.7 });
  });
  form(ctx, rect(-300, 742, 3400, 600), '#33435f', sh(0, 736, 0, 850, '#9db0c4', 0.75), sh(0, 1150, 0, 860, COLD.ink, 0.9));
  form(ctx, rect(-300, 736, 3400, 10), '#c5d2dc');
  form(ctx, (q) => q.ellipse(2900, 800, 150, 16, 0, 0, 7), rgba(COLD.ink, 0.55));
  stamp(ctx, 'thread spool', 330, 430, spoolArt, 2800, 606, 0.47, 1);
  halo(ctx, THIMBLE.x, RIM, 280, P.amber, (0.25 + 0.3 * lin(s.w('less') - 0.1, s.w('less') + 0.2, t)) * (1 - lin(s.b - 1.1, s.b - 0.55, t)));
  const [stocks, less] = [s.w('stocks'), s.w('less')];
  const [dx, dy] = heldAt(t, s);
  words(ctx, t, [{ w: 'TAX', t: s.w('tax on') }, { w: 'ON', t: s.w('tax on') + 0.15 }], 1530, 330, { size: 118 });
  words(ctx, t, [{ w: 'TRADING', t: s.w('trading') }], 1530, 450, { size: 118 });
  words(ctx, t, [{ w: 'STOCKS', t: stocks }], 1530, 570, { size: 118 });
  // one drop
  const fall = lin(less - 0.42, less + 0.02, t);
  const hang = lin(stocks + 0.1, less - 0.42, t);
  if (hang > 0 && fall < 1) { const r = 25 * hang; const y = mix(-40, 10, hang) + (RIM + dy - 6) * fall ** 2; form(ctx, (q) => { q.moveTo(THIMBLE.x, y - 2.4 * r); q.bezierCurveTo(THIMBLE.x + r * 0.5, y - r, THIMBLE.x + r, y - r * 0.5, THIMBLE.x + r, y); q.arc(THIMBLE.x, y, r, 0, Math.PI); q.bezierCurveTo(THIMBLE.x - r, y - r * 0.5, THIMBLE.x - r * 0.5, y - r, THIMBLE.x, y - 2.4 * r); }, P.g2, sh(THIMBLE.x - r, 0, THIMBLE.x + 4, 0, P.g0, 0.95)); }
  ctx.save();
  ctx.translate(dx, dy);
  drawHand(ctx, 'behind');
  const k = THIMBLE.w / SHEET.w;
  if (!billsShot.gone) ctx.drawImage(thimbleArt(), THIMBLE.x - 260 * k, THIMBLE.y - (SHEET.top + SHEET.h) * k, 520 * k, 580 * k);
  const full = settle(less, less + 0.35, t) * (billsShot.gone ? 0 : 1); // one drop, and it is full
  if (full > 0) ctx.drawImage(dropArt(), THIMBLE.x - 210 * k * full, RIM + 2 + 3 * (1 - full) - 30 * k * full, 420 * k * full, 60 * k * full);
  drawHand(ctx, 'before');
  ctx.restore();
  const splash = lin(less + 0.02, less + 0.5, t);
  if (splash > 0 && splash < 1) for (let i = 0; i < 5; i++) form(ctx, (q) => q.arc(THIMBLE.x + (i - 2) * 44 * splash, RIM - 90 * Math.sin(Math.PI * splash) - 8 * (i % 2), 7 * (1 - splash), 0, 7), P.g1);
}, (t, s) => [960, 430, 1400, 0.45]);
export const thimbleOutline = billsShot.on((t, s) => { const [dx, dy] = heldAt(t, s); return thimbleSide.map(([x, y]) => [x + dx, y + dy]); });
/** The thumb that lies over the thimble, where it is on the screen */
export const overThimble = (ctx, t, s) => {
  const { at, z } = billsShot.cam(t, s);
  ctx.translate(960, 540);
  ctx.scale(z, z);
  ctx.translate(-at[0], -at[1]);
  ctx.translate(...heldAt(t, s));
  drawHand(ctx, 'before');
};
/** The thimble on its way: outline on the screen, dimples 0..1 = how much of its own surface still shows */
export const drawThimble = (ctx, outline, dimples) => {
  const [xs, ys] = [0, 1].map((axis) => outline.map((point) => point[axis]));
  const [l, r, a, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  form(ctx, outline, '#8497b2', sh(l, 0, mix(l, r, 0.45), 0, '#f2f7fb', 0.95), sh(r, 0, mix(l, r, 0.55), 0, '#25324f', 0.9));
  if (dimples <= 0) return;
  const [kx, ky] = [(r - l) / SHEET.w, (b - a) / SHEET.h];
  ctx.save();
  ctx.globalAlpha *= dimples;
  ctx.drawImage(thimbleArt(), l - SHEET.left * kx, a - SHEET.top * ky, 520 * kx, 580 * ky);
  ctx.drawImage(dropArt(), (l + r) / 2 - 210 * kx, a - 26 * ky, 420 * kx, 60 * ky); // the drop is still in it
  ctx.restore();
};
