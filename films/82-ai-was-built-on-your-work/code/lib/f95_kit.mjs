// Film 95 kit · "The Road to the Good 2050, Year by Year" · owned by the LEAD (builders import, never edit; wishes go into the report, own
// helpers into lib/f95_b1.mjs / f95_b2.mjs / f95_b3.mjs). Base: lib/base_kit.mjs (type, documents, posts, name cards, machine disc, carriers)
// on lib/f10_editorial.mjs (palette P, du() = you in the yellow coat, person(), finish()). Gallery: node tools/kit95.mjs /tmp/claude-0/f95/kit
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 960, y < 100) = HUD tag,
//     top right (x > 1500, y < 170) = the YEAR COUNTER (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): you = the yellow coat (NOBODY else wears yellow) · people, work, decisions, the switches = gold ·
//     machines / AI / apps = cyan (the machine is a disc head with a cyan ring, never a robot) · institutions, statistics = pale steel on
//     night blue · evidence (law sheets, chat windows, notes) = cream paper, indigo ink · the good 2050 = the golden sunrise · the road next
//     to ours (2036) = cold steel. NO red, NO pink, NO logos, NO flags, NO faces, NO ladders, NO clock faces.
//   · figures stand upright (REGELN §13.14); people are editorial silhouettes without faces
import { Path2D } from '@napi-rs/canvas';
import * as B from './base_kit.mjs';
export * from './base_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, du, person, back } = B;
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };
export const STEEL = { core: '#eef6ff', lit: '#cfe0f4', base: '#a9c8ea', shade: '#55719f', deep: '#1c2a55' };
export const AMBER = { core: '#fff0dc', lit: '#ffc988', base: '#ffb35c', shade: '#a8612a', deep: '#4a2410' };
export const NIGHT = { a: '#0b1338', b: '#111b4a', c: '#18245c', d: '#22306e', edge: '#2c3d84' };
export const lerpPt = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));

// ======================================================================= camera for a composed world (no setTransform)
// view(ctx, c, d, fn): draws fn in a plane at depth d (0 far … 1 focus … >1 near). c = { x, y, z, fx, fy }: pan (px at the focus plane),
// zoom z, zoom centre (fx, fy). Far planes move and zoom less → parallax.
export function view(ctx, c, d, fn) {
  const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx - (c.x ?? 0) * d, -fy - (c.y ?? 0) * d); fn(z); ctx.restore();
}
export const viewPt = (c, d, x, y) => { const z = Math.pow(c.z ?? 1, d), fx = c.fx ?? W / 2, fy = c.fy ?? H / 2; return [fx + (x - fx - (c.x ?? 0) * d) * z, fy + (y - fy - (c.y ?? 0) * d) * z, z]; };
export const viewRect = (c, d, x, y, w, h) => { const p = viewPt(c, d, x, y), q = viewPt(c, d, x + w, y + h); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; };

// ======================================================================= people, desks, offices
export const you = (ctx, x, y, h, o = {}) => du(ctx, x, y, h, { pose: 'stand', look: .15, light: 1, back: .4, ...o });
export function others(ctx, t, x, y, n, h, o = {}) {
  const r = prng(o.seed ?? 5), gap = o.gap ?? h * .42;
  for (let i = 0; i < n; i++) { const hh = h * (.9 + r() * .16), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .3; person(ctx, xx, y + (r() - .5) * 6, hh, { pose: o.pose || 'stand', dir: r() < .5 ? 1 : -1, long: r() < .4, look: .1 + .05 * Math.sin(t * .6 + i), light: 1, armR: o.armR, ...(o.each ? o.each(i) : {}) }); }
}
// desk(ctx, x, y, w, t, o): a work desk seen from the front, (x, y) = centre of the floor line under it; a lamp, a screen.
//   o { who: null | 'person' | 'you' (stands behind the desk, the desk hides the legs: reads as seated), whoH, dir, lamp 0..1, screen 0..1,
//   screenFn(ctx, x, y, w, h) (draws on the screen), empty (true: a pulled-out chair, nobody), a, col (lamp light) }
// returns { lamp: [x, y], screen: [x, y, w, h], top: y of the desk top }
export function desk(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const h = w * .36, top = y - h, lamp = o.lamp ?? 1, col = o.col || GOLD.lit, res = {};
  ctx.save(); ctx.globalAlpha *= a;
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x - w * .28, top - w * .1, w * .75, [[0, rgba(col, .28 * lamp)], [1, rgba(col, 0)]]); ctx.fillRect(x - w * 1.1, top - w * .9, w * 2.2, w * 1.4); ctx.restore(); }
  // the chair behind (empty: pulled out to the side)
  if (o.empty) { ctx.fillStyle = mixHex(NIGHT.c, P.night0, .2); ctx.beginPath(); ctx.roundRect(x + w * .3, top - w * .3, w * .16, w * .32, 6); ctx.fill(); ctx.fillRect(x + w * .28, top + h * .2, w * .22, w * .04); ctx.fillRect(x + w * .37, top + h * .24, w * .03, h * .7); }
  const who = o.who; if (who) { const hh = o.whoH ?? w * 1.05; (who === 'you' ? du : person)(ctx, x + w * .06, top + hh * .5, hh, { pose: 'stand', dir: o.dir ?? -1, look: o.look ?? -.15 + .04 * Math.sin(t * .8 + x), light: 1, back: .5, long: false }); }
  // the screen
  const sw = w * .42, sh = w * .26, sx = x - w * .02, sy = top - sh - w * .05, scr = o.screen ?? 1;
  ctx.fillStyle = NIGHT.a; ctx.fillRect(sx + sw * .45, top - w * .05, sw * .1, w * .05);
  ctx.fillStyle = mixHex(NIGHT.b, mixHex(CYAN.deep, GOLD.shade, .5), .5 * scr); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 4); ctx.fill();
  if (o.screenFn && scr > 0) { ctx.save(); ctx.beginPath(); ctx.rect(sx + 4, sy + 4, sw - 8, sh - 8); ctx.clip(); o.screenFn(ctx, sx + 4, sy + 4, sw - 8, sh - 8); ctx.restore(); }
  res.screen = [sx, sy, sw, sh];
  // the lamp: a thin arm and a shade, the bulb
  const lx = x - w * .4, ly = top; ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .3); ctx.lineWidth = Math.max(2, w * .012); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + w * .05, ly - w * .22); ctx.lineTo(lx + w * .14, ly - w * .27); ctx.stroke();
  ctx.fillStyle = mixHex(NIGHT.edge, GOLD.shade, .4); ctx.beginPath(); ctx.moveTo(lx + w * .1, ly - w * .3); ctx.lineTo(lx + w * .2, ly - w * .24); ctx.lineTo(lx + w * .16, ly - w * .19); ctx.closePath(); ctx.fill();
  if (lamp > 0) { ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.arc(lx + w * .17, ly - w * .21, Math.max(2, w * .018), 0, 7); ctx.fill(); }
  res.lamp = [lx + w * .17, ly - w * .21];
  // the desk top and its front panel
  ctx.fillStyle = lin(ctx, 0, top, 0, y, [[0, mixHex(NIGHT.d, GOLD.shade, .25 * lamp)], [.08, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(x - w / 2, top, w, h);
  ctx.fillStyle = rgba(GOLD.lit, .3 * lamp); ctx.fillRect(x - w / 2, top, w, 2.5);
  res.top = top; ctx.restore(); return res;
}


// ======================================================================= number graphics (dataviz: one hue, direct labels, source line)
// bigNum(ctx, s, x, y, size, u, o): a hero number in serif (warm gold glow), rising; o { align, warm 0..1 }
export function bigNum(ctx, s, x, y, size, u, o = {}) { return big(ctx, [[s, o.warm ?? .6]], x, y, size, u, { align: o.align }); }
// unitGrid(ctx, t, o): n small upright figure glyphs in a grid (a unit chart: 1 glyph = 1 %, or 1 unit); k of them lit in the hue.
//   o { x, y (top-left), n (100), cols (20), s (glyph height), gap, k (number lit, may be fractional for the build), col (lit hue), u 0..1 (in),
//   dim (others' alpha), order: 'row' | 'col', a }
export function unitGrid(ctx, t, o = {}) {
  const n = o.n ?? 100, cols = o.cols ?? 20, s = o.s ?? 34, gx = o.gap ?? s * 1.1, gyy = s * 1.35, u = o.u ?? 1, k = o.k ?? 0, col = o.col || GOLD.lit;
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), cI = i % cols, x = (o.x ?? 200) + cI * gx, y = (o.y ?? 300) + r * gyy, ap = clamp(u * (n / 14) - (r + cI) * .07); if (ap <= 0) continue;
    const on = clamp(k - i), c = mixHex(mixHex(P.blue2, INK.sub, .3), col, on);
    ctx.save(); ctx.globalAlpha *= ap * (on > 0 ? 1 : (o.dim ?? .55)); ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .58, x, y - s * .59); ctx.quadraticCurveTo(x + s * .19, y - s * .58, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// hbars(ctx, t, o): horizontal bars from a zero line (dataviz: one hue, thin, rounded data end, direct labels, no legend for one series).
//   o { x (zero line), y (first bar centre), max (value at full length), L (px for max), rows: [{ label, v, text, u 0..1 }], gap, th (bar
//   thickness 22), col, dir (1 right, -1 left: for negative changes), a, labelW }
export function hbars(ctx, t, o = {}) {
  const x = o.x ?? 700, y = o.y ?? 400, L = o.L ?? 800, th = o.th ?? 22, gap = o.gap ?? 96, col = o.col || GOLD.lit, dir = o.dir ?? 1;
  if ((o.a ?? 1) <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const n = o.rows.length, z = clamp(Math.max(0, ...o.rows.map((r) => r.u ?? 1)) * 3);   // the zero line arrives with the first bar
  if (z > 0) { ctx.fillStyle = rgba(INK.sub, .5 * z); ctx.fillRect(x - 1, y - gap * .5, 2, gap * n); }
  o.rows.forEach((r, i) => {
    const yy = y + i * gap, u = r.u ?? 1; if (u <= 0) return; const len = L * Math.abs(r.v) / o.max * expoOut(u);
    caps(ctx, r.label, dir > 0 ? x - 24 : x + 24, yy + 8, clamp(u * 3), { size: 22, col: P.cream, align: dir > 0 ? 'right' : 'left' });
    ctx.fillStyle = mixHex(col, GOLD.shade, r.mute ? .7 : 0); ctx.beginPath(); if (dir > 0) ctx.roundRect(x + 2, yy - th / 2, Math.max(1, len), th, [0, 4, 4, 0]); else ctx.roundRect(x - 2 - len, yy - th / 2, Math.max(1, len), th, [4, 0, 0, 4]); ctx.fill();
    if (r.text) T(ctx, r.text, dir > 0 ? x + len + 22 : x - len - 22, yy + 14, { size: 40, serif: true, col: P.cream, align: dir > 0 ? 'left' : 'right', a: span(u, .5, 1) });
  });
  ctx.restore();
}
// band(ctx, x0, x1, y, t, o): a calm horizontal line of light (the flat number: unemployment, layoffs). o { u 0..1 drawn left→right, col,
//   w (line width), wave 0..1 (a dashed ghost wave above it that flattens as wave → 0), waveH, a }
export function band(ctx, x0, x1, y, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const col = o.col || GOLD.lit, xe = lerp(x0, x1, sineIO(u));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 40, 0, y + 40, [[0, rgba(col, 0)], [.5, rgba(col, .12)], [1, rgba(col, 0)]]); ctx.fillRect(x0, y - 40, xe - x0, 80); ctx.restore();
  ctx.strokeStyle = col; ctx.lineWidth = o.w ?? 3; ctx.lineCap = 'round'; ctx.beginPath(); for (let x = x0; x <= xe; x += 8) { const yy = y + Math.sin(x * .012 + t * .6) * .9; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
  const wv = o.wave ?? 0; if (wv > 0) { const wh = (o.waveH ?? 220) * wv; ctx.strokeStyle = rgba(P.cream, .5 * clamp(wv * 1.4)); ctx.lineWidth = 2.5; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 14;
    ctx.beginPath(); for (let x = x0; x <= x1; x += 6) { const p = (x - x0) / (x1 - x0), env = Math.sin(Math.PI * clamp((p - .3) / .55)) ** 2, yy = y - wh * env * (1 + .08 * Math.sin(p * 30 + t)); x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.setLineDash([]); }
  ctx.restore();
}
// plate(ctx, x, y, w, h, u, o): a rebuilt document plate on night blue (paper title, research note, survey): o { head (caps), title (serif),
//   lines: [caps lines], col (rule colour), a, rot }. Rises in with u. Returns [x, y, w, h].
export function plate(ctx, x, y, w, h, t, u, o = {}) {
  if (u <= 0) return [x, y, w, h]; const e = expoOut(clamp(u)), pad = 44;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 60); ctx.rotate((o.rot ?? 0) + drift(t, .002, 4)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 8); ctx.fill();
  let yy = pad + 8; if (o.head) { T(ctx, o.head, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .16 }); yy += 18; ctx.fillStyle = rgba(o.col || PAPER.ink, .6); ctx.fillRect(pad, yy, w - pad * 2, 2); yy += 54; }
  if (o.title) for (const ln of wrap(o.title, o.titleSize ?? 48, w - pad * 2)) { T(ctx, ln, pad, yy, { size: o.titleSize ?? 48, serif: true, col: PAPER.ink }); yy += (o.titleSize ?? 48) * 1.12; }
  yy += 14; for (const ln of o.lines || []) { T(ctx, ln, pad, yy, { size: 17, weight: 600, col: PAPER.ink2, spacing: .12 }); yy += 30; }
  ctx.restore(); return [x, y, w, h];
}

// ======================================================================= carriers for this film (use in a shot's out: { k: 'fn', fn })
// revealFn(rect, o): B opens inside a rounded rect that grows from `rect` (an object of A: a door, a tile, a screen) to the full frame;
//   A stays underneath and drifts back a little. o { radius, pushA (A's zoom at the end, 1.06), edge (colour of the opening's rim) }
export const revealFn = (rect, o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease || sineIO)(u), r = typeof rect === 'function' ? rect(t) : rect, x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, o.pushA ?? 1.06, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.clip(); dB(ctx); ctx.restore();
  if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(o.edge || GOLD.core, .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.stroke(); ctx.restore(); }
};
// panFn(o): a camera pan that follows motion across the boundary: A slides out, B slides in from the other side (o.dir -1 = the camera
//   pans right, everything moves left), both drawn live; o.carrier(ctx, u, t) draws the travelling object on top (cut on action, not a wipe).
export const panFn = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease || sineIO)(u), d = (o.dir ?? -1) * W;   // Film 82: sineIO (a calm pan; quartIO peaked at 4x the mean speed)
  // each shot is clipped to its own frame (ground() fills 3× the frame and would otherwise cover the other shot)
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};

// ======================================================================= palette additions (MOTION.md §4)
// SUN: the golden sunrise at the end of the road (the hero light of the leitbild) · VIOLET: the dawn band between night and gold ·
// COLD: the road next to ours (2036, without switch 2): steel instead of gold. NO red, NO pink: the sunrise is gold over violet.
export const SUN = { core: '#fffbe8', hot: '#ffe7a3', gold: '#f2c35a', deep: '#c98a3a', haze: '#d9a35a' };
export const VIOLET = { a: '#2a2560', b: '#3b2f6e', c: '#4d3b78' };
export const COLD = { core: '#eef6ff', lit: '#cfe0f4', base: '#8fa9cf', deep: '#2a3a68' };
export const PRINT95 = { grain: 12, floor: 3, vig: .5 };
export const PRINT81 = PRINT95;   // legacy name (base carriers)

// machine(ctx, x, y, r, t, o): THE MACHINE in this film = base machine() WITHOUT the dark pupil (a calm cyan disc with a ring and pulsing
//   rings; never an eye). Pass o.pupil = true only if a shot really needs the old look (it should not).
export function machine(ctx, x, y, r, t, o = {}) { return B.machine(ctx, x, y, r, t, { pupil: false, ...o }); }

// ======================================================================= THE YEARS (the film's clock)
// The counter only ever runs FORWARD: 2026 (hook) → 2027 (switch 1, 1.01) → 2028 → 2029 → 2030 → 2031 → 2032 → 2035 → 2036 → 2038 → 2040 →
// 2045 → 2050 (7.09), then it stays on 2050 and shows TODAY under it (7.35 ff.). Evidence from today is a TAG (top left), never the counter.
// LEVER_YEARS: where the eight switches stand on the road (schematic, in order of appearance, all inside 2027–2035; the exact
// "first step / decide by" years are on each SWITCH CARD, never on the road).
export const LEVER_YEARS = [2027, 2028, 2029, 2030, 2031, 2032, 2033.5, 2035];
// the eight switches (card texts exactly as text-v3.md; first = first step, by = decide by)
export const SWITCHES = [
  { n: 1, name: 'An A.I. that works for you', line: 'FIRST STEP 2027 · DECIDE BY 2029' },
  { n: 2, name: 'A net that switches itself on', line: 'FIRST STEP 2027 · DECIDE BY 2029' },
  { n: 3, name: 'Land before dividend', line: 'FIRST STEP 2027 · DECIDE BY 2030' },
  { n: 4, name: 'A share for all', line: 'PRINCIPLE BY 2030 · BUILD-UP 2035–2040' },
  { n: 5, name: 'Shared, verifiable control', line: 'DECIDE BY 2030 · FIRST STEP: NEW YORK\'S RAISE ACT, SIGNED DEC 2025' },
  { n: 6, name: 'Guardrails for nature before abundance', line: 'DECIDE BY 2032 · POWER PLANTS RUN 30–40 YEARS' },
  { n: 7, name: 'A floor worldwide', line: 'DECIDE BY 2030 · GOAL: EXTREME POVERTY ENDED BY 2035' },
  { n: 8, name: 'The protein transition', line: 'DECIDE BY 2035' },
];

// yearCounter(ctx, t, o): THE YEAR COUNTER (HUD, top right, x 1500–1840, y 40–150). o { year (float: the integer part is shown; the
//   fraction rolls the changing digits to the next year, use a 0..1 ease), u 0..1 (shown), today 0..1 (small TODAY under the number),
//   x (right edge, 1836), y (baseline, 112), cold 0..1 }. Under the number a thin strip 2026 → 2050 with a gold dot = the road in small.
export function yearCounter(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = rise(u), x = o.x ?? 1836, y = (o.y ?? 112) + (1 - k) * 18, size = 64, yr = o.year ?? 2026;
  const y0 = Math.floor(yr), f = sineIO(yr - y0), a = String(y0), b = String(y0 + 1), col = mixHex(P.cream, COLD.lit, o.cold ?? 0);
  ctx.save(); ctx.globalAlpha *= k;
  caps(ctx, 'YEAR', x, y - size * .95, 1, { size: 15, col: INK.sub, align: 'right', spacing: .3 });
  // digits right-aligned; a digit that changes rolls up (old leaves upward, new comes from below), clipped to its cell
  const cw = measure('0', size, true) * 1.02; let xx = x - cw * 4;
  ctx.save(); ctx.beginPath(); ctx.rect(xx - 6, y - size * .86, cw * 4 + 12, size * 1.06); ctx.clip();
  for (let i = 0; i < 4; i++) {
    const cx = xx + i * cw;
    if (a[i] === b[i] || f <= 0) T(ctx, a[i], cx, y, { size, serif: true, col });
    else { T(ctx, a[i], cx, y - f * size, { size, serif: true, col, a: 1 - f }); T(ctx, b[i], cx, y + (1 - f) * size, { size, serif: true, col: mixHex(col, GOLD.lit, .6 * (1 - f)), a: f }); }
  }
  ctx.restore();
  // the strip: 2026 … 2050, a gold dot at the year (the road travelled so far is lit)
  const sx0 = x - 250, sx1 = x, sy = y + 22, p = clamp((yr - 2026) / 24), px = lerp(sx0, sx1, p);
  ctx.fillStyle = rgba(INK.sub, .35); ctx.fillRect(sx0, sy - 1, sx1 - sx0, 2);
  ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(sx0, sy - 1.5, px - sx0, 3);
  for (const m of [2030, 2035, 2040, 2045]) { const mx = lerp(sx0, sx1, (m - 2026) / 24); ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(mx - 1, sy - 4, 2, 8); }
  halo(ctx, px, sy, 14, .5, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(px, sy, 4.5, 0, 7); ctx.fill();
  if ((o.today ?? 0) > 0) caps(ctx, 'TODAY', sx0, sy + 30, o.today, { size: 15, col: GOLD.lit, spacing: .3 });
  ctx.restore();
}

// ======================================================================= THE LEITBILD: THE ROAD to the golden sunrise (thumbnail A)
// roadView(ctx, t, o): full frame, 2.5D. ONE road rises from the bottom of the frame to a golden sun on the horizon; ridges behind,
//   one continuous ground (REGELN §13.11), you tiny in the yellow coat at the road's start.
//   o { cam { x, y, z, fx, fy } (view(): sky d .12, ridges d .3/.55, ground + road d 1) · sun 0..1 (how high / bright the sunrise; .6 = hook,
//   1 = 2050) · cold 0..1 (the road next to ours: steel light, pale sun) · stars 0..1 · you { u (position on the road, 0 = bottom), h, ...du
//   options } | null · milestones 0..1 (posts with year plates: o.years, default [2026, 2027, 2030, 2035, 2040, 2045, 2050]) · levers 0..1 |
//   [8 × 0..1] (railway-switch levers at the right edge at LEVER_YEARS) · throws [8 × 0..1] · travel (seconds of forward motion: the dashes
//   flow toward the camera) · sketch 0..1 (unused here) · a }
//   returns { pt(u) → [x, y, scale] screen point of the road centre at u, uOf(year) }
export const ROAD = { hor: 468, sx: 1010, near: 1150, nx: 860, w0: 980 };
export const uOfYear = (y) => 1 - Math.pow(.07, clamp((y - 2026) / 24, 0, 1.2));
export function roadAt(u) {   // design space (before the camera): centre x, y, half width, perspective scale
  const q = (1 - u) ** 2, x = ROAD.sx + (ROAD.nx - ROAD.sx) * (1 - u) ** 1.5 + 150 * Math.sin(Math.PI * u) * (1 - u);
  return { x, y: ROAD.hor + (ROAD.near - ROAD.hor) * q, hw: (ROAD.w0 * q + 3) / 2, s: q * .92 + .04 };
}
export function roadView(ctx, t, o = {}) {
  const c = o.cam || {}, sun = o.sun ?? .65, cold = clamp(o.cold ?? 0), a = o.a ?? 1; if (a <= 0) return null;
  const cm = (warm, coldc) => mixHex(warm, coldc, cold);
  const sunCol = cm(SUN.gold, COLD.lit), sunCore = cm(SUN.core, COLD.core), sy = ROAD.hor + 34 - 120 * sun;
  ctx.save(); ctx.globalAlpha *= a;
  // sky (far): night → indigo → violet → gold haze at the horizon
  view(ctx, c, .12, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, ROAD.hor + 40, [[0, P.night0], [.38, cm(P.ind1, P.ind0)], [.68, cm(VIOLET.b, NIGHT.d)], [.88, cm(mixHex(VIOLET.c, SUN.deep, .45 * sun + .15), COLD.deep)], [1, cm(mixHex(SUN.haze, SUN.hot, sun * .5), COLD.base)]]);
    ctx.fillRect(-W, -H, W * 3, ROAD.hor + H + 60);
    stars(ctx, 95, 120, t, [-200, -150, W + 200, ROAD.hor - 160], .55 * (o.stars ?? 1) * (1 - .6 * sun));
    // the sun: a disc half over the horizon, a wide halo, a few long soft rays (grain does the falloff, no hard rays)
    halo(ctx, ROAD.sx, sy, 760, .34 + .2 * sun, rgba(sunCol, 1), sunCore);
    halo(ctx, ROAD.sx, sy, 260, .5 + .3 * sun, rgba(cm(SUN.hot, COLD.core), 1), sunCore);
    ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, ROAD.hor + H + 2); ctx.clip();
    const br = 1 + .012 * Math.sin(t * .9); ctx.fillStyle = rad(ctx, ROAD.sx, sy, 92 * br, [[0, sunCore], [.7, cm(SUN.hot, COLD.core)], [1, sunCol]]); ctx.beginPath(); ctx.arc(ROAD.sx, sy, 92 * br, 0, 7); ctx.fill();
    ctx.restore();
  });
  // ridges (rim-lit by the sun): far and mid
  const ridge = (d, seed, base, amp, col, rim) => view(ctx, c, d, () => {
    const r = prng(seed), pts = []; for (let x = -500; x <= W + 500; x += 60) pts.push([x, base - amp * (.4 + .6 * Math.abs(Math.sin(x * .0021 + seed))) * (.7 + .3 * r()) * (1 - .55 * Math.exp(-(((x - ROAD.sx) / 380) ** 2)))]);
    ctx.beginPath(); ctx.moveTo(-500, H * 2); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W + 500, H * 2); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, base - amp, 0, base + 140, [[0, col], [1, mixHex(col, P.night0, .5)]]); ctx.fill();
    ctx.strokeStyle = rgba(rim, .55); ctx.lineWidth = 2; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  });
  ridge(.3, 7, ROAD.hor + 6, 70, cm(mixHex(VIOLET.a, P.ind1, .3), NIGHT.d), cm(SUN.hot, COLD.lit));
  ridge(.55, 13, ROAD.hor + 40, 60, cm(mixHex(P.ind1, VIOLET.a, .4), NIGHT.c), cm(SUN.gold, COLD.base));
  // the ground and the road (d 1): one surface
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, ROAD.hor + 20, 0, H + 300, [[0, cm(mixHex(P.ind1, SUN.deep, .25 * sun), NIGHT.d)], [.3, cm(P.ind0, NIGHT.b)], [1, P.night0]]);
    ctx.beginPath(); ctx.moveTo(-W, ROAD.hor + 52); for (let x = -W; x <= W * 2; x += 80) ctx.lineTo(x, ROAD.hor + 52 + 10 * Math.sin(x * .004)); ctx.lineTo(W * 2, H * 3); ctx.lineTo(-W, H * 3); ctx.closePath(); ctx.fill();
    // furrows converging to the sun (very faint)
    ctx.strokeStyle = rgba(cm(SUN.gold, COLD.base), .05); ctx.lineWidth = 2;
    for (let i = -9; i <= 9; i++) { if (Math.abs(i) < 2) continue; ctx.beginPath(); ctx.moveTo(ROAD.sx + i * 30, ROAD.hor + 60); ctx.lineTo(ROAD.sx + i * 520, H + 200); ctx.stroke(); }
    // road surface
    const L = [], R = []; for (let i = 0; i <= 80; i++) { const u = -.08 + i / 80 * 1.06; const p = roadAt(Math.min(u, .985)); L.push([p.x - p.hw, p.y]); R.push([p.x + p.hw, p.y]); }
    ctx.beginPath(); L.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); R.reverse().forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, ROAD.hor, 0, H + 80, [[0, cm(mixHex(SUN.hot, SUN.gold, .4), COLD.lit)], [.07, cm(mixHex(SUN.deep, VIOLET.c, .4), COLD.base)], [.3, cm(mixHex(VIOLET.a, NIGHT.d, .5), NIGHT.d)], [1, cm(NIGHT.c, NIGHT.b)]]); ctx.fill();
    // the sun's reflection along the road's crown
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const p = roadAt(i / 60 * .985); ctx.lineTo(p.x - p.hw * .22, p.y); } for (let i = 60; i >= 0; i--) { const p = roadAt(i / 60 * .985); ctx.lineTo(p.x + p.hw * .22, p.y); } ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, ROAD.hor, 0, H, [[0, rgba(sunCore, .5 * (.5 + sun / 2))], [.25, rgba(sunCol, .12)], [1, rgba(sunCol, 0)]]); ctx.fill(); ctx.restore();
    // edge lines + dashed centre line, the dashes flow toward the camera with o.travel
    ctx.strokeStyle = rgba(cm(SUN.hot, COLD.lit), .45); ctx.lineWidth = 2.5;
    for (const sgn of [-1, 1]) { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const p = roadAt(i / 60 * .985); ctx.lineTo(p.x + sgn * p.hw * .94, p.y); } ctx.stroke(); }
    const trv = (o.travel ?? 0) * .9;
    for (let n = 0; n < 60; n++) { const d0 = 1 + n * .55 - (trv % .55), d1 = d0 + .26; const u0 = 1 - 1 / d0, u1 = 1 - 1 / d1; if (u0 < 0 || u1 > .975) continue;
      const p0 = roadAt(u0), p1 = roadAt(u1); ctx.fillStyle = rgba(cm(SUN.core, COLD.core), .75 * clamp(p0.s * 3)); ctx.beginPath(); ctx.moveTo(p0.x - 4 * p0.s - 1, p0.y); ctx.lineTo(p0.x + 4 * p0.s + 1, p0.y); ctx.lineTo(p1.x + 4 * p1.s + .5, p1.y); ctx.lineTo(p1.x - 4 * p1.s - .5, p1.y); ctx.closePath(); ctx.fill(); }
    // milestones (left side) and levers (right side): far first
    const yrs = o.years || [2026, 2027, 2030, 2035, 2040, 2045, 2050], ms = o.milestones ?? 0;
    const items = [];
    if (ms > 0) yrs.forEach((yr, i) => items.push({ u: uOfYear(yr), f: () => { const p = roadAt(uOfYear(yr)), k = clamp(ms * yrs.length - i); if (k <= 0) return; milestone(ctx, p.x - p.hw - 30 * p.s - 6, p.y, 170 * p.s + 14, String(yr), k, { cold }); } }));
    const lv = o.levers ?? 0;
    LEVER_YEARS.forEach((yr, i) => { const k = Array.isArray(lv) ? lv[i] : clamp(lv * 8 - i); if (!(k > 0)) return; items.push({ u: uOfYear(yr), f: () => { const p = roadAt(uOfYear(yr)); lever(ctx, p.x + p.hw + 60 * p.s + 5, p.y, 260 * p.s + 12, t, { a: clamp(k * 2), throw: (o.throws || [])[i] ?? 0, lit: (o.lit || [])[i] ?? .4, n: i + 1, cold, small: p.s < .2 }); } }); });
    items.sort((p, q) => q.u - p.u).forEach((it) => it.f());
    // you, at the road's start (from behind, looking toward the sun)
    if (o.you) { const p = roadAt(o.you.u ?? .02); you(ctx, p.x + (o.you.dx ?? -40), p.y + (o.you.dy ?? -6), o.you.h ?? 150, { view: 'back', look: .25, light: 1, back: .8, ...o.you }); }
  });
  ctx.restore();
  return { pt: (u) => { const p = roadAt(u); const v = viewPt(c, 1, p.x, p.y); return [v[0], v[1], p.s * v[2]]; }, uOf: uOfYear };
}
// milestone(ctx, x, y, h, label, u, o): a slim post standing on the ground at (x, y) with a year plate (Inter caps) at the top. o { cold, a }
export function milestone(ctx, x, y, h, label, u = 1, o = {}) {
  if (u <= 0) return; const k = expoOut(clamp(u)), hh = h * k, pw = Math.max(16, h * .42), ph = Math.max(8, h * .2), col = mixHex(GOLD.lit, COLD.lit, o.cold ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.fillStyle = mixHex(NIGHT.d, P.night0, .2); ctx.fillRect(x - Math.max(1, h * .02), y - hh, Math.max(2, h * .04), hh);
  ctx.fillStyle = rgba(NIGHT.a, .95); ctx.beginPath(); ctx.roundRect(x - pw / 2, y - hh - ph, pw, ph, ph * .2); ctx.fill();
  ctx.strokeStyle = rgba(col, .8); ctx.lineWidth = Math.max(1, h * .012); ctx.stroke();
  if (ph > 9) T(ctx, label, x, y - hh - ph * .26, { size: ph * .62, weight: 600, col, align: 'center', spacing: .06 });
  ctx.restore();
}

// lever(ctx, x, y, h, t, o): ONE railway-switch lever standing on the ground at (x, y) (bottom centre), height h. A ground plate, a notched
//   quadrant, the arm with a grip; thrown = the arm swings from back (left) to forward (right). o { throw 0..1, lit 0..1 (gold glow on the
//   grip = this switch is in focus / thrown), n (number on the plate), cold 0..1, stuck 0..1 (a tremor, it does not move: switch 8),
//   small (true: no notches / number), a }. Returns { grip: [x, y], pivot: [x, y] }.
export function lever(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const thr = clamp(o.throw ?? 0), lit = clamp(o.lit ?? 0), cold = o.cold ?? 0;
  const ang = lerp(-.48, .48, sineIO(thr)) + (o.stuck ? .02 * Math.sin(t * 23) * o.stuck : 0) + .006 * Math.sin(t * 1.3 + x);
  const px = x, py = y - h * .14, L = h * .86, gx = px + Math.sin(ang) * L, gy = py - Math.cos(ang) * L, metal = mixHex(NIGHT.d, COLD.deep, .3 + .3 * cold);
  const col = mixHex(GOLD.lit, COLD.lit, cold);
  ctx.save(); ctx.globalAlpha *= a;
  if (lit > 0) halo(ctx, gx, gy, h * .5, .35 * lit, rgba(col, 1), mixHex(col, '#ffffff', .5));
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + h * .01, h * .34, h * .035, 0, 0, 7); ctx.fill();
  ctx.fillStyle = metal; ctx.beginPath(); ctx.roundRect(x - h * .3, y - h * .07, h * .6, h * .07, h * .015); ctx.fill();
  ctx.fillStyle = rgba(col, .25 + .3 * lit); ctx.fillRect(x - h * .3, y - h * .07, h * .6, Math.max(1, h * .008));
  // quadrant (an arc frame with notches) the arm runs along
  ctx.strokeStyle = mixHex(metal, NIGHT.edge, .5); ctx.lineWidth = Math.max(2, h * .035); ctx.beginPath(); ctx.arc(px, py, h * .42, -Math.PI / 2 - .6, -Math.PI / 2 + .6); ctx.stroke();
  if (!o.small) for (const q of [-.48, 0, .48]) { const qx = px + Math.sin(q) * h * .42, qy = py - Math.cos(q) * h * .42; ctx.fillStyle = rgba(col, .35 + .4 * lit * (Math.abs(q - ang) < .2 ? 1 : .3)); ctx.beginPath(); ctx.arc(qx, qy, Math.max(1.5, h * .018), 0, 7); ctx.fill(); }
  // the arm (tapered) and the grip
  ctx.strokeStyle = mixHex(metal, col, .25 + .35 * lit); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2.5, h * .05); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(gx, gy); ctx.stroke();
  ctx.fillStyle = mixHex(mixHex(P.cream, GOLD.base, .4), COLD.lit, cold); ctx.save(); ctx.translate(gx, gy); ctx.rotate(ang); ctx.beginPath(); ctx.roundRect(-h * .075, -h * .05, h * .15, h * .1, h * .03); ctx.fill(); ctx.restore();
  ctx.fillStyle = metal; ctx.beginPath(); ctx.arc(px, py, Math.max(2.5, h * .05), 0, 7); ctx.fill();
  if (o.n && !o.small && h > 70) T(ctx, String(o.n), x, y - h * .015, { size: h * .055, weight: 700, col: rgba(col, .9), align: 'center' });
  ctx.restore(); return { grip: [gx, gy], pivot: [px, py] };
}

// switchCard(ctx, t, o): THE SWITCH CARD (REGELN §13.12: every switch gets a big card + a strip that counts). o { n (1..8), name, line
//   (defaults from SWITCHES[n-1]), x, y (top left, default 560, 300), w (800), u 0..1 (in), out 0..1, a }. Gold rim on night blue; a lever
//   icon at the left that throws as the card lands; 8 pips at the bottom (done = gold, this one = big). Returns [x, y, w, h].
export function switchCard(ctx, t, o = {}) {
  const S = SWITCHES[(o.n ?? 1) - 1], name = o.name ?? S.name, line = o.line ?? S.line, u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return null;
  const w = o.w ?? 820, x = o.x ?? (W - w) / 2, y = o.y ?? 300, nameLines = wrap(name, 64, w - 280), h = 190 + nameLines.length * 72, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - out) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40 - quartIO(out) * 30);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 16); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke();
  lever(ctx, x + 110, y + h - 60, 150, t, { throw: span(u, .45, 1), lit: 1, n: S.n });
  caps(ctx, `SWITCH ${S.n} OF 8`, x + 220, y + 70, span(u, .1, .6), { size: 24, col: GOLD.lit, spacing: .24 });
  nameLines.forEach((ln, i) => big(ctx, ln, x + 220, y + 150 + i * 72, 64, span(u, .2 + i * .1, .8 + i * .1)));
  caps(ctx, line, x + 220, y + 150 + (nameLines.length - 1) * 72 + 56, span(u, .4, 1), { size: 19, col: INK.sub, spacing: .14 });
  for (let i = 0; i < 8; i++) { const cx = x + 220 + i * 30, cy = y + h - 30, on = i < S.n, cur = i === S.n - 1; ctx.fillStyle = cur ? GOLD.core : on ? rgba(GOLD.lit, .8) : rgba(INK.sub, .35); ctx.beginPath(); ctx.arc(cx, cy, cur ? 7 : 4.5, 0, 7); ctx.fill(); }
  ctx.restore(); return [x, y, w, h];
}

// mapX(year, x0, x1): the road map's year scale. SCHEMATIC on purpose (it is a map of decisions, not a data axis): the decade 2026-2036
//   takes 62 % of the width so the eight levers have room; 2036-2050 the rest. The year labels under the road make the scale visible.
export const mapX = (yr, x0 = 150, x1 = 1770) => (yr <= 2036 ? lerp(x0, lerp(x0, x1, .62), (yr - 2026) / 10) : lerp(lerp(x0, x1, .62), x1, (yr - 2036) / 14));
// roadMap(ctx, t, o): THE ROAD MAP, the film's explainer clock (side view, flat): one road band from x0 to x1 at y, years 2026 → 2050 under
//   it, a small sun beyond 2050, the eight levers standing on it at LEVER_YEARS. o {
//   x0 (150), x1 (1770), y (640), u 0..1 (the road draws in left→right) · ticks 0..1 · sun 0..1 · cold 0..1 ·
//   levers 0..1 | [8] (appear) · lit [8] · throws [8] · tags [8 × 0..1] (price tags hang from the grips; tagScale grows with the year: cheap
//   early, expensive late; tagText [8] optional short caps line) · dim [[y0, y1, 0..1]] (a stretch of years goes dark) ·
//   bracket { y0, y1, u, label } (above the levers) · now (year: a gold dot + the road behind it lit) · you 0..1 (you walk at `now`) ·
//   leverY (2027-2035 positions override, e.g. to slide them together) · labels [8 × string | null] (a caps label under a lever: A PARENT) · a }
//   returns { X(year), grip(i) → [x, y] }
export function roadMap(ctx, t, o = {}) {
  const x0 = o.x0 ?? 150, x1 = o.x1 ?? 1770, y = o.y ?? 640, a = o.a ?? 1, cold = clamp(o.cold ?? 0), u = clamp(o.u ?? 1);
  const X = (yr) => mapX(yr, x0, x1), xe = lerp(x0, x1, sineIO(u)), col = mixHex(GOLD.lit, COLD.lit, cold), res = { X, grips: [] };
  if (a <= 0) return res; ctx.save(); ctx.globalAlpha *= a;
  // the sun beyond 2050 (a half disc on the road's horizon line)
  const sn = o.sun ?? .8; if (sn > 0) { halo(ctx, x1 + 70, y - 6, 380, .32 * sn, rgba(mixHex(SUN.gold, COLD.lit, cold), 1), SUN.core); ctx.save(); ctx.beginPath(); ctx.rect(x1 - 200, y - 200, 600, 200); ctx.clip(); ctx.fillStyle = rad(ctx, x1 + 70, y, 54, [[0, SUN.core], [1, mixHex(SUN.hot, COLD.lit, cold)]]); ctx.globalAlpha *= sn; ctx.beginPath(); ctx.arc(x1 + 70, y, 54 * (1 + .01 * Math.sin(t)), 0, 7); ctx.fill(); ctx.restore(); }
  // the road band: dark, gold edges, a dashed centre line that flows toward the future
  const th = 46;
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x0 + 8, y + 12, xe - x0, th);
  ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, NIGHT.c], [.85, mixHex(NIGHT.c, mixHex(SUN.deep, COLD.base, cold), .35)], [1, mixHex(NIGHT.d, mixHex(SUN.gold, COLD.lit, cold), .5)]]); ctx.fillRect(x0, y, xe - x0, th);
  ctx.fillStyle = rgba(col, .6); ctx.fillRect(x0, y, xe - x0, 2); ctx.fillRect(x0, y + th - 2, xe - x0, 2);
  ctx.fillStyle = rgba(P.cream, .55); for (let xx = x0 + ((t * 40) % 60); xx < xe - 20; xx += 60) ctx.fillRect(xx, y + th / 2 - 1.5, 26, 3);
  // the travelled part (up to `now`) glows
  if (o.now != null) { const nx = Math.min(xe, X(o.now)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 20, 0, y + th + 20, [[0, rgba(col, 0)], [.5, rgba(col, .16)], [1, rgba(col, 0)]]); ctx.fillRect(x0, y - 20, nx - x0, th + 40); ctx.restore();
    halo(ctx, nx, y + th / 2, 40, .6, rgba(col, 1), GOLD.core); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(nx, y + th / 2, 6, 0, 7); ctx.fill();
    if ((o.you ?? 0) > 0) you(ctx, nx - 6, y + th * .62, 74, { pose: 'walk', walk: t * 5, dir: 1, a: o.you }); }
  // year ticks and labels
  const tk = o.ticks ?? 1; if (tk > 0) for (let yr = 2026; yr <= 2050; yr++) { const k = clamp(tk * 25 - (yr - 2026)); if (k <= 0 || X(yr) > xe + 2) continue; const big5 = yr % 5 === 0 || yr === 2026 || yr === 2027;
    ctx.fillStyle = rgba(INK.sub, (big5 ? .7 : .35) * k); ctx.fillRect(X(yr) - 1, y + th + 6, 2, big5 ? 14 : 7);
    if (big5) caps(ctx, String(yr), X(yr), y + th + 46, k, { size: 20, col: P.cream, align: 'center', spacing: .06 }); }
  // dimmed stretches (NOT THE FORTIES)
  for (const [ya, yb, k] of o.dim || []) if (k > 0) { ctx.fillStyle = rgba(P.night0, .62 * k); ctx.fillRect(X(ya) - 6, y - 260, X(yb) - X(ya) + 12, th + 330); }
  // levers + price tags
  const lv = o.levers ?? 0, ly = o.leverY || LEVER_YEARS;
  ly.forEach((yr, i) => {
    const k = Array.isArray(lv) ? lv[i] : clamp(lv * 8 - i); if (!(k > 0)) return; const lx = X(yr) + (o.spread ? (i % 2 ? 14 : -14) : 0);
    const r = lever(ctx, lx, y + 4, 150, t, { a: clamp(k * 2), throw: (o.throws || [])[i] ?? 0, lit: (o.lit || [])[i] ?? .35, n: i + 1, cold });
    res.grips[i] = r.grip;
    const tg = (o.tags || [])[i] ?? 0; if (tg > 0) priceTag(ctx, r.grip[0] + 6, r.grip[1] + 6, (o.tagScale ? o.tagScale[i] : 30 + 34 * (yr - 2027) / 8), t, { u: tg, n: i + 1, lines: o.tagText ? [o.tagText[i]] : null, mini: !o.tagText });
    const lb = (o.labels || [])[i]; if (lb) caps(ctx, lb, lx, y + th + 86 + (i % 2) * 30, k, { size: 17, col: GOLD.lit, align: 'center' });
  });
  const br = o.bracket; if (br && br.u > 0) { const bx0 = X(br.y0), bx1 = X(br.y1), by = y - 210, e = sineIO(br.u); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx0, by + 16); ctx.lineTo(bx0, by); ctx.lineTo(lerp(bx0, bx1, e), by); if (e > .98) ctx.lineTo(bx1, by + 16); ctx.stroke();
    if (br.label) caps(ctx, br.label, (bx0 + bx1) / 2, by - 18, span(br.u, .4, 1), { size: 22, col: GOLD.lit, align: 'center' }); }
  ctx.restore(); res.grip = (i) => res.grips[i]; return res;
}

// priceTag(ctx, x, y, w, t, o): a luggage tag hanging from (x, y) (a grip, a nail) on a short string, swinging gently. Cream paper,
//   indigo ink, a grommet hole. o { u 0..1 (drops in on its string, settles with a swing), n (PRICE TAG n), title, lines [caps lines,
//   wrapped], mini (true: only the n, for tags at map scale), swing (amount, 1), a }. Returns the tag's centre [x, y].
export function priceTag(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const e = expoOut(u), mini = o.mini, s = w / 300;
  const lines = mini ? [] : (o.lines || []).flatMap((l) => (l ? wrap(l, 22 * s, w - 60 * s, false, 600) : []));
  const h = mini ? w * .62 : (110 + (o.title ? 64 : 0) + lines.length * 34) * s, str = 30 * s + 10;
  const ang = (.22 * (1 - e) * Math.sin(u * 14) + .05 * Math.sin(t * 1.1 + x * .01)) * (o.swing ?? 1);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = Math.max(1, 2 * s); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, str); ctx.stroke();
  ctx.translate(0, str + (1 - e) * -20);
  const c = Math.min(w, h) * .18;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.moveTo(-w / 2 + c + 6, 8); ctx.lineTo(w / 2 - c + 6, 8); ctx.lineTo(w / 2 + 6, c + 8); ctx.lineTo(w / 2 + 6, h + 8); ctx.lineTo(-w / 2 + 6, h + 8); ctx.lineTo(-w / 2 + 6, c + 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.moveTo(-w / 2 + c, 0); ctx.lineTo(w / 2 - c, 0); ctx.lineTo(w / 2, c); ctx.lineTo(w / 2, h); ctx.lineTo(-w / 2, h); ctx.lineTo(-w / 2, c); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.arc(0, c * .8, Math.max(2, 7 * s), 0, 7); ctx.fill(); ctx.fillStyle = mixHex(PAPER.ink, P.night0, .4); ctx.beginPath(); ctx.arc(0, c * .8, Math.max(1, 4 * s), 0, 7); ctx.fill();
  if (mini) { if (w > 26) T(ctx, String(o.n ?? ''), 0, h * .78, { size: w * .36, weight: 700, col: PAPER.ink, align: 'center' }); }
  else {
    let yy = c * .8 + 46 * s; T(ctx, `PRICE TAG${o.n ? ' ' + o.n : ''}`, 0, yy, { size: 17 * s, weight: 700, col: PAPER.ink2, align: 'center', spacing: .2 });
    if (o.title) { yy += 56 * s; T(ctx, o.title, 0, yy, { size: 40 * s, serif: true, col: PAPER.ink, align: 'center' }); }
    yy += 22 * s; ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(-w / 2 + 30 * s, yy, w - 60 * s, 1.5);
    lines.forEach((ln, i) => T(ctx, ln, 0, yy + 36 * s + i * 34 * s, { size: 22 * s, weight: 600, col: PAPER.ink, align: 'center', spacing: .06, a: o.lineU ? clamp(o.lineU[i] ?? 1) : 1 }));
  }
  ctx.restore(); return [x, y + str + h / 2];
}

// bill(ctx, x, y, w, t, o): YOUR BILL, a receipt that rolls out downward from (x, y) (top centre). Header YOUR BILL (serif), then lines that
//   type in one by one with dotted leaders (NO amounts: the film puts no number on anyone's bill), an optional total. o { roll 0..1 (how far
//   it is unrolled), lines [{ text, u }], total { text, u }, mine (index of the line marked with your tiny yellow figure, -1 none), a }
export function bill(ctx, x, y, w, t, o = {}) {
  const roll = clamp(o.roll ?? 1); if (roll <= 0) return null; const n = (o.lines || []).length, full = 170 + Math.max(4, n) * 64 + (o.total ? 90 : 0), h = full * sineIO(roll), x0 = x - w / 2;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(drift(t, 2, 3), 0);
  ctx.fillStyle = mixHex(NIGHT.d, P.night0, .2); ctx.beginPath(); ctx.roundRect(x0 - 24, y - 22, w + 48, 30, 12); ctx.fill();   // the roll's slot
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - 40, y, w + 80, h + 30); ctx.clip();
  const zig = (yy) => { ctx.lineTo(x0 + w, yy); for (let i = 0; i <= 24; i++) ctx.lineTo(x0 + w - i * w / 24, yy + (i % 2 ? 12 : 0)); };
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.moveTo(x0 + 8, y + 10); ctx.lineTo(x0 + w + 8, y + 10); zig(h + y + 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + full, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); zig(y + h); ctx.lineTo(x0, y + h); ctx.closePath(); ctx.fill();
  const yH = y + h - full;   // content moves with the paper (it comes out of the slot)
  T(ctx, 'YOUR BILL', x, yH + 84, { size: 46, serif: true, col: PAPER.ink, align: 'center' });
  ctx.fillStyle = rgba(PAPER.ink, .35); for (let xx = x0 + 30; xx < x0 + w - 30; xx += 14) ctx.fillRect(xx, yH + 116, 7, 2);
  (o.lines || []).forEach((ln, i) => { const k = clamp(ln.u ?? 1); if (k <= 0) return; const yy = yH + 176 + i * 64;
    ctx.save(); ctx.globalAlpha *= clamp(k * 3); T(ctx, ln.text, x0 + 34, yy, { size: 22, weight: 600, col: PAPER.ink, spacing: .08 });
    ctx.fillStyle = rgba(PAPER.ink2, .5); const tw = capsW(ln.text, 22, .08); for (let xx = x0 + 44 + tw; xx < x0 + w - 60; xx += 10) ctx.fillRect(xx, yy - 4, 2.5, 2.5);
    ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + w - 50, yy - 6); ctx.lineTo(x0 + w - 50 + 18 * expoOut(k), yy - 6); ctx.stroke(); ctx.restore();
    if (o.mine === i) you(ctx, x0 + w + 40, yy + 26, 70, { look: .3 }); });
  if (o.total && (o.total.u ?? 1) > 0) { const yy = yH + 176 + Math.max(4, n) * 64 + 20; ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(x0 + 30, yy - 40, w - 60, 2); T(ctx, o.total.text, x, yy + 10, { size: 40, serif: true, col: PAPER.ink, align: 'center', a: clamp((o.total.u ?? 1) * 3) }); }
  ctx.restore(); ctx.restore();
}

// ======================================================================= people, the machine, rooms
// discHead(ctx, x, y, h, t, o): THE MACHINE as a figure (never a robot): a slim tapered steel-blue body standing at (x, y), its head a disc
//   with a cyan ring (base machine() at small scale). o { beam { to: [x, y], u 0..1, through 0..1 } (a beam of cyan light from the chest that
//   reaches for something; through > 0: it passes through without effect), carry 0..1 (holds a crate), dir ±1, a }
export function discHead(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const dir = o.dir ?? 1, body = mixHex(NIGHT.d, COLD.deep, .5);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.ellipse(x, y, h * .2, h * .02, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - h * .16, 0, x + h * .16, 0, [[0, body], [.6, mixHex(body, CYAN.deep, .35)], [1, mixHex(body, P.night0, .4)]]);
  ctx.beginPath(); ctx.moveTo(x - h * .09, y); ctx.lineTo(x - h * .15, y - h * .58); ctx.quadraticCurveTo(x - h * .15, y - h * .7, x, y - h * .71); ctx.quadraticCurveTo(x + h * .15, y - h * .7, x + h * .15, y - h * .58); ctx.lineTo(x + h * .09, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(CYAN.body, .45); ctx.fillRect(x + dir * h * .12 - 1, y - h * .6, 2, h * .5);   // rim light
  if ((o.carry ?? 0) > 0) { ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .3); ctx.fillRect(x + dir * h * .08, y - h * .52, dir * h * .26, h * .2); ctx.fillStyle = rgba(GOLD.lit, .3); ctx.fillRect(x + dir * h * .08, y - h * .52, dir * h * .26, 2); }
  machine(ctx, x, y - h * .84, h * .11, t, { think: .4 });
  const bm = o.beam; if (bm && bm.u > 0) { const sx = x + dir * h * .1, syy = y - h * .52, e = expoOut(bm.u), tx = lerp(sx, bm.to[0], e), ty = lerp(syy, bm.to[1], e);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .25); ctx.lineWidth = h * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx, syy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = rgba(CYAN.core, .85); ctx.lineWidth = Math.max(1.5, h * .012); ctx.beginPath(); ctx.moveTo(sx, syy); ctx.lineTo(tx, ty); ctx.stroke();
    if ((bm.through ?? 0) > 0) { const ex = tx + (tx - sx) * .35 * bm.through, ey = ty + (ty - syy) * .35 * bm.through; ctx.strokeStyle = rgba(CYAN.body, .5 * (1 - bm.through * .5)); ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]); }
    halo(ctx, tx, ty, h * .12, .5, rgba(CYAN.body, 1), CYAN.core); ctx.restore(); }
  ctx.restore();
}

// kitchenTable(ctx, t, o): THE KITCHEN TABLE (switch 1, recurs at H.19, 1.01-1.02, 1.23, 7.10-7.14, 7.35, 7.46-7.49): an evening kitchen,
//   one warm lamp over a table, a window with the night (or the 2050 dusk) behind, you (yellow coat) at the table, a tablet glowing cyan
//   with the assistant's disc, a small switch lever on the table. o { cam (view: wall d .6, table d 1), warm 0..1 (0 = 2027 evening,
//   1 = 2050: lighter, warmer, the window shows dusk), you (true | false | { … du options }), people ['child', 'mother', 'elder'] (indigo
//   silhouettes at the table), tablet 0..1 (screen light), tabletFn(ctx, x, y, w, h) (draws on the screen; default the cyan disc), lever
//   { throw, lit } | null, rent 0..1 (an envelope RENT on the table), lamp 1, a }
//   returns { tablet: [x, y, w, h] (screen, at cam rest), lever: [x, y], lamp: [x, y], you: [x, y] }
export const KT = { gy: 1010, top: 742, x0: 330, x1: 1590, lamp: [960, 250], tablet: [900, 560, 230, 150], lever: [1250, 742], you: 1440 };
export function kitchenTable(ctx, t, o = {}) {
  const c = o.cam || {}, wm = clamp(o.warm ?? 0), a = o.a ?? 1, res = {}; if (a <= 0) return res; const lamp = o.lamp ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .6, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, KT.gy, [[0, mixHex(P.night0, VIOLET.a, .3 + .3 * wm)], [.7, mixHex(P.ind0, mixHex(VIOLET.b, GOLD.shade, .3), wm * .8)], [1, mixHex(P.ind1, GOLD.shade, .25 + .25 * wm)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    // the window (left): night with stars, or the 2050 dusk with the road's sun low
    const wx = 260, wy = 150, ww = 380, wh = 420;
    ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(P.night0, VIOLET.b, wm)], [1, mixHex(P.ind1, SUN.haze, wm * .8)]]); ctx.fillRect(wx, wy, ww, wh);
    stars(ctx, 41, 26, t, [wx, wy, ww, wh * .6], .6 * (1 - wm));
    if (wm > 0) halo(ctx, wx + ww * .6, wy + wh * .9, 200, .5 * wm, rgba(SUN.gold, 1), SUN.core);
    ctx.fillStyle = mixHex(P.night0, NIGHT.a, .5); ctx.fillRect(wx + ww / 2 - 5, wy, 10, wh); ctx.fillRect(wx, wy + wh / 2 - 5, ww, 10);
    ctx.strokeStyle = mixHex(NIGHT.d, GOLD.shade, .3); ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh);
    // a shelf with a plant and books (right)
    ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .2); ctx.fillRect(1380, 330, 360, 12);
    [[1400, 50, 70], [1440, 36, 90], [1482, 44, 64]].forEach(([bx, bw, bh], i) => { ctx.fillStyle = mixHex(NIGHT.d, i === 1 ? STEEL.shade : GOLD.shade, .35); ctx.fillRect(bx, 330 - bh, bw - 6, bh); });
    ctx.fillStyle = mixHex(NIGHT.d, '#3f6b5a', .35); ctx.beginPath(); ctx.ellipse(1640, 290, 44, 40, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(NIGHT.c, GOLD.shade, .3); ctx.fillRect(1620, 300, 40, 30);
  });
  view(ctx, c, 1, () => {
    // the lamp: cord, shade, cone of light onto the table
    const [lx, ly] = KT.lamp; res.lamp = [lx, ly];
    ctx.strokeStyle = rgba(P.night0, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, -200); ctx.lineTo(lx, ly - 40); ctx.stroke();
    if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, KT.top + 40, [[0, rgba(GOLD.lit, .2 * lamp)], [1, rgba(GOLD.lit, .05 * lamp)]]); ctx.beginPath(); ctx.moveTo(lx - 60, ly); ctx.lineTo(lx + 60, ly); ctx.lineTo(lx + 560, KT.top + 30); ctx.lineTo(lx - 560, KT.top + 30); ctx.closePath(); ctx.fill(); ctx.restore();
      halo(ctx, lx, ly + 10, 260, .4 * lamp, rgba(GOLD.lit, 1), GOLD.core); }
    ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .45); ctx.beginPath(); ctx.moveTo(lx - 34, ly - 44); ctx.lineTo(lx + 34, ly - 44); ctx.lineTo(lx + 78, ly + 8); ctx.lineTo(lx - 78, ly + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.ellipse(lx, ly + 8, 70, 9, 0, 0, 7); ctx.fill();
    // people behind the table (the table hides their legs: they read as seated)
    const ppl = o.people || [], spots = { child: [520, 200, 1, false], mother: [720, 270, 1, true], elder: [1580, 260, -1, true] };
    ppl.forEach((k) => { const [px, ph, dir, long] = spots[k] || spots.mother; person(ctx, px, KT.top + 110, ph, { pose: 'stand', dir, long, look: .05 * Math.sin(t * .7 + px), light: 1, back: .4 }); });
    if (o.you !== false) { const yo = typeof o.you === 'object' ? o.you : {}; res.you = [yo.x ?? KT.you, KT.top - 160]; you(ctx, yo.x ?? KT.you, KT.top + 110, yo.h ?? 270, { dir: -1, look: .1 + .03 * Math.sin(t * .8), back: .3, ...yo }); }
    // the table top + front
    ctx.fillStyle = lin(ctx, 0, KT.top, 0, KT.gy, [[0, mixHex(NIGHT.d, GOLD.shade, .55 * lamp)], [.05, mixHex(NIGHT.c, GOLD.shade, .25)], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(KT.x0 + 40, KT.top); ctx.lineTo(KT.x1 - 40, KT.top); ctx.lineTo(KT.x1, KT.top + 40); ctx.lineTo(KT.x0, KT.top + 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mixHex(NIGHT.b, P.night0, .3); ctx.fillRect(KT.x0, KT.top + 40, KT.x1 - KT.x0, 34); ctx.fillRect(KT.x0 + 30, KT.top + 74, 22, KT.gy - KT.top); ctx.fillRect(KT.x1 - 52, KT.top + 74, 22, KT.gy - KT.top);
    ctx.fillStyle = rgba(GOLD.lit, .35 * lamp); ctx.fillRect(KT.x0 + 40, KT.top, KT.x1 - KT.x0 - 80, 2);
    // the tablet, propped up (screen faces the camera a little)
    const [tx, ty, tw, th] = KT.tablet, tb = o.tablet ?? 1; res.tablet = [tx, ty, tw, th];
    ctx.fillStyle = mixHex(NIGHT.a, P.night0, .5); ctx.beginPath(); ctx.roundRect(tx - 10, ty - 10, tw + 20, th + 20, 12); ctx.fill();
    ctx.fillStyle = mixHex(NIGHT.a, CYAN.deep, .45 * tb); ctx.fillRect(tx, ty, tw, th);
    ctx.save(); ctx.beginPath(); ctx.rect(tx, ty, tw, th); ctx.clip(); if (o.tabletFn) o.tabletFn(ctx, tx, ty, tw, th); else if (tb > 0) machine(ctx, tx + tw / 2, ty + th / 2, 24, t, { a: tb, think: .3 }); ctx.restore();
    if (tb > 0) halo(ctx, tx + tw / 2, ty + th / 2, 220, .22 * tb, rgba(CYAN.body, 1), CYAN.core);
    ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.beginPath(); ctx.moveTo(tx + tw * .3, ty + th + 10); ctx.lineTo(tx + tw * .7, ty + th + 10); ctx.lineTo(tx + tw * .62, KT.top + 6); ctx.lineTo(tx + tw * .38, KT.top + 6); ctx.closePath(); ctx.fill();
    if ((o.rent ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.rent; ctx.translate(760, KT.top + 18); ctx.rotate(-.06); ctx.fillStyle = PAPER.body; ctx.fillRect(-80, -26, 160, 52); ctx.strokeStyle = rgba(PAPER.ink2, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-80, -26); ctx.lineTo(0, 6); ctx.lineTo(80, -26); ctx.stroke(); T(ctx, 'RENT', 0, 20, { size: 16, weight: 700, col: PAPER.ink, align: 'center', spacing: .2 }); ctx.restore(); }
    if (o.lever !== null) { const lv = o.lever || {}; res.lever = lever(ctx, KT.lever[0], KT.lever[1] + 4, lv.h ?? 120, t, { throw: lv.throw ?? 0, lit: lv.lit ?? .5, n: 1 })?.grip; }
  });
  ctx.restore(); return res;
}

// council(ctx, t, o): A CITY COUNCIL: a long table seen from the front, upright silhouettes behind it, one hand goes up (o.hand 0..1 for
//   seat o.who), a small lever on the table throws (o.throw). o { cam, n (7), who (3), hand, throw, label 0..1 (A CITY COUNCIL), map 0..1
//   (a town map on the wall behind; parcels colour with o.parcels 0..1: LEASE, NEVER SELL), a }
export function council(ctx, t, o = {}) {
  const c = o.cam || {}, n = o.n ?? 7; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .6, () => { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.7, P.ind0], [1, P.ind1]]); ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 960, 300, 700, .25, rgba(P.blue0, 1), STEEL.lit);
    if ((o.map ?? 0) > 0) { ctx.save(); ctx.globalAlpha *= o.map; ctx.fillStyle = rgba(NIGHT.a, .9); ctx.fillRect(560, 110, 800, 360); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.strokeRect(560, 110, 800, 360); const r = prng(9);
      for (let i = 0; i < 40; i++) { const px = 580 + (i % 10) * 78, py = 130 + Math.floor(i / 10) * 84, own = r() < .35; ctx.fillStyle = own ? mixHex(NIGHT.d, GOLD.lit, clamp((o.parcels ?? 0) * 3 - i * .05)) : mixHex(NIGHT.c, STEEL.shade, .3); ctx.fillRect(px, py, 66, 70); } ctx.restore(); } });
  view(ctx, c, 1, () => {
    for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * 190, me = i === (o.who ?? 3); person(ctx, x, 700, 250, { dir: x < 960 ? 1 : -1, long: i % 2 === 0, light: 1, back: .3, look: .05, armR: me ? [lerp(.1, 2.9, expoOut(o.hand ?? 0)), lerp(.05, 3.05, expoOut(o.hand ?? 0))] : undefined }); }
    ctx.fillStyle = lin(ctx, 0, 690, 0, 1080, [[0, mixHex(NIGHT.d, STEEL.shade, .3)], [.06, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(140, 690, 1640, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(140, 690, 1640, 2);
    lever(ctx, 1500, 694, 110, t, { throw: o.throw ?? 0, lit: .4 + .6 * (o.throw ?? 0), n: o.n_lever ?? 3 });
  });
  if ((o.label ?? 0) > 0) caps(ctx, o.text ?? 'A CITY COUNCIL', 960, 820, o.label, { size: 30, col: P.cream, align: 'center', spacing: .24 });
  ctx.restore();
}
// parliament(ctx, t, o): A PARLIAMENT: a hemicycle of small upright figures in 5 curved rows around a lectern (no flags, no emblem), hands
//   go up across the rows with o.hands 0..1; a lever in front throws with o.throw. o { cam, hands, throw, label, a }
export function parliament(ctx, t, o = {}) {
  const c = o.cam || {}; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .5, () => { ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [1, P.ind0]]); ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 960, 760, 900, .3, rgba(P.blue0, 1), STEEL.lit); });
  view(ctx, c, 1, () => {
    const cx = 960, cy = 980, r = prng(3);
    for (let row = 4; row >= 0; row--) { const R = 330 + row * 120, m = 9 + row * 4;
      ctx.strokeStyle = mixHex(NIGHT.d, STEEL.shade, .25); ctx.lineWidth = 22; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = Math.PI * (.05 + .9 * k / 40), x = cx - Math.cos(q) * R * 1.45, y = cy - Math.sin(q) * R * .62 + 8; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      ctx.strokeStyle = rgba(STEEL.lit, .25); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = Math.PI * (.05 + .9 * k / 40), x = cx - Math.cos(q) * R * 1.45, y = cy - Math.sin(q) * R * .62 - 3; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let k = 0; k < m; k++) { const q = Math.PI * (.08 + .84 * k / (m - 1)), x = cx - Math.cos(q) * R * 1.45, y = cy - Math.sin(q) * R * .62; const s = 46 + row * 4;
      const up = clamp((o.hands ?? 0) * 1.6 - r() * .6) > .5; ctx.fillStyle = mixHex(P.blue2, STEEL.lit, .15 + .1 * row / 4); ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - s * .24, y); ctx.lineTo(x - s * .2, y - s * .5); ctx.quadraticCurveTo(x, y - s * .64, x + s * .2, y - s * .5); ctx.lineTo(x + s * .24, y); ctx.closePath(); ctx.fill();
        if (up) { ctx.strokeStyle = mixHex(P.blue2, GOLD.lit, .5); ctx.lineWidth = s * .09; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + s * .18, y - s * .5); ctx.lineTo(x + s * .26, y - s * 1.05); ctx.stroke(); } } }
    ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.beginPath(); ctx.roundRect(cx - 70, 860, 140, 120, 8); ctx.fill(); ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(cx - 70, 860, 140, 2);
    lever(ctx, cx + 260, 990, 140, t, { throw: o.throw ?? 0, lit: .4 + .6 * (o.throw ?? 0), n: o.n_lever ?? 2 });
  });
  if ((o.label ?? 0) > 0) caps(ctx, o.text ?? 'A PARLIAMENT', 960, 160, o.label, { size: 30, col: P.cream, align: 'center', spacing: .24 });
  ctx.restore();
}

// street2050(ctx, t, o): THE STREET AT THE END OF THE ROAD (H.03-H.09, 7.17-7.19, 7.40): an evening residential street seen slightly from
//   above, a row of houses with warm windows, round trees, small upright people in front, the sky gold over violet; low in the sky the
//   machine as a calm large cyan disc; small disc-head machines carry crates in the back. o { cam (view: sky .15, houses 1, front 1.25),
//   machine 0..1, helpers 0..1, people 0..1, yours 0..1 (one door glows, you in front of it), sketch 0..1 (everything drains into a dashed
//   outline: NO GUARANTEE), a }. Returns { door: [x, y] (your door), disc: [x, y, r] }
export const ST = { gy: 800, yours: 3 };
export function street2050(ctx, t, o = {}) {
  const c = o.cam || {}, sk = clamp(o.sketch ?? 0), a = o.a ?? 1, res = {}; if (a <= 0) return res; const solid = 1 - sk;
  ctx.save(); ctx.globalAlpha *= a;
  view(ctx, c, .15, () => {
    ctx.fillStyle = lin(ctx, 0, -200, 0, ST.gy, [[0, P.night0], [.45, VIOLET.a], [.8, mixHex(VIOLET.c, SUN.deep, .5)], [1, SUN.haze]]); ctx.globalAlpha = a * (.35 + .65 * solid); ctx.fillRect(-W, -H, W * 3, H * 2); ctx.globalAlpha = a;
    stars(ctx, 205, 50, t, [-100, -100, W + 100, 300], .35);
    halo(ctx, 760, ST.gy - 40, 700, .35 * solid, rgba(SUN.gold, 1), SUN.core);
    const m = o.machine ?? 0; res.disc = [1430, 250, 74]; if (m > 0) machine(ctx, 1430, 250, 74, t, { a: m * (.4 + .6 * solid), think: .15 });
  });
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, ST.gy - 10, 0, H + 200, [[0, mixHex(P.ind1, SUN.deep, .3)], [.3, P.ind0], [1, P.night0]]); ctx.globalAlpha = a * (.25 + .75 * solid); ctx.fillRect(-W, ST.gy - 10, W * 3, H * 2); ctx.globalAlpha = a;
    const r = prng(50), houses = []; let x = -60; for (let i = 0; i < 8; i++) { const w = 200 + r() * 90, h = 170 + r() * 70; houses.push([x, w, h]); x += w + 30 + r() * 30; }
    houses.forEach(([hx, hw, hh], i) => {
      const roof = hh * .45, base = ST.gy, top = base - hh, mine = i === ST.yours;
      const path = () => { ctx.beginPath(); ctx.moveTo(hx, base); ctx.lineTo(hx, top); ctx.lineTo(hx + hw / 2, top - roof); ctx.lineTo(hx + hw, top); ctx.lineTo(hx + hw, base); ctx.closePath(); };
      if (solid > 0) { ctx.save(); ctx.globalAlpha *= solid; path(); ctx.fillStyle = lin(ctx, hx, 0, hx + hw, 0, [[0, mixHex(P.ind1, VIOLET.b, .4)], [1, mixHex(P.ind0, P.night0, .3)]]); ctx.fill();
        ctx.fillStyle = rgba(SUN.hot, .35); ctx.beginPath(); ctx.moveTo(hx, top); ctx.lineTo(hx + hw / 2, top - roof); ctx.lineTo(hx + hw / 2 + 4, top - roof + 4); ctx.lineTo(hx + 4, top + 2); ctx.closePath(); ctx.fill();
        for (let k = 0; k < 2; k++) { const wx = hx + hw * (.18 + k * .46), wy = top + hh * .2, ww = hw * .2, wh = hh * .24, fl = .8 + .2 * Math.sin(t * .7 + i * 2 + k); ctx.fillStyle = rgba(GOLD.lit, .75 * fl); ctx.fillRect(wx, wy, ww, wh); halo(ctx, wx + ww / 2, wy + wh / 2, ww * 1.4, .18 * fl, rgba(GOLD.lit, 1), GOLD.core); }
        const dl = mine ? .6 + .4 * (o.yours ?? 0) : .45; ctx.fillStyle = rgba(mixHex(GOLD.base, GOLD.core, mine ? (o.yours ?? 0) : 0), dl); ctx.fillRect(hx + hw * .42, base - hh * .42, hw * .16, hh * .42);
        if (mine && (o.yours ?? 0) > 0) halo(ctx, hx + hw * .5, base - hh * .2, 160, .4 * o.yours, rgba(GOLD.lit, 1), GOLD.core);
        ctx.restore(); }
      if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; path(); ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 10; ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
      if (mine) res.door = viewPt(c, 1, hx + hw * .5, base);
      // a tree between houses
      if (i % 2 === 1 && solid > 0) { ctx.save(); ctx.globalAlpha *= solid; const tx = hx + hw + 15, ts = 60 + 20 * Math.sin(i); ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3); ctx.fillRect(tx - 4, base - ts * .8, 8, ts * .8); ctx.fillStyle = mixHex(P.ind1, VIOLET.a, .5); ctx.beginPath(); ctx.arc(tx + drift(t, 1.5, i), base - ts * 1.1, ts * .5, 0, 7); ctx.fill(); ctx.fillStyle = rgba(SUN.hot, .2); ctx.beginPath(); ctx.arc(tx - ts * .1, base - ts * 1.25, ts * .3, 0, 7); ctx.fill(); ctx.restore(); }
    });
    // pavement line
    ctx.fillStyle = rgba(SUN.hot, .25 * solid); ctx.fillRect(-W, ST.gy, W * 3, 2);
    // people in front (upright, small); helpers in the back right
    const pp = (o.people ?? 0) * solid; if (pp > 0) { const rr = prng(77); for (let i = 0; i < 9; i++) { const px = 120 + i * 200 + rr() * 60; if (Math.abs(px - (houses[ST.yours][0] + houses[ST.yours][1] / 2)) < 90) continue; person(ctx, px, ST.gy + 40 + rr() * 30, 96 + rr() * 22, { a: pp, dir: rr() < .5 ? 1 : -1, long: rr() < .4, look: .1, light: -1, back: .7 }); } }
    const hp = (o.helpers ?? 0) * solid; if (hp > 0) for (let i = 0; i < 2; i++) discHead(ctx, 1560 + i * 140 + ((t * 18 + i * 60) % 80), ST.gy + 10, 90, t, { a: hp, carry: 1, dir: 1 });
    if ((o.yours ?? 0) > 0) { const [hx, hw] = houses[ST.yours]; you(ctx, hx + hw * .5 + 46, ST.gy + 46, 110, { a: clamp(o.yours * 2) * (.3 + .7 * solid), look: .2, dir: -1 }); }
  });
  ctx.restore(); return res;
}

// ======================================================================= quote cards (the four interview clips, read by the narrator)
// QUOTES: speaker plates for the quote cards (wording from faktenzettel.md Z. 118-122; no faces, no logos, company names in type only).
export const QUOTES = {
  K4: { name: 'Daron Acemoglu', role: 'MIT · NOBEL PRIZE IN ECONOMICS 2024', src: 'INTERVIEW WITH SINEAD BOVELL · SEPT 2026', warm: ['shape'] },
  K1: { name: 'Alex Imas', role: 'DIRECTOR OF AGI ECONOMICS, GOOGLE DEEPMIND', src: 'GOOGLE DEEPMIND PODCAST · DEC 2026', warm: ['now,', 'not', 'later,'] },
  K5: { name: 'Mustafa Suleyman', role: 'CEO, MICROSOFT AI', src: 'CONVERSATION WITH YUVAL NOAH HARARI · NOV 2026', warm: ['reduce', 'suffering,'] },
  K2: { name: 'Nandan Nilekani', role: 'CO-FOUNDER OF INFOSYS · ARCHITECT OF AADHAAR', src: 'RAISINA DIALOGUE · MAR 2026', warm: ['backlash'] },
};
// quoteCard95(ctx, t, Tm, id, o): THE QUOTE CARD. Left: the speaker plate (gold rule, name in serif, role and source in caps). Right: the quote
//   in serif, every word rises on the narrator's spoken word (word times from the timing file inside the quote span); a large gold “.
//   o { u 0..1 (plate in), out 0..1, x (quote column, 700), y (first line, auto-centred), w (1080), size (auto by length), dim (others' alpha
//   before they are spoken, .0) }. Returns the quote's bounding rect.
export function quoteCard95(ctx, t, Tm, id, o = {}) {
  const q = Tm.quote(id), M = QUOTES[id]; if (!q || !M) return null; const u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return null;
  const ws0 = Tm.words.filter((w) => w.s >= q.start - .05 && w.s <= q.end + .05); const ws = ws0.map((w, i) => /^A\.I\.?$/.test(w.w) ? { ...w, w: (ws0[i + 1] && /^[A-Z]/.test(ws0[i + 1].w)) || i === ws0.length - 1 ? 'AI.' : 'AI', w0: w.w } : w); const n = ws.reduce((s, w) => s + w.w.length + 1, 0);
  const size = o.size ?? (n < 90 ? 74 : n < 150 ? 62 : 52), x = o.x ?? 700, w = o.w ?? 1080;
  // lay out the lines first (to centre vertically)
  const lines = []; let cur = [], cw = 0; for (const wd of ws) { const ww = measure(wd.w + ' ', size, true); if (cw + ww > w && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(wd); cw += ww; } if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = o.y ?? Math.round(470 - (lines.length - 1) * lh / 2);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - quartIO(out));
  // the speaker plate
  const px = 170, py = y0 - size * .2, k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(px - 26, py - 52, 5, 210 * k);
  big(ctx, M.name, px, py, 50, u); const rl = wrap(M.role, 18, 400, false, 600); rl.forEach((ln, i) => caps(ctx, ln, px + 2, py + 48 + i * 28, span(u, .25, 1), { size: 18 }));
  caps(ctx, M.src, px + 2, py + 60 + rl.length * 28 + 12, span(u, .4, 1), { size: 15, col: INK.faint });
  T(ctx, '“', x - size * .62, y0 + size * .32, { size: size * 2, serif: true, col: GOLD.lit, a: .85 * k });
  const warm = new Set((M.warm || []).map((s) => s.toLowerCase()));
  lines.forEach((ln, li) => { let xx = x; for (const wd of ln) { const kk = span(t, wd.s - .1, wd.s + .3), dim = o.dim ?? 0; const word = wd.w; if (kk > 0 || dim > 0) maskLine(ctx, [[word, warm.has((wd.w0 || wd.w).toLowerCase()) ? .9 : 0]], xx, y0 + li * lh, size, Math.max(rise(kk), dim), { glow: true }); xx += measure(wd.w + ' ', size, true); } });
  ctx.restore(); return [x, y0 - size, w, lines.length * lh];
}

// ======================================================================= India: the riders (2.27-2.34, 5.18)
// rider(ctx, x, y, h, t, o): a delivery rider on a two-wheeler, side view, (x, y) = ground under the middle; h ≈ height to the helmet top.
//   A delivery box on the back (no logo), the phone on the handlebar glowing cyan (o.phone 0..1; 0 = switched off). o { dir ±1, phone, a, lit (gold rim) }
export function rider(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const d = o.dir ?? 1, s = h / 100, ph = clamp(o.phone ?? 1), body = mixHex(P.ind2, P.blue0, .35), dark = mixHex(NIGHT.a, P.night0, .4);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(d * s, s);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.ellipse(0, 1, 62, 4, 0, 0, 7); ctx.fill();
  for (const wx of [-38, 40]) { ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(wx, -16, 16, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wx, -16, 10, 0, 7); ctx.stroke(); }
  ctx.fillStyle = mixHex(NIGHT.d, STEEL.shade, .3); ctx.beginPath(); ctx.moveTo(-50, -24); ctx.quadraticCurveTo(-20, -44, 20, -34); ctx.lineTo(44, -22); ctx.lineTo(30, -16); ctx.lineTo(-44, -16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = mixHex(NIGHT.d, STEEL.shade, .5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(36, -24); ctx.lineTo(28, -60); ctx.lineTo(18, -62); ctx.stroke();
  ctx.fillStyle = mixHex(NIGHT.c, STEEL.shade, .45); ctx.fillRect(-66, -76, 34, 34); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-66, -76, 34, 2);   // the delivery box
  // the rider: torso leaning forward, arm to the bar, helmet
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(-26, -36); ctx.quadraticCurveTo(-30, -70, -8, -84); ctx.lineTo(4, -78); ctx.quadraticCurveTo(-4, -60, 2, -38); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = body; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-4, -76); ctx.lineTo(14, -62); ctx.lineTo(22, -60); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, -38); ctx.lineTo(12, -32); ctx.lineTo(16, -16); ctx.stroke();
  ctx.fillStyle = mixHex(body, P.night0, .3); ctx.beginPath(); ctx.arc(-4, -94, 11, 0, 7); ctx.fill(); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.beginPath(); ctx.arc(-1, -97, 5, 0, 7); ctx.fill();
  if (o.lit) { ctx.fillStyle = rgba(GOLD.lit, .4 * o.lit); ctx.fillRect(-8, -84, 3, 46); }
  // the phone on the bar
  ctx.fillStyle = mixHex(NIGHT.a, CYAN.body, .85 * ph); ctx.fillRect(22, -72, 9, 14);
  ctx.restore();
  if (ph > 0) halo(ctx, x + d * 26 * s, y - 65 * s, 22 * s, .45 * ph, rgba(CYAN.body, 1), CYAN.core);
}
// riderStreet(ctx, t, o): night in an Indian city: low houses with balconies and warm windows, wires, street lamps (amber pools), rows of
//   riders waiting on their two-wheelers (3 depth rows, parallax). o { cam, off 0..1 (the phones go dark one by one, seeded order), band 0..1
//   (a band of gold light runs along the street: they organized), a }
export function riderStreet(ctx, t, o = {}) {
  const c = o.cam || {}, off = clamp(o.off ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .2, () => { ctx.fillStyle = lin(ctx, 0, -200, 0, 700, [[0, P.night0], [1, mixHex(P.ind1, AMBER.shade, .2)]]); ctx.fillRect(-W, -H, W * 3, H * 2); stars(ctx, 61, 40, t, [-100, -100, W + 100, 260], .35); });
  view(ctx, c, .45, () => { const r = prng(31); let x = -200; while (x < W + 200) { const w = 140 + r() * 120, h = 200 + r() * 160; ctx.fillStyle = mixHex(P.ind0, P.night0, .2 + r() * .3); ctx.fillRect(x, 640 - h, w, h + 60);
      for (let f = 0; f < 3; f++) { ctx.fillStyle = rgba(NIGHT.d, .9); ctx.fillRect(x + 8, 640 - h + 50 + f * 70, w - 16, 6); if (r() < .6) { ctx.fillStyle = rgba(AMBER.lit, .3 + .15 * Math.sin(t * .5 + x + f)); ctx.fillRect(x + 20 + r() * (w - 60), 640 - h + 18 + f * 70, 18, 24); } }
      x += w + 10; }
    ctx.strokeStyle = rgba(P.night0, .8); ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); for (let xx = -200; xx < W + 200; xx += 40) ctx.lineTo(xx, 300 + k * 26 + 30 * Math.sin((xx + k * 90) * .004)); ctx.stroke(); } });
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 640, 0, H + 100, [[0, mixHex(NIGHT.c, AMBER.shade, .2)], [1, P.night0]]); ctx.fillRect(-W, 640, W * 3, H);
    for (const lx of [300, 980, 1660]) { ctx.fillStyle = mixHex(NIGHT.d, P.night0, .3); ctx.fillRect(lx - 3, 360, 6, 300); ctx.fillRect(lx - 3, 360, 40, 5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lx + 36, 760, 260, [[0, rgba(AMBER.base, .22)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(lx - 300, 600, 680, 400); ctx.restore(); halo(ctx, lx + 36, 368, 30, .6, rgba(AMBER.lit, 1), AMBER.core); }
    if ((o.band ?? 0) > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const bx = lerp(-200, W + 200, sineIO(o.band)); ctx.fillStyle = lin(ctx, 0, 820, 0, 980, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .22)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(-200, 820, bx + 200, 160); ctx.restore(); }
    const r = prng(12), order = [];
    [[700, 70, .75], [820, 92, .88], [960, 120, 1]].forEach(([gy, h, sh], row) => { for (let i = 0; i < 9 - row * 2; i++) order.push([80 + i * (210 + row * 40) + r() * 50 + row * 60, gy + r() * 10, h, sh, r()]); });
    order.forEach(([x, y, h, sh, rk]) => rider(ctx, x, y, h, t, { dir: rk < .5 ? 1 : -1, phone: off > rk ? clamp(1 - (off - rk) * 12) : 1, lit: o.band ?? 0 }));
  });
  ctx.restore();
}

// ======================================================================= explainer parts (dataviz: one hue, direct labels, source line)
// gauge(ctx, x, y, r, t, o): a semicircle gauge (the triggers of switch 2): a steel track, a GOLD threshold mark at o.line (0..1), the
//   needle at o.v (0..1, a slight live tremor); when v > line the threshold mark glows. o { label (caps under it), line (.7), v (.4), u 0..1, a }
export function gauge(ctx, x, y, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const line = o.line ?? .7, v = clamp((o.v ?? .4) + .006 * Math.sin(t * 3.1 + x)), cross = v > line ? 1 : 0, ang = (p) => Math.PI + Math.PI * p;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.arc(x, y, r * 1.08, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.base, .45); ctx.lineWidth = r * .08; ctx.beginPath(); ctx.arc(x, y, r * .86, Math.PI, Math.PI + Math.PI * sineIO(u)); ctx.stroke();
  for (let i = 0; i <= 10; i++) { const q = ang(i / 10); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * .7, y + Math.sin(q) * r * .7); ctx.lineTo(x + Math.cos(q) * r * .78, y + Math.sin(q) * r * .78); ctx.stroke(); }
  const ql = ang(line); ctx.strokeStyle = cross ? GOLD.core : GOLD.lit; ctx.lineWidth = r * .06; ctx.beginPath(); ctx.moveTo(x + Math.cos(ql) * r * .62, y + Math.sin(ql) * r * .62); ctx.lineTo(x + Math.cos(ql) * r * 1.04, y + Math.sin(ql) * r * 1.04); ctx.stroke();
  if (cross) halo(ctx, x + Math.cos(ql) * r * .9, y + Math.sin(ql) * r * .9, r * .4, .55, rgba(GOLD.lit, 1), GOLD.core);
  const qn = ang(v * u); ctx.strokeStyle = P.cream; ctx.lineWidth = r * .045; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(qn) * r * .8, y + Math.sin(qn) * r * .8); ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(x, y, r * .07, 0, 7); ctx.fill();
  if (o.label) wrap(o.label, 18, r * 2.4, false, 600).forEach((ln, i) => caps(ctx, ln, x, y + 40 + i * 26, span(u, .3, 1), { size: 18, col: P.cream, align: 'center' }));
  ctx.restore();
}
// net(ctx, x0, x1, y, t, o): THE NET (switch 2): two posts, a diamond mesh slung between them. o { span 0..1 (the mesh unfolds from the
//   left post to the right; 0 = folded at the left post), sag (px, 70), h (post height 160), col, catch 0..1 (the mesh dips where something
//   lands at o.cx), cx, fold 0..1 (rolled up like a tent: 7.05), a }
export function net(ctx, x0, x1, y, t, o = {}) {
  const sp = clamp(o.span ?? 1), a = o.a ?? 1; if (a <= 0) return; const sag = o.sag ?? 70, ph = o.h ?? 160, col = o.col || GOLD.lit, xe = lerp(x0, x1, sineIO(sp)) - (x1 - x0) * .9 * sineIO(o.fold ?? 0), cx = o.cx ?? (x0 + x1) / 2, ct = o.catch ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  for (const px of [x0, x1]) { ctx.fillStyle = mixHex(NIGHT.d, GOLD.shade, .3); ctx.fillRect(px - 5, y - ph * .4, 10, ph); ctx.fillStyle = rgba(col, .4); ctx.fillRect(px - 5, y - ph * .4, 3, ph); }
  const Y = (x) => { const p = (x - x0) / Math.max(1, x1 - x0); return y + sag * Math.sin(Math.PI * clamp(p)) * sp + ct * 50 * Math.exp(-(((x - cx) / 120) ** 2)) + 3 * Math.sin(x * .02 + t * 1.4); };
  ctx.strokeStyle = rgba(col, .75); ctx.lineWidth = 2; const step = 36, rows = 3;
  for (let r0 = 0; r0 <= rows; r0++) { ctx.beginPath(); for (let x = x0; x <= xe; x += 8) { const yy = Y(x) - (rows - r0) * 22; x === x0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
  ctx.lineWidth = 1.5; ctx.strokeStyle = rgba(col, .5);
  for (let x = x0; x < xe - step; x += step) for (let r0 = 0; r0 < rows; r0++) { const ya = Y(x) - (rows - r0) * 22, yb = Y(x + step) - (rows - r0 - 1) * 22, yc = Y(x) - (rows - r0 - 1) * 22, yd = Y(x + step) - (rows - r0) * 22; ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x + step, yb); ctx.moveTo(x, yc); ctx.lineTo(x + step, yd); ctx.stroke(); }
  ctx.restore();
}
// cells(ctx, t, o): a 10×10 block of cells (1 cell = 1 %): k lit in the hue, the rest dim. o { x, y (top left), s (cell 30), gap (6), k, u 0..1
//   (cells appear row by row), col, a }
export function cells(ctx, t, o = {}) {
  const s = o.s ?? 30, g = o.gap ?? 6, u = clamp(o.u ?? 1), k = o.k ?? 0, col = o.col || GOLD.lit; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, ap = clamp(u * 12 - (r + c) * .4); if (ap <= 0) continue; const on = clamp(k - i); ctx.fillStyle = on > 0 ? mixHex(NIGHT.d, col, on) : rgba(INK.sub, .22); ctx.globalAlpha = (o.a ?? 1) * ap; ctx.beginPath(); ctx.roundRect((o.x ?? 200) + c * (s + g), (o.y ?? 200) + r * (s + g), s, s, 3); ctx.fill(); }
  ctx.restore();
}
// timeStrip(ctx, t, o): a year strip (no clock faces): from y0 to y1 at (x0..x1, y), ticks each year (labels every o.every), a highlighted span
//   [a, b] with a label (TAX BASE 2030-2035 · ESTIMATE; the gas plant into the 2060s). o { x0, x1, y, y0, y1, every (5), hi: { a, b, u, label,
//   col }, now (a dot), u 0..1 (draws in), a }
export function timeStrip(ctx, t, o = {}) {
  const x0 = o.x0 ?? 200, x1 = o.x1 ?? 1720, y = o.y ?? 600, y0 = o.y0 ?? 2026, y1 = o.y1 ?? 2040, u = clamp(o.u ?? 1); if (u <= 0) return; const X = (v) => lerp(x0, x1, (v - y0) / (y1 - y0));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = rgba(INK.sub, .6); ctx.fillRect(x0, y - 1, (x1 - x0) * sineIO(u), 2);
  for (let v = y0; v <= y1; v++) { const k = clamp(u * (y1 - y0 + 1) - (v - y0)); if (k <= 0) continue; const lab = (v - y0) % (o.every ?? 5) === 0 || v === y1; ctx.fillStyle = rgba(INK.sub, (lab ? .8 : .4) * k); ctx.fillRect(X(v) - 1, y - (lab ? 10 : 5), 2, lab ? 20 : 10); if (lab) caps(ctx, String(v), X(v), y + 44, k, { size: 20, col: P.cream, align: 'center', spacing: .06 }); }
  const hi = o.hi; if (hi && (hi.u ?? 1) > 0) { const e = sineIO(hi.u ?? 1), ha = X(hi.a), hb = lerp(ha, X(hi.b), e), c = hi.col || GOLD.lit; ctx.fillStyle = rgba(c, .85); ctx.beginPath(); ctx.roundRect(ha, y - 9, Math.max(4, hb - ha), 18, 9); ctx.fill(); if (hi.label) caps(ctx, hi.label, (ha + X(hi.b)) / 2, y - 34, span(hi.u ?? 1, .4, 1), { size: 21, col: c, align: 'center' }); }
  if (o.now != null) { halo(ctx, X(o.now), y, 26, .6, rgba(P.cream, 1), '#ffffff'); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(X(o.now), y, 6, 0, 7); ctx.fill(); }
  ctx.restore(); return X;
}
// schematic(ctx, t, o): two SCHEMATIC lines without numbers or axes values (the labs vs some economists; share prices vs what machines can do;
//   early vs late), each directly labelled at its end; a small SCHEMATIC tag bottom right of the plot. o { x, y, w, h (plot box), lines:
//   [{ f: (p) => 0..1 height, label, col, dash, u }], tag (true), a }
export function schematic(ctx, t, o = {}) {
  const x = o.x ?? 360, y = o.y ?? 260, w = o.w ?? 1200, h = o.h ?? 440; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(x, y + h, w, 2); ctx.fillRect(x, y, 2, h);
  for (const L of o.lines || []) { const u = clamp(L.u ?? 1); if (u <= 0) continue; ctx.strokeStyle = L.col || GOLD.lit; ctx.lineWidth = 4; ctx.lineCap = 'round'; if (L.dash) ctx.setLineDash([12, 10]); ctx.beginPath(); let ex = x, ey = y + h;
    for (let i = 0; i <= 80 * u; i++) { const p = i / 80; ex = x + w * p; ey = y + h - h * L.f(p); i ? ctx.lineTo(ex, ey) : ctx.moveTo(ex, ey); } ctx.stroke(); ctx.setLineDash([]);
    if (L.label) caps(ctx, L.label, ex + 18, ey + 8, span(u, .7, 1), { size: 21, col: L.col || GOLD.lit }); }
  if (o.tag !== false) caps(ctx, 'SCHEMATIC', x + w, y + h + 36, 1, { size: 15, col: INK.faint, align: 'right' });
  ctx.restore();
}
// question(ctx, t, s, x, y, size, u, o): a question in serif, centred, one gold word (o.warm = the word), wrapped to o.w. Rises with u.
export function question(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; const ls = wrap(s, size, o.w ?? 1400); ls.forEach((ln, i) => big(ctx, ln.split(' ').map((wd, j, arr) => [wd + (j < arr.length - 1 ? ' ' : ''), o.warm && wd.replace(/[^A-Za-z0-9]/g, '') === o.warm ? .95 : 0]), x, y + (i - (ls.length - 1) / 2) * size * 1.2, size, span(u, i * .12, .7 + i * .12), { align: 'center' })); }
