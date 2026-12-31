// A new line in the bill (5.11), a pipe out of the machine (5.12, 5.13), and who sits at its upper end (5.14, 5.15).
import { art, blob, form, halo, handShape, limb, lin, mix, osc, P, personF, plate, rgba, ring, sh, words } from '../../../../bausatz/index.mjs';
import { aiFigure, clipboard, clipPoint, machine, placed, pot, potLevel, stamp, TONE, WHO } from './signs.mjs';
import { elbowOf, filmed, gripArm, ground, INK, inside, pool, rect, settle, track } from './s4_parts.mjs';
import { NIGHT } from './s5a_search.mjs';

const brass = (ctx, x0, x1, y, r, more = []) => form(ctx, rect(x0, y - r, x1 - x0, 2 * r), '#a06d2c', sh(0, y - r - 6, 0, y - r * 0.1, '#ffe3a0', 0.95), sh(0, y + r + 8, 0, y + r * 0.1, '#3a2030', 0.9), ...more);
const flange = (ctx, x, y, r, wide = 34) => form(ctx, (q) => q.roundRect(x - wide / 2, y - r, wide, 2 * r, 9), '#b98236', sh(0, y - r - 6, 0, y - r * 0.2, '#fff0c4', 0.95), sh(0, y + r + 6, 0, y + r * 0.2, '#33182a', 0.9));

// ── 5.11 · the line is opened ──
const workshop = () => ground('workshop of the new plan', (x, y) => 0.07 + 0.42 * pool(1180, 430, 640, 1.4)(x, y) + 0.32 * pool(300, 420, 420, 1)(x, y), [[0, NIGHT.ink], [0.35, '#13234a'], [0.7, '#3a5f8c'], [1, '#93b7cc']], { w: 2300, h: 1300, seed: 511 });
const BILL = { x: 1290, y: 640, w: 900, rot: 0.045 };
const LINE = 5; // the row of COMES IN that is opened
export const billShot = filmed(track((s) => [[s.a - 0.7, 1200, 560, 1.3], [s.w('rebuilt') + 0.1, 1130, 560, 1.12, (u) => u], [s.w('get it') + 0.2, 850, 540, 1.0], [s.b + 0.7, 780, 530, 1.05, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(workshop(), -190, -110);
  const [open, pull, plug] = [s.w('rebuilt') - 0.05, s.w('went to') - 0.1, s.w('get it') + 0.1];
  const cut = settle(open - 0.25, open + 0.35, t);
  clipboard(ctx, BILL.x, BILL.y, BILL.w, { rot: BILL.rot, heads: [1, 0, 0], headTexts: ['COMES IN', '', ''], pen: false, t, den: 1.5, rows: [{ col: 'all', at: 1, text: 'PEOPLE WHO WORK', size: 50 }, { col: 'all', at: 2.2, text: 'SHOPS', size: 50 }] });
  const [lx, ly] = clipPoint(BILL, 92, 420 + LINE * 74 - 40);
  const [rx] = clipPoint(BILL, 908, 420 + LINE * 74 - 40);
  const wide = rx - lx;
  // a flap of paper lifts, under it a brass socket
  placed(ctx, lx, ly, 1, BILL.rot, (c) => {
    form(c, rect(0, 0, wide, 170 * cut), '#1b1636', sh(0, -6, 0, 60, '#070513', 0.8));
    inside(c, rect(0, 0, wide, 170 * cut), (q) => { brass(q, -20, wide * 0.4, 85, 52); flange(q, wide * 0.4, 85, 66); for (let i = 0; i < 9; i++) form(q, rect(wide * 0.46 + i * 44, 80, 28, 9), rgba(P.cream, 0.5)); });
    const lift = cut;
    form(c, [[0, 0], [wide, 0], [wide + 20 * lift, -120 * lift + 170 * (1 - lift)], [20 * lift, -120 * lift + 170 * (1 - lift)]], '#efe6cf', sh(0, -130 * lift, 0, 10, '#fffaf0', 0.8), sh(0, 20, 0, -30, '#94889c', 0.8 * lift));
    if (cut < 0.98) for (let i = 0; i < 14; i++) form(c, rect(i * (wide / 14) + 6, 160 * (1 - cut), 30, 6), rgba(INK, 0.6 * (1 - cut)));
  });
  // the machine, and the pipe that comes out of it
  const from = 420;
  const reach = lin(pull, plug, t) ** 1.6;
  const py = ly + 85 + 2;
  machine(ctx, 210, 430, 250, { t, glow: 0.8, den: 1.5 });
  const end = mix(from, lx + 60, reach);
  if (reach > 0) {
    form(ctx, (q) => { q.moveTo(190, 560); q.lineTo(300, 560); q.quadraticCurveTo(300, py - 46, 400, py - 46); q.lineTo(400, py + 46); q.quadraticCurveTo(200, py + 46, 190, 560); q.closePath(); }, '#a06d2c', sh(180, 0, 270, 0, '#ffe3a0', 0.85), sh(420, py + 60, 330, py - 10, '#3a2030', 0.8));
    flange(ctx, 245, 566, 26, 150);
    brass(ctx, 392, end, py, 46);
    for (let x = 520; x < end - 40; x += 210) flange(ctx, x, py, 58);
    flange(ctx, end, py, 62, 40);
    const gold = lin(plug - 0.05, plug + 0.5, t);
    if (gold > 0) for (let i = 0; i < 8; i++) { const u = (t * 0.9 + i / 8) % 1; const x = mix(430, end, u); if (u < gold) halo(ctx, x, py, 70, P.g1, 0.6); }
    halo(ctx, end, py, 240, P.amber, 0.7 * Math.exp(-3 * Math.max(0, t - plug)) * (t > plug - 0.02 ? 1 : 0));
  }
  // Claude pulls it over
  const at = lx - 220 + 120 * settle(pull, plug, t);
  const walk = settle(pull - 0.5, pull, t) * (1 - settle(pull, plug, t));
  aiFigure(ctx, at - 260 * walk, 1090, 600, { who: 'claude', t, arms: 'hold', raise: mix(0.62, 0.35, settle(pull, plug, t)), turn: 0.6, flip: walk > 0.5, ph: walk * 1.2, amp: Math.sin(Math.PI * walk) * 0.8, talk: 0.2, glow: 0.8 });
}, (t, s) => [900, 470, 1450, 0.42]);
export const pipeOutline = billShot.on((t, s) => { const [, ly] = clipPoint(BILL, 92, 420 + LINE * 74 - 40); return rect(440, ly + 87 - 44, 380, 88); });

// ── 5.12, 5.13 · in its own words ──
const hallArt = () => ground('hall of the pipe', (x, y) => 0.06 + 0.3 * pool(900, 120, 520, 2)(x, y) + 0.34 * pool(1660, 800, 460, 1)(x, y), [[0, NIGHT.ink], [0.35, '#122148'], [0.7, '#35588a'], [1, '#8fb3c8']], { w: 2400, h: 1300, seed: 512 });
const ribsArt = () => art('129e hall ribs', 2400, 1300, (c) => { // origin −240 / −110: iron columns and the floor
  for (let i = 0; i < 7; i++) { const x = 60 + i * 370; form(c, rect(x, 0, 46, 1180), '#1a2c55', sh(x - 8, 0, x + 22, 0, '#6d90bd', 0.6), sh(0, 1200, 0, 700, NIGHT.ink, 0.6)); for (const y of [120, 820]) form(c, (q) => q.roundRect(x - 12, y, 70, 30, 6), '#22376a', sh(0, y - 6, 0, y + 20, '#86a8d0', 0.6)); }
  form(c, rect(0, 1160, 2400, 160), '#14234a', sh(1900, 1150, 1800, 1250, '#7d8fb0', 0.55));
}, 1);
const PIPE = { y: 430, r: 212, end: 1560 };
const PLATE = [-52, PIPE.y - 194, 1590, 280];
const QUOTE = [['“If', 'a', 'machine', 'took', 'over', 'your', 'work,'], ['its', 'owner', 'pays', 'a', 'large', 'part', 'of', 'what'], ['it', 'earns', 'into', 'the', 'common', 'pot.”']];
const pipeArt = () => art('129e quote pipe', 2000, 1000, (c) => { // origin −240 / 150
  c.translate(240, -150);
  const { y, r, end } = PIPE;
  form(c, (q) => { q.moveTo(end - 10, y - r); q.quadraticCurveTo(end + 190, y - r, end + 190, y + 90); q.lineTo(end + 190, y + 250); q.lineTo(end + 20, y + 250); q.lineTo(end + 20, y + r - 30); q.quadraticCurveTo(end + 20, y + r, end - 10, y + r); q.closePath(); }, '#8a5c28', sh(end + 60, y - r - 20, end + 40, y, '#ffe3a0', 0.9), sh(end + 210, 0, end + 120, 0, '#2b1628', 0.85));
  brass(c, -240, end, y, r);
  for (const x of [-150, end]) flange(c, x, y, r + 22, 50);
  form(c, (q) => q.roundRect(end - 6, y + 236, 222, 40, 10), '#b98236', sh(0, y + 230, 0, y + 262, '#fff0c4', 0.9), sh(end + 220, 0, end + 120, 0, '#33182a', 0.8));
  // the engraved plate and, under it, a window on what flows
  form(c, (q) => q.roundRect(PLATE[0] - 12, PLATE[1] - 9, PLATE[2] + 24, PLATE[3] + 18, 18), '#7a4c24', sh(0, y - 210, 0, y + 20, '#fff0c4', 0.8));
  form(c, (q) => q.roundRect(...PLATE, 12), '#1c2b66', sh(-80, y - 200, 500, y + 60, '#3d5bb0', 0.7), sh(0, y + 110, 0, y - 20, '#0c1238', 0.7));
}, 1);
const shutterArt = () => art('129e plate shutter', 1540, 300, (c) => { // a brass blind over the plate, slides away under the flange
  brass(c, 0, 1540, 150, 170);
  for (let x = 28; x < 1540; x += 56) form(c, rect(x, 0, 5, 300), rgba('#4a2a1e', 0.5));
  form(c, (q) => q.roundRect(20, 120, 26, 60, 12), '#5d3a26', sh(18, 0, 34, 0, '#ffe3a0', 0.8));
}, 1);
const CROWD = [330, 610, 890, 1170, 1430];
export const quoteShot = filmed(track((s) => [[s.a - 0.7, 830, 560, 1.16], [s.w('own words') + 0.4, 950, 540, 1.01], [s.w('common pot'), 960, 540, 1.02, (u) => u], [s.w('more work') + 0.2, 985, 520, 0.97], [s.b + 0.7, 975, 526, 0.99, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -240, -110);
  ctx.drawImage(ribsArt(), -240, -110);
  const more = lin(s.w('The more') - 0.1, s.w('goes in') + 0.2, t);
  // every machine that comes has its own short pipe down into the big one
  const seats = CROWD.map((x, i) => (i === 0 ? 1 : settle(s.w('The more') + 0.33 * i - 0.3, s.w('The more') + 0.33 * i + 0.15, t)));
  CROWD.forEach((x, i) => {
    if (seats[i] <= 0) return;
    const y = mix(-190, 92, seats[i]) + 5 * osc(t, 1, i);
    form(ctx, rect(x - 28, y + 40, 56, 96), '#a06d2c', sh(x - 32, 0, x, 0, '#ffe3a0', 0.9), sh(x + 34, 0, x + 4, 0, '#33182a', 0.8));
    ctx.save();
    ctx.globalAlpha *= lin(0.55, 0.95, seats[i]);
    flange(ctx, x, PIPE.y - PIPE.r - 4, 15, 100);
    ctx.restore();
    machine(ctx, x, y, 74, { t: t + i, glow: 0.7, den: 1.5 });
  });
  const share = lin(s.w('pays a') - 0.1, s.w('large') + 0.4, t);
  const level = 0.1 + 0.32 * lin(s.w('large') + 0.3, s.w('The more'), t) + 0.42 * more;
  const POT = { x: 1664, y: 1010, w: 420 };
  pot(ctx, POT.x, POT.y, POT.w, { cut: true, level, label: null, t, den: 1.5 });
  const top = potLevel(POT.y, POT.w, level);
  if (share > 0) { // the share that falls into the pot
    const wide = (46 + 62 * more) * lin(0.4, 0.8, share);
    const from = PIPE.y + 262;
    const to = mix(from, top + 4, lin(0.55, 1, share));
    if (wide > 0) form(ctx, Array.from({ length: 24 }, (_, i) => { const side = i < 12 ? -1 : 1; const u = (i < 12 ? i : 23 - i) / 11; return [POT.x + side * (wide / 2) * (1 - 0.18 * u + 0.05 * Math.sin(u * 14 - t * 15)), mix(from, to, u)]; }), P.g2, sh(POT.x - wide / 2, 0, POT.x + 6, 0, P.g0, 0.95));
  }
  halo(ctx, POT.x, top, 300, P.amber, 0.3 + 0.4 * more);
  ctx.drawImage(pipeArt(), -240, 150, 2000, 1000);
  // the window in the pipe: gold runs through it
  const slot = [-40, PIPE.y + 104, PIPE.end - 40, 84];
  form(ctx, (q) => q.roundRect(...slot, 36), '#241229');
  inside(ctx, (q) => q.roundRect(...slot, 36), (c) => {
    const run = lin(s.w('owner pays') - 0.2, s.w('large') + 0.1, t);
    const high = mix(34, 78, more);
    const front = mix(-60, PIPE.end, run);
    if (run > 0) form(c, [...Array.from({ length: 41 }, (_, i) => { const x = mix(-60, front, i / 40); return [x, slot[1] + 84 - high + 3 * Math.sin(x * 0.03 - t * 11) + 2 * Math.sin(x * 0.011 - t * 7)]; }), [front, slot[1] + 92], [-60, slot[1] + 92]], P.g2, sh(0, slot[1] + 84 - high - 4, 0, slot[1] + 72, P.g0, 0.9));
    for (let i = 0; i < 12; i++) { const x = ((t * 420 + i * 137) % 1640) - 60; if (x < front - 40) form(c, rect(x, slot[1] + 90 - high * 0.6, 70, 6), rgba(P.g0, 0.85)); }
  });
  const gleam = lin(s.w('own words') - 0.1, s.w('took over'), t); // a light wanders over the enamel
  if (gleam > 0 && gleam < 1) inside(ctx, (q) => q.roundRect(...PLATE, 12), (c) => { const gx = mix(-420, 1600, gleam); const light = c.createLinearGradient(gx, 0, gx + 380, 90); for (const [at, a] of [[0, 0], [0.5, 0.3], [1, 0]]) light.addColorStop(at, rgba('#a9c4ff', a)); c.fillStyle = light; c.fillRect(...PLATE); });
  // the quote, word for word, on a plate that opens for it
  const shut = 1 - settle(s.w('own words') - 0.55, s.w('own words') + 0.4, t);
  if (shut > 0) inside(ctx, (q) => q.roundRect(...PLATE, 12), (c) => c.drawImage(shutterArt(), PLATE[0] - 4 + 1600 * (1 - shut), PLATE[1] - 10, 1600, 300));
  aiFigureHead(ctx, t, s);
  QUOTE.forEach((line, row) => words(ctx, t, line.map((w, i) => ({ w, t: wordTime(s, row, i) })), 120, PIPE.y - 104 + row * 82, { size: 96, gap: 0.2 }));
}, (t, s) => [930, 470, 1450, 0.34]);
const spokenAt = ['If a machine', 'a machine took', 'machine took', 'took over', 'over your', 'your work its', 'work its', 'its owner', 'owner pays', 'pays a', 'a large', 'large part', 'part of', 'of what', 'what it', 'it earns', 'earns into', 'into the', 'the common', 'common pot', 'pot'];
const wordTime = (s, row, i) => { const n = [0, 7, 15][row] + i; return s.w(spokenAt[n]); };
const aiFigureHead = (ctx, t, s) => { // whose words they are, there from the first one
  const come = settle(s.a - 0.5, s.w('own words'), t);
  aiFigure(ctx, mix(-160, 210, come), 1052, 392, { who: 'claude', t, talk: lin(s.w('If a machine') - 0.1, s.w('If a machine') + 0.2, t) * (1 - lin(s.w('common pot') + 0.4, s.w('common pot') + 0.8, t)), arms: 'reach', raise: 0.4, turn: 0.4, ph: come * 1.3, amp: Math.sin(Math.PI * come), glow: 0.8 });
  words(ctx, t, [{ w: 'CLAUDE', t: s.w('own words') - 0.1 }], 330, 850, { size: 46, font: 'sans', weight: 700, sp: 6 });
};

// ── 5.14, 5.15 · the owner ──
const ownerRoom = () => art('129e room of the owner', 2300, 1300, (c) => { // origin −190 / −110
  c.drawImage(plate(2300, 1300, (x, y) => 0.06 + 0.5 * pool(1180, 420, 560, 1.3)(x, y), [[0, '#0a0c20'], [0.35, '#1c2348'], [0.7, '#5a5f86'], [1, '#d8b27c']], { grain: 0.26, seed: 514 }), 0, 0);
  form(c, rect(560, 60, 1160, 760), '#16315c', sh(560, 40, 1300, 700, '#4f86a4', 0.75), sh(0, 830, 0, 560, '#0a1530', 0.8));
  c.save();
  c.beginPath(); c.rect(560, 60, 1160, 760); c.clip();
  for (let i = 0; i < 14; i++) { const x = 600 + i * 84; form(c, rect(x, 560 + 30 * Math.sin(i * 2), 58, 300), '#0f2448', sh(x - 6, 0, x + 30, 0, '#6fb6b4', 0.45)); for (let k = 0; k < 3; k++) form(c, rect(x + 12, 590 + k * 60, 14, 22), (i + k) % 3 ? '#1f3c66' : '#f0c878'); }
  c.restore();
  for (const x of [560, 940, 1326, 1700]) form(c, rect(x - 10, 60, 22, 760), '#262a52', sh(x - 14, 0, x + 6, 0, '#a9a4c4', 0.7));
  form(c, rect(540, 40, 1200, 26), '#262a52', sh(0, 36, 0, 60, '#a9a4c4', 0.7));
  form(c, rect(520, 812, 1240, 30), '#3a3358', sh(0, 806, 0, 834, '#e8c49a', 0.8));
  form(c, rect(0, 1040, 2300, 300), '#1f1c3e', sh(1200, 1030, 1160, 1160, '#a0826e', 0.6));
}, 1);
const chairBack = (c) => { // high leather back, 760 × 1000, origin 380 / 960
  c.translate(380, 960);
  form(c, (q) => blob(q, [[-270, -130, 1], [-300, -420], [-262, -780], [-150, -900], [0, -924], [150, -900], [262, -780], [300, -420], [270, -130, 1]]), '#3b2c50', sh(-320, -900, -40, -500, '#b58f8e', 0.75), sh(330, 0, 60, -300, '#100a22', 0.85));
  for (const [x, y] of [[-120, -700], [0, -720], [120, -700], [-130, -520], [0, -530], [130, -520], [-130, -330], [0, -335], [130, -330]]) { form(c, (q) => q.arc(x, y, 13, 0, 7), '#1c1230', sh(x - 14, y - 14, x + 2, y, '#8d6f86', 0.7)); }
};
const chairFront = (c) => {
  c.translate(380, 960);
  form(c, (q) => blob(q, [[-270, -130, 1], [-300, -420], [-262, -780], [-150, -900], [0, -924], [150, -900], [262, -780], [300, -420], [270, -130, 1]]), '#4b3862', sh(-320, -900, -40, -500, '#caa09a', 0.8), sh(330, 0, 60, -300, '#160e2a', 0.85));
  form(c, (q) => blob(q, [[-214, -180, 1], [-232, -430], [-200, -740], [0, -846], [200, -740], [232, -430], [214, -180, 1]]), '#5a4474', sh(-240, -800, 0, -500, '#d8b2a4', 0.6), sh(240, 0, 40, -300, '#1d1434', 0.7));
};
const SEAT = { x: 1120, y: 1090 };
const DESK = { x: 540, y: 764, w: 1400 };
const deskArt = () => art('129e desk of the owner', 1500, 520, (c) => { // origin DESK.x − 20 / DESK.y − 20
  c.translate(20 - DESK.x, 20 - DESK.y);
  const { x, y, w } = DESK;
  form(c, rect(x + 22, y + 40, w - 44, 480), '#4a2f36', sh(x, 0, x + 500, 0, '#a9765c', 0.55), sh(0, y + 40, 0, y + 110, '#1c1024', 0.8), sh(0, y + 520, 0, y + 200, '#1c1024', 0.7));
  for (let i = 0; i < 4; i++) form(c, (q) => q.roundRect(x + 60 + i * 330, y + 96, 290, 360, 10), rgba('#24141f', 0.45));
  form(c, [[x + 34, y - 14], [x + w - 34, y - 14], [x + w, y + 26], [x, y + 26]], '#8a5a44', sh(x + 200, y - 20, x + 700, y + 40, '#ffd9a4', 0.75), sh(x + w, 0, x + 1000, 0, '#3a2030', 0.7));
  form(c, rect(x, y + 26, w, 16), '#5c3a35', sh(0, y + 22, 0, y + 36, '#e0a878', 0.7));
}, 1);
const sampleArt = (c) => { // what the firm makes: a small shower door on a stand, 200 × 260
  form(c, (q) => q.roundRect(14, 226, 172, 22, 8), '#2a2348', sh(0, 222, 0, 240, '#c9c4e0', 0.8));
  form(c, (q) => q.roundRect(30, 10, 140, 218, 8), '#8fa2bd', sh(24, 0, 80, 0, '#ffffff', 0.9), sh(176, 0, 120, 0, '#2b3a5a', 0.7));
  form(c, rect(42, 22, 116, 194), '#5d93a8', sh(30, 10, 120, 180, '#d8f4f6', 0.85));
  for (let i = 0; i < 11; i++) form(c, rect(46 + i * 10.4, 22, 4, 194), rgba(i % 2 ? '#e8fbfc' : '#2f6076', 0.4));
  form(c, (q) => q.roundRect(138, 104, 9, 44, 4), TONE.brass[0], sh(136, 0, 143, 0, TONE.brass[1], 0.9));
  for (const y of [40, 180]) form(c, rect(24, y, 16, 24), TONE.brass[0], sh(22, 0, 34, 0, TONE.brass[1], 0.9));
};
const turnTime = (s) => [s.w('So let') - 0.35, s.w('make it you') + 0.42];
const spinAt = (t, s) => { const [from, to] = turnTime(s); return Math.PI * (settle(from, to, t) + 0.014 * ring(t - to, 1.8, 3.2)); };
const backLine = [[-270, -130, 1], [-300, -420], [-262, -780], [-150, -900], [0, -924], [150, -900], [262, -780], [300, -420], [270, -130, 1]];
export const ownerShot = filmed(track((s) => [[s.a - 0.7, 1010, 600, 1.0], [s.w('like it') - 0.2, 1060, 560, 1.08, (u) => u], [s.w('make it you') + 0.4, 1110, 520, 1.16], [s.b + 0.7, 1112, 506, 1.22, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(ownerRoom(), -190, -110);
  const angle = spinAt(t, s) + 0.05 * Math.sin(t * 1.2);
  const [face, side] = [Math.cos(angle), Math.sin(angle)];
  const { x, y } = SEAT;
  halo(ctx, x, 380, 620, '#e8b87a', 0.22);
  const wide = Math.max(0.03, Math.abs(face));
  const turned = (draw, dx = 0) => placed(ctx, x + dx, y - 60, 1, 0, (c) => { c.scale(wide, 1); draw(c); });
  const armrest = (dir) => { const [ax, ay] = [x + dir * 290 * face, y - 452 + 16 * dir * side]; form(ctx, (q) => q.roundRect(ax - 32 - 60 * Math.abs(side), ay, 64 + 120 * Math.abs(side), 40, 18), '#3b2c50', sh(0, ay - 6, 0, ay + 28, '#caa09a', 0.85)); form(ctx, rect(ax - 13, ay + 36, 26, 240), '#2a2348', sh(ax - 14, 0, ax + 6, 0, '#a9a4c4', 0.6)); };
  // how thick the chair is: the same outline again and again, from its far side to the near one
  const deep = 150 * side;
  const body = (near) => {
    for (let i = 5; i > 0; i--) turned((c) => form(c, (q) => blob(q, backLine), '#2a1d3e', sh(0, -960, 0, -500, '#8a6878', 0.6)), (near * deep * i) / 5);
    form(ctx, rect(x + Math.min(0, near * deep), y - 984, Math.abs(deep), 794), '#2a1d3e', sh(0, y - 1020, 0, y - 560, '#8a6878', 0.6));
  };
  if (face > 0) { // from behind: a high back and one hand that drums on the armrest
    armrest(-1);
    armrest(1);
    const [hx, hy] = [x + 318 * face, y - 470 + 16 * side];
    form(ctx, limb([[x + 150 * face, hy - 34], [hx - 30 * face, hy - 4]], [52, 38]), '#4a3a5c', sh(0, hy - 90, 0, hy - 10, '#a98f9c', 0.7));
    handShape(ctx, WHO.grandma.look, hx, hy, 0.12 + 0.12 * Math.max(0, Math.sin(t * 9)), 1, 1.05, -1);
    body(1);
    turned((c) => stamp(c, 'owner chair back', 760, 1000, chairBack, -380, -960, 1, 1.5));
  } else {
    body(-1);
    turned((c) => stamp(c, 'owner chair front', 760, 1000, chairFront, -380, -960, 1, 1.5));
    armrest(-1);
    armrest(1);
    turned((c) => personF(c, 0, 40, 1060, { t, sit: 1, arms: 'none', nod: 0.05 + 0.1 * osc(t, 1), l: 0.95, r: 0.45, shade: 0.65 }));
  }
  // the desk, and the pipe that ends at it: it takes its share before anything reaches the desk
  ctx.drawImage(deskArt(), DESK.x - 20, DESK.y - 20);
  stamp(ctx, 'shower door sample', 200, 260, sampleArt, 1490, DESK.y - 244, 1, 1.5);
  form(ctx, rect(-200, 846, 740, 84), '#a06d2c', sh(0, 838, 0, 884, '#ffe3a0', 0.95), sh(0, 940, 0, 890, '#33182a', 0.9));
  flange(ctx, 540, 888, 58, 40);
  form(ctx, rect(456, 770, 20, 80), TONE.steel[0], sh(454, 0, 470, 0, TONE.steel[1], 0.8));
  placed(ctx, 466, 742, 1, 0.5 * t, (c) => { form(c, (q) => { q.arc(0, 0, 54, 0, 7); q.arc(0, 0, 36, 7, 0, true); }, TONE.steel[0], sh(-60, -60, 0, 10, TONE.steel[1], 0.9)); for (let i = 0; i < 3; i++) { c.rotate((2 * Math.PI) / 3); form(c, rect(-6, 0, 12, 40), TONE.steel[0]); } });
  for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; halo(ctx, mix(500, -160, u), 888, 80, P.g1, 0.45); }
  // your hands come up from behind the desk and rest on it
  const rest = settle(turnTime(s)[1] - 0.25, turnTime(s)[1] + 0.35, t);
  if (face < 0) inside(ctx, rect(x - 400, 0, 800, DESK.y - 14 + 48 * rest), () => turned((c) => {
    for (const dir of [1, -1]) { const [from, palm] = [[dir * 104, -540], [dir * 40, mix(-150, -262, rest) + 2 * Math.sin(t * 1.6)]]; gripArm(c, [from, elbowOf(from, palm, 1060, dir), palm], 1060, WHO.you.look, { l: 0.8, r: 0.35, way: dir > 0 ? Math.PI * 0.97 : 0.03 * Math.PI, thumb: dir }); }
  }));
}, [1080, 470, 1350, 0.4]);
