// The careful watch over the people (4.15, 4.16) and the morning when all of them came (4.17).
import { art, blob, form, halo, lin, mix, orb, orbIn, osc, personF, personS, rgba, sh, type } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp, TONE, WHO } from './signs.mjs';
import { tick } from './s3b_parts.mjs';
import { COLD, filmed, ground, INK, inside, longShadow, masked, pool, rect, settle, track } from './s4_parts.mjs';

// ── 4.15, 4.16 · the telescope ──
const LENS = { x: 640, y: 480, r: 330 };
const ring12 = (x, y, r) => Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * 2 * Math.PI - Math.PI / 2; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
const duskArt = () => ground('dusk behind the telescope', (x, y) => 0.06 + 0.5 * pool(1700, 640, 760, 1.5)(x, y) + (y > 800 ? 0.12 : 0), [[0, COLD.ink], [0.3, '#1b2c4a'], [0.65, '#48617f'], [1, '#aebfca']], { w: 2300, h: 1300, seed: 415 });
const nightRoom = () => art('129e lens room', 700, 700, (c) => { // what the lens shows: warm, and very well looked after
  form(c, rect(0, 0, 700, 700), '#2c2450', orb(300, 250, 460, '#a4672f', 0.95), sh(0, 720, 0, 500, '#140f33', 0.9));
  form(c, rect(0, 492, 700, 220), '#4b3040', sh(0, 480, 0, 600, '#c98d48', 0.75));
  form(c, [[270, 40], [430, 40], [430, 210], [270, 210]], '#3f5a92', orb(350, 120, 120, '#c9dcf4', 0.8));
  form(c, rect(345, 40, 9, 170), '#5a3a34');
  form(c, rect(270, 120, 160, 8), '#5a3a34');
}, 1.5);
const bedArt = (c) => { // 260 × 170, foot of the bed towards us
  form(c, (q) => q.roundRect(10, 10, 240, 90, 16), '#7a4a34', sh(10, 0, 120, 90, '#e0a562', 0.8));
  form(c, (q) => q.roundRect(20, 66, 220, 86, 18), '#6b79b4', sh(20, 60, 100, 130, '#dfe4ff', 0.9), sh(250, 160, 150, 90, '#2b2f66', 0.8));
  form(c, (q) => q.roundRect(66, 50, 128, 40, 18), '#efe6d2');
};
const SLEEPERS = [[150, 480, WHO.grandma], [350, 520, WHO.neighbour], [556, 476, WHO.grandpa]];
const lensView = (c, t, s) => {
  c.drawImage(nightRoom(), 0, 0, 700, 700);
  const up = s.w('get up') - 0.15;
  const right = s.w('spend it right');
  SLEEPERS.forEach(([x, y, who], i) => {
    const { look, hair } = who;
    const stand = settle(up + 0.12 * i, up + 0.6 + 0.12 * i, t);
    stamp(c, 'lens bed', 260, 170, bedArt, x - 130, y - 130, 1, 2);
    const carries = i === 1 ? settle(right - 0.4, right + 0.1, t) : 0;
    personF(c, x + 6 * osc(t, 1, i), y + 26 + 62 * stand, 300, { t: t + i, look, hair, sit: 1 - stand, nod: mix(-0.6, 0.35, stand), turn: 0.4 - 0.4 * i, l: 0.9, r: 0.3, shade: 0.6, arms: carries ? 'carry' : 'down', hold: carries, load: carries ? (q, lx, y0) => { const ly = y0 + 160 * (1 - carries); q.globalAlpha *= lin(0, 0.6, carries); form(q, rect(lx - 100, ly - 120, 200, 240), '#c79a5e', sh(lx - 120, 0, lx, 0, '#ffe3a8', 0.8)); form(q, (g) => blob(g, [[lx - 40, ly - 120], [lx - 70, ly - 230], [lx - 20, ly - 250], [lx + 10, ly - 120]]), '#d8a04a', sh(lx - 80, 0, lx, 0, '#ffe9b0', 0.8)); } : null });
  });
};
const tubeArt = () => art('129e telescope', 1500, 1000, (c) => { // origin −100 / −50 of the picture
  c.translate(-100, 50);
  const cone = (x0, y0, r0, x1, y1, r1, base, lit, dark) => form(c, [[x0, y0 - r0], [x1, y1 - r1], [x1, y1 + r1], [x0, y0 + r0]], base, sh(0, y0 - r0 - 10, 60, y0 - r0 * 0.1, lit, 0.95), sh(0, y0 + r0 + 20, 0, y0 + r0 * 0.05, dark, 0.95));
  cone(1130, 512, 96, 1530, 530, 70, '#8b6a35', '#ffe5a4', '#25182c');
  for (const [x, r] of [[1136, 106], [1524, 82]]) form(c, (q) => q.roundRect(x - 16, 513 + (x > 1300 ? 16 : 0) - r, 34, 2 * r, 12), TONE.brass[0], sh(0, 400, 0, 500, TONE.brass[1], 0.95), sh(0, 640, 0, 540, TONE.brass[2], 0.95));
  cone(LENS.x, LENS.y, LENS.r + 8, 1130, 508, 176, '#33476b', '#b9cbe0', '#070d1c');
  for (const u of [0.32, 0.86]) { const [x, y, r] = [mix(LENS.x, 1130, u), mix(LENS.y, 508, u), mix(LENS.r + 8, 176, u) + 6]; form(c, (q) => { q.ellipse(x, y, r * 0.16, r, 0, -Math.PI / 2, Math.PI / 2); q.ellipse(x - 24, y, r * 0.16, r, 0, Math.PI / 2, -Math.PI / 2, true); }, TONE.brass[0], sh(0, y - r, 0, y, TONE.brass[1], 0.9), sh(0, y + r, 0, y, TONE.brass[2], 0.95)); }
}, 1);
const legs = (ctx) => { for (const [x, foot, w] of [[1010, 1180, 30], [880, 660, 24], [945, 940, 26]]) form(ctx, [[930 - w / 2 + (x - 945) * 0.3, 650], [930 + w / 2 + (x - 945) * 0.3, 650], [foot + w / 2, 1120], [foot - w / 2, 1120]], '#4d5f80', sh(foot + (930 - foot) / 2 - 30, 0, foot + (930 - foot) / 2 + 10, 0, COLD.fog, 0.6)); };
/** The hole that nobody looks at: broken boards behind you */
const holeArt = () => art('129e hole behind', 1100, 420, (c) => {
  form(c, [[0, 150], [1100, 96], [1100, 420], [0, 420]], '#7a5a34', sh(0, 90, 0, 260, '#e0ac56', 0.9), sh(0, 420, 0, 250, '#1d1530', 0.9));
  for (let i = 0; i < 14; i++) form(c, [[i * 84, 150 - i * 4], [i * 84 + 4, 150 - i * 4], [i * 104 - 118, 420], [i * 104 - 126, 420]], rgba('#22152c', 0.7));
  const v = chances(416, 40);
  const rim = Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 2 * Math.PI; const r = 1 + 0.16 * (v[i] - 0.5); return [560 + 380 * r * Math.cos(a), 236 + 78 * r * Math.sin(a)]; });
  form(c, rim, '#060a16', sh(0, 160, 0, 230, '#5b3a22', 0.7));
}, 1);
const tag = (ctx, t, x, y, wide, text, at, done, seed) => {
  const drop = settle(at - 0.55, at + 0.1, t);
  if (drop <= 0) return;
  const swing = 0.05 * Math.sin(t * 1.7 + seed) + 0.22 * Math.exp(-Math.max(0, t - at) * 2.4) * Math.cos(5.5 * (t - at));
  placed(ctx, x, y, 1, swing, (c) => {
    c.save();
    c.beginPath();
    c.rect(-600, 0, 1200, 900);
    c.clip();
    c.translate(0, -260 * (1 - drop));
    c.strokeStyle = '#c9b48a';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(0, -40);
    c.lineTo(0, 74);
    c.stroke();
    form(c, [[-wide / 2 + 34, 58], [wide / 2 - 34, 58], [wide / 2, 92], [wide / 2, 196], [-wide / 2, 196], [-wide / 2, 92]], TONE.paper[0], sh(-wide / 2, 40, 0, 130, TONE.paper[1], 0.9), sh(wide / 2, 210, 0, 140, TONE.paper[2], 0.7));
    form(c, (q) => q.arc(0, 78, 9, 0, 7), COLD.deep);
    type(c, text, -wide / 2 + 34, 166, { size: 66, color: INK });
    tick(c, wide / 2 - 100, 104, 70, lin(done, done + 0.3, t), '#2a5a86');
    c.restore();
  });
};
export const scopeShot = filmed(track((s) => [[s.a - 0.7, LENS.x, LENS.y, 1.72], [s.a + 0.35, LENS.x + 20, LENS.y + 6, 1.66], [s.w('about') + 0.45, 960, 512, 1.05], [s.b + 0.7, 1060, 524, 1.1, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(duskArt(), -150, -100);
  form(ctx, rect(-150, 830, 2300, 400), '#1c2a45', sh(1900, 810, 1500, 1000, '#7f94ab', 0.7));
  ctx.drawImage(holeArt(), 1180, 700, 1100, 420);
  longShadow(ctx, 1660, 960, 520, -1.5, 0.14, '#060a18', 0.55);
  legs(ctx);
  personS(ctx, 1690, 960, 560, { t, flip: true, bow: 0.2 + 0.012 * Math.sin(t * 2), arms: 'pull', nod: -0.05, l: 0.95, r: 0.2, shade: 0.7 });
  ctx.drawImage(tubeArt(), 100, -50, 1500, 1000);
  const { x, y, r } = LENS;
  form(ctx, (q) => q.arc(x, y, r + 30, 0, 7), TONE.brass[0], sh(x - 260, y - 330, x, y, TONE.brass[1], 0.95), sh(x + 280, y + 330, x, y, TONE.brass[2], 0.95));
  form(ctx, (q) => q.arc(x, y, r + 6, 0, 7), '#120d26');
  masked(ctx, (q) => q.arc(x, y, r, 0, 7), (c) => {
    c.save();
    c.translate(x - 350 - 8 * Math.sin(t * 0.8), y - 350);
    lensView(c, t, s);
    c.restore();
    form(c, (q) => q.arc(x, y, r, 0, 7), null, orbIn(x, y, r + 14, '#0a1030', 0.85));
    c.save();
    c.globalAlpha *= 0.34;
    form(c, (q) => { q.arc(x, y, r - 26, Math.PI * 1.08, Math.PI * 1.55); q.arc(x + 46, y + 54, r - 14, Math.PI * 1.5, Math.PI * 1.12, true); q.closePath(); }, '#eaf4ff');
    c.restore();
  });
  tag(ctx, t, 960, 610, 330, 'GET UP?', s.w('get up') - 0.1, s.w('get up') + 0.3, 0);
  tag(ctx, t, 1362, 556, 556, 'SPEND IT RIGHT?', s.w('spend it right') - 0.25, s.w('spend it right') + 0.5, 2);
}, [900, 480, 1500, 0.35]);
export const lensOutline = scopeShot.on(ring12(LENS.x, LENS.y, LENS.r));

// ── 4.17 · the day they would all have come in ──
const morningArt = () => ground('cold morning', (x, y) => 0.1 + 0.85 * pool(620, 470, 520, 2.2)(x, y) * (y < 640 ? 1 : 0.75), [[0, COLD.deep], [0.3, '#3f587c'], [0.62, '#8fa5bd'], [1, '#e6ebea']], { w: 2300, h: 1200, seed: 417 });
const chimneys = () => art('129e chimneys', 2300, 520, (c) => {
  const v = chances(418, 30);
  for (let i = 0; i < 15; i++) form(c, rect(i * 160 - 20, 330 - 150 * v[i], 170, 400), '#5d7593', sh(i * 160 + 200, 0, i * 160 + 40, 0, '#3a4f70', 0.7));
  for (const x of [340, 1290, 1420]) form(c, [[x, 60], [x + 46, 60], [x + 60, 520], [x - 14, 520]], '#4c6384', sh(x - 20, 0, x + 40, 0, '#c4d0d8', 0.7));
}, 1);
const lunchbox = (c, x, y) => {
  form(c, (q) => q.roundRect(x - 118, y + 6, 236, 130, 20), '#4f6f94', sh(x - 130, y, x, y + 90, COLD.white, 0.9), sh(x + 130, y + 150, x, y + 70, COLD.ink, 0.8));
  form(c, rect(x - 118, y + 52, 236, 9), rgba(COLD.ink, 0.6));
  c.strokeStyle = '#a9bccf';
  c.lineWidth = 15;
  c.beginPath();
  c.arc(x, y + 8, 42, Math.PI, 0);
  c.stroke();
};
/** Every one of them is painted once for each step between a hanging and a lifted head: more than fifty people at once would take a second per picture */
const waiting = (ctx, x, y, h, who, nod, lit, { steps = 5, den = 1, sway = 0 } = {}) => {
  const step = Math.round(((nod + 0.4) / 0.65) * steps);
  const n = ((who % 12) * 7) % 24;
  placed(ctx, x, y, h / 600, sway, (q) => stamp(q, `waiting ${n} ${step / steps} ${lit}`, 420, 680, (c) => personF(c, 210, 660, 600, { ...crowd(n), t: n, arms: 'carry', load: lunchbox, loadW: 250, nod: mix(-0.4, 0.25, step / steps), turn: 0.25 * Math.sin(n * 2), l: lit ? 0.95 : 0.35, r: lit ? 0.25 : 0.9, shade: 0.75 }), -210, -660, 1, den));
};
const WORKERS = (() => { const v = chances(419, 120); const list = []; for (let row = 0; row < 5; row++) for (let i = 0; i < 9 + row; i++) list.push({ row, x: -120 + (i + 0.5 * (row % 2) + 0.3 * (v[list.length] - 0.5)) * (2320 / (8.4 + row)), who: list.length * 5 + row, off: v[list.length + 60] }); return list.sort((a, b) => b.row - a.row); })();
export const GATE = { bars: [120, 402, 690, 985, 1287, 1596, 1912], wide: 46 };
const barArt = (c) => form(c, (q) => q.roundRect(0, 0, 60, 1400, 8), '#101a30', sh(-6, 0, 24, 0, '#7d93b2', 0.75), sh(66, 0, 34, 0, '#04070f', 0.9));
const chainLink = (ctx, x, y, turn, narrow) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.scale(narrow ? 0.32 : 1, 1); for (const [colour, wide, dy] of [['#060a14', 26, 5], ['#6d83a3', 18, 0], ['#c5d3e0', 5, -5]]) { ctx.strokeStyle = colour; ctx.lineWidth = wide; ctx.beginPath(); ctx.ellipse(0, dy, 40, 25, 0, 0, 7); ctx.stroke(); } ctx.restore(); };
export const gateShot = filmed(track((s) => [[s.a - 0.7, 900, 560, 1.16], [s.w('single') + 0.1, 960, 566, 1.12, (u) => u], [s.b + 0.8, 1030, 586, 1.22, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(morningArt(), -190, -60);
  ctx.drawImage(chimneys(), -190, 60);
  form(ctx, rect(-190, 560, 2300, 700), '#7288a4', sh(500, 540, 700, 1000, '#dfe6e8', 0.8), sh(0, 1200, 0, 850, COLD.deep, 0.8));
  halo(ctx, 610, 470, 420, '#fff3d8', 0.55);
  const [wake, come] = [s.w('single') - 0.15, s.w('come in') - 0.12];
  const { at: [eye], z } = gateShot.cam(t, s);
  for (const { row, x, who, off } of WORKERS) {
    if (Math.abs(x - eye) > 960 / z + 260) continue;
    const near = 1 - row / 5;
    const h = 330 + 420 * near ** 1.4;
    const step = settle(come + 0.18 * off, come + 0.6 + 0.18 * off, t);
    const y = 690 + 330 * near ** 1.5 + 26 * near * step;
    const { look, hair } = crowd(who);
    longShadow(ctx, x, y, h, 0.26 + (x - 610) / 2600, 0.24, '#26395a', 0.4);
    const nod = mix(-0.4, 0.25, settle(wake + 0.3 * off, wake + 0.5 + 0.3 * off, t));
    waiting(ctx, x + 6 * osc(t, 1, who), y, h * (1 + 0.035 * step + 0.006 * Math.sin(t * 2.2 + off * 9)), who + 3 * (row === 0), nod, x > 610, row ? {} : { steps: 9, den: 1.5, sway: 0.008 * Math.sin(t * 1.3 + off * 20) + 0.02 * Math.sin(Math.PI * step) * (off - 0.5) });
  }
  // the gate is between them and us, and it stays shut
  const rattle = 5 * Math.exp(-Math.max(0, t - come - 0.55) * 5) * Math.sin(48 * (t - come - 0.55)) * (t > come + 0.55 ? 1 : 0);
  if (!gateShot.gone) for (const x of GATE.bars) stamp(ctx, 'gate bar', 60, 1400, barArt, x - GATE.wide / 2 + rattle, -120, GATE.wide / 60, 1);
  for (const y of [150, 840]) form(ctx, rect(-190, y + rattle * 0.4, 2300, 40), '#101a30', sh(0, y - 6, 0, y + 24, '#7d93b2', 0.7));
  for (let i = 0; i < 9; i++) chainLink(ctx, 860 + i * 34 + rattle, 520 + 58 * Math.sin((i / 8) * Math.PI) + 3 * Math.sin(t * 2 + i), 0.5 * Math.cos((i / 8) * Math.PI) + (i % 2 ? 0.1 : -0.1), i % 2);
  placed(ctx, 996 + rattle, 582, 1, 0.04 * Math.sin(t * 2) + 0.01 * rattle, (c) => {
    c.strokeStyle = '#8fa5bf'; c.lineWidth = 20; c.beginPath(); c.arc(0, 52, 34, Math.PI, 0); c.stroke();
    form(c, (q) => q.roundRect(-64, 48, 128, 112, 14), '#8f7440', sh(-70, 40, 20, 120, '#f2d592', 0.85), sh(70, 170, 0, 90, '#2b1d26', 0.85));
    form(c, (q) => { q.arc(0, 92, 13, 0, 7); q.rect(-6, 96, 12, 34); }, '#140f22');
  });
}, [700, 520, 1500, 0.6]);
export const barsOnScreen = gateShot.on(GATE.bars.flatMap((x) => rect(x - GATE.wide / 2, -120, GATE.wide, 1400)));
