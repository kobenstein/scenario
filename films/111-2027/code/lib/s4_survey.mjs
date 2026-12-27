// 4.08 to 4.10 · Every Friday all of them fill in a questionnaire as high as a wall. Week after week a new foil lies down over the large field, and through all of them two words can be read.
// Metres: the sheets stand upright at z = 0, y up, x to the right. On a sheet everything is measured in units, 200 to a metre, from its upper left corner.
import {
  art, clamp, form, glide, H, halo, limb, lin, mix, mixHex, P, prng, rgba, s2, sh, spline, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { turbineInto } from './machine.mjs';
import { timesOf } from './passage.mjs';
import { askedCamera, askedPlan, BOSS } from './s4_boss.mjs';
import { inTiles, snapshot } from './s4_tiles.mjs';

const SHEET = { wide: 1800, high: 2480, unit: 200, next: 10.6 };
const FIELD = { l: 110, r: 1690, t: 1490, b: 2390, x: 900, y: 1940 };
const INK = '#1a1f66';
const lineOf = (row) => 640 + row * 146;

/** What is printed on every sheet */
const printed = () => art('staff survey', SHEET.wide, SHEET.high, (c) => {
  form(c, (q) => q.rect(0, 0, SHEET.wide, SHEET.high), '#f3ead8', sh(0, SHEET.high, 0, 900, '#c3aecb', 0.6), sh(SHEET.wide, 0, 900, 0, '#c9b6cf', 0.45));
  type(c, 'STAFF SURVEY', 106, 252, { size: 172, font: 'sans', weight: 800, sp: 1, color: INK });
  form(c, (q) => q.roundRect(110, 312, 366, 96, 20), '#2c3390');
  type(c, 'FRIDAY', 293, 383, { size: 70, font: 'sans', weight: 700, sp: 6, align: 'center', color: '#d9fbff' });
  form(c, (q) => q.rect(110, 470, 1580, 7), INK);
  const random = prng(414);
  for (let row = 0; row < 6; row++) { // questions about them, too small for us
    const y = lineOf(row);
    form(c, (q) => q.roundRect(110, y - 82, 44, 44, 10), '#8a86c8');
    let x = 182;
    for (let word = 0; word < 6 + Math.floor(3 * random()); word++) { const wide = 60 + 130 * random(); form(c, (q) => q.roundRect(x, y - 72, wide, 24, 12), '#a7a1d4'); x += wide + 22; }
    form(c, (q) => q.rect(182, y + 32, 1508, 4), '#9d97cc');
  }
  form(c, (q) => { q.roundRect(FIELD.l, FIELD.t, FIELD.r - FIELD.l, FIELD.b - FIELD.t, 26); }, INK);
  form(c, (q) => { q.roundRect(FIELD.l + 10, FIELD.t + 10, FIELD.r - FIELD.l - 20, FIELD.b - FIELD.t - 20, 18); }, '#fbf4e6', sh(0, FIELD.b, 0, FIELD.t + 300, '#cdbcd6', 0.55));
  type(c, 'WHAT DO YOU WANT FROM THE HUMANS?', FIELD.x, 1594, { size: 67, font: 'sans', weight: 800, sp: -0.2, align: 'center', color: INK });
}, 1.25);

export function surveyPlan(s) {
  const [weeks, too, slow] = [s.r('4.09'), s.r('4.10'), s.w('slow')];
  return {
    from: s.r('4.08'), all: s.w('all fill'), section: s.w('section'), weeks, too, slow, out: s.r('4.11'),
    landings: [...[0.06, 0.64, 1.2, 1.74, 2.26].map((after) => weeks + after), too - 0.06, slow - 0.06], // seven Fridays: the last two complete the words
  };
}
function surveyCamera(t, p) {
  const [x, y, z, yaw] = glide(t, [
    [p.from - 0.7, [-6.3, 10.7, -5.5, 0.74]],
    [p.from + 0.5, [-5.7, 10.4, -5.3, 0.7]],
    [p.section - 1.1, [-5, 8.3, -5.6, 0.62]],
    [p.section + 0.7, [-3.4, 3.9, -7.1, 0.36]],
    [p.weeks + 0.15, [-0.5, 2.7, -8.7, 0.05]],
    [p.weeks + 1.2, [0, 2.66, -8.75, 0]],
    [p.too - 0.2, [0, 2.6, -8.5, 0]],
    [p.out + 0.6, [0, 2.5, -7.5, 0]],
  ]);
  return eye({ at: [x, y, z], yaw: Math.abs(yaw) < 1e-4 ? 0 : yaw, f: 1560, near: 0.05 });
}
/** Units of sheet number i on the screen: [x, y, px per unit, metres before the lens]. out = how far something stands off the paper */
const onSheet = (see, i) => (x, y, out = 0) => {
  const [sx, sy, k, deep] = see([(x - SHEET.wide / 2) / SHEET.unit + i * SHEET.next, (SHEET.high - y) / SHEET.unit, -out]);
  return [sx, sy, k / SHEET.unit, deep];
};

/** The dark hall in which the sheets stand */
function hall(ctx, see) {
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#141957', sh(0, 0, 0, H, '#0a0d3a', 0.7));
  const line = see([see.at[0] + 900 * Math.sin(see.yaw), see.at[1], see.at[2] + 900 * Math.cos(see.yaw)])[1];
  halo(ctx, W / 2 - 1500 * Math.tan(see.yaw), line - 60, 1500, '#3d58c0', 0.8, { grain: 0.35 });
  form(ctx, (c) => c.rect(-40, line, W + 80, H + 80), '#1a2068', sh(0, H, 0, line, '#0b0f42', 0.9));
}

/** One sheet with the machines that fill it in. from = when the first of them starts, tiles = how finely it is laid */
function sheet(ctx, see, t, i, { from, tiles, dark }) {
  const on = onSheet(see, i);
  const corners = [on(0, 0), on(SHEET.wide, 0), on(SHEET.wide, SHEET.high), on(0, SHEET.high)];
  if (corners.every(([, , , deep]) => deep < 0.4) || corners.every(([x]) => x > W + 30) || corners.every(([x]) => x < -30)) return;
  const mirror = [on(0, SHEET.high), on(SHEET.wide, SHEET.high), on(SHEET.wide, SHEET.high + 620), on(0, SHEET.high + 620)];
  form(ctx, mirror, null, sh(mirror[0][0], mirror[0][1], mirror[3][0], mirror[3][1], '#b9a9dc', 0.45 * (1 - dark)));
  inTiles(ctx, printed(), (u, v) => on(u * SHEET.wide, v * SHEET.high), ...tiles, 3, true);
  if (dark > 0) form(ctx, corners.map(([x, y]) => [x, y]), rgba('#10144e', dark));
  form(ctx, corners.map(([x, y]) => [x, y]), null, sh(corners[0][0], 0, mix(corners[0][0], corners[1][0], 0.34), 0, P.c1, 0.4 * (1 - dark))); // light of the water
  for (let row = 0; row < 6; row++) {
    const start = from + 0.36 * row;
    const hop = lin(start - 0.44, start, t); // first its disc jumps up to the line from the left
    if (hop <= 0) continue;
    const share = s2(lin(start, start + 1.05, t)) * 0.4 + 0.6 * lin(start, start + 1.05, t);
    const [first, last] = [200, 1560 - 170 * ((row * 5 + i * 3) % 4) / 3];
    const x = mix(first, last, share);
    const y = lineOf(row);
    if (share > 0) {
      const wobble = (at) => 9 * Math.sin(at / 47 + row) + 5 * Math.sin(at / 19 + 2 * row);
      const steps = Math.max(3, Math.round((x - first) / 18));
      const path = Array.from({ length: steps + 1 }, (_, n) => { const at = mix(first, x, n / steps); return on(at, y + wobble(at)); });
      if (path.some(([, , , deep]) => deep < 0.3)) continue;
      form(ctx, limb(path.map(([px, py]) => [px, py]), path.map(([, , k]) => 9.5 * k), Math.round(steps * 1.5)), mixHex('#22b4dc', '#123a7a', dark));
    }
    // its line is full: it rolls over the edge of the paper and falls
    const roll = 1500 * Math.max(0, t - start - 1.13) ** 2;
    const edge = SHEET.wide + 26 - last;
    const over = Math.max(0, t - start - 1.13 - Math.sqrt(edge / 1500));
    const [dx, dy, r] = hop < 1
      ? [mix(-330, x + 30, hop), y - 30 + 620 * (1 - hop) ** 2 - 420 * hop * (1 - hop), 64 * s2(lin(0, 0.4, hop))]
      : [x + 30 + (over > 0 ? edge + 520 * over : roll), y - 30 + 1700 * over * over, 64];
    if (dy > SHEET.high || r < 2) continue;
    const [mx, my, k, deep] = on(dx, dy, 0.12);
    if (deep < 0.4 || mx < -120 || mx > W + 120 || my < -120 || my > H + 120) continue;
    const [ax, ay] = on(dx + r, dy, 0.12);
    const [bx, by] = on(dx, dy + r, 0.12);
    const lies = hop < 1 ? lin(40, 200, dx) : 1; // its shadow, as soon as there is paper below it
    if (lies > 0 && dx < SHEET.wide) form(ctx, (c) => c.ellipse(mx + 13 * k, my + 17 * k, Math.hypot(ax - mx, ay - my), r * k, 0, 0, 7), rgba('#2a1f5c', 0.35 * lies));
    turbineInto(ctx, [mx, my], [ax - mx, ay - my], [bx - mx, by - my], { turn: dx / 40, blur: 0.25, lit: 0.8 - 0.5 * dark });
  }
}

// ── the two words, in strokes as thick as a hand ──
const [TALL, HALF, SIZE] = [300, 32, 0.79];
/** Every letter: its width, its strokes as lines of points (0 = upper edge, 300 = foot) */
const LETTERS = {
  T: [206, [[[HALF, HALF], [206 - HALF, HALF]], [[103, HALF], [103, TALL - HALF]]]],
  O: [254, [arc(127, 150, 95, 118, 1), arc(127, 150, 95, 118, -1)]],
  S: [208, [[[172, 78], [142, 42], [100, 32], [54, 48], [33, 88], [50, 124], [104, 150]], [[104, 150], [158, 176], [177, 216], [154, 254], [104, 268], [60, 258], [32, 222]]]],
  L: [172, [[[HALF, HALF], [HALF, TALL - HALF]], [[HALF, TALL - HALF], [172 - 14, TALL - HALF]]]],
  W: [330, [[[24, HALF], [88, TALL - HALF]], [[88, TALL - HALF], [165, 76]], [[165, 76], [242, TALL - HALF]], [[242, TALL - HALF], [306, HALF]]]],
};
function arc(x, y, rx, ry, side) {
  return Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + side * (i / 12) * Math.PI; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
}
/** Which stroke lies on which week's foil: only the last two make the words readable */
const WEEK = [5, 0, 2, 4, 1, 3, 6, 1, 6, 0, 3, 5, 2, 0, 4, 2];
/** All strokes: { week, word 0 or 1, outline } in units of the field, the middle of the line = (0, 0) */
const STROKES = (() => {
  const [gap, space] = [22, 92];
  const line = ['T', 'O', 'O', ' ', 'S', 'L', 'O', 'W'];
  const wide = line.reduce((sum, letter) => sum + (letter === ' ' ? space : LETTERS[letter][0] + gap), -gap);
  const strokes = [];
  let x = -wide / 2;
  let word = 0;
  for (const letter of line) {
    if (letter === ' ') { x += space; word = 1; continue; }
    const [w, list] = LETTERS[letter];
    for (const points of list) strokes.push({ word, points: points.map(([px, py]) => [SIZE * (px + x), SIZE * (py - TALL / 2) + 40]) });
    x += w + gap;
  }
  return strokes.map(({ word: own, points }, i) => {
    const round = points.length > 2;
    return { word: own, week: WEEK[i], outline: limb(round ? spline(points, 30) : points, Array(round ? 30 : 2).fill(SIZE * HALF), round ? 60 : 12) };
  });
})();

/** The foil of one week: thin, some strokes on it, and at its right edge a tab. It swings in from the upper right and lies down */
function foil(c, t, week, p, colour) {
  const start = p.landings[week];
  const share = lin(start - 0.32, start + 0.1, t);
  if (share <= 0) return;
  const down = s2(share);
  const random = prng(800 + 331 * week);
  random();
  const [dx, dy, lean] = [16 * (random() - 0.5), 18 * (random() - 0.5), 0.012 * (random() - 0.5)];
  c.save();
  c.translate(mix(900, dx, down), 62 + mix(-1250, dy, down));
  c.rotate(mix(0.42, lean, down));
  c.scale(mix(1.24, 1, down), mix(1.24, 1, down));
  const [half, high] = [790, 372];
  const air = 1 - down;
  if (air > 0.01) form(c, (q) => q.rect(-half + 60 * air, -high + 90 * air, 2 * half, 2 * high), rgba('#1c1650', 0.2 * Math.sin(Math.PI * air))); // its shadow is gone when it lies
  form(c, (q) => q.rect(-half, -high, 2 * half, 2 * high), rgba('#8f97e6', 0.105), sh(half, -high, half * 0.55, -high * 0.2, '#ffffff', 0.34), sh(-half, high, -half * 0.3, high * 0.1, '#4a51b4', 0.2));
  form(c, limb([[-half, -high], [half, -high]], [1.8, 1.8], 2), rgba('#ffffff', 0.8));
  form(c, limb([[half, -high], [half, high]], [1.8, 1.8], 2), rgba('#3f4aa8', 0.6));
  form(c, limb([[-half, high], [half, high]], [1.8, 1.8], 2), rgba('#3f4aa8', 0.6));
  const y = -high + 16 + 103 * week; // the tab with the day
  form(c, (q) => q.roundRect(half - 6, y, 100, 94, [0, 18, 18, 0]), mixHex('#8fdcf2', '#3a78c4', week / 7), sh(half + 94, y + 94, half, y, '#2c3f98', 0.45));
  type(c, 'FRI', half + 44, y + 62, { size: 42, font: 'sans', weight: 800, sp: 0.4, align: 'center', color: '#0d1450' });
  for (const { week: own, outline } of STROKES) if (own === week) form(c, outline, colour);
  c.restore();
}

export function survey(ctx, t, s) {
  const p = surveyPlan(s);
  const see = surveyCamera(t, p);
  hall(ctx, see);
  const later = s2(lin(p.weeks - 0.2, p.weeks + 0.8, t));
  const straight = see.yaw === 0; // then the sheets are parallel to the picture and lie in it in one piece
  for (let i = 4; i >= 1; i--) sheet(ctx, see, t, i, { from: p.all - 0.5 + 0.13 * i, tiles: straight ? [1, 1] : [Math.max(8, 30 - 7 * i), 14], dark: clamp(0.18 * i + 0.1 + 0.35 * later) });
  sheet(ctx, see, t, 0, { from: p.all - 0.28, tiles: straight ? [1, 1] : [84, 48], dark: 0 });
  if (t < p.landings[0] - 0.32) return;
  // from now on we look straight at the large field. Everything on it is measured from its middle
  const on = onSheet(see, 0);
  const [[x, y], [ax, ay], [bx, by]] = [on(FIELD.x, FIELD.y), on(FIELD.x + 100, FIELD.y), on(FIELD.x, FIELD.y + 100)];
  ctx.save();
  ctx.transform((ax - x) / 100, (ay - y) / 100, (bx - x) / 100, (by - y) / 100, x, y);
  for (let week = 0; week < p.landings.length; week++) foil(ctx, t, week, p, mixHex('#5fc0dc', '#1b5f9c', s2(lin(p.landings[1], p.too, t))));
  halo(ctx, 0, 60, 760, '#fff1cc', 0.75 * later, { flat: 0.46, grain: 0.35, op: 'soft-light' }); // lit from behind
  [p.landings[5], p.landings[6]].forEach((landed, word) => { // now it can be read, and the ink stands in one piece
    const dark = s2(lin(landed + 0.02, landed + 0.2, t));
    if (dark <= 0) return;
    ctx.save();
    ctx.globalAlpha *= dark;
    ctx.beginPath();
    for (const stroke of STROKES) if (stroke.word === word) trace(ctx, stroke.outline.map(([px, py]) => [px, py + 62]));
    ctx.fillStyle = '#0c1450';
    ctx.fill();
    ctx.restore();
  });
  type(ctx, 'TRANSLATED', 0, 366, { size: 42, font: 'sans', weight: 700, sp: 4, align: 'center', color: '#2b2f86', a: s2(lin(p.too, p.too + 0.25, t)) });
  ctx.restore();
}

/** We follow the light of the water cooler along the dark wall to the right, and it falls on the questionnaire */
export const alongTheLight = {
  k: 'fn', lead: 0.42, dur: 0.98,
  fn(ctx, u, before, after) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const gap = 0.18 * W; // so much dark wall lies between the two pictures
    const seam = mix(W + gap, -gap, s2(u));
    const half = (from, shift, picture) => {
      if (from > W + 40 || from + W * 1.4 < -40) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(from, -40, W * 1.4, H + 80);
      ctx.clip();
      ctx.translate(shift, 0);
      picture(ctx);
      ctx.restore();
    };
    const [old, next] = [seam - W - gap, seam + gap];
    half(seam - W * 1.4, old, before);
    half(seam, next, after);
    form(ctx, (c) => c.rect(seam - gap - 3, -40, 2 * gap + 6, H + 80), '#0c1040');
    form(ctx, (c) => c.rect(seam - gap - 520, -40, 520, H + 80), null, sh(seam - gap, 0, seam - gap - 520, 0, '#0c1040', s2(lin(0, 0.3, u))));
    form(ctx, (c) => c.rect(seam + gap, -40, 520, H + 80), null, sh(seam + gap, 0, seam + gap + 520, 0, '#0c1040', 1 - s2(lin(0.7, 1, u))));
    const light = Math.sin(Math.PI * s2(u));
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    form(ctx, [[old + 1130, 400], [next + 900, -260], [next + 900, H + 300], [old + 1130, 640]], null, sh(old + 1130, 0, next + 760, 0, '#2f9fc4', 0.75 * light, 1.2));
    ctx.restore();
  },
};

/** The sheet tips over backwards round its lower edge, and it is the top of the largest desk */
export const sheetTips = {
  k: 'fn', lead: 0.42, dur: 0.98,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const picture = snapshot('survey', before);
    after(ctx);
    const see = askedCamera(t, askedPlan(timesOf(s, '4.11', '4.14')));
    const [edge, line, k] = see([0, BOSS.top, 0]);
    const fall = s2(lin(0.06, 0.96, u));
    const tip = (Math.PI / 2) * fall ** 1.25;
    const [cx, foot, half] = [mix(W / 2, edge, fall), mix(H, line, s2(lin(0, 0.9, u))), mix(W / 2, (BOSS.half + 0.14) * k, fall)];
    const long = (H * half) / (W / 2);
    const at = (x, y) => {
      const away = 1500 / (1500 + (1 - y) * long * Math.sin(tip));
      return [cx + (x - 0.5) * 2 * half * away, foot - (1 - y) * long * Math.cos(tip) * away];
    };
    inTiles(ctx, picture, at, 20, 12, 3);
    form(ctx, [at(0, 0), at(1, 0), at(1, 1), at(0, 1)], rgba('#1a2068', 0.75 * Math.sin(tip) ** 2));
  },
};
