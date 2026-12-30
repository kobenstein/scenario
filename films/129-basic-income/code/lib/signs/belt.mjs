// The band of checks from the hook (H.09, again in 7.34): it runs out of the dome in Washington, and no check carries an amount.
import { form, halo, lin, mix, orb, P, rgba, sh, spline, type } from './kit.mjs';
import { placed, stamp, TONE } from './base.mjs';

/** Size of one check on the band */
const CHECK = { w: 1760, h: 470 };
/** The Capitol by night, lit from inside. x, y = middle of its foot, w = width in px (it is .72 w high). glow 0..1 = light in the windows and in the gate in its middle */
export function capitol(ctx, x, y, w, { glow = 1, den = undefined } = {}) {
  const size = w / 1000;
  halo(ctx, x, y - 250 * size, 620 * size, P.amber, 0.4 * glow);
  stamp(ctx, 'capitol', 1000, 740, (c) => {
    const stone = ['#5561b0', '#ffe2ac', '#1c2362'];
    const block = (bx, by, bw, bh, lit = 0.75) => form(c, [[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]], stone[0], sh(500, by + bh / 2, bx < 500 ? bx - 10 : bx + bw + 10, by + bh / 2, stone[1], lit * 0.62), sh(0, by + bh + 8, 0, by + bh * 0.4, stone[2], 0.6));
    block(20, 520, 960, 170);
    block(300, 470, 400, 220, 0.9);
    form(c, [[290, 470], [500, 400], [710, 470]], stone[0], sh(500, 500, 380, 420, stone[1], 0.8));
    for (const [from, to, y0, y1] of [[44, 290, 540, 676], [716, 966, 540, 676], [318, 440, 490, 676], [562, 690, 490, 676]]) {
      for (let px = from; px < to - 8; px += 29) {
        form(c, [[px, y0], [px + 14, y0], [px + 14, y1], [px, y1]], '#ffd27a', sh(0, y1, 0, y0, '#a85f34', 0.6));
      }
    }
    // the drum with its columns, the dome with its ribs, the lantern
    block(376, 330, 248, 80, 0.95);
    for (let px = 388; px < 616; px += 23) form(c, [[px, 340], [px + 11, 340], [px + 11, 404], [px, 404]], '#ffd27a');
    form(c, [[364, 318], [636, 318], [640, 334], [360, 334]], stone[0], sh(500, 0, 380, 0, stone[1], 0.9));
    form(c, (q) => { q.moveTo(378, 320); q.bezierCurveTo(378, 150, 450, 104, 500, 100); q.bezierCurveTo(550, 104, 622, 150, 622, 320); q.closePath(); }, stone[0], orb(500, 290, 190, stone[1], 0.95), sh(370, 200, 430, 220, stone[2], 0.6), sh(630, 200, 570, 220, stone[2], 0.6));
    c.strokeStyle = rgba(stone[2], 0.7);
    c.lineWidth = 4;
    for (let i = -4; i <= 4; i++) {
      c.beginPath();
      c.moveTo(500 + i * 28, 318);
      c.quadraticCurveTo(500 + i * 26, 170, 500 + i * 7, 104);
      c.stroke();
    }
    form(c, [[482, 104], [482, 62], [518, 62], [518, 104]], '#ffd27a');
    form(c, [[476, 62], [500, 30], [524, 62]], stone[0], sh(500, 60, 480, 40, stone[1], 0.8));
    form(c, [[497, 32], [497, 2], [503, 2], [503, 32]], stone[1]);
    for (let i = 0; i < 4; i++) form(c, [[250 - i * 34, 690 + i * 12], [750 + i * 34, 690 + i * 12], [760 + i * 34, 703 + i * 12], [240 - i * 34, 703 + i * 12]], i % 2 ? '#39438e' : '#6d79c4');
    form(c, (q) => { q.moveTo(446, 690); q.lineTo(446, 560); q.arc(500, 560, 54, Math.PI, 0); q.lineTo(554, 690); q.closePath(); }, P.g1, orb(500, 640, 110, P.g0, 1)); // the gate
  }, x - 500 * size, y - 726 * size, size, den);
}

/** The check on the band. Its size and its two fields, in the same units: they stay empty. */
export const PROMISE = { ...CHECK, amount: [1010, 118, 660, 112], math: [1010, 306, 660, 112] };
function promiseArt(c) {
  const [paper, lit, dark] = TONE.paper;
  const { w, h } = CHECK;
  const ink = '#2a2458';
  form(c, [[10, 10], [w - 10, 10], [w - 10, h - 10], [10, h - 10]], paper, sh(-20, 0, 700, 330, lit, 0.95), sh(w + 60, h + 40, w - 620, h - 240, dark, 0.7));
  c.strokeStyle = rgba('#7d86c4', 0.5);
  c.lineWidth = 5;
  c.strokeRect(38, 36, w - 76, h - 72);
  type(c, 'WASHINGTON', 90, 118, { size: 46, font: 'sans', weight: 700, sp: 14, color: ink });
  type(c, 'PAY TO:', 90, 216, { size: 40, font: 'sans', weight: 600, sp: 7, color: ink });
  type(c, 'EVERYONE', 84, 372, { size: 178, color: ink });
  c.fillStyle = rgba(ink, 0.7);
  c.fillRect(90, 394, 800, 5);
  for (const [name, [x, y, bw, bh]] of [['AMOUNT', PROMISE.amount], ['MATH', PROMISE.math]]) {
    type(c, name, x, y - 16, { size: 38, font: 'sans', weight: 700, sp: 8, color: ink });
    form(c, (q) => q.rect(x, y, bw, bh), '#fffaea', sh(x, y + bh + 30, x + 120, y + bh * 0.3, '#e2cda0', 0.6));
    c.strokeStyle = ink;
    c.lineWidth = 5;
    c.strokeRect(x, y, bw, bh);
  }
  type(c, '$', PROMISE.amount[0] + 24, PROMISE.amount[1] + 92, { size: 100, color: ink });
  c.fillStyle = rgba(ink, 0.5);
  c.fillRect(PROMISE.amount[0] + 100, PROMISE.amount[1] + 88, 520, 4);
  c.fillRect(PROMISE.math[0] + 30, PROMISE.math[1] + 88, 590, 4);
}
/** One check of the band, frontal: PAY TO: EVERYONE, the fields AMOUNT and MATH empty. x, y = upper left corner, w = width in px */
export const promise = (ctx, x, y, w, { den = undefined } = {}) => stamp(ctx, 'promise', CHECK.w, CHECK.h, promiseArt, x, y, w / CHECK.w, den);

/** The way of the band: [x, y of its surface, size]. It leaves the gate and then runs across the picture to the right. */
const WAY = spline([[470, 560], [478, 600], [540, 660], [760, 706], [1120, 716], [1560, 716], [2060, 716], [2560, 716]], 160);
const sizeAt = (i) => mix(0.1, 1, lin(0, 62, i) ** 1.35);
const spot = (u) => {
  const at = Math.max(0, Math.min(159.99, u * 160));
  const i = Math.floor(at);
  return [mix(WAY[i][0], WAY[i + 1][0], at - i), mix(WAY[i][1], WAY[i + 1][1], at - i), sizeAt(at)];
};
/** Where check number i stands: { x, y, w } (middle of its foot). gap in the way = GAP */
const GAP = 0.142;
export const beltCheck = (i, run) => {
  const [x, y, size] = spot(((((i * GAP + run) % 1.136) + 1.136) % 1.136));
  return { x, y, w: 380 * size };
};
/**
 * The band. run = how far it has moved (1 = the whole way), jolt −1..1 = the checks lean while it brakes · label = [big, small] on its side
 * The gate of capitol(ctx, 470, 610, 640) lies at its beginning. Check number i stands at beltCheck(i, run).
 */
export function checkBelt(ctx, { run = 0, jolt = 0, label = null, labelA = 1, den = undefined } = {}) {
  const upper = WAY.map(([x, y], i) => [x, y - 20 * sizeAt(i)]);
  const lower = WAY.map(([x, y], i) => [x - 10 * sizeAt(i), y + 34 * sizeAt(i)]);
  const foot = WAY.map(([x, y], i) => [x - 10 * sizeAt(i), y + 164 * sizeAt(i)]);
  form(ctx, [...lower, ...foot.toReversed()], '#26307c', sh(500, 700, 1000, 700, '#d8924e', 0.75), sh(0, 900, 0, 770, '#0c1040', 0.9));
  form(ctx, [...upper, ...lower.toReversed()], '#141a52', sh(440, 600, 900, 690, '#ffcf86', 0.8));
  ctx.save();
  ctx.fillStyle = rgba('#8fa0ea', 0.55);
  for (let i = 0; i < 46; i++) { // the ribs of the rubber show that it runs
    const [x, y, size] = spot((((i / 46 + run) % 1) + 1) % 1);
    ctx.fillRect(x, y - 19 * size, 5 * size, 52 * size);
  }
  for (let i = 0; i < 12; i++) { // rollers
    const [x, y, size] = spot(0.2 + i * 0.07);
    form(ctx, (q) => q.arc(x, y + 34 * size + 12, 13 * size, 0, 7), TONE.steel[2], sh(x - 12, y + 30, x + 8, y + 50, TONE.steel[0], 0.9));
  }
  ctx.restore();
  for (let i = 7; i >= 0; i--) {
    const { x, y, w } = beltCheck(i, run);
    const h = (w * CHECK.h) / CHECK.w;
    if (x - w / 2 > 1980 || w < 20) continue;
    placed(ctx, x, y + 8 * (w / 380), 1, jolt * 0.16 * (1 + 0.12 * (i % 3)), (c) => {
      form(c, [[-w / 2 + 6, 0], [w / 2 + 14, 0], [w / 2 + 34, 14 * (w / 380)], [-w / 2 + 20, 14 * (w / 380)]], rgba('#050822', 0.55));
      promise(c, -w / 2, -h, w, { den });
    });
  }
  if (label) {
    type(ctx, label[0], 880, 846, { size: 68, a: labelA, color: P.g1 });
    type(ctx, label[1], 1240, 842, { size: 40, font: 'sans', weight: 600, sp: 5, a: labelA });
  }
}
