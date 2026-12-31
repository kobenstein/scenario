// Shared tools of station J (S.01 to S.41): the amber brown of Flint, the grey of the hallway, walls in perspective, the crate that Bergmann sat on, his notebook, speech bubbles that are empty or full of light.
import { art, clamp, form, H, lin, mix, orb, P, rgba, sh, trace, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { dusk, placed, TONE } from './signs.mjs';
import { rect, settle } from './s4_parts.mjs';
import { glow } from './s7_parts.mjs';

/** Flint: from ink to the last sun */
export const RUST = { ink: '#150f1e', deep: '#2b1a26', umber: '#53302a', brown: '#8a5230', amber: '#c98640', sand: '#ecc07a', glow: '#ffe6b0' };
export const RUST_STOPS = [[0, RUST.ink], [0.28, RUST.deep], [0.52, RUST.umber], [0.72, RUST.brown], [0.88, RUST.amber], [1, RUST.sand]];
/** The hallway: every colour has gone out of it */
export const GREY = { ink: '#11131c', deep: '#1f232f', slate: '#363c4a', stone: '#5a616f', ash: '#8b919c', light: '#c3c6c9' };
export const GREY_STOPS = [[0, GREY.ink], [0.3, GREY.deep], [0.58, GREY.slate], [0.8, GREY.stone], [1, GREY.ash]];
/** Early light outside: blue shadows, a peach edge */
export const DAWN_STOPS = [[0, '#141a3c'], [0.3, '#2c3468'], [0.55, '#6a5a88'], [0.76, '#c98568'], [0.92, '#f2bd7c'], [1, '#ffe6b4']];
export const PRINT = '#2a2146';

/** The camera moves by itself: a share of 0..1 that starts before the picture is there and still runs when it leaves */
export const run = (t, s) => lin(s.a - 0.7, s.b + 0.7, t);

/** A flat drawing (w × h units, origin top left) in a leaning quadrangle, sheared to its corners: right for things that are small against their distance */
export function onQuad(ctx, [tl, tr, , bl], w, h, draw) {
  ctx.save();
  ctx.transform((tr[0] - tl[0]) / w, (tr[1] - tl[1]) / w, (bl[0] - tl[0]) / h, (bl[1] - tl[1]) / h, tl[0], tl[1]);
  draw(ctx);
  ctx.restore();
}

// ── the crate ──
const CRATE = { w: 420, h: 330 };
const crateArt = (tones) => (c) => {
  const [base, lit, dark] = tones;
  c.translate(10, 10);
  form(c, [[0, 54], [44, 0], [356, 0], [400, 54]], base, sh(0, -10, 0, 60, lit, 1)); // its bottom is the seat
  for (const x of [98, 200, 302]) form(c, [[x - 3, 54], [x + (200 - x) * 0.13 - 2, 0], [x + (200 - x) * 0.13 + 2, 0], [x + 3, 54]], dark);
  for (let i = 0; i < 3; i++) form(c, rect(0, 54 + i * 86, 400, 80), i % 2 ? base : dark, sh(-30, 0, 260, 0, lit, 0.5), sh(0, 140 + i * 86, 0, 90 + i * 86, dark, 0.8));
  for (const x of [0, 352]) form(c, rect(x, 54, 48, 254), base, sh(x - 6, 0, x + 34, 0, lit, 0.7), sh(0, 320, 0, 180, dark, 0.7));
  for (const x of [24, 376]) for (const y of [92, 178, 264]) form(c, (q) => q.arc(x, y, 5, 0, 7), dark);
  form(c, (q) => q.roundRect(146, 150, 108, 26, 13), '#120c18'); // the hole for the hand
};
const CRATES = { amber: ['#8a5a34', '#f0bf78', '#3b2430'], grey: ['#7a6a5c', '#f2d3a0', '#38323e'], far: ['#5b3d34', '#a8733f', '#2a1c26'] };
/** An upturned crate to sit on: x, y = middle of its foot, w = width in px, it is .76 w high */
export const crate = (ctx, x, y, w, { tone = 'amber', den = 1 } = {}) => ctx.drawImage(art(`129j crate ${tone} ${den}`, CRATE.w, CRATE.h, crateArt(CRATES[tone]), den), x - (w * CRATE.w) / 800, y - (w * 318) / 400, (w * CRATE.w) / 400, (w * CRATE.h) / 400);
/** Height of its seat above the floor in px */
export const seatOf = (w) => 0.7 * w;

// ── the notebook ──
export const BOOK = { w: 560, h: 740 };
const bookArt = (c) => {
  c.translate(20, 20);
  form(c, (q) => q.roundRect(10, 12, 560, 740, 22), '#d8c49a', sh(590, 780, 400, 500, '#7a5a4a', 0.7)); // pages
  for (let i = 0; i < 5; i++) form(c, rect(564 - i * 2, 30, 1.4, 700), '#8a6a56');
  form(c, (q) => q.roundRect(0, 0, 560, 740, 24), '#1f6270', sh(-60, -60, 380, 420, '#6fb0b0', 0.6), sh(620, 800, 260, 380, '#0c2c40', 0.85));
  form(c, rect(0, 0, 58, 740), '#174e5c', sh(58, 0, 20, 0, '#0c2c40', 0.8), sh(-10, 0, 20, 0, '#6fb0b0', 0.5));
  form(c, (q) => q.roundRect(150, 150, 300, 150, 8), '#e6d5ac', sh(140, 140, 400, 300, '#fff6dc', 0.7), sh(470, 320, 330, 220, '#a88a72', 0.6));
};
/** The closed notebook: x, y = its middle, w = its width in px, label(c) draws on its cream label (300 × 150 units from 0/0) */
export const notebook = (ctx, x, y, w, { rot = 0, label = null, den = 1, band = 1 } = {}) => placed(ctx, x, y, w / BOOK.w, rot, (c) => {
  form(c, (q) => q.roundRect(-262, -344, 580, 760, 26), rgba('#0a0a1a', 0.42));
  c.drawImage(art(`129j notebook ${den}`, 620, 800, bookArt, den), -300, -390, 620, 800);
  if (label) placed(c, -130, -220, 1, 0, label);
  if (band > 0) form(c, rect(196, -370, 20, 740 * band), '#c4892f', sh(190, 0, 208, 0, '#ffe39a', 0.8));
});

// ── what somebody says ──
/** Outline of a bubble with its tail: x, y = its middle, dir = the side its tail points to */
export const bubblePath = (x, y, w, h, dir = 1) => {
  const r = h * 0.44;
  const [l, t, b] = [x - w / 2, y - h / 2, y + h / 2];
  const round = (cx, cy, from) => Array.from({ length: 7 }, (_, i) => { const a = from + (i / 6) * (Math.PI / 2); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  const tail = [[x + dir * w * 0.24, b], [x + dir * w * 0.3, b + h * 0.34], [x + dir * w * 0.06, b]];
  return [...round(l + r, t + r, Math.PI), ...round(l + w - r, t + r, 1.5 * Math.PI), ...round(l + w - r, b - r, 0), ...(dir > 0 ? tail : tail.reverse()), ...round(l + r, b - r, Math.PI / 2)];
};
/** Nothing comes to mind: a dashed bubble. full 0..1 = warm light rises in it. grow 0..1 = it comes out of the mouth, draw(c) = what is in it */
export function bubble(ctx, x, y, w, h, { dir = 1, full = 0, grow = 1, t = 0, wide = 5, line = P.cream, draw = null } = {}) {
  if (grow <= 0) return;
  const foot = [x + dir * w * 0.3, y + h * 0.84];
  placed(ctx, ...foot, grow, 0.03 * Math.sin(t * 1.3 + x) * dir, (c) => {
    c.translate(-foot[0], -foot[1]);
    const outline = bubblePath(x, y, w, h, dir);
    form(c, outline, rgba('#120c1a', 0.38));
    if (full > 0) {
      glow(c, x, y, w * 1.05, P.amber, 0.55 * full);
      c.save();
      c.beginPath(); trace(c, outline); c.clip();
      const top = y + h * 0.84 - 1.4 * h * full;
      form(c, (q) => { q.moveTo(x - w, y + h); q.lineTo(x - w, top); for (let i = 0; i <= 20; i++) q.lineTo(x - w + (i / 20) * 2 * w, top + h * 0.03 * Math.sin(i * 1.1 + t * 4)); q.lineTo(x + w, y + h); }, P.g2, orb(x, y, w * 0.6, P.g0, 0.9), sh(0, y + h * 0.8, 0, y, P.g3, 0.6));
      draw?.(c);
      c.restore();
    }
    c.save();
    Object.assign(c, { strokeStyle: full >= 1 ? P.g0 : line, lineWidth: wide, lineCap: 'round', lineJoin: 'round', lineDashOffset: -t * 22 });
    if (full < 1) c.setLineDash([mix(wide * 3.4, w, full ** 3), mix(wide * 2.8, 0.1, full ** 3)]);
    c.beginPath(); trace(c, outline); c.stroke();
    c.restore();
  });
}

/** An empty bubble on its way from one picture into the next */
export function dashedBubble(ctx, outline) {
  ctx.save();
  Object.assign(ctx, { strokeStyle: P.cream, lineWidth: 8, lineCap: 'round', lineJoin: 'round' });
  ctx.setLineDash([24, 20]);
  ctx.beginPath(); trace(ctx, outline); ctx.stroke();
  ctx.restore();
}

/** Dust in a beam of light: count specks on w × h px from x, y, they sink and drift */
export function motes(ctx, t, { x = 0, y = 0, w = W, h = H, count = 26, seed = 3, a = 0.5, colour = P.g0, r = 3 } = {}) {
  for (let i = 0; i < count; i++) {
    const [u, v, q] = [0.618, 0.755, 0.341].map((step, k) => ((i + 1) * step + seed * 0.137 * (k + 1)) % 1);
    const px = x + ((u * w + 16 * t * (0.4 + q) + 14 * Math.sin(t * 0.7 + i)) % w);
    const py = y + ((v * h + 12 * t * (0.3 + u)) % h);
    const edge = Math.min(1, 6 * Math.min((px - x) / w, 1 - (px - x) / w, (py - y) / h, 1 - (py - y) / h));
    form(ctx, (c) => c.arc(px, py, r * (0.4 + q), 0, 7), rgba(colour, a * edge * (0.5 + 0.5 * Math.sin(t * 1.4 + i * 2))));
  }
}
/** A beam of light through a window: points of the opening and of where it lands, brightest at the opening */
export function beam(ctx, opening, landing, { colour = P.g1, a = 0.35 } = {}) {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const mid = (list) => [0, 1].map((k) => list.reduce((sum, point) => sum + point[k], 0) / list.length);
  const light = ctx.createLinearGradient(...mid(opening), ...mid(landing));
  light.addColorStop(0, rgba(colour, a)); light.addColorStop(1, rgba(colour, a * 0.12));
  ctx.fillStyle = light;
  ctx.beginPath(); trace(ctx, [opening[0], opening[1], landing[1], landing[0]]); ctx.fill();
  ctx.restore();
}
/** Letters painted on a wall. They arrive from below out of the dark, share 0..1 */
export const painted = (ctx, text, x, y, share, style) => { if (share > 0) type(ctx, text, x, y + (1 - share) * 0.16 * style.size, { ...style, a: (style.a ?? 1) * Math.min(1, share * 1.4) }); };
/** Runs draw as if everything were size times as large, for people inside art() and turned planes */
export const at = (ctx, x, y, size, draw, rot = 0) => withUnit(clamp(size, 0.25, 2), () => placed(ctx, x, y, size, rot, draw));
export { dusk, placed, rect, settle, TONE };
