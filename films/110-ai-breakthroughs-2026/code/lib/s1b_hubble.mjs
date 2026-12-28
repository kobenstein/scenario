// Row 1.39: your dark house from the garden, and the space telescope as a huge silver tube over its roof. The torch of 1.38 shines out of the dormer window up to it.
// With every click it drops a slide with a piece of sky, and the pile beside the house has long outgrown the roof. The frame in front carries the 23.
import {
  art, blob, canvas, circlePts, form, freeze, halo, kf, layer, limb, lin, memo, mix, mixHex, orb, plate, prng, q4, rgba, s2, scaled, sh, type, H, W, xo,
} from '../../../../bausatz/index.mjs';
import { AMBER } from './look.mjs';
import { ALL, box, grow, inside, lamp, placed, shaft, still, way } from './s1b_kit.mjs';

export const WINDOW = { x: 566, y: 742, w: 74, h: 92 }; // the dormer window: 1.38 shrinks into it

// ── pieces of sky, the pictures on all slides of 1.39 to 1.41 ──
export const SKIES = 8;
/** A small piece of sky, 120 × 120, kind 0 … 7: stars, cloud, spiral, ball of stars, bright star, thin cloud, two galaxies, empty with dust. big = the same, painted for a whole screen */
export const skyPiece = (kind, big = false) => art(`1b sky piece ${kind} ${big}`, 120, 120, (c) => {
  const grounds = ['#101a4a', '#231a52', '#0d1740', '#16214f', '#0f2450', '#2a1c4e', '#121640', '#161f4c'];
  const glows = ['#3b57b4', '#b45f9a', '#7f8fe0', '#c9a8d8', '#4f8fc8', '#4aa09c', '#8d7ad8', '#5a68b8'];
  form(c, box(0, 0, 120, 120), grounds[kind], orb(mix(36, 82, (kind * 0.37) % 1), mix(40, 80, (kind * 0.61) % 1), 74, glows[kind], 0.55));
  const random = prng(5100 + kind * 97);
  const dot = (x, y, r, colour = '#eef0ff') => form(c, circlePts(x, y, r, 14), colour);
  for (let i = 0; i < (big ? 90 : 14); i++) dot(120 * random(), 120 * random(), (big ? 0.12 : 0.5) + (big ? 0.42 : 1.1) * random() ** 3);
  c.save();
  c.translate(60, 60);
  if (kind === 1 || kind === 5) for (let i = 0; i < 9; i++) { const [x, y, r] = [70 * (random() - 0.5), 60 * (random() - 0.5), 12 + 18 * random()]; form(c, circlePts(x, y, r, 30), null, orb(x, y, r, i % 2 ? '#ffd0b0' : glows[kind], 0.5)); }
  if (kind === 2 || kind === 6) for (const [x, y, s, turn] of kind === 2 ? [[0, 0, 1, 0.4]] : [[-22, 12, 0.6, 0.2], [24, -14, 0.52, 1.6]]) {
    c.save(); c.translate(x, y); c.rotate(turn); c.scale(s, s * 0.6);
    halo(c, 0, 0, 52, '#8f9cf0', 0.8);
    for (const arm of [0, Math.PI]) form(c, limb(Array.from({ length: 16 }, (_, i) => { const a = arm + i * 0.32; const r = 5 + i * 2.7; return [r * Math.cos(a), r * Math.sin(a)]; }), [7, 6, 4, 1], 40), '#cfd6ff', sh(-40, -30, 20, 20, '#ffffff', 0.5));
    form(c, circlePts(0, 0, 9, 24), '#fff2d2');
    c.restore();
  }
  if (kind === 3) { halo(c, 0, 0, 44, '#ffd9b0', 0.8); for (let i = 0; i < 80; i++) { const r = 34 * random() ** 1.7; const a = 6.283 * random(); form(c, circlePts(r * Math.cos(a), r * Math.sin(a), 0.7 + random(), 10), '#fff1d6'); } }
  if (kind === 4 || kind === 0) { const r = kind ? 26 : 15; halo(c, 0, 0, r * 1.8, '#cfe4ff', 0.9); for (const a of [0, Math.PI / 2]) form(c, [[-r * Math.cos(a), -r * Math.sin(a)], [1.6 * Math.sin(a), -1.6 * Math.cos(a)], [r * Math.cos(a), r * Math.sin(a)], [-1.6 * Math.sin(a), 1.6 * Math.cos(a)]], '#ffffff'); form(c, circlePts(0, 0, 4, 20), '#ffffff'); }
  c.restore();
}, big ? 9 : 1.2);
export const CARD = { base: '#e6dfd0', lit: '#fffaf0', deep: '#8d86b0', back: '#5d5890' };
/** A slide in its frame, `size` px wide, middle at the origin. flip −1 … 1 = how far it has turned round its upright axis */
export function slide(ctx, x, y, size, kind, { turn = 0, flip = 1, number = null, shadow = 0, big = false, lit = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (shadow) { ctx.save(); ctx.translate(shadow, shadow * 1.2); ctx.rotate(turn); form(ctx, (c) => c.roundRect((-size / 2) * Math.abs(flip), -size / 2, size * Math.abs(flip), size, size * 0.05), 'rgba(8,8,34,0.5)'); ctx.restore(); }
  ctx.rotate(turn);
  scaled(ctx, 0, 0, size / 200, (c) => {
    c.scale(Math.max(0.03, Math.abs(flip)), 1);
    form(c, (q) => q.roundRect(-100, -100, 200, 200, 10), flip < 0 ? mixHex(CARD.base, CARD.deep, 0.35) : CARD.base, sh(-110, -110, 40, 40, CARD.lit, 0.8 * lit), sh(120, 120, 10, 10, CARD.deep, 0.75));
    form(c, box(-66, -66, 132, 132), '#1a1a40');
    c.save();
    if (flip < 0) c.scale(-1, 1);
    c.drawImage(skyPiece(kind, big), -62, -62, 124, 124);
    c.restore();
    form(c, limb([[-66, -65], [66, -65]], [1.6, 1.6], 4), CARD.deep);
    if (number) type(c, number, 0, 48, { size: 140, align: 'center', color: '#fff6dc' });
    { form(c, limb([[-58, 84], [-8, 84]], [1.6, 1.6], 4), CARD.deep); form(c, limb([[14, 84], [40, 84]], [1.6, 1.6], 4), CARD.deep); }
  });
  ctx.restore();
}

// ── the sky and the telescope ──
const night = () => memo('1b hubble sky', () => plate(W + 240, H + 200, (x, y) => {
  const [px, py] = [x - 120, y - 100];
  return 0.12 + 0.36 * Math.exp(-((Math.hypot((px - 1240) / 1.5, py - 330) / 460) ** 1.6)) + 0.42 * Math.exp(-(((py - 1010) / 260) ** 2)) * (0.5 + 0.5 * Math.exp(-(((px - 500) / 900) ** 2)));
}, [[0, '#070a26'], [0.3, '#131c58'], [0.6, '#33489c'], [1, '#93a4dc']], { grain: 0.32, seed: 3 }));
const stars = () => art('1b hubble stars', W + 200, H, (c) => {
  const random = prng(1990);
  for (let i = 0; i < 260; i++) { const [x, y, r] = [(W + 200) * random(), 900 * random(), random()]; form(c, circlePts(x, y, 0.8 + 2.2 * r ** 4, 12), r > 0.7 ? '#ffffff' : '#aab6ee'); }
}, 1);
const LONG = 1360;
/** The telescope, lying to the right: 1360 × 700 units, its axis at y 0. Sun behind its upper side, so there is a thin silver edge and the body lies in shadow */
const tube = () => art('1b telescope', LONG + 80, 900, (c) => {
  c.translate(40, 450);
  const [silver, edge, dark] = ['#76809f', '#f7f9ff', '#1b2350'];
  const drum = (x0, x1, r, colour = silver) => {
    form(c, (q) => { q.moveTo(x0, -r); q.lineTo(x1, -r); q.ellipse(x1, 0, r * 0.2, r, 0, -Math.PI / 2, Math.PI / 2); q.lineTo(x0, r); q.ellipse(x0, 0, r * 0.2, r, 0, Math.PI / 2, -Math.PI / 2, true); }, colour, sh(0, r * 1.05, 0, -r * 0.5, dark, 0.95), sh(0, -r * 1.02, 0, -r * 0.72, edge, 1), sh(0, r * 1.02, 0, r * 0.86, '#ffbf7a', 0.5));
  };
  // far solar wing
  const wing = (dy, far) => {
    const [x0, x1] = [300, 660];
    const [near, away] = [dy * 168, dy * 392];
    form(c, limb([[480, dy * 120], [480, near]], [11, 11], 4), edge, sh(500, 0, 470, 0, dark, 0.7));
    form(c, [[x0, near], [x1, near], [x1 + 40 * dy, away], [x0 + 40 * dy, away]], far ? '#1a2a72' : '#243a92', sh(x0, dy < 0 ? away : near, x1, dy < 0 ? near : away, '#8fb2ff', far ? 0.5 : 0.75), sh(x1, near, x0, away, '#0c1440', 0.6));
    for (let i = 0; i <= 8; i++) { const u = i / 8; form(c, limb([[mix(x0, x1, u), near], [mix(x0, x1, u) + 40 * dy, away]], [i % 8 ? 1.8 : 5, i % 8 ? 1.8 : 5], 4), i % 8 ? 'rgba(200,216,255,0.5)' : edge); }
    for (let i = 0; i <= 5; i++) { const u = i / 5; form(c, limb([[x0 + 40 * dy * u, mix(near, away, u)], [x1 + 40 * dy * u, mix(near, away, u)]], [i % 5 ? 1.8 : 5, i % 5 ? 1.8 : 5], 4), i % 5 ? 'rgba(200,216,255,0.5)' : edge); }
  };
  wing(-1, true);
  drum(30, 330, 168);
  drum(330, 420, 150, '#8f98b4');
  drum(420, 1180, 122);
  // folds of the foil, hoops, handrails
  const random = prng(613);
  for (let i = 0; i < 70; i++) { const x = 440 + 720 * random(); const y = -112 + 214 * random(); form(c, limb([[x, y], [x + 24 + 40 * random(), y + 20 * (random() - 0.5)]], [1, 3.4, 1], 8), y < -40 ? 'rgba(240,244,255,0.6)' : 'rgba(150,164,214,0.32)'); }
  for (const [x, r] of [[60, 168], [186, 168], [300, 168], [560, 122], [760, 122], [960, 122], [1140, 122]]) form(c, (q) => { q.ellipse(x, 0, r * 0.2 + 6, r + 2, 0, -Math.PI / 2, Math.PI / 2); q.ellipse(x, 0, r * 0.2, r - 6, 0, Math.PI / 2, -Math.PI / 2, true); }, '#c9d2ea', sh(0, r, 0, -r * 0.3, dark, 0.95));
  form(c, limb([[440, 62], [1100, 62]], [3.4, 3.4], 8), '#aeb8dc');
  for (let x = 470; x < 1100; x += 90) form(c, limb([[x, 62], [x, 74]], [2.6, 2.6], 4), '#aeb8dc');
  // open lid and the mouth
  form(c, (q) => q.ellipse(1180, 0, 30, 122, 0, 0, 6.29), '#0a0f33', sh(1160, 40, 1200, -60, '#5a6cc0', 0.7));
  form(c, limb([[1186, -120], [1250, -250], [1300, -330]], [11, 14, 11], 16), '#8f98b4', sh(1200, -340, 1270, -240, edge, 0.9));
  form(c, (q) => q.ellipse(1290, -300, 20, 122, 0.52, 0, 6.29), '#8a93b4', sh(1190, -400, 1300, -280, edge, 0.95), sh(1350, -200, 1290, -280, dark, 0.9));
  // antenna
  form(c, limb([[700, 116], [724, 210], [700, 280]], [7, 7, 6], 16), '#8f98b4', sh(690, 0, 720, 0, edge, 0.7));
  form(c, (q) => q.ellipse(694, 292, 54, 22, -0.3, 0, 6.29), '#aab3cf', sh(640, 260, 700, 300, edge, 0.9), sh(740, 320, 700, 290, dark, 0.8));
  wing(1, false);
}, 1);
/** Where it hangs at t: [x, y, turn, size] of the middle of its axis */
const orbit = (t, when) => { const u = lin(when.start - 0.7, when.end + 0.6, t); return [mix(1010, 1210, u), mix(330, 268, u) + 6 * Math.sin(t * 0.9), -0.16 - 0.05 * u + 0.008 * Math.sin(t * 0.7), 1.0]; };

// ── the house and the pile ──
const HOUSE = { x: 330, roof: 640, eaves: 868 };
const house = () => art('1b house from the garden', 1100, 700, (c) => {
  c.translate(-60, -500);
  const [wall, edge] = ['#111848', '#a9baf4'];
  form(c, [[250, 1200], [250, 860], [840, 860], [840, 1200]], wall, sh(860, 900, 560, 1000, '#3b52a8', 0.55));
  // roof with tiles
  const roof = [[196, 884], [330, 640], [764, 640], [892, 884]];
  form(c, roof, '#1a235f', sh(700, 600, 500, 900, '#5166c0', 0.75), sh(196, 900, 420, 760, '#090d30', 0.9));
  for (let i = 1; i < 9; i++) { const y = 640 + i * 27; const u = i / 9; form(c, limb([[mix(330, 196, u), y], [mix(764, 892, u), y]], [2.2, 2.2], 6), 'rgba(9,13,48,0.7)'); for (let x = mix(330, 196, u) + (i % 2) * 20; x < mix(764, 892, u); x += 42) form(c, limb([[x, y - 26], [x, y]], [1.3, 1.3], 4), 'rgba(9,13,48,0.55)'); }
  form(c, limb([[326, 640], [768, 640]], [6, 6], 4), edge);
  form(c, limb([[764, 640], [894, 886]], [5, 5], 4), edge);
  form(c, limb([[196, 886], [894, 886]], [8, 8], 4), '#2a3885', sh(0, 896, 0, 880, '#090d30', 0.8));
  // chimney
  form(c, box(392, 560, 62, 110), '#19215a', sh(470, 0, 410, 0, edge, 0.75)); form(c, box(382, 548, 82, 18), '#2a3885', sh(480, 0, 400, 0, edge, 0.8));
  // dormer
  const { x, y, w, h } = WINDOW;
  form(c, [[x - 30, y + h + 16], [x - 30, y - 6], [x + w / 2, y - 62], [x + w + 30, y - 6], [x + w + 30, y + h + 16]], '#1d2766', sh(x + w + 40, y, x + 10, y + 40, '#5166c0', 0.6));
  form(c, limb([[x - 46, y + 4], [x + w / 2, y - 68], [x + w + 46, y + 4]], [8, 8, 8], 20), '#2f3e92', sh(x + w + 50, y - 60, x + 20, y - 20, edge, 0.9));
  // dark windows and door below
  for (const wx of [310, 700]) { form(c, box(wx, 920, 90, 120), '#0a0e33', sh(wx + 100, 920, wx, 1000, '#33449f', 0.6)); form(c, box(wx + 42, 920, 6, 120), '#2a3885'); form(c, box(wx, 976, 90, 6), '#2a3885'); }
}, 1);
const garden = () => art('1b garden', W + 240, 300, (c) => {
  form(c, (q) => blob(q, [[-60, 340, 1], [-60, 130, 1], [300, 96], [760, 118], [1300, 84], [1800, 120], [W + 300, 90, 1], [W + 300, 340, 1]]), '#0d1540', sh(1500, 60, 1100, 260, '#33489c', 0.55));
  const random = prng(33);
  for (let i = 0; i < 330; i++) { const x = (W + 240) * random(); const y = 110 + 170 * random(); const h = 16 + 26 * random(); form(c, [[x - 3, y], [x + 8 * (random() - 0.5), y - h], [x + 3, y]], random() > 0.6 ? '#3b52a8' : '#1c2968'); }
}, 1);
const PILE = { x: 1180, foot: 1030, w: 236, count: 58, step: 10.6 };
/** Slides lying on one another, seen from their edge and a little from below, taller than the roof. have = how many */
function pile(ctx, have, settle) {
  const { x, foot, w, step } = PILE;
  // its shadow lies over roof and garden to the left
  form(ctx, [[x - w / 2, foot], [x - w / 2 - 40, foot - have * step], [x - w / 2 - 250, foot - have * step * 0.42], [x - w / 2 - 420, foot + 10]], 'rgba(6,8,34,0.45)');
  for (let i = 0; i < have; i++) {
    const [dx, tilt] = [9 * Math.sin(i * 2.31) + 7 * Math.sin(i * 0.53) + 16 * Math.sin(i * 0.11), 0.012 * Math.sin(i * 1.7)];
    const drop = i === have - 1 ? settle : 0;
    const y = foot - i * step - drop;
    ctx.save();
    ctx.translate(x + dx, y);
    ctx.rotate(tilt);
    form(ctx, (c) => c.roundRect(-w / 2, -step + 1.4, w, step - 1.4, 3), i % 7 === 3 ? '#b9b2cc' : CARD.base, sh(w / 2 + 6, 0, w * 0.1, -4, '#ffffff', 0.7), sh(-w / 2, 0, w * 0.2, 0, '#4d4a86', 0.85));
    form(ctx, box(-w / 2, -1.6, w, 1.6), 'rgba(24,22,66,0.8)');
    ctx.restore();
  }
}
const CLICKS = 9;
export const hubbleTimes = (s) => {
  const [first, last] = [s.w('software') - 0.4, s.w('asleep')];
  return { start: s.a, number: s.w('number twenty-three'), roof: s.w('above your roof'), end: s.b, clicks: Array.from({ length: CLICKS }, (_, i) => mix(first, last, i / (CLICKS - 1))) };
};
const FALL = 1.55;
/** One slide on its way from the mouth of the telescope to the pile */
function falling(ctx, t, when, i, top) {
  const from = when.clicks[i];
  const u = (t - from) / FALL;
  if (u <= 0 || u >= 1) return;
  const [ox, oy, turn] = orbit(from, when);
  const mouth = [ox + 520 * Math.cos(turn), oy + 520 * Math.sin(turn) + 40];
  const sway = Math.sin(u * 7 + i) * (1 - u);
  const x = mix(mouth[0], PILE.x + 9 * Math.sin((40 + i) * 2.31), s2(u)) + 130 * sway;
  const y = mix(mouth[1], top, u ** 1.5);
  // at the end it tips over and lies down on the pile, edge towards us
  ctx.save(); ctx.translate(x, y); ctx.scale(1, mix(1, 0.05, s2(lin(0.8, 1, u))));
  slide(ctx, 0, 0, mix(60, PILE.w * 0.8, Math.min(1, u * 1.5)) * mix(1, 0.98, u), i % SKIES, { turn: 0.5 * sway + 0.3 * (1 - u), flip: mix(Math.cos(u * 9 + i), 1, lin(0.7, 1, u)) });
  ctx.restore();
}

const drifting = (t, when) => { const share = lin(when.start, when.end, t); return { x: mix(-26, 26, share), y: mix(26, -10, share), z: mix(1, 1.035, share) }; };
/** window: what is to be seen in the dormer, drawn by the way in. bars 0..1 = how much of the cross of the window and of the glow round it is there */
export function hubble(ctx, t, when, { window: pane = null, last = true, bars = 1 } = {}) {
  const cam = drifting(t, when);
  layer(ctx, cam, 0.25, (c) => { c.drawImage(night(), -120, -100); c.drawImage(stars(), -100, 0); });
  const [tx, ty, turn, size] = orbit(t, when);
  layer(ctx, cam, 0.45, (c) => {
    halo(c, tx + 40, ty - 120, 640, '#cfdcff', 0.55); // the sun behind it
    halo(c, tx + 230, ty - 190, 210, '#fff6e0', 0.85);
  });
  const { x, y, w, h } = WINDOW;
  const lamp2 = [x + w / 2 + 6, y + 40];
  layer(ctx, cam, 0.6, (c) => {
    // the light of the torch goes all the way up
    const to = [tx - 440, ty + 190];
    const [dx, dy] = [to[0] - lamp2[0], to[1] - lamp2[1]];
    const long = Math.hypot(dx, dy);
    const [nx, ny] = [-dy / long, dx / long];
    shaft(c, [[lamp2[0] - nx * 14, lamp2[1] - ny * 14], [to[0] - nx * 150, to[1] - ny * 150], [to[0] + nx * 150, to[1] + ny * 150], [lamp2[0] + nx * 14, lamp2[1] + ny * 14]], lamp2, [to[0] + dx * 0.35, to[1] + dy * 0.35], AMBER.light, 0.85);
    c.save();
    c.translate(tx, ty);
    c.rotate(turn);
    c.scale(size, size);
    c.drawImage(tube(), -LONG / 2 - 40, -450, LONG + 80, 900);
    halo(c, -300, 130, 260, AMBER.base, 0.42, { flat: 0.5 });
    // a wink of light in its mouth with every click
    const click = Math.max(0, ...when.clicks.map((at) => (t < at ? 0 : Math.exp(-7 * (t - at)) * Math.min(1, (t - at) * 14))));
    halo(c, 505, 0, 230, '#eaf2ff', 0.9 * click);
    c.restore();
  });
  const have = PILE.count + when.clicks.filter((at) => t >= at + FALL).length;
  const landed = Math.max(-1, ...when.clicks.map((at) => at + FALL).filter((at) => at <= t));
  const settle = landed < 0 ? 0 : 7 * Math.exp(-12 * (t - landed)) * Math.abs(Math.cos((t - landed) * 22));
  layer(ctx, cam, 1, (c) => {
    c.drawImage(house(), 60, 500, 1100, 700);
    inside(c, box(x, y, w, h), (q) => { if (pane) pane(q); else form(q, box(x - 4, y - 4, w + 8, h + 8), '#ffd28c', sh(x, y + h, x + w, y, '#c97b36', 0.7), orb(...lamp2, 54, '#fff4cf', 0.9)); });
    if (bars > 0) { form(c, box(x + w / 2 - 2.5 * bars, y, 5 * bars, h), '#1d2766'); form(c, box(x, y + h * 0.42 + 2.5 * (1 - bars), w, 5 * bars), '#1d2766'); }
    form(c, box(x - 12, y + h, w + 24, 9), '#5166c0', sh(0, y + h, 0, y + h + 9, AMBER.light, 0.7));
    halo(c, ...lamp2, 210, AMBER.base, (0.5 + 0.06 * Math.sin(t * 7.3)) * bars);
    c.drawImage(garden(), -100, 900);
    pile(c, have, settle);
    const top = PILE.foot - have * PILE.step;
    for (let i = 0; i < CLICKS; i++) if (last || i < CLICKS - 1) falling(c, t, when, i, top - 6);
    // the slide in front, leaning on the pile, the number shines in it
    const come = xo(lin(when.number - 0.35, when.number + 0.25, t));
    const lean = -0.09 + 0.5 * (1 - come);
    form(c, [[1240, 1046], [1560, 1052], [1420, 1080], [1180, 1066]], 'rgba(5,7,30,0.6)');
    slide(c, 1420 + 240 * (1 - come), 742 + 20 * (1 - come), 450, 7, { turn: lean, number: '23' });
  });
  // slides fall past the lens, large and dark
  for (const [i, at] of [[0, when.clicks[1]], [1, when.clicks[4] + 0.3], [2, when.clicks[7]]]) {
    const u = lin(at, at + 1.35, t);
    if (u > 0 && u < 1) slide(ctx, [230, 1790, 120][i] + 60 * Math.sin(u * 4), mix(-420, H + 420, u), 560, [5, 3, 1][i], { turn: 0.5 - 1.1 * u + i, flip: Math.cos(1.1 + u * 3.4) || 0.05, lit: 0.4 });
  }
  lamp(ctx, 1180, 330, { a: 0.3, tone: '#3b4590', near: 420, far: 1500 });
}

/** 1.38 ⇒ 1.39: the room with the bunk bed shrinks into the dormer window of your house, its torch shines out of it into the sky */
export const outOfTheDormer = way(0.5, 1.35, (ctx, u, { before, t, next }) => {
  const { x, y, w, h } = WINDOW;
  const when = hubbleTimes(next);
  const pane = still(2, before);
  const [cx, cy] = [x + w / 2, y + h / 2];
  const cam = drifting(t, when);
  const spot = [W / 2 + cam.z * (cx - W / 2 - cam.x), H / 2 + cam.z * (cy - H / 2 - cam.y)]; // where the middle of the pane is on the picture
  // first the frame of the window comes in from outside while the room stays as it is, then both get smaller together
  const k = Math.max(w / W, h / H); // the room in the window
  const full = 1 / k / cam.z; // so large the room fills the picture
  const size = grow((W / w) * 1.03, 1, 1 - (1 - u) ** 2.4);
  const share = (1 + (full / size) ** 6) ** (-1 / 6);
  const own = k * share * (full / size);
  const v = s2(lin(0, 1, (1 - share) / (1 - 1 / full)));
  const at = [mix(W / 2, spot[0], v), mix(H / 2, spot[1], v)];
  const show = lin(0.75, 1, u);
  placed(ctx, (c) => hubble(c, t, when, {
    bars: s2(lin(0, 0.22, u)),
    window: (q) => {
      form(q, box(x - 4, y - 4, w + 8, h + 8), '#2b2416');
      q.drawImage(pane, cx - (W * own) / 2, cy - (H * own) / 2, W * own, H * own);
      if (show > 0) { q.save(); q.globalAlpha *= show; form(q, box(x - 4, y - 4, w + 8, h + 8), '#ffd28c', sh(x, y + h, x + w, y, '#c97b36', 0.7), orb(cx + 6, y + 40, 54, '#fff4cf', 0.9)); q.restore(); }
    },
  }), size, spot, at);
});
