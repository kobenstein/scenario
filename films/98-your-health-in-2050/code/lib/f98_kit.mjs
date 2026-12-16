// Film 98 kit · "Your Health in 2050 If We Get AI Right" · owned by the LEAD (builders import, never edit; wishes go into the report, own
// helpers into lib/f98_b1.mjs / f98_b2.mjs / f98_b3.mjs). Base: lib/base_kit.mjs (type, documents, posts, name cards, machine disc, carriers)
// on lib/f10_editorial.mjs (palette P, du() = you in the yellow coat, person(), finish()). Gallery: node tools/kit98.mjs /tmp/claude-0/f98/kit
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern object created per frame
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; top left (x < 1160, y < 100) = HUD tag,
//     top right (x > 1500, y < 170) = the mini ARRIVALS BOARD (scenes/hud.mjs, from row 2.13)
//   · colour code (docs/MOTION.md §4): you = the yellow coat (NOBODY else wears yellow) · the CAPSULE (medicine, the cure, the leitbild
//     moon) = warm gold light · people, health workers, decisions = gold / amber · machines / AI / apps = cyan · institutions, statistics,
//     prices = pale steel on night blue · evidence (prescriptions, receipts, contracts) = cream paper, indigo ink · "late" = cold steel,
//     "on time" = gold. NO red (fever is amber), NO red crosses (the pharmacy cross is gold), NO logos, NO flags, NO faces, NO robots.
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

// ======================================================================= palette additions (MOTION.md §4)
// SUN: warm dawn light for the 2050 shots (act 6) · VIOLET: the dawn band between night and gold · COLD: "late" (the 8-year column,
// the waiting side of a split): steel instead of gold. NO red, NO pink.
export const SUN = { core: '#fffbe8', hot: '#ffe7a3', gold: '#f2c35a', deep: '#c98a3a', haze: '#d9a35a' };
export const VIOLET = { a: '#2a2560', b: '#3b2f6e', c: '#4d3b78' };
export const COLD = { core: '#eef6ff', lit: '#cfe0f4', base: '#8fa9cf', deep: '#2a3a68' };
export const PRINT98 = { grain: 12, floor: 3, vig: .5 };

// machine(ctx, x, y, r, t, o): THE MACHINE in this film = base machine() WITHOUT the dark pupil (a calm cyan disc with a ring and pulsing
//   rings; never an eye). Pass o.pupil = true only if a shot really needs the old look (it should not).
export function machine(ctx, x, y, r, t, o = {}) { return B.machine(ctx, x, y, r, t, { pupil: false, ...o }); }

// priceTag(ctx, x, y, w, t, o): THE PRICE TAG (a cream paper tag on a string, swings in on u and settles). (x, y) = the string's top
//   (where it is tied: a box, a capsule, a molecule). o { u 0..1, head ('PRICE'), title (serif, e.g. 'SET TODAY'), lines [caps], mini
//   (a small tag with o.n), swing (1), a }. Returns nothing useful; tie point stays at (x, y).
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
    let yy = c * .8 + 46 * s; T(ctx, o.head ?? 'PRICE', 0, yy, { size: 17 * s, weight: 700, col: PAPER.ink2, align: 'center', spacing: .2 });
    if (o.title) { yy += 56 * s; T(ctx, o.title, 0, yy, { size: 40 * s, serif: true, col: PAPER.ink, align: 'center' }); }
    yy += 22 * s; ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(-w / 2 + 30 * s, yy, w - 60 * s, 1.5);
    lines.forEach((ln, i) => T(ctx, ln, 0, yy + 36 * s + i * 34 * s, { size: 22 * s, weight: 600, col: PAPER.ink, align: 'center', spacing: .06, a: o.lineU ? clamp(o.lineU[i] ?? 1) : 1 }));
  }
  ctx.restore(); return [x, y + str + h / 2];
}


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

export function cells(ctx, t, o = {}) {
  const s = o.s ?? 30, g = o.gap ?? 6, u = clamp(o.u ?? 1), k = o.k ?? 0, col = o.col || GOLD.lit; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10, ap = clamp(u * 12 - (r + c) * .4); if (ap <= 0) continue; const on = clamp(k - i); ctx.fillStyle = on > 0 ? mixHex(NIGHT.d, col, on) : rgba(INK.sub, .22); ctx.globalAlpha = (o.a ?? 1) * ap; ctx.beginPath(); ctx.roundRect((o.x ?? 200) + c * (s + g), (o.y ?? 200) + r * (s + g), s, s, 3); ctx.fill(); }
  ctx.restore();
}
// timeStrip(ctx, t, o): a year strip (no clock faces): from y0 to y1 at (x0..x1, y), ticks each year (labels every o.every), a highlighted span
//   [a, b] with a label (e.g. the 8-year wait, 2030-2050). o { x0, x1, y, y0, y1, every (5), hi: { a, b, u, label,
//   col }, now (a dot), u 0..1 (draws in), a }
export function timeStrip(ctx, t, o = {}) {
  const x0 = o.x0 ?? 200, x1 = o.x1 ?? 1720, y = o.y ?? 600, y0 = o.y0 ?? 2026, y1 = o.y1 ?? 2040, u = clamp(o.u ?? 1); if (u <= 0) return; const X = (v) => lerp(x0, x1, (v - y0) / (y1 - y0));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = rgba(INK.sub, .6); ctx.fillRect(x0, y - 1, (x1 - x0) * sineIO(u), 2);
  for (let v = y0; v <= y1; v++) { const k = clamp(u * (y1 - y0 + 1) - (v - y0)); if (k <= 0) continue; const lab = (v - y0) % (o.every ?? 5) === 0 || v === y1; ctx.fillStyle = rgba(INK.sub, (lab ? .8 : .4) * k); ctx.fillRect(X(v) - 1, y - (lab ? 10 : 5), 2, lab ? 20 : 10); if (lab) caps(ctx, String(v), X(v), y + 44, k, { size: 20, col: P.cream, align: 'center', spacing: .06 }); }
  const hi = o.hi; if (hi && (hi.u ?? 1) > 0) { const e = sineIO(hi.u ?? 1), ha = X(hi.a), hb = lerp(ha, X(hi.b), e), c = hi.col || GOLD.lit; ctx.fillStyle = rgba(c, .85); ctx.beginPath(); ctx.roundRect(ha, y - 9, Math.max(4, hb - ha), 18, 9); ctx.fill(); if (hi.label) caps(ctx, hi.label, (ha + X(hi.b)) / 2, y - 34, span(hi.u ?? 1, .4, 1), { size: 21, col: c, align: 'center' }); }
  if (o.now != null) { halo(ctx, X(o.now), y, 26, .6, rgba(P.cream, 1), '#ffffff'); ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(X(o.now), y, 6, 0, 7); ctx.fill(); }
  ctx.restore(); return X;
}
// schematic(ctx, t, o): two SCHEMATIC lines without numbers or axes values (e.g. rich vs poorest arrival curves,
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

// ======================================================================= FILM 98 PARTS
// colour code additions: CAPSULE = the hero light (the good medicine, the leitbild moon) · FEVER = amber (never red) · TIN = Kisumu roofs
export const CAPS = { core: '#fffbea', hot: '#ffe9a8', lit: '#f8d36a', base: '#e9b341', deep: '#b9802a', shade: '#7a5222' };
export const TIN = { lit: '#8d9bc4', base: '#56628f', deep: '#2b3462' };
const PILL = (ctx, L, r) => { ctx.beginPath(); ctx.moveTo(-L / 2 + r, -r); ctx.lineTo(L / 2 - r, -r); ctx.arc(L / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2); ctx.lineTo(-L / 2 + r, r); ctx.arc(-L / 2 + r, 0, r, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); };

// capsule(ctx, x, y, L, ang, t, o): THE CAPSULE (the hero light of the film: the leitbild moon, a pill on a slip, the medicine of the ending).
//   Two halves: a translucent bright half and a deeper gold half, a seam, a long highlight; a big soft halo (o.glow 0..1.5). (x, y) centre,
//   L = length, ang = rotation (rad). o { r (radius, L * .3), glow, a, split 0..1 (the halves part: a box opening / a discovery), flat (no halo) }
export function capsule(ctx, x, y, L, ang, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || L <= 0) return; const r = o.r ?? L * .3, g = o.glow ?? 1, br = 1 + .012 * Math.sin(t * 1.1), sp = (o.split ?? 0) * L * .18;
  ctx.save(); ctx.globalAlpha *= a;
  if (!o.flat && g > 0) { halo(ctx, x, y, L * 1.5 * br, .3 * g, rgba(CAPS.lit, 1), CAPS.core); halo(ctx, x, y, L * .75, .42 * g, rgba(CAPS.hot, 1), CAPS.core); }
  ctx.translate(x, y); ctx.rotate(ang);
  // far (deeper) half, then the bright half
  ctx.save(); ctx.translate(sp, 0); ctx.beginPath(); ctx.rect(0, -r - 2, L / 2 + 2, r * 2 + 4); ctx.clip(); PILL(ctx, L, r);
  ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, CAPS.lit], [.45, CAPS.base], [1, CAPS.deep]]); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(-sp, 0); ctx.beginPath(); ctx.rect(-L / 2 - 2, -r - 2, L / 2 + 2, r * 2 + 4); ctx.clip(); PILL(ctx, L, r);
  ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, CAPS.core], [.4, CAPS.hot], [1, CAPS.lit]]); ctx.fill(); ctx.restore();
  // seam, highlight, rim
  ctx.fillStyle = rgba(CAPS.shade, .55); ctx.fillRect(-Math.max(1, L * .006) + sp * 0, -r * .98, Math.max(2, L * .012), r * 1.96);
  ctx.save(); PILL(ctx, L, r); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, -r, 0, -r * .2, [[0, rgba('#ffffff', .55)], [1, rgba('#ffffff', 0)]]); ctx.beginPath(); ctx.roundRect(-L / 2 + r * .5, -r * .78, L - r, r * .34, r * .17); ctx.fill();
  ctx.restore();
  ctx.restore();
}

// ----------------------------------------------------------------------- the town (leitbild) and Kisumu
// town(ctx, t, o): ONE side of the leitbild world, drawn in design space at the focus plane: a row of buildings standing on the water line
//   y = o.base (default 700), from x0 to x1, with their reflection in the water below. o { style 'euro' (gables, a spire, a bridge) | 'kisumu'
//   (low houses with single-slope tin roofs, a few 3-storey blocks, trees), seed, lit 0..1 (share of windows lit), litFrom [x, y, r] (windows
//   light first close to this point: the capsule's light spreading), scale (1), a }
export function town(ctx, t, o = {}) {
  const r = prng(o.seed ?? 7), base = o.base ?? 700, x0 = o.x0 ?? -200, x1 = o.x1 ?? W + 200, s = o.scale ?? 1, lit = o.lit ?? .5, kis = o.style === 'kisumu';
  const lf = o.litFrom; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const blds = []; let x = x0;
  while (x < x1) {
    const w = (kis ? 70 + r() * 90 : 50 + r() * 70) * s, tall = kis ? (r() < .18 ? 3 : 1 + Math.floor(r() * 1.6)) : 2 + Math.floor(r() * 3), h = tall * (kis ? 34 : 42) * s + r() * 20 * s;
    const kind = kis ? (tall >= 3 ? 'block' : 'tin') : (r() < .06 ? 'spire' : r() < .5 ? 'gable' : 'flat');
    blds.push({ x, w, h, kind, tall, sh: r(), win: Array.from({ length: 12 }, () => r()) }); x += w + (kis ? 14 + r() * 30 : 2 + r() * 8) * s;
    if (kis && r() < .25) { blds.push({ x: x - 6 * s, w: 40 * s, h: 90 * s + r() * 40 * s, kind: 'tree', sh: r(), win: [] }); x += 30 * s; }
  }
  const body = (b) => mixHex(kis ? NIGHT.b : P.ind0, P.night0, .15 + b.sh * .35);
  const shape = (b, yb, dir) => {   // dir 1 = up (the house), -1 = down (its reflection)
    const y0 = yb, top = yb - dir * b.h; ctx.beginPath();
    if (b.kind === 'tree') { ctx.moveTo(b.x + b.w * .48, y0); ctx.lineTo(b.x + b.w * .48, top + dir * b.h * .35); ctx.lineTo(b.x + b.w * .52, top + dir * b.h * .35); ctx.lineTo(b.x + b.w * .52, y0); ctx.closePath(); ctx.ellipse(b.x + b.w / 2, top + dir * b.h * .3, b.w * .9, b.h * .16, 0, 0, 7); return; }
    ctx.moveTo(b.x, y0); ctx.lineTo(b.x, top);
    if (b.kind === 'gable') { ctx.lineTo(b.x + b.w / 2, top - dir * b.w * .42); ctx.lineTo(b.x + b.w, top); }
    else if (b.kind === 'spire') { ctx.lineTo(b.x + b.w * .3, top); ctx.lineTo(b.x + b.w * .5, top - dir * b.h * 1.1); ctx.lineTo(b.x + b.w * .7, top); ctx.lineTo(b.x + b.w, top); }
    else if (b.kind === 'tin') { ctx.lineTo(b.x - 6 * s, top); ctx.lineTo(b.x + b.w + 6 * s, top - dir * b.w * .12); ctx.lineTo(b.x + b.w, top - dir * b.w * .1); }
    else ctx.lineTo(b.x + b.w, top);
    ctx.lineTo(b.x + b.w, y0); ctx.closePath();
  };
  const winLit = (b, k, wx, wy) => { if (!lf) return b.win[k % 12] < lit; const d = Math.hypot(wx - lf[0], wy - lf[1]) / lf[2]; return b.win[k % 12] * .35 + d * .65 < lit * 1.05; };
  // reflection (below the water line, darker, rippled)
  ctx.save(); ctx.beginPath(); ctx.rect(-W, base, W * 3, H); ctx.clip();
  for (const b of blds) { shape(b, base + 2, -1); ctx.fillStyle = rgba(mixHex(body(b), P.ind1, .4), .55); ctx.fill(); }
  for (const b of blds) { if (b.kind === 'tree') continue; let k = 0; const cols = Math.max(1, Math.floor(b.w / (22 * s))), rows = b.tall;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++, k++) { const wx = b.x + (j + .5) * b.w / cols, wy = base - b.h + (i + .55) * b.h / rows; if (!winLit(b, k, wx, wy)) continue;
      const ry = base + (base - wy), wob = Math.sin(t * 1.3 + wx * .05) * 3 * s; ctx.fillStyle = rgba(AMBER.lit, .35); ctx.fillRect(wx - 4 * s + wob, ry - 2 * s, 8 * s, 18 * s); } }
  ctx.restore();
  // buildings
  for (const b of blds) {
    shape(b, base, 1); ctx.fillStyle = body(b); ctx.fill();
    if (b.kind === 'tin' || b.kind === 'block') { ctx.fillStyle = rgba(TIN.lit, .35); ctx.fillRect(b.x - 6 * s, base - b.h - 2 * s, b.w + 12 * s, 2.5 * s); }
    if (b.kind === 'tree') continue;
    let k = 0; const cols = Math.max(1, Math.floor(b.w / (22 * s))), rows = b.tall;
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++, k++) {
      const wx = b.x + (j + .5) * b.w / cols, wy = base - b.h + (i + .55) * b.h / rows, on = winLit(b, k, wx, wy);
      ctx.fillStyle = on ? mixHex(AMBER.lit, AMBER.core, .3 + .15 * Math.sin(t * .7 + k + b.x)) : rgba(P.night0, .5); ctx.fillRect(wx - 4.5 * s, wy - 7 * s, 9 * s, 12 * s);
    }
  }
  ctx.restore(); return blds;
}
// capsuleTown(ctx, t, o): THE LEITBILD (thumbnail A, and with o.both thumbnail B): night sky with stars, two ridges, the town on the river
//   with its reflection, the golden capsule moon, the near hill with you (yellow raincoat) holding a small lit box.
//   o { cam {x,y,z,fx,fy} (view(): sky .1, capsule .2, ridges .35/.55, town .8, hill 1.15) · capsule { x, y, L, ang, glow } · lit 0..1 (windows)
//   · spread 0..1 (the capsule's light pours over the town and on across the water: the light-pool grows, windows light outward) ·
//   style 'euro' | 'kisumu' · both (true: left euro, right kisumu, one water, the capsule shines on both, thumbnail B) · you { x, y, h, box 0..1,
//   ...du opts } | null · hill (1: draw the near hill) · a }. Returns { capsule: [sx, sy] screen centre, you: [x, y] }
export const CT = { base: 700, cap: { x: 760, y: 300, L: 520, ang: -.62 } };
export function capsuleTown(ctx, t, o = {}) {
  const c = o.cam || {}, cap = { ...CT.cap, ...(o.capsule || {}) }, sp = clamp(o.spread ?? .3), both = !!o.both, kis = o.style === 'kisumu', res = {};
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .1, () => {
    ctx.fillStyle = lin(ctx, 0, -300, 0, CT.base + 40, [[0, P.night0], [.45, P.ind0], [.85, mixHex(P.ind1, P.blue0, .5)], [1, mixHex(P.blue0, CAPS.deep, .12 + .2 * sp)]]); ctx.fillRect(-W, -H, W * 3, CT.base + H + 40);
    stars(ctx, 98, 150, t, [-300, -250, W + 300, CT.base - 220], .65);
  });
  // the capsule moon (far, but bright): it glows the sky around it; a wide pool of light on the town when it spreads
  view(ctx, c, .2, () => { const cx = cap.x + drift(t, 4, 2), cy = cap.y + drift(t, 3, 5); capsule(ctx, cx, cy, cap.L, cap.ang + drift(t, .01, 1), t, { glow: (cap.glow ?? 1) * (1 + .25 * sp) }); res.capsule = viewPt(c, .2, cx, cy);
    if (both) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const dx of [-1, 1]) { ctx.fillStyle = lin(ctx, 0, cy, 0, CT.base, [[0, rgba(CAPS.lit, .16)], [1, rgba(CAPS.lit, .02)]]); ctx.beginPath(); ctx.moveTo(cx + dx * 60, cy + 60); ctx.lineTo(cx + dx * 160, cy + 40); ctx.lineTo(cx + dx * 820, CT.base + 20); ctx.lineTo(cx + dx * 220, CT.base + 20); ctx.closePath(); ctx.fill(); } ctx.restore(); } });
  const ridge = (d, seed, base, amp, col) => view(ctx, c, d, () => { const r = prng(seed); ctx.beginPath(); ctx.moveTo(-600, H * 2); for (let x = -600; x <= W + 600; x += 50) ctx.lineTo(x, base - amp * (.45 + .55 * Math.abs(Math.sin(x * .0023 + seed))) * (.75 + .25 * r())); ctx.lineTo(W + 600, H * 2); ctx.closePath();
    ctx.fillStyle = lin(ctx, 0, base - amp, 0, base + 60, [[0, col], [1, mixHex(col, P.night0, .45)]]); ctx.fill(); ctx.strokeStyle = rgba(CAPS.lit, .16 + .1 * sp); ctx.lineWidth = 1.5; ctx.stroke(); });
  ridge(.35, 3, CT.base - 70, 120, mixHex(P.blue1, P.ind1, .35)); ridge(.55, 9, CT.base - 20, 90, mixHex(P.ind1, P.night1, .3));
  view(ctx, c, .8, () => {
    // water
    ctx.fillStyle = lin(ctx, 0, CT.base, 0, H + 200, [[0, mixHex(P.blue0, P.ind0, .5)], [.4, P.ind0], [1, P.night0]]); ctx.fillRect(-W, CT.base, W * 3, H);
    const capx = cap.x, lp = (k) => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, capx, CT.base + 30, 300 + 1300 * k, [[0, rgba(CAPS.lit, .16 * (.4 + k))], [1, rgba(CAPS.lit, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); };
    lp(sp);
    // the capsule's path on the water (broken shimmer bars)
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const yy = CT.base + 14 + i * 13, w = 30 + i * 9 + 14 * Math.sin(t * 1.7 + i * 1.3); ctx.fillStyle = rgba(CAPS.hot, .22 * (1 - i / 26)); ctx.fillRect(capx - w / 2 + 12 * Math.sin(t * .9 + i), yy, w, 3); } ctx.restore();
    const litFrom = [capx, CT.base - 80, 900 + 1500 * sp];
    if (both) { town(ctx, t, { style: 'euro', x0: -200, x1: 820, seed: 11, lit: o.lit ?? .9, litFrom }); town(ctx, t, { style: 'kisumu', x0: 1120, x1: W + 200, seed: 23, lit: o.lit ?? .9, litFrom }); }
    else town(ctx, t, { style: kis ? 'kisumu' : 'euro', seed: kis ? 23 : 11, lit: o.lit ?? .55, litFrom: o.spread != null ? litFrom : null });
    if (!kis && !both && (o.bridge ?? 1)) { ctx.fillStyle = mixHex(P.night1, P.ind0, .3); ctx.fillRect(1180, CT.base - 44, 600, 14); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(1240 + i * 120, CT.base, 44, Math.PI, 0); ctx.lineTo(1300 + i * 120, CT.base - 30); ctx.lineTo(1180 + i * 120, CT.base - 30); ctx.fill(); }
      for (let i = 0; i < 6; i++) { halo(ctx, 1190 + i * 118, CT.base - 50, 14, .6, rgba(AMBER.lit, 1), AMBER.core); } }
  });
  // the near hill (foreground) and you
  if (o.hill ?? 1) view(ctx, c, 1.15, () => {
    ctx.fillStyle = lin(ctx, 0, 720, 0, H + 120, [[0, mixHex(P.night1, P.ind0, .5)], [1, P.night0]]); ctx.beginPath(); ctx.moveTo(-400, H + 300); ctx.lineTo(-400, 760); ctx.quadraticCurveTo(160, 700, 470, 790); ctx.quadraticCurveTo(620, 840, 760, H + 300); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(CAPS.lit, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-400, 760); ctx.quadraticCurveTo(160, 700, 470, 790); ctx.stroke();
    // grass tufts
    ctx.fillStyle = P.night0; for (let i = 0; i < 14; i++) { const gx = -60 + i * 38, gy = 740 + Math.abs(gx - 160) * .07; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 6 + 3 * Math.sin(t * .8 + i), gy - 26); ctx.lineTo(gx + 12, gy); ctx.fill(); }
    if (o.you) { const y = o.you, yx = y.x ?? 250, yy = y.y ?? 742, h = y.h ?? 150; const hands = you(ctx, yx, yy, h, { pose: 'reach', armR: [2.55, 2.75], look: .8, view: 'back', back: .7, light: 1, ...y }); res.you = [yx, yy];
      const bx = hands && hands.R ? hands.R[0] : yx + h * .3, by = hands && hands.R ? hands.R[1] : yy - h * 1.05, bk = y.box ?? 1;
      if (bk > 0) { halo(ctx, bx, by - 8, 60, .55 * bk, rgba(CAPS.lit, 1), CAPS.core); ctx.fillStyle = rgba(CAPS.hot, bk); ctx.fillRect(bx - 10, by - 20, 20, 16); ctx.fillStyle = rgba(CAPS.core, bk); ctx.fillRect(bx - 10, by - 20, 20, 3); } }
  });
  ctx.restore(); return res;
}

// ----------------------------------------------------------------------- THE ARRIVALS BOARD (the film's clock)
// flapText(ctx, x, y, size, from, to, u, o): one split-flap line of N cells at (x, y) (top left). Each cell flips from its old letter to the new
//   one through a few seeded letters (staggered left → right over u 0..1); the falling flap squashes (the hard little accent of the board).
//   o { cells (N, default max length), col (letter colour), cellCol, seed, warm [cell indices drawn gold], gap }
const FL = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
export function flapText(ctx, x, y, size, from, to, u, o = {}) {
  const n = o.cells ?? Math.max(from.length, to.length), cw = size * .72, ch = size * 1.18, gap = o.gap ?? size * .08, r = prng(o.seed ?? 3);
  for (let i = 0; i < n; i++) {
    const a = (from[i] || ' ').toUpperCase(), b = (to[i] || ' ').toUpperCase(), cx = x + i * (cw + gap), steps = a === b ? 0 : 3 + Math.floor(r() * 4);
    const k = clamp(u * (1 + n * .06) - i * .06) * steps, j = Math.floor(k), f = k - j;
    const pick = (m) => (m <= 0 ? a : m >= steps ? b : FL[Math.floor(r() * 997 + m * 7 + i * 13) % FL.length]);
    const cur = pick(j), nxt = pick(j + 1), flipping = steps > 0 && j < steps;
    ctx.fillStyle = o.cellCol || '#0d1433'; ctx.beginPath(); ctx.roundRect(cx, y, cw, ch, size * .08); ctx.fill();
    const col = (o.warm || []).includes(i) ? GOLD.lit : (o.col || P.cream);
    const glyph = (s, clipTop) => { ctx.save(); ctx.beginPath(); ctx.rect(cx, clipTop ? y : y + ch / 2, cw, ch / 2); ctx.clip(); T(ctx, s, cx + cw / 2, y + ch * .78, { size, weight: 700, col, align: 'center' }); ctx.restore(); };
    if (!flipping || f <= 0) { glyph(cur, true); glyph(cur, false); }
    else {   // the top flap of `cur` falls: new top half shows `nxt`, the falling flap squashes toward the axis, then its back (nxt bottom) opens
      glyph(nxt, true); glyph(cur, false);
      ctx.save(); const sq = f < .5 ? 1 - f * 2 : (f - .5) * 2; ctx.translate(0, y + ch / 2); ctx.scale(1, Math.max(.02, sq)); ctx.translate(0, -(y + ch / 2));
      ctx.fillStyle = mixHex(o.cellCol || '#0d1433', P.night0, f < .5 ? 0 : .2); if (f < .5) { ctx.beginPath(); ctx.rect(cx, y, cw, ch / 2); ctx.fill(); glyph(cur, true); } else { ctx.beginPath(); ctx.rect(cx, y + ch / 2, cw, ch / 2); ctx.fill(); glyph(nxt, false); }
      ctx.restore();
    }
    ctx.fillStyle = rgba(P.night0, .9); ctx.fillRect(cx, y + ch / 2 - Math.max(1, size * .02), cw, Math.max(2, size * .04));
  }
  return n * (cw + gap);
}
// arrivalsBoard(ctx, t, o): THE ARRIVALS BOARD for new medicines. A dark panel with a gold header strip ARRIVALS · NEW MEDICINES, column heads
//   WHERE / STATUS, rows of split-flap lines. o { x, y (top left), w (1400), size (letter px, 40), u 0..1 (panel in), head ('ARRIVALS · NEW MEDICINES'),
//   rows: [{ where, from (old status, ''), status, f 0..1 (flip progress of the status cells), whereF (flip progress of the WHERE cells, 1),
//   warm (true: status in gold), dim 0..1 }], cols (status cells, 14), bar 0..1 (a plain gold progress bar under the header, never a clock), a }.
//   Returns { x, y, w, h, row(i) → [x, y, w, h] of the status cells (carriers aim at them) }.
export function arrivalsBoard(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), res = { rows: [] }; if (u <= 0) return res; const size = o.size ?? 40, x = o.x ?? 260, y = o.y ?? 230, w = o.w ?? 1400, e = expoOut(u);
  const rows = o.rows || [], rh = size * 1.18 + size * .5, headH = size * 1.5, colsS = o.cols ?? 14, cw = size * .72 + size * .08, wsCells = Math.floor((w - size * 1.2 - colsS * cw - size) / cw), h = headH + size * 1.3 + rows.length * rh + size * .5;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(x + 12, y + 18, w, h * e, 14); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, '#18225a'], [1, '#0c1338']]); ctx.beginPath(); ctx.roundRect(x, y, w, h * e, 14); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h * e); ctx.clip();
  ctx.fillStyle = lin(ctx, x, y, x + w, y, [[0, GOLD.base], [1, GOLD.shade]]); ctx.fillRect(x, y, w, headH);
  T(ctx, o.head ?? 'ARRIVALS · NEW MEDICINES', x + size * .6, y + headH * .68, { size: size * .62, weight: 700, col: '#1b1a3a', spacing: .18 });
  if (o.bar != null) { const bw = w * .22, bx = x + w - bw - size * .6, by = y + headH / 2 - 4; ctx.fillStyle = rgba('#1b1a3a', .35); ctx.fillRect(bx, by, bw, 8); ctx.fillStyle = '#1b1a3a'; ctx.fillRect(bx, by, bw * clamp(o.bar), 8); }
  const yc = y + headH + size * .9; caps(ctx, 'WHERE', x + size * .6, yc, 1, { size: size * .36, col: INK.sub, spacing: .2 }); caps(ctx, 'STATUS', x + w - size * .6 - colsS * cw, yc, 1, { size: size * .36, col: INK.sub, spacing: .2 });
  rows.forEach((rw, i) => {
    const ry = yc + size * .45 + i * rh, k = clamp(rw.in ?? 1); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha *= clamp(k * 3) * (1 - .6 * (rw.dim ?? 0));
    flapText(ctx, x + size * .6, ry, size, '', (rw.where || '').slice(0, wsCells), rw.whereF ?? k, { cells: Math.min(wsCells, Math.max(8, (rw.where || '').length)), seed: 11 + i });
    const sx = x + w - size * .6 - colsS * cw; flapText(ctx, sx, ry, size, rw.from || '', rw.status || '', rw.f ?? 1, { cells: colsS, seed: 31 + i * 7, warm: rw.warm ? [...Array(colsS).keys()] : [] });
    res.rows.push([sx, ry, colsS * cw, size * 1.18]); ctx.restore();
  });
  ctx.restore(); ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h * e, 14); ctx.stroke();
  ctx.restore(); res.x = x; res.y = y; res.w = w; res.h = h; res.row = (i) => res.rows[i]; return res;
}

// ----------------------------------------------------------------------- medicine, pharmacy
// medicineBox(ctx, x, y, w, t, o): THE MEDICINE BOX (the same box opens in your town and in Kisumu at the end). Cream carton, a gold band, a
//   small capsule mark, no brand. (x, y) = bottom centre. o { open 0..1 (the lid flaps up, a glow comes out), rot, a, label (small caps on the
//   front, e.g. 'NEW MEDICINE'), tag { …priceTag options, w } (a tag hangs from the right corner), glow 0..1 }. Returns { top: [x, y], tag: [x, y] }
export function medicineBox(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null; const h = w * .62, d = w * .28, op = clamp(o.open ?? 0), res = {};
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(w * .08, 4, w * .62, w * .06, 0, 0, 7); ctx.fill();
  if ((o.glow ?? op) > 0) halo(ctx, 0, -h - d * .3, w * 1.2, .45 * (o.glow ?? op), rgba(CAPS.lit, 1), CAPS.core);
  // side (depth) and front
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2 + d * .7, -d * .5); ctx.lineTo(w / 2 + d * .7, -h - d * .5); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h, w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h, w, h);
  ctx.fillStyle = CAPS.base; ctx.fillRect(-w / 2, -h * .42, w, h * .16); ctx.fillStyle = mixHex(CAPS.base, CAPS.deep, .5); ctx.fillRect(w / 2, -h * .42 - d * .5 + .5, d * .7, h * .16);
  capsule(ctx, -w * .22, -h * .68, w * .3, -.5, t, { flat: true });
  if (o.label) T(ctx, o.label, w * .02, -h * .1, { size: Math.max(8, w * .085), weight: 700, col: PAPER.ink, align: 'center', spacing: .12 });
  // top: closed = a parallelogram; open = two flaps standing up
  if (op <= 0) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w / 2 + d * .7, -h - d * .5); ctx.lineTo(-w / 2 + d * .7, -h - d * .5); ctx.closePath(); ctx.fill(); }
  else {
    ctx.fillStyle = mixHex(PAPER.edge, CAPS.lit, .5 * op); ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w / 2 + d * .7, -h - d * .5); ctx.lineTo(-w / 2 + d * .7, -h - d * .5); ctx.closePath(); ctx.fill();
    const fl = sineIO(op) * h * .55; ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w / 2, -h - fl); ctx.lineTo(-w / 2, -h - fl * .96); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -h, 0, -h - w, [[0, rgba(CAPS.hot, .5 * op)], [1, rgba(CAPS.hot, 0)]]); ctx.beginPath(); ctx.moveTo(-w * .42, -h - d * .2); ctx.lineTo(w * .52, -h - d * .2); ctx.lineTo(w * .9, -h - w * 1.1); ctx.lineTo(-w * .7, -h - w * 1.1); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  res.top = [x, y - h - d * .3]; res.tag = [x + w / 2 + d * .35, y - h - d * .25];
  ctx.restore();
  if (o.tag) priceTag(ctx, res.tag[0], res.tag[1], o.tag.w ?? w * .5, t, { mini: true, ...o.tag });
  return res;
}
// prescription(ctx, x, y, w, t, o): the doctor's slip (cream, indigo ink): Rx, the lines write themselves with o.u (0..1), a gold capsule glyph
//   prints at its foot (o.cap 0..1). (x, y) top left. o { lines ['A BRAND-NEW MEDICINE'], rot, a }. Returns the capsule glyph's centre.
export function prescription(ctx, x, y, w, t, o = {}) {
  const h = w * 1.3, u = clamp(o.u ?? 1); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.rot ?? -.04) + drift(t, .004, 2)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(10, 14, w, h); ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = rgba(PAPER.ink2, .5); for (let i = 0; i < 2; i++) ctx.fillRect(w * .08, w * .1 + i * w * .07, w * (.5 - i * .15), w * .025);
  T(ctx, 'Rx', w * .08, w * .42, { size: w * .2, serif: true, col: PAPER.ink });
  (o.lines || ['A BRAND-NEW MEDICINE']).forEach((ln, i) => { const k = clamp(u * 1.6 - i * .5); if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(w * .08, w * .58 + i * w * .14 - w * .09, (w * .86) * sineIO(k), w * .13); ctx.clip(); T(ctx, ln, w * .08, w * .58 + i * w * .14, { size: w * .065, weight: 700, col: PAPER.ink, spacing: .08 }); ctx.restore(); });
  for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(PAPER.ink2, .25); ctx.fillRect(w * .08, w * .86 + i * w * .08, w * .84, 2); }
  const cp = clamp(o.cap ?? u); const gx = w * .5, gy = h - w * .18; if (cp > 0) capsule(ctx, gx, gy, w * .26 * expoOut(cp), -.35, t, { glow: .5 * cp });
  ctx.restore(); return [x + gx, y + gy];
}
// pharmacy(ctx, t, o): the small pharmacy at evening (exterior). A low building, a lit glass door, a GOLD cross sign (never green, never red),
//   shelves glowing behind the window. o { cam, door 0..1 (light), you { x, y, h, walk } | null, a }. Returns { door: [x, y, w, h] }.
export const PH = { gy: 800, x: 980, w: 760, door: [1150, 560, 150, 240] };
export function pharmacy(ctx, t, o = {}) {
  const c = o.cam || {}, dl = o.door ?? 1, res = {}; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .2, () => { ctx.fillStyle = lin(ctx, 0, -200, 0, PH.gy, [[0, P.night0], [.6, P.ind1], [1, mixHex(P.blue0, AMBER.shade, .45)]]); ctx.fillRect(-W, -H, W * 3, H * 2); stars(ctx, 41, 60, t, [-200, -200, W + 200, 400], .45);
    halo(ctx, 300, PH.gy - 80, 500, .35, rgba(AMBER.base, 1), AMBER.core); ctx.fillStyle = mixHex(AMBER.lit, AMBER.core, .5); ctx.beginPath(); ctx.arc(300, PH.gy - 40, 46, Math.PI, 0); ctx.fill(); });
  view(ctx, c, .5, () => town(ctx, t, { seed: 5, base: PH.gy - 30, lit: .3, scale: .7 }));
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, PH.gy, 0, H + 200, [[0, mixHex(NIGHT.c, AMBER.shade, .25)], [1, P.night0]]); ctx.fillRect(-W, PH.gy, W * 3, H);
    const x0 = PH.x, x1 = PH.x + PH.w, top = PH.gy - 380;
    ctx.fillStyle = lin(ctx, x0, top, x0, PH.gy, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(x0, top, PH.w, 380); ctx.fillStyle = NIGHT.d; ctx.fillRect(x0 - 20, top - 22, PH.w + 40, 26);
    // window with shelves
    ctx.fillStyle = mixHex(AMBER.shade, NIGHT.c, .3); ctx.fillRect(x0 + 360, top + 130, 330, 190);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = rgba(AMBER.lit, .5); ctx.fillRect(x0 + 370, top + 180 + i * 50, 310, 4); for (let j = 0; j < 9; j++) { ctx.fillStyle = rgba(PAPER.body, .55 + .2 * ((i + j) % 2)); ctx.fillRect(x0 + 380 + j * 33, top + 156 + i * 50, 22, 24); } }
    // the door
    const [dx, dy, dw, dh] = PH.door; halo(ctx, dx + dw / 2, dy + dh * .6, 300, .4 * dl, rgba(AMBER.lit, 1), AMBER.core);
    ctx.fillStyle = mixHex(NIGHT.b, AMBER.lit, .75 * dl); ctx.fillRect(dx, dy, dw, dh); ctx.strokeStyle = rgba(NIGHT.a, .9); ctx.lineWidth = 6; ctx.strokeRect(dx, dy, dw, dh);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, PH.gy, 0, PH.gy + 260, [[0, rgba(AMBER.lit, .35 * dl)], [1, rgba(AMBER.lit, 0)]]); ctx.beginPath(); ctx.moveTo(dx, PH.gy); ctx.lineTo(dx + dw, PH.gy); ctx.lineTo(dx + dw + 220, PH.gy + 260); ctx.lineTo(dx - 220, PH.gy + 260); ctx.closePath(); ctx.fill(); ctx.restore();
    res.door = PH.door;
    // the gold cross sign
    const sx = x0 + 600, sy = top - 80, sz = 46 + 2 * Math.sin(t * 1.3); halo(ctx, sx, sy, 140, .5, rgba(CAPS.lit, 1), CAPS.core);
    ctx.fillStyle = CAPS.hot; ctx.fillRect(sx - sz / 2, sy - sz * 1.5, sz, sz * 3); ctx.fillRect(sx - sz * 1.5, sy - sz / 2, sz * 3, sz);
    if (o.you) { const y = o.you; you(ctx, y.x ?? 700, y.y ?? PH.gy + 40, y.h ?? 210, { pose: 'walk', walk: y.walk ?? t * 5, dir: y.dir ?? 1, light: 1, back: .5 }); }
  });
  ctx.restore(); return res;
}
// counter(ctx, t, o): the pharmacy counter, close (interior): shelves of boxes behind, a warm lamp, the pharmacist (indigo silhouette, no face)
//   behind the counter, the counter top at y 640. o { cam, slide 0..1 (the box slides across the counter from the pharmacist to you), hand 0..1
//   (your yellow sleeve reaches in from the right), box { w, open }, a }. Returns { box: [x, y] }.
export function counter(ctx, t, o = {}) {
  const c = o.cam || {}, sl = clamp(o.slide ?? 0), res = {}; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  view(ctx, c, .6, () => {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex(NIGHT.b, AMBER.shade, .2)], [1, NIGHT.a]]); ctx.fillRect(-W, -H, W * 3, H * 3);
    halo(ctx, 760, 120, 700, .45, rgba(AMBER.lit, 1), AMBER.core);
    for (let i = 0; i < 4; i++) { const sy = 220 + i * 110; ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .3); ctx.fillRect(160, sy, 1600, 8); const r = prng(40 + i); for (let x = 180; x < 1740; x += 40 + r() * 30) { const bw = 26 + r() * 16, bh = 50 + r() * 30; ctx.fillStyle = mixHex(PAPER.body, NIGHT.c, .35 + r() * .35); ctx.fillRect(x, sy - bh, bw, bh); if (r() < .3) { ctx.fillStyle = rgba(CAPS.base, .6); ctx.fillRect(x, sy - bh * .55, bw, 6); } } }
  });
  view(ctx, c, .85, () => { person(ctx, 640, 700, 420, { pose: 'stand', armR: [1.3, 1.7], dir: 1, light: 1, back: .6, look: -.1 + .05 * Math.sin(t * .7) }); });
  view(ctx, c, 1, () => {
    ctx.fillStyle = lin(ctx, 0, 640, 0, H, [[0, mixHex(NIGHT.d, AMBER.shade, .35)], [.06, NIGHT.c], [1, NIGHT.a]]); ctx.fillRect(-W, 640, W * 3, H);
    ctx.fillStyle = rgba(AMBER.lit, .4); ctx.fillRect(-W, 640, W * 3, 3);
    const bx = lerp(820, 1240, quartIO(sl)); res.box = [bx, 640]; medicineBox(ctx, bx, 642, o.box?.w ?? 150, t, { open: o.box?.open ?? 0, label: 'NEW MEDICINE' });
    const hk = clamp(o.hand ?? 0); if (hk > 0) { const hx = lerp(W + 200, 1330, expoOut(hk)); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = lin(ctx, hx, 0, hx + 520, 0, [[0, COAT_LIT], [1, COAT_DEEP]]); ctx.lineWidth = 54; ctx.beginPath(); ctx.moveTo(hx + 300, H + 40); ctx.lineTo(hx + 34, 628); ctx.stroke();
      ctx.strokeStyle = rgba(COAT_DEEP, .8); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(hx + 60, 600); ctx.lineTo(hx + 66, 658); ctx.stroke(); ctx.restore();   // cuff
      ctx.fillStyle = '#2a2f5c'; ctx.beginPath(); ctx.ellipse(hx + 4, 632, 32, 22, -.15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx - 22, 626, 16, 9, -.1, 0, 7); ctx.fill(); }
  });
  ctx.restore(); return res;
}
const COAT_LIT = '#f6cc5a', COAT_DEEP = '#a8741c';

// ----------------------------------------------------------------------- explainer parts of this film
// molecule(ctx, x, y, r, t, o): cyan nodes joined by bonds (A.I.-designed medicine), assembling node by node with o.u 0..1; slow rotation.
//   o { n (nodes, 11), seed, u, col (CYAN.body; pass CAPS.lit once it is a medicine), a }
export function molecule(ctx, x, y, r, t, o = {}) {
  const n = o.n ?? 11, rr = prng(o.seed ?? 5), u = clamp(o.u ?? 1), col = o.col || CYAN.body, rot = t * .15 + (o.seed ?? 5); if (u <= 0) return;
  const pts = [[0, 0]]; for (let i = 1; i < n; i++) { const p = pts[Math.floor(rr() * i)], ang = rr() * 6.28; pts.push([p[0] + Math.cos(ang) * .42, p[1] + Math.sin(ang) * .42]); }
  const cx = pts.reduce((s, p) => s + p[0], 0) / n, cy = pts.reduce((s, p) => s + p[1], 0) / n, P2 = pts.map(([px, py]) => { const dx = px - cx, dy = py - cy; return [x + (dx * Math.cos(rot) - dy * Math.sin(rot)) * r, y + (dx * Math.sin(rot) + dy * Math.cos(rot)) * r * .8]; });
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const rr2 = prng((o.seed ?? 5) + 1);
  for (let i = 1; i < n; i++) { const k = clamp(u * n - i); if (k <= 0) continue; const j = Math.floor(rr2() * i); let best = 0, bd = 1e9; P2.slice(0, i).forEach((q, m) => { const d = Math.hypot(q[0] - P2[i][0], q[1] - P2[i][1]); if (d < bd) { bd = d; best = m; } });
    ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = Math.max(2, r * .05); ctx.beginPath(); ctx.moveTo(...P2[best]); ctx.lineTo(lerp(P2[best][0], P2[i][0], expoOut(k)), lerp(P2[best][1], P2[i][1], expoOut(k))); ctx.stroke(); void j; }
  P2.forEach(([px, py], i) => { const k = clamp(u * n - i + 1); if (k <= 0) return; const rad0 = r * (i % 3 ? .1 : .14) * expoOut(k); halo(ctx, px, py, rad0 * 3, .35, rgba(col, 1), CYAN.core); ctx.fillStyle = mixHex(col, '#ffffff', .4); ctx.beginPath(); ctx.arc(px, py, rad0, 0, 7); ctx.fill(); });
  ctx.restore();
}
// stepCard(ctx, t, o): STEP n OF 3 (REGELN §13.12: three steps = three chapters, each with its own card and the counting strip). o { n, title,
//   line, x, y, w, u, out, a }. Three pips at the bottom (done gold, this one big).
export const STEPS = [{ n: 1, title: 'The price', line: 'AN ACCESS PRICE, SET AT THE MOMENT OF DISCOVERY' }, { n: 2, title: 'People', line: 'TRAINED, TRUSTED AND PAID ON TIME' }, { n: 3, title: 'A rule for everyone', line: 'AGREED BEFORE THE EMERGENCY' }];
export function stepCard(ctx, t, o = {}) {
  const S = STEPS[(o.n ?? 1) - 1], u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return null; const w = o.w ?? 900, x = o.x ?? (W - w) / 2, y = o.y ?? 320, h = 300, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (1 - out) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40 - quartIO(out) * 30);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 16); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, String(S.n), x + 120, y + 200, { size: 190, serif: true, col: GOLD.lit, align: 'center', a: span(u, .1, .6) });
  caps(ctx, `STEP ${S.n} OF 3`, x + 240, y + 86, span(u, .1, .6), { size: 24, col: GOLD.lit, spacing: .24 });
  big(ctx, o.title ?? S.title, x + 240, y + 170, 76, span(u, .2, .8)); caps(ctx, o.line ?? S.line, x + 242, y + 226, span(u, .4, 1), { size: 19, col: INK.sub, spacing: .14 });
  for (let i = 0; i < 3; i++) { const cx = x + 250 + i * 30, cy = y + h - 34, cur = i === S.n - 1, on = i < S.n; ctx.fillStyle = cur ? GOLD.core : on ? rgba(GOLD.lit, .8) : rgba(INK.sub, .35); ctx.beginPath(); ctx.arc(cx, cy, cur ? 7 : 4.5, 0, 7); ctx.fill(); }
  if ((o.tick ?? 0) > 0) uiCheckBig(ctx, x + w - 90, y + 150, 60, o.tick);
  ctx.restore(); return [x, y, w, h];
}
function uiCheckBig(ctx, x, y, s, u) { B.uiCheck(ctx, x, y, s, GOLD.lit, u); }
// todoList(ctx, t, o): THE TO-DO LIST (cream paper, pinned): a title, lines that write themselves, tick boxes. o { x, y, w, title ('TO DO'),
//   lines: [{ text, u (write 0..1), tick 0..1, mine (your small yellow mark), dim }], u (paper in), rot, a }. Returns line rects.
export function todoList(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return []; const w = o.w ?? 980, lines = o.lines || [], lh = 74, h = 150 + lines.length * lh + 30, x = o.x ?? (W - w) / 2, y = o.y ?? 140, e = expoOut(u), res = [];
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(x + w / 2, y + (1 - e) * 60); ctx.rotate((o.rot ?? -.012) + drift(t, .002, 6)); ctx.translate(-w / 2, 0);
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(12, 16, w, h); ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = CAPS.base; ctx.beginPath(); ctx.arc(w / 2, 18, 11, 0, 7); ctx.fill();
  T(ctx, o.title ?? 'To do', 60, 104, { size: 60, serif: true, col: PAPER.ink });
  lines.forEach((ln, i) => {
    const ly = 170 + i * lh, k = clamp(ln.u ?? 1); ctx.save(); ctx.globalAlpha *= 1 - .55 * (ln.dim ?? 0);
    ctx.strokeStyle = rgba(PAPER.ink, .7); ctx.lineWidth = 2.5; ctx.strokeRect(60, ly - 30, 34, 34); B.uiCheck(ctx, 77, ly - 14, 30, PAPER.ink, ln.tick ?? 0);
    ctx.fillStyle = rgba(PAPER.ink2, .25); ctx.fillRect(116, ly + 12, w - 176, 2);
    if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(116, ly - 40, (w - 170) * sineIO(k), 60); ctx.clip(); const fs = Math.min(ln.size ?? 26, 26 * (w - 240) / Math.max(1, measure(ln.text, 26, false, 700) * 1.04)); T(ctx, ln.text, 116, ly, { size: fs, weight: 700, col: PAPER.ink, spacing: .04 }); ctx.restore(); }
    if (ln.mine) you(ctx, w - 30, ly + 14, 54 * clamp(ln.mine), { look: .2 });
    res.push([x + 116, y + ly - 40, w - 170, 60]); ctx.restore();
  });
  ctx.restore(); return res;
}
// healthyYears(ctx, t, o): ENGLAND's gap (4.25-4.29): two vertical bars, one hue: years in good health for women, poorest vs richest areas
//   (ONS 2022-24: 48.2 vs 68.5), the 20-year gap bracket, the fill FOR EVERYONE. o { x (left bar centre), base (y of the zero line), H (px for 70 y),
//   u 0..1 (bars grow), gap 0..1 (bracket), fill 0..1 (the gap fills gold), labels, a }
export function healthyYears(ctx, t, o = {}) {
  const x = o.x ?? 760, base = o.base ?? 760, Hh = o.H ?? 520, u = clamp(o.u ?? 1), k = Hh / 70, bw = 150, gp = 260, v = [48.2, 68.5]; if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(x - 160, base, gp + 320, 2);
  v.forEach((val, i) => { const bx = x + i * gp, hh = val * k * expoOut(clamp(u * 1.3 - i * .3)); ctx.fillStyle = mixHex(GOLD.lit, GOLD.shade, i ? 0 : .35); ctx.beginPath(); ctx.roundRect(bx - bw / 2, base - hh, bw, hh, [6, 6, 0, 0]); ctx.fill();
    T(ctx, val.toFixed(1), bx, base - hh - 22, { size: 54, serif: true, col: P.cream, align: 'center', a: span(u, .5 + i * .2, .9 + i * .1) });
    caps(ctx, i ? 'RICHEST AREAS' : 'POOREST AREAS', bx, base + 40, span(u, .2, .6), { size: 20, col: P.cream, align: 'center' }); });
  const g = clamp(o.gap ?? 0); if (g > 0) { const y0 = base - v[0] * k, y1 = base - v[1] * k, bx = x - bw / 2 - 40; ctx.strokeStyle = rgba(GOLD.core, .9); ctx.lineWidth = 3; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(bx + 14, y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, lerp(y0, y1, sineIO(g))); if (g > .98) ctx.lineTo(x + gp - bw / 2 - 10, y1); ctx.stroke();
    const f = clamp(o.fill ?? 0); if (f > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(x - bw / 2, lerp(y0, y1, sineIO(f)), bw, y0 - lerp(y0, y1, sineIO(f))); ctx.restore(); }
    caps(ctx, '≈ 20 YEARS', bx - 22, (y0 + y1) / 2 + 9, span(g, .5, 1), { size: 26, col: GOLD.core, align: 'right' }); }
  ctx.restore();
}
// globe(ctx, x, y, r, t, o): a night globe (no flags, no borders): meridians that turn, soft land masses as blobs, a thin rim light.
//   o { spin (extra turn), ring 0..1 (a thin gold ring of gases around it: 4.32), a }
export function globe(ctx, x, y, r, t, o = {}) {
  const sp = (o.spin ?? 0) + t * .08; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  halo(ctx, x, y, r * 1.6, .25, rgba(P.blue0, 1), '#9db8ff');
  ctx.fillStyle = rad(ctx, x - r * .3, y - r * .35, r * 1.3, [[0, mixHex(P.blue0, '#9db8ff', .25)], [.6, P.ind1], [1, P.night0]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  const rr = prng(17); for (let i = 0; i < 9; i++) { const lon = rr() * 6.28 + sp, lat = (rr() - .5) * 2.2, sx = Math.sin(lon), vis = Math.cos(lon); if (vis < -.1) continue; ctx.fillStyle = rgba(mixHex(P.blue1, GOLD.shade, .25), .7 * clamp(vis + .3)); ctx.beginPath(); ctx.ellipse(x + sx * r * .85, y + Math.sin(lat) * r * .75, r * (.12 + rr() * .2) * clamp(vis + .2), r * (.1 + rr() * .2), rr(), 0, 7); ctx.fill(); }
  ctx.strokeStyle = rgba(STEEL.lit, .18); ctx.lineWidth = 1.5; for (let i = 0; i < 8; i++) { const ph = (i / 8) * Math.PI + sp % (Math.PI / 8); const ex = Math.cos(ph) * r; ctx.beginPath(); ctx.ellipse(x, y, Math.abs(ex), r, 0, 0, 7); ctx.stroke(); }
  for (let i = 1; i < 5; i++) { const ly = y - r + i * r * .4; const lw = Math.sqrt(Math.max(0, r * r - (ly - y) ** 2)); ctx.beginPath(); ctx.moveTo(x - lw, ly); ctx.lineTo(x + lw, ly); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = rgba(GOLD.lit, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, -2.6, -.6); ctx.stroke();
  const rg = clamp(o.ring ?? 0); if (rg > 0) { ctx.strokeStyle = rgba(AMBER.lit, .7); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y, r * 1.35, r * .32, -.2, -Math.PI * .1, -Math.PI * .1 + Math.PI * 2 * sineIO(rg)); ctx.stroke(); }
  ctx.restore();
}
// ruleCard(ctx, t, o): THE WHO RULE CARD (5.01-5.08): a night-blue card with a small globe, title lines, and the production bar (100 %), with
//   the 20 % segment and its 10 % donated part. o { x, y, w, u, head, title, lines [caps], bar 0..1 (bar in), aim 0..1 (20 % lights), split 0..1
//   (10 % donated + the rest affordable), a }. Returns the card rect.
export function ruleCard(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const w = o.w ?? 1240, x = o.x ?? (W - w) / 2, y = o.y ?? 170, h = o.h ?? 560, e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(0, (1 - e) * 40);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(x + 12, y + 18, w, h, 18); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.lineWidth = 2; ctx.stroke();
  globe(ctx, x + 150, y + 150, 90, t);
  caps(ctx, o.head ?? 'WHO PANDEMIC AGREEMENT', x + 290, y + 96, span(u, .1, .6), { size: 22, col: STEEL.lit, spacing: .2 });
  wrap(o.title ?? 'A first rule for the whole world', 58, w - 340).forEach((ln, i) => big(ctx, ln, x + 290, y + 168 + i * 64, 58, span(u, .2 + i * .1, .8)));
  (o.lines || []).forEach((ln, i) => caps(ctx, ln, x + 292, y + 250 + i * 30, span(u, .4, 1), { size: 18, col: INK.sub }));
  const b = clamp(o.bar ?? 0); if (b > 0) { const bx = x + 90, by = y + h - 150, bw = w - 180; ctx.fillStyle = rgba(STEEL.base, .25); ctx.fillRect(bx, by, bw * sineIO(b), 34);
    caps(ctx, 'WHAT A MAKER PRODUCES AGAINST THE PANDEMIC = 100 %', bx, by - 16, b, { size: 17, col: INK.sub });
    const am = clamp(o.aim ?? 0); if (am > 0) { ctx.fillStyle = GOLD.lit; ctx.fillRect(bx, by, bw * .2 * expoOut(am), 34); caps(ctx, 'AIM: 20 % TO THE WHO', bx, by + 70, am, { size: 20, col: GOLD.lit }); }
    const s = clamp(o.split ?? 0); if (s > 0) { ctx.fillStyle = GOLD.core; ctx.fillRect(bx, by, bw * .1, 34 * sineIO(s)); ctx.fillStyle = rgba(P.night0, .8); ctx.fillRect(bx + bw * .1 - 1, by, 3, 34);
      caps(ctx, 'AT LEAST 10 % DONATED', bx, by + 104, s, { size: 18, col: GOLD.core }); caps(ctx, 'THE REST AT AFFORDABLE PRICES → COUNTRIES IN GREATEST NEED', bx, by + 132, span(s, .3, 1), { size: 18, col: P.cream }); } }
  ctx.restore(); return [x, y, w, h];
}
// goalRoad(ctx, t, o): THE GOAL ROAD (5.14-5.18): a flat strip (NOT a perspective road: #95) left → right with four posts 2030 · 2035 · 2040 · 2050;
//   each post lights and raises its goal card on its word. o { x0, x1, y, u (strip in), posts [0..1 × 4], texts [4 strings], a }. Returns post xs.
export const GOALS = ['An access price on every medicine found with public help, the first A.I. medicines included', 'A.I. help in every village clinic, in the local language, in trained and paid hands', 'No one pushed into poverty by the price of a medicine', 'A new cure reaches Kisumu the same year as Ohio'];
export function goalRoad(ctx, t, o = {}) {
  const x0 = o.x0 ?? 140, x1 = o.x1 ?? 1780, y = o.y ?? 700, u = clamp(o.u ?? 1), yrs = [2030, 2035, 2040, 2050], X = (yr) => lerp(x0 + 60, x1 - 60, (yr - 2027) / 23); if (u <= 0) return [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const xe = lerp(x0, x1, sineIO(u));
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x0 + 6, y + 10, xe - x0, 30); ctx.fillStyle = lin(ctx, x0, 0, x1, 0, [[0, NIGHT.c], [1, mixHex(NIGHT.d, GOLD.shade, .4)]]); ctx.fillRect(x0, y, xe - x0, 30);
  ctx.fillStyle = rgba(GOLD.lit, .6); ctx.fillRect(x0, y, xe - x0, 2); ctx.fillStyle = rgba(P.cream, .5); for (let xx = x0 + ((t * 30) % 50); xx < xe - 20; xx += 50) ctx.fillRect(xx, y + 14, 22, 2.5);
  caps(ctx, 'TODAY', x0, y + 70, u, { size: 18, col: INK.sub });
  yrs.forEach((yr, i) => { const k = clamp((o.posts || [])[i] ?? 0), px = X(yr); if (X(yr) > xe) return; ctx.fillStyle = mixHex(NIGHT.edge, GOLD.lit, k); ctx.fillRect(px - 3, y - 120, 6, 120); if (k > 0) halo(ctx, px, y - 120, 60, .5 * k, rgba(GOLD.lit, 1), GOLD.core);
    ctx.fillStyle = k > 0 ? GOLD.core : NIGHT.edge; ctx.beginPath(); ctx.arc(px, y - 120, 9, 0, 7); ctx.fill();
    T(ctx, String(yr), px, y + 74, { size: 40, serif: true, col: k > 0 ? GOLD.lit : INK.sub, align: 'center' });
    if (k > 0) { const lines = wrap(((o.texts || GOALS)[i]).toUpperCase(), 19, 300, false, 600), ty = y - (i % 2 ? 150 : 290) - lines.length * 28; ctx.fillStyle = rgba(GOLD.lit, .35 * k); ctx.fillRect(px - 1, ty + lines.length * 28 - 8, 2, y - 120 - (ty + lines.length * 28 - 8)); lines.forEach((ln, j) => caps(ctx, ln, px, ty + j * 28, span(k, .1 + j * .08, .7 + j * .08), { size: 19, col: P.cream, align: 'center' })); } });
  ctx.restore(); return yrs.map(X);
}
// outline(ctx, name, x, y, s, t, o): a country OUTLINE (never a flag): 'kenya' | 'england' | 'india', simplified, steel line + faint fill, centred at
//   (x, y), s = height in px. o { u 0..1 (the line draws in), fill 0..1, col, dots [[fx, fy, u]] (gold dots in 0..1 outline coords), a }.
const SHAPES = {
  kenya: [[.36, 0], [.5, .02], [.62, .1], [.78, .08], [.98, .04], [.86, .3], [.88, .62], [.74, .74], [.66, .9], [.6, 1], [.44, .86], [.14, .66], [.06, .6], [.1, .42], [0, .3], [.08, .16], [.18, .02]],
  england: [[.42, 0], [.5, .1], [.56, .24], [.66, .36], [.72, .52], [.9, .6], [.84, .72], [.98, .84], [.7, .88], [.52, .92], [.3, .96], [.14, 1], [0, .96], [.2, .84], [.24, .74], [.3, .62], [.24, .52], [.32, .38], [.3, .2], [.36, .08]],
  india: [[.32, 0], [.44, .06], [.42, .16], [.56, .24], [.72, .28], [.86, .26], [1, .3], [.92, .4], [.76, .42], [.68, .52], [.58, .66], [.5, .8], [.44, .96], [.4, 1], [.34, .88], [.26, .7], [.22, .56], [.06, .48], [0, .42], [.12, .34], [.2, .2], [.26, .1]],
};
export const KISUMU = [.18, .5];   // Kisumu in the kenya outline coords (west, on the lake)
export function outline(ctx, name, x, y, s, t, o = {}) {
  const pts = SHAPES[name], u = clamp(o.u ?? 1); if (!pts || u <= 0) return; const ar = name === 'kenya' ? .88 : name === 'england' ? .72 : .9, w = s * ar, P0 = pts.map(([px, py]) => [x - w / 2 + px * w, y - s / 2 + py * s]);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const col = o.col || STEEL.lit;
  ctx.beginPath(); P0.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath();
  if ((o.fill ?? .5) > 0) { ctx.fillStyle = rgba(mixHex(P.ind1, col, .15), (o.fill ?? .5) * u); ctx.fill(); }
  // the line draws in along its length
  const L = P0.reduce((acc, p, i) => acc + Math.hypot(...[0, 1].map((k) => P0[(i + 1) % P0.length][k] - p[k])), 0); ctx.setLineDash([L * sineIO(u), L]); ctx.strokeStyle = rgba(col, .85); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.stroke(); ctx.setLineDash([]);
  for (const [fx, fy, du] of o.dots || []) { const k = clamp(du ?? 1); if (k <= 0) continue; const px = x - w / 2 + fx * w, py = y - s / 2 + fy * s; halo(ctx, px, py, 16 * k, .5 * k, rgba(GOLD.lit, 1), GOLD.core); ctx.fillStyle = rgba(GOLD.core, k); ctx.beginPath(); ctx.arc(px, py, 3.5, 0, 7); ctx.fill(); }
  ctx.restore();
}
// backpack(ctx, x, y, h, t, o): AKINYI'S BACKPACK (real: the Kenyan health promoter's kit), front view, (x, y) bottom centre, height h.
//   o { open 0..1 (the flap opens), items 0..1 | [3] (scale, thermometer, MUAC tape rise out of it one by one), sketch 0..1 (outline only), a }
export function backpack(ctx, x, y, h, t, o = {}) {
  const w = h * .78, op = clamp(o.open ?? 0), sk = clamp(o.sketch ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1; const body = mixHex(mixHex(P.blue1, GOLD.shade, .25), NIGHT.a, sk * .8);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 4, w * .6, h * .05, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = mixHex(body, P.night0, .3); ctx.lineWidth = h * .05; ctx.beginPath(); ctx.arc(x, y - h * .86, w * .22, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h * .9, w, h * .9, w * .22); ctx.fill();
  ctx.fillStyle = mixHex(body, P.night0, .25); ctx.beginPath(); ctx.roundRect(x - w * .36, y - h * .42, w * .72, h * .34, w * .08); ctx.fill();
  ctx.fillStyle = rgba(CAPS.lit, .8 * (1 - sk)); ctx.fillRect(x - w * .06, y - h * .32, w * .12, w * .12 * 3); ctx.fillRect(x - w * .18, y - h * .32 + w * .12, w * .36, w * .12);   // a small gold cross (not red)
  const fl = sineIO(op); ctx.fillStyle = mixHex(body, '#ffffff', .08); ctx.beginPath(); ctx.moveTo(x - w * .46, y - h * .9 + h * .1); ctx.lineTo(x + w * .46, y - h * .9 + h * .1); ctx.lineTo(x + w * .42, y - h * .9 + h * .1 + h * .36 * (1 - 2 * fl)); ctx.lineTo(x - w * .42, y - h * .9 + h * .1 + h * .36 * (1 - 2 * fl)); ctx.closePath(); ctx.fill();
  if (sk > 0) { ctx.strokeStyle = rgba(P.cream, .6 * sk); ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h * .9, w, h * .9, w * .22); ctx.stroke(); ctx.setLineDash([]); }
  const it = o.items ?? 0, kk = (i) => clamp(Array.isArray(it) ? it[i] : it * 3 - i); const top = y - h * .9;
  if (kk(0) > 0) kitScale(ctx, x - w * .9, top - h * .55 * expoOut(kk(0)), h * .5, t, { a: clamp(kk(0) * 3) });
  if (kk(1) > 0) thermometer(ctx, x, top - h * .62 * expoOut(kk(1)), h * .42, t, { a: clamp(kk(1) * 3) });
  if (kk(2) > 0) muacTape(ctx, x + w * .9, top - h * .5 * expoOut(kk(2)), h * .7, t, { a: clamp(kk(2) * 3) });
  ctx.restore();
}
// the three real kit items (flat, cream/steel, gold accents; the MUAC tape's colour bands are amber / gold / steel: no red, no green)
export function kitScale(ctx, x, y, h, t, o = {}) {   // a hanging spring scale with a sling: (x, y) the hook
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const sw = Math.sin(t * 1.4) * .05; ctx.translate(x, y); ctx.rotate(sw);
  ctx.strokeStyle = STEEL.base; ctx.lineWidth = h * .03; ctx.beginPath(); ctx.arc(0, h * .04, h * .05, Math.PI * .1, Math.PI * 1.9); ctx.stroke();
  ctx.fillStyle = lin(ctx, -h * .2, 0, h * .2, 0, [[0, STEEL.lit], [1, STEEL.shade]]); ctx.beginPath(); ctx.arc(0, h * .32, h * .22, 0, 7); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(0, h * .32, h * .17, 0, 7); ctx.fill(); ctx.strokeStyle = PAPER.ink; ctx.lineWidth = h * .015; ctx.beginPath(); ctx.moveTo(0, h * .32); ctx.lineTo(h * .1 * Math.cos(-1 + .2 * Math.sin(t)), h * .32 + h * .1 * Math.sin(-1 + .2 * Math.sin(t))); ctx.stroke();
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = h * .02; ctx.beginPath(); ctx.moveTo(0, h * .54); ctx.lineTo(-h * .22, h * .9); ctx.moveTo(0, h * .54); ctx.lineTo(h * .22, h * .9); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, h * .92, h * .26, h * .07, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
}
export function thermometer(ctx, x, y, h, t, o = {}) {   // an infrared thermometer (a small gun shape), (x, y) its centre
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(-.15 + drift(t, .02, 3));
  ctx.fillStyle = lin(ctx, 0, -h * .3, 0, h * .3, [[0, P.cream], [1, STEEL.base]]); ctx.beginPath(); ctx.roundRect(-h * .45, -h * .18, h * .8, h * .3, h * .1); ctx.fill(); ctx.beginPath(); ctx.roundRect(-h * .1, 0, h * .18, h * .5, h * .06); ctx.fill();
  ctx.fillStyle = NIGHT.a; ctx.fillRect(-h * .3, -h * .1, h * .3, h * .14); T(ctx, '37.2', -h * .15, -h * .0, { size: h * .1, weight: 700, col: CYAN.body, align: 'center' });
  ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.arc(h * .36, -h * .03, h * .04, 0, 7); ctx.fill();
  ctx.restore();
}
export function muacTape(ctx, x, y, h, t, o = {}) {   // the MUAC tape (a strip with three colour bands and a window), hanging curled, (x, y) top
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(.1 + drift(t, .03, 1)); const w = h * .14;
  [[0, .45, STEEL.lit], [.45, .7, GOLD.lit], [.7, 1, AMBER.base]].forEach(([a, b, c]) => { ctx.fillStyle = c; ctx.fillRect(-w / 2, a * h, w, (b - a) * h); });
  ctx.fillStyle = rgba(PAPER.ink, .5); for (let i = 1; i < 20; i++) ctx.fillRect(-w / 2, i * h / 20, w * (i % 5 ? .3 : .55), 1.5);
  ctx.strokeStyle = PAPER.lit; ctx.lineWidth = w * .8; ctx.beginPath(); ctx.arc(w * .1, h + w * 1.2, w * 1.2, -Math.PI / 2, Math.PI * .9); ctx.stroke();
  ctx.restore();
}
// akinyi(ctx, x, y, h, o): AKINYI, the health worker (fiction; indigo silhouette like everyone except you, a headscarf, her backpack on her
//   back). Pose options as person(): 'stand' | 'sit' (kneeling) | 'walk'. o { pose, dir, pack (true), a }
export function akinyi(ctx, x, y, h, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const dir = o.dir ?? 1, kneel = o.pose === 'sit';
  if (o.pack !== false) { ctx.fillStyle = mixHex(mixHex(P.blue1, GOLD.shade, .25), P.night0, .2); ctx.beginPath(); ctx.roundRect(x - dir * h * .2 - h * .09, y - h * (kneel ? .62 : .78), h * .18, h * .26, h * .05); ctx.fill(); ctx.fillStyle = rgba(CAPS.lit, .7); ctx.fillRect(x - dir * h * .2 - h * .012, y - h * (kneel ? .56 : .72), h * .024, h * .07); }
  const hands = person(ctx, x, y, h, { long: true, light: 1, back: .5, ...o });
  // headscarf: a soft shape over the head
  const hx = x + dir * h * (o.lean ? .05 : .0), hy = y - h * (kneel ? .76 : .93); ctx.fillStyle = mixHex(P.blue0, GOLD.shade, .35); ctx.beginPath(); ctx.ellipse(hx - dir * h * .01, hy - h * .015, h * .068, h * .06, 0, Math.PI, 0); ctx.fill(); ctx.beginPath(); ctx.ellipse(hx - dir * h * .05, hy + h * .01, h * .03, h * .05, .3 * dir, 0, 7); ctx.fill();
  ctx.restore(); return hands;
}
// phoneTriage(ctx, t, o): the health worker's phone (base phone()) with a rebuilt triage screen (no logo) and an optional video tile (a doctor
//   joins). o { x, y, h, u (lines in 0..1), lines [[label, value]], ok 0..1 (cyan check + TREAT AT HOME), video 0..1, rot, hand }
export function phoneTriage(ctx, t, o = {}) {
  return B.phone(ctx, t, { x: o.x ?? 960, y: o.y ?? 460, h: o.h ?? 700, rot: o.rot, hand: o.hand ?? false }, (c, w, h) => {
    c.fillStyle = lin(c, 0, 0, 0, h, [[0, '#122054'], [1, '#0a1235']]); c.fillRect(0, 0, w, h);
    T(c, 'CHECK A CHILD', 30, 70, { size: 20, weight: 700, col: CYAN.body, spacing: .14 }); c.fillStyle = rgba(CYAN.body, .4); c.fillRect(30, 86, w - 60, 2);
    (o.lines || [['CHILD', '2 YEARS'], ['FEVER', 'YES'], ['DANGER SIGNS', 'NONE']]).forEach(([a, b], i) => { const k = clamp((o.u ?? 1) * 4 - i); if (k <= 0) return; c.save(); c.globalAlpha *= k; T(c, a, 30, 150 + i * 70, { size: 20, weight: 600, col: INK.sub, spacing: .1 }); T(c, b, w - 30, 150 + i * 70, { size: 26, weight: 700, col: P.cream, align: 'right' }); c.fillStyle = rgba(INK.sub, .2); c.fillRect(30, 168 + i * 70, w - 60, 1); c.restore(); });
    const ok = clamp(o.ok ?? 0); if (ok > 0) { c.fillStyle = rgba(CYAN.deep, .6 * ok); c.beginPath(); c.roundRect(30, 380, w - 60, 90, 14); c.fill(); B.uiCheck(c, 80, 425, 40, CYAN.core, ok); T(c, 'TREAT AT HOME', 120, 434, { size: 24, weight: 700, col: P.cream, a: ok }); }
    const v = clamp(o.video ?? 0); if (v > 0) { const vh = 260 * expoOut(v), vy = h - 40 - vh; c.fillStyle = '#1d2c66'; c.beginPath(); c.roundRect(30, vy, w - 60, vh, 14); c.fill(); c.save(); c.beginPath(); c.roundRect(30, vy, w - 60, vh, 14); c.clip(); person(c, w / 2, vy + vh + 120, 330, { pose: 'stand', light: 1, back: .4, look: .05 * Math.sin(t) }); c.restore(); T(c, 'DOCTOR · VIDEO', 50, vy + 34, { size: 16, weight: 700, col: CYAN.body, spacing: .14, a: v }); }
  });
}
// quoteCard98(ctx, t, Tm, id, o): THE QUOTE CARD (Q1 Binagwaho, read by the narrator; written quote, no face). Left the speaker plate (gold rule,
//   name, role, source), right the quote in serif, every word rises on its spoken word (word times from the timing file inside the quote span).
//   o { u (plate in), out, x (700), y, w (1080), size, dim }. Returns the quote's rect.
export const QUOTES = {
  Q1: { name: 'Agnes Binagwaho', role: 'MINISTER OF HEALTH, RWANDA, 2011–2016', src: 'WRITTEN STATEMENT · RCSI · NOV 2025', warm: ['community', 'engagement'] },
};
export function quoteCard98(ctx, t, Tm, id, o = {}) {
  const q = Tm.quote(id), M = QUOTES[id]; if (!q || !M) return null; const u = clamp(o.u ?? 1), out = clamp(o.out ?? 0); if (u <= 0 || out >= 1) return null;
  const ws = Tm.words.filter((w) => w.s >= q.start - .05 && w.s <= q.end + .05), n = ws.reduce((s, w) => s + w.w.length + 1, 0);
  const size = o.size ?? (n < 90 ? 74 : n < 150 ? 62 : 52), x = o.x ?? 700, w = o.w ?? 1080;
  const lines = []; let cur = [], cw = 0; for (const wd of ws) { const ww = measure(wd.w + ' ', size, true); if (cw + ww > w && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(wd); cw += ww; } if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = o.y ?? Math.round(470 - (lines.length - 1) * lh / 2);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - quartIO(out));
  const px = 170, py = y0 - size * .2, k = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(px - 26, py - 52, 5, 210 * k);
  big(ctx, M.name, px, py, 50, u); const rl = wrap(M.role, 18, 400, false, 600); rl.forEach((ln, i) => caps(ctx, ln, px + 2, py + 48 + i * 28, span(u, .25, 1), { size: 18 }));
  caps(ctx, M.src, px + 2, py + 60 + rl.length * 28 + 12, span(u, .4, 1), { size: 15, col: INK.faint });
  T(ctx, '“', x - size * .62, y0 + size * .32, { size: size * 2, serif: true, col: GOLD.lit, a: .85 * k });
  const warm = new Set((M.warm || []).map((s) => s.toLowerCase()));
  lines.forEach((ln, li) => { let xx = x; for (const wd of ln) { const kk = span(t, wd.s - .1, wd.s + .3), dim = o.dim ?? 0; if (kk > 0 || dim > 0) maskLine(ctx, [[wd.w, warm.has(wd.w.toLowerCase().replace(/[^a-z]/g, '')) ? .9 : 0]], xx, y0 + li * lh, size, Math.max(rise(kk), dim), { glow: true }); xx += measure(wd.w + ' ', size, true); } });
  ctx.restore(); return [x, y0 - size, w, lines.length * lh];
}
// footageTag(ctx, src, u) and lowerThird(ctx, name, role, u): the house overlays of a real clip (scenes/clips98.mjs uses them; also for any
//   other ORIGINAL FOOTAGE). The tag sits where the HUD tag sits (top left), the lower third bottom left above the subtitle band (y < 850).
export function footageTag(ctx, src, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = GOLD.lit; ctx.fillRect(84, 54, 6, 24); ctx.restore();
  caps(ctx, 'ORIGINAL FOOTAGE', 104, 75, u, { size: 22, col: GOLD.lit, spacing: .16 }); caps(ctx, `· ${src.toUpperCase()}`, 104 + capsW('ORIGINAL FOOTAGE', 22, .16) + 6, 75, u, { size: 22, col: P.cream, spacing: .16 });
}
export function lowerThird(ctx, name, role, u, o = {}) {
  if (u <= 0) return; const x = o.x ?? 130, y = o.y ?? 778, kk = rise(u);
  ctx.fillStyle = rgba(GOLD.lit, kk); ctx.fillRect(x - 26, y - 46, 5, 92 * kk); big(ctx, name, x, y, 52, u); caps(ctx, role.toUpperCase(), x + 2, y + 44, span(u, .2, 1), { size: 21, col: P.cream, spacing: .14 });
}
