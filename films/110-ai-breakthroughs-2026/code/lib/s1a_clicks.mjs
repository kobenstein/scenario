// Row 1.09: six researchers lean on the word CLICKS as if it were a wall. The line pulls it away from behind them, and what is left is a bright rectangle.
import {
  art, clamp, form, H, halo, limb, lin, mix, osc, personS, prng, q4, rgba, s2, scaled, sh, soft, stage, trace, type, W, widthOf, xi,
} from '../../../../bausatz/index.mjs';
import { flatLook } from '../../../../bausatz/person-parts.mjs';
import { CARD } from './s1a_deep.mjs';
import { box, dust, still } from './s1a_parts.mjs';
import { line, lit } from './line.mjs';
import { crowd } from './look.mjs';

const BASE = 806; // where the wall meets the pavement
const WORD = { x: 190, slim: 0.72, style: { size: 600, font: 'sans', weight: 800, sp: -6 } };
/** A letter, narrowed to a tall block */
const slim = (c, letter, x, y, options) => { c.save(); c.translate(x, y); c.scale(WORD.slim, 1); type(c, letter, 0, 0, { ...WORD.style, ...options }); c.restore(); };
export const PATCH = { x: 168, y: BASE - 470, w: 1560, h: 452 }; // the clean piece of wall behind the word

const wall = () => art('1a click wall', W + 200, H + 120, (c) => {
  c.translate(100, 60);
  form(c, box(-100, -60, W + 200, 300), '#4a2650', sh(-100, 200, 1500, -60, '#f09a72', 0.9), sh(0, -60, 0, 220, '#2a1a48', 0.6));
  // far roofs above the wall
  const random = prng(61);
  for (let i = 0; i < 9; i++) { const [x, w, h] = [i * 236 - 60, mix(150, 260, random()), mix(40, 120, random())]; form(c, [[x, 230], [x, 200 - h], [x + w / 2, 160 - h], [x + w, 200 - h], [x + w, 230]], '#5a2e54', sh(x - 20, 0, x + w * 0.5, 0, '#f0966e', 0.6)); }
  form(c, box(-100, 206, W + 200, BASE - 200), '#b0624a', sh(-200, 500, 1500, 420, '#ffc08a', 0.9), sh(W + 200, 900, 700, 400, '#5a2a46', 0.85));
  for (let i = 0; i < 260; i++) { // plaster: spots where it has come off, and the rows of bricks underneath
    const [x, y] = [random() * 2100 - 100, 226 + random() * (BASE - 240)];
    form(c, limb([[x, y], [x + mix(10, 60, random()), y + mix(-3, 3, random())]], [mix(0.8, 3, random()), 0.6], 8), random() > 0.5 ? 'rgba(90,40,58,0.35)' : 'rgba(255,206,160,0.35)');
  }
  for (const [x, y, w] of [[60, 250, 180], [1580, 262, 250], [1130, 244, 120]]) for (let r = 0; r < 3; r++) for (let k = 0; k < w / 46 - r; k++) form(c, box(x + k * 46 + (r % 2) * 22, y + r * 19, 42, 15), '#8c4038', sh(x - 20, 0, x + w, 0, '#f59d70', 0.6));
  form(c, box(-100, 196, W + 200, 22), '#d98a64', sh(0, 226, 0, 206, '#7c3c4c', 0.8), sh(-100, 0, 1300, 0, '#ffd2a0', 0.8));
  // the pavement, stones in rows that run away from us
  const S = stage({ x: 0, h: 1.5, d: 6, yh: 500, f: 1220, cx: 960 });
  form(c, box(-100, BASE - 4, W + 200, 400), '#7c4458', sh(-200, 800, 1200, 1000, '#f0a07c', 0.7), sh(W + 100, H + 60, 700, 830, '#33203f', 0.8));
  for (let row = 0; row < 11; row++) {
    const Z = 0.02 - row * 0.42;
    for (let i = -14; i < 15; i++) {
      const [a, b] = [i * 0.62 + (row % 2) * 0.31, i * 0.62 + 0.58 + (row % 2) * 0.31];
      const pts = [S.pt(a, 0, Z), S.pt(b, 0, Z), S.pt(b, 0, Z - 0.385), S.pt(a, 0, Z - 0.385)];
      if (pts[0][1] > H + 60 || pts[1][0] < -120 || pts[0][0] > W + 120) continue;
      form(c, pts, random() > 0.5 ? 'rgba(255,190,150,0.13)' : 'rgba(40,16,48,0.14)');
    }
  }
}, 1);

/** Where each letter begins, measured once */
let measured = null;
const letters = (ctx) => (measured ??= Array.from('CLICKS', (letter, i) => ({ letter, x: WORD.x + WORD.slim * widthOf(ctx, 'CLICKS'.slice(0, i), WORD.style) })));
/** One letter as a block of stone, 90 px deep to the right. Origin at its foot on the left */
const block = (letter) => art(`1a block ${letter}`, 460, 640, (c) => {
  c.translate(40, 560);
  for (let i = 30; i > 0; i--) slim(c, letter, i * 1.4, -i * 0.75, { color: i > 26 ? '#5f2c4a' : '#7a3a50' });
  slim(c, letter, 0, 0, { color: '#f0cfa4' });
  c.globalCompositeOperation = 'source-atop';
  sh(-20, -440, 300, 40, 'rgba(0,0,0,0)', 0)(c);
  form(c, box(-40, -560, 460, 640), null, sh(0, 40, 0, -200, '#c0706a', 0.55), sh(-40, -500, 180, -200, '#fff1cc', 0.55));
}, 1);

/** Six who rest: [x of the feet, height, crowd number, which way they lean, share of the tilt] */
const SIX = [[118, 356, 3, 1, 0.21], [556, 338, 8, -1, 0.2], [672, 352, 12, 1, 0.18], [1012, 330, 5, -1, 0.21], [1130, 350, 16, 1, 0.2], [1790, 352, 10, -1, 0.23]];
const near = () => soft('1a street lamp', 520, H + 60, (c) => {
  form(c, limb([[300, 1150], [300, 300], [270, 170], [180, 130]], [20, 15, 11, 9], 40), '#2c1836', sh(260, 0, 306, 0, '#f49a70', 0.6));
  form(c, [[120, 130], [236, 130], [206, 236], [150, 236]], '#3c2140', sh(110, 0, 200, 0, '#ffb07e', 0.8));
  form(c, (q) => { q.ellipse(330, 268, 60, 25, -0.15, 0, 6.29); }, '#4b3048', sh(260, 240, 340, 270, '#ffd2b0', 0.8)); // the gull
  form(c, [[380, 262], [450, 250], [392, 280]], '#3c2140');
  form(c, (q) => q.arc(280, 238, 22, 0, 6.29), '#5a3c50', sh(256, 220, 290, 240, '#ffdcc0', 0.8));
}, 8);

/** when = { start, runs: the line arrives, pull, fall } */
export function clicksWall(ctx, t, when, { rect = PATCH } = {}) {
  ctx.drawImage(wall(), -100, -60);
  const gone = xi(lin(when.pull, when.pull + 0.5, t));
  // the clean rectangle, it was there all the time
  const seen = lin(0.02, 0.5, gone);
  if (seen > 0) patch(ctx, rect, seen);
  const all = letters(ctx);
  if (gone < 1) {
    all.forEach(({ letter, x }, i) => {
      const own = xi(lin(when.pull + 0.03 * (5 - i), when.pull + 0.38 + 0.03 * (5 - i), t));
      if (own >= 1) return;
      const px = x + own * 2300;
      ctx.save(); // its shadow on the wall and on the pavement
      ctx.globalAlpha *= 0.5 * (1 - own);
      ctx.save();
      ctx.beginPath();
      trace(ctx, box(-60, 206, W + 120, BASE - 210));
      ctx.clip();
      slim(ctx, letter, px + 96, BASE - 26, { color: '#4a1f40' });
      ctx.restore();
      ctx.transform(1, 0, -0.95, -0.34, px + 30, BASE + 6);
      slim(ctx, letter, 0, 0, { color: '#351a3c' });
      ctx.restore();
      ctx.save();
      ctx.transform(1, 0, -0.5 * own, 1, px, BASE + 14);
      ctx.drawImage(block(letter), -40, -560, 460, 640);
      ctx.restore();
    });
  }
  // the line slides in below it like a table cloth
  const run = q4(lin(when.runs, when.pull - 0.1, t));
  if (run > 0 && gone < 1) {
    const cloth = Array.from({ length: 41 }, (_, i) => [-60 + i * 51, BASE + 16 + 4 * Math.sin(i * 0.5 + t * 7) * (1 - run) + 10 * gone * Math.sin(i * 0.9 + t * 30)]);
    lit(ctx, [-60, BASE + 16], [mix(-60, W + 60, run), BASE + 16], { reach: 130, strength: 0.55 * (1 - clamp(gone)), behind: 0 });
    line(ctx, cloth, { t, w: 6, to: run, from: gone });
  }
  // the six: they rest, the wall leaves, they tread the air like people who have not looked down yet, and tip over slowly. The water of the next picture is there before the pavement
  SIX.forEach(([x, h, who, side, tilt], i) => {
    const own = when.pull + 0.06 + 0.035 * ((i * 4) % 6); // each notices at a moment of its own
    const hang = lin(own, own + 0.24, t);
    const drop = clamp((t - when.fall - 0.04 * ((i * 5) % 6)) / 0.85) ** 1.7;
    const turn = side * (tilt + 0.16 * s2(hang) + 0.07 * hang * Math.sin(t * 8.2 + i * 1.9) + drop);
    const { look, hair } = crowd(who);
    const pose = { t: t + i, flip: side > 0, l: side > 0 ? 0.2 : 1, r: side > 0 ? 1 : 0.2, arms: hang > 0 ? 'open' : 'down', act: hang * (0.5 + 0.5 * Math.sin(t * 11 + i * 2.3)), nod: 0.25 - 0.75 * hang, turn: 0.6 - 0.6 * hang, hair, ph: hang * (t - own) * 1.9 + i * 0.17, amp: 0.62 * hang };
    // from the pull on they turn around the hip, no longer around the feet: the feet slide out in front
    const [free, resting] = [s2(hang), side * tilt];
    const slide = [free * 0.5 * h * (Math.sin(resting) - Math.sin(turn)), free * 0.5 * h * (Math.cos(turn) - Math.cos(resting))];
    const lift = 58 * q4(hang) + 7 * hang * Math.sin(t * 6 + i) - 40 * drop;
    ctx.save(); // shadow to the right and towards us, paler and further off once they float
    ctx.globalAlpha *= mix(0.42, 0.3, hang);
    ctx.transform(1, 0, -1.25, -0.36, x + 6 + slide[0] + 0.9 * lift, BASE + 74);
    scaled(ctx, 0, 0, 1, (c) => personS(c, 0, 0, h, { ...pose, look: flatLook('#2c1636') }), -turn * 0.8);
    ctx.restore();
    scaled(ctx, x + slide[0], BASE + 74 - lift + slide[1], 1, (c) => personS(c, 0, 0, h, { ...pose, look }), turn);
  });
  if (t > when.pull) dust(ctx, t, { seed: 9, count: 60, from: [120, BASE - 20, 1700, 60], fly: [190, -120], life: 1.3, size: [3, 11], colour: '#f2b48a', a: 0.7, on: (born) => (born > when.pull && born < when.pull + 0.5 ? 1 : 0) });
  ctx.drawImage(near(), 1560 + osc(t, 5), -20, 520, H + 60);
}
/** The rectangle that was hidden: fresh, bright plaster */
function patch(ctx, { x, y, w, h }, a = 1) {
  ctx.save();
  ctx.globalAlpha *= a;
  halo(ctx, x + w / 2, y + h / 2, w * 0.6, '#ffe2b0', 0.4, { flat: 0.6 });
  form(ctx, box(x, y, w, h), '#ffe9c6', sh(x + w + 60, y + h, x + w * 0.4, y, '#eeb58c', 0.7));
  form(ctx, [[x, y], [x + w, y], [x + w, y + 7], [x + 7, y + 7], [x + 7, y + h], [x, y + h]], rgba('#9a5346', 0.8));
  ctx.restore();
}

/** 1.09 ⇒ 1.10: the rectangle draws together into the frame of the interview, and deep water rises over it and takes the six along in the middle of their fall */
export function patchToCard(ctx, u, { before, after, t }, water, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const goal = { x: CARD.x - 12, y: CARD.y - 12, w: CARD.w + 24, h: CARD.h + 24 };
  const v = s2(q4(u));
  const now = Object.fromEntries(Object.entries(goal).map(([k, value]) => [k, mix(PATCH[k], value, v)]));
  clicksWall(ctx, t, when, { rect: now });
  const edge = mix(H + 60, -120, s2(lin(0, 0.95, u)));
  const shore = Array.from({ length: 41 }, (_, i) => [-60 + i * 51, edge + 30 * Math.sin(i * 0.55 + t * 5) + 14 * Math.sin(i * 1.4 - t * 7)]);
  ctx.save();
  ctx.beginPath();
  trace(ctx, [...shore, [W + 60, H + 60], [-60, H + 60]]);
  ctx.clip();
  water(ctx, t);
  patch(ctx, now);
  const open = s2(lin(0.45, 0.8, u)); // under water the interview shines through it
  if (open > 0) {
    ctx.beginPath();
    ctx.rect(now.x, now.y, now.w, now.h);
    ctx.clip();
    ctx.globalAlpha *= open;
    ctx.translate(now.x, now.y);
    ctx.scale(now.w / goal.w, now.h / goal.h);
    ctx.translate(-goal.x, -goal.y);
    after(ctx);
  }
  ctx.restore();
  form(ctx, limb(shore, [5, 11, 5], 60), rgba('#dff6ff', 0.8));
}
/** 1.08 ⇒ 1.09: the line on the wall calms down and falls. It pulls the wall with the word down behind it like a blind, the pavement comes to meet it from below */
export function lineToGround(ctx, u, { before, after, t }) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  before(ctx);
  const ground = BASE + 16;
  const y = mix(470, ground, s2(lin(0.12, 0.8, u))) - 34 * Math.sin(Math.PI * lin(0.8, 1, u));
  const open = s2(lin(0.06, 0.5, u));
  const picture = still(0, after);
  const wave = Array.from({ length: 121 }, (_, i) => { const x = -60 + i * 17; return [x, y + 40 * (1 - lin(0, 0.6, u)) * Math.sin(x * 0.045 - t * 9) * Math.sin(x * 0.011)]; });
  ctx.save(); // above the line
  ctx.beginPath();
  trace(ctx, [[-60, y - open * (H + 60)], [W + 60, y - open * (H + 60)], ...wave.toReversed()]);
  ctx.clip();
  ctx.drawImage(picture, 0, y - ground);
  ctx.restore();
  const low = mix(H + 70, y, s2(lin(0.3, 0.9, u)));
  ctx.save(); // below it
  ctx.beginPath();
  ctx.rect(-60, low, W + 120, H);
  ctx.clip();
  ctx.drawImage(picture, 0, low - ground);
  ctx.restore();
  line(ctx, wave, { t, w: 6, from: 0, to: s2(lin(-0.3, 0.25, u)) });
}
