// Station D, 5.14 to 5.19: the yellow coat opens, behind it stands a nave of ribs, and in it hangs the thymus: a small golden double leaf that shrinks, turns to tallow and crumbles into snow.
import { art, clamp, form, H, halo, mix, mixHex, s2, scaled, W } from '../../../../bausatz/index.mjs';
import { stopSign } from './road.mjs';
import { body, fade, rim, you } from './signs.mjs';
import { chance, faded, laySky, lineOf, sky, smooth, TAU } from './d_kit.mjs';
import { wheel } from './d_skin.mjs';

// ── the coat ──
const HALF = [[960, -160, 1], [972, 300], [958, 700], [966, 1240, 1], [2100, 1240, 1], [2100, -160, 1]];
const cloth = (side) => art(`d coat ${side}`, 1400, H + 340, (c) => {
  c.translate(side > 0 ? -820 : 480, 160);
  if (side < 0) { c.translate(1920, 0); c.scale(-1, 1); }
  const outline = smooth(HALF);
  body(c, outline, '#e5a21f', fade(side > 0 ? 960 : 2000, 100, side > 0 ? 1500 : 1000, 700, '#ffe08a', 0.9), fade(side > 0 ? 2050 : 900, 1200, side > 0 ? 1300 : 1500, 300, '#a45a1c', 0.8));
  for (const [x, sway, tone] of [[1180, 26, '#b9701c'], [1420, -34, '#ffe9a6'], [1640, 40, '#a45a1c'], [1860, -20, '#ffdf8e']]) body(c, smooth([[x, -160, 1], [x + sway, 300], [x - sway, 760], [x + 10, 1240, 1], [x + 62, 1240, 1], [x + 40 - sway, 720], [x + 46 + sway, 260], [x + 40, -160, 1]]), null, fade(x, 0, x + 60, 0, tone, 0.7));
  body(c, smooth([[960, -160, 1], [972, 300], [958, 700], [966, 1240, 1], [1096, 1240, 1], [1088, 700], [1102, 300], [1090, -160, 1]]), '#f0b22e', fade(960, 0, 1060, 0, '#fff0b0', 0.85), rim(smooth(HALF), '#fff6cc', 12, 0.9));
  c.setLineDash([16, 12]);
  lineOf(c, [[1104, -160], [1116, 300], [1102, 700], [1110, 1240]], [[4, '#8a4a1c', 0.7]], { curved: true });
});
export const BUTTONS = [[1026, 90], [1030, 420], [1022, 760], [1030, 1090]];
export const BUTTON_R = 74;
/** A big button of horn, spin = it turns */
export function button(c, x, y, r, spin = 0) {
  form(c, (q) => q.arc(x + r * 0.12, y + r * 0.2, r * 1.02, 0, 7), 'rgba(110,50,20,.5)');
  const disc = (q) => q.arc(x, y, r, 0, 7);
  body(c, disc, '#7a3f2c', fade(x - r, y - r, x + r * 0.1, y + r * 0.1, '#ffcf96', 0.9), fade(x + r, y + r, x, y, '#3a1c3c', 0.8), rim(disc, '#ffe3b4', r * 0.1, 0.9));
  body(c, (q) => q.arc(x, y, r * 0.7, 0, 7), '#8f4c34', fade(x + r * 0.6, y + r * 0.6, x - r * 0.2, y - r * 0.2, '#e8a070', 0.7));
  for (let i = 0; i < 4; i++) { const a = spin + (i / 4) * TAU + 0.78; form(c, (q) => q.arc(x + r * 0.28 * Math.cos(a), y + r * 0.28 * Math.sin(a), r * 0.11, 0, 7), '#2a1230'); }
}
/** Half the width of the gap at height y when the coat is open 0..1 */
const gapAt = (open, y) => 900 * open * (0.35 + 0.65 * Math.sin(Math.PI * clamp((y + 260) / 1500)) ** 0.8);
/** open 0..1 · undone(i) 0..1 = button i has come out of its hole · apart = px each half still is away on its way in · alone = true without the second button, somebody else brings it */
export function giantCoat(ctx, t, { open, undone, inside, apart = 0, alone = false }) {
  inside(ctx);
  const k = 1 - 0.34 * open;
  const steps = 24;
  for (const side of [-1, 1]) { // each half in slanted strips, so that it bends open in the middle
    const picture = cloth(side);
    const left = side > 0 ? 820 : -480;
    for (let i = 0; i < steps; i++) {
      const [y0, y1] = [mix(-160, H + 160, i / steps), mix(-160, H + 160, (i + 1) / steps)];
      const [from, to] = [y0, y1].map((y) => 963 + side * (gapAt(open, y) + apart) + (left - 963) * k);
      ctx.save();
      ctx.transform(1, 0, (to - from) / (y1 - y0), 1, from, y0);
      ctx.drawImage(picture, 0, y0 + 160, 1400, y1 - y0 + 1.5, 0, 0, 1400 * k, y1 - y0 + 1.5);
      ctx.restore();
    }
  }
  BUTTONS.forEach(([x, y], i) => {
    if (alone && i === 1) return;
    const u = undone(i);
    const away = gapAt(open, y) + apart;
    button(ctx, x + away + 26 * u, y + 5 * Math.sin(t * 2 + i), BUTTON_R * (1 + 0.08 * Math.sin(Math.PI * u)), 1.6 * u);
  });
}
/** On its way from the wheel of the child's bike to the first button */
export function wheelToButton(c, x, y, r, share, turn) {
  if (share < 1) faded(c, 1 - s2(clamp(share * 1.4 - 0.4)), (q) => wheel(q, x, y, r, turn));
  faded(c, s2(clamp(share * 1.6 - 0.3)), (q) => button(q, x, y, r, turn));
}

// ── the thymus ──
const LOBE = [[-6, -46, 1], [-26, -58], [-44, -44], [-50, -14], [-46, 20], [-36, 44], [-22, 56, 1], [-12, 34], [-5, 4]];
const lobe = (side) => LOBE.map(([x, y, corner]) => [side * x, y * (side > 0 ? 1.04 : 0.98) + (side > 0 ? -2 : 3), corner]);
/** Outline of one half, −1 left, 1 right, in units of leaf(): the whole leaf is 100 wide */
export const lobePts = (side) => lobe(-side);
const VEINS = [[[-8, -36], [-20, -22], [-26, 6], [-24, 42]], [[-20, -22], [-36, -30]], [[-24, -8], [-42, -4]], [[-26, 8], [-41, 18]], [[-25, 24], [-34, 38]], [[-22, -12], [-10, 0]], [[-25, 14], [-13, 26]]];
/**
 * leaf(ctx, x, y, w, options): the thymus as a double leaf, (x, y) = its middle, w = width.
 * gold 0..1 = how much of it works (the rest is pale tallow), it fills from its veins · ember 0..1 = only its thin rim still glows
 */
export function leaf(ctx, x, y, w, { gold = 1, ember = 0, glow = 1, beat = 0 } = {}) {
  const step = Math.round(clamp(gold) * 20) / 20;
  if (glow > 0) halo(ctx, x, y, w * 1.15, '#ffb84a', glow * (0.2 + 0.7 * gold), { grain: 0.35 });
  const k = (w / 100) * (1 + 0.02 * beat);
  const picture = (kind) => art(`d leaf ${kind}`, 480, 560, (c) => {
    c.translate(240, 280);
    c.scale(4, 4);
    for (const side of [-1, 1]) {
      const path = smooth(lobe(side));
      if (kind === 'gold') body(c, path, '#f0a42c', fade(-46, -56, 10, 10, '#fffbdc', 0.95), fade(46, 56, 0, 10, '#b8571c', 0.85), rim(path, '#fff6cc', 4, 0.9));
      else body(c, path, '#d9d0c6', fade(-46, -56, 10, 10, '#fbf6ec', 0.9), fade(46, 56, 0, 10, '#8f86a4', 0.85), rim(path, '#7f7898', 3, 0.6));
      for (const [px, py, r] of [[-30, -30, 10], [-38, -6, 9], [-26, 2, 9], [-37, 20, 8], [-22, 24, 8], [-16, -22, 8], [-26, 42, 6]]) body(c, (q) => q.arc(side * px, py, r, 0, 7), null, fade(side * px - r, py - r, side * px + r * 0.3, py + r * 0.3, kind === 'gold' ? '#fff3b0' : '#ffffff', 0.6), fade(side * px + r, py + r, side * px, py, kind === 'gold' ? '#c0641c' : '#9a90aa', 0.5));
      for (const line of VEINS) lineOf(c, line.map(([vx, vy]) => [side * vx, vy]), [[2.2, kind === 'gold' ? '#fffbe4' : '#a89eb0', kind === 'gold' ? 0.95 : 0.6]], { curved: line.length > 2 });
    }
  });
  const lay = (c, kind) => c.drawImage(picture(kind), x - 60 * k, y - 70 * k, 120 * k, 140 * k);
  if (step < 1) lay(ctx, 'tallow');
  if (step > 0) {
    ctx.save();
    if (step < 1) { // the gold spreads from the veins
      ctx.beginPath();
      for (const side of [-1, 1]) for (const line of VEINS) for (let i = 0; i < line.length; i++) for (let j = 0; j <= 4; j++) {
        const next = line[Math.min(i + 1, line.length - 1)];
        const [px, py] = [x + side * mix(line[i][0], next[0], j / 4) * k, y + mix(line[i][1], next[1], j / 4) * k];
        const r = 26 * gold ** 1.3 * k;
        ctx.moveTo(px + r, py);
        ctx.arc(px, py, r, 0, 7);
      }
      ctx.clip();
    }
    lay(ctx, 'gold');
    ctx.restore();
  }
  if (ember > 0) scaled(ctx, x, y, k, (c) => { for (const side of [-1, 1]) lineOf(c, lobe(side).concat([lobe(side)[0]]), [[9, '#ff9a34', 0.45 * ember], [3.4, '#ffb93e', ember], [1.4, '#fff6cc', ember]], { curved: true }); });
}

// ── the nave ──
const EYEAT = [960, 470];
const FAR = 9;
/** Pairs of ribs as pointed arches, one behind the other */
const ribs = () => art('d nave', W + 480, H + 270, (c) => {
  c.translate(240, 135);
  const depth = (d) => mix(2.5, 0.2, 1 - (1 - d) ** 1.7);
  c.drawImage(sky('nave', EYEAT[0], EYEAT[1] + 40, 760, [[0, '#120f3c'], [0.35, '#2c2260'], [0.62, '#6a3d74'], [0.85, '#c9795f'], [1, '#ffc878']], { base: 0.05, flat: 0.9 }), -240, -135, W + 480, H + 270);
  for (let i = FAR; i >= 0; i--) {
    const d = i / FAR;
    const k = depth(d);
    const p = ([x, y]) => [EYEAT[0] + x * k, EYEAT[1] + y * k];
    const tone = mixHex('#2a1f58', '#d98a5c', d * 0.72);
    const lit = mixHex('#c98a7c', '#fff0c0', d);
    if (i < FAR) { // the floor between two pairs
      const back = depth((i + 1) / FAR);
      const q = ([x, y]) => [EYEAT[0] + x * back, EYEAT[1] + y * back];
      form(c, [p([-330, 262]), p([330, 262]), q([330, 262]), q([-330, 262])], mixHex('#241a52', '#c9775c', d * 0.8), fade(EYEAT[0], EYEAT[1] + 100, EYEAT[0], EYEAT[1] + 262 * k, '#ffcf8a', 0.35));
    }
    for (const side of [-1, 1]) {
      const wide = 34;
      const outer = [[side * 330, 300], [side * 384, 120], [side * 366, -80], [side * 262, -236], [side * 120, -318], [0, -342]];
      const inner = outer.map(([x, y], n) => [x - side * wide * (n < 3 ? 1 : 0.62), y + (n < 3 ? 0 : wide * 0.95)]);
      body(c, smooth([...outer.map((point) => p(point)).map((point, n) => (n === 0 || n === 5 ? [...point, 1] : point)), ...inner.toReversed().map((point) => p(point)).map((point, n) => (n === 0 || n === 5 ? [...point, 1] : point))]), tone, fade(...p([side * 180, 40]), ...p([side * 390, 10]), lit, 0.8));
    }
    if (i > 0) body(c, (q) => q.roundRect(...p([-22, -352]), 44 * k, 40 * k, 12 * k), tone, fade(...p([0, -300]), ...p([0, -352]), lit, 0.7)); // the spine at the top
  }
});
const softRibs = () => art('d nave soft', W + 480, H + 270, (c) => {
  c.drawImage(ribs(), 0, 0);
  const mask = c.createRadialGradient(0, 0, 0.55, 0, 0, 0.98);
  mask.addColorStop(0, '#000');
  mask.addColorStop(1, 'rgba(0,0,0,0)');
  c.globalCompositeOperation = 'destination-in';
  c.translate(EYEAT[0] + 240, EYEAT[1] + 135);
  c.scale(1200, 610);
  c.fillStyle = mask;
  c.fillRect(-2, -2, 4, 4);
});
/** Where the leaf hangs, its width when you are young */
const LEAFAT = [960, 400, 250];
/**
 * nave(ctx, t, options): size = the leaf's share of its full width · gold, ember as in leaf() · train 0..1 = how thick the stream of cells is · crumble 0..1 = it falls to pieces · snow 0..1 = the storm
 * sign 0..1 = the stop sign has come up · lone = null or [x, y, radius, warm 0..1], the one flake that rises
 */
export function nave(ctx, t, { size = 1, gold = 1, ember = 0, train = 0, crumble = 0, snow = 0, sign = 1, lone = null, young = 0, small = false }) {
  if (small) scaled(ctx, ...EYEAT, 2.6, (c) => c.drawImage(ribs(), -240 - EYEAT[0], -135 - EYEAT[1])); // seen from outside it goes on around the picture
  ctx.drawImage(small ? softRibs() : ribs(), -240, -135);
  halo(ctx, EYEAT[0], EYEAT[1] + 60, 520, '#ffb45a', 0.55 * mix(0.3, 1, gold) * (0.9 + 0.1 * Math.sin(t * 1.7)), { grain: 0.4 });
  if (snow > 0) faded(ctx, 0.55 * snow, (c) => laySky(c, sky('storm', 960, 470, 900, [[0, '#1a2466'], [0.5, '#4a5fae'], [1, '#a9b9e8']], { base: 0.1 })));
  storm(ctx, t, snow, 0);
  const [x, y, w] = LEAFAT;
  // breastbone: the flat bone it hangs behind, and its thread
  const bone = smooth([[x - 58, -160, 1], [x - 66, 20], [x - 38, 90], [x - 30, 170], [x, 214, 1], [x + 30, 170], [x + 38, 90], [x + 66, 20], [x + 58, -160, 1]]);
  body(ctx, bone, '#8f5a72', fade(x, 230, x, -20, '#ffd9a0', 0.8), rim(bone, '#ffe9c0', 7, 0.7));
  lineOf(ctx, [[x, 210], [x, y - w * size * 0.5]], [[4, '#ffd98a', 0.8]]);
  cells(ctx, t, train, y);
  if (crumble < 1) {
    ctx.save();
    if (crumble > 0) { ctx.beginPath(); ctx.rect(x - w, y - w + 0.06 * w + 1.16 * w * Math.min(1, crumble), 2 * w, 2.4 * w); ctx.clip(); }
    leaf(ctx, x, y + 4 * Math.sin(t * 1.3), w * size, { gold, ember, glow: 1 - snow * 0.7, beat: Math.sin(t * 3.2) });
    ctx.restore();
  }
  if (crumble > 0) crumbs(ctx, t, crumble, size);
  if (sign > 0) stopSign(ctx, 1470, 1030 + 700 * (1 - sign), 640, 2, { side: -1, rot: 0.01 * Math.sin(t * 1.3) + 0.05 * snow * Math.sin(t * 4), t });
  you(ctx, 770, 1010, 236, { t, age: mix(60, 30, young), yaw: 2, look: 0.12, nod: 0.6 * (1 - snow), stoop: mix(0.12, 0.4, snow), l: 0.35, r: 1, top: 1, dark: 0.15, wind: snow, arms: snow > 0.5 ? { l: 'down', r: ['down', 'face', s2(clamp(snow * 2 - 1))] } : 'down' });
  storm(ctx, t, snow, 1);
  if (lone) flake(ctx, ...lone, t);
}
/** Pale round cells drift in from the left and leave the leaf glowing */
function cells(ctx, t, amount, y) {
  if (amount <= 0) return;
  const seeds = chance(515, 300);
  for (let i = 0; i < 46; i++) {
    if (seeds[i * 4] > amount) continue;
    const u = (t * 0.2 + seeds[i * 4 + 1]) % 1;
    const wide = (seeds[i * 4 + 2] - 0.5) * 2;
    const x = mix(150, 1790, u);
    const near = Math.exp(-(((u - 0.494) / 0.17) ** 2));
    const py = y + mix(wide * 300, wide * 56, near) + 16 * Math.sin(t * 1.4 + i);
    const r = (15 + 12 * seeds[i * 4 + 3]) * mix(1, 0.7, near);
    const lit = s2(clamp((u - 0.5) / 0.05));
    const alpha = clamp(u * 9) * clamp((1 - u) * 9);
    faded(ctx, alpha, (c) => {
      if (lit > 0) halo(c, x, py, r * 3.4, '#ffc45a', 0.9 * lit, { grain: 0.2 });
      form(c, (q) => q.arc(x, py, r, 0, 7), mixHex('#b9add8', '#ffd87a', Math.round(lit * 8) / 8), fade(x - r, py - r, x + r * 0.4, py + r * 0.4, '#fffdf4', 0.75));
      form(c, (q) => q.arc(x + r * 0.12, py + r * 0.1, r * 0.4, 0, 7), mixHex('#9285c0', '#e08a2c', Math.round(lit * 8) / 8));
    });
  }
}
/** The tallow breaks off in small pieces that fly away as flakes */
function crumbs(ctx, t, amount, size) {
  const seeds = chance(616, 500);
  const [x, y, w] = LEAFAT;
  for (let i = 0; i < 90; i++) {
    const row = seeds[i * 5];
    const since = (amount - row) * 1.6;
    if (since <= 0 || since > 1.5) continue;
    const from = [x + (seeds[i * 5 + 1] - 0.5) * w * size * 0.8, y + (row - 0.5) * w * size];
    const [px, py] = [from[0] - (260 + 700 * seeds[i * 5 + 2]) * since ** 1.5, from[1] + 260 * since * (seeds[i * 5 + 3] - 0.2) + 20 * Math.sin(t * 5 + i)];
    const r = 6 + 13 * seeds[i * 5 + 4];
    faded(ctx, 1.4 - since, (c) => form(c, Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * TAU + t * 2 + i; return [px + r * (0.7 + 0.4 * ((i + k) % 3) / 2) * Math.cos(a), py + r * (0.7 + 0.4 * ((i + k) % 2)) * Math.sin(a)]; }), i % 4 ? '#f4efe8' : '#c9bfd8'));
  }
}
/** Snow that drives from right to left, row 0 behind the leaf, 1 in front of everything */
export function storm(ctx, t, amount, row, { slant = 0.36, speed = 1 } = {}) {
  if (amount <= 0) return;
  const seeds = chance(717 + row, 700);
  const count = Math.round((row ? 120 : 170) * amount);
  for (let i = 0; i < count; i++) {
    const quick = (row ? 900 : 520) * (0.7 + 0.6 * seeds[i * 4 + 2]) * speed;
    const x = W + 100 - ((seeds[i * 4] * (W + 200) + t * quick) % (W + 200));
    const y = (seeds[i * 4 + 1] * (H + 200) + t * quick * slant) % (H + 200) - 100;
    const r = (row ? 5 : 2.6) * (0.6 + seeds[i * 4 + 3]);
    lineOf(ctx, [[x, y], [x + r * 3.4, y - r * 3.4 * slant]], [[r * 1.7, row ? '#ffffff' : '#cfdaf8', row ? 0.9 : 0.75]]);
  }
}
/** One flake as a star of six arms, warm 0..1 = golden */
export function flake(ctx, x, y, r, warm, t) {
  halo(ctx, x, y, r * 4.4, mixHex('#dfe8ff', '#ffc45a', Math.round(warm * 8) / 8), 0.4 + 0.55 * warm, { grain: 0.3 });
  const tone = mixHex('#ffffff', '#ffd35e', Math.round(warm * 8) / 8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + t * 0.5;
    const at = (far, turn) => [x + r * far * Math.cos(a + turn), y + r * far * Math.sin(a + turn)];
    lineOf(ctx, [[x, y], at(1, 0)], [[r * 0.16, tone], [r * 0.05, '#ffffff']]);
    for (const side of [-1, 1]) lineOf(ctx, [at(0.55, 0), at(0.86, side * 0.3)], [[r * 0.11, tone]]);
  }
}
