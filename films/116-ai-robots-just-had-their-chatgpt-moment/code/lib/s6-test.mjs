// 6.05 to 6.09: a field of toast in which a large part burns, two measuring boards at a fairground, your shrug over a black slice, and the counter where robots are brought back.
import { art, clamp, form, H, halo, lin, memo, mix, orb, osc, personF, personS, prng, q4, rgba, s2, scaled, sh, spline, stage, STRIDE, type, W } from '../../../../bausatz/index.mjs';
import { CAST, card, CHINA, cup, label, matter, other, oval, part, plank, put, robotF, robotS, SHELL, steam } from './signs.mjs';
import { armTo, around, BRASS, inBetween, INKED, layFlat, ledge, pageOf, puffs, shade, SKY, toast, toastPicture, wall, WOODS } from './s6.mjs';
import { fit, wander } from './s4.mjs';
import { flight } from './s6-fly.mjs';

// ── 6.05 and 6.06: one breakfast for every test ──
const [COLUMN, ROW] = [0.62, 0.8]; // metres from slice to slice
const ROWS = 19;
const COLUMNS = 15; // on each side of the middle
const patch = (i, row) => 0.5 + 0.28 * Math.sin(i * 0.9 + row * 0.55) + 0.24 * Math.sin(i * 0.37 - row * 1.1 + 2);
const FIELD = memo('field of toast', () => {
  const random = prng(66);
  const all = [];
  for (let row = ROWS - 1; row >= 0; row--) for (let i = -COLUMNS; i <= COLUMNS; i++) all.push({ i, row, chance: 0.55 * patch(i, row) + 0.45 * random(), turn: (random() - 0.5) * 0.12, late: random() });
  return all;
});
/** When the field sinks and the fair comes up behind it */
const RISE = { lead: 0.42, dur: 0.92 };
/** The camera rises from the first plate until it sees the whole field */
function fieldView(t, s) {
  const up = q4(lin(s.r('6.06') - 0.75, s.w('large') + 0.25, t));
  const creep = lin(s.a, s.b, t);
  return stage({ x: mix(0.18, 0, up) + 0.1 * creep, h: mix(0.8, 2.75, up), d: mix(2.15, 2.9, up) - 0.12 * creep, yh: mix(330, 420, up), f: 1500 });
}
/** The sky over the field and over the fair after it */
const fieldSky = (ctx) => wall(ctx, 'behind the field of toast', (x, y) => 0.12 + 0.95 * clamp((y + 40) / 620) - 0.25 * clamp((x - 900) / 1300), SKY);
const LINEN_DAY = ['#efe5ea', '#b3a8dc'];
function clothPlane(ctx, S) {
  const edge = S.Y(0, ROWS * ROW);
  form(ctx, plank(-140, edge, W + 280, H - edge + 160), LINEN_DAY[0], sh(0, 1080, 0, edge, '#fff6e6', 0.8), sh(1700, 1200, 700, 420, '#9b8fd0', 0.5));
  ctx.beginPath();
  for (let row = -2; row < ROWS; row++) {
    const [near, far] = [Math.max(row * ROW - ROW / 2, 0.5 - S.d), row * ROW + ROW / 2];
    if (far <= near) continue;
    for (let i = -COLUMNS - 6; i <= COLUMNS + 6; i++) {
      if ((i + row) % 2 === 0) continue;
      const corners = [[(i - 0.5) * COLUMN, near], [(i + 0.5) * COLUMN, near], [(i + 0.5) * COLUMN, far], [(i - 0.5) * COLUMN, far]].map(([x, z]) => S.pt(x, 0, z));
      if (corners[1][0] < -40 && corners[2][0] < -40) continue;
      if (corners[0][0] > W + 40 && corners[3][0] > W + 40) continue;
      corners.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
    }
  }
  ctx.fillStyle = rgba(LINEN_DAY[1], 0.62);
  ctx.fill();
}
function field(ctx, t, s) {
  const S = fieldView(t, s);
  const horizon = S.Y(0, ROWS * ROW);
  fieldSky(ctx);
  // what it means stands behind the field and rises with the word
  const large = s2(lin(s.w('large') - 0.16, s.w('fraction') + 0.05, t)) * (1 - s2(lin(s.b - 0.72, s.b - RISE.lead, t)));
  if (large > 0) {
    const words = 'A LARGE FRACTION FAILS';
    const size = fit(ctx, words, 1560);
    const foot = horizon - 46 + (1 - large) * (size + 46);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-100, -100, W + 200, horizon + 101);
    ctx.clip();
    type(ctx, words, 974, foot + 8, { size, align: 'center', color: '#b9aede' });
    type(ctx, words, 966, foot, { size, align: 'center', color: '#2b2a68' });
    ctx.restore();
  }
  clothPlane(ctx, S);
  const start = s.w('fails') - 0.1;
  const grown = lin(s.a - 0.35, s.a + 0.35, t);
  const pictures = [toastPicture(0), toastPicture(1)];
  for (const { i, row, chance, turn, late } of FIELD) {
    const z = row * ROW;
    if (z + S.d < 0.7) continue;
    const k = S.k(z);
    const [x, y] = S.pt(i * COLUMN, 0, z);
    if (x < -0.4 * k || x > W + 0.4 * k || y > H + 0.5 * k) continue;
    // the third one from the left is burnt from the beginning, the others follow in a wave
    const early = row === 0 ? { [-1]: s.w('isn\'t') - 0.1, 2: s.w('there') } : {};
    const burns = early[i] ?? (chance > 0.52 ? start + 0.055 * Math.hypot(i * 0.8, row - 2) + 0.35 * late : 1e9);
    const flip = s2(lin(burns, burns + 0.24, t));
    const stand = s2(clamp(grown * 2.2 - 0.05 * Math.hypot(i, row)));
    if (stand <= 0) continue;
    const w = 0.4 * k;
    const px = w / 100;
    // plate and shadow
    if (k > 60) {
      form(ctx, oval([x + 0.03 * k, y + 0.012 * k], 0.27 * k, 0.066 * k, 0, 30), rgba('#5a5296', 0.35));
      form(ctx, oval([x, y], 0.25 * k, 0.06 * k, 0, 30), '#fbf6ee');
      form(ctx, oval([x, y - 0.004 * k], 0.17 * k, 0.038 * k, 0, 30), '#d9d0e8');
    }
    form(ctx, [[x - 0.15 * k, y], [x + 0.16 * k, y], [x + 0.4 * k, y + 0.07 * k], [x + 0.12 * k, y + 0.08 * k]], rgba('#5a5296', 0.4 * stand));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(Math.max(0.04, Math.abs(Math.cos(Math.PI * flip))), stand);
    ctx.drawImage(pictures[flip > 0.5 ? 1 : 0], -60 * px, -112 * px, 120 * px, 124 * px);
    ctx.restore();
  }
  // whose slices they are
  const shown = 1 - lin(s.r('6.06') + 0.1, s.r('6.06') + 0.35, t);
  const [cx, cy] = S.pt(0.31, 0.03, -0.1);
  if (shown > 0) {
    const size = 0.5 * S.k(-0.1);
    const not = lin(s.w('there') - 0.05, s.w('yet') + 0.05, t);
    ctx.save();
    ctx.globalAlpha *= clamp(shown * 4);
    shade(ctx, [[cx - size / 2, cy], [cx + size / 2, cy], [cx + size * 0.72, cy + 46], [cx - size * 0.2, cy + 46]], 0.4);
    card(ctx, cx, cy, size, {
      lamp: [200, -200], turn: 0.05 * osc(t, 1, 1), tall: 0.66,
      text: (c) => {
        label(c, 'π1', 0, mix(10, -5, s2(not)), { size: 32, align: 'center', color: '#2b2a68' });
        type(c, 'NOT YET', 0, 11, { size: 15, align: 'center', color: '#96520f', a: not, sp: 0.5 });
      },
    });
    ctx.restore();
  }
}
/** The kitchen floor tips backwards and becomes the check of the tablecloth */
export const tilesToPlates = {
  k: 'fn', lead: 0.5, dur: 1.0,
  fn(ctx, u, before, after) {
    // the floor tips away from us, and then it is drawn out from under the field like a cloth
    const down = s2(lin(0, 0.6, u));
    const away = lin(0.4, 1, u) ** 2;
    const picture = pageOf(before);
    if (down > 0) after(ctx);
    if (u < 1) layFlat(ctx, picture, [mix(0, 372, down) + 760 * away, mix(0, 380, down) - 900 * away, mix(W, W - 380, down) + 900 * away], [mix(H, H + 340, down) + 900 * away, mix(0, -1500, down), mix(W, W + 1500, down)], { deep: mix(1, 3.4, down), rows: 270 });
  },
};

// ── 6.07: the bar is higher for a machine ──
const FAIR = 948; // the ground of the fairground
const SUN07 = [260, -420];
const POSTS = [{ x: 610, word: 'YOU' }, { x: 1400, word: 'MACHINE' }];
const KNEE = 214; // how high the bar hangs for you
const PLAY = [matter('#8d7fc4', '#e8dcf8', '#4b4590', '#ffffff'), matter('#e9e0ee', '#ffffff', '#9f94cc', '#ffffff')];
function tent(ctx, x, y, w) {
  const h = w * 0.62;
  const stripes = 9;
  for (let i = 0; i < stripes; i++) {
    const [a, b] = [i / stripes - 0.5, (i + 1) / stripes - 0.5];
    part(ctx, [[x + a * w, y], [x + a * w * 1.06, y - h * 0.5], [x + b * w * 1.06, y - h * 0.5], [x + b * w, y]], PLAY[(i + 1) % 2], SUN07, { edge: 0, s: w * 0.6 });
    part(ctx, [[x + a * w * 1.14, y - h * 0.48], [x + a * w * 0.1, y - h * 1.02], [x + b * w * 0.1, y - h * 1.02], [x + b * w * 1.14, y - h * 0.48]], PLAY[i % 2], SUN07, { edge: 0, s: w * 0.6 });
    part(ctx, oval([x + (a + b) / 2 * w * 1.14, y - h * 0.48], w * 0.0635, h * 0.075, 0, 24), PLAY[i % 2], SUN07, { edge: 0.05 });
  }
  form(ctx, plank(x - 4, y - h * 1.2, 8, h * 0.2), '#4b4590');
  form(ctx, [[x + 4, y - h * 1.2], [x + w * 0.1, y - h * 1.16], [x + 4, y - h * 1.12]], '#5fb6c9');
}
/** A measuring board: a pole with ticks, a plate with its word and the bar at `high` px above the ground */
function board(ctx, { x, word }, high) {
  shade(ctx, [[x - 60, FAIR], [x + 60, FAIR], [x + 460, FAIR + 74], [x + 250, FAIR + 74]], 0.42);
  part(ctx, plank(x - 118, FAIR - 14, 236, 22, 6), INKED, SUN07, { edge: 0.1 });
  const top = Math.max(high + 70, 300);
  part(ctx, plank(x - 28, FAIR - top, 56, top - 6, 5), WOODS.white, SUN07, { edge: 0.06, deep: 200 });
  for (let up = 40; up < Math.min(top - 10, FAIR + 80); up += 20) form(ctx, plank(x + 28 - (up % 100 === 0 ? 40 : 20), FAIR - up, up % 100 === 0 ? 40 : 20, 4), '#4b4590');
  // its name hangs right under the bar for you, and stays at the same height for the machine
  const size = fit(ctx, word, word === 'YOU' ? 216 : 330);
  const wide = word === 'YOU' ? 270 : 384;
  const plate = FAIR - 430;
  if (high < 900 || word !== 'YOU') {
    part(ctx, plank(x - wide / 2, plate - 74, wide, 134, 12), PLAY[1], SUN07, { edge: 0.04 });
    type(ctx, word, x, plate - 7 + size * 0.36, { size, align: 'center', color: '#2b2a68' });
  }
}
function arrow(ctx, x, y, way) {
  part(ctx, plank(x - 175, y - 15, 350, 30, 8), BRASS, SUN07, { edge: 0.12 });
  part(ctx, [[x + way * 175, y - 32], [x + way * 232, y], [x + way * 175, y + 32]], BRASS, SUN07, { edge: 0.1 });
}
function measured(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const jump = s2(lin(s.w('higher') - 0.16, s.w('higher') + 0.5, t));
  const high = mix(KNEE, 1300, jump);
  const zoom = mix(1.05, 1, s2(share));
  const risen = q4(lin(s.a - RISE.lead, s.a - RISE.lead + RISE.dur, t));
  fieldSky(ctx);
  halo(ctx, 240, 60, 560, '#fff2d0', 0.7 * risen);
  scaled(ctx, 960 * (1 - zoom), FAIR * (1 - zoom) + 720 * (1 - risen), zoom, (c) => {
    form(c, spline([[-140, 830], [300, 800], [900, 828], [1500, 796], [2080, 830]], 40).concat([[2080, 1300], [-140, 1300]]), '#a9b4e4', sh(200, 760, 1200, 880, '#fff0d8', 0.8));
    tent(c, 968, 880, 640);
    tent(c, 1800, 872, 420);
    tent(c, 60, 872, 360);
    for (const [from, to] of [[[-80, 210], [620, 262]], [[1300, 262], [2010, 180]]]) {
      const line = spline([from, [(from[0] + to[0]) / 2, Math.max(from[1], to[1]) + 96 + 8 * osc(t, 0.4, 1)], to], 22);
      c.strokeStyle = '#6257a6';
      c.lineWidth = 4;
      c.beginPath();
      line.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
      line.slice(1, -1).filter((_, i) => i % 3 === 0).forEach(([x, y], i) => part(c, [[x - 24, y], [x + 24, y + 2], [x + 3 * osc(t, 1, i), y + 54]], [PLAY[0], PLAY[1], matter('#5fb6c9', '#dff8f4', '#2f5f9a', '#ffffff')][i % 3], SUN07, { edge: 0.06 }));
    }
    form(c, plank(-140, 872, W + 280, 340), '#c9b9dc', sh(100, 860, 1200, 1100, '#fff0d8', 0.85), sh(0, 1180, 0, 960, '#8f82c6', 0.6));
    board(c, POSTS[0], KNEE);
    board(c, POSTS[1], high);
    // you simply step over yours
    const you = [290 + 34 * share, FAIR + 18, 680];
    shade(c, [[you[0] - 60, FAIR + 18], [you[0] + 60, FAIR + 18], [you[0] + 420, FAIR + 100], [you[0] + 260, FAIR + 100]], 0.4);
    armTo(c, you, CAST.you, [you[0] + 30, you[1] - 272], { lamp: SUN07, pose: 'rest', bend: -1, dim: 0.5 }); // the elbows point backwards
    personS(c, ...you, { ...CAST.you, t, arms: 'none', nod: 0.06 * jump, l: 1, r: 0.25, ph: 0.02 });
    armTo(c, you, CAST.you, [you[0] + 10 + 3 * osc(t, 0.5, 1), you[1] - 264], { lamp: SUN07, pose: 'rest', bend: -1 });
    arrow(c, POSTS[0].x, FAIR - KNEE, 1);
    if (high < 1150) arrow(c, POSTS[1].x, FAIR - high, -1);
    // he stretches after his
    const tip = s2(lin(s.w('higher') + 0.05, s.w('machine'), t));
    const [rx, ry] = [1040, FAIR + 10];
    shade(c, [[rx - 90, ry], [rx + 90, ry], [rx + 440, ry + 90], [rx + 220, ry + 90]], 0.42);
    robotF(c, rx, ry - 16 * tip, 600 * (1 + 0.03 * tip), { who: SHELL.day, lamp: SUN07, turn: mix(0.7, 0.85, tip), tilt: -0.2 * tip, lean: 0.06 * tip + 0.012 * osc(t, 1.6, 0), nod: -14 * tip, right: { to: [mix(180, 250, tip) + 250 * Math.sin(Math.PI * tip), mix(-420, -1130 - 14 * osc(t, 2.2, 1), tip)] /* round the outside, not across the face */, pose: tip > 0.4 ? 'reach' : 'rest' }, left: { to: [-190, -430], pose: 'rest' }, mind: 0.8 });
  });
}
/** The field sinks out of the picture, the fair stands behind it. Two columns of the field stand up as the poles of the two boards */
const fieldToFair = {
  k: 'fn', ...RISE,
  fn(ctx, u, before, after, t, s) {
    const v = q4(u);
    const sunk = 760 * v;
    after(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-10, fieldView(t, s).Y(0, ROWS * ROW) - 42 + sunk, W + 20, H + 20);
    ctx.clip();
    ctx.translate(0, sunk);
    before(ctx);
    ctx.restore();
    const there = clamp(v / 0.06) * clamp((1 - v) / 0.12);
    if (there <= 0) return;
    ctx.save();
    ctx.globalAlpha *= there;
    for (const { x } of POSTS) {
      const lying = [[mix(960, x, 0.55) - 14, 430], [mix(960, x, 0.55) + 14, 430], [x + (x - 960) * 0.9 + 74, 1160], [x + (x - 960) * 0.9 - 74, 1160]];
      const standing = [[x - 28, FAIR - 300], [x + 28, FAIR - 300], [x + 28, FAIR - 6], [x - 28, FAIR - 6]];
      part(ctx, lying.map(([px, py], i) => [mix(px, standing[i][0], v), mix(py, standing[i][1], v)]), WOODS.white, SUN07, { edge: 0.05 });
    }
    ctx.restore();
  },
};

// ── 6.08: you shrug ──
const EDGE = 806; // the edge of the breakfast table, and of the counter after it
const SUN08 = [1900, -160];
const breakfastLight = around(1560, 330, 980, 0.8, 1.5);
function frontEdge(ctx, wood, y = EDGE) {
  ledge(ctx, -140, y, W + 280, 46, wood);
  form(ctx, plank(-140, y + 46, W + 280, 340), '#6d66ae', sh(1800, 840, 700, 1100, '#b7aee0', 0.7));
}
function shrug(ctx, t, s) {
  const up = s2(lin(s.w('shrug') - 0.2, s.w('shrug') + 0.12, t)) * (1 - s2(lin(s.b - 0.52, s.b - 0.18, t)));
  const share = lin(s.a, s.b, t);
  const zoom = mix(1, 1.05, s2(share));
  scaled(ctx, 960 * (1 - zoom), 620 * (1 - zoom), zoom, (c) => {
    wall(c, 'your breakfast', (x, y) => 0.22 + 0.74 * breakfastLight(x, y));
    // the window with the morning in it, a shelf with your things
    part(c, plank(1310, 70, 470, 520, 10), WOODS.white, SUN08, { edge: 0.03 });
    form(c, plank(1336, 96, 418, 466), '#a9c0f4', sh(0, 560, 0, 160, '#fff0d6', 0.95), orb(1640, 230, 260, '#fffaf0', 0.9));
    for (const line of [plank(1538, 96, 14, 466), plank(1336, 322, 418, 14)]) form(c, line, '#e6def0');
    form(c, [[1310, 600], [1780, 600], [900, 1000], [120, 1000]], null, sh(1500, 560, 400, 900, '#fff6e2', 0.4));
    part(c, plank(120, 392, 420, 22, 4), WOODS.pale, SUN08, { edge: 0.1 });
    shade(c, plank(120, 414, 420, 22), 0.3);
    [[176, 70], [272, 78], [372, 62], [470, 72]].forEach(([x, w], i) => (i % 2 ? part(c, plank(x - w / 2, 392 - w * 1.4, w, w * 1.4, 8), [matter('#7f9fd0', '#eef4ff', '#4a5aa4', '#ffffff'), matter('#c98a54', '#ffe2b4', '#7a4a5a', '#fff6dc')][i >> 1], SUN08) : cup(c, x, 392, w, { lamp: SUN08, coffee: 0, light: i ? undefined : CHINA })));
    // you
    const [x, y, h] = [960, 1560 - 26 * up, 1340];
    const size = h / 1000;
    const you = [x, y, h];
    const breath = 3 * osc(t, 0.5, 0);
    const lean = 0.035 * up;
    personF(c, x, y + breath, h, { ...CAST.you, t, arms: 'none', lean: -lean, nod: 0.3 * (1 - up), l: 0.3, r: 1 });
    const plateAt = [604, 730];
    const [left, right] = [[mix(676, 604, up), mix(724, 560, up) + breath], [mix(1250, 1330, up), mix(776, 566, up) + breath]];
    const arm = { lamp: SUN08, thick: 1.05, bend: 1 };
    armTo(c, you, CAST.you, left, { ...arm, from: [-104, -752], bend: 1, pose: 'cup', turn: 0.2, flip: true });
    armTo(c, you, CAST.you, right, { ...arm, from: [104, -752], bend: -1, pose: up > 0.5 ? 'cup' : 'rest', turn: -0.2 });
    // the slice lies on your left palm and smokes
    const slice = [left[0] - 34 * size, left[1] - 116];
    toast(c, ...slice, 236, { burnt: 1, angle: mix(-0.06, -0.24, up), lamp: SUN08, thick: 5, butter: s2(lin(s.b - 0.6, s.b - 0.35, t)) });
    steam(c, slice[0], slice[1] - 110, 230, t, { strength: 0.75, colour: '#7d74b8', strands: 2 });
    frontEdge(c, WOODS.pale);
    // breakfast
    shade(c, oval([plateAt[0] - 210, EDGE + 4], 170, 14), 0.35);
    part(c, oval([410, EDGE - 6], 160, 22), CHINA, SUN08, { edge: 0.05 });
    part(c, oval([410, EDGE - 11], 104, 12), { ...CHINA, ground: '#d8cde6' }, SUN08);
    part(c, plank(1290, EDGE - 24, 220, 20, 10), CHINA, SUN08, { edge: 0.1 });
    part(c, plank(1328, EDGE - 78, 140, 56, 8), matter('#f2cf6c', '#fffbe0', '#c98a48', '#ffffff'), SUN08, { edge: 0.06 });
    cup(c, 1640, EDGE + 4, 136, { lamp: SUN08 });
    steam(c, 1640, EDGE - 130, 150, t, { strength: 0.6, colour: '#ffffff' });
  });
}
const barToTable = (next) => ({
  k: 'fn', lead: 0.36, dur: 0.8,
  fn(ctx, u, before, after, t) {
    const zoom = mix(1, 1.05, s2(lin(next.a, next.b, t)));
    flight(ctx, u, before, after, {
      a: [POSTS[0].x, FAIR - KNEE, 175], b: [960, 620 + (EDGE + 23 - 620) * zoom, 1100 * zoom], m: [960, 720, 1110], edge: (r) => plank(-r, -r * 0.05, 2 * r, r * 0.1),
      carrier(c, [x, y, r], v) {
        const there = inBetween(v, 0.1);
        if (there <= 0) return;
        c.save();
        c.globalAlpha *= there;
        const tall = mix(0.086, 0.021, s2(v)) * r;
        part(c, plank(x - r, y - tall, 2 * r, 2 * tall, tall * 0.3), v < 0.5 ? BRASS : WOODS.pale, [x + 400, y - 900], { edge: 0.08 });
        c.restore();
      },
    });
  },
});

// ── 6.09: you want your money back ──
const FLOOR = 1000;
const TOP = 640; // the top of the counter
const LAMP09 = [1500, -300];
const shop = around(1420, 300, 1000, 0.85, 1.6);
/** Somebody who carries a robot under one arm like an ironing board. x = where he stands */
function carrier(ctx, x, person_, t, { h = 740, ph = 0, amp = 0, robot = SHELL.day, long = 640, put: off = null, open = 0 } = {}) {
  const you = [x, FLOOR, h];
  const hip = [x + 24, FLOOR - h * 0.545 + 5 * Math.abs(Math.sin(ph * 2 * Math.PI)) * amp];
  shade(ctx, oval([x - 60, FLOOR + 6], 190, 15), 0.42);
  personS(ctx, x, FLOOR, h, { ...person_, t, arms: 'none', ph, amp, l: 0.2, r: 1, lean: off ? 0 : -0.06 });
  const at0 = off ?? [hip[0], hip[1], 0];
  scaled(ctx, at0[0], at0[1], 1, (c) => robotS(c, 0, long * 0.52, long, { who: robot, lamp: [900, -300], eye: 0.25 + 0.75 * lin(0.96, 1, Math.sin(t * 1.7 + x)), mind: 0, look: 1 }), Math.PI / 2 + at0[2]);
  const wrist = off ? [mix(x + 200, x + 214, open), mix(TOP - 40, TOP - 176, open)] : [hip[0] + 96, hip[1] + 40];
  armTo(ctx, you, person_, wrist, { lamp: LAMP09, bend: 1, pose: open > 0.5 ? 'cup' : off ? 'reach' : 'cup', turn: off ? 0 : -0.6 });
}
function returns(ctx, t, s) {
  const share = lin(s.a, s.b, t);
  const slam = s.w('want');
  const walk = s2(lin(s.a - 0.6, slam - 0.25, t));
  const heave = s2(lin(slam - 0.3, slam + 0.1, t));
  const open = s2(lin(s.w('money') - 0.14, s.w('money') + 0.14, t));
  const thud = Math.max(0, 1 - Math.abs(t - slam - 0.12) / 0.12) * 5;
  const pan = 60 * s2(share);
  ctx.save();
  ctx.translate(-pan, thud);
  wall(ctx, 'the shop', (x, y) => 0.12 + 0.8 * shop(x, y) + 0.1 * clamp(1 - y / 900));
  ctx.drawImage(shelfOfRobots(), 960, 150);
  form(ctx, plank(-140, FLOOR - 40, W + 400, 300), '#8f86c4', sh(1500, 940, 700, 1080, '#f0dfe6', 0.8));
  // the sign
  for (const x of [470, 1010]) form(ctx, plank(x, -40, 5, 130), '#5a5296');
  part(ctx, plank(350, 84, 780, 176, 14), matter('#3d4390', '#a9b0ee', '#1f2362', '#ffffff'), LAMP09, { edge: 0.03, wrap: 0.3 });
  type(ctx, 'RETURNS', 740, 225, { size: fit(ctx, 'RETURNS', 640), align: 'center', color: '#fff6e2' });
  // the clerk behind the counter
  const clerk = [1800, FLOOR - 24, 740];
  personS(ctx, ...clerk, { ...other(3), t, flip: true, arms: 'none', l: 0.3, r: 0.9, nod: -0.2 * open });
  // the counter
  part(ctx, plank(1240, TOP, 900, 30, 5), WOODS.pale, LAMP09, { edge: 0.1, deep: 300 });
  part(ctx, plank(1262, TOP + 30, 880, FLOOR - TOP - 30), matter('#7d74b8', '#e0cfe6', '#4b4590', '#ffffff'), [900, 300], { edge: 0.02, wrap: 0.4 });
  for (let x = 1330; x < 2100; x += 112) form(ctx, plank(x, TOP + 58, 6, FLOOR - TOP - 80), '#5a5296');
  // the others wait behind you with theirs
  const step = (i) => 30 * s2(lin(s.w('robot') + 0.2 * i, s.w('robot') + 0.6 + 0.2 * i, t));
  carrier(ctx, -210 + step(2), other(4), t, { robot: SHELL.hall, h: 700 });
  carrier(ctx, 300 + step(1), other(0), t, { robot: SHELL.hall, h: 760 });
  const x = mix(610, 1010, walk);
  const from = [x + 24, FLOOR - 740 * 0.545, 0];
  const lift = heave > 0 ? [mix(from[0], 1436, heave), mix(from[1], TOP - 62, heave) - 90 * Math.sin(Math.PI * heave), 0] : null;
  carrier(ctx, x, CAST.you, t, { ph: (x - 610) / (STRIDE * 740), amp: 1 - lin(0.85, 1, walk), put: lift, open });
  // he counts the notes into your hand
  const give = s2(lin(s.w('money') - 0.05, s.w('back') + 0.1, t));
  const fan = [mix(1700, 1462, give), mix(TOP - 60, TOP - 196, give)];
  for (let i = 0; i < 4; i++) part(ctx, put(plank(-104, -27, 104, 54, 3), fan, 0.5 - i * 0.24), matter('#9fc3a4', '#f2fbe4', '#54788e', '#ffffff'), LAMP09, { edge: 0.06 });
  armTo(ctx, clerk, other(3), [fan[0] + 34, fan[1] + 8], { flipped: true, lamp: LAMP09, bend: -1, pose: 'pinch', flip: true });
  puffs(ctx, 1436, TOP - 6, 90, t - slam - 0.1, { colour: '#ffffff', a: 0.7, up: 0.35, wide: 3, long: 0.6 });
  ctx.restore();
}
/** The shelf behind the counter: they lie in it like boards */
const shelfOfRobots = () => art('returned robots in a shelf', 1040, 520, (c) => {
  part(c, plank(0, 0, 1040, 500, 8), WOODS.white, [600, -400], { edge: 0.01, wrap: 0.3 });
  for (let row = 0; row < 3; row++) {
    form(c, plank(20, 18 + row * 160, 1000, 142, 4), '#8279bc', sh(0, 20 + row * 160, 0, 130 + row * 160, '#4b4590', 0.8));
    for (let i = 0; i < 2; i++) {
      if (row === 1 && i === 1) continue;
      scaled(c, 250 + i * 480 + row * 24, 112 + row * 160, 1, (q) => robotS(q, 0, 218, 420, { who: SHELL.hall, lamp: [-600, -300], eye: 0.15, mind: 0 }), Math.PI / 2);
    }
  }
});
/** Table and counter stand side by side, with a pillar between the two rooms */
const alongTheEdge = {
  k: 'fn', lead: 0.36, dur: 0.85,
  fn(ctx, u, before, after) {
    const v = q4(u);
    wander(ctx, v, before, after, [W + 260, 0]);
    part(ctx, plank(W - (W + 260) * v - 2, -60, 264, H + 120), matter('#5a5296', '#cbb8dc', '#34306e', '#fff0d8'), [W - (W + 260) * v - 900, -200], { edge: 0.02, wrap: 0.5 });
  },
};

export default (T, counterToSock) => [
  { id: '6.05', draw: field, out: fieldToFair },
  { id: '6.07', draw: measured, out: barToTable, fast: (s) => [[s.w('higher') - 0.16, s.w('higher') + 0.5]] },
  { id: '6.08', draw: shrug, out: alongTheEdge },
  { id: '6.09', draw: returns, out: counterToSock },
];
