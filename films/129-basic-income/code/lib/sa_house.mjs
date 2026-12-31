// S.30, S.31: you sleep at noon, your boots on a pillow. Then one long ride through the house cut open: the tap, the garden gate, and everything else that has been broken for years stands straight behind you.
import { art, form, halo, kf, limb, lin, mix, orb, P, personS, rgba, s2, sh, STRIDE, xo } from '../../../../bausatz/index.mjs';
import { WHO } from './signs.mjs';
import { ground } from './s7_parts.mjs';
import { beam, motes, placed, rect, settle } from './sa_parts.mjs';

import { screwdriver } from './sa_hall.mjs';
import { filmed, longShadow, track } from './s4_parts.mjs';
import { tree } from './s3a_parts.mjs';

const WIDE = 9000;
const HIGH = 1240;
const FLOOR = 1000;
const INK = '#17142e';
const ROOMS = [[0, 2150, '#5a4a66', '#d9b08c'], [2200, 3750, '#4c6470', '#c9dcc4'], [5200, 7060, '#6d5458', '#e8bc88'], [7110, 9000, '#4a4a5e', '#b0a4a8']];
const TAP = 3240;
const GATE = 4560;
const wood = (c, x, y, w, h, tone = '#7d5a48') => form(c, rect(x, y, w, h), tone, sh(0, y - 4, 0, y + Math.min(h, 40), '#ffdca4', 0.7), sh(x - 8, 0, x + Math.min(w * 0.4, 60), 0, INK, 0.4));
const houseArt = (part) => art(`129j house ${part}`, 3000, HIGH, (c) => { // painted in three pieces
  c.translate(-part * 3000, 0);
  form(c, rect(0, 0, WIDE, HIGH), INK);
  // the garden between the two halves of the house
  c.drawImage(ground('j noon sky', 1500, 720, [[900, 560, 520, 1.6, 0.6]], { stops: [[0, '#4a5c8c'], [0.4, '#7f8fb4'], [0.75, '#d9bfa8'], [1, '#fff0cc']], low: 0.24, seed: 991 }), 3790, 60);
  form(c, (q) => { q.moveTo(3790, 1000); for (let x = 3790; x <= 5200; x += 47) q.lineTo(x, 700 - 26 * Math.sin(x * 0.006)); q.lineTo(5200, 1000); }, '#6f8a6a', sh(4600, 640, 4600, 820, '#f4e6a8', 0.6));
  tree(c, 4020, 800, 480, 992, ['#5f7f5c', '#f0dc90', '#2c4448'], 1);
  form(c, rect(3790, 940, 1410, 90), '#8a7a58', sh(0, 930, 0, 980, '#ffe6a8', 0.6));
  for (const [x0, x1, tone, lit] of ROOMS) {
    form(c, rect(x0, 90, x1 - x0, FLOOR - 90), tone, orb((x0 + x1) / 2, 420, (x1 - x0) * 0.5, lit, 0.5), sh(x0, 0, x0 + 300, 0, INK, 0.4), sh(0, 1000, 0, 720, INK, 0.35));
    form(c, rect(x0, FLOOR - 34, x1 - x0, 36), '#3a3048', sh(0, FLOOR - 38, 0, FLOOR - 20, '#d9b08c', 0.5));
  }
  form(c, rect(0, FLOOR, 3790, 70), '#5f4448', sh(0, FLOOR - 4, 0, FLOOR + 34, '#f0c48c', 0.6)); form(c, rect(5200, FLOOR, 3800, 70), '#5f4448', sh(0, FLOOR - 4, 0, FLOOR + 34, '#f0c48c', 0.6));
  form(c, rect(0, FLOOR + 70, WIDE, 200), '#241c30', sh(4500, FLOOR + 60, 4500, FLOOR + 160, '#4a3a48', 0.5));
  form(c, rect(3790, FLOOR - 4, 1410, 80), '#7a6a4c', sh(0, FLOOR - 10, 0, FLOOR + 40, '#e8d08c', 0.6));
  for (const x of [2150, 3750, 5160, 7060]) form(c, rect(x, 60, 52, FLOOR - 40), '#8a7078', sh(x + 60, 0, x, 0, '#ffe0b0', 0.6)); // walls, cut through
  form(c, rect(0, 40, 3802, 54), '#8a7078', sh(0, 34, 0, 80, '#ffe0b0', 0.5)); form(c, rect(5160, 40, 3840, 54), '#8a7078', sh(0, 34, 0, 80, '#ffe0b0', 0.5));
  // the bedroom: window with the noon in it, a bed
  form(c, rect(560, 200, 470, 420), '#f4dca4', orb(800, 300, 300, '#fffbe6', 1)); for (const x of [552, 786, 1020]) form(c, rect(x, 190, 18, 440), '#4a3a50'); for (const y of [190, 400, 612]) form(c, rect(552, y, 486, 18), '#4a3a50');
  wood(c, 250, 610, 46, 400); wood(c, 1360, 720, 40, 290); wood(c, 270, 850, 1110, 62);
  form(c, (q) => q.roundRect(290, 770, 1080, 92, 26), '#cfc4c8', sh(0, 760, 0, 830, '#fff6e6', 0.8), sh(0, 870, 0, 820, '#6a5a78', 0.6));
  // the bathroom: tiles, basin, mirror
  for (let y = 520; y < 960; y += 74) for (let x = 2204; x < 3740; x += 74) form(c, rect(x + 2, y + 2, 70, 70), '#6f8f94', sh(x + 74, y, x, y + 74, '#dcebd4', 0.35));
  form(c, (q) => q.roundRect(TAP - 70, 180, 330, 270, 20), '#a9c4c4', sh(TAP + 260, 170, TAP - 20, 450, '#f4fff0', 0.8), sh(TAP - 80, 460, TAP + 60, 300, '#3f5a68', 0.5));
  form(c, (q) => { q.moveTo(TAP - 110, 640); q.lineTo(TAP + 310, 640); q.quadraticCurveTo(TAP + 290, 770, TAP + 170, 776); q.lineTo(TAP + 30, 776); q.quadraticCurveTo(TAP - 90, 770, TAP - 110, 640); }, '#d9dcd8', sh(TAP + 320, 620, TAP + 40, 760, '#ffffff', 0.8), sh(TAP - 120, 780, TAP + 60, 680, '#7a8a9c', 0.7));
  form(c, rect(TAP + 62, 772, 76, 230), '#b9c0c4', sh(TAP + 146, 0, TAP + 90, 0, '#ffffff', 0.7));
  form(c, (q) => q.roundRect(2330, 690, 440, 310, 30), '#c4ccd0', sh(2790, 680, 2440, 960, '#ffffff', 0.7), sh(2320, 1010, 2480, 800, '#6a7a90', 0.7)); // the tub
  // fence posts beside the gate
  for (const x of [3860, 3990, 4120, 4250]) wood(c, x, 720, 26, 290, '#b0a088'); wood(c, 3840, 770, 470, 22, '#b0a088'); wood(c, 3840, 890, 470, 22, '#b0a088');
  for (const x of [4900, 5030]) wood(c, x, 720, 26, 290, '#b0a088'); wood(c, 4860, 770, 300, 22, '#b0a088'); wood(c, 4860, 890, 300, 22, '#b0a088');
  // the living room: sofa, sideboard
  form(c, (q) => q.roundRect(5480, 700, 640, 230, 50), '#6a4a6c', sh(6140, 690, 5700, 900, '#e8b8a8', 0.6)); form(c, (q) => q.roundRect(5440, 800, 720, 170, 40), '#7a5678', sh(6180, 790, 5700, 940, '#f0c4b0', 0.6));
  wood(c, 6420, 760, 520, 240, '#6d4a44'); for (const x of [6440, 6690]) form(c, rect(x, 790, 230, 180), null, sh(0, 780, 0, 960, INK, 0.35));
  // the passage: panelling and the way into the hallway
  for (let x = 7150; x < 8100; x += 118) form(c, rect(x, 640, 100, 320), null, sh(x + 110, 0, x, 0, '#c9b8b8', 0.22));
  form(c, rect(8180, 300, 380, FLOOR - 300), '#8b919c', sh(8370, 280, 8370, 900, '#c3c6c9', 0.7)); form(c, [[8150, 270], [8590, 270], [8590, FLOOR], [8560, FLOOR], [8560, 300], [8180, 300], [8180, FLOOR], [8150, FLOOR]], '#38303f', sh(8600, 0, 8540, 0, '#c9b8b8', 0.5));
}, 1);

/** Things that hang crooked, are out, or hang by one screw: [x, y, how crooked, draw(c, whole 0..1, t)] */
const picture = (w, h, tone, inner) => (c) => { form(c, rect(-w / 2, 0, w, h), '#5a3f3c', sh(w / 2, 0, -w / 4, h, '#ffdca4', 0.8)); form(c, rect(-w / 2 + 16, 16, w - 32, h - 32), tone, sh(w / 2, 0, -w / 3, h, '#ffeec4', 0.6)); inner?.(c); };
const lamp = (c, whole, t) => { form(c, rect(-3, -200, 6, 210), INK); halo(c, 0, 90, 380 * whole, P.g1, 0.7 * whole); form(c, [[-40, 0], [40, 0], [96, 90], [-96, 90]], '#a86a5c', sh(100, 0, -40, 90, '#ffe0b0', 0.8)); form(c, (q) => q.ellipse(0, 90, 90, 12, 0, 0, 7), mixLamp(whole * (0.96 + 0.04 * Math.sin(t * 9)))); };
const mixLamp = (on) => (on > 0.5 ? P.g0 : '#4a3440');
const shelf = (c) => { wood(c, 0, 0, 400, 22, '#8a6250'); [['#5f8a8c', 60, 110], ['#c98a5c', 54, 130], ['#7a5a80', 66, 96], ['#d9c08c', 48, 122]].reduce((x, [tone, w, h]) => { form(c, rect(x, -h, w, h), tone, sh(x + w, 0, x, 0, '#fff0cc', 0.6)); return x + w + 6; }, 60); };
const clock = (c, whole, t) => { form(c, (q) => q.arc(0, 90, 92, 0, 7), '#5a3f3c', sh(90, 0, -40, 160, '#ffdca4', 0.8)); form(c, (q) => q.arc(0, 90, 74, 0, 7), '#f0e2c0', orb(20, 60, 90, '#fffaf0', 0.8)); const turn = whole * (t % 60) * 1.4; for (const [a, l, w] of [[turn, 58, 6], [turn / 12 + 2.2, 38, 9]]) form(c, limb([[0, 90], [Math.sin(a) * l, 90 - Math.cos(a) * l]], [w, w * 0.5]), '#2a2146'); };
const doorLeaf = (c) => { form(c, rect(0, 0, 300, 640), '#7a6a78', sh(320, 0, 80, 300, '#f0d4c0', 0.6), sh(-20, 0, 60, 0, INK, 0.5)); for (const y of [50, 340]) form(c, rect(40, y, 220, 240), null, sh(280, y, 160, y + 200, '#f0d4c0', 0.35), sh(30, 0, 90, 0, INK, 0.35)); form(c, (q) => q.arc(262, 330, 13, 0, 7), P.g3, orb(258, 326, 12, P.g0, 1)); };
const BROKEN = [
  [5330, 250, 0.22, picture(170, 220, '#7f9aa4')],
  [5800, 240, 0.34, lamp],
  [6050, 300, -0.2, picture(210, 160, '#c98a78')],
  [6460, 560, 0.24, shelf],
  [7010 - 60, 250, -0.28, picture(130, 170, '#8a9a7a')],
  [7260, 250, 0.3, clock],
  [7440, 360, 0.1, doorLeaf],
  [7860, 250, -0.24, picture(180, 230, '#a8849c')],
];
/** Where you walk: from the tap to the gate, then through the rest of the house */
const youAt = (t, s) => kf(t, [[s.w('faucet') + 0.15, TAP - 190], [s.w('gate') - 0.3, GATE - 250, (u) => u * (0.35 + 0.65 * u)], [s.w('gate') + 0.35, GATE - 175], [s.w('everything') + 0.3, 5600], [s.r('S.32') - 0.1, 7880, (u) => u]]);
const whole = (t, s, x) => { let from = s.w('everything') - 0.4; while (youAt(from, s) < Math.min(x + 40, 7830) && from < s.b + 1) from += 0.04; return xo(lin(from, from + 0.3, t)); };

export const houseShot = filmed(track((s) => [
  [s.a - 0.6, 1130, 760, 2.3], [s.w('sleep') + 0.2, 980, 730, 1.66, (u) => u], [s.r('S.31') - 0.62, 900, 690, 1.28], [s.w('faucet') + 0.25, 3260, 610, 1.22, s2], [s.w('faucet') + 0.4, 3290, 610, 1.2, (u) => u],
  [s.w('gate') + 0.12, 4500, 650, 1.14, s2], [s.w('gate') + 0.45, 4640, 640, 1.08, (u) => u], [s.w('everything') + 0.5, 5900, 600, 0.98], [s.w('years') + 0.35, 7860, 600, 1.0, (u) => u], [s.b + 0.5, 8255, 630, 1.34],
]), (ctx, t, s) => {
  const here = houseShot.cam(t, s).at[0];
  for (const part of [0, 1, 2]) if (Math.abs(here - part * 3000 - 1500) < 2700) ctx.drawImage(houseArt(part), part * 3000, 0);
  if (here < 2200) {
    // you lie on your back, the boots stand on a pillow of their own
    form(ctx, (c) => { c.moveTo(500, 170); c.lineTo(790, 170); c.quadraticCurveTo(770 + 10 * Math.sin(t * 0.9), 420, 800 + 14 * Math.sin(t * 0.9), 660); c.lineTo(500, 660); c.closePath(); }, '#8a6a7c', sh(810, 0, 560, 0, '#ffdcb0', 0.8)); // the curtain, half drawn
    form(ctx, rect(470, 160, 640, 16), '#4a3a50');
    const breath = Math.sin((t - s.a) * 2.4);
    form(ctx, (c) => c.ellipse(1190, 776, 175, 62, -0.03, 0, 7), '#e6dccb', sh(1190, 700, 1190, 790, '#fffaf0', 0.9), sh(1100, 850, 1160, 780, '#7a6a88', 0.6));
    ctx.save(); ctx.translate(1238, 716); ctx.rotate(-Math.PI / 2 + 0.03);
    personS(ctx, 0, 0, 860, { t: 0, ...WHO.you, arms: 'carry', hold: 0.25, nod: 0.3, l: 0.35, r: 1, front: 0.7 });
    ctx.restore();
    form(ctx, (c) => c.ellipse(400, 760, 130, 56, 0.05, 0, 7), '#e6dccb', sh(400, 700, 400, 790, '#fffaf0', 0.9));
    form(ctx, (c) => { c.moveTo(1022, 800); c.bezierCurveTo(1060, 770, 1140, 786, 1190, 780); c.bezierCurveTo(1260, 770, 1330, 760, 1362, 792); c.quadraticCurveTo(1362, 838, 1190, 838); c.quadraticCurveTo(1030, 838, 1022, 800); }, '#e6dccb', sh(1200, 740, 1190, 812, '#fffaf0', 0.8), sh(1100, 860, 1160, 800, '#7a6a88', 0.5)); // the heels sink into the pillow
    // the blanket lies on you, hangs over the edge of the bed and goes up and down
    const top = (u) => mix(616, 652, u) - 13 * breath * Math.sin(Math.PI * Math.min(1, u * 1.7)) + 9 * Math.sin(u * 9 + 0.5);
    const hem = (u) => 936 + 9 * Math.sin(u * 17) + 6 * Math.sin(u * 7 + 1);
    const across = (u) => 572 + 452 * u;
    form(ctx, (c) => { c.moveTo(552, 800); c.quadraticCurveTo(548, 640, across(0.06), top(0.06)); for (let i = 2; i <= 19; i++) c.lineTo(across(i / 20), top(i / 20)); c.quadraticCurveTo(1036, 668, 1034, 770); c.lineTo(1040, hem(1)); for (let i = 20; i >= 0; i--) c.lineTo(546 + 494 * (i / 20), hem(i / 20)); c.closePath(); }, '#7a6a9c', sh(900, 590, 820, 790, '#ffe6c8', 0.85), sh(500, 700, 640, 720, INK, 0.45), sh(700, 960, 720, 800, INK, 0.55));
    for (const [u, lean, wide] of [[0.16, 30, 15], [0.38, 14, 11], [0.57, -10, 17], [0.8, -26, 12]]) form(ctx, (c) => { const fx = across(u); c.moveTo(fx + lean, top(u) + 60); c.quadraticCurveTo(fx + wide, 800, fx + wide * 1.3, hem(u) - 3); c.lineTo(fx - wide, hem(u) - 3); c.quadraticCurveTo(fx - wide * 0.4, 800, fx + lean, top(u) + 60); }, rgba(INK, 0.17));
    form(ctx, (c) => { c.moveTo(across(0), top(0) + 34); c.bezierCurveTo(560, 700, 566, 800, 560, 930); c.lineTo(608, 932); c.bezierCurveTo(612, 800, 604, 700, 622, top(0.1) - 3); c.closePath(); }, '#cbb9c9', sh(640, 600, 570, 760, '#fff0d8', 0.8)); // its edge is turned back
    beam(ctx, [[830, 210], [1010, 210]], [[960, 1000], [1500, 1000]], { a: 0.42, colour: '#ffe6b0' });
    motes(ctx, t, { x: 800, y: 220, w: 620, h: 620, count: 20, seed: 51, a: 0.7 });
  }
  if (here > 2180 && here < 5000) {
    const done = settle(s.w('faucet') + 0.02, s.w('faucet') + 0.3, t);
    form(ctx, limb([[TAP + 100, 640], [TAP + 100, 560], [TAP + 60, 520], [TAP + 14, 548], [TAP + 12, 570]], [13, 13, 13, 13, 11]), '#a9b4bc', sh(TAP + 120, 500, TAP + 40, 600, '#ffffff', 0.9)); // the tap: it dripped, now it does not
    placed(ctx, TAP + 104, 540, 1, mix(-0.7, 0, done), (c) => form(c, (q) => q.roundRect(-34, -20, 68, 20, 9), '#c9a06a', sh(36, 0, -20, 0, '#fff0cc', 0.9)));
    const fall = ((t * 1.7) % 1) ** 2;
    if (done < 0.6) form(ctx, (c) => { c.moveTo(TAP + 12, 566 + 70 * fall); c.quadraticCurveTo(TAP + 26, 592 + 70 * fall, TAP + 12, 596 + 70 * fall); c.quadraticCurveTo(TAP - 2, 592 + 70 * fall, TAP + 12, 566 + 70 * fall); }, '#dff4f0');
    // the gate hung from one hinge, now it is level and shuts
    const lifts = xo(lin(s.w('gate') - 0.05, s.w('gate') + 0.35, t));
    placed(ctx, GATE - 200, 1000, 1, mix(0.17, 0, lifts), (c) => { for (let i = 0; i < 6; i++) { wood(c, 16 + i * 74, -330 + 26 * Math.abs(i - 2.5), 46, 320 - 26 * Math.abs(i - 2.5), '#d9c4a0'); } wood(c, 0, -270, 440, 26, '#c4ab88'); wood(c, 0, -100, 440, 26, '#c4ab88'); form(c, limb([[10, -84], [430, -256]], [12, 12]), '#c4ab88', sh(0, -260, 0, -120, '#fff0cc', 0.6)); });
    wood(ctx, GATE - 244, 660, 40, 350, '#b0a088');
  }
  if (here > 4300) for (const [x, y, off, draw] of BROKEN) {
    if (Math.abs(x - here) > 1500) continue;
    const good = whole(t, s, x);
    placed(ctx, x, y, 1, off * (1 - good) + 0.05 * off * Math.sin(t * 2 + x) * (1 - good), (c) => draw(c, good, t));
  }
  if (here > 2180) {
    const x = youAt(t, s);
    const speed = Math.min(1, Math.abs(youAt(t + 0.05, s) - youAt(t - 0.05, s)) / 60);
    const works = Math.max(1 - lin(s.w('faucet') + 0.2, s.w('faucet') + 0.5, t), settle(s.w('gate') - 0.35, s.w('gate') - 0.1, t) * (1 - lin(s.w('gate') + 0.4, s.w('gate') + 0.6, t)));
    if (works < 0.4) screwdriver(ctx, x + 252, FLOOR - 506, 190, Math.PI - 0.5); // the screwdriver comes along
    longShadow(ctx, x, FLOOR + 30, 660, -0.6, 0.05, INK, 0.45);
    personS(ctx, x, FLOOR + 34, 680, { t, ...WHO.you, ph: x / (STRIDE * 680), amp: 0.9 * speed, bow: 0.001 + 0.16 * works, arms: 'pull', act: 0.5, nod: -0.25 * works, l: 0.4, r: 1 });
  }
}, (t, s) => [960, 540, 1450, 0.44, INK]);
/** The pillow under the boots, and the door at the end of the ride */
export const pillow = houseShot.on([[1015, 714], [1365, 714], [1365, 838], [1015, 838]]);
export const hallDoor = houseShot.on([[8180, 300], [8560, 300], [8560, FLOOR], [8180, FLOOR]]);
/** The envelope on its way to become the pillow */
export function envelopeToPillow(ctx, { x, y, w, h }, share) {
  const r = mix(0.02, 0.48, share) * Math.min(w, h);
  form(ctx, (c) => c.roundRect(x - w / 2, y - h / 2, w, h, r), '#e6dccb', sh(x + w * 0.6, y - h * 0.6, x - w * 0.1, y + h * 0.3, '#fffaf0', 0.85), sh(x - w * 0.6, y + h * 0.7, x, y, '#8a7a8c', 0.55));
  if (share < 0.5) form(ctx, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x, y - h * 0.05]], rgba('#f0b83c', 1 - 2 * share), orb(x, y - h * 0.4, w * 0.5, P.g0, 0.9));
}
