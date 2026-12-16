// Film 100 kit · "The Day Poverty Ends, in 2050" · owned by the LEAD (builders import, never edit; wishes go into the report, own
// helpers into lib/f100_b1.mjs / f100_b2.mjs). Base: lib/base_kit.mjs (type, documents, posts, name cards, machine disc, carriers)
// on lib/f10_editorial.mjs (palette P, du() = you in the yellow coat, person(), finish()). Gallery: node tools/kit100.mjs /tmp/claude-0/f100/kit
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD tag,
//     top right (x > 1500, y < 170) = the WORLD COUNTER (scenes/hud.mjs)
//   · colour code (docs/MOTION.md §4): you = the yellow coat (NOBODY else wears yellow) · the ring / the zero, money that arrives, the
//     good direction = gold · machines / AI / satellites = cyan (a disc, never a robot, never an eye) · institutions, statistics, the world
//     economy = pale steel on night blue · danger edges (debt, flood, war) = amber, never red · type = cream.
//     NO red, NO pink, NO logos, NO flags, NO faces, NO road, NO kitchen table, NO doors, NO village well.
//   · figures stand upright (REGELN §13.14); people are editorial silhouettes without faces
//   · the ring (leitbild) is an ANCHOR: hook, 3.17, 10.01, 11.01 only (docs/MOTION.md §2). Builders never draw ring() elsewhere.
import { Path2D } from '@napi-rs/canvas';
import fs from 'node:fs';
import * as B from './base_kit.mjs';
export * from './base_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, stars, T, big, caps, capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, du, person, back } = B;
export const GOLD = { core: '#fff6d6', lit: '#f6dc96', base: '#e2b862', shade: '#9a7038', deep: '#4a3320' };
export const STEEL = { core: '#eef6ff', lit: '#cfe0f4', base: '#a9c8ea', shade: '#55719f', deep: '#1c2a55' };
export const AMBER = { core: '#fff0dc', lit: '#ffc988', base: '#ffb35c', shade: '#a8612a', deep: '#4a2410' };
export const NIGHT = { a: '#0b1338', b: '#111b4a', c: '#18245c', d: '#22306e', edge: '#2c3d84' };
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
  const e = quartIO(u), r = typeof rect === 'function' ? rect(t) : rect, x = lerp(r[0], -20, e), y = lerp(r[1], -20, e), w = lerp(r[2], W + 40, e), h = lerp(r[3], H + 40, e), z = lerp(1, o.pushA ?? 1.06, e);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.clip(); dB(ctx); ctx.restore();
  if (e < .97) { ctx.save(); ctx.strokeStyle = rgba(o.edge || GOLD.core, .8 * (1 - e)); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, (o.radius ?? 6) * (1 - e)); ctx.stroke(); ctx.restore(); }
};
// panFn(o): a camera pan that follows motion across the boundary: A slides out, B slides in from the other side (o.dir -1 = the camera
//   pans right, everything moves left), both drawn live; o.carrier(ctx, u, t) draws the travelling object on top (cut on action, not a wipe).
export const panFn = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = quartIO(u), d = (o.dir ?? -1) * W;
  // each shot is clipped to its own frame (ground() fills 3× the frame and would otherwise cover the other shot)
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};


export const SUN = { core: '#fffbe8', hot: '#ffe7a3', gold: '#f2c35a', deep: '#c98a3a', haze: '#d9a35a' };
export const VIOLET = { a: '#2a2560', b: '#3b2f6e', c: '#4d3b78' };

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

// ======================================================================= palette additions (docs/MOTION.md §4)
// SUN = the zero ring's light (the hero light of the leitbild and of every 2050 picture) · DAWN = the warm sky band of 2050 ·
// CH = the five chapter colours (§13.12): FIND cyan · PAY gold · FLOOR cream-gold · LADDER steel-gold · PEACE white-gold. NO red, NO pink.
export const DAWN = { a: '#2a2a66', b: '#4a3b78', c: '#8a5a6a', glow: '#e9a85a' };
export const PRINT100 = { grain: 12, floor: 3, vig: .5 };
export const PRINT95 = PRINT100;   // legacy name
export const machine = (ctx, x, y, r, t, o = {}) => B.machine(ctx, x, y, r, t, { pupil: false, ...o });   // a calm cyan disc, never an eye
export const lerpPt = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

// ======================================================================= THE COUNTER (the film's clock: people in extreme poverty)
// fmt(v): integer with thousands commas. digits(ctx, v, x, y, size, o): an ODOMETER: v may be fractional; each digit rolls like a mechanical
//   counter (the lowest digit rolls with the fraction, higher digits roll only while everything below them passes 9 → 0), so a value that
//   moves between two numbers reads as a counter running (up or down). o { align 'right'|'center'|'left', col, a, glow (gold halo behind),
//   lead (show at least this many digits), warm 0..1 (cream → gold) }. Returns { x0, x1, cell, lastX } (screen span, the last digit's centre).
export const fmt = (v) => Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export function digits(ctx, v, x, y, size, o = {}) {
  v = Math.max(0, v); const a = o.a ?? 1, n = Math.max(o.lead ?? 1, String(Math.floor(v + 1e-6)).length), cell = measure('0', size, true) * 1.02, comma = cell * .42;
  const wTot = n * cell + Math.floor((n - 1) / 3) * comma, x0 = o.align === 'center' ? x - wTot / 2 : o.align === 'left' ? x : x - wTot, col = mixHex(P.cream, GOLD.lit, o.warm ?? 0);
  if (a <= 0) return { x0, x1: x0 + wTot, cell, lastX: x0 + wTot - cell / 2 };
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) halo(ctx, x0 + wTot / 2, y - size * .35, Math.max(wTot * .62, size), .22 * o.glow, rgba(GOLD.lit, 1), GOLD.core);
  let xx = x0 + wTot;
  for (let k = 0; k < n; k++) {
    if (k > 0 && k % 3 === 0) { xx -= comma; T(ctx, ',', xx + comma * .2, y, { size, serif: true, col }); }
    xx -= cell; const p = 10 ** k, q = v / p, d = Math.floor(q + 1e-9) % 10, roll = k === 0 ? q - Math.floor(q + 1e-9) : clamp((v % p) - (p - 1));
    const r = sineIO(clamp(roll)); ctx.save(); ctx.beginPath(); ctx.rect(xx - 4, y - size * .95, cell + 8, size * 1.16); ctx.clip();
    T(ctx, String(d), xx + cell / 2, y - r * size * 1.05, { size, serif: true, col, align: 'center' });
    if (r > .001) T(ctx, String((d + 1) % 10), xx + cell / 2, y + (1 - r) * size * 1.05, { size, serif: true, col, align: 'center' });
    ctx.restore();
  }
  ctx.restore(); return { x0, x1: x0 + wTot, cell, lastX: x0 + wTot - cell / 2 };
}
// rollTo(t, t0, a, b, dur): the counter's value while it runs from a to b, starting at t0 (fast start, soft landing) – for in-picture counters
export const rollTo = (t, t0, a, b, dur = .9) => lerp(a, b, 1 - (1 - clamp((t - t0) / dur)) ** 3);
// bigCounter(ctx, t, o): THE COUNTER as a picture: digits (serif) on a gold rule, a caps label under the rule.
//   o { v, x (centre), y (baseline), size (150), label ('PEOPLE IN EXTREME POVERTY'), sub (small second line, e.g. 'TODAY · 2026'), u 0..1, glow }
//   Returns the digits span (for carriers: the last digit, the rule).
export function bigCounter(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const size = o.size ?? 150, x = o.x ?? W / 2, y = o.y ?? 520;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  const r = digits(ctx, o.v ?? 0, x, y + (1 - rise(u)) * 30, size, { align: 'center', glow: o.glow ?? 1, lead: o.lead });
  const rw = (r.x1 - r.x0) * sineIO(span(u, .2, 1)); ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(x - rw / 2, y + size * .22, rw, 3);
  if (o.label !== '') caps(ctx, o.label ?? 'PEOPLE IN EXTREME POVERTY', x, y + size * .22 + 46, span(u, .4, 1), { size: 24, col: P.cream, align: 'center', spacing: .22 });
  if (o.sub) caps(ctx, o.sub, x, y + size * .22 + 84, span(u, .5, 1), { size: 18, col: o.subCol || GOLD.lit, align: 'center', spacing: .2 });
  ctx.restore(); return { ...r, rule: [x - rw / 2, y + size * .22, rw] };
}
// HUD: the counter top right (scenes/hud.mjs draws it; the COUNTER table there owns its values). HUDC = its anchor (right edge, baseline).
export const HUDC = { x: 1836, y: 96, size: 52 };
export function hudCounter(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const { x, y, size } = HUDC;
  ctx.save(); ctx.globalAlpha *= u;
  const r = digits(ctx, o.v ?? 0, x, y + (1 - rise(u)) * 12, size, { align: 'right', warm: o.warm ?? 0 });
  ctx.fillStyle = rgba(o.col || STEEL.lit, .8); ctx.fillRect(r.x0, y + 14, r.x1 - r.x0, 2);
  caps(ctx, o.label || '', x, y + 42, 1, { size: 16, col: o.col || STEEL.lit, align: 'right', spacing: .2 });
  caps(ctx, 'PEOPLE IN EXTREME POVERTY', x, y + 64, 1, { size: 13, col: INK.faint, align: 'right', spacing: .2 });
  ctx.restore();
}

// ======================================================================= THE LEITBILD: the zero ring over the village street (thumbnail A)
// ring(ctx, x, y, R, r, t, o): the golden RING OF LIGHT (= the zero of the counter). R outer, r inner radius. o { a, rays 0..1, breathe (1),
//   inner: colour of the sky seen through it (null = transparent), sx (horizontal squeeze 0..1: 1 = circle, .72 = the serif "0") }
export function ring(ctx, x, y, R, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || R <= 0) return; const b = 1 + .008 * Math.sin(t * .9) * (o.breathe ?? 1), sx = o.sx ?? 1; R *= b; r *= b;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sx, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, 0, 0, R * 2.3, [[0, rgba(SUN.hot, .0)], [r / (R * 2.3), rgba(SUN.hot, .12)], [R / (R * 2.3), rgba(SUN.gold, .42)], [.72, rgba(SUN.deep, .1)], [1, rgba(SUN.deep, 0)]]);
  ctx.beginPath(); ctx.arc(0, 0, R * 2.3, 0, 7); ctx.fill();
  const rays = o.rays ?? 1; if (rays > 0) for (let i = 0; i < 9; i++) {   // broad, faint wedges (the thumbnail's rays), turning very slowly
    const q = i / 9 * Math.PI * 2 + t * .012 + (i % 2) * .17, w = .07 + .04 * (i % 3), L = R * (2.4 + .5 * (i % 2));
    ctx.fillStyle = rad(ctx, 0, 0, L, [[R / L, rgba(SUN.hot, .1 * rays)], [1, rgba(SUN.hot, 0)]]);
    ctx.beginPath(); ctx.moveTo(Math.cos(q - w) * R, Math.sin(q - w) * R); ctx.lineTo(Math.cos(q - w) * L, Math.sin(q - w) * L); ctx.lineTo(Math.cos(q + w) * L, Math.sin(q + w) * L); ctx.lineTo(Math.cos(q + w) * R, Math.sin(q + w) * R); ctx.fill();
  }
  ctx.restore();
  if (o.inner) { ctx.fillStyle = rad(ctx, 0, r * .2, r, [[0, mixHex(o.inner, NIGHT.d, .2)], [1, mixHex(o.inner, SUN.deep, .35)]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.arc(0, 0, r, 7, 0, true);
  ctx.fillStyle = rad(ctx, 0, 0, R, [[0, SUN.gold], [.25, SUN.hot], [.55, SUN.core], [.8, SUN.hot], [1, SUN.gold]], r); ctx.fill();
  ctx.lineWidth = Math.max(1, (R - r) * .05); ctx.strokeStyle = rgba(SUN.core, .55); ctx.beginPath(); ctx.arc(0, 0, r + (R - r) * .04, 0, 7); ctx.stroke();
  ctx.restore();
}
// palm(ctx, x, y, h, t, o): a palm silhouette (trunk + fronds), (x, y) = foot. o { lean (-.2..2), col, rim (gold edge towards the ring, 0..1), seed }
export function palm(ctx, x, y, h, t, o = {}) {
  const lean = o.lean ?? .12, col = o.col || '#0e1848', tx = x + h * lean, ty = y - h, sw = drift(t, .02, o.seed || 1);
  ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - h * .025, y); ctx.quadraticCurveTo(x + h * lean * .2, y - h * .55, tx - h * .012, ty); ctx.lineTo(tx + h * .012, ty); ctx.quadraticCurveTo(x + h * lean * .2 + h * .03, y - h * .55, x + h * .025, y); ctx.fill();
  for (let i = 0; i < 8; i++) {
    const q = -Math.PI / 2 + (i - 3.5) * .42 + sw * (1 + i * .1), L = h * (.34 + .06 * ((i * 7) % 3)), ex = tx + Math.cos(q) * L, ey = ty + Math.sin(q) * L * .55 + L * .32, mx = tx + Math.cos(q) * L * .55, my = ty + Math.sin(q) * L * .55 - L * .08;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(mx, my - L * .09, ex, ey); ctx.quadraticCurveTo(mx, my + L * .05, tx, ty + h * .01); ctx.fill();
  }
  if (o.rim) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(SUN.hot, .22 * o.rim); ctx.lineWidth = h * .006; ctx.beginPath(); ctx.moveTo(x + h * .025, y); ctx.quadraticCurveTo(x + h * lean * .2 + h * .03, y - h * .55, tx + h * .012, ty); ctx.stroke(); }
  ctx.restore();
}
// house(ctx, x, y, w, h, t, o): a low West African house front (flat roof with a lip or a low pitched tin roof), (x, y) = bottom left.
//   o { roof: 'flat'|'tin', win: [[fx, fw]] window positions (fractions of w), door (fx), lit 0..1 (warm windows), face (light on the side
//   towards the ring: 1 = right, -1 = left), col }
export function house(ctx, x, y, w, h, t, o = {}) {
  const lit = o.lit ?? 1, col = o.col || NIGHT.c, face = o.face ?? 1;
  ctx.save();
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, face > 0 ? [[0, mixHex(col, P.night0, .35)], [1, mixHex(col, SUN.deep, .18)]] : [[0, mixHex(col, SUN.deep, .18)], [1, mixHex(col, P.night0, .35)]]);
  ctx.fillRect(x, y - h, w, h);
  if (o.roof === 'tin') { ctx.fillStyle = mixHex(col, STEEL.shade, .35); ctx.beginPath(); ctx.moveTo(x - w * .05, y - h); ctx.lineTo(x + w * .5, y - h - h * .28); ctx.lineTo(x + w * 1.05, y - h); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = mixHex(col, P.night0, .2); ctx.fillRect(x - w * .03, y - h - h * .07, w * 1.06, h * .08); }
  const ww = (o.win || [[.2, .14], [.66, .14]]);
  for (const [fx, fw] of ww) { const wx = x + w * fx, wy = y - h * .66, wh = h * .3, wwid = w * fw;
    ctx.fillStyle = mixHex(P.night0, AMBER.base, .85 * lit); ctx.fillRect(wx, wy, wwid, wh);
    if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, wx + wwid / 2, wy + wh / 2, wwid * 2.2, [[0, rgba(AMBER.base, .35 * lit)], [1, rgba(AMBER.base, 0)]]); ctx.fillRect(wx - wwid * 2, wy - wh * 2, wwid * 5, wh * 5); ctx.restore(); } }
  if (o.door != null) { const dx = x + w * o.door, dw = w * .16, dh = h * .62; ctx.fillStyle = mixHex(P.night0, AMBER.lit, .7 * lit); ctx.fillRect(dx, y - dh, dw, dh); }
  ctx.restore();
}
// jar(ctx, x, y, s): a clay water jar silhouette (thumbnail detail)
export function jar(ctx, x, y, s, o = {}) { ctx.fillStyle = o.col || mixHex(NIGHT.d, SUN.deep, .15); ctx.beginPath(); ctx.ellipse(x, y - s * .45, s * .38, s * .45, 0, 0, 7); ctx.fill(); ctx.fillRect(x - s * .18, y - s * 1.02, s * .36, s * .2); }
// crowd(ctx, t, o): a crowd of upright silhouettes at the end of the street, backlit by the ring (gold rim). o { x0, x1, y (feet), h, n, lift
//   0..1 (arms rise, staggered, with a small wave), seed, rim (colour), dir }
export function crowd(ctx, t, o = {}) {
  const r = prng(o.seed ?? 21), n = o.n ?? 12, lift = o.lift ?? 0;
  for (let i = 0; i < n; i++) {
    const xx = lerp(o.x0 ?? 1100, o.x1 ?? 1500, (i + .5) / n) + (r() - .5) * 26, hh = (o.h ?? 120) * (.82 + r() * .3), li = clamp(lift * 1.6 - r() * .6), wv = .12 * Math.sin(t * 3.2 + i * 1.7) * li;
    person(ctx, xx, (o.y ?? 815) + (r() - .5) * 8, hh, { pose: 'stand', dir: r() < .5 ? 1 : -1, long: r() < .5, look: .5 * li, rim: o.rim || SUN.hot, light: 1,
      armR: [lerp(.2, 2.85, li) + wv, lerp(.1, 3.05, li) + wv], armL: [lerp(-.2, -2.75, li * (.6 + .4 * r())) - wv, lerp(-.1, -3, li) - wv] });
  }
}
// VIL = the leitbild layout in design space (camera at rest): ring centre/radii, street far edge, your place.
export const VIL = { rx: 1215, ry: 352, R: 318, r: 212, gy: 812, you: [800, 1000, 300] };
// village(ctx, t, o): THE LEITBILD (thumbnail A). Planes: sky · ring · far hills · near hills · palms + houses · crowd · street · you.
//   o { cam {x, y, z, fx, fy} (view), dawn 0..1 (sky warms: 2050 close), ring 0..1 (ring light), crowd 0..1 (people at the end of the street),
//   lift 0..1 (their arms), you: false | { x, y, h, look }, counter: null | value (the counter's digits inside the ring), stars, a,
//   ringA (the ring alone fades; the light it casts stays), ringSx (squeeze: .74 = the serif zero), rays }
//   Returns { ring: [x, y, R, r] } on screen (for carriers: iris into the ring).
export function village(ctx, t, o = {}) {
  const c = { x: 0, y: 0, z: 1, ...(o.cam || {}) }, dawn = o.dawn ?? 0, rg = o.ring ?? 1;
  // sky (fills beyond the frame: carriers may scale the shot)
  ctx.fillStyle = lin(ctx, 0, -200, 0, 900, [[0, mixHex(P.night0, DAWN.a, dawn * .5)], [.45, mixHex(P.ind1, DAWN.a, dawn)], [.8, mixHex(NIGHT.edge, DAWN.b, dawn)], [1, mixHex(mixHex(NIGHT.edge, SUN.deep, .35), DAWN.glow, dawn * .6)]]);
  ctx.fillRect(-W, -H, W * 3, H * 3);
  view(ctx, c, .05, () => stars(ctx, 41, 120, t, [0, 0, W, H * .55], (o.stars ?? 1) * (1 - dawn * .7)));
  view(ctx, c, .15, () => ring(ctx, VIL.rx, VIL.ry, VIL.R, VIL.r, t, { a: rg * (o.ringA ?? 1), rays: rg * (o.rays ?? 1), sx: o.ringSx ?? 1, inner: mixHex(P.ind1, DAWN.b, dawn * .6) }));
  const RR = viewPt(c, .15, VIL.rx, VIL.ry);
  if (o.counter != null && rg > 0) view(ctx, c, .15, () => digits(ctx, o.counter, VIL.rx, VIL.ry + 52, 150, { align: 'center', col: P.cream, a: rg * (o.counterA ?? 1), glow: .4 }));
  // hills: far, then near (their tops catch the ring light)
  view(ctx, c, .3, () => { ctx.fillStyle = lin(ctx, 0, 600, 0, 860, [[0, mixHex(NIGHT.edge, SUN.deep, .55 * rg)], [.35, mixHex(NIGHT.d, SUN.deep, .2 * rg)], [1, NIGHT.b]]);
    ctx.beginPath(); ctx.moveTo(-300, 860); ctx.lineTo(-300, 700); ctx.quadraticCurveTo(250, 590, 620, 670); ctx.quadraticCurveTo(900, 600, 1080, 650); ctx.quadraticCurveTo(1300, 610, 1500, 640); ctx.quadraticCurveTo(1750, 580, 2250, 680); ctx.lineTo(2250, 860); ctx.fill(); });
  view(ctx, c, .45, () => { ctx.fillStyle = lin(ctx, 0, 640, 0, 860, [[0, mixHex(NIGHT.d, SUN.deep, .32 * rg)], [1, NIGHT.a]]);
    ctx.beginPath(); ctx.moveTo(-300, 870); ctx.lineTo(-300, 760); ctx.quadraticCurveTo(300, 700, 760, 745); ctx.quadraticCurveTo(1150, 700, 1400, 740); ctx.quadraticCurveTo(1800, 690, 2250, 750); ctx.lineTo(2250, 870); ctx.fill(); });
  // palms and houses (one ground: everything stands on y 812-840)
  view(ctx, c, .7, () => {
    palm(ctx, 760, 800, 330, t, { lean: -.1, rim: rg, seed: 1 }); palm(ctx, 655, 812, 250, t, { lean: -.18, seed: 2 }); palm(ctx, 1040, 790, 210, t, { lean: .08, rim: rg, seed: 3 });
    palm(ctx, 1690, 790, 300, t, { lean: .2, rim: rg, seed: 4 }); palm(ctx, 1820, 800, 380, t, { lean: -.12, seed: 5 }); palm(ctx, 1560, 780, 180, t, { lean: .1, seed: 6 });
    house(ctx, 520, 840, 300, 150, t, { face: 1, win: [[.18, .1], [.62, .1]], door: .4 }); house(ctx, 800, 830, 190, 110, t, { roof: 'tin', face: 1, win: [[.56, .14]], door: .2 });
    house(ctx, 960, 822, 150, 90, t, { face: 1, win: [[.6, .14]], lit: .8 });
    house(ctx, 1500, 826, 170, 100, t, { roof: 'tin', face: -1, win: [[.2, .14]], lit: .8 }); house(ctx, 1640, 845, 330, 165, t, { face: -1, win: [[.14, .1], [.6, .1]], door: .38 });
    jar(ctx, 600, 845, 46); jar(ctx, 1765, 852, 52);
  });
  // the street: one ground plane, a warm pool of light down its middle
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 812, 0, 1100, [[0, mixHex(NIGHT.c, SUN.deep, .3 * rg)], [.25, NIGHT.b], [1, P.night0]]); ctx.fillRect(-400, 812, W + 800, 500);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(VIL.rx, 860); ctx.scale(1, .22);
    ctx.fillStyle = rad(ctx, 0, 0, 700, [[0, rgba(SUN.hot, .34 * rg)], [.5, rgba(SUN.gold, .1 * rg)], [1, rgba(SUN.gold, 0)]]); ctx.beginPath(); ctx.arc(0, 0, 700, 0, 7); ctx.fill(); ctx.restore();
  });
  if ((o.crowd ?? 1) > 0) view(ctx, c, .8, () => { ctx.save(); ctx.globalAlpha *= o.crowd ?? 1; crowd(ctx, t, { x0: 1080, x1: 1560, y: 830, h: 118, n: 13, lift: o.lift ?? 1 }); ctx.restore(); });
  if (o.you !== false) { const y0 = o.you || {}; view(ctx, c, 1.25, () => {
    const [yx, yy, yh] = [y0.x ?? VIL.you[0], y0.y ?? VIL.you[1], y0.h ?? VIL.you[2]];
    ctx.save(); ctx.translate(yx, yy); ctx.scale(1, .12); ctx.fillStyle = rad(ctx, 0, 0, yh * .9, [[0, rgba(P.night0, .5)], [1, rgba(P.night0, 0)]]); ctx.beginPath(); ctx.arc(0, -yh * 1.2, yh * .9, 0, 7); ctx.fill(); ctx.restore();
    du(ctx, yx, yy, yh, { pose: 'stand', view: 'back', back: .85, look: y0.look ?? .55, dir: 1, light: -1, rim: mixHex(P.coat, SUN.core, .6) }); }); }
  return { ring: [RR[0], RR[1], VIL.R * RR[2], VIL.r * RR[2]] };
}

// ======================================================================= the four screens, the market square (hook)
// marketSquare(ctx, t, o): a square at night with ONE big screen on a building front (no stalls: not #74). The screen shows the counter.
//   o { cam, v (counter value), crowd 0..1, lift 0..1, you (true), screenA 0..1 } → { screen: [x, y, w, h] on screen, digit: [x, y, size] }
export const MS = { scr: [560, 150, 800, 330], gy: 900 };
export function marketSquare(ctx, t, o = {}) {
  const c = { x: 0, y: 0, z: 1, ...(o.cam || {}) }, sA = o.screenA ?? 1;
  ctx.fillStyle = lin(ctx, 0, -300, 0, H, [[0, P.night0], [.7, P.night1], [1, NIGHT.b]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  view(ctx, c, .1, () => stars(ctx, 17, 60, t, [0, 0, W, 200], .6));
  view(ctx, c, .55, () => {   // the building fronts around the square
    ctx.fillStyle = NIGHT.b; ctx.fillRect(-300, 300, 700, 700); ctx.fillRect(1520, 260, 800, 740);
    ctx.fillStyle = mixHex(NIGHT.c, P.night0, .3); ctx.fillRect(400, 90, 1120, 900);
    const r = prng(9); for (let i = 0; i < 22; i++) { const wx = (i < 11 ? -250 + (i % 4) * 150 : 1570 + (i % 4) * 160), wy = 360 + Math.floor((i % 11) / 4) * 150; ctx.fillStyle = mixHex(P.night0, AMBER.base, r() < .55 ? .55 : .12); ctx.fillRect(wx, wy, 60, 80); }
  });
  let scr;
  view(ctx, c, .6, () => {
    const [sx, sy, sw, sh] = MS.scr;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, sx + sw / 2, sy + sh / 2, sw, [[0, rgba(GOLD.lit, .22 * sA)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(sx - sw, sy - sh, sw * 3, sh * 4); ctx.restore();
    ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.roundRect(sx - 14, sy - 14, sw + 28, sh + 28, 8); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, sy, 0, sy + sh, [[0, mixHex('#0b1238', GOLD.deep, .25 * sA)], [1, '#070b26']]); ctx.fillRect(sx, sy, sw, sh);
    if (o.v != null) digits(ctx, o.v, sx + sw / 2, sy + sh * .66, 150, { align: 'center', a: sA, glow: .5 });
    caps(ctx, 'PEOPLE IN EXTREME POVERTY', sx + sw / 2, sy + sh * .87, sA, { size: 18, col: GOLD.lit, align: 'center', spacing: .24 });
  });
  const p0 = viewPt(c, .6, MS.scr[0], MS.scr[1]), p1 = viewPt(c, .6, MS.scr[0] + MS.scr[2], MS.scr[1] + MS.scr[3]); scr = [p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1]];
  view(ctx, c, 1, () => { ctx.fillStyle = lin(ctx, 0, 700, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-400, 700, W + 800, 600);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(960, 720); ctx.scale(1, .25); ctx.fillStyle = rad(ctx, 0, 0, 800, [[0, rgba(GOLD.lit, .2 * sA)], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.arc(0, 0, 800, 0, 7); ctx.fill(); ctx.restore(); });
  const cr = o.crowd ?? 1, li = o.lift ?? 0;
  if (cr > 0) {
    view(ctx, c, .9, () => crowd(ctx, t, { x0: 200, x1: 1720, y: 790, h: 170, n: 20, lift: li * .8, seed: 5, rim: GOLD.lit }));
    view(ctx, c, 1.15, () => { crowd(ctx, t, { x0: -60, x1: 600, y: 1010, h: 330, n: 4, lift: li, seed: 8, rim: GOLD.lit }); crowd(ctx, t, { x0: 1280, x1: 2000, y: 1020, h: 340, n: 4, lift: li, seed: 13, rim: GOLD.lit });
      if (o.you !== false) du(ctx, 900, 1030, 340, { pose: 'stand', view: 'back', back: .8, look: .55, dir: -1, light: 1, rim: mixHex(P.coat, GOLD.core, .5), armR: [lerp(.2, 2.85, li), lerp(.1, 3.05, li)], armL: [lerp(-.2, -2.8, li), lerp(-.1, -3, li)] }); });
  }
  const dg = viewPt(c, .6, MS.scr[0] + MS.scr[2] / 2, MS.scr[1] + MS.scr[3] * .66);
  return { screen: scr, digit: [dg[0], dg[1], 150 * dg[2]] };
}
// panel(ctx, x, y, w, h, t, fn, o): a rounded picture panel (one of the four screens of H.03): fn(ctx, w, h) draws in panel space (0..w, 0..h).
export function panel(ctx, x, y, w, h, t, fn, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - expoOut(u)) * 40);
  ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.save(); ctx.clip(); fn(ctx, w, h); ctx.restore();
  ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.stroke(); ctx.restore();
}
// smallScreen(ctx, x, y, w, h, v, t, o): a dark screen with the counter digits (stadium, TV, phone): o { a, size, glow }
export function smallScreen(ctx, x, y, w, h, v, t, o = {}) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w / 2, y + h / 2, w * 1.2, [[0, rgba(GOLD.lit, .2)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - w, y - h * 2, w * 3, h * 5); ctx.restore();
  ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.roundRect(x - 6, y - 6, w + 12, h + 12, 6); ctx.fill(); ctx.fillStyle = '#0a1036'; ctx.fillRect(x, y, w, h);
  digits(ctx, v, x + w / 2, y + h * .7, o.size ?? h * .55, { align: 'center', glow: .3 });
}
// fourScreens(ctx, t, o): H.03 "on every screen on Earth": four panels, the same number rolling on each. o { v, u [4] (panel in), cam }
//   Panels: a stadium screen · a living-room TV · a phone in a bus in Lomé · a market-square screen. Returns the market panel's screen rect.
export const FS = [[100, 96, 840, 370], [980, 96, 840, 370], [100, 496, 840, 350], [980, 496, 840, 350]];
export function fourScreens(ctx, t, o = {}) {
  const v = o.v ?? 0, U = o.u || [1, 1, 1, 1];
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [1, P.ind0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const sc = (i, fn) => panel(ctx, FS[i][0] + drift(t, 3, i), FS[i][1] + drift(t, 2, i + 3), FS[i][2], FS[i][3], t, fn, { u: U[i] });
  sc(0, (c, w, h) => {   // the stadium: tiers of tiny lights, a big screen above
    c.fillStyle = lin(c, 0, 0, 0, h, [[0, P.night0], [1, NIGHT.c]]); c.fillRect(0, 0, w, h);
    const r = prng(3); for (let row = 0; row < 7; row++) for (let i = 0; i < 70; i++) { const xx = (i / 70) * w + (row % 2) * 6, yy = h * .52 + row * 24 + Math.sin(i / 70 * Math.PI) * -30; c.fillStyle = rgba(r() < .3 ? GOLD.lit : INK.sub, .35 + .35 * r()); c.fillRect(xx, yy, 4, 4); }
    smallScreen(c, w * .3, 40, w * .4, h * .3, v, t, { size: 62 }); c.fillStyle = NIGHT.a; c.fillRect(w * .49, 40 + h * .3, 8, h * .2);
  });
  sc(1, (c, w, h) => {   // a living room: a window, a low cabinet, the TV, two people on a sofa seen from behind
    c.fillStyle = lin(c, 0, 0, 0, h, [[0, NIGHT.a], [1, NIGHT.b]]); c.fillRect(0, 0, w, h);
    c.fillStyle = mixHex(NIGHT.c, P.night0, .2); c.fillRect(60, 40, 170, 190); c.fillStyle = rgba(STEEL.lit, .08); c.fillRect(70, 50, 150, 170);
    smallScreen(c, w * .42, 70, w * .36, h * .36, v, t, { size: 58 }); c.fillStyle = NIGHT.d; c.fillRect(w * .38, 80 + h * .36, w * .44, 26);
    c.fillStyle = NIGHT.a; c.beginPath(); c.roundRect(w * .3, h * .76, w * .5, h * .3, 20); c.fill();
    person(c, w * .47, h * 1.02, 190, { pose: 'stand', view: 'back', rim: GOLD.lit }); person(c, w * .62, h * 1.04, 175, { pose: 'stand', view: 'back', long: true, rim: GOLD.lit });
  });
  sc(2, (c, w, h) => {   // a bus in Lomé: window frames, street lights streaming past, a hand holding a phone
    c.fillStyle = lin(c, 0, 0, 0, h, [[0, NIGHT.a], [1, NIGHT.c]]); c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { const xx = ((i * 140 - t * 260) % (w + 200) + w + 200) % (w + 200) - 100; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rad(c, xx, 90, 70, [[0, rgba(AMBER.base, .5)], [1, rgba(AMBER.base, 0)]]); c.fillRect(xx - 80, 20, 160, 140); c.restore(); }
    c.fillStyle = NIGHT.a; for (let i = 0; i < 4; i++) c.fillRect(i * w / 3 - 10, 0, 22, h * .62); c.fillRect(0, h * .6, w, h * .5);
    c.save(); c.translate(w * .62, h * .62); c.rotate(-.12); c.fillStyle = '#0c1436'; c.beginPath(); c.roundRect(-70, -120, 140, 250, 18); c.fill(); c.restore();
    c.save(); c.translate(w * .62, h * .62); c.rotate(-.12); smallScreen(c, -58, -106, 116, 200, v, t, { size: 30 }); c.restore();
    c.fillStyle = mixHex(P.night0, P.shade0, .45); c.beginPath(); c.ellipse(w * .62 + 30, h * .62 + 120, 70, 44, -.4, 0, 7); c.fill();
    caps(c, 'LOMÉ', 28, h - 26, 1, { size: 18, col: GOLD.lit, spacing: .3 });
  });
  sc(3, (c, w, h) => { c.save(); c.scale(w / W, h / H); c.translate(0, 120); marketSquare(c, t, { v, lift: 0 }); c.restore(); });
  const [x, y, w, h] = FS[3], s = MS.scr; return [x + s[0] * w / W, y + (s[1] + 120) * h / H, s[2] * w / W, s[3] * h / H];
}
// dotField(ctx, t, o): many tiny upright figure dots (H.04): k of them gone dark (counted). o { x, y, cols, rows, s, k, u, col }
export function dotField(ctx, t, o = {}) {
  const cols = o.cols ?? 60, rows = o.rows ?? 8, s = o.s ?? 22, u = clamp(o.u ?? 1), k = o.k ?? 0, col = o.col || GOLD.lit; if (u <= 0) return;
  const r = prng(o.seed ?? 4), N = cols * rows, order = Array.from({ length: N }, (_, i) => [r(), i]).sort((p, q) => p[0] - q[0]).map((p) => p[1]), rank = new Array(N); order.forEach((i, j) => (rank[i] = j));
  for (let i = 0; i < N; i++) {
    const cx = (o.x ?? 300) + (i % cols) * s, cy = (o.y ?? 640) + Math.floor(i / cols) * s * 1.5, ap = clamp(u * 3 - (i % cols) / cols * 2); if (ap <= 0) continue;
    const off = clamp(k - rank[i]); ctx.fillStyle = rgba(mixHex(col, NIGHT.d, off), ap * (1 - .65 * off));
    ctx.beginPath(); ctx.arc(cx, cy - s * .55, s * .13, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(cx - s * .15, cy - s * .38, s * .3, s * .4, s * .1); ctx.fill();
  }
}

// ======================================================================= money, coins, phones
// coin(ctx, x, y, r, t, o): a gold coin seen from the front (flat, grain gradient). o { label ('$1'), a, sliver: { frac (share of the coin,
//   e.g. .0046), lift 0..1 (the slice moves out along its angle), ang (where it sits, -π/2 = top), glow, shape ('cap' = a slice cut off the
//   rim along a chord, default below 3 %; 'wedge' = a pie slice, default from 3 %, e.g. the 6.36 % fee) }, tilt (0: round; 1: seen from
//   above at a slant, an ellipse) } → the slice's outer tip [x, y] (for carriers)
export function coin(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y]; const sl = o.sliver, f = sl ? sl.frac : 0, ang = sl?.ang ?? -Math.PI / 2, ty = 1 - .55 * (o.tilt ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(1, ty);
  halo(ctx, 0, 0, r * 1.7, .25, rgba(GOLD.lit, 1), GOLD.core);
  const body = (a0, a1) => { ctx.beginPath(); if (a1 - a0 < Math.PI * 2 - 1e-4) ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a1); ctx.closePath(); };
  const g = rad(ctx, -r * .3, -r * .35, r * 1.4, [[0, GOLD.core], [.45, GOLD.lit], [.85, GOLD.base], [1, GOLD.shade]]);
  const cap = f > 0 && (sl.shape ?? (f < .03 ? 'cap' : 'wedge')) === 'cap', capH = cap ? capAngle(f) : 0;
  const half = f * Math.PI, a0 = ang + (cap ? capH : half), a1 = ang - (cap ? capH : half) + Math.PI * 2;
  ctx.fillStyle = mixHex(GOLD.shade, P.night0, .4); ctx.beginPath(); ctx.arc(0, r * .05, r, 0, 7); ctx.fill();
  ctx.fillStyle = g; if (cap) { ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.closePath(); } else body(f > 0 ? a0 : 0, f > 0 ? a1 : Math.PI * 2); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = r * .025; ctx.beginPath(); ctx.arc(0, 0, r * .86, 0, 7); ctx.stroke();
  if (o.label !== '') T(ctx, o.label ?? '$1', 0, r * .2, { size: r * .62, serif: true, col: GOLD.shade, align: 'center' });
  let tip = [x, y];
  if (f > 0 && cap) { const L = (sl.lift ?? 0) * r * .9, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L, mid = r * (1 + Math.cos(capH)) / 2;
    ctx.save(); ctx.translate(dx, dy); ctx.globalCompositeOperation = 'lighter'; halo(ctx, Math.cos(ang) * mid, Math.sin(ang) * mid, r * .42, .55 * (sl.glow ?? 1), rgba(GOLD.lit, 1), GOLD.core); ctx.restore();
    ctx.save(); ctx.translate(dx, dy); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(0, 0, r, ang - capH, ang + capH); ctx.closePath(); ctx.fill(); ctx.restore();
    tip = [x + dx + Math.cos(ang) * r, y + (dy + Math.sin(ang) * r) * ty]; }
  else if (f > 0) { const L = (sl.lift ?? 0) * r * .9, dx = Math.cos(ang) * L, dy = Math.sin(ang) * L;
    ctx.save(); ctx.translate(dx, dy); ctx.globalCompositeOperation = 'lighter'; halo(ctx, Math.cos(ang) * r * .7, Math.sin(ang) * r * .7, r * .35, .5 * (sl.glow ?? 1), rgba(GOLD.lit, 1), GOLD.core); ctx.restore();
    ctx.save(); ctx.translate(dx, dy); ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, ang - half, ang + half); ctx.closePath(); ctx.fill(); ctx.restore();
    tip = [x + (dx + Math.cos(ang) * r) , y + (dy + Math.sin(ang) * r) * ty]; }
  ctx.restore(); return tip;
}
// capAngle(frac): half the central angle of a circular segment (a slice cut off the rim along a chord) whose area is frac of the disc:
//   θ − sin θ = 2π·frac (Newton). ½ cent of $1 (.0046) → a slice ≈ .55 r wide and ≈ .04 r thick: honest area, reads as a sliver, not a pointer.
export function capAngle(f) { let th = Math.cbrt(12 * Math.PI * f); for (let i = 0; i < 6; i++) th -= (th - Math.sin(th) - 2 * Math.PI * f) / Math.max(1e-9, 1 - Math.cos(th)); return clamp(th, 0, Math.PI * 2) / 2; }
// cloth(ctx, x, y, w, h, t): a woven cloth seen from above (the $3 coins lie on it): indigo with fine gold weave lines. Not a kitchen table (#95).
export function cloth(ctx, x, y, w, h, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(-.04 + drift(t, .004, 2)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, NIGHT.d], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .35); ctx.lineWidth = 2; for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, h * i / 9); ctx.lineTo(w, h * i / 9); ctx.stroke(); }
  ctx.strokeStyle = rgba(GOLD.lit, .22); ctx.lineWidth = 6; ctx.strokeRect(18, 18, w - 36, h - 36); ctx.restore();
}
// goods(ctx, kind, x, y, s, u): one of the five things $3 has to cover (2.06): 'food' (a loaf) · 'water' (a drop) · 'soap' (a bar) · 'bus'
//   (a ticket) · 'school' (an exercise book). Flat cream-gold icons on night; u rises; o.label prints the word under it.
export const GOODS = ['food', 'water', 'soap', 'bus', 'school'];
export function goods(ctx, kind, x, y, s, u = 1, o = {}) {
  if (u <= 0) return; const k = rise(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - k) * 30); ctx.fillStyle = o.col || GOLD.lit; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = s * .06;
  if (kind === 'food') { ctx.beginPath(); ctx.ellipse(0, 0, s * .5, s * .28, 0, Math.PI, 0); ctx.lineTo(s * .5, s * .14); ctx.lineTo(-s * .5, s * .14); ctx.closePath(); ctx.fill(); ctx.strokeStyle = NIGHT.a; for (const dx of [-.2, 0, .2]) { ctx.beginPath(); ctx.moveTo(dx * s - s * .06, -s * .2); ctx.lineTo(dx * s + s * .06, -s * .02); ctx.stroke(); } }
  if (kind === 'water') { ctx.beginPath(); ctx.moveTo(0, -s * .5); ctx.bezierCurveTo(s * .2, -s * .2, s * .36, 0, s * .36, s * .14); ctx.arc(0, s * .14, s * .36, 0, Math.PI); ctx.bezierCurveTo(-s * .36, 0, -s * .2, -s * .2, 0, -s * .5); ctx.fill(); }
  if (kind === 'soap') { ctx.beginPath(); ctx.roundRect(-s * .45, -s * .2, s * .9, s * .42, s * .14); ctx.fill(); ctx.fillStyle = rgba(P.cream, .8); for (const [bx, by, br] of [[-.5, -.4, .08], [-.3, -.55, .05], [.4, -.45, .06]]) { ctx.beginPath(); ctx.arc(bx * s, by * s, br * s, 0, 7); ctx.fill(); } }
  if (kind === 'bus') { ctx.beginPath(); ctx.roundRect(-s * .5, -s * .24, s, s * .48, s * .06); ctx.fill(); ctx.fillStyle = NIGHT.a; ctx.setLineDash([s * .05, s * .05]); ctx.strokeStyle = NIGHT.a; ctx.beginPath(); ctx.moveTo(s * .18, -s * .24); ctx.lineTo(s * .18, s * .24); ctx.stroke(); ctx.setLineDash([]); ctx.fillRect(-s * .4, -s * .1, s * .45, s * .06); ctx.fillRect(-s * .4, s * .03, s * .3, s * .06); }
  if (kind === 'school') { ctx.beginPath(); ctx.moveTo(0, -s * .3); ctx.lineTo(-s * .5, -s * .38); ctx.lineTo(-s * .5, s * .3); ctx.lineTo(0, s * .38); ctx.lineTo(s * .5, s * .3); ctx.lineTo(s * .5, -s * .38); ctx.closePath(); ctx.fill(); ctx.strokeStyle = NIGHT.a; ctx.beginPath(); ctx.moveTo(0, -s * .3); ctx.lineTo(0, s * .38); ctx.stroke(); }
  if (o.label) caps(ctx, o.label, 0, s * .7, 1, { size: Math.max(14, s * .2), col: P.cream, align: 'center', spacing: .18 });
  ctx.restore();
}
// miniPhone(ctx, x, y, h, t, o): a small phone (people's phones in Togo, Kenya, the village): dark body, screen glow. o { lit 0..1, text
//   (one caps line on the screen, e.g. 'MONEY RECEIVED'), coin 0..1 (a gold coin drops into the screen), rot, off (no signal: a crossed
//   bar), a } → screen centre [x, y]
export function miniPhone(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x, y]; const w = h * .5, lit = o.lit ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  if (lit > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 0, 0, h * 1.1, [[0, rgba(CYAN.body, .22 * lit)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(-h * 1.2, -h * 1.2, h * 2.4, h * 2.4); ctx.restore(); }
  ctx.fillStyle = '#0b1234'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .16); ctx.fill(); ctx.strokeStyle = rgba(STEEL.base, .5); ctx.lineWidth = Math.max(1, h * .012); ctx.stroke();
  ctx.fillStyle = mixHex('#0a1036', mixHex(CYAN.deep, CYAN.body, .25), lit); ctx.beginPath(); ctx.roundRect(-w * .42, -h * .43, w * .84, h * .86, w * .08); ctx.fill();
  if (o.text && lit > .1) { wrap(o.text, Math.max(9, h * .07), w * .76, false).forEach((ln, i) => caps(ctx, ln, 0, -h * .02 + i * h * .09, lit, { size: Math.max(9, h * .07), col: CYAN.core, align: 'center', spacing: .1 })); }
  const cu = o.coin ?? 0; if (cu > 0) { const yy = lerp(-h * .9, -h * .2, expoOut(clamp(cu * 1.4))); coin(ctx, 0, yy, w * .22, t, { label: '', a: clamp(cu * 4) * (1 - span(cu, .85, 1)) }); }
  if (o.off) { ctx.strokeStyle = rgba(STEEL.lit, .8); ctx.lineWidth = h * .025; ctx.beginPath(); ctx.moveTo(-w * .25, -h * .2); ctx.lineTo(w * .25, h * .2); ctx.stroke(); }
  ctx.restore(); return [x, y];
}
// moneyPath(ctx, pts, u, t, o): a gold path of money between points (the Kenya loop shop → tailor → farmer → shop; remittance lines).
//   u 0..1 draws it; a coin travels at its head. o { w (line width 4), col, coin (true), dash, close } → head position
export function moneyPath(ctx, pts, u, t, o = {}) {
  if (u <= 0 || pts.length < 2) return pts[0]; const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const goal = L * clamp(u); let acc = 0, head = pts[0]; const col = o.col || GOLD.lit;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = o.w ?? 4; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= goal) { const f = (goal - acc) / seg[i - 1]; head = lerpPt(pts[i - 1], pts[i], f); ctx.lineTo(...head); break; } ctx.lineTo(...pts[i]); acc += seg[i - 1]; head = pts[i]; }
  ctx.stroke(); ctx.restore();
  if (o.coin !== false && u < 1) { halo(ctx, head[0], head[1], 40, .5, rgba(GOLD.lit, 1), GOLD.core); coin(ctx, head[0], head[1], 14, t, { label: '' }); }
  return head;
}
// streams(ctx, t, o): money flowing into poorer countries as lines from the left edge into a target point (3.19, 4.01). o { x0, x1, y (target y),
//   lines: [{ w (px thickness), dy (start offset), label, u 0..1, col, mute }] } – the line's label sits above its start
export function streams(ctx, t, o = {}) {
  const x0 = o.x0 ?? 140, x1 = o.x1 ?? 1500, y = o.y ?? 560;
  for (const L of o.lines || []) { const u = clamp(L.u ?? 1); if (u <= 0) continue; const ys = y + (L.dy ?? 0), xe = lerp(x0, x1, sineIO(u)), col = L.col || GOLD.lit;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .18); ctx.lineWidth = L.w * 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, ys); ctx.bezierCurveTo(lerp(x0, x1, .5), ys, lerp(x0, x1, .6), y, xe, lerp(ys, y, sineIO(u))); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = L.mute ? rgba(col, .5) : col; ctx.lineWidth = L.w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, ys); ctx.bezierCurveTo(lerp(x0, x1, .5), ys, lerp(x0, x1, .6), y, xe, lerp(ys, y, sineIO(u))); ctx.stroke();
    // flowing pulses along the line (money moving)
    for (let k = 0; k < 6; k++) { const p = ((t * .22 + k / 6) % 1) * u, px = lerp(x0, xe, p), py = lerp(ys, lerp(ys, y, sineIO(u)), sineIO(p)); ctx.fillStyle = rgba(GOLD.core, .7); ctx.beginPath(); ctx.arc(px, py, Math.max(2, L.w * .35), 0, 7); ctx.fill(); }
    if (L.label) caps(ctx, L.label, x0 + 10, ys - L.w / 2 - 18, span(u, .2, .6), { size: 22, col: L.mute ? INK.sub : P.cream, spacing: .18 }); }
}

// ======================================================================= FIND: maps, the register, satellites
// GEO: very coarse outlines (lon, lat) for maps without flags. geo(box, bounds) → (lon, lat) → [x, y] (equirectangular). outline(ctx, name,
//   P, o) fills/strokes one shape: o { fill, stroke, lw, a }. Shapes: africa · europe · asia · namerica · samerica · australia · togo ·
//   nigeria · kenya · india · mexico · barbados · sumatra · borneo · java · sulawesi · papua (INDONESIA = the last five).
export const GEO = {
  africa: [[-17, 21], [-16, 28], [-10, 30], [-6, 35.8], [10, 37], [11, 33], [20, 31], [32, 31.5], [34, 28], [43, 12], [51, 12], [44, 0], [40, -10], [40, -16], [35, -24], [32, -29], [27, -34], [20, -35], [17, -30], [12, -17], [13, -6], [9, -1], [9, 4], [5, 4.3], [1, 6], [-4, 5], [-8, 4.5], [-13, 8], [-17, 14]],
  europe: [[-9, 37], [-9, 43], [-2, 43.5], [-4, 48], [2, 51], [5, 53.4], [8, 54], [10, 57.5], [5, 62], [10, 64], [15, 69], [25, 71], [30, 70], [40, 67], [44, 46], [37, 45], [28, 41], [26, 38], [23, 36.5], [20, 40], [16, 38], [12, 44], [8, 44], [3, 43], [-1, 37]],
  asia: [[26, 40], [36, 36], [35, 32], [43, 12], [52, 17], [57, 23], [62, 25], [67, 24], [72, 21], [77, 8], [80, 13], [80, 15], [88, 22], [92, 21], [98, 16], [100, 7], [104, 1.3], [104, 10], [109, 12], [108, 21], [118, 24], [122, 31], [121, 40], [130, 43], [135, 44], [141, 52], [140, 60], [160, 61], [180, 66], [180, 72], [140, 73], [110, 77], [75, 73], [60, 70], [45, 68], [40, 66], [44, 46], [37, 45], [28, 41]],
  namerica: [[-168, 66], [-160, 70], [-140, 70], [-125, 70], [-95, 72], [-80, 73], [-62, 67], [-60, 55], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 25], [-82, 27], [-84, 30], [-90, 29], [-97, 27], [-97, 22], [-90, 21], [-87, 15], [-83, 9], [-79, 8], [-86, 12], [-92, 14], [-105, 20], [-110, 23], [-115, 30], [-117, 33], [-121, 35], [-124, 40], [-124, 47], [-130, 55], [-140, 60], [-150, 59], [-160, 58], [-165, 61]],
  samerica: [[-79, 8], [-72, 12], [-62, 11], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -10], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-62, -39], [-65, -45], [-68, -50], [-69, -55], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 0], [-78, 2]],
  australia: [[114, -22], [114, -34], [118, -35], [124, -33], [131, -31], [138, -35], [141, -38], [147, -38], [150, -37], [153, -31], [153, -25], [146, -19], [142, -10], [140, -17], [136, -12], [131, -12], [126, -14], [121, -19]],
  togo: [[-0.15, 11.1], [0.9, 10.95], [0.75, 10.3], [1.4, 9.3], [1.6, 6.25], [1.2, 6.1], [0.65, 6.3], [0.5, 7.4], [0.6, 8.2], [0.35, 9.0], [0.5, 9.9], [-0.1, 10.6]],
  nigeria: [[2.7, 6.4], [2.8, 9.1], [3.6, 11.7], [4.1, 13.5], [6, 13.7], [9, 12.9], [12.4, 13.3], [14.1, 13.1], [13.4, 10.5], [11.7, 7], [9.6, 4.9], [8.5, 4.5], [6.1, 4.3], [5, 5.6], [4.3, 6.3]],
  kenya: [[34, 4.6], [35.9, 5.2], [38.8, 3.5], [41.6, 3.9], [41, -1.7], [39.2, -4.7], [37.6, -3.3], [34, -1], [34.6, 1.2]],
  india: [[68.5, 23.5], [72.8, 21], [73.5, 16], [77, 8.2], [80.2, 13], [80.3, 15.5], [82, 17], [87, 21.6], [88.8, 22], [92, 25], [95, 27.5], [91, 28], [88, 27.3], [84, 28], [80, 30], [78.5, 32.5], [76, 35], [74, 34.5], [74.5, 31], [71, 28], [69.5, 26.5]],
  mexico: [[-117, 32.6], [-111, 31.3], [-106, 31.7], [-103, 29], [-99.5, 27.5], [-97.5, 26], [-97.5, 22], [-95, 18.5], [-91, 19], [-90.5, 21.3], [-87, 21.5], [-88, 18], [-92, 15], [-94.5, 16.2], [-97, 15.9], [-105, 19.8], [-106, 23], [-109.5, 26.5], [-112.5, 30], [-114.5, 30]],
  barbados: [[-59.65, 13.07], [-59.63, 13.2], [-59.6, 13.32], [-59.52, 13.28], [-59.43, 13.17], [-59.42, 13.1], [-59.5, 13.04]],
  sumatra: [[95, 5.5], [98, 4], [104, -2], [106, -6], [103, -5], [100, -1], [96, 3]], borneo: [[109, 1.5], [111, -3], [116, -4], [119, 1], [117, 7], [113, 3]],
  java: [[105.5, -6], [114, -7], [114, -8.5], [106, -7]], sulawesi: [[119, -5.5], [120, 1], [124, 1], [121, -1], [123, -5]], papua: [[131, -1], [141, -2.5], [141, -9], [138, -8], [135, -4]],
};
// GEO_NE (B1, lead-approved map fix): real outlines from Natural Earth (public domain), data/geo100.json, built by tools/geo100.py
//   (Douglas–Peucker simplified; continents = union of the 1:110m countries; close-up countries from 1:50m). A shape is one ring
//   [[lon, lat], …] or several rings [[[lon, lat], …], …] (islands). The coarse hand-drawn rings above stay as the fallback.
//   GEO_NE.eastsouthasia = { iso3: rings } (the East + South Asia highlight of 6.04, also in GEO as 'esa_<iso3>'), GEO_NE.westafrica = keys.
export const GEO_NE = (() => { try { return JSON.parse(fs.readFileSync(new URL('../data/geo100.json', import.meta.url), 'utf8')); } catch { return null; } })();
if (GEO_NE) { Object.assign(GEO, GEO_NE.countries, GEO_NE.continents); for (const [k, v] of Object.entries(GEO_NE.eastsouthasia)) GEO['esa_' + k] = v; }
export const INDONESIA = GEO_NE ? ['indonesia'] : ['sumatra', 'borneo', 'java', 'sulawesi', 'papua'];
export const WORLD = ['namerica', 'samerica', 'europe', 'africa', 'asia', 'australia'];
export const geo = ([x, y, w, h], [lo0, la0, lo1, la1]) => (lon, lat) => [x + (lon - lo0) / (lo1 - lo0) * w, y + (la1 - lat) / (la1 - la0) * h];
const ringsOf = (shp) => (Array.isArray(shp[0][0]) ? shp : [shp]);
const CENTRE = new Map();   // name → [lon, lat]: area centroid of the largest ring (labels and pins sit inside the shape)
export function geoCentre(name) {
  if (CENTRE.has(name)) return CENTRE.get(name); const shp = GEO[name]; if (!shp) return null;
  let best = null, bestA = -1;
  for (const r of ringsOf(shp)) { let A = 0, cx = 0, cy = 0; for (let i = 0; i < r.length; i++) { const [x0, y0] = r[i], [x1, y1] = r[(i + 1) % r.length], c = x0 * y1 - x1 * y0; A += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c; }
    if (Math.abs(A) > bestA) { bestA = Math.abs(A); best = Math.abs(A) > 1e-12 ? [cx / (3 * A), cy / (3 * A)] : r[0]; } }
  CENTRE.set(name, best); return best;
}
export function outline(ctx, name, Pj, o = {}) {
  const shp = GEO[name]; if (!shp || (o.a ?? 1) <= 0) return null; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.beginPath();
  for (const r of ringsOf(shp)) { r.forEach(([lo, la], i) => { const [x, y] = Pj(lo, la); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); }
  if (o.fill !== null) { ctx.fillStyle = o.fill || rgba(STEEL.shade, .35); ctx.fill(); }
  if (o.stroke !== null) { ctx.strokeStyle = o.stroke || rgba(STEEL.lit, .55); ctx.lineWidth = o.lw ?? 2; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore(); const c = geoCentre(name); return Pj(c[0], c[1]);
}
// worldMap(ctx, t, o): all continents as quiet outlines in a box. o { box [x,y,w,h], bounds [lo0, la0, lo1, la1] (default the whole world
//   without the poles), a, fill, stroke } → the projection Pj (lon, lat) → [x, y] (pin dots, labels and highlights with it)
export function worldMap(ctx, t, o = {}) {
  const Pj = geo(o.box || [140, 150, 1640, 700], o.bounds || [-170, -45, 180, 75]);
  for (const n of WORLD) outline(ctx, n, Pj, { a: o.a ?? 1, fill: o.fill || rgba(NIGHT.d, .9), stroke: o.stroke || rgba(STEEL.base, .35), lw: 1.5 });
  return Pj;
}
// pin(ctx, x, y, t, o): a glowing point on a map with a label. o { col, r, label, side (1 right / -1 left), u, pulse }
export function pin(ctx, x, y, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const col = o.col || GOLD.lit, r = (o.r ?? 8) * expoOut(u);
  halo(ctx, x, y, r * 5, .5 * u, rgba(col, 1), mixHex(col, '#ffffff', .6)); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  if (o.pulse) { const p = (t * .6) % 1; ctx.strokeStyle = rgba(col, .6 * (1 - p) * u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + p * 40, 0, 7); ctx.stroke(); }
  if (o.label) caps(ctx, o.label, x + (o.side ?? 1) * (r + 16), y + 8, span(u, .3, 1), { size: o.size ?? 22, col: o.lcol || P.cream, align: (o.side ?? 1) > 0 ? 'left' : 'right', spacing: .16 });
}
// register(ctx, x, y, w, h, t, o): a ruled register book, open: the list of the poorest (3.03: every line blank; 9.06 the same book).
//   o { u 0..1 (opens), fill 0..1 (lines filled with grey bars), head ('REGISTER OF THE POOREST'), a }
export function register(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 50); ctx.rotate(-.02 + drift(t, .003, 7));
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(-w / 2 + 12, -h / 2 + 18, w, h);
  for (const s of [-1, 1]) { ctx.save(); ctx.scale(s, 1); ctx.fillStyle = lin(ctx, 0, 0, w / 2, 0, [[0, PAPER.edge], [.1, PAPER.body], [1, PAPER.lit]]); ctx.beginPath(); ctx.moveTo(0, -h / 2); ctx.lineTo(w / 2 * sineIO(span(u, 0, .8)), -h / 2 + 8); ctx.lineTo(w / 2 * sineIO(span(u, 0, .8)), h / 2); ctx.lineTo(0, h / 2 - 6); ctx.fill(); ctx.restore(); }
  const rows = 12, f = o.fill ?? 0; for (let i = 0; i < rows; i++) { const yy = -h / 2 + 70 + i * (h - 100) / rows; for (const s of [-1, 1]) { ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(s < 0 ? -w / 2 + 30 : 26, yy, w / 2 - 56, 1.5);
    const fk = clamp(f * rows - i); if (fk > 0) { ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(s < 0 ? -w / 2 + 34 : 30, yy - 12, (w / 2 - 90) * fk * (.6 + .4 * ((i * 7 + (s > 0 ? 3 : 0)) % 5) / 5), 8); } } }
  if (o.head) T(ctx, o.head, -w / 2 + 34, -h / 2 + 44, { size: 15, weight: 600, col: PAPER.ink2, spacing: .14 });
  ctx.restore();
}
// dayTiles(ctx, x, y, n, t, o): n small day tiles in a row (NOVISSI · 10 DAYS): o { k (tiles filled, fractional builds), s (tile 74), gap, col, label (under) }
export function dayTiles(ctx, x, y, n, t, o = {}) {
  const s = o.s ?? 74, g = o.gap ?? 14, k = o.k ?? n, col = o.col || GOLD.lit;
  for (let i = 0; i < n; i++) { const f = clamp(k - i), xx = x + i * (s + g); ctx.fillStyle = rgba(INK.sub, .18); ctx.beginPath(); ctx.roundRect(xx, y, s, s, 8); ctx.fill();
    if (f > 0) { ctx.fillStyle = mixHex(NIGHT.d, col, f); ctx.beginPath(); ctx.roundRect(xx, y + s * (1 - expoOut(f)), s, s * expoOut(f), 8); ctx.fill(); }
    caps(ctx, `DAY ${i + 1}`, xx + s / 2, y + s + 30, clamp(f * 2), { size: 13, col: INK.sub, align: 'center', spacing: .12 }); }
}
// roofs(ctx, t, o): THE SATELLITE VIEW (3.06/3.07): from above, a village of roofs (tin = steel rectangles, thatch = gold-brown circles) →
//   cyan phone-trace dots rise from them (dots) → both merge into a poverty map of cells (cells: 0..1; poorer cells darker gold) → a scan line
//   selects the poorest cells (select 0..1). o { x, y, w, h, u, dots, cells, select, seed } → the selected cells [[x, y, s]]
export function roofs(ctx, t, o = {}) {
  const x = o.x ?? 360, y = o.y ?? 170, w = o.w ?? 1200, h = o.h ?? 640, u = clamp(o.u ?? 1), r = prng(o.seed ?? 12), cells = o.cells ?? 0, dots = o.dots ?? 0, sel = o.select ?? 0; if (u <= 0) return [];
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, mixHex(NIGHT.c, '#3a3a30', .25)], [1, NIGHT.b]]); ctx.fillRect(x, y, w, h);
  const G = 12, cw = w / G, chh = h / 7, pov = []; for (let j = 0; j < 7; j++) for (let i = 0; i < G; i++) pov.push(.5 + .5 * Math.sin(i * .9 + j * 1.7) * Math.cos(i * .37 - j * .5));
  for (let n = 0; n < 160; n++) { const px = x + r() * w, py = y + r() * h, ci = Math.min(G - 1, Math.floor((px - x) / cw)), cj = Math.min(6, Math.floor((py - y) / chh)), poor = pov[cj * G + ci], thatch = r() < poor;
    ctx.save(); ctx.globalAlpha *= 1 - .7 * cells; ctx.translate(px, py); ctx.rotate(r() * 3);
    if (thatch) { ctx.fillStyle = mixHex(GOLD.shade, P.night0, .2); ctx.beginPath(); ctx.arc(0, 0, 9 + r() * 6, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .4); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, 4, 0, 7); ctx.stroke(); }
    else { ctx.fillStyle = mixHex(STEEL.base, NIGHT.d, .35); ctx.fillRect(-14, -9, 28, 18); ctx.fillStyle = rgba(STEEL.core, .4); ctx.fillRect(-14, -1, 28, 2); }
    ctx.restore();
    if (dots > 0 && r() < .6) { const k = clamp(dots * 2 - n / 160), lift = expoOut(k) * 18; if (k > 0) { ctx.fillStyle = rgba(CYAN.body, .85 * k * (1 - .6 * cells)); ctx.beginPath(); ctx.arc(px + 10, py - lift, 3.5, 0, 7); ctx.fill(); } }
  }
  const out = [];
  if (cells > 0) for (let j = 0; j < 7; j++) for (let i = 0; i < G; i++) { const p = pov[j * G + i], k = clamp(cells * 3 - (i + j) / (G + 7) * 2); if (k <= 0) continue;
    const cx = x + i * cw, cy = y + j * chh; ctx.fillStyle = rgba(mixHex(NIGHT.d, GOLD.base, p), .85 * k); ctx.fillRect(cx + 2, cy + 2, cw - 4, chh - 4);
    if (sel > 0 && p > .72) { const sk = clamp(sel * 3 - i / G * 2); if (sk > 0) { ctx.strokeStyle = rgba(CYAN.core, sk); ctx.lineWidth = 3; ctx.strokeRect(cx + 4, cy + 4, cw - 8, chh - 8); out.push([cx + cw / 2, cy + chh / 2, cw]); } } }
  if (sel > 0 && sel < 1) { const sx = x + w * sel; ctx.fillStyle = rgba(CYAN.body, .8); ctx.fillRect(sx - 2, y, 4, h); halo(ctx, sx, y + h / 2, 120, .25, rgba(CYAN.body, 1), CYAN.core); }
  ctx.restore(); ctx.strokeStyle = rgba(STEEL.lit, .3); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke();
  return out;
}

// ======================================================================= THE PLAN: floor and ladder (the film's one diagram system)
// plank(ctx, x0, x1, y, t, o): THE FLOOR: a plank of light (cream-gold) people can stand on. o { u 0..1 (draws from the centre out), dashed
//   (0..1: still open = dashed outline), th (thickness 18), glow, label, a }
export function plank(ctx, x0, x1, y, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || (o.a ?? 1) <= 0) return; const th = o.th ?? 18, m = (x0 + x1) / 2, hw = (x1 - x0) / 2 * sineIO(u), d = o.dashed ?? 0;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (d < 1) { ctx.save(); ctx.globalAlpha *= 1 - d; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y - 60, 0, y + 50, [[0, rgba(GOLD.lit, 0)], [.6, rgba(GOLD.lit, .16 * (o.glow ?? 1))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(m - hw, y - 60, hw * 2, 110); ctx.restore();
    ctx.fillStyle = lin(ctx, 0, y, 0, y + th, [[0, mixHex(GOLD.core, P.cream, .4)], [.3, GOLD.lit], [1, GOLD.shade]]); ctx.globalAlpha *= 1 - d; ctx.beginPath(); ctx.roundRect(m - hw, y, hw * 2, th, 4); ctx.fill(); ctx.globalAlpha /= Math.max(1e-3, 1 - d); }
  if (d > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * d); ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 10; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(m - hw, y, hw * 2, th, 4); ctx.stroke(); ctx.setLineDash([]); }
  if (o.label) caps(ctx, o.label, m, y + th + 40, span(u, .5, 1), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 });
  ctx.restore();
}
// ladder(ctx, x, yb, yt, t, o): THE LADDER (growth), standing on the plank: two rails and rungs of light. o { w (rail distance 150), n (rungs 6),
//   u 0..1 (grows up), col, labels {i: 'SERVICES'} (caps beside rung i, 0 = bottom), cut {i, u} (a cyan cut runs through rung i), gone {i: 0..1}
//   (rung i dissolves into cyan pixels), a } → rung positions [[x0, x1, y]]
export function ladder(ctx, x, yb, yt, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || (o.a ?? 1) <= 0) return []; const w = o.w ?? 150, n = o.n ?? 6, col = o.col || GOLD.lit, top = lerp(yb, yt, expoOut(u)), out = [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round';
  for (const s of [-1, 1]) { ctx.strokeStyle = mixHex(col, STEEL.base, .35); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x + s * w / 2, yb); ctx.lineTo(x + s * w / 2 * .92, top); ctx.stroke(); }
  for (let i = 0; i < n; i++) { const yy = lerp(yb, yt, (i + .6) / (n + .2)); if (yy < top) continue; const k = clamp((yb - yy) / Math.max(1, yb - top) < 1 ? 1 : 0), gone = (o.gone || {})[i] ?? 0;
    const xa = x - w / 2 * (1 - .08 * i / n), xb = x + w / 2 * (1 - .08 * i / n); out.push([xa, xb, yy]);
    if (gone < 1) { ctx.save(); ctx.globalAlpha *= (1 - gone) * k; ctx.strokeStyle = mixHex(col, CYAN.body, gone); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); ctx.restore(); }
    if (gone > 0 && gone < 1) { const r = prng(30 + i); for (let p = 0; p < 26; p++) { const px = lerp(xa, xb, r()), py = yy - gone * (20 + r() * 70); ctx.fillStyle = rgba(CYAN.body, (1 - gone) * .9); ctx.fillRect(px, py, 4, 4); } }
    const lab = (o.labels || {})[i]; if (lab) caps(ctx, lab, xb + 30, yy + 8, (1 - gone * .7), { size: 20, col: gone > 0 ? CYAN.body : P.cream, spacing: .16 });
  }
  const c = o.cut; if (c && c.u > 0 && out[c.i]) { const [xa, xb, yy] = out[c.i], cx = lerp(xa - 60, xb + 60, sineIO(c.u)); ctx.strokeStyle = CYAN.core; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xa - 60, yy - 18); ctx.lineTo(cx, yy - 18 + (cx - xa + 60) * .0); ctx.stroke(); halo(ctx, cx, yy - 18, 50, .6, rgba(CYAN.body, 1), CYAN.core); }
  ctx.restore(); return out;
}
// planChain(ctx, t, o): THE PLAN (4.08 ff., 6.06): three words FIND → PAY → FLOOR in a row, each with its chapter sign; o { x (centre), y,
//   u [3] (word in), tick [3] (gold tick), dashed (FLOOR still open 0..1), stamp ('OBJECTION' on FLOOR, 0..1), gap (380) }
export function planChain(ctx, t, o = {}) {
  const x = o.x ?? W / 2, y = o.y ?? 420, g = o.gap ?? 420, U = o.u || [1, 1, 1], tk = o.tick || [0, 0, 0], names = ['FIND', 'PAY', 'FLOOR'];
  names.forEach((nm, i) => { const xx = x + (i - 1) * g, u = clamp(U[i]); if (u <= 0) return;
    chapterSign(ctx, i + 1, xx, y - 120, 70, u, t); big(ctx, [[nm, i === 2 ? .5 : 0]], xx, y, 96, u, { align: 'center', serif: true });
    if (i < 2 && clamp(U[i + 1]) > 0) { const a = clamp(U[i + 1] * 2), x0 = xx + 130, x1 = xx + g - 130; ctx.strokeStyle = rgba(P.cream, .7 * a); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y - 32); ctx.lineTo(lerp(x0, x1, sineIO(a)), y - 32); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1 - 14, y - 42); ctx.lineTo(x1, y - 32); ctx.lineTo(x1 - 14, y - 22); ctx.globalAlpha = a; ctx.stroke(); ctx.globalAlpha = 1; }
    if (tk[i] > 0) B.uiCheck(ctx, xx + 120, y - 110, 46, GOLD.lit, tk[i]);
    if (i === 2 && (o.dashed ?? 0) > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .7 * o.dashed); ctx.setLineDash([12, 9]); ctx.lineDashOffset = -t * 8; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(xx - 170, y - 200, 340, 250, 14); ctx.stroke(); ctx.restore(); }
    if (i === 2 && (o.stamp ?? 0) > 0) B.stamp(ctx, 'OBJECTION', xx, y - 210, o.stamp, { col: AMBER.base, size: 34, rot: -.08 });
  });
}

// ======================================================================= the five chapters (§13.12): one colour and one sign each
export const CHAPTERS = [
  { n: 1, name: 'FIND', col: CYAN.body, line: 'A MACHINE THAT FINDS' }, { n: 2, name: 'PAY', col: GOLD.lit, line: 'A PHONE THAT PAYS' },
  { n: 3, name: 'FLOOR', col: '#f3e2b8', line: 'A FLOOR UNDER EVERYONE' }, { n: 4, name: 'LADDER', col: '#c9d6ea', line: 'A LADDER PEOPLE BUILD' },
  { n: 5, name: 'PEACE', col: '#fff3dc', line: 'PEACE WHERE THERE IS WAR' }];
// chapterSign(ctx, n, x, y, s, u, t): the chapter's sign: 1 a scan ring (cyan) · 2 a coin · 3 a plank · 4 three rungs · 5 two open hands (simple arcs)
export function chapterSign(ctx, n, x, y, s, u = 1, t = 0) {
  if (u <= 0) return; const C = CHAPTERS[n - 1], col = C.col, e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y); ctx.scale(e, e); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = s * .07; ctx.lineCap = 'round';
  if (n === 1) { ctx.beginPath(); ctx.arc(0, 0, s * .42, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, s * .16, 0, 7); ctx.fill(); const q = t * 1.3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * s * .42, Math.sin(q) * s * .42); ctx.stroke(); }
  if (n === 2) { coin(ctx, 0, 0, s * .4, t, { label: '' }); }
  if (n === 3) { ctx.beginPath(); ctx.roundRect(-s * .5, -s * .08, s, s * .16, 3); ctx.fill(); for (const dx of [-.3, 0, .3]) { ctx.beginPath(); ctx.arc(dx * s, -s * .26, s * .07, 0, 7); ctx.fill(); } }
  if (n === 4) { for (const dx of [-.22, .22]) { ctx.beginPath(); ctx.moveTo(dx * s, s * .45); ctx.lineTo(dx * s, -s * .45); ctx.stroke(); } for (const dy of [-.25, 0, .25]) { ctx.beginPath(); ctx.moveTo(-s * .22, dy * s); ctx.lineTo(s * .22, dy * s); ctx.stroke(); } }
  if (n === 5) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * s * .16, s * .05, s * .3, sd < 0 ? Math.PI * .5 : Math.PI * .15, sd < 0 ? Math.PI * .85 : Math.PI * .5); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sd * s * .1, s * .2); ctx.lineTo(sd * s * .42, -s * .2); ctx.stroke(); } }
  ctx.restore();
}
// chapterCard(ctx, t, o): the big chapter card 'n OF 5' + name + the line (§13.12). o { n, u 0..1 (in), out 0..1, x, y (centre) }
export function chapterCard(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return; const C = CHAPTERS[o.n - 1], x = o.x ?? W / 2, y = o.y ?? 470;
  ctx.save(); ctx.globalAlpha *= 1 - sineIO(out); ctx.translate(0, -60 * sineIO(out));
  chapterSign(ctx, o.n, x, y - 250, 100, u, t);
  caps(ctx, `${o.n} OF 5`, x, y - 150, span(u, .1, .6), { size: 26, col: C.col, align: 'center', spacing: .4 });
  big(ctx, [[C.name, 0]], x, y + 40, 150, span(u, .2, 1), { align: 'center', serif: true });
  caps(ctx, C.line, x, y + 110, span(u, .5, 1), { size: 22, col: P.cream, align: 'center', spacing: .26 });
  const k = sineIO(span(u, .3, 1)); ctx.fillStyle = rgba(C.col, .8); ctx.fillRect(x - 300 * k, y + 64, 600 * k, 2);
  ctx.restore();
}
// chapterStrip(ctx, t, o): the bar that counts along (top left, under the HUD tag): five segments, done = filled, current = lit + name.
//   o { n (current 1..5, fractional = moving), u 0..1 (show), x, y }
export function chapterStrip(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const x = o.x ?? 104, y = o.y ?? 118, n = o.n ?? 1, sw = 46, g = 8;
  ctx.save(); ctx.globalAlpha *= u;
  CHAPTERS.forEach((C, i) => { const on = clamp(n - i), cur = Math.round(n) === i + 1; ctx.fillStyle = on > 0 ? rgba(C.col, cur ? 1 : .55) : rgba(INK.sub, .25); ctx.fillRect(x + i * (sw + g), y, sw, cur ? 6 : 4); });
  const C = CHAPTERS[clamp(Math.round(n), 1, 5) - 1]; caps(ctx, `${C.n} OF 5 · ${C.name}`, x + 5 * (sw + g) + 14, y + 8, 1, { size: 15, col: C.col, spacing: .2 });
  ctx.restore();
}

// ======================================================================= the price, the world economy, aid, interest
// block(ctx, x, y, w, h, t, o): a value block standing on a base line (the cost of the floor; the extra interest): flat gold (o.col), its value in
//   serif on top, a caps label under the base. o { u 0..1 (grows up from the base), value, label, col, note (small caps second line) }
export function block(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const hh = h * expoOut(u), col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(col, P.night0, .25)], [.5, col], [1, mixHex(col, GOLD.shade, .4)]]); ctx.fillRect(x, y - hh, w, hh);
  ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(x, y - hh, w, 2);
  if (o.value) T(ctx, o.value, x + w / 2, y - hh - 24, { size: o.vsize ?? 54, serif: true, col: P.cream, align: 'center', a: span(u, .4, 1) });
  if (o.label) caps(ctx, o.label, x + w / 2, y + 40, span(u, .3, 1), { size: 19, col: P.cream, align: 'center', spacing: .14 });
  if (o.note) caps(ctx, o.note, x + w / 2, y + 68, span(u, .5, 1), { size: 15, col: INK.sub, align: 'center', spacing: .14 });
  ctx.restore();
}
// worldField(ctx, t, o): THE WORLD ECONOMY as a field of cells (default 1000 = 0.1 % each); `lit` cells (fractional) glow gold from the
//   bottom-right corner (0.46 % = 4.6 cells). o { x, y, cols (50), rows (20), s (cell 22), gap (4), lit, u, label }
export function worldField(ctx, t, o = {}) {
  const cols = o.cols ?? 50, rows = o.rows ?? 20, s = o.s ?? 22, g = o.gap ?? 4, u = clamp(o.u ?? 1), lit = o.lit ?? 0, x = o.x ?? 310, y = o.y ?? 260; if (u <= 0) return;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const idx = (rows - 1 - j) * cols + (cols - 1 - i), ap = clamp(u * 2.4 - (i + j) / (cols + rows) * 1.4); if (ap <= 0) continue; const on = clamp(lit - idx);
    ctx.fillStyle = on > 0 ? mixHex(NIGHT.d, GOLD.core, on) : rgba(STEEL.shade, .42 * ap); ctx.fillRect(x + i * (s + g), y + j * (s + g), s, s);
    if (on > 0) halo(ctx, x + i * (s + g) + s / 2, y + j * (s + g) + s / 2, s * 2.4, .5 * on, rgba(GOLD.lit, 1), GOLD.core); }
  if (o.label) caps(ctx, o.label, x, y - 24, u, { size: 20, col: STEEL.lit, spacing: .2 });
}
// dropBar(ctx, t, o): a vertical steel bar that drops by a share (aid −23 %, then a dashed −7 %): the lost part falls away with an AMBER edge
//   (no red). o { x, y (base), w, h (full), drop (0..1 share lost), du 0..1 (the drop happens), ghost (second dashed drop share), gu, label, value }
export function dropBar(ctx, t, o = {}) {
  const x = o.x ?? 800, y = o.y ?? 760, w = o.w ?? 200, h = o.h ?? 420, d = (o.drop ?? 0) * expoOut(clamp(o.du ?? 0)), hh = h * (1 - d);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, STEEL.shade], [.5, STEEL.base], [1, STEEL.shade]]); ctx.fillRect(x, y - hh, w, hh);
  if (d > 0) { const fall = expoOut(clamp(o.du ?? 0)), lost = h * (o.drop ?? 0); ctx.save(); ctx.globalAlpha *= 1 - span(o.du ?? 0, .5, 1) * .7; ctx.strokeStyle = AMBER.base; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.strokeRect(x, y - h + fall * 40, w, lost); ctx.restore(); ctx.fillStyle = AMBER.base; ctx.fillRect(x - 10, y - hh - 2, w + 20, 4); }
  const gh = (o.ghost ?? 0) * expoOut(clamp(o.gu ?? 0)); if (gh > 0) { ctx.save(); ctx.strokeStyle = rgba(AMBER.lit, .9); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeRect(x, y - hh, w, h * gh); ctx.restore(); }
  if (o.label) caps(ctx, o.label, x + w / 2, y + 40, 1, { size: 19, col: P.cream, align: 'center', spacing: .14 });
  if (o.value) T(ctx, o.value, x + w + 30, y - hh + 20, { size: 52, serif: true, col: AMBER.lit, a: clamp((o.du ?? 0) * 2) });
}
// rateGap(ctx, t, o): two interest-rate levels as horizontal bands (RICH-COUNTRY RATES low, DEVELOPING COUNTRIES high); the gap between them fills
//   gold (= the extra interest). o { x, y (base), w, lo (px height), hi (px), u 0..1 (fill), labels [lo, hi], value (in the gap) }
export function rateGap(ctx, t, o = {}) {
  const x = o.x ?? 400, y = o.y ?? 760, w = o.w ?? 1100, lo = o.lo ?? 120, hi = o.hi ?? 330, u = clamp(o.u ?? 1);
  ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(x, y - lo, w, lo); ctx.fillStyle = STEEL.lit; ctx.fillRect(x, y - lo, w, 3);
  ctx.strokeStyle = rgba(AMBER.lit, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - hi); ctx.lineTo(x + w, y - hi); ctx.stroke();
  if (u > 0) { ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(x, y - lo - (hi - lo) * expoOut(u), w * sineIO(clamp(u * 1.5)), (hi - lo) * expoOut(u)); }
  const L = o.labels || ['RICH-COUNTRY RATES', 'WHAT DEVELOPING COUNTRIES PAY']; caps(ctx, L[0], x + 20, y - lo + 34, 1, { size: 19, col: P.cream }); caps(ctx, L[1], x + 20, y - hi - 18, 1, { size: 19, col: AMBER.lit });
  if (o.value) T(ctx, o.value, x + w / 2, y - (lo + hi) / 2 + 18, { size: 60, serif: true, col: P.cream, align: 'center', a: span(u, .5, 1) });
}

// ======================================================================= forests, the flood, the last mile
// canopy(ctx, t, o): a forest seen from above as a grid of round crowns; `lost` crowns (share 0..1) fade to bare ground. o { x, y, cols, rows, s,
//   lost, u, seed, label }
export function canopy(ctx, t, o = {}) {
  const cols = o.cols ?? 14, rows = o.rows ?? 9, s = o.s ?? 36, r = prng(o.seed ?? 3), u = clamp(o.u ?? 1), lost = o.lost ?? 0; if (u <= 0) return;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = (o.x ?? 300) + i * s + (j % 2) * s / 2, y = (o.y ?? 300) + j * s * .86, gone = r() < lost, ap = clamp(u * 2 - (i + j) / (cols + rows));
    if (ap <= 0) continue; ctx.fillStyle = gone ? rgba(GOLD.shade, .35 * ap) : rgba(mixHex('#2f5a52', GOLD.shade, .15 + .2 * r()), ap); ctx.beginPath(); ctx.arc(x, y, s * (gone ? .18 : .46), 0, 7); ctx.fill(); }
  if (o.label) caps(ctx, o.label, o.x ?? 300, (o.y ?? 300) - 30, u, { size: 20, col: P.cream, spacing: .18 });
}
// riverChart(ctx, t, o): THE FLOOD FORECAST (9.12-9.14): the river level as a line (steel) rising to its peak; a cyan forecast line runs ahead of it;
//   gold payment dots land 2+ weeks before the peak. o { x, y, w, h, u (river drawn), f (forecast drawn), pay 0..1 (dots land), paid (share
//   of dots lit, .7 = 3,250 of ≈ 4,650), n (dots, 60), peak (0..1 position of the peak) } → peak screen point
export function riverChart(ctx, t, o = {}) {
  const x = o.x ?? 260, y = o.y ?? 260, w = o.w ?? 1400, h = o.h ?? 420, pk = o.peak ?? .72, lvl = (p) => .12 + .78 * Math.exp(-(((p - pk) / .16) ** 2)) + .03 * Math.sin(p * 30);
  ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(x, y + h, w, 2);
  const fu = clamp(o.f ?? 0); if (fu > 0) { ctx.strokeStyle = CYAN.body; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); for (let i = 0; i <= 100 * fu; i++) { const p = i / 100; const yy = y + h - h * lvl(p); i ? ctx.lineTo(x + w * p, yy) : ctx.moveTo(x + w * p, yy); } ctx.stroke(); ctx.setLineDash([]); caps(ctx, 'A.I. FORECAST', x + w * Math.min(fu, .95), y + h - h * lvl(Math.min(fu, .95)) - 26, clamp(fu * 3), { size: 18, col: CYAN.body, align: 'center' }); }
  const ru = clamp(o.u ?? 0); if (ru > 0) { ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 0; i <= 100 * ru; i++) { const p = i / 100; const yy = y + h - h * lvl(p); i ? ctx.lineTo(x + w * p, yy) : ctx.moveTo(x + w * p, yy); } ctx.stroke(); caps(ctx, 'THE RIVER', x + 20, y + h - h * lvl(0) - 20, clamp(ru * 3), { size: 18, col: STEEL.lit }); }
  const px = x + w * pk, py = y + h - h * lvl(pk); ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(px - 1, y, 2, h); caps(ctx, 'PEAK', px, y - 14, 1, { size: 18, col: STEEL.lit, align: 'center' });
  const n = o.n ?? 60, pay = clamp(o.pay ?? 0), paid = o.paid ?? .7, pw = x + w * (pk - .2); ctx.fillStyle = rgba(GOLD.lit, .3 * pay); ctx.fillRect(pw - 1, y + 30, 2, h - 30); caps(ctx, '2+ WEEKS BEFORE', pw, y + 22, pay, { size: 16, col: GOLD.lit, align: 'center' });
  const r = prng(77); for (let i = 0; i < n; i++) { const dx = pw - 40 - (i % 12) * 22, dy = y + h + 40 + Math.floor(i / 12) * 22, k = clamp(pay * 2 - i / n), lit = i / n < paid;
    if (k <= 0) continue; ctx.fillStyle = lit ? rgba(GOLD.lit, k) : rgba(INK.sub, .45 * k); ctx.beginPath(); ctx.arc(dx, dy - (1 - expoOut(k)) * 30, 6, 0, 7); ctx.fill(); r(); }
  return [px, py];
}
// people(ctx, t, o): a row of upright people (subscribe rows, the builders, the meeting): person() with seeded variety; o.lit = index of the one
//   who carries the gold rim (the one in ten / the last on the counter); o.you = index drawn as you (yellow coat). o { x0, x1, y, h, n, seed, lit, you, look }
export function people(ctx, t, o = {}) {
  const r = prng(o.seed ?? 9), n = o.n ?? 10;
  for (let i = 0; i < n; i++) { const xx = lerp(o.x0 ?? 300, o.x1 ?? 1620, n === 1 ? .5 : i / (n - 1)) + (r() - .5) * 20, hh = (o.h ?? 260) * (.86 + r() * .2), lt = i === o.lit;
    if (i === o.you) du(ctx, xx, o.y ?? 800, hh * .95, { pose: 'stand', look: .1, light: 1 });
    else person(ctx, xx, o.y ?? 800, hh, { pose: 'stand', dir: r() < .5 ? 1 : -1, long: r() < .45, look: (o.look ?? .1) + .04 * Math.sin(t * .7 + i), light: 1, rim: lt ? GOLD.core : undefined });
    if (lt) halo(ctx, xx, (o.y ?? 800) - hh * .5, hh * .7, .35, rgba(GOLD.lit, 1), GOLD.core); }
}
