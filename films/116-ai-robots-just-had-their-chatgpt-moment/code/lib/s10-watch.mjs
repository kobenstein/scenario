// 10.01 to 10.06: you turn away from the show to the one set place, your thumb swipes dancers and launch away, the curtain falls and is the cloth of the long table. Then your feet on the reports, and you on the couch.
import { art, clamp, even, form, halo, H, lin, mix, morph, orb, osc, P, personT, prng, resample, ring, rgba, s2, sh, stage, type, W } from '../../../../bausatz/index.mjs';
import { capsule, CAST, cloth, label, matter, oval, part, PITCH, place, places, plank, put, ROBOT_STRIDE, robotF, robotS, SHELL, tableOn, YOURS } from './signs.mjs';
import { eye } from './s1.mjs';
import { phoneScreen } from './s10-checks.mjs';
import { sleeve, through } from './hook-parts.mjs';
import { flight } from './s6-fly.mjs';
import { curtain, dance, shoes } from './s3-party.mjs';
import { come, EVENING, falling, field, FULL, lying, pendant, socked, thumb, VELVET } from './s10.mjs';

// ── 10.01: the show and the table ──
const PLANKS = matter('#4a2f78', '#e09ab0', '#1a1046', '#ffd9a8');
const STAGE = { top: 628, left: -140, right: 1190 };
const show = () => art('s10 show', 1500, 960, (c) => { // drawn at -160, -100
  c.translate(160, 100);
  curtainStill(c, STAGE.left, STAGE.right, -100, 632);
  form(c, plank(STAGE.left, STAGE.top - 6, STAGE.right - STAGE.left, 62), '#6d4390', sh(0, STAGE.top + 60, 0, STAGE.top - 10, '#ffbf8c', 0.8), orb(520, STAGE.top, 520, '#ffe2ac', 0.8));
  part(c, plank(STAGE.left, STAGE.top + 52, STAGE.right - STAGE.left, 86), PLANKS, [500, 400], { edge: 0.02, dark: 0.5 });
  for (let i = 0; i < 17; i++) { // foot lights
    const x = STAGE.left + 60 + i * 80;
    part(c, oval([x, STAGE.top + 94], 15), matter('#ffd27c', '#fffbe6', '#c9792f', '#ffffff'), [x, STAGE.top], { wrap: 0.7 });
    halo(c, x, STAGE.top + 94, 54, P.g1, 0.5, { grain: 0.3 });
  }
  form(c, plank(STAGE.right - 6, -100, 26, 870), '#0a0930');
});
const curtainStill = (c, left, right, top, hem) => curtain(c, left, right, top, () => hem, 0, { lamp: [520, 300], live: 0, fold: 62 });
const random = prng(9107);
const CONFETTI = Array.from({ length: 70 }, (_, i) => { return { x: 40 + 1090 * random(), late: random() * 2.4, fall: 1.5 + random(), size: 7 + 9 * random(), spin: 3 + 4 * random(), colour: [P.g1, '#ff9e80', '#8fe0c8', '#f6ecff', '#b18cf0'][i % 5], rest: STAGE.top + 4 + 38 * random() }; });
/** Strips of paper that sail down and stay on the boards */
function glitter(ctx, t) {
  for (const { x, late, fall, size, spin, colour, rest } of CONFETTI) {
    const turn = ((t + late) % (fall + 1.2)) / fall;
    const y = Math.min(rest, mix(-60, rest, turn));
    const lies = y >= rest;
    const px = x + (lies ? 0 : 26 * Math.sin(3 * turn * fall + late * 9)) ;
    form(ctx, put(plank(-size, -size * 0.36, 2 * size, size * 0.72), [px, y], lies ? 0.3 : spin * turn), colour);
  }
}
/** The stage with three dancers. extra(c) = whoever stands in front of it */
function stageShow(ctx, t) {
  ctx.drawImage(show(), -160, -100);
  const beams = [[180, 0.16, 0], [540, 0.2, 2], [900, 0.16, 4]];
  for (const [x, wide, phase] of beams) {
    const foot = x + osc(t, 150, phase, 1.5);
    form(ctx, [[x - 16, -120], [x + 16, -120], [foot + 640 * wide, STAGE.top + 30], [foot - 640 * wide, STAGE.top + 30]], null, sh(x, -120, foot, STAGE.top + 40, '#ffe3b0', 0.5, 1));
  }
  for (const [x, h, shift] of [[226, 330, 0], [520, 372, 0], [900, 330, 0]]) {
    form(ctx, oval([x, STAGE.top + 26], 92, 13), rgba('#150b3c', 0.55));
    robotF(ctx, x, STAGE.top + 26, h, { who: SHELL.hall, lamp: [x, -300], ...dance(t + shift), eye: 1, mind: 0 });
  }
  glitter(ctx, t);
}
const PLATE = { u: 0.26, k: 1080 };
/** The one set place in front, on the right. on 0..1 = its lamp is lit */
function setPlace(ctx, t, on) {
  const S = stage({ x: 0, h: 1.18, d: 1300 / PLATE.k + 0.08, yh: 106, f: 1300 });
  const T = tableOn(S, { at: [370 / PLATE.k - PLATE.u, 0], length: 4, width: 0.96, lamp: [0.42, 1.75, 0.05] });
  cloth(ctx, T, { light: VELVET, hem: 0.5, sway: t, legs: null, shade: 0 });
  ctx.save();
  ctx.beginPath();
  [T.spot(0, -0.48), T.spot(4, -0.48), T.spot(4, 0.48), T.spot(0, 0.48)].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  form(ctx, FULL, rgba('#0c0a34', 0.5 * (1 - on)));
  const [x, y] = T.spot(PLATE.u, -0.05);
  ctx.translate(x, y);
  ctx.scale(1, 0.42);
  form(ctx, oval([0, 0], 760), null, orb(0, 0, 760, '#ffc98a', 0.95 * on, 0.9));
  ctx.restore();
  place(ctx, T, PLATE.u, { light: on > 0.5 ? 'dusk' : 'hall', fill: 0 });
  return T;
}
/** 0..1 how far the look has gone from the show to the table */
const turned = (t, s) => come(t, s.w('watch') - 0.6, 0.95);
/** 0..1 we walk past you to the stage */
const closer = (t, s) => come(t, s.r('10.02') - 0.12, 0.66);
function hall(ctx, t, s) {
  const [turn, near] = [turned(t, s), closer(t, s)];
  const on = come(t, s.w('right') - 0.1, 0.32) * (1 + 0.03 * Math.sin(17 * t) * (t < s.w('right') + 0.6 ? 1 : 0));
  const drift = 26 * lin(s.a, s.r('10.02'), t);
  through(ctx, { x: mix(960 + drift, 618, near), y: mix(540, 432, near), s: mix(1.02, 1.36, near) }, (c) => {
    field(c, 'hall', EVENING, 0.16, [560, 420, 760, 460, 0.6], [1420, 700, 620, 420, 0.24]);
    form(c, plank(-200, 760, 2400, 500), '#241653', orb(560, 800, 760, '#c67d92', 0.8, 1), sh(0, 1100, 0, 780, '#0b0a2c', 0.75));
    stageShow(c, t);
    if (on > 0 && near < 1) form(c, plank(-200, -200, 2400, 1500), null, (q) => { q.globalAlpha *= 0.34 * on * (1 - near); q.fillStyle = '#0a0a30'; q.fill(); }); // the show pales
  });
  if (near >= 1) return;
  // you stand in front of it, then the look goes past you
  through(ctx, { x: mix(960, -260, near), y: mix(540, 300, near), s: mix(1, 1.9, near) }, (c) => {
    form(c, oval([770, 802], 128, 17), rgba('#0b0a2c', 0.7));
    personT(c, 760, 800, 460, { ...CAST.you, t, u: 1 - turn, side: 1, back: 1, nod: -0.35 * come(t, s.w('right') - 0.2, 0.4), l: 0.7 * (1 - on) + 0.25, r: 0.4 + 0.6 * on });
    pendant(c, 1380, 96, 250, 640, on, { cone: 0.5, spread: 1.7 });
    setPlace(c, t, on);
  });
}

// ── 10.02: the launch, and your thumb ──
const PODIUM = matter('#5a4a9c', '#e4c4e0', '#1d1650', '#fff0d2');
const heads = () => art('s10 crowd', 2200, 520, (c) => {
  const random = prng(77);
  for (const [row, y] of [[0, 190], [1, 300]]) for (let i = 0; i < 13; i++) {
    const x = 60 + i * 175 + row * 80 + 40 * random();
    const r = 62 + 12 * random() + row * 14;
    const cloak = matter(['#1b1650', '#241d63'][row], '#8c6fb4', '#0a0828', '#ffd9b0');
    part(c, even([[x - r * 1.9, 560, 1], [x - r * 1.5, y + r * 1.4], [x, y + r * 0.8], [x + r * 1.5, y + r * 1.4], [x + r * 1.9, 560, 1]], 60, 0.5), cloak, [1100, -500], { edge: 0.05 });
    part(c, oval([x, y], r * 0.86, r), cloak, [1100, -500], { edge: 0.07 });
    if (i % 3 === row) { // somebody films it
      part(c, capsule([x + r * 1.3, y + r * 1.5], [x + r * 1.1, y - r * 0.8], r * 0.3, r * 0.2), cloak, [1100, -500], { edge: 0.05 });
      form(c, put(plank(-r * 0.5, -r * 1.8, r, r * 1.7, 8), [x + r * 1.1, y - r * 0.6], 0.06), '#9fc4ff', sh(x, y - 2 * r, x, y, '#ffffff', 0.6));
    }
  }
});
function launch(ctx, t) {
  field(ctx, 'launch', EVENING, 0.05, [960, 420, 620, 520, 0.72], [960, 800, 900, 260, 0.2]);
  for (const x of [-520, -260, 0, 260, 520]) form(ctx, [[960 + x * 1.5 - 20, -140], [960 + x * 1.5 + 20, -140], [960 + x * 0.35 + 170 + osc(t, 30, x), 760], [960 + x * 0.35 - 170 + osc(t, 30, x), 760]], null, sh(0, -140, 0, 800, '#ffe3b0', 0.3, 1));
  part(ctx, oval([960, 742], 430, 58), PODIUM, [960, -400], { edge: 0.03 });
  form(ctx, [[530, 742], [1390, 742], [1370, 900], [550, 900]], '#241a5c', sh(960, 760, 960, 900, '#0b0a2c', 0.7));
  part(ctx, oval([960, 742], 430, 58), PODIUM, [960, -400], { edge: 0.03 });
  form(ctx, oval([960, 748], 150, 20), rgba('#140e3e', 0.6));
  robotF(ctx, 960, 750, 610, { who: SHELL.day, lamp: [900, -400], eye: 1, mind: 0, lean: 0.05 * Math.sin(3 * t), left: { to: [-330, -1000], pose: 'reach', bend: 1 }, right: { to: [330, -1000 + 26 * Math.sin(5 * t)], pose: 'reach', bend: -1 } });
  ctx.drawImage(heads(), -140, 640 + osc(t, 6, 1, 2));
}
const SHOES = [960, 838];
/** What is left when it is swiped away: a curtain, and somebody stands behind it */
function backstage(ctx, t, s) {
  form(ctx, plank(-120, 640, 2160, 300), '#6a3a4e', orb(980, 830, 640, '#ffc56e', 0.95, 0.7));
  form(ctx, plank(-120, 812, 2160, 60), '#a8704e', orb(980, 830, 560, '#ffe6ac', 0.95, 0.5));
  shoes(ctx, ...SHOES, 330, Math.sin(2.1 * t), { lamp: [1500, 200] });
  const up = come(t, s.r('10.03') - 0.25, 0.5);
  curtain(ctx, -130, 2050, -160, (x) => mix(852, 688 + 26 * Math.abs((x - 960) / 960) ** 2, up * Math.exp(-(((x - 960) / 700) ** 4))), t, { lamp: [760, 200], fold: 116 });
  form(ctx, plank(-120, 866, 2160, 340), '#43307e', orb(960, 900, 760, '#ffc98e', 0.85 * up, 0.8), sh(0, 1120, 0, 960, '#0d0a2e', 0.6));
  form(ctx, plank(-120, 858, 2160, 12), '#1d1550');
  const a = come(t, s.w('staged') - 0.06, 0.16);
  if (a > 0) {
    type(ctx, 'STAGED', 966, 478, { size: 380, align: 'center', color: '#24124f', a: 0.7 * a });
    type(ctx, 'STAGED', 960, 470, { size: 380, align: 'center', color: '#fff0d8', a });
  }
}
/** How many pages have gone up, 0 | 1 | 2 with the swipes between them, and how the thumb lies: [pages, press, y shift] */
function swipes(t, s) {
  const starts = [s.w('dancing') + 0.02, s.w('events') - 0.1];
  const gone = starts.map((a) => lin(a, a + 0.42, t));
  return { pages: gone.reduce((sum, u) => sum + 1 - (1 - u) ** 3, 0), starts };
}
const GAP = 1130;
function swiping(ctx, t, s) {
  const { pages, starts } = swipes(t, s);
  const draw = [hall, launch, backstage];
  draw.forEach((page, i) => {
    const y = (i - pages) * GAP;
    if (Math.abs(y) >= GAP - 1) return;
    ctx.save();
    ctx.translate(0, y);
    ctx.beginPath();
    ctx.rect(-120, y === 0 ? -120 : -8, W + 240, y === 0 ? 1320 : 1096);
    ctx.clip();
    page(ctx, t, s);
    ctx.restore();
    if (y > -GAP && y < 0) form(ctx, plank(-120, y + 1088, W + 240, 34), '#04051c');
  });
  // the thumb comes up from below, pushes, lets go and gets hold again
  const [one, two] = starts;
  const show = come(t, one - 0.42, 0.34) * (1 - come(t, two + 0.36, 0.4));
  if (show <= 0) return;
  const push = (a) => mix(0, -470, 1 - (1 - lin(a, a + 0.42, t)) ** 3);
  const back = come(t, one + 0.5, two - one - 0.55);
  const y = 700 + push(one) * (1 - back) + (t > two ? push(two) : 0);
  const lifted = Math.sin(Math.PI * back);
  thumb(ctx, 1330 + 60 * lifted + 700 * (1 - show), y + 700 * (1 - show) - 30 * lifted, 138 + 14 * lifted, -0.42, [500, -300], 1 - lifted);
}

// ── 10.04: the long table ──
const SET = { at: [-0.62, -1.5], h: 1.66, yaw: 0.9, yh: 270, f: 1080 };
const NEXT = { ...SET, at: [-0.44, -1.46], h: 1.72, yaw: 0.88 };
const LONG = 15;
const longEye = (t, s) => { const go = lin(s.a, s.e('10.04'), t); return eye({ ...SET, at: SET.at.map((v, i) => mix(v, NEXT.at[i], go)), h: mix(SET.h, NEXT.h, go), yaw: mix(SET.yaw, NEXT.yaw, go) }); };
const longTable = (S) => tableOn(S, { at: [0, 0], length: LONG, width: 1.02, lamp: [1.5, 3.4, -0.6] });
const TOOLS = matter('#4b4aa0', '#ffc78e', '#17154c', '#ffe9c4');
/** Three rooms next to each other as flats of a theatre, each 2300 px wide: a kitchen, a workshop, a greenhouse */
const rooms = () => art('s10 rooms', 6900, 700, (c) => {
  const wall = (i, colour, glow, low) => form(c, plank(i * 2300, 0, 2296, 700), colour, orb(i * 2300 + 1300, 260, 780, glow, 0.8, 1), sh(0, 720, 0, 420, low, 0.7));
  wall(0, '#4d3585', '#e39a8c', '#150f40');
  wall(1, '#28407e', '#e7a77c', '#0c1440');
  wall(2, '#256070', '#f2bd84', '#0c2648');
  const near = (x) => [Math.floor(x / 2300) * 2300 + 1300, 120];
  for (let x = 40; x < 2200; x += 330) { // cupboards and pans
    part(c, plank(x, 40, 300, 210, 6), matter('#5c4096', '#f0b092', '#231a5c', '#ffe0b8'), near(x), { edge: 0.03 });
    part(c, oval([x + 270, 150], 8), matter(P.g2, P.g0, P.g5), near(x));
    if (x % 660 < 330) { part(c, capsule([x + 150, 300], [x + 150, 350], 6), TOOLS, near(x)); part(c, oval([x + 150, 410], 62), TOOLS, near(x), { edge: 0.05 }); }
  }
  for (let i = 0; i < 9; i++) { // tools on the wall
    const x = 2300 + 130 + i * 240;
    form(c, plank(x - 90, 96, 180, 7), '#142258');
    if (i % 3 === 0) { part(c, capsule([x, 120], [x, 320], 13), TOOLS, near(x)); part(c, plank(x - 62, 110, 124, 46, 6), TOOLS, near(x), { edge: 0.06 }); }
    if (i % 3 === 1) { part(c, capsule([x, 150], [x, 340], 15), TOOLS, near(x)); part(c, [...oval([x, 140], 46).slice(6, 42), [x - 12, 140], [x + 12, 140]], TOOLS, near(x), { edge: 0.06 }); }
    if (i % 3 === 2) { part(c, [[x - 30, 110], [x + 30, 110], [x + 74, 380], [x - 8, 380]], TOOLS, near(x), { edge: 0.05 }); form(c, oval([x + 2, 132], 14, 9), '#1c2a66'); }
  }
  for (let i = 0; i < 12; i++) form(c, plank(4600 + i * 200, 0, 9, 700), '#8fc0b0'); // panes
  for (const y of [150, 330]) form(c, plank(4600, y, 2296, 7), '#8fc0b0');
  const leaf = matter('#2f8f76', '#ffd890', '#0f3a58', '#fff3c8');
  for (let i = 0; i < 8; i++) { const x = 4600 + 150 + i * 300; for (let k = -3; k <= 3; k++) part(c, put(even([[0, 0, 1], [46, -90], [0, -260 + 30 * Math.abs(k)], [-46, -90]], 40, 0.5), [x, 560 - (i % 2) * 40], k * 0.36), leaf, near(x), { edge: 0.05 }); part(c, [[x - 66, 540], [x + 66, 540], [x + 48, 690], [x - 48, 690]], matter('#a85a4c', '#ffc490', '#4a2450', '#ffe6c0'), near(x), { edge: 0.05 }); }
  for (const x of [2296, 4596, 6890]) form(c, plank(x - 6, 0, 16, 700), '#0a0a2c');
}, 0.8);
const ROWS = ['LONGEST CHORE', 'BY ITSELF', 'SOMEWHERE NEW'];
const flips = (s) => [s.w('longest'), s.w('by'), s.w('somewhere')];
const BOARD = matter('#f0e4cf', '#fffaf0', '#a99cc6', '#ffffff');
/** The card that says ? MIN like in the hook, with three leaves on one ring each that turn over it. turned = [0..1 …] how far every leaf has come, up 1..0 = it falls from above the picture */
export function flipCard(ctx, x, y, w, turned, { lamp = [x + 500, y - 900], up = 0 } = {}) {
  const h = w * 0.6;
  const tall = h / 3;
  form(ctx, [[x - w * 0.5, y], [x + w * 0.52, y], [x + w * 0.72, y + w * 0.1], [x - w * 0.36, y + w * 0.1]], rgba('#150c3e', 0.55 * (1 - up)));
  ctx.save();
  ctx.translate(0, -up * (y + 0.12 * w));
  form(ctx, [[x - w * 0.49, y - h], [x + w * 0.49, y - h], [x + w * 0.545, y - w * 0.06], [x - w * 0.46, y - w * 0.06]], BOARD.dark);
  part(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w * 0.492, y - h], [x - w * 0.492, y - h]], BOARD, lamp, { edge: 0.015, wrap: 0.3, dark: 0.3 });
  if (turned.some((u) => u < 1)) label(ctx, '? MIN', x, y - 0.17 * w, { size: 0.36 * w, align: 'center', color: P.ink });
  ROWS.forEach((text, i) => {
    const [top, u] = [y - h + i * tall, turned[i]];
    if (u <= 0) return;
    // the first one rises behind the card, comes over its ring and lies down on it, the others only open downwards
    const over = i ? Math.PI / 2 : 0;
    const angle = i ? mix(over, Math.PI, u) : Math.PI * s2(lin(0.3, 1, u));
    const up = angle < Math.PI / 2;
    const high = tall * Math.abs(Math.cos(angle)) * (i ? 1 : s2(lin(0, 0.36, u)));
    if (!up && u < 1) form(ctx, plank(x - w * 0.47, top, w * 0.94, tall), rgba('#3a2a6a', 0.26 * Math.sin(angle) * (i ? lin(0, 0.5, u) : 1))); // its shadow grows with it
    part(ctx, plank(x - w * 0.485, up ? top - high : top, w * 0.97, Math.max(3, high + (i < 2 ? 3 : 0))), BOARD, lamp, { edge: 0.02, wrap: 0.3, dark: 0.3 });
    if (up) return;
    ctx.save();
    ctx.translate(0, top);
    ctx.scale(1, high / tall);
    label(ctx, text, x, tall * 0.75, { size: fitted(ctx, text, Math.min(tall * 0.72, 260), w), align: 'center', color: i ? P.ink : '#8a3f2a' });
    ctx.restore();
  });
  ctx.restore();
}
const fitted = (ctx, text, size, w) => size * Math.min(1, (w * 0.86) / (text.length * size * 0.56));
const CARD = [610, 800, 860];
function longest(ctx, t, s) {
  const S = longEye(t, s);
  field(ctx, 'long', EVENING, 0.1, [1300, 200, 900, 500, 0.4]);
  // the rooms change behind it: somewhere, new
  const slide = s2(lin(s.w('somewhere') - 0.25, s.w('somewhere') + 0.35, t)) + s2(lin(s.w('new') - 0.12, s.w('new') + 0.45, t));
  ctx.drawImage(rooms(), -130 - 2300 * slide - 40 * lin(s.a, s.b, t), -120, 6900, 700);
  form(ctx, plank(-120, 540, 2160, 700), '#1c1450', sh(0, 1100, 0, 540, '#3a2768', 0.6), orb(1350, 660, 700, '#b8708a', 0.55));
  form(ctx, plank(-120, 536, 2160, 9), '#0d0b34');
  const T = longTable(S);
  // it walks along behind the table and lays place after place, all by itself
  const go = lin(s.a, s.b, t);
  const far = mix(1.9, 6.4, go);
  const [rx, ry] = S.to(far + 0.35, 0, 0.95);
  const size = 1.62 * S.size(far + 0.35, 0.95);
  const deal = Math.max(0, Math.sin((2 * Math.PI * (far - 0.31)) / PITCH - 0.9));
  form(ctx, oval([rx, ry], size * 0.24, size * 0.05), rgba('#0b0a2c', 0.6));
  robotS(ctx, rx, ry, size, { who: SHELL.hall, lamp: [1300, -300], ph: far / (ROBOT_STRIDE * 1.62), amp: 0.7, mind: 0.6, eye: 1, bow: 0.05, nod: 0.2, near: { to: [mix(210, 300, deal), mix(-560, -470, deal)], pose: 'flat', angle: 0.1 }, far: { to: [170, -540], pose: 'rest' } });
  cloth(ctx, T, { light: VELVET, sway: t, legs: '#130f3c', hem: 0.4 });
  // the light of the evening goes along the cloth with it
  ctx.save();
  ctx.beginPath();
  [[0.02, -0.5], [LONG, -0.5], [LONG, 0.5], [0.02, 0.5]].map(([u, v]) => T.spot(Math.max(T.from, u), v)).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  const [gx, gy] = T.spot(mix(1.6, far, 0.7), 0);
  ctx.translate(gx, gy);
  ctx.rotate(-0.34);
  ctx.scale(1, 0.4);
  form(ctx, oval([0, 0], 900), null, orb(0, 0, 900, '#ffc48e', 0.85, 0.8));
  ctx.restore();
  places(T, Math.ceil(LONG / PITCH) - 1, (i, u) => {
    const drop = i < 1 ? 0 : lin(u - 0.35, u, far); // where the card stands, there is no plate
    if (drop <= 0) return;
    ctx.save();
    ctx.globalAlpha *= lin(0, 0.35, drop); // out of the robot's hand, not out of nothing
    place(ctx, T, u, { drop: mix(0.55, 1, drop), v: 0.08, full: T.k(u) > 90 });
    ctx.restore();
  });
  const lines = flips(s).map((start, i) => lin(start - (i ? 0.16 : 0.46), start + (i ? 0.12 : 0.16), t));
  // the card falls in when the cloth lies
  const land = s.w('number') + 0.12;
  const up = falling(t, land, 0.3);
  if (up < 1) flipCard(ctx, CARD[0], CARD[1] + 5 * ring(t - land, 5, 8), CARD[2], lines, { up });
}
/** 10.03 to 10.04: the curtain comes down from its rail and is the cloth */
const curtainToCloth = (next) => ({
  k: 'fn', lead: 0.55, dur: 1.15,
  fn(ctx, u, before, after, t) {
    after(ctx);
    if (u >= 1) return;
    const T = longTable(longEye(t, next.s));
    const count = 160;
    const rail = resample([[-130, -130], [2050, -130], [2050, 1210], [-130, 1210]], count);
    const land = resample([T.spot(0, 0.51), T.spot(T.to, 0.51), T.spot(T.to, -0.51, -0.3), T.spot(0, -0.51, -0.36)], count);
    const fall = lin(0, 0.72, u) ** 1.7;
    const lie = s2(lin(0.5, 0.94, u));
    const drop = 860 * fall;
    const shape = rail.map(([x, y]) => [x, y + (y < 1200 ? drop * (1 - (y + 130) / 1340) + 44 * fall * Math.sin(x * 0.011 + 1) : 0)]);
    const now = morph(shape, land, lie);
    ctx.save();
    ctx.beginPath();
    now.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.clip();
    ctx.globalAlpha *= 1 - s2(lin(0.76, 1, u));
    ctx.translate(0, drop * 0.96 + 200 * lie);
    before(ctx);
    ctx.translate(0, -1000);
    curtain(ctx, -130, 2050, -200, () => 992, t, { lamp: [760, 200], fold: 116 }); // what hangs above it
    ctx.restore();
    if (lie < 1 && u > 0.02) form(ctx, now.slice(0, Math.floor(count * 0.32)).map(([x, y]) => [x, y - 7]).concat(now.slice(0, Math.floor(count * 0.32)).map(([x, y]) => [x, y + 15]).reverse()), rgba('#f2c4dc', 0.75 * (1 - lie)));
  },
});

// ── 10.05 and 10.06: the reports and the couch ──
const FLOOR = 868;
const LAMP = [330, 250];
const PILE = [1452, FLOOR]; // the stack of reports, middle of its foot
const SPINES = [[330, 58, '#8a4f3a', '#f0b078'], [300, 44, '#31407e', '#93a4e6'], [344, 66, '#2f7468', '#a2e0bc'], [312, 50, '#7c3f72', '#eaa0b8'], [336, 62, '#3c3a86', '#a9a0f0']];
const HIGH = SPINES.reduce((sum, [, h]) => sum + h, 0);
const COVER = [PILE[0], FLOOR - HIGH - 35, 352]; // the top report, whose cover sheet looks at us
const HEELS = [[1420, FLOOR - HIGH - 74], [1474, FLOOR - HIGH - 118]];
const couchRoom = () => art('s10 couch', 2200, 1300, (c) => {
  c.translate(140, 110);
  form(c, plank(-140, -110, 2200, 1300), '#1a2360', orb(...LAMP, 900, '#c98a72', 0.95, 0.8), sh(1900, -100, 1100, 700, '#0b1140', 0.7));
  // a window with the evening street
  form(c, plank(1180, 90, 500, 420, 6), '#0c0d38');
  for (const x of [1198, 1438]) form(c, plank(x, 108, 224, 384), '#3c4aa0', sh(0, 500, 0, 200, '#e08a86', 0.85), sh(0, 110, 0, 330, '#1d2a78', 0.6));
  for (const [x, w, h] of [[1198, 90, 120], [1280, 70, 180], [1438, 110, 150], [1540, 122, 96]]) form(c, plank(x, 492 - h, w, h), '#1a1c5a', sh(x, 0, x + w, 0, '#2d3187', 0.6));
  for (const [x, y] of [[1220, 410], [1300, 360], [1470, 400], [1500, 440], [1580, 430]]) form(c, plank(x, y, 18, 24), P.g1);
  form(c, plank(1160, 506, 540, 22), '#54519f', sh(1160, 0, 1500, 0, '#c98a92', 0.7));
  for (const [x, y, w, h, tint] of [[760, 120, 190, 240, '#4a55a8'], [985, 170, 120, 150, '#7c4d7e']]) { form(c, plank(x, y, w, h), '#0d1144'); form(c, plank(x + 12, y + 12, w - 24, h - 24), tint, sh(x, y, x + w, y + h, '#f0b090', 0.6), sh(x + w, y + h, x, y + h * 0.4, '#1a2368', 0.8)); }
  form(c, plank(-140, FLOOR - 40, 2200, 400), '#141a52', orb(420, FLOOR + 20, 900, '#8d5a74', 0.8, 0.5), sh(0, 1200, 0, 900, '#070a28', 0.7));
  form(c, oval([700, FLOOR + 62], 940, 52), '#34296e', orb(480, FLOOR + 50, 700, '#d08a80', 0.7, 0.6)); // the rug
});
const SEAT = matter('#6d4f9c', '#f3b48e', '#241c5e', '#ffdcb4');
/** The couch: back, seat, two arms */
function couch(c) {
  form(c, oval([720, FLOOR + 14], 650, 24), rgba('#070a26', 0.6));
  part(c, plank(170, 430, 1050, 330, 60), SEAT, LAMP, { edge: 0.03, dark: 0.5 });
  for (const x of [520, 868]) form(c, plank(x, 452, 5, 240), '#33266e');
  part(c, plank(180, 660, 1050, 150, 44), SEAT, LAMP, { edge: 0.03, dark: 0.45 });
  for (const x of [230, 1150]) part(c, plank(x, 800, 26, 66, 6), matter('#3a2258', '#d99a78', '#130f3c'), LAMP);
}
const NAPE = [452, 598]; // your shoulders on the cushion
const TELEPHONE = [668, 424, 0.2];
const bodyLight = matter('#0f1444', '#8fa0f0', '#070a26', '#ffffff');
/** The phone over your chest, its screen towards us and you. on = brightness */
function telephone(c) {
  const [x, y, turn] = TELEPHONE;
  halo(c, x - 40, y + 30, 200, '#8fb8ff', 0.5, { grain: 0.3 });
  part(c, put(plank(-43, -86, 86, 172, 13), [x, y], turn), bodyLight, [x - 200, y - 200], { edge: 0.06 });
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.beginPath();
  c.roundRect(-36, -78, 72, 156, 8);
  c.clip();
  c.drawImage(phoneScreen(), -36, -78, 72, 156); // the feed into which we fly next, the robot video in its middle
  form(c, plank(-36, -78, 72, 156), null, sh(-36, 90, 40, -90, '#ffffff', 0.22));
  c.restore();
}
function reports(c, down) {
  let y = FLOOR;
  form(c, oval([PILE[0] + 26, FLOOR + 6], 230, 20), rgba('#070a26', 0.6));
  SPINES.forEach(([w, h, colour, light], i) => {
    const [x, squeeze] = [PILE[0] + [6, -12, 8, -4, 4][i], down * (i + 1) * 0.8];
    const cover = matter(colour, light, '#131240', '#fff0d2');
    part(c, plank(x - w / 2, y - h + squeeze, w, h, 5), cover, LAMP, { edge: 0.05 });
    form(c, plank(x - w / 2 + 14, y - h + 10 + squeeze, w - 22, h - 20), '#d9c6c0', sh(x + w / 2, 0, x - w / 2, 0, '#fff3dc', 0.8));
    for (let k = 1; k < 5; k++) form(c, plank(x - w / 2 + 14, y - h + 10 + squeeze + (k * (h - 20)) / 5, w - 22, 1.4), '#8c7a9e');
    y -= h;
  });
  // the top one shows its cover
  const [cx, cy, w] = [COVER[0], COVER[1] + 5 * down, COVER[2]];
  part(c, plank(cx - w / 2, cy - 35, w, 70, 4), matter('#efe4cf', '#fffaf0', '#a99cc6', '#ffffff'), LAMP, { edge: 0.02 });
  label(c, 'RESEARCH REPORT', cx, cy + 14, { size: 38, align: 'center', color: P.ink });
}
const couchView = (t, s) => {
  const back = s2(lin(s.r('10.06') - 0.16, s.r('10.06') + 0.86, t));
  const creep = lin(s.a, s.b, t);
  const scale = Math.exp(mix(Math.log(2.7), Math.log(1.02), back)) * (1 + 0.015 * creep);
  return { x: mix(1390, 960, back), y: mix(FLOOR - 292, 540, back), s: scale };
};
const landing = (s) => s.w('research') + 0.02;
const stepsOf = (t, s) => [landing(s), landing(s) + 0.42].map((time) => lin(time - 0.5, time, t));
/** 0..1 how far the feet press the stack together */
const pressed = (t, s) => clamp(stepsOf(t, s)[0] * 0.6 + 0.8 * (ring(t - landing(s), 5, 9) + ring(t - landing(s) - 0.42, 5, 9)));
function onTheCouch(ctx, t, s, { feet = true } = {}) {
  const steps = stepsOf(t, s);
  through(ctx, couchView(t, s), (c) => {
    c.drawImage(couchRoom(), -140, -110);
    couch(c);
    // the standing lamp behind the couch
    form(c, plank(LAMP[0] - 212, 300, 9, FLOOR - 300), '#0b0d38');
    part(c, [[70, 330], [174, 330], [206, 440], [38, 440]].map(([x, y]) => [x + 1, y - 130]), matter('#ffcf8c', '#fff4d2', '#c9793f', '#ffffff'), [122, 300], { wrap: 0.7 });
    halo(c, 122, 270, 330, P.g1, 0.55, { grain: 0.35 });
    reports(c, pressed(t, s));
    if (!feet) return;
    const heels = HEELS.map(([x, y], i) => { const up = 1 - s2(steps[i]); return [x - 60 * up, y - 170 * Math.sin(Math.PI * 0.5 * up) + 5 * clamp(steps[0])]; });
    part(c, plank(196, 560, 190, 108, 40), matter('#c9803f', '#ffe0a0', '#5a2a52', '#fff3c8'), LAMP, { edge: 0.05 }); // the cushion
    lying(c, ...NAPE, 900, { t, feet: heels, lamp: LAMP });
    heels.forEach(([x, y], i) => socked(c, x, y, 118, 0.1 + 0.1 * Math.sin(3 * t + 2 * i) * come(t, s.r('10.06'), 0.5), LAMP));
    telephone(c);
    sleeve(c, [NAPE[0] + 34, NAPE[1] + 26], [TELEPHONE[0] - 26, TELEPHONE[1] + 104], { who: YOURS, wide: [40, 26], long: [150, 150], size: 0.42, bend: -1, pose: 'cup', lamp: LAMP });
  });
}
/** 10.04 to 10.05: the card is the cover of the top report */
const cardToReport = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.05,
  fn(ctx, u, before, after, t) {
    const view = couchView(t, next.s);
    const goal = [W / 2 + (COVER[0] - view.x) * view.s, H / 2 + (COVER[1] + 5 * pressed(t, next.s) - view.y) * view.s, (COVER[2] / 2) * view.s];
    const flat = (v) => mix(0.6, 70 / COVER[2], s2(lin(0.52, 0.94, v))); // it gets flat when the old picture is gone
    flight(ctx, u, before, after, {
      a: [CARD[0], CARD[1] - CARD[2] * 0.3, CARD[2] / 2], b: goal, m: [900, 560, 700], edge: (r) => plank(-r, -r * 0.6, 2 * r, r * 1.2),
      carrier(c, [x, y, r], v) {
        const a = lin(0, 0.08, v) * (1 - lin(0.9, 1, v));
        if (a <= 0) return;
        c.save();
        c.globalAlpha *= a;
        const tall = 2 * r * flat(v);
        part(c, plank(x - r, y - tall / 2, 2 * r, tall, 4), BOARD, [x + 500, y - 900], { edge: 0.015, wrap: 0.3, dark: 0.3 });
        ROWS.forEach((text, i) => label(c, text, x, y - tall / 2 + (tall / 3) * (i + 0.75), { size: fitted(c, text, tall * 0.24, 2 * r), align: 'center', color: i ? P.ink : '#8a3f2a', a: 1 - lin(0.3, 0.46, v) }));
        label(c, 'RESEARCH REPORT', x, y + 0.08 * r, { size: 0.216 * r, align: 'center', color: P.ink, a: lin(0.5, 0.66, v) });
        c.restore();
      },
    });
  },
});
/** Where the video on your phone is, for the way into it: [x, y, half height, turn] */
export function phoneAt(t, s) {
  const view = couchView(t, s);
  return [W / 2 + (TELEPHONE[0] - view.x) * view.s, H / 2 + (TELEPHONE[1] - view.y) * view.s, 165 * (72 / 500) * view.s, TELEPHONE[2]];
}

export default (T, intoThePhone) => [
  { id: '10.01', pre: T.G('you will', 0, T.MR(5)) - T.MR(5), draw: swiping, out: curtainToCloth }, // it begins right behind the commercial break
  { id: '10.04', draw: longest, out: cardToReport },
  { id: '10.05', draw: onTheCouch, out: intoThePhone },
];
