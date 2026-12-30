// 2020: the box in the archive (7.11), 96 to 0 (7.12), the same people at lunch (7.13, 7.14) and the two percent on a plate (7.15).
import { art, form, halo, lin, mix, orb, P, personF, rgba, ring, sh, spoken, type, words, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp } from './signs.mjs';
import { filmed, rect, slab, track } from './s4_parts.mjs';
import { line, tick } from './s3b_parts.mjs';
import { DUSK, glow, ground, held, settle, under } from './s7_parts.mjs';

// ── 7.11 · the aisle with one box from 2020 ──
const [VX, VY] = [1010, 330]; // everything runs to this point
const toward = (x, y, share) => [mix(x, VX, share), mix(y, VY, share)];
const aisleArt = () => art('129i aisle', 2300, 1300, (c) => {
  c.drawImage(ground('aisle air', 2300, 1300, [[VX + 190, VY + 110, 330, 1, 0.85], [1200, 900, 620, 1.2, 0.4]], { seed: 720 }), 0, 0);
  c.translate(190, 110);
  form(c, [[VX, VY], [-900, 1500], [2900, 1500]], '#14282e', sh(VX, 1200, VX, 420, '#73a07a', 0.55));
  const v = chances(721, 400);
  // shares of the way to the vanishing point where the uprights of the shelves stand
  const steps = [0, 0.2, 0.36, 0.49, 0.6, 0.69, 0.765, 0.825, 0.872, 0.91, 0.94];
  for (const side of [-1, 1]) {
    const x = side < 0 ? -420 : 2440;
    for (let n = steps.length - 2; n >= 0; n--) {
      const [a, b] = [steps[n], steps[n + 1]];
      const far = n / 10;
      for (let row = 0; row < 5; row++) {
        const [y0, y1] = [-760 + row * 470, -760 + (row + 1) * 470];
        const back = [toward(x, y0, a), toward(x, y0, b), toward(x, y1, b), toward(x, y1, a)];
        form(c, back, '#0c1a26');
        for (let i = 0; i < 3; i++) { // boxes, each one a slanted face
          const [p, q] = [mix(a, b, 0.06 + i * 0.31), mix(a, b, 0.33 + i * 0.31)];
          const top = y1 - 40 - (300 + 90 * v[(n * 15 + row * 3 + i) % 400]);
          const face = [toward(x, top, p), toward(x, top, q), toward(x, y1 - 26, q), toward(x, y1 - 26, p)];
          const tone = ['#2f5a4c', '#3a4f86', '#6b5a4c'][Math.floor(v[(n * 31 + row * 7 + i) % 400] * 3)];
          form(c, face, tone, sh(face[1][0], 0, face[0][0], 0, '#cfe6b4', 0.2 + 0.4 * far), sh(face[0][0], face[3][1], face[0][0], face[0][1], DUSK.ink, 0.6));
          const label = [toward(x, mix(top, y1, 0.3), mix(p, q, 0.3)), toward(x, mix(top, y1, 0.3), mix(p, q, 0.7)), toward(x, mix(top, y1, 0.5), mix(p, q, 0.7)), toward(x, mix(top, y1, 0.5), mix(p, q, 0.3))];
          form(c, label, rgba('#e6dcc0', 0.8));
        }
        slab(c, [toward(x, y1 - 26, a), toward(x, y1 - 26, b), toward(x, y1, b), toward(x, y1, a)], '#4a5a78', '#b9d0d8', DUSK.ink);
      }
      const [p, q] = [a, mix(a, b, 0.05)];
      form(c, [toward(x, -800, p), toward(x, -800, q), toward(x, 1600, q), toward(x, 1600, p)], '#5b7098', sh(0, 1100, 0, 100, DUSK.ink, 0.6));
    }
  }
}, 1);
const BOX = { x: 1000, y: 900, w: 720, h: 420, deep: 130 };
const LID = [[BOX.x - 330, BOX.y - BOX.h - BOX.deep], [BOX.x + 330, BOX.y - BOX.h - BOX.deep], [BOX.x + 360, BOX.y - BOX.h], [BOX.x - 360, BOX.y - BOX.h]];
const mask = (c, x, y, size, rot) => placed(c, x, y, size, rot, (q) => { // a paper mask as everybody had one in 2020
  line(q, [[-86, 0], [-110, -60], [0, -160], [110, -60], [86, 0]], '#dfe9ff', 5);
  form(q, (d) => { d.moveTo(-92, -34); d.quadraticCurveTo(0, -62, 92, -34); d.lineTo(84, 48); d.quadraticCurveTo(0, 84, -84, 48); d.closePath(); }, '#8fb7e0', sh(-100, -60, 30, 40, '#ffffff', 0.8), sh(110, 90, 10, 0, '#33568f', 0.6));
  for (const dy of [-14, 10, 34]) line(q, [[-84, dy], [0, dy + 12], [84, dy]], rgba('#33568f', 0.55), 4);
});
export const boxShot = filmed(track((s) => [[s.a - 0.6, 1005, 500, 0.86], [s.w('twenty') + 0.2, 1000, 560, 1.06, (u) => u ** 0.8], [s.b + 0.8, 1000, 470, 1.2, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(aisleArt(), -190, -110);
  const open = settle(s.w('twenty') + 0.1, s.w('twenty') + 0.75, t);
  under(ctx, BOX.x, BOX.y + 6, 520, 0.65, 0.1);
  form(ctx, rect(BOX.x - 470, BOX.y - 8, 940, 60), '#6a5644', sh(0, BOX.y - 14, 0, BOX.y + 24, '#f0d49a', 0.7));
  form(ctx, rect(BOX.x - 420, BOX.y + 52, 60, 220), '#3a2f3a');
  form(ctx, rect(BOX.x + 360, BOX.y + 52, 60, 220), '#3a2f3a');
  // the box: inside, front, lid
  form(ctx, LID, '#1a1430');
  if (open > 0) { ctx.save(); ctx.globalAlpha *= open; form(ctx, LID, P.g1, orb(BOX.x, BOX.y - BOX.h - 40, 420, P.g0, 1)); glow(ctx, BOX.x, BOX.y - BOX.h - 80, 760, P.g1, 0.55); ctx.restore(); }
  form(ctx, rect(BOX.x - 360, BOX.y - BOX.h, BOX.w, BOX.h), '#7d6752', sh(BOX.x - 420, BOX.y - BOX.h - 60, BOX.x + 100, BOX.y - 60, '#ffe0a6', 0.8), sh(BOX.x + 420, BOX.y + 40, BOX.x + 40, BOX.y - 200, '#2a2036', 0.8));
  form(ctx, rect(BOX.x - 230, BOX.y - 330, 460, 200), '#efe3c4', sh(BOX.x - 240, BOX.y - 340, BOX.x + 100, BOX.y - 200, '#ffffff', 0.7), sh(BOX.x + 260, BOX.y - 110, BOX.x, BOX.y - 240, '#b79f8c', 0.6));
  words(ctx, t, [{ w: '2020', t: s.w('twenty') }], BOX.x, BOX.y - 172, { size: 176, align: 'center', color: '#2a2146' });
  form(ctx, (c) => c.roundRect(BOX.x - 60, BOX.y - 92, 120, 34, 17), '#2a2036');
  const lift = open * 250;
  ctx.save();
  ctx.translate(BOX.x + 330 * open, BOX.y - BOX.h - 30 - lift);
  ctx.rotate(0.42 * open);
  form(ctx, [[-352, -BOX.deep + 20], [352, -BOX.deep + 20], [380, 14], [-380, 14]], '#9a8064', sh(-380, -120, 120, 20, '#ffeec0', 0.85));
  form(ctx, rect(-382, 12, 764, 62), '#6a5546', sh(-400, 0, 0, 60, '#e8c792', 0.7), sh(0, 90, 0, 30, '#2a2036', 0.7));
  ctx.restore();
  const swing = 0.14 * Math.sin(t * 1.9);
  mask(ctx, 230 + 40 * swing, 330, 1.25, swing);
  mask(ctx, 296 - 60 * swing, 420, 1.05, -swing * 1.3);
  const v = chances(4, 120);
  for (let i = 0; i < 40; i++) form(ctx, (c) => c.arc(BOX.x + (v[i] - 0.5) * 1300 + 30 * Math.sin(t + i), 1000 - ((v[i + 40] * 1000 + t * 40 * (0.4 + v[i + 80])) % 1000), 2 + 3 * v[i + 80], 0, 7), rgba('#ffeec0', 0.5));
}, (t, s) => [1000, 480, 1250, 0.6]);
export const boxMouth = boxShot.on(LID);

// ── 7.12 · one hundred desks, 96 lamps ──
const WELL = [960, 905];
const RINGS = [[16, 455, 250], [22, 610, 372], [28, 768, 490], [34, 930, 604]]; // seats, half width, height of the arc
const seats = () => art_('seats', () => RINGS.flatMap(([count, rx, ry], ring) => Array.from({ length: count }, (_, i) => {
  const a = Math.PI * (0.035 + (0.93 * i) / (count - 1));
  return { x: WELL[0] - Math.cos(a) * rx, y: WELL[1] - Math.sin(a) * ry, ring, k: 1 - 0.12 * ring, side: i / (count - 1) };
})));
const store = {};
const art_ = (key, make) => (store[key] ??= make());
const EMPTY = new Set([5, 27, 52, 81]); // four who are not there that evening, spread over the room
const hallArt = () => art('129i senate', 2300, 1300, (c) => {
  c.drawImage(ground('senate', 2300, 1300, [[1150, 1010, 760, 1.5, 0.36], [1150, 160, 520, 2, 0.28]], { seed: 723, stops: [[0, '#060a1c'], [0.35, '#101c40'], [0.65, '#1f3f5c'], [0.86, '#5e8f86'], [1, '#e0dfa8']] }), 0, 0);
  c.translate(190, 110);
  // the wall with its columns, and the gallery in front of it
  for (let i = 0; i < 13; i++) { const x = -150 + i * 185; form(c, rect(x, -110, 62, 340), '#2a3a78', sh(x - 6, 0, x + 40, 0, '#a9b9f2', 0.55), sh(0, 260, 0, 60, '#0a1030', 0.6)); form(c, rect(x - 12, 206, 86, 26), '#33468a', sh(0, 200, 0, 226, '#c8d4ff', 0.6)); }
  form(c, rect(-190, 232, 2300, 40), '#24336e', sh(0, 226, 0, 268, '#a9c0f0', 0.6));
  // four curved steps
  for (const [, rx, ry] of [...RINGS].reverse()) {
    form(c, (q) => { q.ellipse(WELL[0], WELL[1] + 34, rx + 84, ry + 62, 0, Math.PI, 0); q.lineTo(WELL[0] + rx + 84, 1300); q.lineTo(WELL[0] - rx - 84, 1300); q.closePath(); }, '#1b2c5c', sh(WELL[0], WELL[1] - ry - 60, WELL[0], WELL[1] - ry + 90, '#5a86a0', 0.4), sh(WELL[0], WELL[1] + 200, WELL[0], WELL[1] - ry + 80, '#0b1234', 0.7));
  }
  form(c, (q) => { q.ellipse(WELL[0], WELL[1] + 34, 380, 196, 0, Math.PI, 0); q.lineTo(1340, 1300); q.lineTo(580, 1300); q.closePath(); }, null, orb(WELL[0], WELL[1], 380, '#3f7f8a', 0.5));
}, 1);
/** Somebody behind a desk, once sitting and once with the hand up */
const memberArt = (i, up) => art(`129i member ${i} ${up}`, 120, 130, (c) => personF(c, 60, 176, 152, { t: i, ...crowd(i), sit: up ? 0.25 : 0.7, arms: up ? 'reach' : 'pocket', raise: 0.9, turn: [0, -0.3, 0.3][i % 3], l: 0.5, r: 0.5, shade: 0.45 }), 1.5);
const deskArt = (c) => { form(c, [[8, 8], [92, 8], [98, 24], [2, 24]], '#8a6248', sh(50, 4, 50, 24, '#ffdca0', 0.8)); form(c, [[4, 24], [96, 24], [90, 62], [10, 62]], '#4c3444', sh(50, 20, 50, 60, '#a9745a', 0.5)); };
const lampOff = (c) => { form(c, rect(17, 18, 5, 22), '#7f8fc0'); form(c, (q) => { q.moveTo(3, 20); q.quadraticCurveTo(20, -6, 37, 20); q.closePath(); }, '#24406a', sh(0, 0, 24, 18, '#7fa8c8', 0.7)); };
const lampOn = (c) => { form(c, rect(17, 18, 5, 22), P.g2); form(c, (q) => { q.moveTo(3, 20); q.quadraticCurveTo(20, -6, 37, 20); q.closePath(); }, '#59b88c', sh(0, 0, 24, 18, '#e8ffd8', 0.9)); form(c, rect(4, 19, 32, 5), P.g0); };
/** The hundred desks with whoever sits there, the rows at the back first */
function rows(ctx, t, order, when, to) {
  const all = lin(to, to + 0.4, t);
  for (const [seat, i] of order) {
    const { x, y, k } = seat;
    const here = !EMPTY.has(i);
    const on = here ? lin(when(seat, i), when(seat, i) + 0.16, t) : 0;
    const size = 0.94 * k;
    if (here) {
      const up = xo(on) - 0.12 * ring(t - when(seat, i) - 0.05, 2, 6);
      const sway = 0.02 * Math.sin(t * 1.7 + i * 2);
      ctx.save();
      ctx.translate(x, y - 4 * size);
      ctx.rotate(sway);
      ctx.drawImage(memberArt(i % 24, on > 0.5 ? 1 : 0), -60 * size, (-110 - 12 * up) * size, 120 * size, 130 * size);
      ctx.restore();
    }
    stamp(ctx, 'senate desk', 100, 66, deskArt, x - 50 * size, y - 14 * size, size, 1.5);
    const [lx, ly] = [x + 16 * size, y - 46 * size];
    if (on > 0) glow(ctx, lx + 20 * size, ly + 26 * size, 74 * size * (1 + 0.5 * (1 - on)), P.g1, (0.62 + 0.22 * all) * on);
    stamp(ctx, on > 0.5 ? 'senate lamp on' : 'senate lamp off', 40, 42, on > 0.5 ? lampOn : lampOff, lx, ly, size, 2);
  }
}
export const senateShot = filmed(track((s) => [[s.a - 0.8, 960, 640, 1.3], [s.w('approved'), 960, 590, 1.12], [s.w('aid') + 0.3, 960, 545, 1.03, (u) => u], [s.w('zero') + 0.3, 960, 540, 0.99], [s.b + 0.8, 960, 556, 1.07, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(hallArt(), -190, -110);
  const [from, to] = [s.w('Senate') + 0.1, s.w('ninety-six') + 0.25];
  const list = seats();
  const when = (seat, i) => mix(from, to, 0.88 * seat.side + 0.12 * ((i * 37) % 10) / 10); // the wave runs through the half circle
  const order = list.map((seat, i) => [seat, i]).sort(([a], [b]) => a.y - b.y);
  const all = lin(to, to + 0.4, t);
  glow(ctx, 960, 760, 1050, '#f4d58a', (0.42 + 0.3 * ring(t - s.w('zero'), 0.6, 2.5)) * all, { flat: 0.5 });
  held(ctx, 'hundred desks', t, 1, (c, now) => rows(c, now, order, when, to), t < to + 0.2 ? 30 : 10, [-60, 190, 2040, 790]);
  // the sum on the wall, the count in the well
  words(ctx, t, spoken(s.T, 'two trillion', 'aid', s.a, { 0: '$2', 1: 'TRILLION', 2: '', 3: 'IN', 4: 'AID' }).filter(({ w }) => w), 960, 176, { size: 128, align: 'center', color: P.cream });
  words(ctx, t, spoken(s.T, 'ninety-six', 'zero', s.w('ninety-six') - 0.5, { 0: '96', 1: 'TO', 2: '0' }), 960, 872, { size: 248, align: 'center', color: P.g0, gap: 0.2 });
}, () => [960, 600, 1500, 0.4]);
/** The inside of the zero, the way into the next picture */
export const zeroOutline = senateShot.on(Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 2 * Math.PI; return [1226 + 24 * Math.cos(a), 787 + 66 * Math.sin(a)]; }));

// ── 7.13, 7.14 · the same people at lunch ──
const DISH = [
  (c) => { form(c, (q) => { q.moveTo(24, 76); q.lineTo(136, 76); q.quadraticCurveTo(130, 132, 80, 134); q.quadraticCurveTo(30, 132, 24, 76); q.closePath(); }, '#4a63c4', sh(20, 70, 90, 120, '#dfe6ff', 0.8)); form(c, (q) => q.ellipse(80, 76, 56, 13, 0, 0, 7), '#e0913a', orb(66, 72, 40, '#ffe0a0', 0.9)); for (const x of [56, 82, 108]) line(c, [[x, 58], [x + 7, 44], [x - 5, 32], [x + 3, 18]], rgba('#ffffff', 0.7), 5); },
  (c) => { form(c, (q) => { q.moveTo(26, 78); q.quadraticCurveTo(30, 30, 80, 30); q.quadraticCurveTo(130, 30, 134, 78); q.closePath(); }, '#d58c40', sh(40, 20, 90, 80, '#ffe2a6', 0.9)); form(c, (q) => q.roundRect(20, 78, 120, 13, 6), '#4f9a5e'); form(c, (q) => q.roundRect(24, 90, 112, 18, 8), '#5a3434'); form(c, (q) => q.roundRect(26, 108, 108, 22, 10), '#c98238', sh(20, 104, 100, 130, '#ffdca0', 0.7)); },
  (c) => { form(c, (q) => { q.moveTo(20, 80); q.quadraticCurveTo(70, 34, 112, 78); q.lineTo(144, 52); q.lineTo(140, 110); q.lineTo(112, 84); q.quadraticCurveTo(70, 126, 20, 80); q.closePath(); }, '#6d9ac8', sh(40, 40, 90, 110, '#ffffff', 0.85)); form(c, (q) => q.arc(44, 74, 5, 0, 7), '#1a2146'); },
  (c) => { form(c, (q) => { q.moveTo(26, 84); q.lineTo(134, 84); q.quadraticCurveTo(124, 132, 80, 132); q.quadraticCurveTo(36, 132, 26, 84); q.closePath(); }, '#e8dfc8', sh(20, 80, 90, 130, '#ffffff', 0.8)); for (const [x, y, r] of [[48, 70, 22], [80, 58, 26], [112, 70, 22], [66, 78, 18], [98, 78, 18]]) form(c, (q) => q.arc(x, y, r, Math.PI, 0), '#4f9a5e', orb(x - 6, y - 14, r, '#c8f0a0', 0.8)); form(c, (q) => q.arc(96, 66, 9, 0, 7), P.g1); },
  (c) => { form(c, [[24, 60], [136, 44], [82, 134]], '#eab24a', sh(20, 40, 100, 120, '#fff0c0', 0.85)); form(c, (q) => { q.moveTo(18, 62); q.quadraticCurveTo(80, 18, 142, 46); q.lineTo(136, 62); q.quadraticCurveTo(80, 44, 26, 74); q.closePath(); }, '#a8683a'); for (const [x, y] of [[62, 72], [98, 66], [80, 98]]) form(c, (q) => q.arc(x, y, 9, 0, 7), '#6a4a86'); },
  (c) => { form(c, (q) => { q.moveTo(80, 48); q.bezierCurveTo(118, 26, 146, 66, 124, 108); q.bezierCurveTo(112, 136, 92, 132, 80, 128); q.bezierCurveTo(68, 132, 48, 136, 36, 108); q.bezierCurveTo(14, 66, 42, 26, 80, 48); q.closePath(); }, '#7fae4a', orb(58, 66, 56, '#f0ffb8', 0.9)); line(c, [[80, 50], [84, 28], [94, 18]], '#5a3a34', 6); },
];
const plateArt = (c) => { form(c, (q) => q.ellipse(150, 52, 140, 32, 0, 0, 7), '#cdd6ee', sh(20, 20, 200, 60, '#ffffff', 1), sh(290, 90, 150, 50, '#5f74b0', 0.7)); form(c, (q) => q.ellipse(150, 48, 92, 19, 0, 0, 7), '#aab8de', sh(80, 60, 190, 36, '#ffffff', 0.7)); };
const canteenArt = () => art('129i canteen', 2500, 1300, (c) => {
  c.drawImage(ground('canteen', 2500, 1300, [[1240, 420, 880, 1.4, 0.55]], { seed: 731 }), 0, 0);
  for (let i = 0; i < 25; i++) form(c, rect(i * 102, 560, 3, 330), rgba('#d9f0c0', 0.16));
  for (let i = 0; i < 5; i++) form(c, rect(0, 560 + i * 66, 2500, 3), rgba('#d9f0c0', 0.16));
  form(c, rect(0, 540, 2500, 14), '#5fa07c', sh(0, 536, 0, 556, '#e8ffd0', 0.8));
}, 1);
const EATERS = [[250, 3], [540, 8], [830, 13], [1120, 6], [1410, 19], [1700, 10]];
const HIGH = 706; // the upper side of the counter
export const lunchShot = filmed(track((s) => [[s.a - 0.7, 900, 520, 1.12], [s.w('lunch') + 0.1, 960, 500, 1.02], [s.r('7.14') - 0.1, 985, 500, 1.02, (u) => u], [s.w('fast') + 0.1, 1060, 540, 1.1], [s.b + 0.7, 1180, 560, 1.16, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(canteenArt(), -290, -110);
  const same = s.w('ninety-six') - 0.05;
  EATERS.forEach(([x, who], i) => {
    const argue = 1 - lin(same, same + 0.3, t);
    ctx.save();
    ctx.translate(x + argue * 6 * Math.sin(t * 4 + i), 1124 + 6 * Math.sin(t * 2 + i));
    held(ctx, `eater ${i}`, t, 740, (c, now) => { const row = 1 - lin(same, same + 0.3, now); personF(c, 0, 0, 740, { t: now + i, ...crowd(who), arms: 'pocket', turn: row * (i % 2 ? -0.7 : 0.7) * (0.6 + 0.4 * Math.sin(now * 3 + i)), nod: row * 0.2 * Math.sin(now * 6 + i * 2) + 0.1, l: 0.7, r: 0.6, shade: 0.5 }); });
    ctx.restore();
  });
  // what each of them wants, until all of them say yes to the same
  EATERS.forEach(([x], i) => {
    const said = mix(s.a + 0.35, s.w('lunch') + 0.15, i / 5);
    const grown = xo(lin(said, said + 0.35, t));
    const turned = same + 0.05 * i;
    const flip = lin(turned, turned + 0.4, t);
    const gone = settle(s.r('7.14') - 0.1, s.r('7.14') + 0.3, t);
    if (grown <= 0 || gone >= 1) return;
    placed(ctx, x + 56, 196 + 6 * Math.sin(t * 2.4 + i) + 480 * gone, grown * (1 - 0.8 * gone), 0.03 * Math.sin(t * 3 + i), (c) => {
      form(c, (q) => { q.moveTo(-60, 92); q.lineTo(-92, 156); q.lineTo(-6, 112); q.closePath(); }, '#f0e8cf');
      c.scale(Math.max(0.05, Math.abs(Math.cos(flip * Math.PI))), 1);
      form(c, (q) => q.arc(0, 0, 122, 0, 7), flip > 0.5 ? P.g1 : '#f0e8cf', orb(-40, -50, 150, '#ffffff', flip > 0.5 ? 0.4 : 0.9), sh(120, 140, 10, 10, flip > 0.5 ? P.g3 : '#a99fb8', 0.6));
      if (flip > 0.5) tick(c, -62, 12, 120, 1, '#2a2146'); else stamp(c, `dish ${i}`, 160, 160, DISH[i], -88, -88, 1.1, 2);
    });
  });
  // the counter
  form(ctx, rect(-290, HIGH, 2500, 34), '#c9d6d8', sh(0, HIGH - 8, 0, HIGH + 30, '#ffffff', 0.9));
  form(ctx, rect(-290, HIGH + 34, 2500, 560), '#1d4a44', sh(0, HIGH + 30, 0, HIGH + 260, '#6fae8a', 0.6), sh(0, 1100, 0, 820, DUSK.ink, 0.8));
  for (let i = 0; i < 9; i++) form(ctx, rect(-160 + i * 270, HIGH + 90, 230, 300), rgba('#0c2a30', 0.45));
  const go = s.r('7.14');
  for (let i = 0; i < 13; i++) { // plates shoot along it
    const start = go - 0.15 + 0.17 * i;
    const x = mix(-600, 2500, lin(start, start + 0.85, t));
    if (t < start || x >= 2500 || x <= -600) continue;
    form(ctx, [[x - 660, HIGH - 26], [x - 40, HIGH - 38], [x - 40, HIGH + 6], [x - 660, HIGH - 14]], null, sh(x, 0, x - 640, 0, '#ffffff', 0.65));
    stamp(ctx, `dish ${i % 6}`, 160, 160, DISH[i % 6], x + 60, HIGH - 170, 1, 2);
    stamp(ctx, 'lunch plate', 300, 100, plateArt, x, HIGH - 62, 1, 2);
  }
  const fast = xo(lin(s.w('fast') - 0.12, s.w('fast') + 0.25, t));
  if (fast > 0) { ctx.save(); ctx.transform(1, 0, -0.16, 1, 1180 - 900 * (1 - fast) + 40 * lin(s.w('fast'), s.b + 0.7, t), 0); type(ctx, 'FAST', 0, 352, { size: 320, align: 'center', color: P.cream }); ctx.restore(); }
  const count = 1 - settle(s.r('7.14') - 0.15, s.r('7.14') + 0.1, t);
  if (count > 0) { ctx.save(); ctx.globalAlpha *= count; words(ctx, t, spoken(s.T, 'ninety-six', 'zero', same - 0.3, { 0: '96', 1: 'TO', 2: '0' }), 960, 818, { size: 150, align: 'center', color: P.g0 }); ctx.restore(); }
}, (t, s) => [980, 480, 1450, 0.46]);
/** The place on the counter from which the big plate comes */
export const lunchPlate = lunchShot.on(rect(1080, HIGH - 62, 300, 100));

// ── 7.15 · a very thin piece ──
const PLATE = { x: 700, y: 545, r: 430 };
const tableArt = () => art('129i lunch table', 2300, 1300, (c) => {
  c.drawImage(ground('lunch table', 2300, 1300, [[760, 420, 900, 1.2, 0.5]], { seed: 734, stops: [[0, '#081226'], [0.4, '#14303c'], [0.75, '#2f6a5c'], [1, '#a9d8a4']] }), 0, 0);
  for (let i = 0; i < 9; i++) form(c, rect(0, i * 150, 2300, 3), rgba('#04101c', 0.35));
}, 1);
export const bigPlate = (ctx, x, y, r) => stamp(ctx, 'big plate', 1000, 1000, (c) => {
  form(c, (q) => q.arc(530, 545, 440, 0, 7), rgba('#040a18', 0.5));
  form(c, (q) => q.arc(500, 500, 440, 0, 7), '#ccd4ec', orb(330, 280, 620, '#ffffff', 0.95), sh(900, 940, 520, 560, '#6377b4', 0.7));
  form(c, (q) => q.arc(500, 500, 318, 0, 7), '#b9c4e4', sh(740, 760, 420, 420, '#ffffff', 0.8), sh(240, 240, 460, 470, '#8494c8', 0.5));
}, x - (500 * r) / 440, y - (500 * r) / 440, r / 440, 1.5);
export const sliverShot = filmed(track((s) => [[s.a - 0.6, 740, 545, 1.16], [s.w('two percent'), 900, 540, 1.02], [s.b + 0.8, 860, 536, 1.14, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(tableArt(), -190, -110);
  const turn = -0.5 + 0.12 * (t - s.a);
  bigPlate(ctx, PLATE.x, PLATE.y, PLATE.r);
  // the pie that is missing, and what is left of it: 2 % of the round
  ctx.save();
  ctx.setLineDash([22, 18]);
  ctx.lineWidth = 6;
  ctx.strokeStyle = rgba('#4a5aa0', 0.8);
  ctx.beginPath();
  ctx.arc(PLATE.x, PLATE.y, 286, turn + 0.14, turn + 0.14 + (2 * Math.PI - 0.28) * lin(s.a - 0.2, s.a + 0.6, t));
  ctx.stroke();
  ctx.restore();
  const drop = xo(lin(s.w('two percent') - 0.2, s.w('two percent') + 0.25, t));
  if (drop > 0) {
    const half = (Math.PI * 0.02);
    halo(ctx, PLATE.x + 160 * Math.cos(turn), PLATE.y + 160 * Math.sin(turn), 260 * drop, P.g1, 0.5);
    placed(ctx, PLATE.x, PLATE.y, mix(1.7, 1, drop), turn, (c) => {
      c.globalAlpha *= Math.min(1, drop * 2.5);
      form(c, (q) => { q.moveTo(8, 14); q.arc(6, 14, 300, -half, half); q.closePath(); }, rgba('#1c2350', 0.45));
      form(c, (q) => { q.moveTo(0, 0); q.arc(0, 0, 292, -half, half); q.closePath(); }, '#e0913a', sh(0, -30, 200, 16, P.g0, 0.9));
      form(c, (q) => { q.arc(0, 0, 296, -half * 1.1, half * 1.1); q.arc(0, 0, 262, half * 1.1, -half * 1.1, true); q.closePath(); }, '#a8683a', sh(270, -20, 290, 20, '#ffd9a0', 0.8));
    });
  }
  // a fork that is far too large
  const poke = 14 * Math.sin(t * 3);
  placed(ctx, 1260 + poke, 800, 1, -0.62, (c) => { form(c, (q) => { q.roundRect(-14, 40, 28, 640, 14); }, '#8f9fd0', sh(-16, 0, 12, 0, '#ffffff', 0.9)); form(c, (q) => q.roundRect(-54, -40, 108, 96, 40), '#8f9fd0', sh(-60, 0, 40, 0, '#ffffff', 0.8)); for (const x of [-48, -16, 16, 48]) form(c, (q) => q.roundRect(x - 7, -190, 14, 180, 7), '#a9b7e2', sh(x - 8, 0, x + 6, 0, '#ffffff', 0.9)); });
  words(ctx, t, spoken(s.T, 'only', 'only', s.a), 1190, 330, { size: 150, color: P.cream });
  words(ctx, t, [{ w: '2%?', t: s.w('two percent') }], 1184, 560, { size: 270, color: P.g1 });
}, () => [800, 500, 1300, 0.55]);
export const plateOutline = sliverShot.on(rect(PLATE.x - PLATE.r, PLATE.y - PLATE.r, PLATE.r * 2, PLATE.r * 2));
export const drawPlate = (ctx, { x, y, w }) => { ctx.save(); ctx.translate(x, y); bigPlate(ctx, 0, 0, w / 2); ctx.restore(); };
