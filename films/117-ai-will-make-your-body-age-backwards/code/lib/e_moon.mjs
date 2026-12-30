// 5.33 to 5.37: half a moon with half an answer, the man behind the cloud, and the candle whose flame never reaches its golden mark.
import { art, circlePts, clamp, dress, form, halo, H, lin, memo, mix, P, personF, personS, personT, plate, prng, s2, scaled, type, W } from '../../../../bausatz/index.mjs';
import { blendOf, faded, ground, lineOf, near, plaque, smooth } from './e_kit.mjs';
import { tablet } from './c_props.mjs';
import { ageAt, body, candle, fade, rim } from './signs.mjs';

export const MOON = [1236, 396, 322];
const NIGHT = [[0, '#1a1c5a'], [0.35, '#3a3486'], [0.65, '#7a5aa4'], [1, '#d99aa8']];
const moonStars = memo('e moon stars', () => { const random = prng(19); return Array.from({ length: 90 }, () => [random() * W, random() * 760, 0.9 + 2.2 * random() ** 3, random() * 7]); });
const seaOfRoofs = () => art('e moon land', W + 240, 520, (c) => {
  c.translate(120, -680);
  form(c, smooth([[-120, 1200, 1], [-120, 860], [300, 800], [760, 850], [1200, 890], [1640, 840], [2040, 800, 1], [2040, 1200, 1]]), '#51428f', fade(1240, 800, 900, 1000, '#c79ac4', 0.7));
  form(c, smooth([[-120, 1200, 1], [-120, 930], [380, 900], [900, 960], [1500, 930], [2040, 960, 1], [2040, 1200, 1]]), '#2c2768', fade(1300, 900, 1100, 1100, '#8f78b8', 0.6));
});
/** The dark house under the moon, one window still lit */
const house = () => art('e moon house', 900, 620, (c) => {
  c.translate(450, 600);
  form(c, [[-250, 0], [-250, -250], [-290, -250], [-40, -430], [210, -250], [170, -250], [170, 0]], '#1b1850', fade(230, -400, -60, -60, '#8f7cc4', 0.75));
  form(c, [[90, -345], [90, -470], [140, -470], [140, -305]], '#1b1850', fade(142, -470, 100, -400, '#a48fd0', 0.8));
  form(c, [[-290, -250], [-40, -430], [210, -250], [188, -244], [-40, -404], [-268, -244]], '#120f3a', fade(210, -260, -40, -420, '#c9b4e8', 0.85));
  for (const [x, y, on] of [[-180, -190, 0], [40, -190, 1], [-180, -90, 0]]) form(c, (q) => q.roundRect(x, y, 80, 74, 6), on ? '#ffc56a' : '#12103c', on ? fade(x + 40, y + 80, x + 40, y, '#fff0c0', 0.8) : fade(x + 80, y, x, y + 60, '#5a4c9a', 0.6));
  form(c, [[78, -190], [82, -190], [82, -116], [78, -116]], '#7a3f4a');
  for (let i = 0; i < 9; i++) form(c, [[-440 + i * 26, 0], [-440 + i * 26, -54], [-433 + i * 26, -62], [-426 + i * 26, -54], [-426 + i * 26, 0]], '#17143f', fade(-426 + i * 26, 0, -440 + i * 26, 0, '#6a5aa8', 0.5));
});
/** The moon: its left half in full light, the right one dark. half 0 = a round pillow of light, 1 = the half moon */
function halfMoon(ctx, [x, y, r], half = 1, alpha = 1) {
  faded(ctx, alpha, (c) => {
    halo(c, x - r * 0.3, y, r * 2, '#ffe2b0', 0.55, { grain: 0.35 });
    const disc = circlePts(x, y, r, 120);
    body(c, disc, '#f7e4bc', fade(x - r, y - r * 0.6, x + r * 0.4, y + r * 0.5, '#fffbea', 0.9), rim(disc, '#d9a48c', r * 0.08, 0.5));
    for (const [px, py, pr] of [[-0.62, -0.42, 0.13], [-0.34, 0.6, 0.17], [-0.75, 0.2, 0.08], [-0.2, -0.72, 0.09]]) form(c, circlePts(x + px * r, y + py * r, pr * r, 40), '#ecd0a4', fade(x + (px - pr) * r, y + (py - pr) * r, x + px * r, y + py * r, '#c99a84', 0.55));
    if (half > 0) faded(c, half, (q) => {
      const dark = (p) => { p.moveTo(x, y - r); p.arc(x, y, r, -Math.PI / 2, Math.PI / 2); p.bezierCurveTo(x + r * 0.05, y + r * 0.4, x + r * 0.05, y - r * 0.4, x, y - r); p.closePath(); };
      body(q, dark, '#2b2769', fade(x + r, y + r * 0.5, x + r * 0.1, y - r * 0.3, '#5c4c9c', 0.7), fade(x, y, x + r * 0.16, y, '#15123f', 0.6), rim(circlePts(x, y, r, 120), '#a893d8', r * 0.04, 0.7, { fall: 1 }));
    });
  });
}
const cloudShape = [[-620, 70], [-560, -20], [-430, -60], [-330, -170], [-130, -210], [30, -150], [150, -230], [350, -190], [430, -80], [580, -50], [640, 50], [540, 130], [180, 150], [-240, 156], [-520, 140]];
/** A cloud big enough to hide the moon, (x, y) = its middle */
export function bigCloud(ctx, x, y, s, note = 0) {
  scaled(ctx, x, y, s, (c) => {
    const path = smooth(cloudShape);
    c.drawImage(art('e big cloud', 1500, 560, (q) => { q.translate(750, 300); body(q, path, '#f2d3c6', fade(-300, -240, 60, 160, '#fff6e6', 0.95), fade(200, 190, 60, -40, '#a884b8', 0.75), rim(path, '#fffaf0', 14, 0.8, { fall: 1 })); for (const [px, py, r] of [[-150, -60, 130], [240, -70, 120], [-380, 30, 90]]) form(q, circlePts(px, py, r, 60), null, fade(px - r, py - r, px + r * 0.2, py + r * 0.3, '#ffffff', 0.5)); }), -750, -300);
    if (note > 0) type(c, 'Not today', 0, 62, { size: 190, align: 'center', color: '#3a2a6e', a: note });
  });
}
/** half as in halfMoon · which, when 0..1 = the words on its halves · cloudAt = x of the cloud, note 0..1 */
export function moonNight(ctx, t, { half = 1, which = 0, when = 0, cloudAt = 3000, note = 0, moon = 1 }) {
  ground(ctx, 'e moon', (x, y) => 0.06 + 0.94 * clamp(0.75 * near(x, y, MOON[0], MOON[1], 780, 1, 1.2) + 0.5 * clamp((y - 420) / 520)), NIGHT, { seed: 8 });
  ctx.save();
  for (const [x, y, r, p] of moonStars) { ctx.globalAlpha = 0.45 + 0.4 * Math.sin(t * 1.8 + p); ctx.fillStyle = '#fff3d8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.restore();
  const [x, y, r] = MOON;
  if (moon > 0) halfMoon(ctx, MOON, half, moon);
  if (which > 0) { const rise = 16 * (1 - which); type(ctx, 'Which', x - 30, y - 6 + rise, { size: 112, align: 'right', color: '#3a2a6e', a: which }); type(ctx, 'part', x - 30, y + 96 + rise, { size: 112, align: 'right', color: '#3a2a6e', a: which }); }
  if (when > 0) type(ctx, 'when', x + 34, y + 44 + 14 * (1 - when), { size: 118, color: '#cdbff2', a: when });
  for (const [cx, cy, s, v] of [[430, 200, 0.42, 26], [1560, 610, 0.36, -24]]) faded(ctx, 0.75, (c) => bigCloud(c, cx + v * (t - 635), cy, s));
  ctx.drawImage(seaOfRoofs(), -120, 680);
  ctx.drawImage(house(), 60, 400);
  const smoke = Array.from({ length: 12 }, (_, i) => [625 + i * 7 + 14 * Math.sin(i * 0.7 - t * 1.6) * (i / 11), 526 - i * 25]);
  lineOf(ctx, smoke, [[26, '#cdb0d8', 0.22], [12, '#f0d6e0', 0.25]], { curved: true });
  for (const [px, h] of [[1700, 330], [1810, 430], [1600, 210]]) form(ctx, smooth([[px - h * 0.16, 1100, 1], [px - h * 0.17, 1010 - h * 0.2], [px + 6 * Math.sin(t + px), 1040 - h, 1], [px + h * 0.17, 1010 - h * 0.2], [px + h * 0.16, 1100, 1]]), '#221d5a', fade(px - h * 0.2, 0, px + h * 0.1, 0, '#a48cc8', 0.7));
  if (cloudAt < 2700) bigCloud(ctx, cloudAt, MOON[1] + 6 * Math.sin(t), 1.16, note);
}

// ── 5.36 · the man in slate ──
const SLATE = dress('slate', 'light', { hair: '#1b1230' });
const study = () => art('e study', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  const [x, y, r] = MOON;
  c.drawImage(plate(W + 240, H + 240, (px, py) => 0.1 + 0.9 * near(px - 120, py - 120, x, y + 60, 820, 0.85, 1.15), [[0, '#2b2560'], [0.35, '#5a4a8c'], [0.65, '#b0849c'], [1, '#f6cc9c']], { grain: 0.32, seed: 52 }), -120, -120);
  // light of the window on the floor
  form(c, [[-120, 900], [W + 120, 900], [W + 120, 1200], [-120, 1200]], '#43376f', fade(x - 100, 900, x - 500, 1160, '#f0b894', 0.6));
  form(c, (q) => q.ellipse(x - 190, 1010, 430, 74, -0.04, 0, 7), '#f7cf9c', fade(x - 560, 1010, x - 60, 1000, '#8a628c', 0.6));
  form(c, [[-120, 884], [W + 120, 884], [W + 120, 904], [-120, 904]], '#2b2560', fade(x, 0, x - 900, 0, '#f0b894', 0.7));
  // shelves with papers and jars on the left
  for (const sy of [240, 430, 620, 800]) {
    form(c, [[-120, sy], [330, sy], [330, sy + 20], [-120, sy + 20]], '#2c2560', fade(330, sy, 60, sy, '#e0a48c', 0.75));
    for (let i = 0; i < 9; i++) { const h = 80 + 46 * Math.abs(Math.sin(i * 2.3 + sy)); form(c, [[-100 + i * 46, sy], [-100 + i * 46, sy - h], [-62 + i * 46, sy - h], [-62 + i * 46, sy]], ['#6a5aa0', '#a8709a', '#4a4488', '#c98a80'][(i * 3 + sy) % 4 | 0], fade(-60 + i * 46, 0, -110 + i * 46, 0, '#f3c49a', 0.55)); }
  }
}, 1);
/** The round window at the place of the moon, dawn over water and roofs behind it */
export function roundPane(c, [x, y, r], t) {
  const disc = circlePts(x, y, r, 120);
  body(c, disc, '#f9d9a4', fade(x, y + r, x, y - r * 0.6, '#fff6da', 0.9), fade(x, y - r, x, y, '#b090c0', 0.75));
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.clip();
  const u = r / 322;
  form(c, circlePts(x + 90 * u, y + 20 * u, 58 * u, 50), '#fffbe8');
  form(c, smooth([[x - r, y + r, 1], [x - r, y + 90 * u], [x - 160 * u, y + 50 * u], [x + 40 * u, y + 110 * u], [x + r, y + 60 * u], [x + r, y + r, 1]]), '#b98aac', fade(x + 100 * u, y + 40 * u, x - 100 * u, y + 200 * u, '#ffd9a8', 0.7));
  for (let i = 0; i < 9; i++) { const bx = x + (-330 + i * 76) * u; const h = (70 + 90 * Math.abs(Math.sin(i * 1.9))) * u; form(c, [[bx, y + r], [bx, y + 210 * u - h], [bx + 62 * u, y + 210 * u - h], [bx + 62 * u, y + r]], '#6d5694', fade(bx + 62 * u, 0, bx, 0, '#f0b49a', 0.6)); }
  faded(c, 0.7, (q) => form(q, smooth([[x - 240 * u + 6 * t % 60, y - 150 * u], [x - 90 * u, y - 176 * u], [x + 70 * u, y - 152 * u], [x - 60 * u, y - 134 * u]]), '#fff0dc'));
  c.restore();
  lineOf(c, [[x, y - r], [x, y + r]], [[13 * u, '#3a2f6e']], { cap: 'butt' });
  lineOf(c, [[x - r, y], [x + r, y]], [[13 * u, '#3a2f6e']], { cap: 'butt' });
  body(c, (q) => { q.arc(x, y, r + 26 * u, 0, 7); }, null, rim(circlePts(x, y, r + 26 * u, 120), '#3a2f6e', 44 * u, 1, { fall: 0.4 }));
}
/** round 0 = he looks out of the window … 1 = he faces us · hand 0..1 raised · name 0..1 */
export function manAtWindow(ctx, t, { round, hand, name }) {
  ctx.drawImage(study(), -120, -120);
  roundPane(ctx, MOON, t);
  halo(ctx, MOON[0], MOON[1], 620, '#ffdca8', 0.35, { grain: 0.4 });
  const at = [1010, 1040, 880];
  const light = { l: 0.15, r: 1, shade: 0.75, look: SLATE, t };
  if (round < 0.5) personT(ctx, ...at, { ...light, u: 1 - round * 2, side: -1, back: 1 });
  else blendOf(ctx, clamp(hand * 5), (c) => personT(c, ...at, { ...light, u: round * 2 - 1, side: -1 }), (c) => personF(c, ...at, { ...light, arms: 'reach', raise: hand, nod: 0.05 }));
  plaque(ctx, 506, 540, 'ALEX ZHAVORONKOV', 'INSILICO MEDICINE', { size: 40, come: name });
}

// ── 5.37 · the mark above the flame ──
const YEARCANDLE = { x: 1410, y: 1010, h: 900, wide: 0.27, age: 45 };
const wickAt = YEARCANDLE.y - ageAt(YEARCANDLE.age) * YEARCANDLE.h;
export const MARK = [YEARCANDLE.x - 170, wickAt - 240, 560]; // left end and length of the golden mark
const RUNNER = dress(['#2f8f9f', '#d6fff0', '#144a66'], 'tan', { hair: '#2a1a2e' });
const brightWall = () => art('e year wall', W + 240, H + 240, (c) => {
  c.translate(120, 120);
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.12 + 0.88 * near(x - 120, y - 120, 1500, 430, 1250, 0.8, 1.15), [[0, '#1f1b54'], [0.35, '#43357c'], [0.62, '#8c527e'], [0.85, '#e09a70'], [1, '#ffd999']], { grain: 0.32, seed: 61 }), -120, -120);
  // panelling, so that the light of the flame has something to fall on
  for (let i = 0; i < 9; i++) { const px = -100 + i * 236; form(c, [[px, 600], [px + 6, 600], [px + 6, 1000], [px, 1000]], '#2a2260', fade(px + 6, 0, px - 2, 0, '#e09a78', 0.6)); }
  form(c, [[-120, 584], [W + 120, 584], [W + 120, 602], [-120, 602]], '#3a2e70', fade(1500, 0, 300, 0, '#ffc48c', 0.75));
  form(c, [[-120, 1002], [W + 120, 986], [W + 120, 1200], [-120, 1200]], '#3f2f70', fade(1500, 990, 800, 1100, '#ffb878', 0.75));
}, 1);
/** One tablet on its way to the foot of the candle: starts a second before `at`, share 0..1.4 */
function rollingTablet(ctx, share, i) {
  if (share <= 0 || share >= 1.6) return;
  const come = 1 - (1 - clamp(share)) ** 2;
  const x = mix(-90, YEARCANDLE.x - 150 - (i % 3) * 84, come);
  const y = 1016 - 34 + (i % 2) * 26;
  faded(ctx, 1 - s2(lin(1.1, 1.6, share)), (c) => {
    form(c, (q) => q.ellipse(x + 8, y + 36, 40, 8, 0, 0, 7), 'rgba(50,20,70,.35)');
    tablet(c, x, y, 37, { tilt: 1, lit: 1, turn: x / 37 });
  });
}
/** hits = seconds at which a tablet reaches the candle · stretch = seconds of the runner · draws everything but the words */
export function oneYear(ctx, t, { hits, mark = 1, runner = 1, plate: named = 0 }) {
  ctx.drawImage(brightWall(), -120, -120);
  const { x, y, h, wide, age } = YEARCANDLE;
  const jump = hits.reduce((sum, at) => sum + (t > at ? Math.exp(-(t - at) * 2.6) * Math.sin((t - at) * 9) : 0), 0);
  halo(ctx, x, wickAt - 60, 620 + 60 * jump, '#ffe3a0', 0.75, { grain: 0.35 });
  candle(ctx, x, y, h, { age, wide, t, lit: 1, run: 0.5, band: 1, marks: 0.86, side: 1, gap: 0.08, flameSize: 0.2 * (1 + 0.16 * jump), lean: 30 * jump });
  if (mark > 0) {
    const [mx, my, mw] = MARK;
    lineOf(ctx, [[mx, my], [mx + mw * mark, my]], [[46, P.g2, 0.3], [17, '#b8741c'], [11, P.g2], [4, P.g0]]);
    form(ctx, [[mx + mw * mark - 8, my], [mx + mw * mark + 30, my - 24], [mx + mw * mark + 30, my + 24]], P.g2);
  }
  hits.forEach((at, i) => rollingTablet(ctx, lin(at - 1.1, at, t) + 0.6 * lin(at + 5, at + 6, t), i));
  if (runner > 0) { // runs on the spot, full of strength
    const ph = t * 1.5;
    const bounce = 16 * Math.abs(Math.sin(ph * 2 * Math.PI));
    faded(ctx, runner, (c) => {
      form(c, (q) => q.ellipse(262, 1022, 130 - bounce * 2, 15, 0, 0, 7), 'rgba(50,20,70,.35)');
      personS(c, 262, 1018 - bounce, 430, { t, look: RUNNER, hair: 'short', ph, amp: 1.25, bow: 0.16, l: 0.15, r: 1, shade: 0.55, wind: 0.2 });
    });
  }
  if (named > 0) plaque(ctx, 880, 806, 'ALEX ZHAVORONKOV · INSILICO MEDICINE', 'ORIGINAL AUDIO · BIOCENTURY 2026', { size: 27, come: named });
}
