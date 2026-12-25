// 4.08 to 4.10 · Every Friday all of them fill in a questionnaire as high as a wall. Week after week a new sheet lies down over the large field, and through all of them two words can be read.
// Metres: the sheets stand upright at z = 0, y up, x to the right. On a sheet everything is measured in units, 200 to a metre, from its upper left corner.
import {
  art, circlePts, clamp, form, glide, H, halo, limb, lin, mix, mixHex, orb, P, prng, rgba, s2, sh, spline, type, W,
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
  type(c, 'WHAT DO YOU WANT FROM THE HUMANS?', FIELD.x, 1604, { size: 77, font: 'sans', weight: 800, sp: -0.4, align: 'center', color: INK });
}, 1.25);

export function surveyPlan(s) {
  return {
    from: s.r('4.08'), friday: s.w('Friday'), all: s.w('all fill'), section: s.w('section'), weeks: s.r('4.09'), too: s.r('4.10'), slow: s.w('slow'), out: s.r('4.11'),
    landings: [0.06, 0.62, 1.16, 1.68, 2.16, 2.62].map((after) => s.r('4.09') + after),
  };
}
function surveyCamera(t, p) {
  const [x, y, z, yaw] = glide(t, [
    [p.from - 0.7, [-6.3, 10.7, -5.5, 0.74]],
    [p.from + 0.5, [-5.7, 10.4, -5.3, 0.7]],
    [p.section - 1.1, [-5, 8.3, -5.6, 0.62]],
    [p.section + 0.7, [-3.4, 3.9, -7.1, 0.36]],
    [p.weeks + 0.15, [-0.5, 2.72, -8.7, 0.05]],
    [p.weeks + 1.2, [0, 2.7, -8.75, 0]],
    [p.too, [0, 2.7, -8.5, 0]],
    [p.out + 0.6, [0, 2.7, -8.1, 0]],
  ]);
  return eye({ at: [x, y, z], yaw: Math.abs(yaw) < 1e-4 ? 0 : yaw, f: 1560, near: 0.05 });
}
/** Units of sheet number i on the screen: [x, y, px per unit] */
const onSheet = (see, i) => (x, y, out = 0) => {
  const [sx, sy, k, deep] = see([(x - SHEET.x0) / SHEET.unit + i * SHEET.next, (SHEET.high - y) / SHEET.unit, -out]);
  return [sx, sy, k / SHEET.unit, deep];
};
SHEET.x0 = SHEET.wide / 2;

/** The dark hall in which the sheets stand */
function hall(ctx, see, { behind }) {
  form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), '#141957', sh(0, 0, 0, H, '#0a0d3a', 0.7));
  const line = see([see.at[0] + 900 * Math.sin(see.yaw), see.at[1], see.at[2] + 900 * Math.cos(see.yaw)])[1];
  halo(ctx, W / 2 - 1500 * Math.tan(see.yaw), line - 60, 1500, '#3d58c0', 0.7 + 0.3 * behind, { grain: 0.35 });
  const [, floor] = see([see.at[0] + 14 * Math.sin(see.yaw), 0, see.at[2] + 14 * Math.cos(see.yaw)]);
  if (floor < H + 200) form(ctx, (c) => c.rect(-40, line, W + 80, H + 80), '#1a2068', sh(0, H, 0, line, '#0b0f42', 0.9));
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
  form(ctx, corners.map(([x, y]) => [x, y]), null, sh(corners[0][0], 0, mix(corners[0][0], corners[1][0], 0.6), 0, P.c1, 0.45 * (1 - dark))); // light of the water
  for (let row = 0; row < 6; row++) {
    const start = from + 0.36 * row;
    const share = s2(lin(start, start + 1.05, t)) * 0.4 + 0.6 * lin(start, start + 1.05, t);
    if (share <= 0) continue;
    const [first, last] = [200, 1560 - 170 * ((row * 5 + i * 3) % 4) / 3];
    const x = mix(first, last, share);
    const y = lineOf(row);
    const wobble = (at) => 9 * Math.sin(at / 47 + row) + 5 * Math.sin(at / 19 + 2 * row);
    const steps = Math.max(2, Math.round((x - first) / 34));
    const path = Array.from({ length: steps + 1 }, (_, n) => { const at = mix(first, x, n / steps); return on(at, y + wobble(at)); });
    if (path.some(([, , , deep]) => deep < 0.3)) continue;
    form(ctx, limb(path.map(([px, py]) => [px, py]), path.map(([, , k]) => 9.5 * k), steps * 2), mixHex('#22b4dc', '#123a7a', dark));
    const gone = s2(lin(start + 1.25, start + 1.6, t)); // then it leaves the paper
    const r = 64 * (1 - gone);
    const [mx, my, k, deep] = on(x + 30, y - 30, 0.12);
    if (r < 4 || deep < 0.4 || mx < -120 || mx > W + 120 || my < -120 || my > H + 120) continue;
    const [ax, ay] = on(x + 30 + r, y - 30, 0.12);
    const [bx, by] = on(x + 30, y - 30 + r, 0.12);
    form(ctx, (c) => c.ellipse(mx + 13 * k, my + 17 * k, Math.hypot(ax - mx, ay - my), r * k, 0, 0, 7), rgba('#2a1f5c', 0.35));
    turbineInto(ctx, [mx, my], [ax - mx, ay - my], [bx - mx, by - my], { turn: x / 40, blur: 0.25, lit: 0.8 - 0.5 * dark });
  }
}

// ── the two words, in strokes as thick as a hand ──
const TALL = 300;
const HALF = 27;
/** Every letter: its width, its strokes as lines of points (0 = upper edge, 300 = foot) */
const LETTERS = {
  T: [196, [[[HALF, HALF], [196 - HALF, HALF]], [[98, HALF], [98, TALL - HALF]]]],
  O: [250, [arc(125, 150, 98, 123, 1), arc(125, 150, 98, 123, -1)]],
  S: [204, [[[172, 72], [140, 34], [98, 27], [50, 44], [30, 86], [48, 124], [102, 150]], [[102, 150], [156, 176], [176, 218], [154, 258], [102, 273], [56, 264], [26, 226]]]],
  L: [168, [[[HALF, HALF], [HALF, TALL - HALF]], [[HALF, TALL - HALF], [168 - 12, TALL - HALF]]]],
  W: [322, [[[20, HALF], [86, TALL - HALF]], [[86, TALL - HALF], [161, 66]], [[161, 66], [236, TALL - HALF]], [[236, TALL - HALF], [302, HALF]]]],
};
function arc(x, y, rx, ry, side) {
  return Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + side * (i / 12) * Math.PI; return [x + rx * Math.cos(a), y + ry * Math.sin(a)]; });
}
/** Which stroke lies on which week's sheet: only the last ones make it readable */
const WEEK = [5, 0, 2, 4, 1, 3, 5, 1, 4, 0, 3, 5, 2, 0, 4, 2];
/** All strokes: { week, word 0 or 1, points } in units of the field, the middle of the line = (0, 0) */
const STROKES = (() => {
  const [gap, space] = [24, 92];
  const line = ['T', 'O', 'O', ' ', 'S', 'L', 'O', 'W'];
  const wide = line.reduce((sum, letter) => sum + (letter === ' ' ? space : LETTERS[letter][0] + gap), -gap);
  const strokes = [];
  let x = -wide / 2;
  let word = 0;
  for (const letter of line) {
    if (letter === ' ') { x += space; word = 1; continue; }
    const [w, list] = LETTERS[letter];
    for (const points of list) strokes.push({ word, points: points.map(([px, py]) => [px + x, py - TALL / 2]) });
    x += w + gap;
  }
  return strokes.map((stroke, i) => ({ ...stroke, week: WEEK[i], outline: limb(stroke.points.length > 2 ? spline(stroke.points, 30) : stroke.points, Array(stroke.points.length > 2 ? 30 : 2).fill(HALF), stroke.points.length > 2 ? 60 : 12) }));
})();

/** The sheet of one week: thin foil, some strokes, and at its right edge a tab. It swings in from the upper right and lies down */
function foil(c, t, week, p, tint) {
  const start = p.landings[week];
  const share = lin(start - 0.3, start + 0.12, t);
  if (share <= 0) return;
  const down = s2(share);
  const random = prng(800 + 331 * week);
  random();
  const [dx, dy, lean] = [18 * (random() - 0.5), 20 * (random() - 0.5), 0.012 * (random() - 0.5)];
  c.save();
  c.translate(FIELD.x + mix(900, dx, down), FIELD.y + 62 + mix(-1250, dy, down));
  c.rotate(mix(0.42, lean, down));
  c.scale(mix(1.24, 1, down), mix(1.24, 1, down));
  const [half, high] = [800, 372];
  const air = 1 - down;
  if (air > 0.01) form(c, (q) => q.rect(-half + 60 * air, -high + 90 * air, 2 * half, 2 * high), rgba('#1c1650', 0.22 * (1 - air)));
  form(c, (q) => q.rect(-half, -high, 2 * half, 2 * high), rgba('#c9ecff', 0.13), sh(half, -high, half * 0.35, 0, '#ffffff', 0.35), sh(-half, high, -half * 0.4, high * 0.2, '#6f8fe0', 0.35));
  form(c, limb([[-half, -high], [half, -high]], [1.6, 1.6], 2), rgba('#ffffff', 0.75));
  form(c, limb([[half, -high], [half, high]], [1.8, 1.8], 2), rgba('#5b6fc8', 0.6));
  form(c, limb([[-half, high], [half, high]], [1.8, 1.8], 2), rgba('#5b6fc8', 0.6));
  const y = -high + 30 + 114 * week; // the tab with the day
  form(c, (q) => q.roundRect(half - 6, y, 92, 104, [0, 16, 16, 0]), mixHex('#8fd8ee', '#3f7fc4', week / 6), sh(half + 86, y + 104, half, y, '#2c3f98', 0.45));
  c.save();
  c.translate(half + 52, y + 52);
  c.rotate(-Math.PI / 2);
  type(c, 'FRIDAY', 0, 1, { size: 25, font: 'sans', weight: 800, sp: 0.4, align: 'center', color: '#0d1450' });
  c.restore();
  for (const { week: own, outline, word } of STROKES) if (own === week) form(c, outline.map(([px, py]) => [px, py + 34]), tint(word));
  c.restore();
}

export function survey(ctx, t, s) {
  const p = surveyPlan(s);
  const see = surveyCamera(t, p);
  const behind = s2(lin(p.weeks - 0.2, p.weeks + 0.8, t));
  hall(ctx, see, { behind });
  for (let i = 4; i >= 1; i--) sheet(ctx, see, t, i, { from: p.all - 0.5 + 0.13 * i, tiles: [Math.max(6, 18 - 4 * i), 8], dark: clamp(0.18 * i + 0.1 + 0.35 * behind) });
  sheet(ctx, see, t, 0, { from: p.all - 0.28, tiles: [40, 24], dark: 0 });
  if (behind <= 0) return;
  // from now on we look straight at the large field, and the light comes from behind it
  const on = onSheet(see, 0);
  const [ox, oy] = on(0, 0);
  const [ax] = on(SHEET.wide, 0);
  const k = (ax - ox) / SHEET.wide;
  const landed = p.landings.filter((time) => t > time).length;
  ctx.save();
  ctx.translate(ox, oy);
  ctx.scale(k, k);
  form(ctx, (c) => c.rect(-40, -40, SHEET.wide + 80, 1450), null, sh(0, 1480, 0, 700, '#141957', 0.0001)); // keeps the upper part quiet
  halo(ctx, FIELD.x, FIELD.y + 60, 900, '#fff3d6', 0.6 * behind, { flat: 0.5, grain: 0.35, op: 'soft-light' });
  const say = [s2(lin(p.too - 0.06, p.too + 0.16, t)), s2(lin(p.slow - 0.06, p.slow + 0.16, t))];
  const week = clamp((landed - 1) / 5);
  const tint = (word) => mixHex(mixHex('#6cc6de', '#2f8fb8', week), '#0c1550', say[word]);
  for (let n = 0; n < 6; n++) foil(ctx, t, n, p, tint);
  type(ctx, 'TRANSLATED', FIELD.x, FIELD.b - 66, { size: 44, font: 'sans', weight: 700, sp: 5, align: 'center', color: '#4a4596', a: say[0] });
  ctx.restore();
}

/** We follow the light of the water cooler along the dark wall to the right, and it falls on the questionnaire */
export const alongTheLight = {
  k: 'fn', lead: 0.42, dur: 0.96,
  fn(ctx, u, before, after) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const seam = W * mix(1.2, -0.2, s2(u));
    const half = (x, shift, picture) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, -40, W * 1.5, H + 80);
      ctx.clip();
      ctx.translate(shift, 0);
      picture(ctx);
      ctx.restore();
    };
    half(seam - W * 1.5, seam - 1.2 * W, before);
    half(seam, seam + 0.2 * W, after);
    form(ctx, (c) => c.rect(seam - 500, -40, 1000, H + 80), '#0c1040', orb(0, 0, 1, '#0c1040', 0));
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
