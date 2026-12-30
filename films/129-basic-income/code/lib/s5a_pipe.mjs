// A new line in the bill (5.11), a pipe out of the machine (5.12, 5.13), and who sits at its upper end (5.14, 5.15).
import { art, blob, form, halo, limb, lin, mix, orb, osc, P, personF, plate, q4, rgba, ring, sh, words } from '../../../../bausatz/index.mjs';
import { aiFigure, clipboard, clipPoint, machine, placed, pot, potLevel, stamp, TONE, WHO } from './signs.mjs';
import { filmed, ground, INK, inside, pool, rect, settle, track } from './s4_parts.mjs';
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
const PIPE = { y: 430, r: 212, end: 1560 };
const QUOTE = [['“If', 'a', 'machine', 'took', 'over', 'your', 'work,'], ['its', 'owner', 'pays', 'a', 'large', 'part', 'of', 'what'], ['it', 'earns', 'into', 'the', 'common', 'pot.”']];
const pipeArt = () => art('129e quote pipe', 2000, 1000, (c) => { // origin −240 / 150
  c.translate(240, -150);
  const { y, r, end } = PIPE;
  form(c, (q) => { q.moveTo(end - 10, y - r); q.quadraticCurveTo(end + 190, y - r, end + 190, y + 90); q.lineTo(end + 190, y + 250); q.lineTo(end + 20, y + 250); q.lineTo(end + 20, y + r - 30); q.quadraticCurveTo(end + 20, y + r, end - 10, y + r); q.closePath(); }, '#8a5c28', sh(end + 60, y - r - 20, end + 40, y, '#ffe3a0', 0.9), sh(end + 210, 0, end + 120, 0, '#2b1628', 0.85));
  brass(c, -240, end, y, r);
  for (const x of [-150, end]) flange(c, x, y, r + 22, 50);
  form(c, (q) => q.roundRect(end - 6, y + 236, 222, 40, 10), '#b98236', sh(0, y + 230, 0, y + 262, '#fff0c4', 0.9), sh(end + 220, 0, end + 120, 0, '#33182a', 0.8));
  // the engraved plate and, under it, a window on what flows
  form(c, (q) => q.roundRect(-70, y - 176, end + 20, 268, 14), '#5d3a26', sh(0, y - 190, 0, y - 90, '#2a1626', 0.75));
  form(c, (q) => q.roundRect(-64, y - 170, end + 8, 256, 12), '#6e4527', sh(-80, 0, 700, 0, '#96642f', 0.5));
}, 1);
const CROWD = [330, 610, 890, 1170, 1430];
export const quoteShot = filmed(track((s) => [[s.a - 0.7, 800, 440, 1.22], [s.w('own words') + 0.4, 960, 510, 1.02], [s.w('common pot'), 985, 520, 1.03, (u) => u], [s.w('more work') + 0.2, 1000, 480, 0.97], [s.b + 0.7, 985, 490, 1.0, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -240, -110);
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
  const slot = [-40, PIPE.y + 118, PIPE.end - 40, 52];
  form(ctx, (q) => q.roundRect(...slot, 26), '#241229');
  inside(ctx, (q) => q.roundRect(...slot, 26), (c) => {
    const run = lin(s.w('owner pays') - 0.2, s.w('large') + 0.1, t);
    const high = mix(20, 48, more);
    const front = mix(-60, PIPE.end, run);
    if (run > 0) form(c, [...Array.from({ length: 41 }, (_, i) => { const x = mix(-60, front, i / 40); return [x, slot[1] + 52 - high + 3 * Math.sin(x * 0.03 - t * 11) + 2 * Math.sin(x * 0.011 - t * 7)]; }), [front, slot[1] + 60], [-60, slot[1] + 60]], P.g2, sh(0, slot[1] + 52 - high - 4, 0, slot[1] + 40, P.g0, 0.9));
    for (let i = 0; i < 12; i++) { const x = ((t * 420 + i * 137) % 1640) - 60; if (x < front - 40) form(c, rect(x, slot[1] + 58 - high * 0.6, 70, 5), rgba(P.g0, 0.85)); }
  });
  // the quote, word for word
  aiFigureHead(ctx, t, s);
  QUOTE.forEach((line, row) => words(ctx, t, line.map((w, i) => ({ w, t: wordTime(s, row, i) })), 120, PIPE.y - 90 + row * 82, { size: 100, gap: 0.2 }));
}, (t, s) => [930, 470, 1450, 0.34]);
const spokenAt = ['If a machine', 'a machine took', 'machine took', 'took over', 'over your', 'your work its', 'work its', 'its owner', 'owner pays', 'pays a', 'a large', 'large part', 'part of', 'of what', 'what it', 'it earns', 'earns into', 'into the', 'the common', 'common pot', 'pot'];
const wordTime = (s, row, i) => { const n = [0, 7, 15][row] + i; return s.w(spokenAt[n]); };
const aiFigureHead = (ctx, t, s) => { // whose words they are, there from the first one
  const come = settle(s.a - 0.5, s.w('own words'), t);
  aiFigure(ctx, mix(-160, 150, come), 1100, 420, { who: 'claude', t, talk: lin(s.w('If a machine') - 0.1, s.w('If a machine') + 0.2, t) * (1 - lin(s.w('common pot') + 0.4, s.w('common pot') + 0.8, t)), arms: 'reach', raise: 0.4, turn: 0.4, ph: come * 1.3, amp: Math.sin(Math.PI * come), glow: 0.8 });
  words(ctx, t, [{ w: 'CLAUDE', t: s.w('own words') - 0.1 }], 290, 800, { size: 46, font: 'sans', weight: 700, sp: 6 });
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
const spinAt = (t, s) => { const [so, you] = [s.w('So let') - 0.1, s.w('make it you') + 0.3]; return Math.PI * (q4(lin(so, you + 0.12, t)) + 0.012 * ring(t - you - 0.12, 2, 3.5)); };
export const ownerShot = filmed(track((s) => [[s.a - 0.7, 1010, 600, 1.0], [s.w('like it') - 0.2, 1060, 570, 1.1, (u) => u], [s.w('make it you') + 0.3, 1100, 520, 1.2], [s.b + 0.7, 1104, 486, 1.3, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(ownerRoom(), -190, -110);
  const angle = spinAt(t, s) + 0.05 * Math.sin(t * 1.2);
  const face = Math.cos(angle);
  const { x, y } = SEAT;
  // the pipe ends here: it takes its share before anything reaches the desk
  form(ctx, rect(-200, 846, 700, 84), '#a06d2c', sh(0, 838, 0, 884, '#ffe3a0', 0.95), sh(0, 940, 0, 890, '#33182a', 0.9));
  flange(ctx, 500, 888, 58, 40);
  form(ctx, (q) => { q.arc(500, 720, 54, 0, 7); q.arc(500, 720, 32, 7, 0, true); }, TONE.steel[0], sh(440, 660, 500, 730, TONE.steel[1], 0.9));
  form(ctx, rect(490, 770, 20, 70), TONE.steel[0], sh(488, 0, 504, 0, TONE.steel[1], 0.8));
  for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; halo(ctx, mix(480, -160, u), 888, 80, P.g1, 0.45); }
  halo(ctx, x, 380, 620, '#e8b87a', 0.22);
  form(ctx, (q) => q.ellipse(x + 30, y + 24, 430, 34, 0, 0, 7), rgba('#080614', 0.55));
  // foot of the chair
  form(ctx, rect(x - 26, y - 150, 52, 130), '#2a2348', sh(x - 30, 0, x + 6, 0, '#a9a4c4', 0.8));
  for (let i = 0; i < 5; i++) { const a = angle + (i * 2 * Math.PI) / 5; const [ex, ey] = [x + 230 * Math.cos(a), y + 10 + 26 * Math.sin(a)]; form(ctx, [[x - 18, y - 44], [x + 18, y - 44], [ex + 12, ey - 14], [ex - 12, ey - 14]], '#2a2348', sh(0, y - 50, 0, y, '#8d88ac', 0.6)); form(ctx, (q) => q.arc(ex, ey, 17, 0, 7), '#120d26'); }
  const wide = Math.max(0.14, Math.abs(face));
  const turned = (draw) => placed(ctx, x, y - 60, 1, 0, (c) => { c.scale(wide, 1); draw(c); });
  if (face > 0) turned((c) => { // from behind: a high back, and two elbows of somebody who has folded his arms
    for (const side of [-1, 1]) form(c, limb([[side * 200, -600], [side * 356, -430], [side * 180, -400]], [60, 58, 50]), '#4a3a2c', sh(side * 420, 0, side * 260, 0, '#8d6b42', 0.6), sh(0, -330, 0, -430, '#120c20', 0.8));
    stamp(c, 'owner chair back', 760, 1000, chairBack, -380, -960, 1, 1.5);
  }); else {
    turned((c) => stamp(c, 'owner chair front', 760, 1000, chairFront, -380, -960, 1, 1.5));
    turned((c) => { personF(c, 0, 40, 1060, { t, sit: 1, arms: 'none', nod: 0.05 + 0.1 * osc(t, 1), l: 0.95, r: 0.45, shade: 0.65 }); folded(c); });
  }
  for (const side of [-1, 1]) { const ax = x + side * 262 * wide; form(ctx, (q) => q.roundRect(ax - 34, y - 440, 68, 38, 18), '#3b2c50', sh(0, y - 446, 0, y - 410, '#caa09a', 0.85)); form(ctx, rect(ax - 12, y - 404, 24, 180), '#2a2348', sh(ax - 14, 0, ax + 6, 0, '#a9a4c4', 0.6)); }
}, [1080, 470, 1350, 0.4]);
/** Arms folded over a coat, for somebody who sits, 1060 units high */
function folded(c) {
  const [base, lit, dark] = WHO.you.look.coat;
  const [skin, skinLit] = WHO.you.look.skin;
  const arm = (side, y, tuck) => {
    form(c, limb([[side * 150, -560], [side * 196, y], [-side * tuck, y - 34]], [58, 56, 44]), base, sh(-240, y - 90, 0, y, lit, 0.85), sh(0, y + 70, 0, y - 6, dark, 0.8));
  };
  arm(1, -372, 96);
  form(c, (q) => q.ellipse(-128, -420, 40, 26, -0.3, 0, 7), skin, orb(-140, -432, 40, skinLit, 0.7));
  arm(-1, -396, 60);
}
