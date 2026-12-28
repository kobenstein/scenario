// Place 17 at the hospital, rows 2.21 to 2.23 and 2.28: quiet, at night, a reading lamp. You in the corridor, the bed behind the glass, the bandage that does not close, the two hands.
import {
  art, blob, clamp, form, H, halo, kf, limb, lin, memo, mix, orb, osc, personF, personS, plate, prng, q4, ring, rgba, s2, scaled, sh, spline, type, W, xo,
} from '../../../../bausatz/index.mjs';
import { aim, hand, handAt, handInHand, handPath, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line, lit } from './line.mjs';
import { AMBER, LINE, WHO } from './look.mjs';
import { ALL, arm, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { smooth } from './s2a_bottle.mjs';
import { coil, lying } from './s2a_tape.mjs';
import { onceAgain, STANDS as LAST_BOTTLE } from './s2a_drink.mjs';

export const GLOVE = { ...WHO.you.look, skin: ['#7fcdb8', '#ecfff4', '#1d6664'] };
const LAVENDER = WHO.inBed.look.coat;
const SHEET = ['#a9a4c8', '#fff1dc', '#4b4a78'];

// ── the bed. Origin = middle of the floor under it, 1000 units = its length, head end on the right ──
const bedArt = () => memo('2a bed', () => art('2a bed', 1240, 760, (c) => {
  c.translate(120, 700);
  const pipe = (points, r = 9) => form(c, limb(points, points.map(() => r)), '#8d9bb0', sh(0, points[0][1] - 40, 0, points[0][1] + 60, '#f6efe0', 0.35), sh(points[0][0] - 12, 0, points[0][0] + 4, 0, '#33406a', 0.6));
  for (const x of [70, 930]) { pipe([[x, -250], [x, -28]]); form(c, (q) => q.arc(x, -20, 20, 0, 7), '#2b3560', orb(x - 6, -26, 14, '#8d9bb0', 0.7)); }
  form(c, box(20, -270, 960, 34), '#5d6a92', sh(0, -274, 0, -236, '#c9cfe6', 0.6));
  pipe([[24, -210], [24, -430], [24, -470]], 12);
  pipe([[982, -210], [982, -500], [982, -560]], 12);
  form(c, (q) => q.roundRect(966, -560, 34, 330, 14), '#6d5f8a', sh(960, 0, 990, 0, AMBER.light, 0.6));
  form(c, (q) => blob(q, [[14, -300], [30, -352], [500, -360], [960, -352], [988, -300], [960, -262], [500, -256], [30, -262]]), '#c9c2d8', sh(0, -370, 0, -310, '#fff4e0', 0.85), sh(0, -240, 0, -300, '#5a5688', 0.7));
  form(c, (q) => blob(q, [[740, -356], [752, -420], [830, -440], [930, -436], [976, -396], [964, -350], [850, -340]]), '#e4dcea', sh(980, -460, 820, -380, '#fff4dc', 0.9), sh(740, -330, 840, -390, '#7a74a4', 0.7));
}));
/** With somebody in it: breath makes the blanket rise a little */
export function bed(ctx, x, y, long, t, { hand: showHand = true } = {}) {
  const k = long / 1000;
  scaled(ctx, x, y, k, (c) => {
    c.drawImage(bedArt(), -620, -700, 1240, 760);
    const breath = 5 * Math.sin(t * 1.5);
    form(c, box(40, -700, 460, 420), null, (p) => scaled(p, -300, -388, 1, (q) => personS(q, 0, 0, 690, { t, look: WHO.inBed.look, hair: WHO.inBed.hair, arms: 'none', flip: true, l: 0.1, r: 1, nod: -0.12 }), Math.PI / 2));
    const top = [[-492, -300], [-486, -396], [-420, -430], [-300, -420], [-160, -446], [-30, -470 - breath], [70, -484 - breath], [128, -452 - breath * 0.6], [150, -392], [146, -320], [120, -270], [-100, -258], [-460, -262]];
    form(c, (q) => blob(q, top), '#5b569a', sh(150, -520, -40, -380, '#d9cdf0', 0.8), sh(-480, -240, -260, -360, '#262a5c', 0.75));
    for (const [from, via, to] of [[[120, -450], [40, -400], [-60, -268]], [[40, -478], [-80, -400], [-210, -266]], [[-300, -418], [-330, -350], [-390, -268]]]) form(c, limb([from, [via[0], via[1] - breath * 0.4], to], [2, 9, 3]), '#3f3d7c');
    form(c, (q) => blob(q, [[92, -476 - breath], [150, -440], [170, -380], [160, -300], [128, -292], [118, -380], [84, -446 - breath]]), '#efe6f2', sh(190, -460, 110, -380, '#fffaf0', 0.8), sh(80, -290, 140, -380, '#8c84b4', 0.6));
    if (showHand) arm(c, WHO.inBed.look, [236, -410], [16, -470 - breath], { bend: -1, rim: 1, thumb: 1, turn: Math.PI + 0.12, lit: 0.9, cuff: 26 });
  });
}
const lampLight = (ctx, x, y, r, a = 1) => { halo(ctx, x, y, r, AMBER.light, 0.62 * a, { flat: 0.8, grain: 0.2 }); halo(ctx, x, y, r * 0.45, AMBER.core, 0.5 * a, { grain: 0.1 }); };

// ── 2.21 · the corridor ──
const PANE = [820, 150, 960, 560];
const IV = { x: 940, y: 214, h: 188 }; // the bottle on its hook, upside down: x, y = its foot, which is on top
const corridor = () => memo('2a corridor', () => art('2a corridor', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('corridor', W + 120, H + 120, [1360, 560], 1000, [[0, '#0a1230'], [0.4, '#17305a'], [0.75, '#33607c'], [1, '#6f9c98']], { low: 0.08, high: 0.75, seed: 141 }), 0, 0);
  c.translate(60, 60);
  form(c, box(-60, 700, W + 120, 14), '#0f2144', sh(0, 698, 0, 714, '#7fb0b4', 0.6));
  c.drawImage(litPlate('corridor floor', W + 120, 260, [1360, 20], 820, [[0, '#091028'], [0.5, '#1f3e5e'], [1, '#c08a62']], { flat: 0.4, low: 0.08, high: 0.95, seed: 142 }), -60, 900);
  form(c, box(-60, 884, W + 120, 18), '#0a1634', sh(0, 882, 0, 900, '#5f94a4', 0.5));
  // the door on the left of the pane, half in the picture of the number
  form(c, box(470, 96, 268, 790), '#1f4668', sh(740, 0, 520, 0, '#6fa4ac', 0.5), sh(0, 900, 0, 400, '#0f2144', 0.6));
  form(c, box(488, 114, 232, 772), '#2a5a78', sh(720, 0, 560, 0, '#8fc0bc', 0.45), sh(0, 890, 0, 500, '#12284c', 0.6));
  form(c, (q) => q.roundRect(678, 520, 16, 90, 8), '#c9d6da', sh(0, 520, 0, 610, '#5a7490', 0.7));
}));
const behindGlass = () => memo('2a room behind', () => art('2a room behind', PANE[2], PANE[3], (c) => {
  c.drawImage(litPlate('room behind', PANE[2], PANE[3], [760, 190], 560, [[0, '#1c1c46'], [0.35, '#4d3f6c'], [0.7, '#b07a6c'], [1, '#ffd49a']], { low: 0.06, high: 0.95, power: 1.2, seed: 143 }), 0, 0);
  form(c, box(0, 486, PANE[2], 80), '#2b2552', sh(PANE[2], 480, 300, 540, '#c98a6c', 0.6));
}));
/** foot = where its pole ends */
const lampStand = (c, x, y, foot = y + 250) => {
  form(c, limb([[x, foot], [x, y + 40], [x - 26, y - 20], [x - 70, y - 26]], [6, 6, 6, 6]), '#5a4a5c', sh(x - 14, 0, x + 2, 0, AMBER.light, 0.7));
  form(c, [[x - 118, y + 18], [x - 88, y - 44], [x - 46, y - 40], [x - 34, y + 22]], '#d98a50', sh(x - 76, y + 30, x - 76, y - 30, AMBER.core, 0.9));
};
/** Water runs off the coat and stands in a puddle */
function drips(ctx, t, x, y) {
  form(ctx, (c) => blob(c, [[-150, 2], [-96, -12], [-20, -8], [70, -17], [150, -9], [236, -3], [250, 9], [150, 15], [96, 25], [10, 20], [-70, 27], [-138, 16]].map(([a, b]) => [x + a, y + 4 + b])), '#1b3c60', sh(x + 270, 0, x + 60, 0, '#c98f70', 0.75), sh(0, y + 34, 0, y + 2, '#0c1a3a', 0.6));
  for (let i = 0; i < 3; i++) {
    const age = (t * 0.9 + i * 0.37) % 1;
    form(ctx, (c) => c.ellipse(x - 60 + 66 * i, y + 4, 8 + 44 * age, 2 + 6 * age, 0, 0, 7), null, (c) => { c.globalAlpha *= 0.35 * (1 - age); c.fillStyle = '#d8f0f4'; c.fillRect(0, 0, W, H); });
    const fall = (t * 0.9 + i * 0.37 + 0.24) % 1;
    if (fall < 0.32) form(ctx, (c) => c.ellipse(x - 60 + 66 * i, mix(y - 230, y, (fall / 0.32) ** 2), 3.4, 7, 0, 0, 7), '#d8f0f4');
  }
}
const YOU = { x: 330, y: 984, h: 800 };
export function corridorNight(ctx, t, s, { bag = true } = {}) {
  const [seventeen, hospital, somebody] = [s.w('seventeen'), s.w('a hospital'), s.w('somebody')];
  const near = 1 + 0.16 * s2(lin(hospital - 0.3, s.b + 0.1, t));
  form(ctx, ALL, '#0a1230');
  scaled(ctx, 1240 * (1 - near), 470 * (1 - near), near, (c) => {
    c.drawImage(corridor(), -60, -60);
    const [x, y, w, h] = PANE;
    form(c, box(x - 26, y - 26, w + 52, h + 52), '#1f4668', sh(x + w, y + h + 30, x + w - 200, y + 200, '#e0a878', 0.5), sh(x, y - 30, x + 100, y + 100, '#8fc0bc', 0.5));
    const wakes = s2(lin(hospital - 0.35, hospital + 0.25, t)); // the lamp is turned up
    form(c, box(x, y, w, h), '#1c1c46', (q) => {
      q.drawImage(behindGlass(), x, y);
      q.fillStyle = rgba('#14143a', Math.round(110 * (1 - wakes)) / 200);
      q.fillRect(x, y, w, h);
      lampLight(q, x + 760, y + 200, 420, 0.4 + 0.6 * wakes);
      lampStand(q, x + 876, y + 176);
      bed(q, x + 500, y + h - 26, 740, t);
      // the stand with the bottle
      form(q, limb([[IV.x + 46, y + h - 20], [IV.x + 46, 190], [IV.x, 186]], [5, 5, 4]), '#aab6cc', sh(IV.x + 56, 0, IV.x + 42, 0, '#3a4470', 0.6));
      if (bag) hanging(q, t, IV, s2(lin(s.a + 0.62, s.a + 1.2, t)));
      // the pane mirrors the corridor a little, beside the bottle, not on it
      for (const [a, b] of [[430, 80], [550, 26]]) form(q, [[x + a, y], [x + a + b, y], [x + a + b - 210, y + h], [x + a - 210, y + h]], null, (p) => { p.globalAlpha *= 0.1; p.fillStyle = '#d8f4f4'; p.fillRect(x, y, w, h); });
      form(q, box(x, y, w, h), rgba('#ffd9a8', 0.02));
    });
    form(c, box(x + w * 0.5 - 7, y, 14, h), '#1f4668', sh(x + w * 0.5 + 9, 0, x + w * 0.5 - 4, 0, '#e0a878', 0.6));
    // the number on the door
    const shown = xo(lin(seventeen - 0.12, seventeen + 0.3, t));
    form(c, (q) => q.roundRect(508, 214, 192, 190, 16), '#12284c', sh(0, 210, 0, 410, '#5f94a4', 0.25));
    if (shown > 0) form(c, box(508, 214, 192, 190), null, (q) => type(q, '17', 604, 366 + 190 * (1 - shown), { size: 176, align: 'center', color: '#dff5e4' }));
    // light through the pane on the floor
    form(c, [[x - 60, 905], [x + w + 30, 905], [x + w + 260, H + 60], [x - 330, H + 60]], null, (q) => { q.globalAlpha *= 0.3 + 0.25 * wakes; sh(0, 880, 0, 1200, AMBER.light, 1)(q); });
    contact(c, YOU.x + 6, YOU.y + 4, 170, '#050a1c', 0.8, 0.16);
    drips(c, t, YOU.x, YOU.y);
    personF(c, YOU.x + 3 * osc(t, 1, 1), YOU.y, YOU.h, { t, look: WHO.you.look, hair: WHO.you.hair, back: 1, away: 1 - 0.35 * s2(lin(hospital - 0.2, somebody, t)), arms: 'down', nod: -0.2 * s2(lin(somebody - 0.2, somebody + 0.5, t)), l: 0, r: 1, shade: 0.75 });
  });
}
/** The bottle upside down: x, y = its foot on top. tube 0..1 = how far its thin tube has run down to the bed */
function hanging(ctx, t, { x, y, h }, tube) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.PI);
  smooth(ctx, 0, 0, h, { t, turned: 1.15, water: 0.5 });
  ctx.restore();
  const neck = y + h;
  const whole = spline([[x, neck - 4], [x + 3, neck + 70], [x + 40, neck + 130], [x + 180, neck + 118]], 40);
  const shown = whole.slice(0, Math.ceil(tube * whole.length));
  if (shown.length > 2) form(ctx, limb(shown, shown.map(() => 2)), '#cfe8ea');
  const fall = (t * 1.1) % 1;
  if (tube >= 1) form(ctx, (c) => c.arc(x, neck + 4 + 54 * fall ** 2, 3 * Math.sin(Math.PI * fall) ** 0.5, 0, 7), '#f2ffff');
}

/** 2.20 → 2.21: the kitchen sinks, the bottle goes up, turns over and hangs on the stand beside the bed */
export function upToTheWard(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = (H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => onceAgain(c, t, s, { lastBottle: false, itsShadow: 1 - s2(lin(0.04, 0.24, u)) })), sheet(1, (c) => corridorNight(c, t, next, { bag: false }))];
  ctx.drawImage(fresh, 0, y - H - 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y - 50, W + 120, 56), '#0a1230', sh(0, y + 8, 0, y - 20, '#8fc0bc', 0.6));
  const turn = Math.PI * s2(lin(0.12, 0.95, u));
  const h = mix(LAST_BOTTLE.h, IV.h, share);
  // it turns round its middle
  const [ax, ay] = [LAST_BOTTLE.x, LAST_BOTTLE.y - LAST_BOTTLE.h / 2];
  const middle = [mix(ax, IV.x, share), mix(ay, IV.y + IV.h / 2, share)];
  const foot = [middle[0] - Math.sin(turn) * h * 0.5, middle[1] + Math.cos(turn) * h * 0.5];
  ctx.save();
  ctx.translate(...foot);
  ctx.rotate(turn);
  smooth(ctx, 0, 0, h, { t, turned: 1.15 * s2(lin(0.05, 0.6, u)), water: mix(0.66, 0.5, share) });
  ctx.restore();
}

// ── 2.22 · the knee and the zip ──
const X0 = 250;
const X1 = 1700;
const seam = (x) => 520 - 116 * Math.max(0, Math.sin((Math.PI * (x - 60)) / 1800)) ** 1.4;
const knee = () => memo('2a knee', () => art('2a knee', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('sheet', W + 120, H + 120, [1260, 260], 720, [[0, '#2a2c5c'], [0.4, '#4b4980'], [0.75, '#a896b8'], [1, '#ffe3bd']], { low: 0.08, high: 0.96, seed: 144 }), 0, 0);
  c.translate(60, 60);
  for (const [a, b, d] of [[[-60, 150], [340, 90], [700, -60]], [[1300, 1140], [1560, 960], [1980, 900]], [[-60, 980], [260, 1010], [520, 1140]]]) form(c, limb([a, b, d], [6, 34, 6]), '#6f6aa0', sh(0, b[1] + 60, 0, b[1] - 50, '#efe0ea', 0.55));
  // trousers left and right of the bandage
  const leg = [[-80, 420], [200, 330], [560, 226], [960, 196], [1360, 226], [1720, 330], [2000, 430], [2000, 860], [1720, 860], [1360, 872], [960, 880], [560, 872], [200, 860], [-80, 860]];
  form(c, limb([[-80, 930], [960, 960], [2000, 930]], [30, 60, 30]), '#2b2a58');
  form(c, (q) => blob(q, leg), LAVENDER[0], sh(0, 180, 0, 420, LAVENDER[1], 0.85), sh(0, 920, 0, 560, LAVENDER[2], 0.85));
  // the bandage: gauze in slanting turns
  const gauze = [[176, 352], [560, 214], [960, 182], [1360, 214], [1744, 352], [1760, 600], [1740, 868], [1360, 888], [960, 896], [560, 888], [180, 868], [160, 600]];
  form(c, (q) => blob(q, gauze), '#cec3bb', (q) => {
    for (let i = 0; i < 13; i++) {
      const x = 80 + i * 142;
      form(q, [[x, 100], [x + 150, 100], [x + 20, 960], [x - 130, 960]], i % 2 ? '#e6ddd0' : '#d6cabf', sh(x - 60, 0, x + 60, 0, '#8d8098', 0.35));
    }
    q.strokeStyle = 'rgba(120,104,130,.24)';
    q.lineWidth = 2;
    for (let i = 0; i < 62; i++) { q.beginPath(); q.moveTo(100 + i * 30, 100); q.lineTo(-30 + i * 30, 960); q.stroke(); }
    for (let i = 0; i < 30; i++) { q.beginPath(); q.moveTo(100, 170 + i * 26); q.quadraticCurveTo(960, 90 + i * 28, 1800, 170 + i * 26); q.stroke(); }
  }, sh(0, 160, 0, 420, '#fffaf0', 0.8), sh(0, 930, 0, 470, '#4a4276', 0.9), sh(120, 0, 760, 0, '#4a4276', 0.6));
}));
/** open(x) = 0..1, how far the zip gapes at x */
function zip(ctx, t, slider, open) {
  const steps = Array.from({ length: 96 }, (_, i) => mix(X0, X1, i / 95));
  const gap = (x) => 78 * open(x) * Math.sin(Math.PI * clamp((x - X0) / (X1 - X0), 0.02, 0.98)) ** 0.5;
  const edge = (side, more = 0) => steps.map((x) => [x, seam(x) + side * (gap(x) + more)]);
  // the tape of the zip on the gauze
  form(ctx, [...edge(-1, 46), ...edge(1, 46).reverse()], '#8a80b4', sh(0, 330, 0, 480, '#ddd2f2', 0.6), sh(0, 620, 0, 480, '#443f78', 0.6));
  form(ctx, [...edge(-1), ...edge(1).reverse()], '#1c1238', (c) => { // what lies under it: dark, and a glimmer of the germs
    const random = prng(145);
    for (let i = 0; i < 70; i++) {
      const [x, off, r] = [mix(X0 + 40, X1 - 40, random()), (random() - 0.5) * 110, 7 + 13 * random()];
      form(c, (q) => q.arc(x + 4 * osc(t, 1, i), seam(x) + off, r, 0, 7), '#5a3f96', orb(x - r * 0.3, seam(x) + off - r * 0.4, r * 0.8, '#cdb4ff', 0.7));
    }
  }, sh(0, 380, 0, 470, '#0c0820', 0.6));
  steps.forEach((x, i) => { // the teeth: together they mesh, apart every one stands alone
    for (const side of [-1, 1]) {
      if (i % 2 === (side > 0 ? 1 : 0)) continue;
      const [y, g] = [seam(x), gap(x)];
      const inner = y + side * (g - 9);
      form(ctx, box(x - 6.4, Math.min(inner, inner + side * 27), 12.8, 27), '#e2b25a', sh(x - 8, 0, x + 5, 0, '#fff3cf', 0.9), sh(0, Math.max(inner, inner + side * 27) + 6, 0, y, '#6a4430', 0.45));
    }
  });
  const y = seam(slider);
  const slope = Math.atan2(seam(slider + 20) - seam(slider - 20), 40);
  scaled(ctx, slider, y, 1, (c) => {
    contact(c, 0, 26, 80, '#3a3060', 0.6, 0.5);
    form(c, (q) => blob(q, [[-52, -44], [10, -50], [54, -24], [54, 24], [10, 50], [-52, 44], [-38, 0]]), '#c9ced8', sh(0, -56, 0, 10, '#ffffff', 0.95), sh(0, 60, 0, 0, '#4a5478', 0.85));
    form(c, (q) => q.roundRect(-14, -14, 44, 28, 10), '#8d97ae', sh(0, -16, 0, 8, '#ffffff', 0.7));
    form(c, (q) => q.roundRect(16, -11, 116, 22, 11), '#b9c0cf', sh(0, -14, 0, 6, '#ffffff', 0.9), sh(0, 16, 0, 0, '#4a5478', 0.6));
  }, slope);
  return [slider + Math.cos(slope) * 104, y + Math.sin(slope) * 104];
}
const zipMoves = (t, s) => {
  const [knee1, wound, wont, close] = [s.w('knee'), s.w('the wound'), s.w('won\'t'), s.w('close')];
  const slider = kf(t, [[knee1 - 0.42, X0 + 60], [wound + 0.02, X1 - 210, s2], [wound + 0.2, X1 - 210], [wont - 0.02, X0 + 70, s2], [wont + 0.06, X0 + 70], [close + 0.06, X1 - 210, s2], [close + 0.3, X1 - 230, s2]]);
  const [first, second] = [lin(wound - 0.32, wound + 0.3, t), lin(close - 0.24, close + 0.42, t)];
  return { slider, wont, first, second };
};
export function kneeZip(ctx, t, s, { bare = false } = {}) {
  const { slider, wont, first, second } = zipMoves(t, s);
  const near = 1 + 0.05 * lin(s.a, s.b, t);
  form(ctx, ALL, '#2a2c5c');
  let tab;
  scaled(ctx, 960 * (1 - near), 500 * (1 - near), near, (c) => {
    c.drawImage(knee(), -60, -60);
    const round = t < wont + 0.03 ? first : second;
    const until = mix(X0 - 80, X1 + 160, round ** 1.5); // so far it has opened again behind the slider
    const open = (x) => {
      const ahead = s2(clamp((x - slider + 20) / 90)); // in front of the slider it is still open
      const behind = 1 - s2(clamp((x - until + 80) / 90));
      return Math.max(ahead, behind);
    };
    tab = zip(c, t, slider, open);
    if (!bare) pullHand(c, t, tab);
  });
  return [mix(960, tab[0], near), mix(500, tab[1], near)];
}
const PULL = { size: 560, look: WHO.you.look, pose: POSE.pinch, yaw: 58, pitch: 0.6, roll: -46, l: 0.3, r: 0.9, top: 0.8, shade: 0.7 };
const [PULL_ARM, PULL_WAY] = [1700, -0.54]; // its arm: long enough to leave the picture, and in which direction
function pullHand(ctx, t, [tx, ty]) {
  const [x, y] = aim([tx + 12, ty - 6], 'grip', PULL.size, PULL);
  hand(ctx, x, y, PULL.size, { ...PULL, t, elbow: [x + PULL_ARM * Math.cos(PULL_WAY), y + PULL_ARM * Math.sin(PULL_WAY)] });
}

/** 2.21 → 2.22: through the pane, down to the blanket. Its fold is the seam of the zip */
export function toTheKnee(ctx, u, { before, after }) {
  const share = q4(u);
  const old = sheet(0, before);
  const k = mix(1, 5.2, share);
  const place = [1180, 505]; // the fold of the blanket
  const [x, y] = [mix(place[0], 960, share), mix(place[1], 470, share)];
  scaled(ctx, x - place[0] * k, y - place[1] * k, k, (c) => c.drawImage(old, 0, 0));
  // from the fold the close picture opens upwards and downwards, like cloth that is pulled apart
  const open = s2(lin(0.34, 1, u));
  if (open <= 0) return;
  const next = sheet(1, after);
  const half = (side) => Array.from({ length: 41 }, (_, i) => { const px = -60 + i * 51; return [px, seam(clamp(px, 0, W)) + side * mix(760, 2600, open ** 6) * open * (0.35 + 0.65 * Math.sin((Math.PI * (i + 4)) / 48))]; });
  form(ctx, [...half(-1), ...half(1).reverse()], null, (c) => c.drawImage(next, 0, 0));
  if (open < 0.98) for (const side of [-1, 1]) form(ctx, limb(half(side), half(side).map(() => 16 * (1 - open)), 41), '#efe6f2', sh(0, 0, 0, H, '#8c84b4', 0.4));
}

// ── 2.23 · two hands ──
const linen = () => memo('2a linen', () => art('2a linen', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('linen', W + 120, H + 120, [1200, 330], 680, [[0, '#26295a'], [0.4, '#57538a'], [0.75, '#bda8bd'], [1, '#ffe9c8']], { flat: 0.7, low: 0.06, high: 0.97, seed: 146 }), 0, 0);
  c.translate(60, 60);
  for (const [a, b, d, r] of [[[-120, 780], [480, 860], [1000, 1200], 44], [[2040, 640], [1560, 900], [1300, 1200], 48], [[-120, 330], [240, 430], [560, 440], 26], [[2040, 250], [1700, 380], [1440, 400], 24]]) {
    // a fold: a soft valley in the shadow and beside it the ridge that catches the lamp
    form(c, limb([a, b, d].map(([px, py]) => [px, py + r]), [r * 1.6, r, 1]), '#3c3b74', sh(0, b[1] + r * 3, 0, b[1], '#4b4880', 0.9));
    form(c, limb([a, b, d], [r * 1.2, r * 0.7, 1]), '#4e4a84', sh(0, b[1] - r * 1.6, 0, b[1] + r * 0.5, '#8d84b0', 0.6));
  }
}));
/** Three times the same two hands, earlier: each is painted once, 720×400 */
const EARLIER = ['cinema', 'beach', 'swing'];
const earlier = (name) => memo(`2a earlier ${name}`, () => art(`2a earlier ${name}`, 720, 400, (c) => {
  const other = { look: { ...WHO.inBed.look } };
  const both = (x, y, size, roll) => handInHand(c, x, y, size, { yaw: 50, roll, u: 1, holder: { look: WHO.you.look }, held: other, l: 0.4, r: 0.9, top: 0.6 });
  if (name === 'cinema') {
    c.drawImage(plate(720, 400, (x, y) => 0.1 + 0.8 * Math.exp(-(((x - 430) / 300) ** 2) - ((y + 30) / 260) ** 2), [[0, '#0d1230'], [0.5, '#2a3f78'], [1, '#b7d3ea']], { seed: 1 }), 0, 0);
    for (let i = 0; i < 6; i++) form(c, (q) => { q.roundRect(-30 + i * 136, 190 + 8 * (i % 2), 118, 260, 40); }, '#43204c', sh(0, 180, 0, 260, '#a06aa8', 0.7));
    form(c, box(-10, 316, 740, 100), '#2b1636', sh(0, 312, 0, 350, '#8a5a94', 0.7));
    both(370, 270, 330, 84);
  } else if (name === 'beach') {
    c.drawImage(plate(720, 400, (x, y) => (y < 170 ? 0.52 + y / 420 : y < 236 ? 0.32 + 0.1 * Math.sin(y * 0.6 + x * 0.02) : 0.86 + 0.1 * Math.sin(x * 0.02 + y * 0.05)), [[0, '#1c5a78'], [0.35, '#3f97a4'], [0.6, '#9fd8d4'], [0.8, '#f0d2a0'], [1, '#ffe9c0']], { seed: 2 }), 0, 0);
    form(c, (q) => q.arc(560, 90, 40, 0, 7), '#fff6d8');
    form(c, limb([[-20, 240], [200, 232], [430, 244], [740, 234]], [4, 9, 6, 9]), '#f6fbf4');
    both(370, 236, 330, 96);
  } else {
    c.drawImage(plate(720, 400, (x, y) => 0.95 - y / 640, [[0, '#4f9a6c'], [0.45, '#8fcf9c'], [1, '#e4f5d0']], { seed: 3 }), 0, 0);
    form(c, (q) => blob(q, [[-40, 320], [160, 270], [420, 300], [760, 262], [760, 460], [-40, 460]]), '#3f8a5c', sh(0, 260, 0, 380, '#b9e59a', 0.6));
    for (const x of [150, 590]) { form(c, limb([[x - 14, -20], [x, 420]], [5, 5]), '#7a5a4c'); for (let i = 0; i < 15; i++) form(c, (q) => q.ellipse(x - 13 + i * 0.95, i * 30, 5, 13, 0, 0, 7), '#8d9bb0', sh(x - 20, 0, x, 0, '#f4fbff', 0.7)); }
    both(370, 230, 330, 84);
  }
}));
const YOURS = { x: 600, y: 668, size: 600 };
const reachOut = (t, s) => {
  const [held, now, pull, gloves] = [s.w('that hand'), s.w('now'), s.w('pull'), s.w('gloves')];
  const back = s2(lin(now - 0.1, now + 0.6, t)); // it draws back
  return {
    held, back,
    brings: s2(lin(now + 0.1, pull, t)), // the other hand comes with the glove …
    on: s2(lin(pull - 0.1, gloves + 0.5, t)), // … pulls it on …
    lets: s2(lin(gloves + 0.52, gloves + 0.95, t)), // … and goes
    x: YOURS.x + 46 * s2(lin(held - 0.4, held + 0.3, t)) - 170 * back + 4 * osc(t),
    y: YOURS.y - 92 * back + 5 * osc(t, 1, 1),
    options: { size: YOURS.size, pose: mixPose(mixPose(POSE.relaxed, POSE.pat, 0.6), POSE.open, 0.75 * back), yaw: 180 + 6 * back, pitch: 0.6, roll: 80 - 26 * back, t, l: 0.25, r: 0.95, top: 0.6, shade: 0.75 },
  };
};
/** Middle of the gloved palm on the screen */
export const palmAt = (t, s) => { const m = reachOut(t, s); const near = 1 + 0.04 * lin(s.a, s.b, t); return [960 + (m.x - 960) * near, 640 + (m.y - 640) * near]; };
/** The same hand k times as large, its place at [x, y]: size, way = the direction from the arm to the fingertips, path = its outline */
export function gloveAt(t, s, [x, y], k) {
  const m = reachOut(t, s);
  const size = m.options.size * k * (1 + 0.04 * lin(s.a, s.b, t));
  const options = { ...m.options, plain: true, girth: 1.06, elbow: [x - 1.83 * size, y + 0.55 * size] };
  const { palm, wrist } = handAt(x, y, size, options);
  const long = Math.hypot(palm[0] - wrist[0], palm[1] - wrist[1]);
  return { palm, size, way: [(palm[0] - wrist[0]) / long, (palm[1] - wrist[1]) / long], path: handPath(x, y, size, options) };
}
export function twoHands(ctx, t, s, { yours = true } = {}) {
  const m = reachOut(t, s);
  form(ctx, ALL, '#26295a');
  const near = 1 + 0.04 * lin(s.a, s.b, t);
  scaled(ctx, 960 * (1 - near), 640 * (1 - near), near, (c) => {
    c.drawImage(linen(), -60, -60);
    // the thousand times before pass by
    const run = lin(m.held - 0.3, m.held + 2.35, t);
    if (run > 0 && run < 1) EARLIER.forEach((name, i) => {
      const x = mix(W + 60 + i * 760, -2300 + i * 760, 0.5 * run + 0.5 * s2(run));
      if (x < -800 || x > W + 80) return;
      const [y, tilt] = [58 + 10 * osc(t, 1, i), 0.025 * (i - 1) + 0.01 * osc(t, 1, i + 2)];
      c.save();
      c.translate(x + 370, y + 220);
      c.rotate(tilt);
      form(c, box(-374, -200, 760, 448), rgba('#2a2850', 0.35));
      form(c, box(-384, -222, 768, 448), '#f1e6d6', sh(0, 260, 0, 100, '#a894a8', 0.4));
      c.drawImage(earlier(name), -360, -200, 720, 400);
      c.restore();
    });
    // the other hand waits
    const waits = [1390 + 3 * osc(t, 1, 3), 700 + 4 * osc(t, 1, 3)];
    contact(c, waits[0] + 40, waits[1] + 60, 330, '#3a3568', 0.65, 0.34);
    hand(c, ...waits, 560, { look: WHO.inBed.look, side: 'left', pose: mixPose(POSE.limp, POSE.relaxed, 0.55 + 0.35 * s2(lin(s.w('gloves') + 0.1, s.w('gloves') + 0.6, t))), yaw: 176, pitch: 0.6, roll: -74, t: t * 0.6, l: 0.6, r: 0.5, top: 0.8, shade: 0.7, elbow: [2200, 900] });
    if (yours) yourHand(c, m);
  });
}
const TUG = { size: 560, look: WHO.you.look, side: 'left', pose: POSE.pinch3, yaw: -40, pitch: 0.5, roll: -34, l: 0.25, r: 0.95, top: 0.6, shade: 0.75 };
/** Your hand, and over it the glove: a whole empty glove slides from the fingertips to the wrist, its rim in the grip of your other hand */
function yourHand(ctx, m) {
  const { size, ...options } = m.options;
  contact(ctx, m.x - 20, m.y + 70, 340, '#3a3568', 0.6 * (1 - 0.6 * m.back), 0.32);
  const bare = { ...options, look: WHO.you.look, elbow: [m.x - 1100, m.y + 330] };
  if (m.brings <= 0) { hand(ctx, m.x, m.y, size, bare); return; }
  const { palm, wrist } = handAt(m.x, m.y, size, bare);
  const long = Math.hypot(wrist[0] - palm[0], wrist[1] - palm[1]);
  const [dx, dy] = [(wrist[0] - palm[0]) / long, (wrist[1] - palm[1]) / long]; // from the palm down the arm
  const cuff = long + 0.05 * size;
  const off = size * mix(1.16, 0, m.on);
  const from = [360 * (1 - m.brings), 900 * (1 - m.brings)]; // it comes from below
  const place = (a, b) => [m.x + dx * (a - off) - dy * b + from[0], m.y + dy * (a - off) + dx * b + from[1]];
  const wide = size * kf(m.on, [[0, 0.17], [0.3, 0.22], [0.55, 0.29], [0.8, 0.25], [1, 0.165]]); // the hand stretches the opening
  const rim = (more, bow = 0.05) => Array.from({ length: 21 }, (_, i) => i / 10 - 1).map((v) => place(cuff + more + bow * size * (1 - v * v), wide * v));
  // what is not inside yet
  if (m.on < 1) form(ctx, [...rim(0, 0), place(9 * size, 9 * size), place(9 * size, -9 * size)].map(([px, py], i) => (i === 0 || i === 20 ? place(cuff, (i ? 3 : -3) * size) : [px, py])), null, (c) => hand(c, m.x, m.y, size, bare));
  else hand(ctx, m.x, m.y, size, bare);
  const [gx, gy] = [m.x - dx * off + from[0], m.y - dy * off + from[1]];
  const glove = { ...bare, look: GLOVE, plain: true, girth: 1.06, sleeve: false, elbow: [gx - 1100, gy + 330] };
  const skin = GLOVE.skin;
  form(ctx, [place(-9 * size, -9 * size), place(cuff, -9 * size), place(cuff, 9 * size), place(-9 * size, 9 * size)], null, (c) => hand(c, gx, gy, size, glove));
  const deep = size * mix(0.05, 0.3, clamp((wide / size - 0.165) / 0.1)); // so far the stretched cuff reaches up the glove
  form(ctx, [place(cuff - deep, -wide * 0.86), ...rim(0), place(cuff - deep, wide * 0.86)], skin[0], sh(...place(cuff + 0.1 * size, 0), ...place(cuff - 0.16 * size, 0), skin[2], 0.5));
  form(ctx, limb(rim(-0.012 * size), Array(21).fill(0.022 * size), 21), skin[0], sh(...place(cuff - 0.03 * size, 0), ...place(cuff + 0.07 * size, 0), skin[1], 0.9));
  if (m.lets >= 1) return;
  const pinch = place(cuff - 0.02 * size, wide * 0.7);
  const [x, y] = aim([pinch[0] + 260 * m.lets, pinch[1] + 900 * m.lets], 'grip', TUG.size, TUG);
  hand(ctx, x, y, TUG.size, { ...TUG, pose: mixPose(TUG.pose, POSE.relaxed, s2(clamp(m.lets * 3))), t: options.t, elbow: [x + 260, y + 1300] });
}

/** 2.22 → 2.23: fresh linen is drawn over the knee, your hand stays where it is and lets go of the slider */
export function overTheSheet(ctx, u, { t, s }, next) {
  const share = q4(u);
  let tab = [0, 0];
  const old = sheet(0, (c) => { tab = kneeZip(c, t, s, { bare: true }); });
  ctx.drawImage(old, 0, 0);
  const fresh = sheet(1, (c) => twoHands(c, t, next, { yours: false }));
  const edge = (more) => Array.from({ length: 33 }, (_, i) => { const x = -60 + i * 64; return [x, mix(H + 150, -190, share) + 60 * Math.sin(i * 0.34 + u * 5) * Math.sin(Math.PI * share) + more]; });
  form(ctx, [...edge(0), [W + 60, H + 60], [-60, H + 60]], null, (c) => c.drawImage(fresh, 0, 0));
  form(ctx, [...edge(-18), ...edge(34).reverse()], '#efe0ea', sh(0, edge(0)[16][1] + 40, 0, edge(0)[16][1] - 20, '#7a74a4', 0.6));
  const m = reachOut(t, next);
  const { size, ...options } = m.options;
  const [near, nearer] = [1 + 0.05 * lin(s.a, s.b, t), 1 + 0.04 * lin(next.a, next.b, t)]; // both pictures come closer all the time
  const [ax, ay] = aim([tab[0] + 12 * near, tab[1] - 6 * near], 'grip', PULL.size * near, PULL);
  const way = s2(u);
  const [bx, by] = [960 + (m.x - 960) * nearer, 640 + (m.y - 640) * nearer];
  const [x, y] = [mix(ax, bx, way), mix(ay, by, way) - 90 * Math.sin(Math.PI * way)];
  contact(ctx, x - 20 * nearer, y + 70 * nearer, 340 * nearer, '#3a3568', 0.6 * (1 - 0.6 * m.back) * s2(lin(0.5, 1, u)), 0.32);
  hand(ctx, x, y, mix(PULL.size * near, size * nearer, way), {
    ...options, look: WHO.you.look, pose: mixPose(POSE.pinch, options.pose, way), yaw: mix(PULL.yaw, options.yaw, way), roll: mix(PULL.roll, options.roll, way), l: mix(PULL.l, options.l, way), r: mix(PULL.r, options.r, way), top: mix(PULL.top, options.top, way), shade: mix(PULL.shade, options.shade, way),
    elbow: [x + mix(PULL_ARM * near, 1148 * nearer, way) * Math.cos(mix(PULL_WAY, 2.85, way)), y + mix(PULL_ARM * near, 1148 * nearer, way) * Math.sin(mix(PULL_WAY, 2.85, way))], // the arm goes round below
  });
}

// ── 2.28 · at the bed, the tape on the floor ──
const GROUND = 900;
const LIFT = 110; // the whole room stands this much higher on the screen, so that the tape lies above the subtitles
const inside = () => memo('2a at the bed', () => art('2a at the bed', W + 120, H + 120 + LIFT, (c) => {
  c.drawImage(litPlate('bedside wall', W + 120, GROUND + 60, [1560, 330], 720, [[0, '#14183e'], [0.35, '#3d3d6c'], [0.7, '#a87a78'], [1, '#ffd49a']], { low: 0.06, high: 0.95, power: 1.25, seed: 147 }), 0, 0);
  c.drawImage(litPlate('bedside floor', W + 120, 260 + LIFT,[1500, 20], 740, [[0, '#121638'], [0.45, '#3f4470'], [0.8, '#a07a80'], [1, '#e8b48a']], { flat: 0.36, low: 0.08, high: 0.95, seed: 148 }), 0, GROUND - 30);
  c.translate(60, 60);
  form(c, box(-60, GROUND - 100, W + 120, 16), '#1c2050', sh(0, GROUND - 102, 0, GROUND - 84, '#d8a490', 0.5));
}));
const FOOT = [452, 948];
const REEL = 1130;
/** Where the roll stands on the screen when nobody has moved yet: [x, y, r] */
export const reelAt = (t, s) => { const near = 1 + 0.05 * lin(s.a, s.b, t); return [960 + (REEL + 6 - 960) * near, 640 + (FOOT[1] - LIFT + 30 - 48 - 640) * near, 48 * near]; };
export function footUp(ctx, t, s, { tape = true } = {}) {
  const [ask, close, come] = [s.w('ask how') - 0.1, s.w('close'), s.w('may come')];
  const up = s2(lin(close - 0.22, close + 0.06, t)) * (1 - 0.8 * s2(lin(close + 0.5, close + 0.9, t)));
  const back = lin(close + 0.06, close + 0.4, t) ** 1.8;
  const comes = s2(lin(close + 0.42, come + 0.2, t));
  const near = 1 + 0.05 * lin(s.a, s.b, t);
  form(ctx, ALL, '#14183e');
  scaled(ctx, 960 * (1 - near), 640 * (1 - near) - LIFT * near, near, (c) => {
    c.drawImage(inside(), -60, -60);
    contact(c, 1800, GROUND + 6, 90, '#0c1030', 0.6, 0.16);
    lampStand(c, 1800, 330, GROUND + 4);
    lampLight(c, 1700, 420, 520, 1);
    contact(c, 1500, GROUND + 8, 640, '#0c1030', 0.6, 0.1);
    for (const x of [-429, 285]) contact(c, 1480 + x, GROUND + 16, 70, '#0c1030', 0.8, 0.2);
    bed(c, 1480, GROUND + 14, 830, t);
    // you, one foot on the end of the tape
    const { look, hair } = WHO.you;
    const [x, y, h] = [380, 962, 800];
    const unit = h / 1000;
    const size = 0.925; // a little smaller, so that there is air over your head
    const you = (draw) => scaled(c, x * (1 - size), y * (1 - size), size, draw);
    const nerve = up;
    you((p) => {
      contact(p, x, y + 4, 190, '#0a0e2a', 0.8, 0.14);
      scaled(p, x, y, unit, (q) => arm(q, look, [14, -764], [mix(120, 176, nerve), mix(-520, -560, nerve)], { far: true, bend: 1, handLook: GLOVE }));
      personS(p, x, y, h, { t, look, hair, arms: 'none', lean: 0.1 - 0.25 * nerve, bow: 0.06, nod: -0.3 + 0.35 * s2(lin(ask, close, t)), ph: 0.02, amp: 0, l: 0.2, r: 1, shade: 0.6, front: 0.4 });
      scaled(p, x, y, unit, (q) => arm(q, look, [-10, -762], [mix(86, 132, nerve), mix(-486, -520, nerve)], { bend: 1, rim: 1, handLook: GLOVE, thumb: -1, turn: 0.5 }));
      form(p, box(x - 160, y - 226, 420, 240), null, (q) => form(q, limb([[x + 14, y - 250], [x + 40 + 22 * up, y - 176 - 40 * up], [x + 30, y - 42 - 84 * up]], [36, 33, 27]), '#1c2562', sh(x + 90, 0, x + 30, 0, '#8d8fd0', 0.6)));
    });
    const tapeEnd = mix(FOOT[0], REEL, back);
    if (tape && back < 1) lying(c, tapeEnd, REEL, FOOT[1] - 6, 34, 42);
    // the foot in front is drawn on its own: it holds the tape and lets go
    you((p) => scaled(p, x + 78, y - 6 - 92 * up, 1, (q) => {
      form(q, (shoe) => blob(shoe, [[-74, -46], [-24, -50], [18, -22], [62, -10], [74, 4], [70, 13], [-72, 13]]), '#0f1436', sh(80, -40, 0, 0, '#6f74b8', 0.7), sh(0, 16, 0, 2, '#565a94', 0.9));
    }, -0.42 * up));

    if (tape && back > 0 && back < 1) for (let i = 0; i < 2; i++) form(c, limb([[tapeEnd - 30 * i, FOOT[1] + 6], [tapeEnd - 160 * Math.sin(Math.PI * back) - 30 * i,FOOT[1] - 6 - 46 * Math.sin(Math.PI * back)]], [2, 1]), '#e9dcc0');
    const reel = mix(48, 66, back);
    const place = [mix(REEL, REEL + 60, comes), FOOT[1] + 30];
    // and the line comes and bows over the bed
    lit(c, [place[0], FOOT[1] + 20], [place[0], 240], { reach: 230, strength: 0.4 * (1 - s2(Math.min(1, 2 * comes))) });
    const spine = Array.from({ length: 34 }, (_, i) => { const u = i / 33; return [place[0] + 6 + 300 * comes * u ** 2.4 + 10 * osc(t, 1, 1) * u * u, FOOT[1] - 40 - 640 * u + 190 * comes * u ** 3]; });
    halo(c, spine.at(-1)[0], spine.at(-1)[1], 260, LINE.base, 0.4, { grain: 0.2 });
    line(c, spine, { t, w: 11, alive: 0.7 });
    coil(c, place[0] + 6, place[1] - reel, reel, -(back * 9) - comes, { light: [1, -1] }); // the roll stands before its foot
  });
}
