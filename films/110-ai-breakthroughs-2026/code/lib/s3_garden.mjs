// Row 3.45, the picture itself: a Sunday some time ago, the doors to the garden stand open and the low sun comes in. The family sits on the sofa with their backs to us, close together.
// Nobody turns round. In Mary's back a whole sentence glows like a lamp behind wool, and her grandson reads his book by its light.
import {
  art, blob, dress, form, halo, limb, lin, memo, mix, personF, personS, plate, prng, s2, scaled, sh, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { GOLD, WHO } from './look.mjs';
import { leaf } from './s3_lantern.mjs';
import { herHair } from './s3_mary.mjs';
import * as my from './s3_parts.mjs';

const SUN = [470, 250];
// ── the garden behind the doors ──
const sky = () => memo('sky over the garden', () => plate(W + 300, 1200, (x, y) => 1.02 - Math.hypot((x - 150 - SUN[0]) / 1.5, y - 120 - SUN[1]) / 760, [
  [0, '#7a3626'], [0.3, '#a9522c'], [0.58, '#d5843f'], [0.82, '#f0b660'], [1, '#ffe3a0'],
], { grain: 0.24, seed: 345 }));
const crown = (c, x, y, wide, high, seed, colour, light, dark) => {
  const random = prng(seed);
  const points = Array.from({ length: 26 }, (_, i) => {
    const angle = (i / 26) * 2 * Math.PI;
    const r = (i % 2 ? 0.9 : 1.04) + 0.14 * (random() - 0.5);
    return [x + wide * r * Math.cos(angle), y + high * r * Math.sin(angle)];
  });
  form(c, (q) => blob(q, points), colour, sh(x - wide, y - 0.5 * high, x + 0.1 * wide, y + 0.1 * high, light, 0.85), sh(x + wide, y + high, x, y, dark, 0.75));
};
const garden = () => art('garden behind the doors', W + 300, 1200, (c) => {
  c.drawImage(sky(), 0, 0);
  c.translate(150, 120);
  halo(c, ...SUN, 420, '#fff0b8', 0.8, { grain: 0.3 });
  // far trees, then the hedge, then the maple
  for (const [x, y, w, h, seed] of [[60, 420, 210, 190, 3], [330, 470, 190, 130, 4], [660, 450, 230, 160, 5], [1010, 430, 210, 180, 6], [1290, 460, 220, 170, 7]]) crown(c, x, y, w, h, seed, '#b8652f', '#f6c26c', '#84402a');
  form(c, my.box(-150, 520, W + 300, 90), '#74482a', sh(0, 510, 0, 560, '#eeb45f', 0.7), sh(0, 620, 0, 560, '#4a2a22', 0.7));
  form(c, my.box(-150, 604, W + 300, 500), '#a3702f', sh(-100, 604, 900, 760, '#f7cc70', 0.75), sh(0, 1000, 0, 640, '#5a3320', 0.7));
  c.lineCap = 'round';
  for (const [from, to, wide] of [[[1652, 640], [1636, 60], 78]]) {
    form(c, (q) => {
      const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
      const k = wide / 2 / Math.hypot(dx, dy);
      q.moveTo(from[0] - dy * k, from[1] + dx * k);
      q.lineTo(to[0] - dy * k * 0.6, to[1] + dx * k * 0.6);
      q.lineTo(to[0] + dy * k * 0.6, to[1] - dx * k * 0.6);
      q.lineTo(from[0] + dy * k, from[1] - dx * k);
      q.closePath();
    }, '#5a2c22', sh(from[0] - wide, 300, from[0], 310, '#f0a558', 0.8));
  }
  for (const [x, y, w, h, seed, tone] of [[1480, 40, 260, 150, 11, 0], [1790, 110, 270, 180, 12, 1], [1640, -30, 330, 150, 13, 0]]) crown(c, x, y, w, h, seed, ['#c8562a', '#ad4527'][tone], '#ffbe62', '#6e2a24');
  // what has already come down
  const random = prng(77);
  for (let i = 0; i < 60; i++) {
    const [a, b, d] = [random(), random(), random()];
    c.save();
    c.translate(mix(-100, 2000, a), mix(622, 900, b * b));
    c.scale(1, 0.4);
    c.rotate(6 * d);
    c.drawImage(leaf(i % 4), -16 - 12 * b, -17 - 13 * b, 32 + 24 * b, 35 + 26 * b);
    c.restore();
  }
}, 1);
/** Leaves that come down outside, slowly */
function falling(ctx, t) {
  for (let i = 0; i < 11; i++) {
    const [a, b, c] = [Math.sin(i * 12.9) * 0.5 + 0.5, Math.sin(i * 7.7) * 0.5 + 0.5, Math.sin(i * 3.3) * 0.5 + 0.5];
    const down = (((t * (0.09 + 0.05 * b) + a) % 1) + 1) % 1;
    const size = 34 + 26 * c;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.06, down);
    ctx.translate(mix(160, 1780, (i * 0.37) % 1) - 120 * down + 34 * Math.sin(t * 1.3 + i * 2), mix(-60, 640, down));
    ctx.rotate(i + 0.9 * Math.sin(t * 1.1 + i));
    ctx.scale(Math.cos(t * (1.4 + c) + i) * 0.8 + 0.2, 1);
    ctx.drawImage(leaf(i % 4), -size / 2, -size / 2, size, size * 1.1);
    ctx.restore();
  }
}
/** The posts of the open doors and a thin curtain that moves a little */
function doors(ctx, t) {
  for (const [x, w] of [[-60, 128], [1852, 128]]) form(ctx, my.box(x, -130, w, 1100), '#331622', sh(x < 0 ? x + w + 6 : x - 6, 0, x < 0 ? x + w - 26 : x + 26, 0, '#f5b266', 0.9));
  form(ctx, my.box(-60, -130, W + 120, 146), '#2c121e', sh(0, 24, 0, -4, '#f0a65c', 0.8));
  const wave = (y) => 16 * Math.sin(y / 170 - t * 1.1) + 8 * Math.sin(y / 90 + t * 0.7);
  form(ctx, (q) => {
    q.moveTo(1690, 0);
    for (let y = 0; y <= 1000; y += 50) q.lineTo(1716 + 0.03 * y + wave(y) * (y / 700), y);
    q.lineTo(1990, 1000);
    q.lineTo(1990, 0);
    q.closePath();
  }, '#7d3f3c', sh(1680, 300, 1800, 320, '#ffcb8a', 0.9), sh(1990, 600, 1820, 500, '#35161f', 0.7));
  for (const [x, k] of [[1772, 0.8], [1830, 0.55]]) {
    ctx.strokeStyle = 'rgba(54,22,30,.42)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    for (let y = 0; y <= 1000; y += 50) ctx[y ? 'lineTo' : 'moveTo'](x + 0.02 * y + k * wave(y) * (y / 700), y);
    ctx.stroke();
  }
}

// ── the family, all of them with the sun in front, so their edges burn and their backs are dark ──
const back = (coat, skin, more) => dress(coat, skin, more);
const FAMILY = {
  father: { look: back(['#3b3340', '#ffbf7a', '#1b1420'], 'tan', { hair: '#241812' }), hair: 'short' },
  daughter: { look: back(['#7b4a26', '#ffcf86', '#38200f'], 'light', { hair: '#4a2a18', jaw: 0.94 }), hair: 'bun' },
  boy: { look: back(['#3d5550', '#ffd592', '#16262a'], 'light', { hair: '#8a4f2c', jaw: 0.9 }), hair: 'curl' },
  girl: { look: back(['#8a5f22', '#ffd98c', '#40290f'], 'light', { hair: '#a8713c', jaw: 0.88 }), hair: 'bob' },
};
const MARY = { x: 900, y: 1640, h: 2080, look: { ...WHO.mary.look, coat: ['#8f4a60', '#ffcaa4', '#46203a'] } };
const SOFA = 846; // upper edge of its back

/** The sentence in her back. Each line is a picture of its own: light that comes through wool, darker where the wool folds */
const LINES = [['I LOVE', 106, 590], ['THE CHANGE', 80, 680], ['OF SEASONS', 80, 768]];
const glowing = (text, size) => art(`light through wool ${text}`, 640, 190, (c) => {
  type(c, text, 320, 128, { size, align: 'center', color: '#fff3c4' });
  c.globalCompositeOperation = 'source-atop';
  for (const [x, w, a] of [[116, 26, 0.36], [214, 20, 0.28], [318, 26, 0.12], [430, 22, 0.28], [524, 28, 0.36]]) {
    const fold = c.createLinearGradient(x - w, 0, x + w, 0);
    fold.addColorStop(0, 'rgba(214,120,60,0)');
    fold.addColorStop(0.5, `rgba(214,120,60,${a})`);
    fold.addColorStop(1, 'rgba(214,120,60,0)');
    c.fillStyle = fold;
    c.fillRect(x - w, 0, 2 * w, 190);
  }
  c.strokeStyle = 'rgba(190,96,60,.16)'; // the stitches
  c.lineWidth = 2;
  for (let y = 6; y < 190; y += 9) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(640, y);
    c.stroke();
  }
}, 1.6);
function sentence(ctx, t, m) {
  const on = s2(lin(m.inside - 0.35, m.inside + 0.6, t));
  const breathes = 1 + 0.04 * Math.sin(t * 1.7);
  const [x, y] = [MARY.x, 670];
  halo(ctx, x, y, 330 * breathes, '#ff9a4c', 0.26 + 0.3 * on, { flat: 0.72, grain: 0.35 });
  halo(ctx, x, y, 230 * breathes, GOLD.light, 0.14 + 0.12 * on, { flat: 0.7, grain: 0.25 });
  LINES.forEach(([text, size, baseline], i) => {
    const u = xo(lin(m.inside - 0.2 + 0.16 * i, m.inside + 0.45 + 0.16 * i, t));
    if (u <= 0) return;
    ctx.save();
    ctx.globalAlpha *= u;
    ctx.drawImage(glowing(text, size), x - 320, baseline - 128, 640, 190);
    ctx.restore();
  });
}
/** Folds in the wool of her back, over the light and beside it */
function wool(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1, w] of [[676, 560, 648, 830, 12], [712, 640, 700, 840, 8], [1104, 560, 1132, 830, 12], [1068, 650, 1082, 840, 8]]) {
    ctx.strokeStyle = 'rgba(60,22,44,.5)';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2 + 8, (y0 + y1) / 2, x1, y1);
    ctx.stroke();
  }
  ctx.restore();
}
/** A book by its light. The boy leans his back against hers */
export const BOOK = [1588, 640];
const BOY_X = 1356;
function grandson(ctx, t, m) {
  const { look, hair } = FAMILY.boy;
  const glow = s2(lin(m.inside, m.inside + 0.8, t));
  const reads = 0.03 * Math.sin(t * 0.9);
  scaled(ctx, BOY_X + 3 * Math.sin(t * 0.8), 1330, 1.3, (c) => {
    c.save();
    c.rotate(-0.1);
    my.contact(c, -78, -470, 240, '#2a0f1e', 0.6, 0.9);
    personS(c, 0, 0, 1000, { look, hair, t, sit: 1, lean: 0.2, turn: 0.86, nod: -0.5 + reads, arms: 'none', l: 0.5 + 0.5 * glow, r: 0.7, shade: 0.6 });
    my.armTo(c, look, [14, -552], [212, -470], { far: true, bend: 1, rim: 1, lit: 0.6 });
    c.restore();
  });
  const [x, y] = BOOK;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.12);
  form(ctx, [[-92, -92], [0, -70], [96, -104], [104, 62], [2, 92], [-86, 66]], '#6a2f2a', sh(-100, 0, 20, 0, '#ffc27a', 0.7));
  form(ctx, [[-82, -100], [-2, -80], [2, 78], [-78, 54]], '#f3d9a4', sh(-90, 0, -20, 0, '#fff6d8', 0.5 + 0.5 * glow), sh(10, 0, -40, 0, '#b0793f', 0.6));
  form(ctx, [[-2, -80], [88, -112], [94, 50], [2, 78]], '#e6bd80', sh(-6, 0, 40, 0, '#8d5a30', 0.6), sh(100, -100, 40, -40, '#fff0c4', 0.6));
  ctx.strokeStyle = 'rgba(110,64,40,.45)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(-68, -66 + i * 26);
    ctx.lineTo(-18, -54 + i * 26);
    ctx.moveTo(14, -56 + i * 26);
    ctx.lineTo(74, -78 + i * 26);
    ctx.stroke();
  }
  ctx.restore();
  scaled(ctx, BOY_X + 3 * Math.sin(t * 0.8), 1330, 1.3, (c) => {
    c.rotate(-0.1);
    my.armTo(c, look, [-34, -548], [156, -452], { bend: 1, rim: -1, lit: 0.08 + 0.12 * glow, shade: 0.5 });
  });
}
const sofa = () => art('sofa from behind', 2100, 420, (c) => {
  form(c, (q) => {
    q.moveTo(0, 420);
    q.lineTo(0, 60);
    q.quadraticCurveTo(0, 14, 60, 12);
    q.bezierCurveTo(700, 26, 1400, 26, 2040, 12);
    q.quadraticCurveTo(2100, 14, 2100, 60);
    q.lineTo(2100, 420);
    q.closePath();
  }, '#4b2430', sh(0, 0, 0, 66, '#f0a15c', 0.85), sh(0, 400, 0, 120, '#1c0b14', 0.9));
  c.strokeStyle = 'rgba(255,190,120,.4)';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(10, 84);
  c.bezierCurveTo(700, 98, 1400, 98, 2090, 84);
  c.stroke();
  for (const x of [560, 1500]) form(c, my.box(x, 90, 6, 330), '#28111b', sh(x - 8, 0, x + 4, 0, '#8a4a3c', 0.4));
});

/** The leaf from her hand comes down here once more and stays in the book: [x, y, wide, rotation, how far it is turned to its edge] */
export const leafInGarden = (t, m) => {
  const u = lin(m.a + 0.2, m.whole - 0.1, t);
  const land = s2(u);
  const sway = Math.sin(Math.PI * u);
  return [mix(1440, BOOK[0] - 38, land) + 60 * sway * Math.sin(3.2 * u), mix(190, BOOK[1] - 16, land ** 1.3), mix(150, 104, land), mix(-1.5, 0.35, land) + 0.5 * sway * Math.sin(5 * u), mix(0.82 + 0.18 * Math.cos(6 * u), 0.9, land)];
};
export function theLeaf(ctx, [x, y, wide, turn, flat]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(flat, 1);
  ctx.drawImage(leaf(0), -wide / 2, (-215 / 400) * wide, wide, 1.1 * wide);
  ctx.restore();
}

/** m = the moments of 3.45, falls = false: without the leaf, the transition draws it itself */
export function family(ctx, t, m, falls = true) {
  ctx.drawImage(garden(), -150, -120, W + 300, 1200);
  falling(ctx, t);
  doors(ctx, t);
  const b = (k) => 2.5 * Math.sin(t * 1.4 + k);
  const near = s2(lin(m.people - 0.2, m.next, t)); // they move together a little
  const spill = s2(lin(m.whole, m.love + 0.2, t)); // and the light reaches them
  // father at the left edge, the girl on the right
  personF(ctx, 4 + 8 * near, 1620 + b(1), 2040, { ...FAMILY.father, t, sit: 1, back: 1, away: 0.86, turn: 1, arms: 'none', l: 0.5, r: 1, shade: 0.7 });
  personF(ctx, 1772 - 12 * near, 1420 + b(3), 1560, { ...FAMILY.girl, t: t + 1, sit: 1, back: 1, away: 0.72, turn: -1, nod: -0.3, arms: 'none', l: 1, r: 0.5, shade: 0.7 });
  { // her plait
    const [x, y] = [1772 - 12 * near, 1420 + b(3) - 0.72 * 1560];
    const swings = 5 * Math.sin(t * 1.2);
    const plait = [[x - 4, y + 40], [x - 10 + 0.3 * swings, y + 130], [x - 6 + swings, y + 250]];
    my.contact(ctx, x + 6, y + 190, 60, '#1c1006', 0.5, 2);
    form(ctx, limb(plait, [40, 36, 14]), '#8a5a2e', sh(x - 56, 0, x + 4, 0, '#ffd08a', 0.8), sh(x + 40, 0, x - 10, 0, '#40240f', 0.7));
    ctx.strokeStyle = 'rgba(64,34,14,.55)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(x - 38 + 3 * i, y + 62 + i * 34);
      ctx.quadraticCurveTo(x - 4, y + 96 + i * 34, x + 24 - 3 * i, y + 58 + i * 34);
      ctx.stroke();
    }
    form(ctx, my.box(x - 24 + 0.9 * swings, y + 226, 34, 14), '#c4473a');
  }
  // Mary
  my.contact(ctx, MARY.x - 262, 760, 260, '#2a0f1e', 0.6, 1.2);
  personF(ctx, MARY.x, MARY.y, MARY.h, { ...WHO.mary, look: MARY.look, t, sit: 1, back: 1, arms: 'down', l: 1, r: 0.75, shade: 0.7 });
  scaled(ctx, MARY.x + 1.5 * Math.sin(t * 0.8), MARY.y - 0.71 * MARY.h, 1.34, (c) => {
    c.rotate(-0.02 + 0.012 * Math.sin(t * 0.7));
    c.drawImage(herHair(), -150, -150, 300, 330);
  });
  sentence(ctx, t, m);
  wool(ctx);
  daughtersArm(ctx, t, 12 * near, b(4));
  // her daughter, her head on Mary's shoulder
  ctx.save();
  ctx.translate(330 + 12 * near, 1560 + b(4));
  ctx.rotate(0.085 + 0.012 * near);
  personF(ctx, 0, 0, 1820, { ...FAMILY.daughter, t, sit: 1, back: 1, away: 0.9, turn: 1, arms: 'none', l: 0.9, r: 0.55 + 0.4 * spill, shade: 0.7 });
  ctx.restore();
  halo(ctx, 640, 700, 240, '#ff9a4c', 0.3 * spill, { flat: 1.1, grain: 0.4 });
  grandson(ctx, t, m);
  halo(ctx, 1240, 700, 260, '#ff9a4c', 0.18 * spill, { flat: 1.1, grain: 0.4 });
  if (falls) theLeaf(ctx, leafInGarden(t, m));
  ctx.drawImage(sofa(), -90, SOFA - 12, 2100, 420);
  halo(ctx, MARY.x, SOFA + 20, 420, '#ff9a4c', 0.18 + 0.2 * spill, { flat: 0.2, grain: 0.4 });
}
/** Her daughter's arm: from the shoulder down to the elbow between them, and up again to the hand on Mary's shoulder */
function daughtersArm(ctx, t, moved, up) {
  const { look } = FAMILY.daughter;
  const [hx, hy] = [716, 512 + up];
  const elbow = [590 + moved, 760 + up];
  my.contact(ctx, hx + 8, hy + 24, 130, '#2a0f1e', 0.5, 0.4);
  hand(ctx, hx, hy, 236, { look, side: 'right', sleeve: false, pose: POSE.pat, yaw: 164, pitch: -10, roll: 40, elbow, t: t + 1, l: 1, r: 0.4, top: 0.8, shade: 0.7 });
  const way = Math.atan2(elbow[1] - hy, elbow[0] - hx);
  const arm = limb([[486 + moved, 566 + up], elbow, [hx + 96 * Math.cos(way), hy + 96 * Math.sin(way)]], [82, 74, 50]);
  form(ctx, arm, look.coat[0], sh(400, 640, 540, 690, look.coat[2], 0.55), sh(690, 560, 610, 640, '#ffb266', 0.5), sh(560, 860, 560, 740, look.coat[2], 0.7));
}
