// Doubt: a diet plan on the fridge (2.37), a grain of salt as big as a rock with the three machines in it (2.38, 2.39), and a pencil for you (2.40).
import { blob, canvas, form, glide, H, halo, lin, memo, mix, orb, osc, personF, personS, plate, q4, rgba, ring, s2, sh, type, W, words, xo } from '../../../../bausatz/index.mjs';
import { chances, dusk, placed, stamp } from './signs.mjs';
import { ai, THREE } from './s2_ais.mjs';
import { INK, rect } from './s2_parts.mjs';

// ── 2.37 · the fridge at night ──
const PLAN = { x: 356, y: 196, w: 452, h: 600 };
const kitchenArt = (c) => {
  form(c, rect(0, 0, 2000, 1140), '#33397c', sh(1500, 300, 700, 700, '#6d6ab0', 0.6), sh(2050, 0, 1500, 400, '#1d2258', 0.8));
  for (let row = 0; row < 6; row++) for (let i = 0; i < 16; i++) form(c, rect(i * 128 - (row % 2) * 64 + 3, row * 92 + 3, 122, 86), rgba((i * 3 + row) % 5 ? '#4b559c' : '#5d68b0', 0.4));
  form(c, rect(1250, 560, 760, 400), '#2b2f6c', sh(1230, 560, 1500, 700, '#e0b08c', 0.6));
  form(c, rect(1230, 536, 780, 30), '#6d7cc0', sh(1220, 530, 1560, 560, '#ffe3b8', 0.9));
  for (const x of [1440, 1690]) form(c, rect(x, 580, 5, 360), '#1d2258');
  form(c, rect(0, 960, 2000, 200), '#26296a', sh(1080, 960, 1300, 1100, '#f0c08c', 0.6));
};
const doorArt = (c) => { // the open door, its outside towards us: 760 × 1000
  form(c, (q) => q.roundRect(0, 0, 720, 1010, 40), '#8fa3d8', sh(760, 100, 430, 300, '#dfe5f7', 0.75), sh(-20, 1000, 260, 420, '#33397c', 0.9));
  form(c, (q) => q.roundRect(700, 6, 40, 1000, 14), '#fff1da', sh(690, 0, 720, 0, '#c98a7a', 0.5));
  form(c, (q) => q.roundRect(40, 330, 26, 300, 13), '#4b559c', sh(70, 0, 40, 0, '#ffffff', 0.6));
};
const planArt = (c) => { // 452 × 600
  form(c, rect(0, 0, 452, 600), '#f1e6cc', sh(480, -20, 160, 260, '#ffffff', 0.85), sh(-20, 620, 160, 380, '#a592b8', 0.7));
  type(c, 'DIET PLAN', 32, 108, { size: 104, color: INK });
  c.fillStyle = INK; c.fillRect(32, 132, 388, 5);
  ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((day, i) => {
    const y = 200 + i * 78;
    type(c, day, 32, y, { size: 34, font: 'sans', weight: 700, sp: 1, color: '#5a4a7c' });
    c.strokeStyle = '#3f7078'; c.lineWidth = 7; c.lineCap = 'round'; // a carrot, a leaf, a glass: lines for food
    c.beginPath(); c.moveTo(140, y - 12); c.lineTo(290 - 26 * (i % 3), y - 12); c.stroke();
    c.lineWidth = 6; c.strokeStyle = INK; c.strokeRect(372, y - 36, 42, 42);
  });
};
const insideArt = (c) => { // 460 × 1000: what is in it
  form(c, rect(0, 0, 460, 1000), '#ffe9b8', orb(230, 120, 520, '#ffffff', 0.95), sh(0, 1000, 0, 560, '#e8a884', 0.6));
  for (const y of [300, 540, 770]) form(c, rect(0, y, 460, 12), '#a7b6dc', sh(0, y - 4, 0, y + 10, '#ffffff', 0.9));
  form(c, (q) => q.roundRect(40, 130, 90, 170, 14), '#dfe5f7', sh(30, 100, 110, 220, '#ffffff', 0.9), sh(140, 300, 70, 220, '#6d84bd', 0.6)); // milk
  for (const [x, y, r, tone] of [[220, 252, 48, '#5f8f7c'], [310, 262, 38, '#7fb0a4'], [90, 494, 46, '#e8a86a'], [176, 500, 40, '#eca426'], [330, 480, 60, '#5f8f7c']]) form(c, (q) => q.arc(x, y, r, 0, 7), tone, orb(x - 10, y - 24, r * 1.2, '#fff6d8', 0.8));
  form(c, rect(60, 640, 200, 130), '#8fa3d8', sh(40, 620, 200, 760, '#ffffff', 0.8)); form(c, rect(290, 676, 130, 94), '#c98a7a', sh(280, 660, 380, 760, '#fff1da', 0.8));
};
const cake = (c, x, y) => { // on a plate, upper edge at y
  form(c, (q) => q.ellipse(x, y + 106, 170, 20, 0, 0, 7), '#eef1fb', sh(x - 180, y, x, y + 120, '#ffffff', 0.9));
  form(c, [[x - 104, y - 6], [x + 112, y + 8], [x + 112, y + 100], [x - 104, y + 98]], '#f3dcb8', sh(x - 130, y, x + 20, y + 60, '#fffaf0', 0.95), sh(x + 130, y + 110, x, y + 50, '#b9788a', 0.6));
  form(c, [[x - 104, y + 36], [x + 112, y + 44], [x + 112, y + 60], [x - 104, y + 54]], '#c9742e');
  form(c, (q) => blob(q, [[x - 114, y + 12], [x - 110, y - 26], [x, y - 40], [x + 116, y - 20], [x + 120, y + 26], [x + 70, y + 20], [x + 30, y + 34], [x - 30, y + 18], [x - 70, y + 34]]), '#8a4a3c', sh(x - 130, y - 40, x + 20, y + 10, '#ffd9ae', 0.85));
  form(c, (q) => q.arc(x - 20, y - 54, 25, 0, 7), '#eca426', orb(x - 30, y - 64, 26, '#fff3cc', 0.9));
};
/** The plan on the fridge door, on the screen when the picture begins */
export const planShape = () => [[PLAN.x, PLAN.y], [PLAN.x + PLAN.w, PLAN.y], [PLAN.x + PLAN.w, PLAN.y + PLAN.h], [PLAN.x, PLAN.y + PLAN.h]];
export function fridgeShot(ctx, t, s) {
  const [diet, works] = [s.w('diet'), s.w('works')];
  const size = glide(t, [[s.a - 0.6, 1], [s.a + 0.6, 1], [s.b + 0.8, 1.09]]);
  ctx.save();
  ctx.translate(1000, 480); ctx.scale(size, size); ctx.translate(-1000, -480);
  stamp(ctx, 'night kitchen', 2000, 1140, kitchenArt, -40, -30, 1, 1);
  stamp(ctx, 'fridge inside', 460, 1000, insideArt, 980, 20, 1);
  form(ctx, rect(1440, -20, 36, 1070), '#6d7cc0', sh(1430, 0, 1470, 0, '#ffe3b8', 0.9));
  stamp(ctx, 'fridge door', 760, 1020, doorArt, 236, 14, 1);
  // light falls out over the floor
  form(ctx, [[980, 1020], [1440, 1020], [2060, 1120], [860, 1120]], '#ffd9a0', sh(0, 1000, 0, 1130, '#fff6dc', 0.8));
  halo(ctx, 1230, 430, 820, '#ffe6b4', 0.85 + 0.03 * osc(t));
  form(ctx, rect(PLAN.x + 14, PLAN.y + 18, PLAN.w, PLAN.h), rgba('#26296a', 0.4));
  stamp(ctx, 'diet plan', 452, 600, planArt, PLAN.x, PLAN.y, 1, 1.5);
  for (const [x, tone] of [[PLAN.x + 60, '#eca426'], [PLAN.x + PLAN.w - 60, '#7fb0a4']]) form(ctx, (q) => q.arc(x, PLAN.y + 2, 18, 0, 7), tone, orb(x + 6, PLAN.y - 6, 18, '#fff6dc', 0.9));
  // ticks on paper, one after the other
  for (let i = 0; i < 5; i++) { const u = xo(lin(diet - 0.35 + i * 0.13, diet - 0.1 + i * 0.13, t)); if (u <= 0) continue; const y = PLAN.y + 200 + i * 78; ctx.strokeStyle = '#3f7078'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(PLAN.x + 378, y - 18); ctx.lineTo(PLAN.x + 378 + 12 * Math.min(1, u * 2), y - 18 + 14 * Math.min(1, u * 2)); if (u > 0.5) ctx.lineTo(PLAN.x + 390 + 34 * (u - 0.5) * 2, y - 4 - 44 * (u - 0.5) * 2); ctx.stroke(); }
  // and you, with the cake
  const caught = s2(lin(works - 0.15, works + 0.3, t));
  personS(ctx, 1560, 1130, 900, { t, flip: true, arms: 'carry', load: (c, x, y) => cake(c, x, y), turn: mix(1, 0.15, caught), nod: mix(-0.35, 0.15, caught), l: 0.2, r: 1, shade: 0.7, lean: 0.05 * Math.sin(t * 1.4) });
  ctx.restore();
  dusk(ctx, 1000, 460, 1250, 0.35);
}

// ── 2.38 to 2.40 · one grain of salt ──
const GRAIN = { x: 1210, y: 560, r: 372 };
const tableArt = (c) => { // 2400 × 1200
  form(c, rect(0, 0, 2400, 1200), '#5b66ac', sh(0, 0, 0, 420, '#a7a4d8', 0.8), sh(1900, 60, 1100, 500, '#f0b89a', 0.7));
  form(c, rect(0, 470, 2400, 740), '#e2cfae', sh(1900, 420, 900, 760, '#fff6e0', 0.95), sh(-60, 1240, 620, 760, '#8a7ab4', 0.85), sh(0, 460, 0, 560, '#c9a0ac', 0.6));
  // the plan lies there as a table top: its lines run away from us
  for (let i = 0; i < 6; i++) { const y = 540 + 26 * i + 14 * i * i; form(c, [[200 - i * 80, y], [900 - i * 26, y], [900 - i * 26, y + 5 + i * 2], [200 - i * 80, y + 5 + i * 2]], rgba('#4a3a7a', 0.24)); }
};
/** Corners of the crystal: a cube seen a little from above, one edge towards us */
const cube = () => {
  const { x, y, r } = GRAIN;
  const [a, b] = [r * 0.88, r * 0.36];
  const top = [[x, y - r - b * 0.6], [x + a, y - r * 0.62], [x + 14, y - r * 0.28], [x - a, y - r * 0.66]];
  const foot = [[x + a * 0.96, y + r * 0.56], [x + 14, y + r], [x - a * 0.97, y + r * 0.52]];
  return { top, left: [top[3], top[2], foot[1], foot[2]], right: [top[2], top[1], foot[0], foot[1]], foot };
};
const SALT = cube();
const saltArt = (c) => {
  form(c, SALT.left, '#8fa3dc', sh(GRAIN.x - 340, 300, GRAIN.x - 40, 700, '#dfe8ff', 0.85), sh(GRAIN.x, 960, GRAIN.x - 160, 640, '#5b66ac', 0.8));
  form(c, SALT.right, '#c3cdf0', sh(GRAIN.x + 380, 300, GRAIN.x + 90, 620, '#fff6e4', 0.95), sh(GRAIN.x, 980, GRAIN.x + 180, 700, '#8a8ccc', 0.7));
  form(c, SALT.top, '#e6ecff', sh(GRAIN.x + 380, 160, GRAIN.x - 120, 400, '#ffffff', 0.95), sh(GRAIN.x - 380, 340, GRAIN.x, 260, '#a7b6e4', 0.7));
};
const rimArt = (c) => { // edges and flaws, over the reflections
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = rgba('#ffffff', 0.95); c.lineWidth = 9;
  c.beginPath(); c.moveTo(...SALT.top[3]); c.lineTo(...SALT.top[2]); c.lineTo(...SALT.top[1]); c.moveTo(...SALT.top[2]); c.lineTo(...SALT.foot[1]); c.stroke();
  const random = chances(238, 80);
  for (let i = 0; i < 4; i++) { // chipped edges
    const u = [0.12, 0.2, 0.61, 0.93][i];
    const [x, y] = [mix(SALT.top[2][0], SALT.foot[1][0], u), mix(SALT.top[2][1], SALT.foot[1][1], u)];
    const w = 8 + 26 * random[i];
    form(c, [[x - w, y - 12], [x + 4, y - 26 * random[i + 10]], [x + w * 0.8, y + 6], [x - 2, y + 24 * random[i + 20]]], i % 2 ? '#ffffff' : '#dfe8ff');
  }
  for (const [ax, ay, bx, by] of [[-250, -110, -150, 40], [-210, 130, -110, 60], [150, -60, 220, 70], [90, 170, 230, 110]]) { c.strokeStyle = rgba('#ffffff', 0.5); c.lineWidth = 4; c.beginPath(); c.moveTo(GRAIN.x + ax, GRAIN.y + ay); c.lineTo(GRAIN.x + bx, GRAIN.y + by); c.lineTo(GRAIN.x + bx + 40, GRAIN.y + by - 30); c.stroke(); }
};
/** One of the three in a face of the crystal: bent like behind old glass. It is drawn once, then laid down in narrow slanted strips */
function reflection(ctx, face, who, x, y, h, skew, wide, t, wrong, u) {
  if (u <= 0) return;
  const fine = 1.5;
  const [w, tall] = [h * 1.6, h * 1.25];
  const [glass, g] = memo(`reflection of ${who}`, () => canvas(Math.ceil(w * fine), Math.ceil(tall * fine)));
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, glass.width, glass.height);
  g.setTransform(fine, 0, 0, fine, (w / 2) * fine, h * 1.15 * fine);
  ai(g, 0, 0, h, who, { t: t + x, talk: 0.6, arms: 'hold', hold: wrong, turn: 0.8 * Math.sin(t * 0.9 + x), tilt: 0.16 * wrong * Math.sin(t * 3 + x), raise: 0.7 * wrong });
  ctx.save();
  ctx.beginPath(); face.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.clip();
  ctx.globalAlpha *= 0.86 * u;
  const strips = 26;
  const deep = tall / strips;
  const bend = (i) => (10 + 34 * wrong) * Math.sin(i * 0.36 + t * 1.5 + x);
  for (let i = 0; i < strips; i++) { // slanted so that its lower edge meets the next one
    const top = -h * 1.15 + i * deep;
    const slant = (bend(i + 1) - bend(i)) / deep;
    ctx.save();
    ctx.transform(wide, skew, slant, 1, x + bend(i) - slant * top, y);
    ctx.drawImage(glass, 0, i * deep * fine, glass.width, deep * fine, -w / 2, top, w, deep + 0.7);
    ctx.restore();
  }
  ctx.restore();
}
/** The pencil, long px, its tip at x, y, pointing along rot (0 = tip down) */
const PENCIL = { w: 96, h: 900 };
const pencilArt = (c) => {
  form(c, [[6, 80], [90, 80], [90, 740], [6, 740]], '#eca426', sh(-4, 0, 34, 0, '#fff0b0', 0.95), sh(104, 0, 58, 0, '#a8562e', 0.9));
  form(c, rect(34, 80, 5, 660), rgba('#a8562e', 0.5)); form(c, rect(62, 80, 4, 660), rgba('#7a3a2c', 0.5));
  form(c, rect(4, 44, 88, 44), '#a7b6dc', sh(0, 0, 40, 0, '#ffffff', 0.9), sh(100, 0, 60, 0, '#4c5a9c', 0.8));
  form(c, (q) => q.roundRect(10, 0, 76, 50, 16), '#c98a94', sh(0, 0, 44, 0, '#ffe3dc', 0.8), sh(96, 0, 60, 0, '#7a4a78', 0.7));
  form(c, [[6, 740], [20, 752], [34, 740], [48, 752], [64, 740], [78, 752], [90, 740], [48, 900]], '#e8c08c', sh(-4, 740, 44, 800, '#fff3d8', 0.9), sh(104, 740, 58, 800, '#a86a5c', 0.8));
  form(c, [[34, 850], [62, 850], [48, 900]], INK);
};
export const pencil = (ctx, x, y, long, rot = 0, squash = 1) => placed(ctx, x, y, 1, rot, (c) => { c.scale(1, squash); stamp(c, 'pencil', PENCIL.w, PENCIL.h, pencilArt, (-PENCIL.w / 2) * (long / PENCIL.h), -long, long / PENCIL.h); });
const YOU = { x: 470, y: 846, h: 300 };
const saltCam = (t, s) => glide(t, [
  [s.a - 0.8, [1.0, 960, 540]], [s.r('2.39') - 0.3, [1.02, 1000, 540]], [s.w('machines'), [1.1, 1080, 540]], [s.r('2.40') - 0.35, [1.13, 1080, 545]], [s.w('make up') - 0.1, [2.02, 690, 712]], [s.b + 0.8, [2.18, 676, 712]],
]);
/** You pick the pencil up: 0 it lies on the paper at your feet, 1 you carry it in front of you with both hands */
const lifts = (t, s) => q4(lin(s.r('2.40') - 0.05, s.r('2.40') + 0.5, t));
const crouch = (t, s) => 0.85 * Math.sin(Math.PI * lin(s.r('2.40') - 0.42, s.r('2.40') + 0.62, t));
/** Where the pencil is, on the ground and then in your hands, held out to us: [tip x, tip y, length, turn, squash] on the screen */
const heldPencil = (t, s) => {
  const [size, cx, cy] = saltCam(t, s);
  const up = lifts(t, s);
  const out = s2(lin(s.w('check') + 0.2, s.w('make up') + 0.5, t));
  const long = mix(238, 292, out) * size;
  const rot = mix(-1.5, -1.62 + 0.03 * Math.sin(t * 1.9), up) + 0.3 * Math.sin(Math.PI * up);
  const hop = after(t, s);
  const [x, y] = [960 + (YOU.x + mix(34, 0, up) - cx) * size, 540 + (YOU.y + mix(30 - hop, -160 + 0.214 * YOU.h * crouch(t, s) + 12 * out, up) - cy) * size];
  return [x - (Math.sin(rot) * long) / 2, y + (Math.cos(rot) * long) / 2, long, rot, 1];
};
/** The blow of the grain makes the pencil hop too */
const after = (t, s) => { const u = lin(0.03, 0.34, t - s.w('grain') + 0.05); return 22 * Math.sin(Math.PI * u); };
/** The pencil in your hand once more, above the light of the picture: it brightens until it leaves with the way */
export function pencilShines(ctx, t, s) {
  const share = s2(lin(s.b - postOfPencil.lead - 0.7, s.b - postOfPencil.lead, t));
  if (share <= 0 || t >= s.b - postOfPencil.lead) return;
  ctx.save(); ctx.globalAlpha *= share; pencil(ctx, ...heldPencil(t, s)); ctx.restore();
}
/** And as a post, until the light of the new picture has it */
export function postShines(ctx, t, s) {
  const from = s.a - postOfPencil.lead + postOfPencil.dur;
  const share = 1 - s2(lin(from, from + 0.25, t));
  if (t < from - 1e-4 || share <= 0) return;
  ctx.save(); ctx.globalAlpha *= share; pencil(ctx, POST.x, POST.y, POST.long); ctx.restore();
}
export function saltShot(ctx, t, s) {
  const [size, cx, cy] = saltCam(t, s);
  const lands = s.w('grain') - 0.05;
  const fall = lin(lands - 0.5, lands, t);
  const after = t - lands;
  ctx.save();
  ctx.translate(960, 540 + 9 * ring(after, 3, 6)); ctx.scale(size, size); ctx.translate(-cx, -cy);
  stamp(ctx, 'paper table', 2400, 1200, tableArt, -240, -40, 1, 1);
  halo(ctx, 1840, 150, 760, '#ffe3c0', 0.5);
  const drop = -1150 * (1 - fall * fall);
  // its shadow, and the bright spots that a crystal throws
  form(ctx, [[SALT.foot[2][0], SALT.foot[2][1]], [SALT.foot[1][0], SALT.foot[1][1] + 4], [SALT.foot[1][0] - 620, SALT.foot[1][1] + 130], [SALT.foot[2][0] - 480, SALT.foot[2][1] + 40]], rgba('#5b4a90', 0.5 * fall));
  if (after > 0) for (const [dx, dy, w] of [[-330, 74, 120], [-460, 112, 80], [-190, 60, 70]]) form(ctx, [[GRAIN.x + dx, GRAIN.y + GRAIN.r + dy - 80], [GRAIN.x + dx + w, GRAIN.y + GRAIN.r + dy - 92], [GRAIN.x + dx + w * 0.7, GRAIN.y + GRAIN.r + dy - 58], [GRAIN.x + dx - w * 0.4, GRAIN.y + GRAIN.r + dy - 50]], rgba('#fff8e4', (0.5 + 0.16 * Math.sin(t * 1.6 + dx)) * Math.min(1, after * 3)));
  if (fall > 0) {
    ctx.save();
    ctx.translate(0, drop - 14 * Math.abs(ring(after, 2.4, 6)));
    stamp(ctx, 'grain of salt', 1700, 1000, saltArt, 0, 0, 1, 1.5);
    const seen = s2(lin(s.w('answers') - 0.2, s.w('machines') + 0.25, t));
    const wrong = s2(lin(s.w('they can') + 0.1, s.w('wrong') + 0.15, t));
    reflection(ctx, SALT.left, THREE[0], GRAIN.x - 214, GRAIN.y + 236, 400, 0.32, 1.18, t, wrong, seen);
    reflection(ctx, SALT.right, THREE[1], GRAIN.x + 176, GRAIN.y + 238, 430, -0.36, 0.86, t, wrong, seen);
    reflection(ctx, SALT.top, THREE[2], GRAIN.x + 20, GRAIN.y - 176, 260, 0.02, 1.9, t, wrong, seen);
    stamp(ctx, 'grain edges', 1700, 1000, rimArt, 0, 0, 1, 1.5);
    const glint = Math.max(0, Math.sin(t * 1.1)) ** 8;
    halo(ctx, SALT.top[2][0], SALT.top[2][1], 150 + 120 * glint, '#ffffff', 0.5 + 0.4 * glint);
    ctx.restore();
    // grains of dust jump where it lands
    const random = chances(12, 60);
    if (after > 0 && after < 0.9) for (let i = 0; i < 14; i++) { const dir = i % 2 ? 1 : -1; const v = 120 + 420 * random[i]; form(ctx, rect(GRAIN.x + dir * (240 + v * after), GRAIN.y + 300 + 60 * random[i + 20] - 520 * random[i + 40] * after + 760 * after * after, 13, 13), rgba('#ffffff', 1 - after / 0.9)); }
  }
  // you, tiny beside it. At the end you turn to us
  const jump = 46 * Math.max(0, Math.sin(Math.PI * lin(0, 0.34, after))) * (after > 0 ? 1 : 0);
  const toUs = s2(lin(s.r('2.40') - 0.25, s.r('2.40') + 0.35, t));
  form(ctx, [[YOU.x - 26, YOU.y - 3], [YOU.x + 26, YOU.y + 3], [YOU.x - 200, YOU.y + 44], [YOU.x - 260, YOU.y + 34]], rgba('#5b4a90', 0.5));
  const look = after > 0 ? 1 : 0.7;
  form(ctx, [[YOU.x - 84, YOU.y + 34], [YOU.x + 150, YOU.y + 28], [YOU.x + 40, YOU.y + 52], [YOU.x - 190, YOU.y + 58]], rgba('#5b4a90', 0.5 * (1 - 0.6 * lifts(t, s))));
  personF(ctx, YOU.x, YOU.y - jump, YOU.h, { t, turn: mix(0.9, 0.05, toUs), nod: mix(0.55 * look, 0, toUs), sit: crouch(t, s), arms: 'carry', loadW: 400, hold: s2(lin(s.r('2.40') - 0.4, s.r('2.40') + 0.1, t)), l: 0.4, r: 1 });
  // over the edge of the table
  const lines = [[{ w: 'THEY', t: s.w('they can') }, { w: 'CAN', t: s.w('can be') }], [{ w: 'BE', t: s.w('can be') + 0.12 }, { w: 'WRONG', t: s.w('wrong') }]];
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(s.r('2.40') - 0.25, s.r('2.40') + 0.1, t)); lines.forEach((line, i) => words(ctx, t, line, 346, 238 + 124 * i, { size: 128, color: '#fff8e8' })); ctx.restore();
  ctx.restore();
  dusk(ctx, 1050, 500, 1400, 0.25);
  if (t < s.b - postOfPencil.lead) pencil(ctx, ...heldPencil(t, s));
}
/** Where the pencil stands as a post in the next picture: x, foot, length on the screen */
export const POST = { x: 1010, y: 852, long: 640 };
/** The pencil you hand out stays, stands up straight and is a post of the house */
export const postOfPencil = { k: 'fn', lead: 0.45, dur: 1.2, fn(ctx, u, before, after, t, s) {
  if (u >= 1) return after(ctx);
  const e = q4(u);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, Math.max(0, H * (1 - e)) + 1); ctx.clip(); ctx.translate(0, -H * e); before(ctx); ctx.restore();
  if (e > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, H * (1 - e), W, H * e + 1); ctx.clip(); ctx.translate(0, H * (1 - e)); after(ctx); ctx.restore(); }
  const [x, y, long, rot] = heldPencil(t, s);
  const lift = -150 * Math.sin(Math.PI * u);
  pencil(ctx, mix(x, POST.x, s2(u)), mix(y, POST.y, s2(u)) + lift, mix(long, POST.long, s2(u)), rot * (1 - s2(u)));
  return undefined;
} };
