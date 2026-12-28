// Row 2.47: a recipe card, written by the line, stuck to the door of your bathroom cabinet. Step one, step two. Then the door swings open, and the new shape shines on four jars inside.
import {
  art, blob, circlePts, form, H, halo, limb, lin, memo, mix, osc, plate, q4, ring, s2, scrawl, sh, W, words, xi, xo,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD } from './look.mjs';
import { box, contact, gloom, heard, onQuad, page, placed, put, sides, through, way } from './s2b_parts.mjs';
import { flaskMouth } from './s2b_sill.mjs';

const times = (s) => {
  const w = heard(s, '2.47');
  return { start: s.r('2.47') - 0.45, program: w('program'), recipe: w('recipe'), shape: w('shape'), many: w('many medicines'), share: w('share'), maybe: w('maybe'), yours: w('one of yours'), e: s.r('2.48') };
};
const beats = (m) => ({ snip: m.shape - 0.12, gone: m.shape + 0.1, step2: m.many - 0.25, join: m.many + 0.42, opens: m.share + 0.22 });

// ── the shape: a ring of six, a ring of five, one atom between them that has to go ──
const R = 92;
const HEX = Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * R, Math.sin((i * Math.PI) / 3) * R]);
const PENT = Array.from({ length: 5 }, (_, i) => [-Math.cos((i * 2 * Math.PI) / 5) * R * 0.92, Math.sin((i * 2 * Math.PI) / 5) * R * 0.92]);
const APART = 212; // from the middle of the shape to the middle of a ring while the atom is still there
const JOINED = 117;
/** The shape at 0, 0. gap 0 = joined … 1 = apart, atom = null or { x, y, turn } of the one in the middle, gold 0..1 */
export function molecule(c, { gap = 0, atom = null, gold = 0, ink = 0 } = {}) {
  const far = mix(JOINED, APART, gap);
  const [ball, light, dark, bond] = ink ? ['#2b7f90', '#c9fbf6', '#0f3a4c', '#1d4f60'] : [GOLD.base, GOLD.core, GOLD.deep, GOLD.deep];
  const rod = (a, b) => form(c, limb([a, b], [9, 9], 6), bond);
  const dot = (x, y, r = 27, tone = ball) => form(c, circlePts(x, y, r, 30), tone, sh(x - r, y - r, x + r * 0.3, y + r * 0.2, light, 0.85), sh(x + r, y + r, x, y, dark, 0.7));
  if (gold > 0) halo(c, 0, 0, 330, GOLD.base, 0.55 * gold, { grain: 0.2, flat: 0.7 });
  if (atom) {
    if (atom.held) { rod([-far + R, 0], [atom.x, atom.y]); rod([far - R * 0.92, 0], [atom.x, atom.y]); }
  } else if (gap < 0.02) rod([-far + R, 0], [far - R * 0.92, 0]);
  for (const [points, x] of [[HEX, -far], [PENT, far]]) {
    points.forEach((p, i) => { const q = points[(i + 1) % points.length]; rod([x + p[0], p[1]], [x + q[0], q[1]]); });
    points.forEach((p) => dot(x + p[0], p[1]));
  }
  if (atom) dot(atom.x, atom.y, 33, ink ? '#b0586c' : ball);
}

// ── the card on the mirror ──
const CARD = { x: 190, y: 74, w: 1440, h: 880 };
const paper = () => art('2b recipe card', CARD.w + 80, CARD.h + 80, (c) => {
  c.translate(40, 40);
  form(c, box(16, 24, CARD.w, CARD.h), 'rgba(9,34,44,0.5)');
  form(c, (q) => blob(q, [[0, 0, 1], [CARD.w, 6, 1], [CARD.w - 8, CARD.h * 0.5], [CARD.w - 2, CARD.h, 1], [6, CARD.h - 4, 1], [4, CARD.h * 0.5]]), '#dcc8a6', sh(0, 0, 900, 500, '#f7ebcd', 0.9), sh(CARD.w, CARD.h, 700, 360, '#a87f70', 0.65));
  form(c, box(60, 128, CARD.w - 120, 3), 'rgba(176,88,108,0.6)');
  for (let y = 236; y < CARD.h - 20; y += 84) form(c, box(60, y, CARD.w - 120, 2), 'rgba(47,102,117,0.22)');
  for (const [x, turn] of [[250, -0.05], [CARD.w - 260, 0.06]]) put(c, x, 2, 1, (q) => form(q, box(-86, -30, 172, 58), 'rgba(214,236,226,0.72)', sh(-86, -30, 40, 20, '#ffffff', 0.6)), turn);
});
const mirror = () => memo('2b recipe mirror', () => plate(W / 2, H / 2, (x, y) => 0.18 + 0.5 * Math.exp(-(((x - 420) / 420) ** 2 + ((y + 40) / 300) ** 2)) + 0.1 * Math.max(0, Math.sin((x * 0.8 + y) / 130)) ** 6, [[0, '#0f3540'], [0.4, '#2c6a70'], [0.75, '#8fc4b8'], [1, '#e8f6dc']], { grain: 0.3, seed: 247 }));
/** Kitchen scissors, their pivot at 0, 0, the blades point up and to the left. open in radians */
function scissors(c, open, flat = null) {
  for (const side of [-1, 1]) {
    c.save();
    c.rotate(side * open);
    c.scale(side, 1);
    form(c, (q) => blob(q, [[-22, 30, 1], [-30, -40], [-26, -250], [2, -420, 1], [24, -230], [30, 20, 1]], { k: 0.4 }), flat ?? '#9db4bb', ...(flat ? [] : [sh(-30, -200, 14, -190, '#ffffff', 0.9), sh(36, 0, 0, -20, '#33505c', 0.8)]));
    form(c, limb([[0, 0], [30, 90], [58, 160]], [28, 30, 32], 20), flat ?? '#1f6a5a', ...(flat ? [] : [sh(0, 0, 60, 60, '#9fe0c4', 0.6)]));
    c.save();
    c.translate(96, 262);
    c.rotate(-0.3);
    form(c, (q) => { q.ellipse(0, 0, 88, 122, 0, 0, 6.2832); q.ellipse(0, 0, 48, 82, 0, 0, 6.2832, true); }, flat ?? '#1f6a5a', ...(flat ? [] : [sh(-88, -100, 20, 0, '#a9ecd0', 0.7), sh(90, 120, 0, 20, '#0a2c30', 0.8)]));
    c.restore();
    c.restore();
  }
  if (!flat) form(c, circlePts(0, 0, 19, 24), '#d9e6e6', sh(-18, -18, 8, 6, '#ffffff', 0.9), sh(18, 18, 0, 0, '#4a6670', 0.8));
}
/** The whole door with everything on it, flat */
function door(ctx, t, s, m) {
  const b = beats(m);
  ctx.drawImage(mirror(), -20, -20, W + 40, H + 40);
  put(ctx, CARD.x, CARD.y, 1, (c) => {
    c.drawImage(paper(), -40, -40);
    // the line writes the heading like a pen
    const u = lin(m.start + 0.35, m.recipe + 0.1, t);
    const pen = scrawl(c, 'recipe for a shape', 74, 104, 46, { u, color: '#1d5a6c', lw: 0.13 });
    if (u > 0 && u < 1 && pen) line(c, [[pen[0] ?? 0, pen[1] ?? 0], [(pen[0] ?? 0) + 46, (pen[1] ?? 0) - 130], [(pen[0] ?? 0) + 150, (pen[1] ?? 0) - 330]], { t, w: 5, glow: 0.9 });
    const ink = { size: 78, color: '#3a1f3c', dur: 0.32 };
    const list = (text, from, each) => text.split(' ').map((w, i) => ({ w, t: from + i * each, e: from + i * each + each }));
    if (t > m.recipe - 0.4) words(c, t, list('STEP 1: SNIP ONE ATOM OUT', m.recipe - 0.1, 0.09), 74, 224, ink);
    if (t > b.step2 - 0.2) words(c, t, list('STEP 2: JOIN THE TWO PIECES', b.step2, 0.08), 74, 744, ink);
    // the chain
    const joins = xi(lin(b.join - 0.28, b.join, t), 1.6);
    const click = ring(t - b.join, 5, 7);
    const falls = Math.max(0, t - b.gone);
    const atom = t < b.gone + 0.9 ? { x: 40 * falls, y: 6 + 60 * falls + 900 * falls * falls, held: t < b.snip } : null;
    const grows = xo(lin(m.recipe + 0.02, m.recipe + 0.45, t));
    if (grows > 0) {
      put(c, 700, 490, 1.42 * grows, (q) => {
        q.save(); q.globalAlpha *= 0.28; q.translate(18, 26); molecule(q, { gap: 1 - joins + 0.05 * click, atom: atom && falls < 0.5 ? atom : null, ink: 1 }); q.restore();
        molecule(q, { gap: Math.max(0, 1 - joins - 0.05 * click), atom, ink: 1 });
      });
      const shine = lin(b.join, b.join + 0.3, t);
      if (shine > 0) put(c, 700, 490, 1.42, (q) => { q.globalAlpha *= shine; molecule(q, { gold: 1 }); });
      if (t > b.join && t < b.join + 0.3) { const d = t - b.join; c.save(); c.globalAlpha *= 1 - d / 0.3; for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; form(c, limb([[700 + (150 + 420 * d) * Math.cos(a), 490 + (150 + 420 * d) * Math.sin(a)], [700 + (190 + 520 * d) * Math.cos(a), 490 + (190 + 520 * d) * Math.sin(a)]], [6, 3], 6), '#c98a2c'); } c.restore(); }
    }
  }, -0.022);
  // the scissors come from the lower right, bite once and wait at the edge
  const comes = q4(lin(m.recipe + 0.05, b.snip - 0.12, t)) - 0.94 * s2(lin(b.gone + 0.08, b.gone + 0.75, t));
  const bite = t < b.snip ? mix(0.12, 0.42, s2(lin(m.recipe + 0.1, b.snip - 0.14, t))) * (1 - lin(b.snip - 0.1, b.snip, t)) : 0.03 + 0.1 * s2(lin(b.gone + 0.1, b.gone + 0.6, t));
  const [x, y] = [mix(1790, 1135, comes), mix(1180, 852, comes) + 4 * osc(t, 1, 0, 1.6)];
  const turn = mix(-0.55, -0.72, comes);
  const press = 1.06;
  ctx.save(); ctx.globalAlpha *= 0.42; put(ctx, x + 46, y + 58, press, (c) => scissors(c, bite, '#0b2a34'), turn); ctx.restore();
  put(ctx, x, y, press, (c) => scissors(c, bite), turn);
}

// ── inside the cabinet ──
const JARS = [{ x: 470, h: 520, tone: ['#3f7f86', '#d8fff0', '#123844'] }, { x: 800, h: 610, tone: ['#7a4f86', '#ffd8ea', '#2a1640'] }, { x: 1140, h: 540, tone: ['#a5583f', '#ffdfb6', '#42182a'] }, { x: 1470, h: 590, tone: ['#48609c', '#dbe8ff', '#16204a'] }];
const SHELF = 842;
function jar(c, { x, h, tone }, glow, yours, lift) {
  const w = 268;
  put(c, x, SHELF - lift, 1, (q) => {
    contact(q, 0, 4 + lift, 170, '#04141a', 0.75, 0.14);
    form(q, (z) => z.roundRect(-w / 2, -h + 74, w, h - 74, [54, 54, 22, 22]), tone[0], ...sides(-w / 2, w / 2, -1, tone[1], tone[2], 0.8));
    form(q, (z) => z.roundRect(-w / 2 + 26, -h, w - 52, 92, 18), yours ? '#e8b03a' : '#d9dccf', ...sides(-w / 2 + 26, w / 2 - 26, -1, '#ffffff', yours ? '#8a5418' : '#69727e', 0.8));
    for (let i = 0; i < 11; i++) form(q, box(-w / 2 + 38 + i * 18, -h + 14, 4, 66), 'rgba(30,30,50,0.22)');
    form(q, box(-w / 2, -h + 168, w, 226), yours ? '#f3dc9a' : '#e9e4d2', ...sides(-w / 2, w / 2, -1, '#ffffff', yours ? '#a97a34' : '#8f8d92', 0.6));
    for (const [y, l] of [[-h + 420, 150], [-h + 446, 96]]) form(q, box(-w / 2 + 34, y, l, 9), 'rgba(255,255,255,0.35)');
    const at = [0, -h + 281];
    put(q, ...at, 0.5, (z) => { z.save(); z.globalAlpha *= 0.42 * (1 - glow); molecule(z, { ink: 1 }); z.restore(); if (glow > 0) { z.globalAlpha *= glow; molecule(z, { gold: 1 }); } });
    form(q, limb([[-w / 2 + 20, -h + 130], [-w / 2 + 17, -40]], [6, 5], 10), 'rgba(255,255,255,0.4)');
  });
}
function cabinet(ctx, t, s, m) {
  form(ctx, box(0, 0, W, H), '#14424c', sh(960, 20, 960, 760, '#cdeed8', 0.75), sh(W, 500, 1300, 500, '#07202a', 0.7), sh(0, 500, 420, 500, '#07202a', 0.6));
  form(ctx, (q) => q.roundRect(560, 26, 800, 34, 17), '#fff8dc');
  halo(ctx, 960, 60, 900, '#fff1c4', 0.4, { flat: 0.6, grain: 0.3 });
  form(ctx, box(-20, SHELF, W + 40, 46), '#a8cfc4', sh(0, SHELF, 0, SHELF + 26, '#ffffff', 0.8));
  form(ctx, box(-20, SHELF + 46, W + 40, 300), '#0c2c36', sh(0, SHELF + 46, 0, SHELF + 110, '#04141a', 0.8));
  JARS.forEach((one, i) => {
    const glow = xo(lin(m.share + 0.62 + 0.11 * i, m.share + 0.95 + 0.11 * i, t));
    const yours = i === 1;
    const hop = yours ? Math.max(0, Math.sin(Math.PI * lin(m.yours - 0.08, m.yours + 0.3, t))) * 46 : 0;
    jar(ctx, one, glow, yours, hop);
  });
  // on the lower board: a toothbrush in its glass, half out of the picture
  form(ctx, limb([[1786, 1100], [1742, 700], [1726, 560]], [15, 14, 12], 20), '#4f8f9e', sh(1720, 0, 1746, 0, '#e2fff2', 0.7));
  form(ctx, (q) => q.roundRect(1672, 520, 62, 118, 16), '#dfe9e2', sh(1672, 0, 1716, 0, '#ffffff', 0.7));
  form(ctx, [[1650, 1100], [1640, 742], [1880, 742], [1870, 1100]], 'rgba(176,226,222,0.34)', sh(1640, 0, 1700, 0, '#ffffff', 0.7));
}
/** We come slowly nearer. The fixed point lies high, so the heading stays in the picture */
const FIXED = [960, 250];
const nearer = (t, m) => 1 + 0.13 * lin(m.start, m.e, t);
/** The lids of the jars as they lie on the screen now, for the way to the stove */
export const jarLids = (t, s) => { const k = nearer(t, times(s)); return JARS.map(({ x, h }) => [FIXED[0] + (x - FIXED[0]) * k, FIXED[1] + (SHELF - h + 40 - FIXED[1]) * k]); };
export function recipe(ctx, t, s) {
  const m = times(s);
  const open = q4(lin(beats(m).opens - 0.1, beats(m).opens + 0.95, t));
  placed(ctx, (c) => cabinetDoor(c, t, s), nearer(t, m), FIXED, FIXED);
  gloom(ctx, mix(760, 960, open), mix(380, 420, open), { near: 560, far: 1450, a: 0.62, tone: '#123643' });
}
function cabinetDoor(ctx, t, s) {
  const m = times(s);
  const b = beats(m);
  const open = q4(lin(b.opens - 0.1, b.opens + 0.95, t));
  if (open > 0) cabinet(ctx, t, s, m);
  if (open <= 0) door(ctx, t, s, m);
  else if (open < 1) {
    // hinged at the left edge, its right edge comes towards us
    const a = open * 1.72;
    const [far, near] = [W * Math.cos(a), 0.42 * Math.sin(a)];
    const k = 1 / (1 - near);
    const x1 = Math.max(-420, far * k - 40);
    const quad = [[0, 0], [x1 + 40 * (1 - open), 540 - 540 * k], [x1 + 40 * (1 - open), 540 + 540 * k], [0, H]];
    if (x1 > 6) onQuad(ctx, page(2, (c) => door(c, t, s, m)), quad, { nu: 14, nv: 8, over: 1 });
    form(ctx, [[Math.max(0, x1), 0], [Math.max(0, x1) + 260 * Math.sin(a), 0], [Math.max(0, x1) + 260 * Math.sin(a), H], [Math.max(0, x1), H]], null, sh(Math.max(0, x1), 0, Math.max(0, x1) + 240, 0, '#04141a', 0.6 * (1 - open)));
  }
}
/** Steam comes out of the flask, puff after puff, and where it stands the card is already there */
export const steamToCard = way(0.45, 1.25, (ctx, u, { t, s, next, before }) => {
  before(ctx);
  const [mx, my] = flaskMouth(t, s);
  const puffs = Array.from({ length: 22 }, (_, i) => {
    const born = 0.028 * i;
    const age = lin(born, born + 0.62, u);
    const angle = i * 2.4;
    const out = 1 - (1 - age) ** 2.6; // the places spread at once, the puffs swell later: a cloud, not a ball
    const ring3 = Math.sqrt(((i * 7) % 22) / 22);
    const [tx, ty] = [960 + 900 * Math.cos(angle) * ring3, 500 + 500 * Math.sin(angle) * ring3];
    return [mix(mx + 16 * Math.sin(i * 3), tx, out), mix(my - 14, ty, out) - 60 * Math.sin(Math.PI * out), (26 + 70 * lin(0, 0.25, age) + (440 + 90 * Math.sin(i * 5)) * s2(age) ** 1.5) * (age > 0 ? 1 : 0)];
  }).filter(([, , r]) => r > 0);
  const path = (grow) => (c) => puffs.forEach(([x, y, r]) => { c.moveTo(x + r * grow, y); c.arc(x, y, r * grow, 0, 6.2832); });
  // every puff is round for itself, lit from the lamp on the left, so it stays steam and does not become a flat bubble
  [...puffs].sort((a, b) => b[2] - a[2]).forEach(([x, y, r]) => {
    halo(ctx, x, y, r * 1.6, '#e4e6e0', 0.75 * (1 - lin(0.8, 1, u)), { grain: 0.3 });
    form(ctx, circlePts(x, y, r, 60), '#c9c4d2', sh(x - r, y - r * 0.8, x + r * 0.35, y + r * 0.3, '#f7f4e6', 0.95), sh(x + r * 0.9, y + r, x + r * 0.1, y + r * 0.2, '#8f82ae', 0.55));
  });
  const clear = lin(0.2, 0.52, u);
  // up to the very edge of the steam: a rim would make a speech bubble of it, only a soft mist stays outside
  if (clear > 0) through(ctx, path(1.004), page(1, (c) => recipe(c, t, next)), clear);
});
