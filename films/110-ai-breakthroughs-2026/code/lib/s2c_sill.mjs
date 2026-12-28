// Kyra's window. 2.66: over her shoulder, a grey rose afternoon, she lays her phone on the sill with its screen down and looks out.
// 2.73: the wall beside it, notes of appointments nailed over each other like shingles, FIFTEEN YEARS of them in the evening light.
// 2.74: the phone in the dark, close. Everything rests, only the phone hums and wanders towards the edge, and her hand catches it.
import {
  art, at, bk, blob, circlePts, form, H, halo, limb, lin, mix, mixHex, orb, plate, prng, q4, rgba, ring, s2, sh, soft, spoken, type, W, words,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { kyraF } from './kyra.mjs';
import { WHO } from './look.mjs';
import { lying } from './phone.mjs';
import { box, dusk, gloom, graded, inside, onWallQuad, sheet, way } from './s2c_parts.mjs';

// ── 2.66 ──
/** Her window on the screen, x, y, w, h of the glass, and the phone where it comes to lie: middle of its underside and length */
export const GLASS = [716, 84, 980, 556];
const PHONE = [1330, 716, 330];

const outside = () => art('2c sill outside', GLASS[2], GLASS[3], (c) => {
  const [, , w, h] = GLASS;
  c.drawImage(plate(w, h, (x, y) => 0.95 - 0.5 * (y / h) - 0.25 * Math.abs(x - 640) / w, [[0, '#6f7f8c'], [0.35, '#b3a6ac'], [0.7, '#e3c6bb'], [1, '#fbe9d6']], { grain: 0.2, seed: 66 }), 0, 0);
  form(c, (q) => blob(q, [[-20, 380, 1], [160, 330], [380, 352], [640, 318], [1010, 360, 1], [1010, 580, 1], [-20, 580, 1]]), '#8f98a0', sh(620, 300, 620, 480, '#d9c7c0', 0.8));
  form(c, (q) => blob(q, [[-20, 470, 1], [260, 440], [560, 462], [820, 430], [1010, 452, 1], [1010, 580, 1], [-20, 580, 1]]), '#5f7469', sh(700, 420, 640, 560, '#c0bfa4', 0.75));
  const tree = (x, y, s, tone) => {
    form(c, limb([[x, y], [x - 4 * s, y - 60 * s], [x + 3 * s, y - 120 * s]], [9 * s, 6 * s, 4 * s]), '#41414a');
    for (const [dx, dy, r] of [[-34, -130, 46], [26, -150, 54], [-4, -190, 48], [52, -112, 34]]) form(c, circlePts(x + dx * s, y + dy * s, r * s, 24), tone, orb(x + dx * s + 14 * s, y + dy * s - 16 * s, r * s, '#d8c6ae', 0.7));
  };
  tree(150, 490, 1.25, '#5b6c62');
  tree(804, 476, 0.95, '#6b7a6c');
  tree(906, 492, 1.3, '#51635b');
  // the garden path that comes back in 2.78
  form(c, [[470, 560], [560, 470], [582, 470], [640, 560]], '#cdb9ab', sh(560, 470, 560, 560, '#f6e4d4', 0.7));
});
const wall66 = () => art('2c sill wall', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  const [x, y, w, h] = GLASS;
  c.drawImage(plate(W + 80, H + 80, (px, py) => 0.42 - 0.24 * lin(500, 1100, py) + 0.12 * Math.exp(-((Math.hypot(px - 1200, py - 420) / 900) ** 2)), [[0, '#2d2532'], [0.4, '#6a5259'], [1, '#a98a88']], { grain: 0.3, seed: 67 }), -40, -40);
  for (let i = -1; i < 27; i++) form(c, [[i * 74, -40], [i * 74 + 5, -40], [i * 74 + 5, 760], [i * 74, 760]], '#5a464f'); // boards of the wall
  form(c, [[-40, 772], [W + 40, 772], [W + 40, 800], [-40, 800]], '#3a2d38');
  // floor boards run to the window, with its light on them
  form(c, [[-40, 800], [W + 40, 800], [W + 40, 1160], [-40, 1160]], '#4b3a42', sh(1200, 790, 1200, 1130, '#9d7d78', 0.7));
  form(c, [[x + 60, 800], [x + w - 10, 800], [x + w + 260, 1160], [x - 60, 1160]], null, sh(1200, 780, 1200, 1230, '#f3d3bd', 0.75));
  for (let i = -4; i < 14; i++) form(c, [[1180 + (i - 5) * 128, 800], [1184 + (i - 5) * 128, 800], [1190 + (i - 5) * 210, 1160], [1182 + (i - 5) * 210, 1160]], '#33262f');
  // frame
  form(c, [[x - 46, y - 124], [x + w + 46, y - 124], [x + w + 46, y + h + 20], [x - 46, y + h + 20]], '#c9b3ab', sh(x + w / 2, y + h, x - 60, y - 60, '#f9e6d8', 0.6), sh(x + w + 60, 300, x + w - 10, 300, '#6d555c', 0.7));
  c.clearRect(x, y - 124, w, h + 124);
});
/** Glazing bars and the board of the sill with its shadow */
const sill = () => art('2c sill board', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  const [x, y, w, h] = GLASS;
  for (const px of [x + w / 2]) form(c, [[px - 13, y - 130], [px + 13, y - 130], [px + 13, y + h + 4], [px - 13, y + h + 4]], '#a99089', sh(px + 16, 300, px - 6, 300, '#fbe9da', 0.8));
  form(c, [[x, y + h * 0.44], [x + w, y + h * 0.44], [x + w, y + h * 0.44 + 22], [x, y + h * 0.44 + 22]], '#a99089', sh(0, y + h * 0.44 + 26, 0, y + h * 0.44, '#fbe9da', 0.6));
  form(c, [[x - 60, y + h], [x + w + 60, y + h], [x + w + 104, 756], [x - 104, 756]], '#cbb2a6', sh(1200, y + h - 6, 1200, 750, '#fff0df', 0.9), sh(x - 60, 700, x + 260, 690, '#8d7072', 0.6));
  form(c, [[x - 104, 756], [x + w + 104, 756], [x + w + 104, 792], [x - 104, 792]], '#8a6d6c', sh(0, 796, 0, 760, '#4e3b45', 0.7));
  form(c, [[x - 90, 792], [x + w + 90, 792], [x + w + 70, 838], [x - 70, 838]], '#4a3841');
});
const curtain66 = () => soft('2c sill curtain', 420, 1200, (c) => {
  form(c, (q) => blob(q, [[70, -20, 1], [420, -20, 1], [420, 1200, 1], [30, 1200, 1], [96, 800], [20, 420]]), '#5b3d4a', sh(10, 400, 190, 420, '#f0c4b2', 0.85), sh(420, 0, 240, 0, '#2a1b2a', 0.8));
  for (const x of [150, 240, 330]) form(c, limb([[x, -20], [x + 16, 500], [x - 16, 1200]], [8, 16, 22]), '#3b2836');
}, 7);

const ROSE = { x: 1180, y: 420, r: 1200, near: '#fbf4ee', far: '#7a6284' };
export const byTheWindow = graded(herSill, ROSE);
/** Where her window stands on the screen, the slow drift of the camera included: x, y, w, h */
export function glassAt(t, s) {
  const drift = lin(s.a - 0.6, s.b, t);
  const own = 1.02 + 0.045 * drift;
  return [1084 - 52 * drift + (GLASS[0] - 1060) * own, 500 + (GLASS[1] - 500) * own, GLASS[2] * own, GLASS[3] * own];
}
/** Only what stands between us and the window, on an empty sheet and without the light of the hour: what = 'her', 'board' with her phone on it, or 'curtain' */
export const beforeTheWindow = (ctx, t, s, what) => herSill(ctx, t, s, { only: what });
/** empty = only the room and its window, without her and her phone · alone = everything but her · board: false = without the board too · only = see beforeTheWindow · beyond(c) paints over what lies behind the glass, bars 0..1 = how far the bars and the board of the window are there, low = px she and her phone still are below their place */
function herSill(ctx, t, s, { empty = false, alone = false, board = true, only = null, beyond = null, bars = 1, low = 0 } = {}) {
  const drift = lin(s.a - 0.6, s.b, t);
  ctx.save();
  ctx.translate(1084 - 52 * drift, 500);
  ctx.scale(1.02 + 0.045 * drift, 1.02 + 0.045 * drift);
  ctx.translate(-1060, -500);
  const wanted = (what) => (only ? only === what : !empty);
  if (!only) theWindow(ctx, drift, beyond, bars, board);
  if (only === 'board') inside(ctx, BOARD, (c) => c.drawImage(sill(), -40, -40));
  ctx.save();
  ctx.translate(-0.5 * low, low);
  if (!only && !empty) halo(ctx, 640, 1060, 760, '#1d1520', 0.75, { op: 'source-over', flat: 0.34 });
  if (wanted('board')) lying(ctx, ...phoneAt(t, s), { above: 24, l: 0.3, r: 0.7, top: 0.9 });
  if (wanted('her') && !alone) herself(ctx, t, s);
  ctx.restore();
  if (wanted('curtain')) ctx.drawImage(curtain66(), 1610 + 0.5 * low + 6 * Math.sin(t * 0.9), -40, 420, 1200);
  ctx.restore();
}
/** The two parts of sill(): the bars before the glass, and below them the board */
const [BARS, BOARD] = [box(-40, -60, W + 80, GLASS[1] + GLASS[3] + 60), box(-40, GLASS[1] + GLASS[3], W + 80, 400)];
/** The garden behind the glass, the wall, the bars and, unless board is false, the board */
function theWindow(ctx, drift, beyond, bars, board) {
  const [vx, vy, vw, vh] = [GLASS[0] - 18 + 10 * drift, GLASS[1] - 2, GLASS[2] + 36, GLASS[3] + 4];
  ctx.save(); // above it the same sky once more, mirrored, a little under the first so that no seam is left
  ctx.beginPath();
  ctx.rect(vx, vy - 132, vw, 138);
  ctx.clip();
  ctx.translate(0, 2 * vy + 6);
  ctx.scale(1, -1);
  ctx.drawImage(outside(), vx, vy, vw, vh);
  ctx.restore();
  ctx.drawImage(outside(), vx, vy, vw, vh);
  halo(ctx, 1300, 300, 620, '#fff0dc', 0.42);
  if (beyond) {
    ctx.save();
    beyond(ctx);
    ctx.restore();
  }
  ctx.drawImage(wall66(), -40, -40);
  ctx.save();
  ctx.globalAlpha *= bars;
  if (board) ctx.drawImage(sill(), -40, -40);
  else inside(ctx, BARS, (c) => c.drawImage(sill(), -40, -40));
  ctx.restore();
}
/** Her phone while she lays it down: x, y, length */
const phoneAt = (t, s) => [PHONE[0], PHONE[1] - 26 * (1 - q4(lin(s.w('stopped') - 0.75, s.w('stopped') - 0.05, t))), PHONE[2]];
/** Kyra in her chair, from behind: she fills the left side */
function herself(ctx, t, s) {
  const lay = s.w('stopped');
  const away = q4(lin(lay + 0.42, lay + 1.5, t));
  const [px, py] = phoneAt(t, s);
  const k = 1.5;
  const [kx, ky] = [570, 1490];
  const unit = ([x, y]) => [(x - kx) / k, (y - ky) / k];
  const palm = [mix(px - 76, kx + 214 * k, away), mix(py - 26, ky - 382 * k, away)];
  kyraF(ctx, kx, ky, 1000 * k, { t, back: 1, turn: mix(0.7, 0.42, away), away: 1, nod: mix(-0.35, 0.16, away), hands: [[-216, -378], unit(palm)], l: 0.35, r: 1, shade: 0.75, rim: '#ffe6d2' });
}
/** 2.65 → 2.66: we go backwards, and the field lies outside her window: she sits before it. Then only the garden is left of it */
export const backToHer = way(0.55, 1.15, (ctx, u, { before, t, next }) => {
  const e = q4(u);
  const field = sheet(0, before);
  const drift = lin(next.a - 0.6, next.b, t);
  const own = 1.02 + 0.045 * drift;
  const [gx, gy, gw, gh] = GLASS;
  const [x, y] = [1084 - 52 * drift + (gx + gw / 2 - 1060) * own, 500 + (gy + gh / 2 - 500) * own]; // the middle of the glass in the finished picture
  const z = Math.exp(mix(Math.log(W / (gw * own)), 0, e));
  ctx.save();
  ctx.translate(mix(W / 2, x, e), mix(H / 2, y, e));
  ctx.scale(z, z);
  ctx.translate(-x, -y);
  herSill(ctx, t, next, { bars: s2(lin(0.05, 0.4, u)), low: 460 * (1 - q4(lin(0.04, 0.72, u))), beyond: (c) => {
    c.globalAlpha *= 1 - s2(lin(0.42, 0.95, u));
    c.save(); // its sky once more above it, mirrored
    c.translate(0, 2 * gy + 1);
    c.scale(1, -1);
    c.drawImage(field, gx, gy, gw, gh);
    c.restore();
    c.drawImage(field, gx, gy, gw, gh);
  } });
  ctx.restore();
  const evening = s2(lin(0, 0.6, u));
  dusk(ctx, { ...ROSE, near: mixHex('#ffffff', ROSE.near, evening), far: mixHex('#ffffff', ROSE.far, evening) });
});

// ── 2.73: the wall of notes ──
const NOTE_WORDS = ['APPOINTMENT', 'FOLLOW-UP', 'REFERRAL', 'BLOOD TEST', 'NEUROLOGY', 'SECOND OPINION', 'MRI', 'CLINIC', 'WAITING LIST', 'GENETICS'];
/** The wall as one long picture: rows of notes like shingles, the lowest are the oldest. 3000 × 1500 */
const shingles = () => art('2c notes wall', 3000, 1500, (c) => {
  c.drawImage(plate(3000, 1500, (x, y) => 0.4 + 0.3 * lin(0, 3000, x) - 0.2 * (y / 1500), [[0, '#3a2430'], [1, '#a5694a']], { grain: 0.3, seed: 73 }), 0, 0);
  const random = prng(73);
  for (let row = 8; row >= 0; row--) {
    for (let i = -1; i < 14; i++) {
      const old = (row / 8) ** 0.8; // yellowed at the bottom
      const x = i * 226 + (row % 2) * 113 + 26 * (random() - 0.5);
      const y = row * 162 - 60 + 18 * (random() - 0.5);
      const tilt = 0.12 * (random() - 0.5);
      const word = NOTE_WORDS[Math.floor(random() * NOTE_WORDS.length)];
      c.save();
      c.translate(x, y);
      c.rotate(tilt);
      form(c, [[-6, 8], [228, 10], [214, 246], [-34, 262]], rgba('#26121c', 0.62)); // evening sun from the right throws the shadow to us
      const paper = ['#f7ead0', '#f3dfb6', '#e9ca92', '#d8ad6e', '#c08f55'][Math.min(4, Math.floor(old * 4.9))];
      form(c, (q) => blob(q, [[0, 0, 1], [214, 2, 1], [210, 120], [218, 232, 1], [110, 238], [4, 234, 1]]), paper, sh(230, 60, 60, 120, '#fff6dc', 0.85), sh(-10, 250, 90, 150, '#8a5236', 0.6));
      form(c, [[196, 233], [218, 200], [218, 232]], '#c79a66');
      type(c, word, 20, 74, { size: word.length > 11 ? 21 : 25, font: 'sans', weight: 700, sp: 1, color: old > 0.6 ? '#6e4434' : '#4a3040' });
      for (const [yy, wide] of [[104, 170], [130, 140], [156, 160]]) form(c, [[20, yy], [20 + wide, yy], [20 + wide, yy + 6], [20, yy + 6]], rgba('#6e4434', 0.42));
      form(c, circlePts(108, 18, 8, 16), '#6d5a66', orb(112, 14, 7, '#fff1d8', 1));
      c.restore();
    }
  }
}, 0.62);
/** Corners of the wall on the screen while we glide along it: near left huge, far right by the window */
const along = (u) => { const go = 1 - (1 - u) ** 1.7; const x = -760 * go; return [[-560 + x, -760 - 60 * go], [1580 + 0.36 * x, 176], [1580 + 0.36 * x, 800], [-560 + x, 1900 + 60 * go]]; };
export const notes = graded(wall, { x: 1120, y: 420, r: 1250, near: '#ecdcd4', far: '#64446c' });
function wall(ctx, t, s) {
  const u = lin(s.a - 0.7, s.b + 0.35, t);
  const quad = along(u);
  form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], '#2a1b2a');
  // the window at the far end of the wall, the sun stands in it
  const edge = quad[1][0];
  form(ctx, [[edge, -20], [W + 20, -20], [W + 20, H + 20], [edge, H + 20]], '#54333a', sh(edge + 160, 420, W + 160, 640, '#1d1220', 0.7));
  form(ctx, [[edge + 44, 190], [edge + 330, 60], [edge + 330, 800], [edge + 44, 740]], '#ffd28c', orb(edge + 190, 470, 320, '#fff6d6', 1), sh(edge + 100, 800, edge + 120, 560, '#c9603c', 0.65));
  form(ctx, [[edge + 176, 120], [edge + 192, 112], [edge + 192, 780], [edge + 176, 774]], '#7a4334');
  form(ctx, [[edge + 44, 452], [edge + 330, 400], [edge + 330, 424], [edge + 44, 472]], '#7a4334');
  form(ctx, [[edge - 6, 748], [edge + 420, 836], [edge + 420, 890], [edge - 6, 780]], '#b9764e', sh(edge + 160, 740, edge + 160, 880, '#ffe0a6', 0.8));
  form(ctx, [[edge, 786], [W + 20, 900], [W + 20, H + 20], [edge - 900, H + 20]], '#3a2430', sh(edge + 200, 800, edge - 40, 1080, '#e08a54', 0.7));
  onWallQuad(ctx, shingles(), quad, { step: 8, nv: 3 });
  halo(ctx, edge + 190, 470, 900, '#ffcf86', 0.62);
  gloom(ctx, edge + 60, 470, { near: 520, far: 1900, a: 0.5, tone: '#5a2f3c' });
  // 15 YEARS on a note of its own, large, pinned over all the others
  const come = at(t, s.w('fifteen') - 0.16, 0.42, bk);
  if (come > 0) {
    const [x, y] = [mix(420, 392, u), 226];
    ctx.save();
    ctx.translate(x, y + 330);
    ctx.scale(mix(1.24, 1, Math.min(1, come)), mix(1.24, 1, Math.min(1, come)));
    ctx.rotate(-0.045 + 0.02 * ring(t - s.w('fifteen'), 1.6, 4));
    ctx.globalAlpha *= Math.min(1, come * 3);
    form(ctx, [[-10, -296], [560, -300], [512, 286], [-64, 306]], rgba('#1d0f1a', 0.6));
    form(ctx, (q) => blob(q, [[0, -310, 1], [580, -316, 1], [574, 20], [590, 262, 1], [290, 272], [6, 266, 1]]), '#fbeed2', sh(620, -200, 200, 40, '#fffaf0', 0.95), sh(-20, 300, 220, 90, '#c98a5c', 0.6));
    form(ctx, [[540, 263], [590, 206], [590, 262]], '#d9a86f');
    type(ctx, '15', 288, 62, { size: 350, align: 'center', color: '#5a2436' });
    type(ctx, 'YEARS', 292, 194, { size: 92, font: 'sans', weight: 700, sp: 16, align: 'center', color: '#5a2436' });
    form(ctx, circlePts(290, -270, 19, 24), '#7a6470', orb(298, -278, 17, '#fff1d8', 1));
    ctx.restore();
  }
}

// ── 2.74: the phone in the dark ──
const [EDGE, SILL] = [1180, 800]; // where the sill ends, and its front edge
const TOP = 748; // the phone lies here, in the middle of the sill
const nightSill = () => art('2c night sill', W + 80, H + 80, (c) => {
  c.translate(40, 40);
  // the garden at night behind the glass: the moon stands left outside the picture, the path is pale
  c.drawImage(plate(W + 80, H + 80, (x, y) => 0.12 + 0.78 * lin(-100, 760, y) ** 1.6 * mix(1, 0.5, lin(200, 1900, x)), [[0, '#0a0f34'], [0.4, '#1b2a72'], [0.75, '#3a55b4'], [1, '#7f9ae6']], { grain: 0.2, seed: 74 }), -40, -40);
  const random = prng(74);
  for (let i = 0; i < 46; i++) { const [x, y, r] = [random() * W, 460 * random() ** 1.5, 1.4 + 2 * random()]; form(c, circlePts(x, y, r, 8), rgba('#e6edff', 0.3 + 0.5 * random())); }
  form(c, (q) => blob(q, [[-40, 566, 1], [260, 520], [620, 556], [1080, 500], [1500, 548], [1960, 510, 1], [1960, 900, 1], [-40, 900, 1]]), '#1c2f7c', sh(400, 500, 500, 660, '#6f8be0', 0.7));
  form(c, (q) => blob(q, [[-40, 676, 1], [420, 640], [900, 668], [1400, 636], [1960, 660, 1], [1960, 900, 1], [-40, 900, 1]]), '#111d58', sh(500, 630, 560, 760, '#4460bb', 0.7));
  form(c, [[760, 800], [930, 652], [968, 652], [1000, 800]], '#4a64ba', sh(900, 650, 900, 790, '#a9bdf4', 0.7));
  for (const [x, y, s] of [[270, 690, 1.9], [1500, 680, 2.2], [1180, 660, 1.1]]) {
    form(c, limb([[x, y], [x - 4 * s, y - 60 * s], [x + 3 * s, y - 120 * s]], [9 * s, 6 * s, 4 * s]), '#0b1240');
    for (const [dx, dy, r] of [[-34, -130, 46], [26, -150, 54], [-4, -190, 48], [52, -112, 34]]) form(c, circlePts(x + dx * s, y + dy * s, r * s, 24), '#0f1a50', orb(x + dx * s - 20 * s, y + dy * s - 18 * s, r * s, '#5a76d2', 0.65));
  }
  // the bars of the window
  for (const [x0, x1] of [[596, 630]]) form(c, [[x0, -40], [x1, -40], [x1, 720], [x0, 720]], '#0b1038', sh(x0 - 6, 300, x0 + 16, 300, '#8fa6ee', 0.8));
  // the wall beside the window, and below the sill only depth: it gets darker and darker, and far down the moon lies on the floor
  form(c, [[1330, -40], [W + 40, -40], [W + 40, H + 40], [-40, H + 40], [-40, 690], [1330, 690]], '#1b2560', sh(1300, 300, 1900, 420, '#0d1338', 0.8), sh(0, 1000, 0, 700, '#05071c', 1));
  form(c, [[1330, -40], [1372, -40], [1372, 696], [1330, 690]], '#5a72c8', sh(1384, 300, 1340, 300, '#1b2560', 0.6));
  c.drawImage(soft('2c night floor', 900, 320, (q) => {
    for (const [a, b] of [[150, 390], [430, 670]]) form(q, [[a, 70], [b, 70], [b + 70, 270], [a + 70, 270]], '#4a62ba');
    for (let i = 0; i < 7; i++) form(q, [[90 + i * 104, 40], [95 + i * 104, 40], [170 + i * 104, 300], [163 + i * 104, 300]], '#0a0e30');
  }, 20), 1250, 905, 520, 170);
  // the sill: its front edge, and where it ends
  form(c, [[-40, 684], [EDGE - 74, 684], [EDGE, SILL], [-40, SILL]], '#3d50a2', sh(300, 660, 560, SILL, '#8fa6ee', 0.7), sh(EDGE + 60, 760, EDGE - 420, 760, '#1c2662', 0.4));
  form(c, [[-40, SILL], [EDGE, SILL], [EDGE, SILL + 66], [-40, SILL + 66]], '#1a2358', sh(0, SILL + 80, 0, SILL - 6, '#080b26', 0.8));
  form(c, [[-40, SILL + 66], [EDGE - 26, SILL + 66], [EDGE - 26, SILL + 112], [-40, SILL + 150]], '#070a22');
  form(c, [[-40, SILL - 3], [EDGE, SILL - 3], [EDGE, SILL + 3], [-40, SILL + 3]], '#a9bcf8');
  form(c, [[EDGE - 78, 684], [EDGE - 72, 684], [EDGE + 4, SILL], [EDGE + 4, SILL + 66], [EDGE - 4, SILL + 66], [EDGE - 4, SILL + 2]], '#d3deff');
});
const pot = () => soft('2c night pot', 560, 1000, (c) => {
  form(c, [[60, 560], [440, 560], [380, 1000], [120, 1000]], '#0c1036', sh(470, 700, 300, 720, '#7f97ea', 0.7));
  form(c, [[36, 500], [466, 500], [454, 580], [46, 580]], '#121847', sh(490, 540, 330, 540, '#8fa6ee', 0.75));
  for (const [x, y, bend, wide] of [[200, 60, -110, 34], [260, 0, 10, 38], [320, 80, 130, 34], [170, 240, -150, 30], [350, 250, 170, 30]]) form(c, limb([[250, 520], [mix(250, 250 + bend, 0.4), mix(520, y, 0.6)], [x + bend, y]], [8, wide, 4]), '#0f1540', sh(420, 200, 260, 240, '#6f88dc', 0.55));
}, 9);
// seconds from the word "rang": two hums push it on until half of it hangs over, it sways on the edge, goes over, and is caught
const HUMS = [[-0.24, 0.16], [0.38, 0.76]];
const [OVER, CAUGHT] = [1.26, 1.5];
const LONG = 560;
/** 0..1 how strongly it hums, now = seconds from "rang" */
const humming = (now) => Math.max(...HUMS.map(([a, b]) => s2(lin(a, a + 0.05, now)) * (1 - s2(lin(b, b + 0.2, now)))));
/** How far it leans over the edge while it still lies on it, radians */
const leaning = (now) => 0.035 * s2(lin(0.6, 0.78, now)) + 0.075 * Math.sin(Math.PI * lin(0.76, 1.12, now)) ** 2 + 0.16 * lin(1.08, OVER, now) ** 2;
/** The phone in the night: middle of its underside on the picture, a = how far it is turned, held 0..1 = in her hand */
function phone74(t, s) {
  const now = t - s.w('rang');
  const tremble = humming(now) * (now < OVER ? 1 : 0);
  const out = 640 + 290 * lin(...HUMS[0], now) + 262 * lin(...HUMS[1], now) + 12 * lin(0.76, OVER, now) - EDGE; // its middle, seen from the edge
  const a = leaning(Math.min(now, OVER));
  const lies = [EDGE + out * Math.cos(a) + 3 * tremble * Math.sin(t * 150), TOP + out * Math.sin(a) + 1.6 * tremble * Math.sin(t * 190), a];
  if (now <= OVER) return { x: lies[0], y: lies[1], a, tremble, held: 0 };
  const fall = lin(OVER, CAUGHT, now);
  const held = q4(lin(CAUGHT + 0.06, CAUGHT + 0.75, now));
  const give = 26 * Math.sin(Math.PI * lin(CAUGHT, CAUGHT + 0.24, now)); // her hand gives a little under it
  return {
    x: mix(lies[0] + 58 * fall, 1262, held), y: mix(lies[1] + 118 * fall * fall + give, 716, held), a: mix(mix(lies[2], 0.5, fall ** 1.4), -0.05, held), tremble: 0, held,
  };
}
export function rings(ctx, t, s) {
  const p = phone74(t, s);
  const now = t - s.w('rang');
  const near = q4(lin(-0.3, 1.1, now)) * (1 - q4(lin(CAUGHT + 0.02, CAUGHT + 0.85, now))); // we lean towards the edge, and back when it is safe
  const glow = Math.max(humming(now), 0.5 * lin(-0.24, -0.1, now));
  const speaks = lin(s.w('We') - 0.35, s.w('We') + 0.25, t);
  const z = 1.02 + 0.44 * near;
  ctx.save();
  ctx.translate(mix(960, 940, near), mix(540, 600, near));
  ctx.scale(z, z);
  ctx.translate(-mix(960, EDGE, near), -mix(540, 740, near));
  ctx.drawImage(nightSill(), -40, -40);
  // the light from under the phone climbs the wall: there her words will stand
  halo(ctx, mix(p.x, 800, speaks), mix(600, 380, speaks), mix(620, 980, speaks), '#a9c4ff', 0.3 * glow + 0.3 * speaks, { flat: 0.62, grain: 0.4 });
  halo(ctx, p.x, p.y - 8, 620, '#cfe0ff', 0.7 * glow, { flat: 0.24, grain: 0.4 });
  const spill = lin(EDGE, EDGE + 60, p.x) * (1 - p.held); // over the edge its light falls into the depth
  if (spill > 0) halo(ctx, EDGE + 190, 960, 420, '#8fb0ff', 0.42 * spill * glow, { flat: 1.4, grain: 0.4 });
  const lies = () => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    lying(ctx, 0, 0, LONG, {
      above: 15, light: Math.max(glow, 0.9 * speaks), run: (t - s.a) * 0.62, l: 0.2, r: 0.4, top: 0.55, colour: '#f3f8ff', shadow: rgba('#080a28', 0.5 * (1 - lin(0.02, 0.1, p.a)) * (1 - p.held)),
    });
    ctx.restore();
  };
  // only now that it falls her hand is there, from below, and the thumb closes over it
  const come = q4(lin(OVER - 0.2, CAUGHT, now));
  if (come > 0) {
    const close = s2(lin(CAUGHT - 0.06, CAUGHT + 0.22, now));
    const turned = p.a * 0.6;
    const [hx, hy] = [p.x + mix(700, 344 * Math.cos(turned) - 90 * Math.sin(turned), come), p.y + mix(760, 344 * Math.sin(turned) + 92 * Math.cos(turned), come)];
    const options = {
      look: WHO.kyra.look, pose: mixPose(POSE.bowl, POSE.flat, 0.5 - 0.35 * close), side: 'left', yaw: 62, pitch: 4, roll: -84 + (turned * 180) / Math.PI, elbow: [hx + 760, hy + 420],
      l: 0.9, r: 0.1, top: 0.25, under: 0.1, shade: 0.8, sleeve: 60, t,
    };
    hand(ctx, hx, hy, 600, { ...options, only: 'behind' });
    lies();
    hand(ctx, hx, hy, 600, { ...options, only: 'before' });
  } else lies();
  ctx.drawImage(pot(), -180 - 90 * near, 150, 560, 1000);
  ctx.restore();
  const ink = { size: 136, color: '#f2f6ff', dur: 0.42 };
  words(ctx, t, spoken(s.T, 'We', 'some', s.a, { 0: '“We', 1: 'have', 2: 'some' }), 372, 262, ink);
  words(ctx, t, spoken(s.T, 'news', 'you', s.a, { 0: 'news', 1: 'for', 2: 'you.”' }), 424, 416, ink);
}
/** 2.73 → 2.74: the sun goes down in the window at the end of the wall, and we go up to it. The phone lies on its sill */
export const wallToSill = way(0.62, 1.12, (ctx, u, { before, after, t, s }) => {
  const edge = along(lin(s.a - 0.7, s.b + 0.35, t))[1][0];
  const e = q4(lin(0, 0.95, u));
  const z = Math.exp(Math.log(7.8) * e);
  const [cx, cy] = [edge + 187, 430]; // the middle of that window
  const [gx, gy] = [mix(cx, 900, e), mix(cy, 540, e)];
  const near = ([x, y]) => [gx + (x - cx) * z, gy + (y - cy) * z];
  const [old, fresh] = [sheet(0, before), sheet(1, after)];
  ctx.drawImage(old, ...near([0, 0]), W * z, H * z);
  const night = s2(lin(0.04, 0.5, u));
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = mixHex('#ffffff', '#2c3a86', night);
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  const k = mix(0.72, 1, e);
  inside(ctx, [[edge + 44, 190], [edge + 330, 60], [edge + 330, 800], [edge + 44, 740]].map(near), (c) => {
    c.globalAlpha *= s2(lin(0.02, 0.4, u));
    c.drawImage(fresh, gx - 900 * k, gy - 540 * k, W * k, H * k);
  });
});
