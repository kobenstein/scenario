// The receipt with the sales tax: it catches your sleeve in the door (5.74), runs past an age without asking (5.75), sticks to the washing machine and to the train set (5.76) and holds back a wagon of the two (5.77). One long ride along the paper.
import { art, form, halo, kf, lin, mix, orb, P, personF, personS, rgba, s2, sh, STRIDE, type, words, xo } from '../../../../bausatz/index.mjs';
import { placed, rail, TONE, train, WHO } from './signs.mjs';
import { filmed, rect, settle, track } from './s4_parts.mjs';
import { INK, lit, PRINT, walksOn } from './s5c_parts.mjs';
import { drawDoor, homeShot, leaver, leaverPhase } from './s5c_home.mjs';

const FLOOR = 960;
const WIDE = { x: -900, w: 8200, h: 1500 };
const CARD = 2360;
const WASHER = 3640;
const GIFT = 4740;
const STOP = 5900; // where the last wagon is held
const DOOR = 420;
const HOOK = { x: 700, y: 570 };
const PAPER = 176; // how broad the strip is
const DUSK = [[0, '#0e1032'], [0.3, '#241c48'], [0.6, '#5a3a55'], [0.85, '#b87a56'], [1, '#f0c084']];

const hallArt = () => art('129g receipt hall', WIDE.w, WIDE.h, (c) => {
  c.translate(-WIDE.x, 0);
  c.drawImage(lit('receipt wall', WIDE.w, WIDE.h, [[500, 520, 430, 1.3, 0.55], [CARD, 460, 420, 1.3, 0.5], [WASHER, 640, 460, 1.2, 0.6], [GIFT, 660, 430, 1.3, 0.58], [STOP + 100, 560, 520, 1.5, 0.62]], { stops: DUSK, seed: 741, den: 0.5, left: WIDE.x }), WIDE.x, 0, WIDE.w, WIDE.h);
  for (let x = WIDE.x + 90; x < WIDE.x + WIDE.w; x += 420) form(c, rect(x, 0, 14, FLOOR), rgba(INK, 0.25));
  form(c, rect(WIDE.x, FLOOR - 30, WIDE.w, 30), '#3a2446', sh(0, FLOOR - 34, 0, FLOOR, '#d99a70', 0.4));
  form(c, rect(WIDE.x, FLOOR, WIDE.w, 540), '#2a1c44', sh(0, FLOOR - 10, 0, FLOOR + 330, '#a06a58', 0.6), sh(0, 1500, 0, 1200, INK, 0.7));
  for (let i = 0; i < 5; i++) form(c, rect(WIDE.x, FLOOR + 40 + 34 * i * (1 + i * 0.4), WIDE.w, 3 + i), rgba(INK, 0.45));
}, 1);

/** The middle line of the strip */
const KNOTS = [[HOOK.x, HOOK.y], [1010, 640], [1450, 520], [1900, 760], [CARD, 800], [2850, 610], [3250, 700], [WASHER, 640], [4060, 560], [4400, 720], [GIFT, 700], [5120, 560], [5400, 690], [STOP - 120, 560]];
const lineY = (x, t) => kf(x, KNOTS) + 9 * Math.sin(x * 0.006 - t * 3.2);
const slope = (x, t) => (lineY(x + 14, t) - lineY(x - 14, t)) / 28;
const headAt = (t, s) => kf(t, [[s.w('remembered'), HOOK.x], [s.w('sales tax') - 0.15, 900, (u) => u * u], [s.w('sales tax') + 0.7, 1560, (u) => u], [s.w('how old') + 0.1, CARD, (u) => u], [s.r('5.76') - 0.1, 3060, (u) => u], [s.w('washing') + 0.3, WASHER + 210, (u) => u], [s.w('and on') + 0.1, 4000, (u) => u], [s.w('train set') + 0.3, GIFT + 230, (u) => u], [s.r('5.77') - 0.1, 5250, (u) => u], [s.w('it comes') + 0.2, STOP - 120, (u) => 1 - (1 - u) ** 2]]);
/** The strip from x0 to its head */
function strip(ctx, t, x0, x1, [seen0, seen1]) {
  const [a, b] = [Math.max(x0, seen0), Math.min(x1, seen1)];
  if (b - a < 4) return;
  const count = Math.ceil((b - a) / 30);
  const at = Array.from({ length: count + 1 }, (_, i) => mix(a, b, i / count));
  const band = (from, to, lift = 0) => [...at.map((x) => [x, lineY(x, t) + from + lift]), ...at.toReversed().map((x) => [x, lineY(x, t) + to + lift])];
  form(ctx, band(-PAPER / 2 + 26, PAPER / 2 + 34), rgba(INK, 0.4));
  form(ctx, band(-PAPER / 2, PAPER / 2), TONE.paper[0]);
  for (let i = 0; i < count; i++) { const tilt = slope((at[i] + at[i + 1]) / 2, t); const [p, q] = [at[i], at[i + 1] + 0.6]; form(ctx, [[p, lineY(p, t) - PAPER / 2], [q, lineY(q, t) - PAPER / 2], [q, lineY(q, t) + PAPER / 2], [p, lineY(p, t) + PAPER / 2]], tilt < 0 ? rgba('#fff8e4', Math.min(0.85, -tilt * 1.5)) : rgba('#8d7090', Math.min(0.6, tilt * 0.9))); }
  for (let x = Math.ceil(a / 1000) * 1000 - 1000; x < b; x += 1000) {
    const put = (px, draw) => { if (px > Math.max(a + 20, HOOK.x + 130) && px < b - 20) placed(ctx, px, lineY(px, t), 1, Math.atan(slope(px, t)), draw); };
    let px = x + 220;
    for (const letter of 'SALES TAX') { put(px, (c) => type(c, letter, 0, 38, { size: 112, align: 'center', color: PRINT })); px += letter === ' ' ? 36 : 66; }
    for (let i = 0; i < 5; i++) put(x + 830 + i * 62, (c) => { form(c, rect(-22, -46, 40, 9), rgba(PRINT, 0.55)); form(c, rect(-22, -16, 26, 9), rgba(PRINT, 0.4)); form(c, rect(-22, 14, 34, 9), rgba(PRINT, 0.55)); form(c, rect(-22, 44, 18, 9), rgba(PRINT, 0.4)); });
  }
}
const youAt = (t, s) => { // you want to go on, and it holds you back
  const pull = lin(s.w('sales tax') - 0.2, s.w('sales tax') + 0.15, t);
  return [mix(330, 610, lin(s.a - 0.6, s.w('sales tax') - 0.2, t)) - 62 * xo(pull) * (1 - 0.3 * s2(lin(0, 1, (t - s.w('sales tax')) * 1.4))), FLOOR + 36, 750];
};
const phase = (t, s) => (youAt(t, s)[0] - 330) / (STRIDE * 750) + 0.3;
const washerArt = () => art('129g washer', 620, 720, (c) => {
  form(c, (q) => q.roundRect(20, 20, 580, 680, 26), TONE.enamel[0], sh(0, 0, 330, 330, TONE.enamel[1], 0.9), sh(640, 720, 330, 420, TONE.enamel[2], 0.85));
  form(c, rect(20, 130, 580, 6), rgba('#39427a', 0.35));
  form(c, (q) => q.roundRect(56, 50, 170, 54, 10), '#c5cde4');
  for (const x of [420, 500]) form(c, (q) => q.arc(x + 20, 78, 25, 0, 7), '#8f9ac6', orb(x + 12, 68, 26, '#ffffff', 0.9));
  form(c, (q) => q.arc(310, 420, 212, 0, 7), '#8f9ac6', orb(230, 320, 260, '#ffffff', 0.9));
}, 1);
export const receiptShot = filmed(track((s) => [
  [s.a - 0.7, 470, 590, 1.05], [s.w('remembered') + 0.2, 620, 580, 1.13, (u) => u], [s.w('sales tax') + 0.55, 1130, 590, 1.04], [s.w('how old') + 0.15, CARD - 60, 570, 1.02, (u) => u], [s.w('washing') + 0.35, WASHER - 60, 620, 1.04, (u) => u], [s.w('and on') + 0.1, WASHER + 260, 620, 1.04, (u) => u],
  [s.w('train set') + 0.35, GIFT - 20, 630, 1.06], [s.w('grandson') + 0.1, GIFT + 160, 630, 1.06, (u) => u], [s.w('about') - 0.1, STOP - 60, 600, 0.96], [s.b + 0.7, STOP + 60, 600, 1.03, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), WIDE.x, 0, WIDE.w, WIDE.h);
  const { at: [middle], z } = receiptShot.cam(t, s);
  const seen = [middle - 1000 / z, middle + 1000 / z];
  const near = (x, reach) => x + reach > seen[0] && x - reach < seen[1];
  if (near(DOOR, 700)) doorway(ctx, t, s);
  if (near(CARD, 420)) ageCard(ctx, t, s);
  if (near(WASHER, 420)) {
    ctx.drawImage(washerArt(), WASHER - 310, FLOOR - 690, 620, 720);
    const [x, y] = [WASHER, FLOOR - 270];
    form(ctx, (c) => c.arc(x, y, 168, 0, 7), '#122a58', orb(x - 60, y - 60, 190, '#3f7fc0', 0.7));
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, 160, 0, 7); ctx.clip();
    for (const [i, colour] of ['#a98490', '#6d6242', '#dfe4ee', '#a98490', '#6d6242'].entries()) { const a = t * 5 + i * 1.257; form(ctx, (c) => c.ellipse(x + 88 * Math.cos(a), y + 88 * Math.sin(a), 74, 34, a + 1.2, 0, 7), colour, sh(x + 88 * Math.cos(a) - 60, y - 60, x + 88 * Math.cos(a) + 40, y + 60, '#ffffff', 0.4)); }
    form(ctx, (c) => c.arc(x, y, 160, 0.3 + 0.08 * Math.sin(t * 5), Math.PI - 0.3 + 0.08 * Math.sin(t * 5)), rgba('#9fd4f2', 0.4));
    ctx.restore();
    form(ctx, (c) => c.ellipse(x - 62, y - 74, 54, 26, -0.7, 0, 7), rgba('#ffffff', 0.35));
  }
  if (near(GIFT, 460)) giftBox(ctx, t);
  if (near(STOP, 1200)) wagons(ctx, t, s);
  // the strip itself: it drops from its roll over the door, then it runs
  const drop = lin(s.a - 0.1, s.w('remembered') + 0.1, t);
  if (near(DOOR, 700) && drop > 0) {
    const [top, foot] = [150, mix(150, HOOK.y + 70, drop * drop)];
    form(ctx, rect(HOOK.x - 62, top, 124, foot - top), TONE.paper[0], sh(HOOK.x - 70, 0, HOOK.x + 20, 0, '#fff8e4', 0.9), sh(HOOK.x + 80, 0, HOOK.x + 10, 0, '#8d7090', 0.7));
    for (let y = foot - 40, i = 0; y > top + 60; y -= 38, i++) form(ctx, rect(HOOK.x - 42, y, [70, 52, 82, 40][i % 4], 9), rgba(PRINT, 0.5));
    form(ctx, rect(HOOK.x - 84, 106, 168, 84), '#e9d6b8', sh(0, 100, 0, 150, '#fff8e4', 0.9), sh(0, 200, 0, 150, '#7a5a70', 0.8));
    for (const x of [HOOK.x - 84, HOOK.x + 84]) form(ctx, (c) => c.ellipse(x, 148, 14, 42, 0, 0, 7), '#b79f8c');
  }
  const head = headAt(t, s);
  strip(ctx, t, HOOK.x - 60, head, seen);
  // where it sticks
  for (const [x, phrase] of [[WASHER, 'washing'], [GIFT, 'train set']]) {
    const hit = lin(s.w(phrase) + 0.12, s.w(phrase) + 0.42, t);
    if (hit > 0 && near(x, 400)) for (const side of [-1, 1]) placed(ctx, x + side * 262, lineY(x + side * 262, t), mix(1.5, 1, xo(hit)), side * 0.12 + Math.atan(slope(x + side * 262, t)), (c) => { c.globalAlpha *= hit; form(c, rect(-32, -118, 64, 236), rgba('#ffe9b0', 0.72), sh(-34, 0, 10, 0, '#ffffff', 0.5)); });
  }
  if (near(STOP, 1200)) lastPiece(ctx, t, s, head);
}, [960, 540, 1500, 0.42, INK]);
function doorway(ctx, t, s) {
  drawDoor(ctx, t, DOOR);
  if (receiptShot.gone) return;
  const [x, y, h] = youAt(t, s);
  const pull = settle(s.w('sales tax') - 0.2, s.w('sales tax') + 0.1, t);
  form(ctx, (c) => c.ellipse(x, y, 130, 17, 0, 0, 7), rgba(INK, 0.5));
  personS(ctx, x, y, h, { t, look: WHO.you.look, ph: phase(t, s), amp: 1 - pull, turn: mix(1, -0.55, settle(s.w('sales tax') - 0.05, s.w('sales tax') + 0.35, t)), lean: 0.35 * pull * (1 - 0.6 * s2(lin(0.3, 0.8, t - s.w('sales tax')))), l: 0.8, r: 0.6, shade: 0.55 });
}
/** A card with a field for the age that nobody looks at */
function ageCard(ctx, t, s) {
  const gust = Math.exp(-1.6 * Math.abs(headAt(t, s) - CARD) / 300);
  placed(ctx, CARD, 190, 1, 0.03 * Math.sin(t * 5) * gust + 0.012 * Math.sin(t * 1.6), (c) => {
    form(c, rect(-296, 14, 620, 416), rgba(INK, 0.4));
    form(c, (q) => q.roundRect(-310, 0, 620, 410, 28), '#c9d4ea', sh(-320, -10, 120, 260, '#ffffff', 0.8), sh(330, 430, 60, 230, '#7f88b8', 0.7));
    form(c, (q) => q.roundRect(-310, 0, 620, 74, [28, 28, 0, 0]), '#2f5a8c', sh(0, -6, 0, 60, '#9fc6ea', 0.6));
    c.save(); c.beginPath(); c.roundRect(-274, 106, 216, 268, 12); c.clip();
    form(c, rect(-274, 106, 216, 268), '#5b6f9e', orb(-166, 200, 170, '#c9dcf6', 0.8));
    personF(c, -166, 770, 620, { t: 0, look: WHO.grandma.look, hair: 'bun', turn: 0.15 });
    c.restore();
    for (const [y, w] of [[124, 280], [162, 200]]) form(c, rect(-26, y, w, 16), rgba(PRINT, 0.35));
    type(c, 'AGE', -26, 262, { size: 76, color: PRINT });
    form(c, (q) => q.roundRect(120, 200, 150, 76, 8), '#f6ecd6', sh(110, 190, 220, 280, '#ffffff', 0.7));
    form(c, rect(-26, 318, 296, 16), rgba(PRINT, 0.35));
    form(c, (q) => q.arc(0, -4, 20, 0, 7), TONE.brass[0], orb(-6, -11, 18, TONE.brass[1], 1));
  });
}
function giftBox(ctx, t) {
  const [x, y] = [GIFT, FLOOR + 6];
  form(ctx, rect(x - 330, y - 430, 660, 430), '#2c5f8a', sh(x - 340, y - 440, x + 60, y - 160, '#a9dcf2', 0.75), sh(x + 350, y + 10, x + 60, y - 160, '#122448', 0.7));
  form(ctx, rect(x - 268, y - 322, 536, 250), '#14204c', orb(x, y - 170, 330, '#d99a62', 0.75));
  rail(ctx, x - 268, x + 268, y - 104, 1);
  train(ctx, x + 20 * Math.sin(t * 1.4), y - 104, 300, { roll: 20 * Math.sin(t * 1.4), lights: 0.7, den: 1.5 });
  form(ctx, [[x - 250, y - 322], [x - 150, y - 322], [x - 240, y - 72], [x - 268, y - 72], [x - 268, y - 270]], rgba('#ffffff', 0.16));
  form(ctx, rect(x - 356, y - 480, 712, 66), '#356f9c', sh(0, y - 486, 0, y - 440, '#c5ecff', 0.8));
  for (const side of [-1, 1]) form(ctx, (c) => { c.moveTo(x, y - 484); c.bezierCurveTo(x + side * 40, y - 640, x + side * 210, y - 620, x + side * 168, y - 520); c.quadraticCurveTo(x + side * 120, y - 478, x, y - 484); c.closePath(); }, '#d98a4e', sh(x - 180, y - 630, x + 40, y - 500, '#ffe0b0', 0.8));
  form(ctx, (c) => c.arc(x, y - 492, 30, 0, 7), '#b0643a', orb(x - 10, y - 502, 28, '#ffd9a8', 0.9));
}
/** Their train goes on without its last wagon */
function wagons(ctx, t, s) {
  const open = s.w('two hundred') - 0.1;
  const run = 26 * lin(s.r('5.77') - 0.4, open, t) + 1250 * lin(open, s.b + 0.6, t) ** 1.7;
  rail(ctx, WIDE.x, WIDE.x + WIDE.w, FLOOR + 44, 1.2);
  const y = FLOOR + 44;
  for (const [i, kind] of ['gold', 'gold', 'gold', 'loco'].entries()) {
    const free = i > 0 ? run : 26 * lin(s.r('5.77') - 0.4, open, t) - 10 * Math.sin(40 * Math.max(0, t - open)) * Math.exp(-7 * Math.max(0, t - open));
    const x = STOP - 40 + i * 350 + free;
    if (i > 0) form(ctx, rect(x - 200, y - 46, 50, 9), '#241a3a');
    train(ctx, x, y, 310, { kind, roll: free, t: kind === 'loco' ? t : 0, lights: kind === 'loco' ? 0.8 : 0, den: 1.5 });
  }
  const spark = lin(open - 0.02, open + 0.35, t);
  if (spark > 0 && spark < 1) halo(ctx, STOP + 135, y - 44, 130 * (1 + spark), P.g1, Math.sin(Math.PI * Math.sqrt(spark)));
}
/** The end of the receipt: what it comes to for the two */
function lastPiece(ctx, t, s, head) {
  const come = settle(s.w('it comes') - 0.1, s.w('about') + 0.05, t);
  if (come <= 0) return;
  const [x, y] = [head - 10, lineY(head, t)];
  placed(ctx, x, y - 200, 1, 0.03 * Math.sin(t * 1.7) + 0.2 * (1 - come), (c) => {
    c.scale(come, 1);
    form(c, rect(16, 18, 600, 400), rgba(INK, 0.4));
    const teeth = Array.from({ length: 21 }, (_, i) => [600 - i * 30, 400 + (i % 2 ? 16 : 0)]);
    form(c, [[0, 0], [600, 0], ...teeth], TONE.paper[0], sh(-60, -40, 380, 260, '#fff8e4', 0.9), sh(660, 460, 330, 260, '#8d7090', 0.6));
    words(c, t, [{ w: 'ABOUT', t: s.w('about') }], 300, 92, { size: 74, align: 'center', color: PRINT });
    words(c, t, [{ w: '$280', t: s.w('two hundred') }], 300, 262, { size: 196, align: 'center', color: '#a8501f' });
    words(c, t, [{ w: 'A', t: s.w('every month') - 0.05 }, { w: 'MONTH', t: s.w('every month') }], 300, 356, { size: 74, align: 'center', color: PRINT });
  });
}
/** Through the door with you */
export const intoTheDoor = (next, s) => walksOn({
  at: leaver, then: (t, own) => { const [x, y, h] = youAt(t, own); const [foot, head] = receiptShot.on([[x, y], [x, y - h]])(t, own); return [...foot, foot[1] - head[1]]; }, hide: [homeShot, receiptShot], lead: 0.45, dur: 1.05,
  draw: (ctx, x, y, h, share, t) => personS(ctx, x, y, h, { t, look: WHO.you.look, ph: mix(leaverPhase(t, s), phase(t, next.s), share), amp: 1, l: 0.8, r: 0.6, shade: 0.55 }),
})(next, s);
/** The end of the receipt on the screen */
export const pieceOutline = (t, s) => { const [x, y] = [headAt(t, s) - 10, lineY(headAt(t, s), t) - 200]; return receiptShot.on(rect(x, y, 600, 400))(t, s); };
