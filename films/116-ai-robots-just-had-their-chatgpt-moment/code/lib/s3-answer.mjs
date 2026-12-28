// 3.30 to 3.35: a strange drawer, an album full of kitchens, and no stranger any more. Then the pan with its dial, the grains that lie still, and the question on which the evenings and the paycheck hang.
import { art, clamp, form, H, halo, kf, limb, lin, mix, orb, osc, P, personS, prng, q4, ring, s2, scaled, sh, spline, trace, type, W } from '../../../../bausatz/index.mjs';
import { nightView } from './hook-home.mjs';
import { handShade, through } from './hook-parts.mjs';
import { flame } from './hook-stove.mjs';
import { calm } from './s1.mjs';
import { flight } from './s6-fly.mjs';
import { backdrop, pool, settled, TAR, veil } from './s3.mjs';
import { cup } from './kitchen.mjs';
import { blendTop, BOX, capsule, CAST, drawer, eveningSlice, FRONT, grainsAt, handT, kernel, lunchbox, matter, oval, panCut, part, plank, put, SHELL, skillet } from './signs.mjs';

const DUSKY = [[0, '#171240'], [0.35, '#4a3478'], [0.7, '#a06c94'], [1, '#ffd2a2']];
const GILT = matter('#e0a63c', '#ffe9a0', '#8a5528', '#fffbe2');

// ── 3.30, 3.31: the album ──
const [DX, DY, DW] = [520, 560, 800];
const BOOK = [1405, 470];
const PAPER = matter('#e9dcc8', '#fffaf0', '#9a86b8', '#ffffff');
const COVER = matter('#7a3f72', '#e8a0a0', '#33204f', '#ffe0c8');
const TONES = [['#7f86d0', '#c9d2ff', '#e2a04e'], ['#d98a63', '#ffd9a8', '#5a6cc0'], ['#4c8a94', '#bfeee0', '#e9c06a'], ['#8a5a94', '#e9b8d8', '#7fc6d8'], ['#e2b45e', '#fff0b8', '#7a4a88'], ['#5c6cb4', '#cfe0ff', '#e58a72']];
/** One picture of a kitchen, 140 × 104 */
const kitchenPhoto = (k) => art(`photo of a kitchen ${k}`, 148, 112, (c) => {
  const [wall, light, spot] = TONES[k % 6];
  form(c, plank(0, 0, 148, 112, 3), '#fffaf0');
  form(c, plank(7, 7, 134, 84), wall, sh(140, 90, 20, 0, light, 0.8));
  form(c, plank(7, 62, 134, 29), '#33285f');
  if (k % 3 === 0) form(c, plank(18, 18, 40, 28), '#fff3c8');
  if (k % 3 === 1) { form(c, plank(92, 14, 40, 78), light); form(c, plank(97, 40, 3, 14), '#33285f'); }
  if (k % 3 === 2) { form(c, [[60, 20], [92, 20], [104, 40], [48, 40]], spot); form(c, plank(72, 7, 8, 14), spot); }
  form(c, plank(7, 60, 134, 5), light);
  form(c, plank(20 + (k * 23) % 60, 50, 26, 10, 3), spot);
  form(c, oval([110 - (k * 17) % 40, 55], 8, 5), '#fffaf0');
  for (let i = 0; i < 3; i++) form(c, plank(14 + i * 43, 70, 36, 9, 1), '#5a4a94');
}, 2);
const SLOTS = Array.from({ length: 12 }, (_, i) => [[-250, -92, 92, 250][i % 4], [-104, 24, 152][Math.floor(i / 4)]]);
const LEAF = 5; // turning a page takes as long as five pictures
/** When the pictures land (the first was there from the start), and when a page begins and ends its way over */
const moments = (s) => {
  const [from, till] = [s.w('enough') - 0.35, grabs(s) - 0.25];
  const when = (step) => mix(from, till, step / (34 + 2 * LEAF));
  return {
    list: Array.from({ length: 35 }, (_, i) => when(i + (i >= 11 ? LEAF : 0) + (i >= 23 ? LEAF : 0))),
    leaves: [10.3, 22.3 + LEAF].map((step) => [when(step), when(step + 3.8)]),
  };
};
/** The album lies open: 12 places a spread, three spreads. The first picture was there from the start */
function album(c, t, s) {
  const [x, y] = BOOK;
  const lamp = [-500, -900];
  scaled(c, x, y, 1, (q) => {
    veil(q, plank(-392, -262, 816, 560, 18), '#0f0b30', 0.5);
    part(q, plank(-400, -280, 800, 560, 16), COVER, lamp, { edge: 0.02 });
    const { list, leaves } = moments(s);
    const spread = leaves.reduce((sum, [from, till]) => sum + s2(lin(from, till, t)), 0);
    const old = Math.min(2, Math.floor(spread + 1e-6));
    const turning = spread - old;
    const picture = (nth) => {
      const [px, py] = SLOTS[nth % 12];
      const when = nth === 0 ? -1e6 : list[nth - 1];
      const come = lin(when - 0.12, when, t);
      q.save();
      q.setLineDash([9, 8]);
      q.lineWidth = 2.4;
      q.strokeStyle = '#a58fc4';
      q.strokeRect(px - 68, py - 50, 136, 100);
      q.restore();
      if (come <= 0) return;
      const size = mix(1.7, 1, s2(come));
      q.save();
      q.globalAlpha *= clamp(come * 2.5);
      q.translate(px + 60 * (1 - come), py - 60 * (1 - come));
      q.rotate(0.05 * Math.sin(nth * 2.3));
      veil(q, plank(-74 * size + 4, -56 * size + 7, 148 * size, 112 * size, 3), '#33204f', 0.4);
      q.drawImage(kitchenPhoto(nth), -74 * size, -56 * size, 148 * size, 112 * size);
      q.restore();
    };
    /** One side of a spread with everything on it: side −1 = left, 1 = right */
    const page = (side, k) => {
      part(q, side < 0 ? plank(-380, -262, 378, 524, 6) : plank(2, -262, 378, 524, 6), PAPER, lamp, { edge: 0.01, wrap: 0.5, dark: 0.25 });
      form(q, side < 0 ? plank(-26, -262, 26, 524) : plank(0, -262, 26, 524), null, sh(0, 0, side * 26, 0, '#9a86b8', 0.5));
      if (side < 0) {
        type(q, 'KITCHENS', -192, -188, { size: 70, align: 'center', color: '#5a2f66' });
        form(q, plank(-330, -166, 276, 4), '#c9a0b8');
      }
      for (let i = 0; i < 12; i++) if ((i % 4 > 1) === side > 0) picture(12 * k + i);
    };
    page(-1, old);
    page(1, turning > 0 ? old + 1 : old);
    if (turning > 0) { // the leaf on its way over: in front the old right side, on its back the next left one
      const wide = Math.cos(Math.PI * turning);
      if (Math.abs(wide) > 0.02) {
        q.save();
        q.transform(Math.abs(wide), (-Math.sign(wide) * 70 * Math.sin(Math.PI * turning)) / 378, 0, 1, 0, 0);
        page(Math.sign(wide), wide > 0 ? old : old + 1);
        q.restore();
      }
    }
  }, 0.035);
}
const HOLDS = [1490, 912, 1.9, -1.5]; // the hand that holds the album: x, y, size, angle
/** The other hand of the robot. thumb = only what lies on top of the page */
function holdingHand(c, lamp, thumb) {
  const [x, y, size, angle] = HOLDS;
  c.save();
  if (thumb) {
    c.beginPath();
    trace(c, put(capsule([34, -40], [104, -84], 24), [x, y], angle, size));
    c.clip();
  }
  handT(c, x, y, size, { who: SHELL.day, pose: 'rest', angle, lamp, arm: 900, armR: [33, 60] });
  c.restore();
}
const grabs = (s) => s.w('stops') - 0.02;
export function strangeDrawer(ctx, t, s) {
  const lamp = [1500, -400];
  const grab = grabs(s);
  through(ctx, { s: 1 + 0.03 * lin(s.a, s.b, t), x: 960, y: 540 }, (c) => {
    backdrop(c, 'strange kitchen', (x, y) => 0.06 + 0.62 * pool(1500, 160, 900, 0.8)(x, y), DUSKY);
    // the front of a kitchen that nobody here knows
    const FRONTS = matter('#6a4f8e', '#e3a884', '#2c2560', '#ffe0b0');
    part(c, plank(-120, 300, 1180, 40, 4), matter('#c98a78', '#ffe2b4', '#4b3570', '#fff3d6'), lamp, { edge: 0.12 });
    form(c, plank(-120, 340, 1160, 900), '#33285f', sh(1040, 400, 200, 700, '#7a5a94', 0.5));
    for (const [px, py, w, h] of [[-90, 770, 540, 360], [480, 770, 540, 360]]) part(c, plank(px, py, w, h, 8), FRONTS, lamp, { edge: 0.02, wrap: 0.3 });
    for (const px of [400, 510]) part(c, plank(px, 800, 18, 90, 9), GILT, lamp, { edge: 0.2 });
    form(c, plank(1040, 340, 14, 900), '#171240');
    for (const [px, h, w] of [[90, 110, 70], [180, 80, 86]]) part(c, plank(px, 300 - h, w, h, 10), FRONTS, lamp, { edge: 0.08 });
    const sway = 5 * Math.sin(t * 1.3);
    c.save();
    c.translate(0, sway);
    holdingHand(c, lamp, false);
    album(c, t, s);
    holdingHand(c, lamp, true);
    c.restore();
    // it stays shut until he knows it
    const out = s2(lin(grab + 0.18, grab + 0.5, t)) + 0.05 * ring(t - grab - 0.5, 4, 7);
    const shy = 0.012 * ring(t - s.w('needs') + 0.05, 6, 8);
    drawer(c, DX, DY, DW, { out, skew: shy, chip: false, light: FRONT.dusk, lamp, inside: (q) => skillet(q, 6, 9, 56, { lid: [0, 0, 0], lamp: [40, -60] }) });
    // his hand: near, away again, near, away. And then without a thought
    const near = kf(t, [[s.a + 0.1, 0], [s.w('robot') + 0.05, 0.8, s2], [s.w('robot') + 0.3, 0.8], [s.w('needs') - 0.05, 0.4, s2], [s.w('examples') - 0.05, 0.93, s2], [s.w('examples') + 0.25, 0.93], [s.w('examples') + 0.7, 0.3, s2], [grab - 0.3, 0.32], [grab, 1, q4]]);
    const away = s2(lin(grab + 0.62, grab + 1.05, t));
    const closes = t < grab - 0.2 ? 0.25 * Math.sin(t * 7) * lin(0.5, 0.9, near) : lin(grab - 0.12, grab + 0.05, t) * (1 - away);
    const [hx, hy] = [mix(190, DX - 100, near) - 260 * away, mix(1180, DY + 178, near) + 230 * out + 200 * away + osc(t, 6, 2, 3) * (1 - lin(grab - 0.3, grab, t))];
    const pose = closes > 0 ? blendTop('open', 'hook', clamp(closes)) : 'open';
    const angle = -1.12;
    handShade(c, hx + 40, hy + 40, 1.75, { pose: 'open', angle, arm: 900, armR: [33, 60], alpha: 0.4 });
    handT(c, hx, hy, 1.75, { who: SHELL.day, pose, angle, lamp, arm: 900, armR: [33, 60] });
  });
}

// ── 3.32: the dial ──
const PAN = [960, 884, 570];
const HUB = [960, 800];
const STOVE = 938; // where the top of the stove is
const SECTORS = [['NOTHING', '#26306e', '#5a6cc0', '#dfe4ff'], ['NOTHING', '#3a2f7e', '#7f6ac8', '#dfe4ff'], ['EVERYWHERE', '#c98b2e', '#ffe59a', '#3a1f2c']];
const needle = (t, s) => kf(t, [ // in degrees, −90 = straight up
  [s.a - 0.3, -178], [s.w('where') + 0.1, -172], [s.w('where') + 0.75, -62, s2], [s.w('robots') - 0.35, -128, s2], [s.w('robots') + 0.35, -84, s2], [s.w('ChatGPT') - 0.1, -112, s2], [s.w('ChatGPT') + 0.5, -52, s2], [s.w('path') - 0.1, -74, s2], [s.w('path') + 0.4, -66, s2],
]) + 1.6 * Math.sin(t * 13) + 1.1 * Math.sin(t * 21);
const grainsNow = (t) => grainsAt(26, (grain, i) => ({ angle: grain.angle + 0.02 * Math.sin(t * 9 + i) }));
/** A tiled wall at night, 200 px larger than the frame on every side. light and stops as in backdrop() */
const tiles = (key, light, stops) => art(`tiles ${key}`, W + 400, H + 400, (c) => {
  c.translate(200, 200);
  backdrop(c, `tiles ${key}`, light, stops);
  c.globalAlpha *= 0.5;
  for (let row = 0; row < 11; row++) {
    const y = -200 + row * 132 - 2;
    form(c, plank(-200, y, W + 400, 3), '#0b0a2e');
    for (let x = -200 + (row % 2) * 132; x < W + 200; x += 264) form(c, plank(x, y, 3, 132), '#0b0a2e');
  }
});
const HOB = matter('#2b2a6a', '#c98a8a', '#0f0d38', '#ffd9a0');
export function dial(ctx, t, s) {
  const lamp = [960, 1300];
  through(ctx, { s: 1 + 0.035 * lin(s.a, s.b, t), x: 960, y: 640 }, (c) => {
    c.drawImage(tiles('stove', (x, y) => 0.12 + 0.6 * pool(960, 940, 900, 0.8)(x, y), [[0, '#0b0a2e'], [0.35, '#2f2570'], [0.7, '#8a5684'], [1, '#ffc27a']]), -200, -200);
    const ringOf = (from, till, inner, outer) => [...Array.from({ length: 31 }, (_, i) => { const a = (mix(from, till, i / 30) * Math.PI) / 180; return [HUB[0] + outer * Math.cos(a), HUB[1] + outer * Math.sin(a)]; }), ...Array.from({ length: 31 }, (_, i) => { const a = (mix(till, from, i / 30) * Math.PI) / 180; return [HUB[0] + inner * Math.cos(a), HUB[1] + inner * Math.sin(a)]; })];
    part(c, ringOf(-184, 4, 0, 736), TAR, [700, -900], { edge: 0.02 });
    SECTORS.forEach(([word, ground, light, ink], i) => {
      const [from, till] = [-180 + i * 60 + 0.7, -120 + i * 60 - 0.7];
      form(c, ringOf(from, till, 380, 712), ground, sh(HUB[0] + 300, 0, HUB[0] - 500, 200, light, 0.55), orb(HUB[0], HUB[1], 560, light, 0.35));
      const middle = [-145, -90, -35][i] * (Math.PI / 180); // a little up from the handle of the pan
      c.save();
      c.translate(HUB[0] + 590 * Math.cos(middle), HUB[1] + 590 * Math.sin(middle));
      c.rotate(middle + Math.PI / 2);
      type(c, word, 0, 26, { size: i === 2 ? 76 : 84, align: 'center', color: ink });
      c.restore();
    });
    for (let k = 0; k <= 36; k++) {
      const a = ((-180 + k * 5) * Math.PI) / 180;
      const long = k % 6 === 0 ? 46 : 22;
      form(c, capsule([HUB[0] + 700 * Math.cos(a), HUB[1] + 700 * Math.sin(a)], [HUB[0] + (700 - long) * Math.cos(a), HUB[1] + (700 - long) * Math.sin(a)], k % 6 === 0 ? 4 : 2.4), '#fff0d2');
    }
    const a = (needle(t, s) * Math.PI) / 180;
    const line = (dx, dy, colour) => form(c, put([[-90, -13], [660, -2.4], [672, 0], [660, 2.4], [-90, 13]], [HUB[0] + dx, HUB[1] + dy], a), colour);
    line(14, 18, '#0b0a2e');
    line(0, 0, '#fff0d2');
    // your stove: the burner, and you on the edge of it
    flame(c, 960, STOVE - 4, 430, 62, t, { count: 11, lean: 0.35 });
    panCut(c, ...PAN, { grains: grainsNow(t), hot: 0.55, lamp: [960, 1300], t });
    for (const dx of [-250, 250]) part(c, plank(960 + dx - 11, PAN[1] + 2, 22, STOVE - PAN[1], 3), TAR, [960, 900], { edge: 0.2 });
    part(c, plank(660, PAN[1] + 14, 600, 11, 4), TAR, [960, 1000], { edge: 0.3 });
    part(c, plank(-220, STOVE, W + 440, 26, 4), HOB, [960, 700], { edge: 0.14 });
    form(c, plank(-220, STOVE + 26, W + 440, 400), '#17154a', orb(960, STOVE + 30, 760, '#a05a78', 0.8, 0.4), sh(0, STOVE + 26, 0, STOVE + 60, '#0b0a2e', 0.7));
    for (const px of [420, 690, 960, 1230, 1500]) {
      part(c, oval([px, STOVE + 104], 46), HOB, [960, 700], { edge: 0.06 });
      form(c, put(capsule([0, -8], [0, -34], 4), [px, STOVE + 104], px === 960 ? 0.9 : 0), px === 960 ? '#ffe59a' : '#8a86d0');
    }
    form(c, [[1766, STOVE + 2], [1800, STOVE + 2], [1960, STOVE + 22], [1880, STOVE + 22]], null, sh(1780, 0, 1940, 0, '#0b0a2e', 0.7));
    personS(c, 1782, STOVE + 6, 178, { ...CAST.you, t, flip: true, nod: 0.55, l: 0.3, r: 1 });
  });
}

// ── 3.33, 3.34: the grains ──
const IRONED = matter('#1b2050', '#7a5a7c', '#090c2a', '#ffcf7a');
const GRAINS = [[-40, 640, 380, -0.5], [330, 700, 400, 1.9], [735, 640, 392, 2.9], [1130, 600, 440, 0.12], [1560, 690, 400, -1.7], [1935, 640, 390, 0.8]]; // x, y, w, angle
const BEHIND = [[140, 420, 330, 2.3], [540, 380, 320, 0.7], [930, 372, 330, -2.2], [1370, 392, 330, 1.2], [1760, 400, 330, -0.9]];
const ONE = 3; // the grain that begins
const TWITCH = (s) => s.r('3.34') - 0.42; // the first sign, on the second "nothing": everything lies still, and one grain does not
const twitches = (t, s) => ring(t - TWITCH(s), 4, 6);
function wakes(t, s) {
  const sign = s2(lin(TWITCH(s) - 0.05, TWITCH(s) + 0.1, t)) * (1 - s2(lin(TWITCH(s) + 0.25, TWITCH(s) + 0.7, t)));
  return {
    heat: Math.max(0.3 * sign, s2(lin(s.w('closer') + 0.1, s.w('everywhere') + 0.35, t))),
    turn: 0.5 * s2(lin(s.w('everywhere') - 0.15, s.w('looks') + 0.35, t)) + 0.05 * Math.sin(t * 31) * s2(lin(s.w('looks') - 0.5, s.w('looks'), t)) + 0.22 * twitches(t, s),
  };
}
const grainView = (t, s) => ({ s: 1.0 + 0.14 * lin(s.a - 0.6, s.b + 0.6, t), x: mix(960, 1050, lin(s.a - 0.6, s.b + 0.6, t)), y: 540 });
export function still(ctx, t, s, { one = true } = {}) {
  const { heat, turn } = wakes(t, s);
  const lamp = [960, 1500];
  const hot = s2(lin(s.r('3.34') - 0.1, s.w('everywhere') + 0.2, t));
  through(ctx, grainView(t, s), (c) => {
    backdrop(c, 'pan floor', (x, y) => 0.05 + 0.5 * clamp((y - 200) / 900) + 0.24 * pool(1130, 900, 700, 0.5)(x, y), [[0, '#070820'], [0.4, '#231b52'], [0.75, '#7a4464'], [1, '#f0a050']]);
    BEHIND.forEach(([x, y, w, angle]) => kernel(c, x, y, w, { angle, lamp }));
    veil(c, plank(-300, -300, 2600, 1100), '#120e3a', 0.5);
    if (heat > 0) halo(c, 1130, 660, 620, P.g2, 0.6 * heat);
    // the film of oil, and the beads that begin to rise in it
    form(c, plank(-300, 838, 2600, 60), '#c98b2e', sh(0, 838, 0, 880, '#ffe59a', 0.6));
    GRAINS.forEach(([x, y, w, angle], i) => {
      if (i !== ONE) kernel(c, x, y, w, { angle, lamp, heat: 0.18 * heat });
    });
    form(c, plank(-300, 868, 2600, 60), '#d99a3a', sh(0, 860, 0, 905, '#fff0a8', 0.7));
    const random = prng(334);
    for (let i = 0; i < 46; i++) {
      const [bx, born, r] = [random() * 2100 - 100, random(), 7 + 17 * random() ** 2];
      const near = Math.exp(-(((bx - 1130) / 520) ** 2));
      const p = (t * (0.7 + 0.8 * born) + born * 7) % 1;
      const size = r * hot * (0.4 + 0.9 * near) * Math.sin(Math.PI * Math.min(1, p * 1.12));
      if (size < 1) continue;
      const by = 872 - 46 * p * near;
      form(c, oval([bx, by], size), '#ffe08a', orb(bx - size * 0.3, by - size * 0.35, size * 0.8, '#ffffff', 0.9));
    }
    // three beads come up beside the one that twitched
    [[964, 0, 19], [1296, 0.12, 15], [938, 0.22, 12]].forEach(([bx, late, r]) => {
      const p = lin(0, 0.6, t - TWITCH(s) - late);
      if (p <= 0 || p >= 1) return;
      const [by, size] = [874 - 74 * p, r * s2(Math.min(1, 5 * p)) * (1 - lin(0.85, 1, p))];
      form(c, oval([bx + 5 * Math.sin(p * 9), by], size), '#ffe08a', orb(bx - size * 0.3, by - size * 0.35, size * 0.8, '#ffffff', 0.9));
    });
    part(c, plank(-300, 902, 2600, 400), IRONED, lamp, { edge: 0.02 });
  });
  if (one) theOne(ctx, grainOnScreen(t, s), GRAINS[ONE][3] + turn, 0.95 * heat, 0);
}
/** The grain that begins, on the screen. share 0 = in the pan, 1 = as the dot of the question mark */
function theOne(ctx, [x, y, r], angle, heat, share) {
  if (share > 0) halo(ctx, x, y, r * 2.6, P.g2, 0.5 * share);
  kernel(ctx, x, y, r / 0.62, { angle, lamp: [x - mix(0.7, 9, share) * r, y + mix(3.3, -12.5, share) * r], heat });
}
const grainOnScreen = (t, s) => {
  const [x, y, w] = GRAINS[ONE];
  const view = grainView(t, s);
  return [W / 2 + (x - view.x) * view.s, H / 2 + (y - view.y) * view.s, 0.62 * w * view.s];
};
/** 3.32 to 3.33: into the pan, to one of its grains */
const intoThePan = (next) => ({
  k: 'fn', lead: 0.45, dur: 1.2,
  fn(ctx, u, before, after, t) {
    flight(ctx, u, before, after, { a: [990, 730, 24], b: grainOnScreen(t, next.s), m: [1000, 640, 250], edge: (r) => oval([0, 0], 1.05 * r, 1.2 * r, 0, 80) });
  },
});

// ── 3.35: the question ──
const DOT = [960, 806, 56];
const CURVE = spline([[712, 322], [722, 220], [804, 128], [960, 98], [1118, 132], [1206, 236], [1184, 344], [1090, 440], [1000, 520], [962, 604], [960, 684]], 12);
const HOOKED = [[715, 322], [1200, 250]];
const NIGHT = '#0a0d38';
/** Your kitchen at night: the wall and the window that 4.01 shows again, a beam under the ceiling, the floor */
const homeAtNight = () => art('question home', W, H, (c) => {
  c.drawImage(tiles('home', (x, y) => 0.14 + 0.42 * pool(330, 260, 900, 0.9)(x, y) + 0.3 * pool(960, 820, 700, 0.6)(x, y), [[0, '#0d0f42'], [0.35, '#26348c'], [0.7, '#5a5cb4'], [1, '#ffcf9a']]), -200, -200);
  const wood = matter('#2a3a92', '#a9b8ff', '#0f1650', '#fff0d2');
  part(c, plank(54, 74, 368, 368), wood, [-400, -400], { edge: 0.04 });
  nightView(c, 70, 90, 336, 336, { moon: [0.56, 0.42, 0.19] });
  form(c, plank(230, 84, 14, 346), '#141c62');
  form(c, plank(64, 250, 346, 12), '#141c62');
  part(c, plank(38, 436, 400, 24, 4), wood, [-400, -400], { edge: 0.2 });
  part(c, plank(-20, -10, W + 40, 40), matter('#4a3a7e', '#b98a9a', '#1a1448', '#ffe0b0'), [960, 900], { edge: 0.1 });
  form(c, plank(-20, 962, W + 40, 200), '#1d2468', sh(0, 1090, 0, 950, '#0a0d38', 0.8));
  form(c, plank(-20, 950, W + 40, 14), '#141c62');
  form(c, [[1540, 1022], [1640, 1022], [1900, 1066], [1800, 1078]], null, sh(1580, 0, 1880, 0, '#070a2c', 0.8));
});
const tableTop = () => art('question table', W, H, (c) => {
  const wood = matter('#6a4a8a', '#ffd0a0', '#241a58', '#fff0c8');
  for (const x of [420, 1330]) part(c, plank(x, 900, 34, 260), wood, [960, 700], { edge: 0.1 });
  part(c, plank(350, 884, 1080, 30, 5), wood, [960, 700], { edge: 0.12, wrap: 0.5 });
  cup(c, 520, 884, 84, { lamp: [960, 700], coffee: 0 });
});
export function theQuestion(ctx, t, s, { dot = true } = {}) {
  const lamp = [420, -600];
  const [first, second] = [s.w('evenings') + 0.12, s.w('paycheck') + 0.02];
  const lean = -0.03 * s2(lin(first, first + 0.25, t)) + 0.03 * s2(lin(second, second + 0.3, t)) + 0.05 * ring(t - first, 0.9, 1.3) - 0.06 * ring(t - second, 0.6, 0.9);
  const grown = q4(lin(s.r('3.35') - 0.35, s.r('3.35') + 0.35, t));
  ctx.drawImage(homeAtNight(), 0, 0);
  const line = CURVE.slice(Math.floor((1 - grown) * (CURVE.length - 3)));
  /** Runs draw() where something hangs: it comes up from below, is hung on and swings */
  const hung = (c, when, [x, y], draw) => {
    const come = lin(when - 0.42, when, t);
    if (come <= 0) return;
    c.save();
    c.translate(x, y + 640 * (1 - s2(come)) + 16 * ring(t - when, 2.6, 5));
    c.rotate(0.2 * ring(t - when, 0.75, 0.6) - lean);
    draw(c);
    c.restore();
  };
  const swinging = (draw, [dx, dy] = [0, 0]) => {
    ctx.save();
    ctx.translate(960 + dx, -200 + dy);
    ctx.rotate(lean);
    ctx.translate(-960, 200);
    draw(ctx);
    ctx.restore();
  };
  // the moon throws all of it onto the wall
  swinging((c) => {
    c.globalAlpha *= 0.42;
    form(c, limb(line, [30, 47, 40, 50, 34], 90), NIGHT);
    hung(c, first, HOOKED[0], (q) => form(q, [[172, 284], [-166, 214], [-166, 340], [-96, 520]], NIGHT));
    hung(c, second, HOOKED[1], (q) => form(q, plank(-150, 262, 300, 272, 30), NIGHT));
  }, [118, 34]);
  // you, small, at your own table
  personS(ctx, 1590, 1024, 440, { ...CAST.you, t, flip: true, nod: 1, l: 0.35, r: 1, shade: 0.5 });
  ctx.drawImage(tableTop(), 0, 0);
  halo(ctx, DOT[0], 884, 520, P.g2, 0.34, { flat: 0.16 });
  swinging((c) => {
    const chain = -300 * (1 - grown);
    for (const y of [-40, 2, 44]) {
      c.strokeStyle = y === 2 ? GILT.dark : GILT.ground;
      c.lineWidth = 9;
      c.beginPath();
      c.ellipse(960, y + chain, y === 2 ? 5 : 15, 27, 0, 0, 2 * Math.PI);
      c.stroke();
    }
    part(c, limb(line, [30, 47, 40, 50, 34], 120), GILT, lamp, { edge: 0.07, wrap: 0.36, deep: 60 });
    part(c, limb(line.map(([x, y]) => [x - 9, y - 11]), [11, 18, 14, 19, 12], 120), matter('#ffe59a', '#fffbe2', '#e0a63c', '#ffffff'), lamp, { edge: 0 }); // the shine along the metal
    const rope = (q, long) => {
      form(q, plank(-3, 0, 6, long), '#fff0d2');
      form(q, oval([0, 0], 17), '#fff0d2');
      form(q, oval([0, 0], 10), '#2a2168');
    };
    hung(c, first, HOOKED[0], (q) => {
      rope(q, 176);
      eveningSlice(q, 172, 284, 350, { angle: -0.6545, lamp: [-900, -900], thick: 3 });
    });
    hung(c, second, HOOKED[1], (q) => {
      rope(q, 250);
      lunchbox(q, 0, 538, 300, { light: BOX.yours, lamp: [-900, -900], shadow: 0, tag: null });
    });
  });
  if (dot) theOne(ctx, DOT, 0, 0.5, 1);
}
const grainToDot = (next) => ({
  k: 'fn', lead: 0.4, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    const { turn, heat } = wakes(t, s);
    flight(ctx, u, (c) => still(c, t, s, { one: false }), (c) => theQuestion(c, t, next.s, { dot: false }), {
      a: grainOnScreen(t, s), b: DOT, m: [1000, 600, 300],
      carrier: (c, spot, v) => theOne(c, spot, (GRAINS[ONE][3] + turn) * (1 - s2(v)), mix(0.95 * heat, 0.5, v), v),
    });
    void before; void after;
  },
});
const drawerToPan = (next) => ({
  k: 'fn', lead: 0.4, dur: 1.1,
  fn(ctx, u, before, after) {
    flight(ctx, u, before, after, { a: [568, 654, 236], b: [PAN[0], PAN[1] - 130, 330], m: [860, 640, 520], edge: (r) => plank(-1.1 * r, -0.62 * r, 2.2 * r, 1.2 * r, 0.3 * r) });
    void next;
  },
});

export const answerShots = [
  { id: '3.30', draw: strangeDrawer, out: settled('drawer', strangeDrawer, calm(drawerToPan, 1)),fast: (s) => [[s.w('enough') - 0.4, grabs(s) + 0.6]] },
  { id: '3.32', draw: dial, out: calm(intoThePan) },
  { id: '3.33', draw: still, out: calm(grainToDot) },
  { id: '3.35', draw: theQuestion },
];
